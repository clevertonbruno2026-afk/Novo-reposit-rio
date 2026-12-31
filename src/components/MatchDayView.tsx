import React, { useEffect, useRef, useState } from 'react';
import { Fixture, LiveMatchState, Mentality, SaveState } from '../types/fm';
import {
  applyLiveSubstitution,
  applyTeamTalk,
  applyTouchlineShout,
  createLiveMatch,
  getMaxSubsAllowed,
  initPenaltyShootout,
  resolveInMatchPenalty,
  simulateRemainingShootout,
  swapShootoutOrder,
  takeNextShootoutKick,
  TeamTalkTone,
  tickLiveMatch,
} from '../engine/matchEngine';
import { sound } from '../engine/audio';
import { getCompetitionName } from '../engine/season';
import { getRatingColorClass } from '../engine/attributes';
import { ClubCrest } from './ClubCrest';
import { ArrowDown, ArrowUp, Check, FastForward, Pause, Play, RefreshCw, Target, X } from 'lucide-react';

interface MatchDayViewProps {
  fixture: Fixture;
  state: SaveState;
  onMatchFinished: (live: LiveMatchState) => void;
}

export const MatchDayView: React.FC<MatchDayViewProps> = ({
  fixture,
  state,
  onMatchFinished,
}) => {
  const [live, setLive] = useState<LiveMatchState>(() => createLiveMatch(fixture, state));
  const [speed, setSpeed] = useState<0 | 1 | 2 | 4>(1);
  const [subOutId, setSubOutId] = useState<string>('');
  const [subInId, setSubInId] = useState<string>('');
  const [showSubs, setShowSubs] = useState(false);
  const [preTalkDone, setPreTalkDone] = useState(false);
  const [htTalkDone, setHtTalkDone] = useState(false);
  const [talkFeedback, setTalkFeedback] = useState<{ headline: string; positive: boolean } | null>(null);
  const [penTakerId, setPenTakerId] = useState<string>('');

  const liveRef = useRef<LiveMatchState>(live);
  liveRef.current = live;

  const speedRef = useRef<0 | 1 | 2 | 4>(speed);
  speedRef.current = speed;

  const trailRef = useRef<{ x: number; y: number; color: string }[]>([]);
  const lastFrameRef = useRef<number>(performance.now());
  const pulseRef = useRef<number>(0);

  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const homeClub = state.clubs[fixture.homeClubId];
  const awayClub = state.clubs[fixture.awayClubId];
  const userIsHome = fixture.homeClubId === state.manager.clubId;
  const userTeam: 'home' | 'away' = userIsHome ? 'home' : 'away';

  // Spacebar toggles pause/play during active match halves
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.code !== 'Space') return;
      const tag = (e.target as HTMLElement | null)?.tagName;
      if (tag === 'INPUT' || tag === 'SELECT' || tag === 'TEXTAREA' || tag === 'BUTTON') return;
      const phase = liveRef.current.phase;
      if (
        phase !== 'first_half' &&
        phase !== 'second_half' &&
        phase !== 'extra_first' &&
        phase !== 'extra_second'
      ) return;
      e.preventDefault();
      setSpeed((prev) => (prev === 0 ? 1 : 0));
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  // Keep penalty taker selector synced when a new user penalty is awarded
  useEffect(() => {
    if (live.pendingPenalty?.status === 'awaiting_kick' && live.pendingPenalty.team === userTeam) {
      setPenTakerId(live.pendingPenalty.takerId);
    }
  }, [live.pendingPenalty?.takerId, live.pendingPenalty?.status, live.pendingPenalty?.team, userTeam]);

  // Ensure crisp 60 FPS animation loop on 2D canvas
  useEffect(() => {
    let rafId = 0;

    const drawNet = (
      ctx: CanvasRenderingContext2D,
      gx: number,
      gy: number,
      gw: number,
      gh: number
    ) => {
      ctx.fillStyle = 'rgba(255,255,255,0.14)';
      ctx.fillRect(gx, gy, gw, gh);
      ctx.strokeStyle = 'rgba(255,255,255,0.38)';
      ctx.lineWidth = 0.7;
      ctx.beginPath();
      for (let x = gx; x <= gx + gw; x += 3) {
        ctx.moveTo(x, gy);
        ctx.lineTo(x, gy + gh);
      }
      for (let y = gy; y <= gy + gh; y += 5) {
        ctx.moveTo(gx, y);
        ctx.lineTo(gx + gw, y);
      }
      ctx.stroke();
      ctx.strokeStyle = 'rgba(255,255,255,0.85)';
      ctx.lineWidth = 1.6;
      ctx.strokeRect(gx, gy, gw, gh);
    };

    const draw = (now: number) => {
      const dtMs = Math.min(50, Math.max(8, now - lastFrameRef.current));
      lastFrameRef.current = now;
      const dtScale = dtMs / 16.666;
      pulseRef.current += dtMs * 0.006;

      const canvas = canvasRef.current;
      const m = liveRef.current;
      const sp = speedRef.current;
      const act = m.ballAction;
      const isStaticPhase =
        m.phase === 'halftime' ||
        m.phase === 'pre_extra_time' ||
        m.phase === 'extra_halftime' ||
        m.phase === 'fulltime';
      const isPaused =
        (sp === 0 && !act) ||
        isStaticPhase ||
        (m.phase === 'penalties' && !act);
      const motionMult =
        m.phase === 'penalties' || (m.pendingPenalty && act)
          ? 1.15
          : sp === 1
          ? 0.9
          : sp === 2
          ? 1.35
          : sp === 4
          ? 2.15
          : 0;

      if (canvas) {
        const ctx = canvas.getContext('2d');
        if (ctx) {
          const w = canvas.width;
          const h = canvas.height;
          const pad = 22;
          const pw = w - pad * 2;
          const ph = h - pad * 2;

          // Stadium dark apron surround
          ctx.fillStyle = '#062615';
          ctx.fillRect(0, 0, w, h);

          // Pitch turf stripes
          const stripes = 12;
          for (let i = 0; i < stripes; i++) {
            ctx.fillStyle = i % 2 === 0 ? '#0e5b33' : '#0b4e2b';
            ctx.fillRect(pad + (pw / stripes) * i, pad, pw / stripes + 0.6, ph);
          }

          // Subtle stadium edge vignette
          const vig = ctx.createRadialGradient(w / 2, h / 2, ph * 0.35, w / 2, h / 2, w * 0.62);
          vig.addColorStop(0, 'rgba(0,0,0,0)');
          vig.addColorStop(1, 'rgba(3,15,9,0.42)');
          ctx.fillStyle = vig;
          ctx.fillRect(pad, pad, pw, ph);

          // Pitch markings
          ctx.strokeStyle = 'rgba(255,255,255,0.68)';
          ctx.lineWidth = 2;
          ctx.strokeRect(pad, pad, pw, ph);

          // Halfway line & center circle
          ctx.beginPath();
          ctx.moveTo(w / 2, pad);
          ctx.lineTo(w / 2, h - pad);
          ctx.stroke();

          ctx.beginPath();
          ctx.arc(w / 2, h / 2, ph * 0.145, 0, Math.PI * 2);
          ctx.stroke();

          ctx.fillStyle = 'rgba(255,255,255,0.88)';
          ctx.beginPath();
          ctx.arc(w / 2, h / 2, 3.6, 0, Math.PI * 2);
          ctx.fill();

          // Left & Right penalty areas + 6-yard boxes
          const boxW = pw * 0.155;
          const boxH = ph * 0.52;
          const smW = pw * 0.055;
          const smH = ph * 0.24;
          const penDist = pw * 0.105;
          const penArcR = ph * 0.115;

          ctx.strokeRect(pad, (h - boxH) / 2, boxW, boxH);
          ctx.strokeRect(pad, (h - smH) / 2, smW, smH);
          ctx.strokeRect(w - pad - boxW, (h - boxH) / 2, boxW, boxH);
          ctx.strokeRect(w - pad - smW, (h - smH) / 2, smW, smH);

          // Penalty spots
          ctx.fillStyle = 'rgba(255,255,255,0.85)';
          ctx.beginPath();
          ctx.arc(pad + penDist, h / 2, 2.8, 0, Math.PI * 2);
          ctx.arc(w - pad - penDist, h / 2, 2.8, 0, Math.PI * 2);
          ctx.fill();

          // Penalty arcs (meia-lua)
          ctx.beginPath();
          ctx.arc(pad + penDist, h / 2, penArcR, -0.68, 0.68);
          ctx.stroke();
          ctx.beginPath();
          ctx.arc(w - pad - penDist, h / 2, penArcR, Math.PI - 0.68, Math.PI + 0.68);
          ctx.stroke();

          // Corner arcs
          const cR = 11;
          ctx.beginPath();
          ctx.arc(pad, pad, cR, 0, Math.PI * 0.5);
          ctx.stroke();
          ctx.beginPath();
          ctx.arc(w - pad, pad, cR, Math.PI * 0.5, Math.PI);
          ctx.stroke();
          ctx.beginPath();
          ctx.arc(pad, h - pad, cR, -Math.PI * 0.5, 0);
          ctx.stroke();
          ctx.beginPath();
          ctx.arc(w - pad, h - pad, cR, Math.PI, Math.PI * 1.5);
          ctx.stroke();

          // Goals with mesh nets
          const goalH = ph * 0.135;
          drawNet(ctx, pad - 11, (h - goalH) / 2, 11, goalH);
          drawNet(ctx, w - pad, (h - goalH) / 2, 11, goalH);

          // VAR Offside Lines Overlay on Pitch
          if (m.varReview) {
            const defLinePx = pad + (m.varReview.lineX / 100) * pw;
            const attLinePx = pad + (m.varReview.attackerX / 100) * pw;
            const minX = Math.min(defLinePx, attLinePx);
            const bandW = Math.max(2, Math.abs(attLinePx - defLinePx));
            const isCancelled = m.varReview.decision === 'cancelled';
            const isConfirmed = m.varReview.decision === 'confirmed';

            // Shaded slice between lines
            ctx.fillStyle = isCancelled
              ? 'rgba(244,63,94,0.28)'
              : isConfirmed
              ? 'rgba(16,185,129,0.24)'
              : 'rgba(245,158,11,0.22)';
            ctx.fillRect(minX, pad, bandW, ph);

            // Defender Blue Line
            ctx.save();
            ctx.strokeStyle = '#38bdf8';
            ctx.lineWidth = 2.5;
            ctx.shadowColor = '#38bdf8';
            ctx.shadowBlur = 8;
            ctx.beginPath();
            ctx.moveTo(defLinePx, pad);
            ctx.lineTo(defLinePx, h - pad);
            ctx.stroke();

            // Attacker Line (amber checking / emerald legal / red offside)
            const attColor = isCancelled ? '#fb7185' : isConfirmed ? '#34d399' : '#fbbf24';
            ctx.strokeStyle = attColor;
            ctx.lineWidth = 2.5;
            ctx.shadowColor = attColor;
            ctx.shadowBlur = 8;
            ctx.setLineDash([7, 5]);
            ctx.beginPath();
            ctx.moveTo(attLinePx, pad);
            ctx.lineTo(attLinePx, h - pad);
            ctx.stroke();
            ctx.setLineDash([]);
            ctx.restore();

            // Top line badges
            ctx.font = 'bold 9px "JetBrains Mono", monospace';
            ctx.textAlign = 'center';
            ctx.textBaseline = 'middle';

            ctx.fillStyle = '#0284c7';
            ctx.fillRect(defLinePx - 16, pad + 6, 32, 14);
            ctx.fillStyle = '#ffffff';
            ctx.fillText('DEF', defLinePx, pad + 13.5);

            ctx.fillStyle = isCancelled ? '#e11d48' : isConfirmed ? '#059669' : '#d97706';
            ctx.fillRect(attLinePx - 16, pad + 24, 32, 14);
            ctx.fillStyle = '#ffffff';
            ctx.fillText('ATA', attLinePx, pad + 31.5);
          } else if (m.offsideFlash) {
            const offPx = pad + (m.offsideFlash.lineX / 100) * pw;
            ctx.save();
            ctx.strokeStyle = 'rgba(251,146,60,0.9)';
            ctx.lineWidth = 2.2;
            ctx.setLineDash([8, 6]);
            ctx.beginPath();
            ctx.moveTo(offPx, pad);
            ctx.lineTo(offPx, h - pad);
            ctx.stroke();
            ctx.setLineDash([]);
            ctx.fillStyle = 'rgba(234,88,12,0.9)';
            ctx.fillRect(offPx - 36, pad + 6, 72, 15);
            ctx.fillStyle = '#ffffff';
            ctx.font = 'bold 8.5px "JetBrains Mono", monospace';
            ctx.textAlign = 'center';
            ctx.textBaseline = 'middle';
            ctx.fillText('IMPEDIMENTO', offPx, pad + 13.5);
            ctx.restore();
          }

          // Highlight active penalty spot with pulsing ring during penalty kicks / shootout
          if (m.pendingPenalty || m.phase === 'penalties') {
            const penTeam = m.phase === 'penalties' ? 'home' : m.pendingPenalty!.team;
            const sx = pad + ((penTeam === 'home' ? 89.5 : 10.5) / 100) * pw;
            const sy = pad + 0.5 * ph;
            ctx.save();
            ctx.strokeStyle = 'rgba(250,204,21,0.85)';
            ctx.lineWidth = 2.2;
            ctx.beginPath();
            ctx.arc(sx, sy, 9 + Math.sin(pulseRef.current * 3) * 3, 0, Math.PI * 2);
            ctx.stroke();
            ctx.restore();
          }

          // Pass / Long Ball / Shot / Penalty Trajectory Vector Preview
          if (act && act.progress < 0.96 && !m.varReview) {
            const fx = pad + (act.fromX / 100) * pw;
            const fy = pad + (act.fromY / 100) * ph;
            const tx = pad + (act.toX / 100) * pw;
            const ty = pad + (act.toY / 100) * ph;

            ctx.save();
            const vecColor =
              act.type === 'penalty'
                ? 'rgba(250,204,21,0.82)'
                : act.type === 'goal'
                ? 'rgba(52,211,153,0.65)'
                : act.type === 'through_ball' || act.type === 'long_ball'
                ? 'rgba(56,189,248,0.55)'
                : act.type === 'corner'
                ? 'rgba(251,191,36,0.55)'
                : act.type === 'dribble' || act.type === 'carry'
                ? 'rgba(167,139,250,0.45)'
                : 'rgba(255,255,255,0.38)';
            ctx.strokeStyle = vecColor;
            ctx.lineWidth = act.isAir ? 2 : 1.4;
            ctx.setLineDash(act.type === 'carry' ? [3, 4] : [6, 5]);
            ctx.beginPath();
            ctx.moveTo(fx, fy);
            if (act.isAir) {
              const mx = (fx + tx) / 2;
              const my = (fy + ty) / 2 - 22;
              ctx.quadraticCurveTo(mx, my, tx, ty);
            } else {
              ctx.lineTo(tx, ty);
            }
            ctx.stroke();
            ctx.setLineDash([]);

            // Subtle target ring at destination
            ctx.strokeStyle = vecColor;
            ctx.lineWidth = 1.2;
            ctx.beginPath();
            ctx.arc(tx, ty, 6 + Math.sin(pulseRef.current * 2) * 1.5, 0, Math.PI * 2);
            ctx.stroke();
            ctx.restore();
          }

          // Advance & Draw Players smoothly
          m.dots.forEach((d) => {
            if (d.red) return;
            const isCarrier = d.playerId === m.ballCarrierId;
            if (!isPaused) {
              const lerp = (isCarrier ? 0.105 : 0.082) * Math.min(1.8, dtScale * Math.max(0.75, motionMult * 0.72));
              const prevX = d.x;
              const prevY = d.y;
              d.x += (d.targetX - d.x) * Math.min(0.45, lerp);
              d.y += (d.targetY - d.y) * Math.min(0.45, lerp);
              d.vx = d.x - prevX;
              d.vy = d.y - prevY;
            }

            const px = pad + (d.x / 100) * pw;
            const py = pad + (d.y / 100) * ph;

            // Ground shadow
            ctx.fillStyle = 'rgba(0,0,0,0.36)';
            ctx.beginPath();
            ctx.ellipse(px, py + 4, 10.5, 5, 0, 0, Math.PI * 2);
            ctx.fill();

            // Sprint / movement direction wedge under fast-moving players
            const spd = Math.hypot(d.vx || 0, d.vy || 0);
            if (spd > 0.06 && !isPaused) {
              const ang = Math.atan2(d.vy || 0, d.vx || 0);
              const tipX = px + Math.cos(ang) * 15;
              const tipY = py + Math.sin(ang) * 15;
              ctx.strokeStyle = 'rgba(255,255,255,0.42)';
              ctx.lineWidth = 1.6;
              ctx.beginPath();
              ctx.moveTo(px + Math.cos(ang) * 10, py + Math.sin(ang) * 10);
              ctx.lineTo(tipX, tipY);
              ctx.stroke();
            }

            // Ball-carrier pulsing halo ring
            if (isCarrier) {
              const pulseR = 14 + Math.sin(pulseRef.current * 2.4) * 2;
              ctx.save();
              ctx.strokeStyle = d.team === 'home' ? '#34d399' : '#38bdf8';
              ctx.lineWidth = 2.2;
              ctx.shadowColor = d.team === 'home' ? '#34d399' : '#38bdf8';
              ctx.shadowBlur = 10;
              ctx.beginPath();
              ctx.arc(px, py, pulseR, 0, Math.PI * 2);
              ctx.stroke();
              ctx.restore();
            }

            // Jersey circle
            const fill = d.isGK
              ? d.team === 'home'
                ? '#f59e0b'
                : '#10b981'
              : d.team === 'home'
              ? homeClub.primaryColor
              : awayClub.primaryColor === homeClub.primaryColor
              ? '#e2e8f0'
              : awayClub.primaryColor;

            const textCol =
              fill.toLowerCase() === '#ffffff' || fill.toLowerCase() === '#e2e8f0'
                ? '#0f172a'
                : '#ffffff';

            ctx.fillStyle = fill;
            ctx.strokeStyle = d.yellow ? '#facc15' : isCarrier ? '#fef08a' : '#ffffff';
            ctx.lineWidth = d.yellow || isCarrier ? 2.6 : 1.7;
            ctx.beginPath();
            ctx.arc(px, py, 10.5, 0, Math.PI * 2);
            ctx.fill();
            ctx.stroke();

            ctx.fillStyle = textCol;
            ctx.font = 'bold 9.5px "JetBrains Mono", monospace';
            ctx.textAlign = 'center';
            ctx.textBaseline = 'middle';
            ctx.fillText(String(d.number), px, py + 0.5);

            // Surname tag pill
            const lastName = d.name.split(' ').slice(-1)[0].slice(0, 9);
            ctx.fillStyle = isCarrier ? 'rgba(15,23,42,0.92)' : 'rgba(8,13,23,0.74)';
            ctx.fillRect(px - 23, py + 12.5, 46, 11);
            if (isCarrier) {
              ctx.strokeStyle = 'rgba(250,204,21,0.75)';
              ctx.lineWidth = 0.8;
              ctx.strokeRect(px - 23, py + 12.5, 46, 11);
            }
            ctx.fillStyle = isCarrier ? '#fef08a' : 'rgba(241,245,249,0.92)';
            ctx.font = '600 8px "Plus Jakarta Sans", sans-serif';
            ctx.fillText(lastName, px, py + 18);
          });

          // Smooth 60 FPS Ball Action Animation (ground pass / airborne arc / carry / shot / goal)
          let ballLiftZ = 0;
          let trailColor = 'rgba(255,255,255,0.55)';

          if (act && act.progress < 1) {
            if (!isPaused) {
              act.progress = Math.min(1, act.progress + act.speed * dtScale * Math.max(0.75, motionMult));
            }
            const t = act.progress;
            // Smooth cubic-out for ground passes & shots, linear-ish smoothstep for air arcs
            const eased = act.isAir ? t * t * (3 - 2 * t) : 1 - Math.pow(1 - t, 2.2);
            m.ballX = act.fromX + (act.toX - act.fromX) * eased;
            m.ballY = act.fromY + (act.toY - act.fromY) * eased;

            if (act.isAir) {
              const amp =
                act.type === 'through_ball' || act.type === 'long_ball' || act.type === 'corner'
                  ? 20
                  : 12;
              ballLiftZ = Math.sin(t * Math.PI) * amp;
            }
            if (act.type === 'goal') trailColor = 'rgba(52,211,153,0.72)';
            else if (act.type === 'through_ball' || act.type === 'long_ball') trailColor = 'rgba(56,189,248,0.62)';
            else if (act.type === 'corner') trailColor = 'rgba(251,191,36,0.62)';
            else if (act.type === 'dribble') trailColor = 'rgba(167,139,250,0.58)';
          } else if (!isPaused) {
            m.ballX += (m.ballTargetX - m.ballX) * Math.min(0.45, 0.14 * dtScale);
            m.ballY += (m.ballTargetY - m.ballY) * Math.min(0.45, 0.14 * dtScale);
          }

          const bx = pad + (m.ballX / 100) * pw;
          const by = pad + (m.ballY / 100) * ph;
          const visualBy = by - ballLiftZ * 0.78;
          const ballRadius = 5.4 + ballLiftZ * 0.19;

          // Update fading ball trail
          if (!isPaused) {
            const last = trailRef.current[trailRef.current.length - 1];
            if (!last || Math.hypot(bx - last.x, visualBy - last.y) > 2.2) {
              trailRef.current.push({ x: bx, y: visualBy, color: trailColor });
              if (trailRef.current.length > 10) trailRef.current.shift();
            }
          }

          // Render fading ball trail
          if (trailRef.current.length > 1) {
            for (let i = 1; i < trailRef.current.length; i++) {
              const pt = trailRef.current[i];
              const prev = trailRef.current[i - 1];
              const alpha = (i / trailRef.current.length) * 0.65;
              ctx.save();
              ctx.globalAlpha = alpha;
              ctx.strokeStyle = pt.color;
              ctx.lineWidth = 1.2 + (i / trailRef.current.length) * 2.8;
              ctx.lineCap = 'round';
              ctx.beginPath();
              ctx.moveTo(prev.x, prev.y);
              ctx.lineTo(pt.x, pt.y);
              ctx.stroke();
              ctx.restore();
            }
          }

          // Ball ground shadow (shifts away and softens when airborne)
          ctx.fillStyle = ballLiftZ > 2 ? 'rgba(0,0,0,0.3)' : 'rgba(0,0,0,0.44)';
          const shadowR = Math.max(3.2, 5.5 - ballLiftZ * 0.08);
          ctx.beginPath();
          ctx.ellipse(
            bx + 1.5 + ballLiftZ * 0.36,
            by + 2.5 + ballLiftZ * 0.56,
            shadowR,
            shadowR * 0.65,
            0,
            0,
            Math.PI * 2
          );
          ctx.fill();

          // Soccer ball sphere
          ctx.fillStyle = '#ffffff';
          ctx.strokeStyle = '#0f172a';
          ctx.lineWidth = 1.4;
          ctx.beginPath();
          ctx.arc(bx, visualBy, ballRadius, 0, Math.PI * 2);
          ctx.fill();
          ctx.stroke();

          // Subtle rotating pentagon panel on ball for crisp realism
          const spin = (act ? act.progress * Math.PI * 4 : pulseRef.current) % (Math.PI * 2);
          ctx.fillStyle = '#0f172a';
          ctx.beginPath();
          ctx.arc(
            bx + Math.cos(spin) * ballRadius * 0.32,
            visualBy + Math.sin(spin) * ballRadius * 0.32,
            ballRadius * 0.34,
            0,
            Math.PI * 2
          );
          ctx.fill();
        }
      }
      rafId = requestAnimationFrame(draw);
    };

    rafId = requestAnimationFrame(draw);
    return () => cancelAnimationFrame(rafId);
  }, [homeClub.primaryColor, awayClub.primaryColor]);

  const cloneLiveState = (prev: LiveMatchState): LiveMatchState => ({
    ...prev,
    dots: prev.dots.map((d) => ({ ...d })),
    subLog: prev.subLog ? prev.subLog.map((s) => ({ ...s, outDot: { ...s.outDot } })) : [],
    events: [...prev.events],
    stats: { ...prev.stats },
    homeLineup: [...prev.homeLineup],
    homeBench: [...prev.homeBench],
    awayLineup: [...prev.awayLineup],
    awayBench: [...prev.awayBench],
    ballTrail: prev.ballTrail ? [...prev.ballTrail] : [],
    ballAction: prev.ballAction ? { ...prev.ballAction } : null,
    goalFlash: prev.goalFlash ? { ...prev.goalFlash } : null,
    offsideFlash: prev.offsideFlash ? { ...prev.offsideFlash } : null,
    varReview: prev.varReview ? { ...prev.varReview } : null,
    pendingVarGoal: prev.pendingVarGoal ? { ...prev.pendingVarGoal } : null,
    pendingPenalty: prev.pendingPenalty ? { ...prev.pendingPenalty } : null,
    penaltyShootout: prev.penaltyShootout
      ? {
          ...prev.penaltyShootout,
          homeOrder: [...prev.penaltyShootout.homeOrder],
          awayOrder: [...prev.penaltyShootout.awayOrder],
          kicks: prev.penaltyShootout.kicks.map((k) => ({ ...k })),
          lastKick: prev.penaltyShootout.lastKick ? { ...prev.penaltyShootout.lastKick } : null,
          animatingKick: prev.penaltyShootout.animatingKick
            ? { ...prev.penaltyShootout.animatingKick }
            : null,
        }
      : null,
  });

  // Simulation minute tick timer
  const awaitingUserPenalty =
    live.pendingPenalty?.status === 'awaiting_kick' && live.pendingPenalty.team === userTeam;

  useEffect(() => {
    if (
      speed === 0 ||
      awaitingUserPenalty ||
      live.phase === 'halftime' ||
      live.phase === 'pre_extra_time' ||
      live.phase === 'extra_halftime' ||
      live.phase === 'penalties' ||
      live.phase === 'fulltime'
    ) {
      return;
    }
    if (live.phase === 'pre' && !preTalkDone) return;
    if (live.phase === 'pre') {
      sound.playWhistle(false);
    }
    const intervalMs = speed === 1 ? 750 : speed === 2 ? 380 : 180;
    const id = window.setInterval(() => {
      setLive((prev) => {
        const clone = cloneLiveState(prev);
        const res = tickLiveMatch(clone, state);
        if (
          res.varEvent === 'checking' ||
          res.varEvent === 'cancelled' ||
          res.penaltyEvent === 'awarded' ||
          res.extraTimeStart ||
          res.extraHalfTime ||
          res.shootoutStart
        ) {
          sound.playWhistle(false);
        }
        if (res.extraTimeStart || res.extraHalfTime || res.shootoutStart) {
          trailRef.current = [];
        }
        if (res.scored || res.penaltyEvent === 'scored') sound.playGoalCheer();
        if (res.halfTime) {
          setHtTalkDone(false);
          setTalkFeedback(null);
          sound.playWhistle(false);
        }
        if (res.finished) sound.playWhistle(true);
        return clone;
      });
    }, intervalMs);

    return () => window.clearInterval(id);
  }, [speed, live.phase, state, preTalkDone, awaitingUserPenalty]);

  const handleTeamTalk = (tone: TeamTalkTone, phase: 'pre' | 'halftime') => {
    sound.playClick();
    setLive((prev) => {
      const clone = cloneLiveState(prev);
      const res = applyTeamTalk(clone, tone, userIsHome, phase);
      setTalkFeedback({ headline: res.headline, positive: res.delta >= 0 });
      if (phase === 'pre') {
        setPreTalkDone(true);
        sound.playWhistle(false);
      } else {
        setHtTalkDone(true);
      }
      return clone;
    });
  };

  const handleResumeSecondHalf = () => {
    sound.playWhistle(false);
    trailRef.current = [];
    setLive((prev) => ({
      ...prev,
      phase: 'second_half',
      minute: 45,
      ballAction: null,
      ballActionLabel: null,
      offsideFlash: null,
      varReview: null,
      events: [
        { minute: 46, type: 'kickoff', text: 'Rola a bola para o segundo tempo!' },
        ...prev.events,
      ],
    }));
  };

  const handleStartExtraTime = () => {
    sound.playWhistle(false);
    trailRef.current = [];
    setSpeed((prev) => (prev === 0 ? 1 : prev));
    setLive((prev) => ({
      ...prev,
      phase: 'extra_first',
      wentToExtraTime: true,
      minute: 90,
      addedTime: 0,
      ballAction: null,
      ballActionLabel: null,
      events: [
        { minute: 91, type: 'extra_time', text: 'Rola a bola para o 1º tempo da prorrogação!', isHighlight: true },
        ...prev.events,
      ],
    }));
  };

  const handleResumeExtraSecond = () => {
    sound.playWhistle(false);
    trailRef.current = [];
    setSpeed((prev) => (prev === 0 ? 1 : prev));
    setLive((prev) => ({
      ...prev,
      phase: 'extra_second',
      minute: 105,
      addedTime: 0,
      ballAction: null,
      ballActionLabel: null,
      events: [
        { minute: 106, type: 'extra_time', text: 'Começa o 2º tempo da prorrogação! Últimos 15 minutos antes dos pênaltis!', isHighlight: true },
        ...prev.events,
      ],
    }));
  };

  const handleTakeInMatchPenalty = () => {
    setLive((prev) => {
      if (!prev.pendingPenalty || prev.pendingPenalty.status !== 'awaiting_kick') return prev;
      const clone = cloneLiveState(prev);
      const override = clone.pendingPenalty!.team === userTeam ? penTakerId : undefined;
      const outcome = resolveInMatchPenalty(clone, state, override);
      if (outcome === 'scored') sound.playGoalCheer();
      else sound.playWhistle(false);
      return clone;
    });
  };

  const handleNextShootoutKick = () => {
    trailRef.current = [];
    setLive((prev) => {
      const clone = cloneLiveState(prev);
      if (!clone.penaltyShootout) initPenaltyShootout(clone, state);
      const res = takeNextShootoutKick(clone, state);
      if (res?.record.outcome === 'scored') sound.playGoalCheer();
      else sound.playClick();
      if (res?.finished) sound.playWhistle(true);
      return clone;
    });
  };

  const handleFinishShootout = () => {
    trailRef.current = [];
    setLive((prev) => {
      const clone = cloneLiveState(prev);
      simulateRemainingShootout(clone, state);
      sound.playWhistle(true);
      return clone;
    });
  };

  const handleSwapShootoutOrder = (idxA: number, idxB: number) => {
    sound.playClick();
    setLive((prev) => {
      const clone = cloneLiveState(prev);
      swapShootoutOrder(clone, userTeam, idxA, idxB);
      return clone;
    });
  };

  const handleSimulateRest = () => {
    setSpeed(0);
    setLive((prev) => {
      const clone = cloneLiveState(prev);
      clone.goalFlash = null;
      clone.offsideFlash = null;
      if (clone.pendingPenalty?.status === 'awaiting_kick') {
        resolveInMatchPenalty(clone, state);
      }
      if (clone.phase === 'halftime') clone.phase = 'second_half';
      let guard = 0;
      while (clone.phase !== 'fulltime' && clone.phase !== 'penalties' && guard < 360) {
        guard++;
        if (clone.phase === 'pre_extra_time') {
          clone.wentToExtraTime = true;
          clone.phase = 'extra_first';
          continue;
        }
        if (clone.phase === 'extra_halftime') {
          clone.phase = 'extra_second';
          continue;
        }
        const res = tickLiveMatch(clone, state);
        if (res.halfTime) clone.phase = 'second_half';
        if (res.penaltyEvent === 'awarded') {
          resolveInMatchPenalty(clone, state);
        }
      }
      if (clone.phase === 'penalties') {
        simulateRemainingShootout(clone, state);
      }
      sound.playWhistle(true);
      return clone;
    });
  };

  const handleShout = (shout: 'encorajar' | 'cobrar' | 'focar' | 'tranquilizar') => {
    sound.playClick();
    setLive((prev) => {
      const clone: LiveMatchState = { ...prev, events: [...prev.events] };
      applyTouchlineShout(clone, shout, userIsHome);
      return clone;
    });
  };

  const handleMentality = (m: Mentality) => {
    setLive((prev) => {
      const clone: LiveMatchState = {
        ...prev,
        homeMentality: userIsHome ? m : prev.homeMentality,
        awayMentality: userIsHome ? prev.awayMentality : m,
        events: [
          {
            minute: prev.minute,
            type: 'tactic',
            text: `Ajuste tático: mentalidade alterada para ${m.replace('_', ' ')}.`,
          },
          ...prev.events,
        ],
      };
      return clone;
    });
  };

  const handleDoSub = () => {
    if (!subOutId || !subInId) return;
    setLive((prev) => {
      const clone: LiveMatchState = {
        ...prev,
        dots: prev.dots.map((d) => ({ ...d })),
        subLog: prev.subLog ? prev.subLog.map((s) => ({ ...s, outDot: { ...s.outDot } })) : [],
        events: [...prev.events],
        homeLineup: [...prev.homeLineup],
        homeBench: [...prev.homeBench],
        awayLineup: [...prev.awayLineup],
        awayBench: [...prev.awayBench],
      };
      applyLiveSubstitution(clone, state, userTeam, subOutId, subInId);
      return clone;
    });
    setSubOutId('');
    setSubInId('');
    setShowSubs(false);
  };

  const userDots = live.dots.filter((d) => d.team === userTeam && !d.red);
  const userBench = (userIsHome ? live.homeBench : live.awayBench)
    .map((id) => state.players[id])
    .filter(Boolean);
  const subsUsed = userIsHome ? live.homeSubsUsed : live.awaySubsUsed;
  const maxSubs = getMaxSubsAllowed(live);
  const currentMentality = userIsHome ? live.homeMentality : live.awayMentality;

  const statBar = (label: string, left: number, right: number, fmt?: (v: number) => string) => {
    const total = Math.max(0.01, left + right);
    const lPct = Math.round((left / total) * 100);
    return (
      <div className="space-y-1">
        <div className="flex items-center justify-between text-[11px]">
          <span className="font-mono-num text-white font-semibold">{fmt ? fmt(left) : left}</span>
          <span className="text-slate-400">{label}</span>
          <span className="font-mono-num text-white font-semibold">{fmt ? fmt(right) : right}</span>
        </div>
        <div className="flex h-1.5 w-full rounded-full overflow-hidden bg-slate-800 gap-0.5">
          <div className="bg-emerald-500 h-full" style={{ width: `${lPct}%` }} />
          <div className="bg-sky-500 h-full" style={{ width: `${100 - lPct}%` }} />
        </div>
      </div>
    );
  };

  const so = live.penaltyShootout || null;
  const clockLabel =
    live.phase === 'fulltime'
      ? so?.winner
        ? 'FIM (PÊN)'
        : live.wentToExtraTime
        ? 'FIM (PRO)'
        : 'FIM'
      : live.phase === 'penalties'
      ? 'PÊNALTIS'
      : live.phase === 'pre_extra_time'
      ? 'PRORR.'
      : live.phase === 'extra_halftime'
      ? 'INT PR'
      : live.phase === 'halftime'
      ? 'INT'
      : `${live.minute}'${
          live.addedTime > 0 &&
          ((live.minute >= 45 && live.phase === 'first_half') ||
            (live.minute >= 90 && live.phase === 'second_half') ||
            (live.minute >= 105 && live.phase === 'extra_first') ||
            (live.minute >= 120 && live.phase === 'extra_second'))
            ? `+${live.addedTime}`
            : ''
        }`;

  const motm = [...live.dots].sort((a, b) => b.rating - a.rating)[0];
  const isBreakPhase =
    live.phase === 'halftime' ||
    live.phase === 'pre_extra_time' ||
    live.phase === 'extra_halftime' ||
    live.phase === 'penalties' ||
    live.phase === 'fulltime';

  return (
    <div className="fixed inset-0 z-40 bg-[#070b14] text-slate-100 flex flex-col overflow-hidden">
      {/* Broadcast Scoreboard Header */}
      <header className="bg-[#0b1220] border-b border-slate-800 px-6 py-3 flex items-center justify-between gap-4 shrink-0">
        <div className="text-xs text-slate-400 hidden lg:block truncate">
          {getCompetitionName(fixture.competition)} · {fixture.roundLabel} · {homeClub.stadium}
        </div>

        {/* Score center */}
        <div className="flex items-center gap-4 mx-auto">
          <div className="flex items-center gap-2.5">
            <span className="font-display text-xl font-bold text-white hidden sm:inline">
              {homeClub.shortName}
            </span>
            <ClubCrest
              clubId={homeClub.id}
              size={34}
              primaryColor={homeClub.primaryColor}
              secondaryColor={homeClub.secondaryColor}
              accentColor={homeClub.accentColor}
              abbr={homeClub.abbr}
              pattern={homeClub.crestPattern}
            />
          </div>

          <div className="px-4 py-1.5 rounded-md bg-[#080d17] border border-slate-700/80 flex items-center gap-3">
            <span className="font-mono-num text-2xl font-bold text-white">{live.homeGoals}</span>
            <div className="flex flex-col items-center">
              <span className="font-mono-num text-xs font-semibold text-emerald-400 min-w-[54px] text-center leading-tight">
                {clockLabel}
              </span>
              {so && (
                <span className="font-mono-num text-[10px] font-bold text-amber-300 leading-tight">
                  PÊN {so.homeScore}–{so.awayScore}
                </span>
              )}
            </div>
            <span className="font-mono-num text-2xl font-bold text-white">{live.awayGoals}</span>
          </div>

          <div className="flex items-center gap-2.5">
            <ClubCrest
              clubId={awayClub.id}
              size={34}
              primaryColor={awayClub.primaryColor}
              secondaryColor={awayClub.secondaryColor}
              accentColor={awayClub.accentColor}
              abbr={awayClub.abbr}
              pattern={awayClub.crestPattern}
            />
            <span className="font-display text-xl font-bold text-white hidden sm:inline">
              {awayClub.shortName}
            </span>
          </div>
        </div>

        {/* Speed controls */}
        <div className="flex items-center gap-1.5 shrink-0">
          {!isBreakPhase && (
            <>
              <button
                onClick={() => setSpeed(speed === 0 ? 1 : 0)}
                className="p-2 rounded bg-slate-800 hover:bg-slate-700 text-slate-200 cursor-pointer"
                title={speed === 0 ? 'Continuar' : 'Pausar'}
              >
                {speed === 0 ? <Play className="w-3.5 h-3.5" /> : <Pause className="w-3.5 h-3.5" />}
              </button>
              {([1, 2, 4] as const).map((sp) => (
                <button
                  key={sp}
                  onClick={() => setSpeed(sp)}
                  className={`px-2.5 py-1.5 text-xs font-mono-num rounded cursor-pointer ${
                    speed === sp ? 'bg-emerald-600 text-white' : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
                  }`}
                >
                  {sp}x
                </button>
              ))}
              <button
                onClick={handleSimulateRest}
                className="ml-1 flex items-center gap-1 px-3 py-1.5 bg-slate-800 hover:bg-slate-700 text-xs font-medium text-slate-200 rounded cursor-pointer"
              >
                <FastForward className="w-3.5 h-3.5" />
                Simular
              </button>
            </>
          )}
        </div>
      </header>

      {/* Main Match Area */}
      <div className="flex-1 grid grid-cols-1 xl:grid-cols-12 gap-4 p-4 overflow-y-auto">
        {/* Left: Live 2D Pitch Canvas + Touchline controls */}
        <div className="xl:col-span-8 flex flex-col gap-3">
          <div className="relative bg-[#093e23] rounded-lg overflow-hidden border border-emerald-900/60 flex items-center justify-center">
            <canvas
              ref={canvasRef}
              width={920}
              height={540}
              className="w-full h-auto block max-h-[58vh] object-contain"
            />

            {/* Live Action Badge (Top-Left) */}
            {live.ballActionLabel && !isBreakPhase && !live.varReview && (
              <div className="absolute top-3 left-3 pointer-events-none">
                <div
                  className={`px-2.5 py-1 rounded text-[10px] font-mono-num font-bold tracking-wider uppercase shadow-md border ${
                    live.ballActionLabel === 'PÊNALTI!' || live.ballActionLabel === 'GOL DE PÊNALTI'
                      ? 'bg-amber-600/95 border-amber-300/80 text-white'
                      : live.ballActionLabel === 'IMPEDIMENTO'
                      ? 'bg-orange-600/90 border-orange-300/60 text-white'
                      : live.ballActionLabel === 'LANÇAMENTO'
                      ? 'bg-sky-600/90 border-sky-300/60 text-white'
                      : live.ballActionLabel === 'DRIBLE'
                      ? 'bg-indigo-600/90 border-indigo-300/60 text-white'
                      : live.ballActionLabel === 'FINALIZAÇÃO'
                      ? 'bg-emerald-600/90 border-emerald-300/60 text-white'
                      : 'bg-[#080d17]/85 border-slate-600/70 text-slate-100'
                  }`}
                >
                  {live.ballActionLabel}
                </div>
              </div>
            )}

            {/* VAR Review Broadcast Banner */}
            {live.varReview && (
              <div className="absolute inset-x-0 top-5 flex justify-center pointer-events-none px-4">
                <div
                  className={`px-6 py-2.5 rounded-md border-2 shadow-2xl flex flex-col items-center text-center ${
                    live.varReview.decision === 'checking'
                      ? 'bg-amber-950/95 border-amber-400 text-amber-100'
                      : live.varReview.decision === 'confirmed'
                      ? 'bg-emerald-950/95 border-emerald-400 text-emerald-100'
                      : 'bg-rose-950/95 border-rose-400 text-rose-100'
                  }`}
                >
                  <div className="font-display text-lg font-bold tracking-wider flex items-center gap-2">
                    <span
                      className={`inline-block w-2.5 h-2.5 rounded-full ${
                        live.varReview.decision === 'checking'
                          ? 'bg-amber-400 animate-pulse'
                          : live.varReview.decision === 'confirmed'
                          ? 'bg-emerald-400'
                          : 'bg-rose-400'
                      }`}
                    />
                    {live.varReview.decision === 'checking'
                      ? 'VAR · REVISANDO IMPEDIMENTO'
                      : live.varReview.decision === 'confirmed'
                      ? 'GOL CONFIRMADO PELO VAR'
                      : 'GOL ANULADO · IMPEDIMENTO'}
                  </div>
                  <div className="text-[11px] font-medium opacity-90 mt-0.5">
                    {live.varReview.playerName}
                    {live.varReview.decision === 'checking'
                      ? ' · Traçando linhas de impedimento...'
                      : live.varReview.decision === 'confirmed'
                      ? ' · Posição legal confirmada!'
                      : ' · Posição irregular na origem da jogada'}
                  </div>
                </div>
              </div>
            )}

            {/* Offside Flash Overlay */}
            {live.offsideFlash && !live.varReview && (
              <div className="absolute inset-x-0 top-6 flex justify-center pointer-events-none">
                <div className="px-5 py-2 rounded-md bg-orange-600/95 border border-orange-300/70 text-white font-display text-lg font-bold tracking-wide shadow-xl">
                  IMPEDIMENTO · {live.offsideFlash.playerName.split(' ').slice(-1)[0].toUpperCase()}
                </div>
              </div>
            )}

            {/* Goal Flash Overlay */}
            {live.goalFlash && !live.varReview && (
              <div className="absolute inset-x-0 top-6 flex justify-center pointer-events-none">
                <div className="px-6 py-2.5 rounded-md bg-emerald-600 border border-emerald-300/70 text-white font-display text-2xl font-bold tracking-wide shadow-xl">
                  GOL · {live.goalFlash.scorer.toUpperCase()}
                </div>
              </div>
            )}

            {/* In-Match Penalty Kick Banner (Bottom-Center so pitch & spot stay visible!) */}
            {live.pendingPenalty && live.pendingPenalty.status === 'awaiting_kick' && !isBreakPhase && (
              <div className="absolute inset-x-0 bottom-4 flex justify-center px-4">
                <div className="bg-[#080d17]/95 border-2 border-amber-400/80 rounded-lg px-4 py-3 shadow-2xl max-w-xl w-full flex flex-wrap items-center justify-between gap-3">
                  <div className="min-w-0">
                    <div className="flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-amber-300">
                      <Target className="w-3.5 h-3.5" />
                      Pênalti · {(live.pendingPenalty.team === 'home' ? homeClub : awayClub).shortName}
                    </div>
                    <div className="text-xs text-slate-200 mt-0.5 truncate">
                      {live.pendingPenalty.takerName} contra {live.pendingPenalty.gkName}
                    </div>
                  </div>
                  {live.pendingPenalty.team === userTeam ? (
                    <div className="flex items-center gap-2 flex-wrap">
                      <select
                        value={penTakerId || live.pendingPenalty.takerId}
                        onChange={(e) => setPenTakerId(e.target.value)}
                        className="px-2.5 py-1.5 bg-[#0e1625] border border-slate-700 rounded text-xs text-white focus:outline-none focus:border-amber-400"
                      >
                        {userDots.map((d) => {
                          const pl = state.players[d.playerId];
                          return (
                            <option key={d.playerId} value={d.playerId}>
                              #{d.number} {d.name} (BP {pl?.attributes.setPieces ?? 10} · Fin {pl?.attributes.finishing ?? 10})
                            </option>
                          );
                        })}
                      </select>
                      <button
                        onClick={handleTakeInMatchPenalty}
                        className="px-4 py-1.5 bg-amber-500 hover:bg-amber-400 text-[#080d17] text-xs font-bold rounded transition-colors cursor-pointer"
                      >
                        Cobrar Pênalti
                      </button>
                    </div>
                  ) : (
                    <button
                      onClick={handleTakeInMatchPenalty}
                      className="px-4 py-1.5 bg-slate-800 hover:bg-slate-700 border border-slate-600 text-slate-100 text-xs font-semibold rounded cursor-pointer"
                    >
                      Acompanhar Cobrança
                    </button>
                  )}
                </div>
              </div>
            )}

            {/* Pre-Match Team Talk Overlay */}
            {live.phase === 'pre' && !preTalkDone && (
              <div className="absolute inset-0 bg-[#080d17]/82 backdrop-blur-xs flex flex-col items-center justify-center gap-4 p-6">
                <div className="text-[11px] text-emerald-400 font-semibold uppercase tracking-wider">
                  Palestra Pré-Jogo · Vestiário
                </div>
                <div className="font-display text-3xl font-bold text-white text-center">
                  {homeClub.shortName} × {awayClub.shortName}
                </div>
                <p className="text-xs text-slate-300 text-center max-w-md">
                  Defina o tom da sua conversa antes da bola rolar para motivar o elenco e influenciar o ímpeto inicial.
                </p>
                <div className="flex flex-wrap items-center justify-center gap-2 max-w-xl">
                  {([
                    ['inspirar', 'Inspirar o Grupo'],
                    ['exigir', 'Exigir Vitória'],
                    ['elogiar', 'Mostrar Confiança'],
                    ['tranquilizar', 'Tirar Pressão'],
                    ['foco_defensivo', 'Foco Defensivo'],
                  ] as [TeamTalkTone, string][]).map(([tone, label]) => (
                    <button
                      key={tone}
                      onClick={() => handleTeamTalk(tone, 'pre')}
                      className="px-3.5 py-2 bg-[#121e33] hover:bg-emerald-600/30 border border-slate-700 hover:border-emerald-500/50 text-xs font-medium text-slate-100 rounded-md transition-colors cursor-pointer"
                    >
                      {label}
                    </button>
                  ))}
                </div>
                <button
                  onClick={() => {
                    sound.playWhistle(false);
                    setPreTalkDone(true);
                  }}
                  className="text-xs text-slate-400 hover:text-white underline underline-offset-4 cursor-pointer"
                >
                  Ir direto para o apito inicial
                </button>
              </div>
            )}

            {/* Halftime Overlay with Team Talk */}
            {live.phase === 'halftime' && (
              <div className="absolute inset-0 bg-[#080d17]/80 backdrop-blur-xs flex flex-col items-center justify-center gap-3.5 p-6">
                <div className="text-xs text-emerald-400 font-semibold uppercase tracking-wider">Intervalo · Vestiário</div>
                <div className="font-display text-4xl font-bold text-white">
                  {homeClub.shortName} {live.homeGoals} × {live.awayGoals} {awayClub.shortName}
                </div>

                {!htTalkDone ? (
                  <>
                    <p className="text-xs text-slate-300 text-center max-w-md">
                      Fale com os jogadores no vestiário antes do segundo tempo:
                    </p>
                    <div className="flex flex-wrap items-center justify-center gap-2 max-w-xl">
                      {([
                        ['inspirar', 'Inspirar Virada'],
                        ['exigir', 'Cobrar Mais'],
                        ['elogiar', 'Elogiar 1º Tempo'],
                        ['tranquilizar', 'Pedir Calma'],
                        ['foco_defensivo', 'Segurar o Resultado'],
                      ] as [TeamTalkTone, string][]).map(([tone, label]) => (
                        <button
                          key={tone}
                          onClick={() => handleTeamTalk(tone, 'halftime')}
                          className="px-3 py-1.5 bg-[#121e33] hover:bg-emerald-600/30 border border-slate-700 hover:border-emerald-500/50 text-xs font-medium text-slate-100 rounded-md transition-colors cursor-pointer"
                        >
                          {label}
                        </button>
                      ))}
                    </div>
                  </>
                ) : talkFeedback ? (
                  <div
                    className={`text-xs px-4 py-2 rounded-md border max-w-md text-center ${
                      talkFeedback.positive
                        ? 'bg-emerald-600/18 border-emerald-500/40 text-emerald-200'
                        : 'bg-amber-600/18 border-amber-500/40 text-amber-200'
                    }`}
                  >
                    {talkFeedback.headline}
                  </div>
                ) : null}

                <div className="flex items-center gap-3 mt-1">
                  <button
                    onClick={handleResumeSecondHalf}
                    className="px-6 py-2.5 bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-semibold rounded-md cursor-pointer"
                  >
                    Iniciar 2º Tempo
                  </button>
                  <button
                    onClick={() => setShowSubs(true)}
                    className="px-4 py-2.5 bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-medium rounded-md cursor-pointer"
                  >
                    Substituições ({subsUsed}/{maxSubs})
                  </button>
                </div>
              </div>
            )}

            {/* Pre Extra Time Overlay (90' ended tied in knockout) */}
            {live.phase === 'pre_extra_time' && (
              <div className="absolute inset-0 bg-[#080d17]/84 backdrop-blur-xs flex flex-col items-center justify-center gap-4 p-6">
                <div className="text-xs text-amber-400 font-semibold uppercase tracking-wider">
                  Prorrogação · 2×15 minutos
                </div>
                <div className="font-display text-4xl font-bold text-white">
                  {homeClub.shortName} {live.homeGoals} × {live.awayGoals} {awayClub.shortName}
                </div>
                <p className="text-xs text-slate-300 text-center max-w-md">
                  Empate persistiu nos 90 minutos. Mais uma substituição foi liberada ({subsUsed}/6). Se seguir empatado aos 120', teremos disputa de pênaltis.
                </p>
                <div className="flex items-center gap-3">
                  <button
                    onClick={handleStartExtraTime}
                    className="px-6 py-2.5 bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-semibold rounded-md cursor-pointer"
                  >
                    Iniciar Prorrogação
                  </button>
                  <button
                    onClick={() => setShowSubs(true)}
                    className="px-4 py-2.5 bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-medium rounded-md cursor-pointer"
                  >
                    Substituições ({subsUsed}/{maxSubs})
                  </button>
                </div>
              </div>
            )}

            {/* Extra Time Halftime Overlay (105') */}
            {live.phase === 'extra_halftime' && (
              <div className="absolute inset-0 bg-[#080d17]/82 backdrop-blur-xs flex flex-col items-center justify-center gap-3.5 p-6">
                <div className="text-xs text-amber-400 font-semibold uppercase tracking-wider">
                  Intervalo da Prorrogação · 105'
                </div>
                <div className="font-display text-4xl font-bold text-white">
                  {homeClub.shortName} {live.homeGoals} × {live.awayGoals} {awayClub.shortName}
                </div>
                <div className="flex items-center gap-3">
                  <button
                    onClick={handleResumeExtraSecond}
                    className="px-6 py-2.5 bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-semibold rounded-md cursor-pointer"
                  >
                    Iniciar 2º Tempo da Prorrogação
                  </button>
                  <button
                    onClick={() => setShowSubs(true)}
                    className="px-4 py-2.5 bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-medium rounded-md cursor-pointer"
                  >
                    Substituições ({subsUsed}/{maxSubs})
                  </button>
                </div>
              </div>
            )}

            {/* Live Penalty Shootout Bottom Bar (keeps pitch animation clear!) */}
            {live.phase === 'penalties' && so && (
              <div className="absolute inset-x-0 bottom-4 flex justify-center px-4">
                <div className="bg-[#080d17]/95 border-2 border-amber-400/75 rounded-lg px-4 py-2.5 shadow-2xl flex flex-wrap items-center justify-between gap-3 max-w-xl w-full">
                  <div className="min-w-0">
                    <div className="text-[10px] font-bold uppercase tracking-wider text-amber-300">
                      {so.isSuddenDeath ? 'Pênaltis · Morte Súbita' : 'Disputa de Pênaltis'}
                    </div>
                    <div className="text-xs text-slate-100 font-medium truncate">
                      {so.lastKick
                        ? `Último: ${so.lastKick.takerName} (${
                            so.lastKick.outcome === 'scored'
                              ? 'Gol'
                              : so.lastKick.outcome === 'saved'
                              ? 'Defesa'
                              : 'Fora'
                          })`
                        : `Próximo: ${(so.nextTeam === 'home' ? homeClub : awayClub).shortName}`}
                    </div>
                  </div>
                  <div className="flex items-center gap-2 shrink-0">
                    <button
                      onClick={handleNextShootoutKick}
                      className="px-4 py-1.5 bg-amber-500 hover:bg-amber-400 text-[#080d17] text-xs font-bold rounded cursor-pointer"
                    >
                      Cobrar Próximo
                    </button>
                    <button
                      onClick={handleFinishShootout}
                      className="px-3 py-1.5 bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-medium rounded cursor-pointer"
                    >
                      Simular Tudo
                    </button>
                  </div>
                </div>
              </div>
            )}

            {/* Fulltime Summary Overlay */}
            {live.phase === 'fulltime' && (
              <div className="absolute inset-0 bg-[#080d17]/88 backdrop-blur-sm flex flex-col items-center justify-center gap-4 p-6">
                <div className="text-xs text-emerald-400 font-semibold">
                  {so?.winner
                    ? 'Fim de Jogo · Decisão nos Pênaltis'
                    : live.wentToExtraTime
                    ? 'Fim de Jogo · Após Prorrogação'
                    : 'Fim de Jogo'}
                </div>
                <div className="flex items-center gap-6">
                  <div className="flex flex-col items-center">
                    <ClubCrest
                      clubId={homeClub.id}
                      size={52}
                      primaryColor={homeClub.primaryColor}
                      secondaryColor={homeClub.secondaryColor}
                      accentColor={homeClub.accentColor}
                      abbr={homeClub.abbr}
                      pattern={homeClub.crestPattern}
                    />
                    <span className="font-display text-xl font-bold text-white mt-1">{homeClub.shortName}</span>
                  </div>
                  <div className="flex flex-col items-center">
                    <div className="font-mono-num text-5xl font-bold text-white">
                      {live.homeGoals} – {live.awayGoals}
                    </div>
                    {so?.winner && (
                      <div className="font-mono-num text-sm font-bold text-amber-300 mt-1">
                        Pênaltis: {so.homeScore} × {so.awayScore} ({(so.winner === 'home' ? homeClub : awayClub).shortName})
                      </div>
                    )}
                  </div>
                  <div className="flex flex-col items-center">
                    <ClubCrest
                      clubId={awayClub.id}
                      size={52}
                      primaryColor={awayClub.primaryColor}
                      secondaryColor={awayClub.secondaryColor}
                      accentColor={awayClub.accentColor}
                      abbr={awayClub.abbr}
                      pattern={awayClub.crestPattern}
                    />
                    <span className="font-display text-xl font-bold text-white mt-1">{awayClub.shortName}</span>
                  </div>
                </div>
                <div className="text-xs text-slate-300">
                  Craque da Partida: <span className="text-amber-300 font-semibold">{motm?.name}</span>{' '}
                  (nota <span className="font-mono-num">{motm?.rating.toFixed(1)}</span>)
                </div>
                <div className="text-xs text-slate-400 font-mono-num">
                  xG {live.stats.homeXg.toFixed(2)} – {live.stats.awayXg.toFixed(2)} · Posse {live.stats.homePossession}% – {100 - live.stats.homePossession}% · Chutes {live.stats.homeShots} – {live.stats.awayShots}
                </div>
                <button
                  onClick={() => onMatchFinished(live)}
                  className="mt-2 px-7 py-2.5 bg-emerald-600 hover:bg-emerald-500 text-white text-sm font-semibold rounded-md transition-colors cursor-pointer"
                >
                  Confirmar Resultado e Voltar
                </button>
              </div>
            )}
          </div>

          {/* Touchline controls bar */}
          <div className="bg-[#0e1625] border border-slate-800 rounded-lg px-4 py-3 flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2 flex-wrap">
              <span className="text-xs text-slate-400 mr-1">Beira de campo:</span>
              {([
                ['encorajar', 'Encorajar'],
                ['cobrar', 'Cobrar Mais'],
                ['focar', 'Focar'],
                ['tranquilizar', 'Calma'],
              ] as const).map(([key, label]) => (
                <button
                  key={key}
                  disabled={live.shoutCooldown > 0 || live.phase === 'fulltime'}
                  onClick={() => handleShout(key)}
                  className="px-3 py-1.5 bg-slate-800 hover:bg-emerald-600/30 disabled:opacity-40 text-slate-200 text-xs font-medium rounded transition-colors cursor-pointer disabled:cursor-not-allowed"
                >
                  {label}
                </button>
              ))}
              {live.shoutCooldown > 0 && (
                <span className="font-mono-num text-[11px] text-slate-500">({live.shoutCooldown}m)</span>
              )}
            </div>

            <div className="flex items-center gap-2.5">
              <select
                value={currentMentality}
                onChange={(e) => handleMentality(e.target.value as Mentality)}
                className="px-3 py-1.5 bg-[#080d17] border border-slate-700 rounded text-xs text-white focus:outline-none focus:border-emerald-500"
              >
                <option value="muito_defensiva">Muito Defensiva</option>
                <option value="defensiva">Defensiva</option>
                <option value="equilibrada">Equilibrada</option>
                <option value="ofensiva">Ofensiva</option>
                <option value="muito_ofensiva">Muito Ofensiva</option>
              </select>

              <button
                onClick={() => setShowSubs(!showSubs)}
                disabled={subsUsed >= maxSubs || live.phase === 'fulltime' || live.phase === 'penalties'}
                className="flex items-center gap-1.5 px-3 py-1.5 bg-emerald-600/20 hover:bg-emerald-600/30 border border-emerald-500/40 disabled:opacity-40 text-emerald-300 text-xs font-medium rounded cursor-pointer"
              >
                <RefreshCw className="w-3.5 h-3.5" />
                Substituições ({subsUsed}/{maxSubs})
              </button>
            </div>
          </div>

          {/* Inline Substitutions Panel */}
          {showSubs && (
            <div className="bg-[#0e1625] border border-emerald-500/40 rounded-lg p-4 flex flex-wrap items-end gap-3">
              <div className="flex-1 min-w-[180px]">
                <label className="block text-[11px] text-slate-400 mb-1">Sai (em campo)</label>
                <select
                  value={subOutId}
                  onChange={(e) => setSubOutId(e.target.value)}
                  className="w-full px-3 py-2 bg-[#080d17] border border-slate-700 rounded text-xs text-white"
                >
                  <option value="">Selecione quem sai...</option>
                  {userDots.map((d) => (
                    <option key={d.playerId} value={d.playerId}>
                      #{d.number} {d.name} (Cond. {Math.round(d.condition)}% · Nota {d.rating.toFixed(1)})
                    </option>
                  ))}
                </select>
              </div>
              <div className="flex-1 min-w-[180px]">
                <label className="block text-[11px] text-slate-400 mb-1">Entra (banco)</label>
                <select
                  value={subInId}
                  onChange={(e) => setSubInId(e.target.value)}
                  className="w-full px-3 py-2 bg-[#080d17] border border-slate-700 rounded text-xs text-white"
                >
                  <option value="">Selecione quem entra...</option>
                  {userBench.map((p) => (
                    <option key={p.id} value={p.id}>
                      #{p.number} {p.name} ({p.position} · OVR {p.overall})
                    </option>
                  ))}
                </select>
              </div>
              <button
                onClick={handleDoSub}
                disabled={!subOutId || !subInId}
                className="px-4 py-2 bg-emerald-600 hover:bg-emerald-500 disabled:opacity-40 text-white text-xs font-semibold rounded cursor-pointer"
              >
                Confirmar Troca
              </button>
              <button
                onClick={() => setShowSubs(false)}
                className="px-3 py-2 bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs rounded cursor-pointer"
              >
                Fechar
              </button>
            </div>
          )}
        </div>

        {/* Right: Lateral Penalty Shootout Panel (when active), Stats, Commentary, Ratings */}
        <div className="xl:col-span-4 flex flex-col gap-3 max-h-[calc(100vh-92px)]">
          {/* Lateral Penalty Shootout Panel */}
          {so && (
            <div className="bg-[#0e1625] border border-amber-500/50 rounded-lg p-3.5 space-y-3 shrink-0">
              <div className="flex items-center justify-between pb-2 border-b border-slate-800">
                <div className="flex items-center gap-1.5">
                  <Target className="w-4 h-4 text-amber-400" />
                  <h3 className="font-display text-sm font-bold text-white">
                    Disputa de Pênaltis
                  </h3>
                </div>
                <span className="text-[10px] font-semibold uppercase tracking-wider text-amber-300">
                  {so.winner ? 'Encerrada' : so.isSuddenDeath ? 'Morte Súbita' : `Série de 5`}
                </span>
              </div>

              {/* Side-by-side scoreboard + 5-dot visual tracker */}
              {(['home', 'away'] as const).map((side) => {
                const club = side === 'home' ? homeClub : awayClub;
                const sideScore = side === 'home' ? so.homeScore : so.awayScore;
                const sideKicks = so.kicks.filter((k) => k.team === side);
                const slotCount = Math.max(5, sideKicks.length + (so.nextTeam === side && !so.winner ? 1 : 0));
                return (
                  <div key={side} className="space-y-1">
                    <div className="flex items-center justify-between gap-2 text-xs">
                      <div className="flex items-center gap-2 min-w-0">
                        <ClubCrest
                          clubId={club.id}
                          size={18}
                          primaryColor={club.primaryColor}
                          secondaryColor={club.secondaryColor}
                          accentColor={club.accentColor}
                          abbr={club.abbr}
                          pattern={club.crestPattern}
                        />
                        <span className={`font-semibold truncate ${so.nextTeam === side && !so.winner ? 'text-amber-300' : 'text-slate-100'}`}>
                          {club.shortName}
                        </span>
                      </div>
                      <div className="flex items-center gap-1.5 shrink-0">
                        <div className="flex items-center gap-1">
                          {Array.from({ length: slotCount }).map((_, idx) => {
                            const rec = sideKicks[idx];
                            const isNext = !rec && idx === sideKicks.length && so.nextTeam === side && !so.winner;
                            return (
                              <span
                                key={idx}
                                title={
                                  rec
                                    ? `${rec.round}º: ${rec.takerName} (${rec.outcome === 'scored' ? 'Gol' : rec.outcome === 'saved' ? 'Defesa' : 'Fora'})`
                                    : `${idx + 1}º pênalti`
                                }
                                className={`w-4 h-4 rounded-full flex items-center justify-center text-[9px] font-bold border ${
                                  rec?.outcome === 'scored'
                                    ? 'bg-emerald-600 border-emerald-400 text-white'
                                    : rec
                                    ? 'bg-rose-600 border-rose-400 text-white'
                                    : isNext
                                    ? 'border-amber-400 bg-amber-500/20 animate-pulse'
                                    : 'border-slate-700 bg-[#080d17]'
                                }`}
                              >
                                {rec?.outcome === 'scored' ? (
                                  <Check className="w-2.5 h-2.5" />
                                ) : rec ? (
                                  <X className="w-2.5 h-2.5" />
                                ) : null}
                              </span>
                            );
                          })}
                        </div>
                        <span className="font-mono-num text-sm font-bold text-white w-5 text-right">
                          {sideScore}
                        </span>
                      </div>
                    </div>
                  </div>
                );
              })}

              {/* Kick-by-kick recent list */}
              {so.kicks.length > 0 && (
                <div className="max-h-[115px] overflow-y-auto border-t border-slate-800/80 pt-2 space-y-1 text-[11px]">
                  {[...so.kicks].reverse().map((k, idx) => (
                    <div key={`${k.team}-${k.round}-${idx}`} className="flex items-center justify-between gap-2 px-1.5 py-0.5 rounded bg-[#0b1220]">
                      <span className="text-slate-300 truncate">
                        <span className="font-mono-num text-slate-500 mr-1">#{k.round}</span>
                        <span className="text-slate-400 mr-1">{(k.team === 'home' ? homeClub : awayClub).abbr}</span>
                        {k.takerName.split(' ').slice(-1)[0]}
                      </span>
                      <span
                        className={`font-semibold shrink-0 ${
                          k.outcome === 'scored' ? 'text-emerald-400' : 'text-rose-400'
                        }`}
                      >
                        {k.outcome === 'scored' ? 'Gol' : k.outcome === 'saved' ? 'Defesa' : 'Fora'}
                      </span>
                    </div>
                  ))}
                </div>
              )}

              {/* Upcoming Shootout Order (reorderable for User Club) */}
              {!so.winner && (
                <div className="border-t border-slate-800/80 pt-2 space-y-1.5">
                  <div className="text-[10px] font-semibold uppercase tracking-wider text-slate-400">
                    Ordem de Cobrança ({(userIsHome ? homeClub : awayClub).shortName})
                  </div>
                  <div className="max-h-[108px] overflow-y-auto space-y-1">
                    {(userIsHome ? so.homeOrder : so.awayOrder).map((pid, idx) => {
                      const taken = userIsHome ? so.homeTaken : so.awayTaken;
                      if (idx < taken || idx >= taken + 4) return null;
                      const dot = live.dots.find((d) => d.playerId === pid);
                      const pl = state.players[pid];
                      return (
                        <div key={pid} className="flex items-center justify-between gap-2 px-2 py-1 rounded bg-[#080d17] text-[11px]">
                          <span className="truncate text-slate-200">
                            <span className="font-mono-num text-amber-300 mr-1.5">{idx + 1}º</span>
                            {dot?.name || pl?.name || 'Jogador'}
                          </span>
                          <div className="flex items-center gap-0.5 shrink-0">
                            <button
                              type="button"
                              disabled={idx <= taken}
                              onClick={() => handleSwapShootoutOrder(idx, idx - 1)}
                              className="p-0.5 text-slate-400 hover:text-white disabled:opacity-25 cursor-pointer"
                              title="Subir na ordem"
                            >
                              <ArrowUp className="w-3 h-3" />
                            </button>
                            <button
                              type="button"
                              disabled={idx >= (userIsHome ? so.homeOrder : so.awayOrder).length - 1}
                              onClick={() => handleSwapShootoutOrder(idx, idx + 1)}
                              className="p-0.5 text-slate-400 hover:text-white disabled:opacity-25 cursor-pointer"
                              title="Descer na ordem"
                            >
                              <ArrowDown className="w-3 h-3" />
                            </button>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}
            </div>
          )}

          {/* Live Match Stats */}
          {!live.penaltyShootout && (
          <div className="bg-[#0e1625] border border-slate-800 rounded-lg p-4 space-y-2.5 shrink-0">
            <div className="flex items-center justify-between text-xs font-semibold pb-1.5 border-b border-slate-800">
              <span className="text-emerald-400">{homeClub.abbr}</span>
              <span className="text-slate-300">Estatísticas ao Vivo</span>
              <span className="text-sky-400">{awayClub.abbr}</span>
            </div>
            {statBar('Posse de Bola', live.stats.homePossession, 100 - live.stats.homePossession, (v) => `${v}%`)}
            {statBar('Gols Esperados (xG)', live.stats.homeXg, live.stats.awayXg, (v) => v.toFixed(2))}
            {statBar('Finalizações', live.stats.homeShots, live.stats.awayShots)}
            {statBar('No Alvo', live.stats.homeOnTarget, live.stats.awayOnTarget)}
            {statBar('Passes', live.stats.homePasses, live.stats.awayPasses)}
            {statBar('Dribles', live.stats.homeDribbles, live.stats.awayDribbles)}
            {statBar('Impedimentos', live.stats.homeOffsides, live.stats.awayOffsides)}
            {statBar('Defesas / Escanteios', live.stats.homeSaves + live.stats.homeCorners, live.stats.awaySaves + live.stats.awayCorners)}
            {statBar('Faltas', live.stats.homeFouls, live.stats.awayFouls)}
          </div>
          )}

          {/* Live Play-by-play Commentary */}
          <div className="bg-[#0e1625] border border-slate-800 rounded-lg flex flex-col flex-1 min-h-[200px] overflow-hidden">
            <div className="px-4 py-2.5 border-b border-slate-800 flex items-center justify-between">
              <h3 className="font-display text-base font-bold text-white">Narração em Tempo Real</h3>
              <span className="text-[11px] text-slate-500">{live.events.length} lances</span>
            </div>
            <div className="overflow-y-auto p-3 space-y-2 flex-1">
              {live.events.map((ev, idx) => (
                <div
                  key={`${ev.minute}-${idx}`}
                  className={`text-xs leading-relaxed px-3 py-2 rounded ${
                    ev.type === 'goal' || ev.type === 'penalty_goal'
                      ? 'bg-emerald-600/20 border border-emerald-500/40 text-emerald-200 font-medium'
                      : ev.type === 'penalty_miss'
                      ? 'bg-rose-600/18 border border-rose-500/45 text-rose-200 font-medium'
                      : ev.type === 'extra_time' || ev.type === 'penalties'
                      ? 'bg-amber-500/20 border border-amber-400/50 text-amber-200 font-medium'
                      : ev.type === 'var_review'
                      ? 'bg-amber-500/20 border border-amber-400/60 text-amber-200 font-medium'
                      : ev.type === 'var_confirm'
                      ? 'bg-emerald-500/18 border border-emerald-400/50 text-emerald-200 font-medium'
                      : ev.type === 'var_cancel'
                      ? 'bg-rose-600/22 border border-rose-500/60 text-rose-200 font-medium'
                      : ev.type === 'offside'
                      ? 'bg-orange-500/18 border border-orange-400/45 text-orange-200'
                      : ev.type === 'through_ball'
                      ? 'bg-sky-500/12 border border-sky-500/25 text-sky-200'
                      : ev.type === 'dribble'
                      ? 'bg-indigo-500/12 border border-indigo-500/25 text-indigo-200'
                      : ev.type === 'red'
                      ? 'bg-rose-600/20 border border-rose-500/40 text-rose-200'
                      : ev.type === 'yellow'
                      ? 'bg-amber-500/12 text-amber-200'
                      : ev.type === 'shot_saved'
                      ? 'bg-sky-500/12 text-sky-200'
                      : 'bg-[#0b1220] text-slate-300'
                  }`}
                >
                  <span className="font-mono-num text-[11px] text-slate-400 mr-2">
                    {ev.minute}'{ev.addedTime ? `+${ev.addedTime}` : ''}
                  </span>
                  {ev.text}
                </div>
              ))}
            </div>
          </div>

          {/* Live Player Ratings (User Club) */}
          <div className="bg-[#0e1625] border border-slate-800 rounded-lg p-3 max-h-[200px] overflow-y-auto shrink-0">
            <div className="flex items-center justify-between gap-2 mb-2">
              <div className="text-[11px] font-semibold text-slate-400">
                Notas em Campo · {userIsHome ? homeClub.shortName : awayClub.shortName}
              </div>
              {subsUsed < maxSubs && live.phase !== 'fulltime' && live.phase !== 'penalties' && (
                <span className="text-[10px] text-slate-500">Clique para substituir</span>
              )}
            </div>
            <div className="grid grid-cols-2 gap-x-3 gap-y-1 text-[11px]">
              {live.dots
                .filter((d) => d.team === userTeam)
                .map((d) => {
                  const cond = Math.round(d.condition);
                  const condColor =
                    cond < 65 ? 'text-rose-400' : cond < 78 ? 'text-amber-400' : 'text-slate-500';
                  const goalCount = live.events.filter(
                    (ev) =>
                      (ev.type === 'goal' || ev.type === 'penalty_goal') &&
                      ev.playerId === d.playerId
                  ).length;
                  const canSub = !d.red && subsUsed < maxSubs && live.phase !== 'fulltime' && live.phase !== 'penalties';
                  return (
                    <button
                      key={d.playerId}
                      type="button"
                      disabled={!canSub}
                      onClick={() => {
                        setSubOutId(d.playerId);
                        setShowSubs(true);
                      }}
                      title={
                        d.red
                          ? `${d.name} (Expulso)`
                          : `${d.name} · Condição ${cond}% · Nota ${d.rating.toFixed(1)}`
                      }
                      className={`flex items-center justify-between gap-1.5 px-1.5 py-1 rounded text-left transition-colors ${
                        d.red
                          ? 'opacity-50 cursor-default'
                          : canSub
                          ? 'hover:bg-[#152238] cursor-pointer'
                          : 'cursor-default'
                      }`}
                    >
                      <span className="text-slate-300 truncate flex items-center gap-1 min-w-0">
                        <span className="truncate">
                          #{d.number} {d.name.split(' ').slice(-1)[0]}
                        </span>
                        {goalCount > 0 && (
                          <span className="text-[9px] font-bold text-emerald-400 shrink-0">
                            ●{goalCount > 1 ? goalCount : ''}
                          </span>
                        )}
                        {d.red ? (
                          <span className="inline-block w-2 h-2.5 rounded-[1px] bg-rose-500 shrink-0" title="Vermelho" />
                        ) : d.yellow ? (
                          <span className="inline-block w-2 h-2.5 rounded-[1px] bg-amber-400 shrink-0" title="Amarelo" />
                        ) : null}
                      </span>
                      <span className="flex items-center gap-1.5 shrink-0 font-mono-num">
                        {!d.red && <span className={`text-[10px] ${condColor}`}>{cond}%</span>}
                        <span className={getRatingColorClass(d.rating)}>
                          {d.rating.toFixed(1)}
                        </span>
                      </span>
                    </button>
                  );
                })}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
