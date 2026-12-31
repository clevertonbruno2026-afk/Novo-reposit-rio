import {
  BallActionVisual,
  Fixture,
  LiveMatchState,
  Mentality,
  PenaltyKickRecord,
  PenaltyShootoutState,
  PitchDot,
  Player,
  SaveState,
} from '../types/fm';
import { clamp, FORMATIONS } from './attributes';
import { checkAndAdvanceCupRounds, getTeamStrength, pickBestLineup } from './season';
import { evaluateUserBoardConfidence } from './jobMarket';

const MENTALITY_MOD: Record<Mentality, number> = {
  muito_defensiva: -0.28,
  defensiva: -0.14,
  equilibrada: 0,
  ofensiva: 0.14,
  muito_ofensiva: 0.28,
};

function buildDotsForSide(
  clubId: string,
  team: 'home' | 'away',
  state: SaveState,
  lineupIds: string[]
): PitchDot[] {
  const tac = state.tactics[clubId];
  const formation = tac?.formation || '4-3-3';
  const slots = FORMATIONS[formation];

  return lineupIds.slice(0, 11).map((pid, idx) => {
    const p = state.players[pid];
    const slot = slots[idx] || slots[0];
    const baseX = team === 'home' ? slot.matchX : 100 - slot.matchX;
    const baseY = team === 'home' ? slot.matchY : 100 - slot.matchY;
    return {
      playerId: pid,
      name: p?.name || `Jogador ${idx + 1}`,
      number: p?.number || idx + 1,
      team,
      isGK: idx === 0,
      baseX,
      baseY,
      x: team === 'home' ? Math.min(46, baseX) : Math.max(54, baseX),
      y: baseY,
      targetX: baseX,
      targetY: baseY,
      vx: 0,
      vy: 0,
      rating: 6.7,
      yellow: false,
      red: false,
      condition: p?.condition ?? 95,
    };
  });
}

export function createLiveMatch(fixture: Fixture, state: SaveState): LiveMatchState {
  const homeTac = state.tactics[fixture.homeClubId];
  const awayTac = state.tactics[fixture.awayClubId];

  const homePick =
    homeTac?.startingXI?.length === 11
      ? { startingXI: homeTac.startingXI, bench: homeTac.bench }
      : pickBestLineup(fixture.homeClubId, homeTac?.formation || '4-3-3', state.players);
  const awayPick =
    awayTac?.startingXI?.length === 11
      ? { startingXI: awayTac.startingXI, bench: awayTac.bench }
      : pickBestLineup(fixture.awayClubId, awayTac?.formation || '4-3-3', state.players);

  const dots = [
    ...buildDotsForSide(fixture.homeClubId, 'home', state, homePick.startingXI),
    ...buildDotsForSide(fixture.awayClubId, 'away', state, awayPick.startingXI),
  ];

  const homeClub = state.clubs[fixture.homeClubId];
  const awayClub = state.clubs[fixture.awayClubId];
  const kickoffDot = dots.find((d) => d.team === 'home' && !d.isGK) || dots[0];

  const needsExtraTime = fixture.stage === 'knockout' || fixture.competition === 'copa_mundial';

  return {
    fixtureId: fixture.id,
    homeClubId: fixture.homeClubId,
    awayClubId: fixture.awayClubId,
    minute: 0,
    addedTime: 0,
    phase: 'pre',
    needsExtraTime,
    wentToExtraTime: false,
    homeGoals: 0,
    awayGoals: 0,
    homeMentality: homeTac?.mentality || 'equilibrada',
    awayMentality: awayTac?.mentality || 'equilibrada',
    homeMomentum: 6,
    homeSubsUsed: 0,
    awaySubsUsed: 0,
    homeLineup: [...homePick.startingXI],
    homeBench: [...homePick.bench],
    awayLineup: [...awayPick.startingXI],
    awayBench: [...awayPick.bench],
    ballX: 50,
    ballY: 50,
    ballTargetX: 50,
    ballTargetY: 50,
    ballOwnerTeam: 'home',
    ballCarrierId: kickoffDot?.playerId || null,
    ballTrail: [],
    ballAction: null,
    ballActionLabel: null,
    offsideFlash: null,
    varReview: null,
    pendingVarGoal: null,
    pendingPenalty: null,
    penaltyShootout: null,
    dots,
    events: [
      {
        minute: 0,
        type: 'kickoff',
        text: `Tudo pronto no ${homeClub?.stadium || 'estádio'}! ${homeClub?.shortName} e ${awayClub?.shortName} se enfrentam agora.`,
      },
    ],
    stats: {
      homePossession: 50,
      homeShots: 0,
      awayShots: 0,
      homeOnTarget: 0,
      awayOnTarget: 0,
      homeXg: 0,
      awayXg: 0,
      homeCorners: 0,
      awayCorners: 0,
      homeFouls: 0,
      awayFouls: 0,
      homeYellows: 0,
      awayYellows: 0,
      homeReds: 0,
      awayReds: 0,
      homeSaves: 0,
      awaySaves: 0,
      homeOffsides: 0,
      awayOffsides: 0,
      homePasses: 0,
      awayPasses: 0,
      homeDribbles: 0,
      awayDribbles: 0,
    },
    goalFlash: null,
    shoutCooldown: 0,
  };
}

function dist(ax: number, ay: number, bx: number, by: number): number {
  return Math.hypot(bx - ax, by - ay);
}

function pickRandomFieldDot(
  dots: PitchDot[],
  team: 'home' | 'away',
  preferAttack = false,
  excludeId?: string
): PitchDot {
  const pool = dots.filter((d) => d.team === team && !d.isGK && !d.red && d.playerId !== excludeId);
  if (!pool.length) return dots.find((d) => d.team === team && !d.red) || dots[0];
  if (!preferAttack) return pool[Math.floor(Math.random() * pool.length)];

  const weighted = pool.map((d) => {
    const attackPos = team === 'home' ? d.baseX : 100 - d.baseX;
    return { d, w: Math.max(1, (attackPos - 15) * 0.14) };
  });
  const total = weighted.reduce((s, x) => s + x.w, 0);
  let r = Math.random() * total;
  for (const x of weighted) {
    r -= x.w;
    if (r <= 0) return x.d;
  }
  return pool[pool.length - 1];
}

function getLastDefenderX(dots: PitchDot[], defTeam: 'home' | 'away'): number {
  const defenders = dots.filter((d) => d.team === defTeam && !d.isGK && !d.red);
  if (defenders.length === 0) return defTeam === 'home' ? 12 : 88;
  // Home defends left (low X), Away defends right (high X)
  if (defTeam === 'home') {
    const sorted = [...defenders].sort((a, b) => a.x - b.x);
    return clamp(sorted[0]?.x ?? 18, 12, 50);
  }
  const sorted = [...defenders].sort((a, b) => b.x - a.x);
  return clamp(sorted[0]?.x ?? 82, 50, 88);
}

function setBallAction(
  live: LiveMatchState,
  action: Omit<BallActionVisual, 'progress'>
): void {
  live.ballAction = { ...action, progress: 0 };
  live.ballTargetX = action.toX;
  live.ballTargetY = action.toY;
  live.ballActionLabel = action.label || null;
}

function positionTeamShape(
  live: LiveMatchState,
  carrier: PitchDot,
  attTeam: 'home' | 'away',
  defTeam: 'home' | 'away'
): void {
  const ballShiftX = (live.ballTargetX - 50) * 0.46;
  const ballShiftY = (live.ballTargetY - 50) * 0.28;

  // Find 2 nearest defenders to press the ball carrier
  const defField = live.dots
    .filter((d) => d.team === defTeam && !d.isGK && !d.red)
    .sort((a, b) => dist(a.x, a.y, carrier.x, carrier.y) - dist(b.x, b.y, carrier.x, carrier.y));
  const presser1 = defField[0]?.playerId;
  const presser2 = defField[1]?.playerId;

  // Pick 2 attacking teammates making dynamic off-the-ball runs ahead of the ball
  const attField = live.dots
    .filter((d) => d.team === attTeam && !d.isGK && !d.red && d.playerId !== carrier.playerId)
    .sort((a, b) => {
      const aa = attTeam === 'home' ? a.baseX : 100 - a.baseX;
      const bb = attTeam === 'home' ? b.baseX : 100 - b.baseX;
      return bb - aa;
    });
  const runner1 = attField[0]?.playerId;
  const runner2 = attField[1]?.playerId;

  const defGoalX = defTeam === 'home' ? 3 : 97;

  live.dots.forEach((d) => {
    if (d.red) return;
    d.condition = Math.max(48, d.condition - (0.32 + Math.random() * 0.16));

    if (d.isGK) {
      d.targetX = d.team === 'home' ? 5.2 : 94.8;
      // GK shifts vertically toward ball angle
      d.targetY = clamp(50 + (live.ballTargetY - 50) * 0.28, 37, 63);
      return;
    }

    const mentalityShift =
      d.team === 'home'
        ? MENTALITY_MOD[live.homeMentality] * 17
        : -MENTALITY_MOD[live.awayMentality] * 17;

    if (d.playerId === carrier.playerId) {
      // Ball carrier moves directly to the target point of action
      d.targetX = clamp(live.ballTargetX, 10, 90);
      d.targetY = clamp(live.ballTargetY, 8, 92);
      return;
    }

    if (d.playerId === presser1) {
      // Primary defender closes down between carrier and goal
      d.targetX = clamp(carrier.targetX * 0.8 + defGoalX * 0.2, 10, 90);
      d.targetY = clamp(carrier.targetY + (50 - carrier.targetY) * 0.08 + (Math.random() - 0.5) * 3, 10, 90);
      return;
    }

    if (d.playerId === presser2) {
      // Secondary defender covers inside passing lane
      d.targetX = clamp(carrier.targetX * 0.65 + defGoalX * 0.35 + (d.team === 'home' ? -3 : 3), 10, 90);
      d.targetY = clamp(carrier.targetY * 0.6 + 50 * 0.4 + (Math.random() - 0.5) * 12, 10, 90);
      return;
    }

    if (d.playerId === runner1 || d.playerId === runner2) {
      // Dynamic forward runs into space to receive through-balls
      const surge = attTeam === 'home' ? 10 + Math.random() * 8 : -(10 + Math.random() * 8);
      d.targetX = clamp(d.baseX + ballShiftX * 0.85 + surge + mentalityShift, 12, 91);
      d.targetY = clamp(d.baseY + (Math.random() - 0.5) * 16, 10, 90);
      return;
    }

    const spreadX = (Math.random() - 0.5) * 6;
    const spreadY = (Math.random() - 0.5) * 7;
    const compactPush = d.team === attTeam ? (attTeam === 'home' ? 4 : -4) : 0;
    d.targetX = clamp(d.baseX + ballShiftX * 0.72 + mentalityShift + compactPush + spreadX, 11, 89);
    d.targetY = clamp(d.baseY + ballShiftY + spreadY, 8, 92);
  });
}

function finalizeGoal(
  live: LiveMatchState,
  state: SaveState,
  team: 'home' | 'away',
  scorerId: string,
  scorerName: string,
  assistName: string | undefined,
  gkId: string | undefined,
  minDisplay: number,
  added: number | undefined,
  fromVar: boolean
): void {
  const clubId = team === 'home' ? live.homeClubId : live.awayClubId;
  const club = state.clubs[clubId];
  const shooterDot = live.dots.find((d) => d.playerId === scorerId);
  const assisterDot = assistName ? live.dots.find((d) => d.name === assistName) : undefined;
  const gkDot = gkId ? live.dots.find((d) => d.playerId === gkId) : live.dots.find((d) => d.team !== team && d.isGK);

  if (team === 'home') {
    live.homeGoals += 1;
    live.homeMomentum = clamp(live.homeMomentum + 12, -50, 50);
  } else {
    live.awayGoals += 1;
    live.homeMomentum = clamp(live.homeMomentum - 12, -50, 50);
  }

  if (shooterDot) shooterDot.rating = clamp((shooterDot.rating + 0.9) * 10, 50, 100) / 10;
  if (assisterDot && assisterDot.playerId !== scorerId) {
    assisterDot.rating = clamp((assisterDot.rating + 0.45) * 10, 50, 100) / 10;
  }
  if (gkDot) gkDot.rating = clamp((gkDot.rating - 0.3) * 10, 50, 100) / 10;

  live.goalFlash = { team, scorer: scorerName, timer: 4 };

  const phrases = [
    `GOLAÇO! ${scorerName}${assistName ? ` recebe de ${assistName},` : ''} limpa a marcação e manda no ângulo!`,
    `GOL DO ${club?.shortName.toUpperCase()}! ${scorerName} finaliza de primeira sem chance para ${gkDot?.name || 'o goleiro'}!`,
    `É REDE! Grande jogada coletiva terminando nos pés de ${scorerName}, que empurra para o gol!`,
    `GOOOL! ${scorerName} bate colocado com categoria e explode a torcida!`,
  ];

  live.events.unshift({
    minute: minDisplay,
    addedTime: added,
    type: 'goal',
    teamId: clubId,
    playerId: scorerId,
    playerName: scorerName,
    assistName: assisterDot && assisterDot.playerId !== scorerId ? assistName : undefined,
    text: fromVar
      ? `GOL CONFIRMADO PELO VAR! Posição legal de ${scorerName} — vale o gol do ${club?.shortName}!`
      : phrases[Math.floor(Math.random() * phrases.length)],
    isHighlight: true,
  });

  if (fromVar) {
    live.events.unshift({
      minute: minDisplay,
      addedTime: added,
      type: 'var_confirm',
      teamId: clubId,
      playerName: scorerName,
      text: `VAR: Checagem concluída — não houve impedimento no lance de ${scorerName}.`,
      isHighlight: true,
    });
  }

  // Send ball back to center circle after goal
  live.ballTargetX = 50;
  live.ballTargetY = 50;
}

export function getMaxSubsAllowed(live: LiveMatchState): number {
  if (
    live.wentToExtraTime ||
    live.phase === 'pre_extra_time' ||
    live.phase === 'extra_first' ||
    live.phase === 'extra_halftime' ||
    live.phase === 'extra_second' ||
    live.phase === 'penalties'
  ) {
    return 6;
  }
  return 5;
}

function getPenaltySkill(player: Player | undefined): number {
  if (!player) return 0.55;
  const sp = player.attributes.setPieces ?? 11;
  const fin = player.attributes.finishing ?? 11;
  const comp = player.attributes.composure ?? 11;
  return (sp * 0.4 + fin * 0.3 + comp * 0.3) / 20;
}

function getGkPenaltySkill(gk: Player | undefined): number {
  if (!gk) return 0.55;
  const ref = gk.attributes.reflexes ?? Math.round((gk.overall - 40) / 3);
  const one = gk.attributes.oneOnOnes ?? Math.round((gk.overall - 40) / 3);
  const comp = gk.attributes.composure ?? 12;
  return clamp(((ref * 0.55 + one * 0.3 + comp * 0.15) / 20) * 100, 35, 95) / 100;
}

function pickPenaltyTakerDot(
  live: LiveMatchState,
  state: SaveState,
  team: 'home' | 'away'
): PitchDot {
  const clubId = team === 'home' ? live.homeClubId : live.awayClubId;
  const designatedId = state.tactics[clubId]?.penaltyTakerId;
  const eligible = live.dots.filter((d) => d.team === team && !d.red);
  const designated = designatedId ? eligible.find((d) => d.playerId === designatedId) : undefined;
  if (designated) return designated;
  const outfield = eligible.filter((d) => !d.isGK);
  const pool = outfield.length > 0 ? outfield : eligible;
  return (
    [...pool].sort(
      (a, b) => getPenaltySkill(state.players[b.playerId]) - getPenaltySkill(state.players[a.playerId])
    )[0] || live.dots[0]
  );
}

function computePenaltyOutcome(
  taker: Player | undefined,
  gk: Player | undefined,
  condition = 85
): 'scored' | 'saved' | 'missed' {
  const takerSkill = getPenaltySkill(taker);
  const gkSkill = getGkPenaltySkill(gk);
  const fatiguePenalty = condition < 65 ? 0.05 : condition < 75 ? 0.025 : 0;
  const goalProb = clamp((0.72 + (takerSkill - gkSkill) * 0.22 - fatiguePenalty) * 100, 54, 89) / 100;
  const r = Math.random();
  if (r < goalProb) return 'scored';
  return r < goalProb + (1 - goalProb) * 0.7 ? 'saved' : 'missed';
}

export function positionForPenalty(
  live: LiveMatchState,
  team: 'home' | 'away',
  takerId: string
): void {
  const spotX = team === 'home' ? 89.5 : 10.5;
  const gkX = team === 'home' ? 96.4 : 3.6;
  const takerX = team === 'home' ? 86.2 : 13.8;
  const boxEdgeX = team === 'home' ? 79.5 : 20.5;
  let arcIdx = 0;

  live.dots.forEach((d) => {
    if (d.red) return;
    if (d.playerId === takerId) {
      d.x = takerX;
      d.y = 50;
      d.targetX = takerX;
      d.targetY = 50;
    } else if (d.isGK && d.team !== team) {
      d.x = gkX;
      d.y = 50;
      d.targetX = gkX;
      d.targetY = 50;
    } else if (d.isGK && d.team === team) {
      const ownX = team === 'home' ? 6 : 94;
      d.x = ownX;
      d.y = 50;
      d.targetX = ownX;
      d.targetY = 50;
    } else {
      const rowOffset = (arcIdx % 9) - 4;
      const spreadX = Math.floor(arcIdx / 9) * 3;
      const px = clamp(team === 'home' ? boxEdgeX - spreadX - Math.abs(rowOffset) * 0.5 : boxEdgeX + spreadX + Math.abs(rowOffset) * 0.5, 18, 82);
      const py = clamp(50 + rowOffset * 7.2, 16, 84);
      d.targetX = px;
      d.targetY = py;
      d.x = px;
      d.y = py;
      arcIdx++;
    }
  });

  live.ballX = spotX;
  live.ballY = 50;
  live.ballTargetX = spotX;
  live.ballTargetY = 50;
  live.ballOwnerTeam = team;
  live.ballCarrierId = takerId;
}

export function resolveInMatchPenalty(
  live: LiveMatchState,
  state: SaveState,
  overrideTakerId?: string
): 'scored' | 'saved' | 'missed' | null {
  const pen = live.pendingPenalty;
  if (!pen) return null;

  if (overrideTakerId) {
    const chosen = live.dots.find((d) => d.team === pen.team && !d.red && d.playerId === overrideTakerId);
    if (chosen) {
      pen.takerId = chosen.playerId;
      pen.takerName = chosen.name;
      positionForPenalty(live, pen.team, chosen.playerId);
    }
  }

  const takerDot = live.dots.find((d) => d.playerId === pen.takerId);
  const gkDot = pen.gkId
    ? live.dots.find((d) => d.playerId === pen.gkId)
    : live.dots.find((d) => d.team !== pen.team && d.isGK);
  const takerPlayer = state.players[pen.takerId];
  const gkPlayer = gkDot ? state.players[gkDot.playerId] : undefined;
  const clubId = pen.team === 'home' ? live.homeClubId : live.awayClubId;
  const club = state.clubs[clubId];
  const defClub = state.clubs[pen.team === 'home' ? live.awayClubId : live.homeClubId];

  const outcome = computePenaltyOutcome(takerPlayer, gkPlayer, takerDot?.condition ?? 85);
  const targetCornerY = Math.random() > 0.5 ? 43.8 + Math.random() * 2.2 : 54 + Math.random() * 2.2;
  const goalY =
    outcome === 'missed'
      ? Math.random() > 0.5
        ? 36 + Math.random() * 4
        : 60 + Math.random() * 4
      : targetCornerY;
  const gkDiveY =
    outcome === 'saved'
      ? goalY
      : outcome === 'scored'
      ? goalY > 50
        ? 45.5
        : 54.5
      : 50 + (Math.random() > 0.5 ? 4 : -4);

  pen.goalY = goalY;
  pen.gkDiveY = gkDiveY;
  pen.status = outcome;
  pen.timer = 3;

  const spotX = pen.team === 'home' ? 89.5 : 10.5;
  const goalLineX = pen.team === 'home' ? 98.4 : 1.6;
  setBallAction(live, {
    type: 'penalty',
    fromX: spotX,
    fromY: 50,
    toX: outcome === 'saved' ? (pen.team === 'home' ? 95.8 : 4.2) : goalLineX,
    toY: goalY,
    speed: 0.14,
    isAir: true,
    team: pen.team,
    label: outcome === 'scored' ? 'GOL DE PÊNALTI' : outcome === 'saved' ? 'DEFENDEU!' : 'PRA FORA!',
  });

  if (gkDot) gkDot.targetY = gkDiveY;

  if (pen.team === 'home') {
    live.stats.homeShots += 1;
    live.stats.homeXg = Number((live.stats.homeXg + 0.79).toFixed(2));
    if (outcome !== 'missed') live.stats.homeOnTarget += 1;
  } else {
    live.stats.awayShots += 1;
    live.stats.awayXg = Number((live.stats.awayXg + 0.79).toFixed(2));
    if (outcome !== 'missed') live.stats.awayOnTarget += 1;
  }

  if (outcome === 'scored') {
    if (pen.team === 'home') {
      live.homeGoals += 1;
      live.homeMomentum = clamp(live.homeMomentum + 14, -50, 50);
    } else {
      live.awayGoals += 1;
      live.homeMomentum = clamp(live.homeMomentum - 14, -50, 50);
    }
    if (takerDot) takerDot.rating = clamp((takerDot.rating + 0.8) * 10, 50, 100) / 10;
    if (gkDot) gkDot.rating = clamp((gkDot.rating - 0.25) * 10, 50, 100) / 10;
    live.goalFlash = { team: pen.team, scorer: pen.takerName, timer: 4 };
    live.events.unshift({
      minute: pen.minDisplay,
      addedTime: pen.added,
      type: 'penalty_goal',
      teamId: clubId,
      playerId: pen.takerId,
      playerName: pen.takerName,
      text: `GOL DE PÊNALTI! ${pen.takerName} bate com categoria e converte para o ${club?.shortName}!`,
      isHighlight: true,
    });
  } else if (outcome === 'saved') {
    if (pen.team === 'home') live.stats.awaySaves += 1;
    else live.stats.homeSaves += 1;
    if (gkDot) gkDot.rating = clamp((gkDot.rating + 0.65) * 10, 50, 100) / 10;
    if (takerDot) takerDot.rating = clamp((takerDot.rating - 0.5) * 10, 50, 100) / 10;
    live.homeMomentum = clamp(live.homeMomentum + (pen.team === 'home' ? -10 : 10), -50, 50);
    live.events.unshift({
      minute: pen.minDisplay,
      addedTime: pen.added,
      type: 'penalty_miss',
      teamId: clubId,
      playerId: pen.takerId,
      playerName: pen.takerName,
      text: `DEFENDEU ${gkDot?.name.toUpperCase() || 'O GOLEIRO'}! Cobrança de ${pen.takerName} parada pelo goleiro do ${defClub?.shortName}!`,
      isHighlight: true,
    });
  } else {
    if (takerDot) takerDot.rating = clamp((takerDot.rating - 0.5) * 10, 50, 100) / 10;
    live.homeMomentum = clamp(live.homeMomentum + (pen.team === 'home' ? -9 : 9), -50, 50);
    live.events.unshift({
      minute: pen.minDisplay,
      addedTime: pen.added,
      type: 'penalty_miss',
      teamId: clubId,
      playerId: pen.takerId,
      playerName: pen.takerName,
      text: `PERDEU! ${pen.takerName} (${club?.shortName}) manda a cobrança de pênalti na trave/pra fora!`,
      isHighlight: true,
    });
  }

  return outcome;
}

function buildShootoutOrder(live: LiveMatchState, state: SaveState, team: 'home' | 'away'): string[] {
  const clubId = team === 'home' ? live.homeClubId : live.awayClubId;
  const designatedId = state.tactics[clubId]?.penaltyTakerId;
  const active = live.dots.filter((d) => d.team === team && !d.red);
  const outfield = active
    .filter((d) => !d.isGK)
    .sort((a, b) => {
      if (a.playerId === designatedId) return -1;
      if (b.playerId === designatedId) return 1;
      return getPenaltySkill(state.players[b.playerId]) - getPenaltySkill(state.players[a.playerId]);
    });
  const gks = active.filter((d) => d.isGK);
  return [...outfield, ...gks].map((d) => d.playerId);
}

function positionForShootout(live: LiveMatchState, takerId: string, shooterTeam: 'home' | 'away'): void {
  const defTeam: 'home' | 'away' = shooterTeam === 'home' ? 'away' : 'home';
  const defGk = live.dots.find((d) => d.team === defTeam && d.isGK) || live.dots.find((d) => d.team === defTeam && !d.red);
  let waitIdx = 0;

  live.dots.forEach((d) => {
    if (d.red) return;
    if (d.playerId === takerId) {
      d.x = 86.2;
      d.y = 50;
      d.targetX = 86.2;
      d.targetY = 50;
    } else if (defGk && d.playerId === defGk.playerId) {
      d.x = 96.4;
      d.y = 50;
      d.targetX = 96.4;
      d.targetY = 50;
    } else {
      const col = waitIdx < 10 ? 45.5 : 53.5;
      const row = waitIdx % 10;
      const py = clamp(24 + row * 5.8, 22, 78);
      d.x = col;
      d.y = py;
      d.targetX = col;
      d.targetY = py;
      waitIdx++;
    }
  });

  live.ballX = 89.5;
  live.ballY = 50;
  live.ballTargetX = 89.5;
  live.ballTargetY = 50;
  live.ballOwnerTeam = shooterTeam;
  live.ballCarrierId = takerId;
}

export function initPenaltyShootout(live: LiveMatchState, state: SaveState): PenaltyShootoutState {
  const homeOrder = buildShootoutOrder(live, state, 'home');
  const awayOrder = buildShootoutOrder(live, state, 'away');
  const firstTeam: 'home' | 'away' = Math.random() < 0.5 ? 'home' : 'away';
  const firstTakerId = (firstTeam === 'home' ? homeOrder : awayOrder)[0] || '';

  const shootout: PenaltyShootoutState = {
    homeOrder,
    awayOrder,
    kicks: [],
    homeScore: 0,
    awayScore: 0,
    homeTaken: 0,
    awayTaken: 0,
    nextTeam: firstTeam,
    firstTeam,
    round: 1,
    isSuddenDeath: false,
    winner: null,
    lastKick: null,
    animatingKick: null,
  };

  live.penaltyShootout = shootout;
  live.phase = 'penalties';
  live.ballAction = null;
  live.ballActionLabel = 'PÊNALTIS';
  live.pendingPenalty = null;
  live.varReview = null;
  live.pendingVarGoal = null;
  live.offsideFlash = null;
  if (firstTakerId) positionForShootout(live, firstTakerId, firstTeam);

  const firstClub = state.clubs[firstTeam === 'home' ? live.homeClubId : live.awayClubId];
  live.events.unshift({
    minute: 120,
    type: 'penalties',
    text: `DISPUTA DE PÊNALTIS! Empate mantido após a prorrogação (${live.homeGoals} × ${live.awayGoals}). O ${firstClub?.shortName} abre as cobranças!`,
    isHighlight: true,
  });

  return shootout;
}

export function swapShootoutOrder(
  live: LiveMatchState,
  team: 'home' | 'away',
  idxA: number,
  idxB: number
): boolean {
  const so = live.penaltyShootout;
  if (!so || so.winner) return false;
  const order = team === 'home' ? so.homeOrder : so.awayOrder;
  const taken = team === 'home' ? so.homeTaken : so.awayTaken;
  if (idxA < taken || idxB < taken || idxA >= order.length || idxB >= order.length) return false;
  const tmp = order[idxA];
  order[idxA] = order[idxB];
  order[idxB] = tmp;
  if (so.nextTeam === team && (idxA === taken || idxB === taken)) {
    const newNextId = order[taken];
    if (newNextId) positionForShootout(live, newNextId, team);
  }
  return true;
}

export function takeNextShootoutKick(
  live: LiveMatchState,
  state: SaveState
): { record: PenaltyKickRecord; winner: 'home' | 'away' | null; finished: boolean } | null {
  const so = live.penaltyShootout;
  if (!so || so.winner) return null;

  const team = so.nextTeam;
  const order = team === 'home' ? so.homeOrder : so.awayOrder;
  const taken = team === 'home' ? so.homeTaken : so.awayTaken;
  const takerId = order[taken % Math.max(1, order.length)];
  const takerDot = live.dots.find((d) => d.playerId === takerId);
  const takerPlayer = state.players[takerId];
  const defTeam: 'home' | 'away' = team === 'home' ? 'away' : 'home';
  const gkDot = live.dots.find((d) => d.team === defTeam && d.isGK) || live.dots.find((d) => d.team === defTeam && !d.red);
  const gkPlayer = gkDot ? state.players[gkDot.playerId] : undefined;
  const club = state.clubs[team === 'home' ? live.homeClubId : live.awayClubId];

  positionForShootout(live, takerId, team);
  const outcome = computePenaltyOutcome(takerPlayer, gkPlayer, takerDot?.condition ?? 75);

  const cornerY = Math.random() > 0.5 ? 43.8 + Math.random() * 2.2 : 54 + Math.random() * 2.2;
  const goalY =
    outcome === 'missed'
      ? Math.random() > 0.5
        ? 36 + Math.random() * 4
        : 60 + Math.random() * 4
      : cornerY;
  const gkDiveY =
    outcome === 'saved'
      ? goalY
      : goalY > 50
      ? 45.2
      : 54.8;

  if (gkDot) gkDot.targetY = gkDiveY;
  setBallAction(live, {
    type: 'penalty',
    fromX: 89.5,
    fromY: 50,
    toX: outcome === 'saved' ? 95.8 : 98.4,
    toY: goalY,
    speed: 0.14,
    isAir: true,
    team,
    label: outcome === 'scored' ? 'CONVERTEU!' : outcome === 'saved' ? 'DEFENDEU!' : 'PRA FORA!',
  });

  const kickRound = taken + 1;
  const record: PenaltyKickRecord = {
    round: kickRound,
    team,
    takerId,
    takerName: takerDot?.name || takerPlayer?.name || 'Cobrador',
    outcome,
  };

  so.kicks.push(record);
  so.lastKick = record;
  so.animatingKick = {
    team,
    takerName: record.takerName,
    outcome,
    goalY,
    gkDiveY,
    timer: 3,
  };

  if (team === 'home') {
    so.homeTaken += 1;
    if (outcome === 'scored') so.homeScore += 1;
  } else {
    so.awayTaken += 1;
    if (outcome === 'scored') so.awayScore += 1;
  }

  const labelRes =
    outcome === 'scored'
      ? 'converteu com firmeza!'
      : outcome === 'saved'
      ? `parou na defesa de ${gkDot?.name || 'o goleiro'}!`
      : 'mandou para fora / na trave!';

  live.events.unshift({
    minute: 120,
    type: outcome === 'scored' ? 'penalty_goal' : 'penalty_miss',
    teamId: club?.id,
    playerName: record.takerName,
    text: `Pênalti #${kickRound} (${club?.shortName}): ${record.takerName} ${labelRes} [${so.homeScore}–${so.awayScore}]`,
    isHighlight: true,
  });

  // Check FIFA early-clinch / sudden-death winner
  let winner: 'home' | 'away' | null = null;
  if (so.homeTaken <= 5 && so.awayTaken <= 5) {
    const homeRemaining = 5 - so.homeTaken;
    const awayRemaining = 5 - so.awayTaken;
    if (so.homeScore > so.awayScore + awayRemaining) winner = 'home';
    else if (so.awayScore > so.homeScore + homeRemaining) winner = 'away';
    else if (so.homeTaken === 5 && so.awayTaken === 5 && so.homeScore === so.awayScore) {
      so.isSuddenDeath = true;
    }
  } else if (so.homeTaken === so.awayTaken) {
    so.isSuddenDeath = true;
    if (so.homeScore > so.awayScore) winner = 'home';
    else if (so.awayScore > so.homeScore) winner = 'away';
  }

  so.round = Math.max(so.homeTaken, so.awayTaken) + (so.homeTaken === so.awayTaken ? 1 : 0);

  if (winner) {
    so.winner = winner;
    live.phase = 'fulltime';
    live.ballActionLabel = 'FIM NOS PÊNALTIS';
    const wClub = state.clubs[winner === 'home' ? live.homeClubId : live.awayClubId];
    live.events.unshift({
      minute: 120,
      type: 'fulltime',
      teamId: wClub?.id,
      text: `FIM DE JOGO NOS PÊNALTIS! ${wClub?.shortName} vence por ${so.homeScore} × ${so.awayScore} nas cobranças e avança!`,
      isHighlight: true,
    });
    return { record, winner, finished: true };
  }

  so.nextTeam = team === 'home' ? 'away' : 'home';
  const nextOrder = so.nextTeam === 'home' ? so.homeOrder : so.awayOrder;
  const nextTaken = so.nextTeam === 'home' ? so.homeTaken : so.awayTaken;
  const nextTakerId = nextOrder[nextTaken % Math.max(1, nextOrder.length)];
  if (nextTakerId) positionForShootout(live, nextTakerId, so.nextTeam);

  return { record, winner: null, finished: false };
}

export function simulateRemainingShootout(live: LiveMatchState, state: SaveState): void {
  if (!live.penaltyShootout) initPenaltyShootout(live, state);
  let guard = 0;
  while (live.penaltyShootout && !live.penaltyShootout.winner && guard < 40) {
    guard++;
    takeNextShootoutKick(live, state);
  }
}

/**
 * Advances live match by 1 simulated minute and mutates pitch targets, ball actions, offsides, VAR, penalties & extra time.
 */
export function tickLiveMatch(
  live: LiveMatchState,
  state: SaveState
): {
  scored: 'home' | 'away' | null;
  finished: boolean;
  halfTime: boolean;
  varEvent?: 'checking' | 'confirmed' | 'cancelled' | null;
  penaltyEvent?: 'awarded' | 'scored' | 'saved' | 'missed' | null;
  extraTimeStart?: boolean;
  extraHalfTime?: boolean;
  shootoutStart?: boolean;
} {
  if (live.phase === 'fulltime' || live.phase === 'penalties') {
    return { scored: null, finished: live.phase === 'fulltime', halfTime: false };
  }
  if (live.phase === 'pre_extra_time' || live.phase === 'extra_halftime') {
    return { scored: null, finished: false, halfTime: false };
  }

  if (live.phase === 'pre') {
    live.phase = 'first_half';
    live.events.unshift({
      minute: 1,
      type: 'kickoff',
      text: `Apita o árbitro! Rola a bola para o primeiro tempo!`,
    });
  }

  // Decay flashes
  if (live.goalFlash) {
    live.goalFlash.timer -= 1;
    if (live.goalFlash.timer <= 0) live.goalFlash = null;
  }
  if (live.offsideFlash) {
    live.offsideFlash.timer -= 1;
    if (live.offsideFlash.timer <= 0) live.offsideFlash = null;
  }

  // Handle active VAR review pause (before incrementing minute normally)
  if (live.varReview) {
    live.varReview.timer -= 1;
    if (live.varReview.decision === 'checking' && live.varReview.timer <= 0) {
      const pending = live.pendingVarGoal;
      if (pending) {
        if (pending.isValid) {
          live.varReview.decision = 'confirmed';
          live.varReview.timer = 2;
          finalizeGoal(
            live,
            state,
            pending.team,
            pending.scorerId,
            pending.scorerName,
            pending.assistName,
            pending.gkId,
            pending.minDisplay,
            pending.added,
            true
          );
          live.pendingVarGoal = null;
          return { scored: pending.team, finished: false, halfTime: false, varEvent: 'confirmed' };
        } else {
          live.varReview.decision = 'cancelled';
          live.varReview.timer = 3;
          if (pending.team === 'home') live.stats.homeOffsides += 1;
          else live.stats.awayOffsides += 1;
          const clubName =
            state.clubs[pending.team === 'home' ? live.homeClubId : live.awayClubId]?.shortName || 'clube';
          live.events.unshift({
            minute: pending.minDisplay,
            addedTime: pending.added,
            type: 'var_cancel',
            teamId: pending.team === 'home' ? live.homeClubId : live.awayClubId,
            playerName: pending.scorerName,
            text: `GOL ANULADO PELO VAR! ${pending.scorerName} (${clubName}) estava em posição de impedimento na origem da jogada.`,
            isHighlight: true,
          });
          live.offsideFlash = {
            team: pending.team,
            playerName: pending.scorerName,
            lineX: pending.lineX,
            timer: 3,
          };
          live.pendingVarGoal = null;
          // Reset ball to defending goalkeeper free kick
          const gk = live.dots.find((d) => d.team !== pending.team && d.isGK);
          live.ballOwnerTeam = pending.team === 'home' ? 'away' : 'home';
          live.ballCarrierId = gk?.playerId || null;
          live.ballTargetX = pending.team === 'home' ? 88 : 12;
          live.ballTargetY = 50;
          live.ballAction = null;
          return { scored: null, finished: false, halfTime: false, varEvent: 'cancelled' };
        }
      }
      live.varReview = null;
    } else if (live.varReview.decision !== 'checking' && live.varReview.timer <= 0) {
      live.varReview = null;
    }
    // Keep match clock ticking slowly only after checking ends
    return { scored: null, finished: false, halfTime: false };
  }

  // Handle active in-match penalty kick resolution / pause
  if (live.pendingPenalty) {
    const pen = live.pendingPenalty;
    if (pen.status === 'awaiting_kick') {
      pen.timer -= 1;
      if (pen.timer <= 0) {
        const outcome = resolveInMatchPenalty(live, state);
        return {
          scored: outcome === 'scored' ? pen.team : null,
          finished: false,
          halfTime: false,
          penaltyEvent: outcome,
        };
      }
      return { scored: null, finished: false, halfTime: false };
    } else {
      pen.timer -= 1;
      if (pen.timer <= 0) {
        live.pendingPenalty = null;
        live.ballAction = null;
        live.ballActionLabel = null;
        live.ballTargetX = 50;
        live.ballTargetY = 50;
      }
      return { scored: null, finished: false, halfTime: false };
    }
  }

  live.minute += 1;
  if (live.shoutCooldown > 0) live.shoutCooldown -= 1;

  // Halftime check
  if (live.phase === 'first_half' && live.minute === 45) {
    live.addedTime = 2 + Math.floor(Math.random() * 3);
  }
  if (live.phase === 'first_half' && live.minute >= 45 + live.addedTime) {
    live.phase = 'halftime';
    live.minute = 45;
    live.ballAction = null;
    live.events.unshift({
      minute: 45,
      addedTime: live.addedTime,
      type: 'halftime',
      text: `Fim do primeiro tempo! Placar parcial: ${state.clubs[live.homeClubId]?.shortName} ${live.homeGoals} × ${live.awayGoals} ${state.clubs[live.awayClubId]?.shortName}.`,
      isHighlight: true,
    });
    return { scored: null, finished: false, halfTime: true };
  }

  // End of 90' (Fulltime or Extra Time for knockout ties)
  if (live.phase === 'second_half' && live.minute === 90) {
    live.addedTime = 3 + Math.floor(Math.random() * 4);
  }
  if (live.phase === 'second_half' && live.minute >= 90 + live.addedTime) {
    if (live.needsExtraTime && live.homeGoals === live.awayGoals) {
      live.phase = 'pre_extra_time';
      live.wentToExtraTime = true;
      live.minute = 90;
      live.addedTime = 0;
      live.ballAction = null;
      live.ballActionLabel = null;
      live.events.unshift({
        minute: 90,
        type: 'extra_time',
        text: `FIM DOS 90 MINUTOS! Tudo igual (${live.homeGoals} × ${live.awayGoals}) — vamos para a PRORROGAÇÃO! (+1 substituição liberada)`,
        isHighlight: true,
      });
      return { scored: null, finished: false, halfTime: false, extraTimeStart: true };
    }
    live.phase = 'fulltime';
    live.ballAction = null;
    live.events.unshift({
      minute: 90,
      addedTime: live.addedTime,
      type: 'fulltime',
      text: `FIM DE JOGO! Resultado final: ${state.clubs[live.homeClubId]?.shortName} ${live.homeGoals} × ${live.awayGoals} ${state.clubs[live.awayClubId]?.shortName}.`,
      isHighlight: true,
    });
    return { scored: null, finished: true, halfTime: false };
  }

  // Extra time 1st half end (105')
  if (live.phase === 'extra_first' && live.minute === 105) {
    live.addedTime = 1 + Math.floor(Math.random() * 2);
  }
  if (live.phase === 'extra_first' && live.minute >= 105 + live.addedTime) {
    live.phase = 'extra_halftime';
    live.minute = 105;
    live.addedTime = 0;
    live.ballAction = null;
    live.events.unshift({
      minute: 105,
      type: 'extra_time',
      text: `Intervalo da prorrogação! Placar: ${state.clubs[live.homeClubId]?.shortName} ${live.homeGoals} × ${live.awayGoals} ${state.clubs[live.awayClubId]?.shortName}.`,
      isHighlight: true,
    });
    return { scored: null, finished: false, halfTime: false, extraHalfTime: true };
  }

  // Extra time 2nd half end (120' -> Fulltime or Penalty Shootout)
  if (live.phase === 'extra_second' && live.minute === 120) {
    live.addedTime = 1 + Math.floor(Math.random() * 3);
  }
  if (live.phase === 'extra_second' && live.minute >= 120 + live.addedTime) {
    if (live.homeGoals === live.awayGoals) {
      initPenaltyShootout(live, state);
      return { scored: null, finished: false, halfTime: false, shootoutStart: true };
    }
    live.phase = 'fulltime';
    live.ballAction = null;
    live.events.unshift({
      minute: 120,
      addedTime: live.addedTime,
      type: 'fulltime',
      text: `FIM DA PRORROGAÇÃO! ${state.clubs[live.homeClubId]?.shortName} ${live.homeGoals} × ${live.awayGoals} ${state.clubs[live.awayClubId]?.shortName}.`,
      isHighlight: true,
    });
    return { scored: null, finished: true, halfTime: false };
  }

  // Strength & possession calculation
  const hs = getTeamStrength(live.homeClubId, state);
  const as = getTeamStrength(live.awayClubId, state);
  const homeAdv =
    (hs.overall - as.overall) * 0.015 +
    live.homeMomentum * 0.008 +
    (MENTALITY_MOD[live.homeMentality] - MENTALITY_MOD[live.awayMentality]) * 0.45;
  const homeShare = clamp((0.5 + homeAdv) * 100, 30, 72) / 100;

  const instPoss = homeShare * 100 + (Math.random() - 0.5) * 12;
  live.stats.homePossession = clamp(
    Math.round(live.stats.homePossession * 0.92 + instPoss * 0.08),
    28,
    72
  );

  // Decide team keeping possession (higher continuity so sequences feel like real football!)
  const keepChance = live.ballOwnerTeam === 'home' ? 0.52 + (homeShare - 0.5) * 0.5 : 0.52 + (0.5 - homeShare) * 0.5;
  const isHomeBall = Math.random() < keepChance ? live.ballOwnerTeam === 'home' : Math.random() < homeShare;
  live.ballOwnerTeam = isHomeBall ? 'home' : 'away';
  const attTeam: 'home' | 'away' = isHomeBall ? 'home' : 'away';
  const defTeam: 'home' | 'away' = isHomeBall ? 'away' : 'home';
  const attClubId = isHomeBall ? live.homeClubId : live.awayClubId;
  const defClubId = isHomeBall ? live.awayClubId : live.homeClubId;
  const attClub = state.clubs[attClubId];
  const defClub = state.clubs[defClubId];

  // Choose active carrier dot (try keeping current carrier if same team)
  let carrier = live.dots.find(
    (d) => d.playerId === live.ballCarrierId && d.team === attTeam && !d.red
  );
  if (!carrier) {
    carrier = pickRandomFieldDot(live.dots, attTeam, false);
    live.ballCarrierId = carrier.playerId;
  }

  // Event roll per minute
  const attProb = isHomeBall
    ? 0.18 + (hs.attack - as.defense) * 0.007 + MENTALITY_MOD[live.homeMentality] * 0.07 + live.homeMomentum * 0.0018
    : 0.155 + (as.attack - hs.defense) * 0.007 + MENTALITY_MOD[live.awayMentality] * 0.07 - live.homeMomentum * 0.0018;

  let scored: 'home' | 'away' | null = null;
  const r = Math.random();
  const minDisplay =
    live.phase === 'extra_second' && live.minute > 120
      ? 120
      : live.phase === 'extra_first' && live.minute > 105
      ? 105
      : live.phase === 'second_half' && live.minute > 90
      ? 90
      : live.phase === 'first_half' && live.minute > 45
      ? 45
      : live.minute;
  const added =
    live.phase === 'extra_second' && live.minute > 120
      ? live.minute - 120
      : live.phase === 'extra_first' && live.minute > 105
      ? live.minute - 105
      : live.phase === 'second_half' && live.minute > 90
      ? live.minute - 90
      : live.phase === 'first_half' && live.minute > 45
      ? live.minute - 45
      : undefined;

  // In-match Penalty Kick awarded (foul inside the penalty box!)
  if (r < 0.0085 && !live.pendingPenalty && !live.varReview) {
    const takerDot = pickPenaltyTakerDot(live, state, attTeam);
    const gkDot = live.dots.find((d) => d.team === defTeam && d.isGK);
    const fouler = pickRandomFieldDot(live.dots, defTeam, false);
    if (defTeam === 'home') live.stats.homeFouls += 1;
    else live.stats.awayFouls += 1;
    if (!fouler.yellow && !fouler.red && Math.random() < 0.45) {
      fouler.yellow = true;
      if (defTeam === 'home') live.stats.homeYellows += 1;
      else live.stats.awayYellows += 1;
    }

    positionForPenalty(live, attTeam, takerDot.playerId);
    live.ballAction = null;
    live.ballActionLabel = 'PÊNALTI!';
    live.pendingPenalty = {
      team: attTeam,
      takerId: takerDot.playerId,
      takerName: takerDot.name,
      gkId: gkDot?.playerId,
      gkName: gkDot?.name || 'Goleiro',
      minDisplay,
      added,
      status: 'awaiting_kick',
      timer: 3,
    };
    live.events.unshift({
      minute: minDisplay,
      addedTime: added,
      type: 'foul',
      teamId: attClubId,
      playerName: takerDot.name,
      text: `PÊNALTI PARA O ${attClub?.shortName.toUpperCase()}! Falta de ${fouler.name} dentro da área — ${takerDot.name} ajeita a bola na marca da cal!`,
      isHighlight: true,
    });
    return { scored: null, finished: false, halfTime: false, penaltyEvent: 'awarded' };
  }

  if (r < Math.max(0.06, attProb)) {
    // Shooting sequence!
    const shooterDot = pickRandomFieldDot(live.dots, attTeam, true);
    const assisterDot = pickRandomFieldDot(live.dots, attTeam, false, shooterDot.playerId);
    const shooterPlayer = state.players[shooterDot.playerId];
    const gkDot = live.dots.find((d) => d.team === defTeam && d.isGK);

    // Move shooter slightly into attacking zone and fire straight toward goal mouth
    const fromX = clamp(attTeam === 'home' ? Math.max(shooterDot.x, 70) : Math.min(shooterDot.x, 30), 12, 88);
    const fromY = clamp(shooterDot.y, 24, 76);
    const goalX = attTeam === 'home' ? 98.4 : 1.6;
    const goalY = 44 + Math.random() * 12;

    live.ballCarrierId = shooterDot.playerId;
    const shotXg = Number((0.06 + Math.random() * 0.28).toFixed(2));
    if (attTeam === 'home') {
      live.stats.homeShots += 1;
      live.stats.homePasses += 1;
      live.stats.homeXg = Number((live.stats.homeXg + shotXg).toFixed(2));
    } else {
      live.stats.awayShots += 1;
      live.stats.awayPasses += 1;
      live.stats.awayXg = Number((live.stats.awayXg + shotXg).toFixed(2));
    }

    const finishQuality = (shooterPlayer?.attributes.finishing || 12) / 20;
    const defGkQuality = ((state.players[gkDot?.playerId || '']?.overall || 76) - 60) / 35;
    const onTargetChance = 0.40 + finishQuality * 0.20;
    const goalChance = 0.16 + shotXg * 0.42 + (finishQuality - defGkQuality) * 0.12;

    if (Math.random() < onTargetChance) {
      if (attTeam === 'home') live.stats.homeOnTarget += 1;
      else live.stats.awayOnTarget += 1;

      if (Math.random() < Math.max(0.10, Math.min(0.44, goalChance))) {
        // Ball into the net!
        setBallAction(live, {
          type: 'goal',
          fromX,
          fromY,
          toX: goalX,
          toY: goalY,
          speed: 0.11,
          isAir: true,
          team: attTeam,
          label: 'FINALIZAÇÃO',
        });

        // ~30% of goals go to dramatic VAR offside/goal review!
        const triggerVar = Math.random() < 0.30;
        if (triggerVar) {
          const lineX = getLastDefenderX(live.dots, defTeam);
          const isValid = Math.random() < 0.62; // 62% confirmed, 38% disallowed offside!
          const attackerX = isValid
            ? attTeam === 'home'
              ? clamp(lineX - 0.8, 12, 88)
              : clamp(lineX + 0.8, 12, 88)
            : attTeam === 'home'
            ? clamp(lineX + 2.4, 12, 92)
            : clamp(lineX - 2.4, 8, 88);

          live.varReview = {
            team: attTeam,
            reason: 'impedimento',
            playerName: shooterDot.name,
            decision: 'checking',
            timer: 3,
            lineX,
            attackerX,
          };
          live.pendingVarGoal = {
            team: attTeam,
            scorerId: shooterDot.playerId,
            scorerName: shooterDot.name,
            assistName: assisterDot?.playerId !== shooterDot.playerId ? assisterDot?.name : undefined,
            gkId: gkDot?.playerId,
            minDisplay,
            added,
            isValid,
            reason: 'impedimento',
            lineX,
            attackerX,
          };
          live.events.unshift({
            minute: minDisplay,
            addedTime: added,
            type: 'var_review',
            teamId: attClubId,
            playerName: shooterDot.name,
            text: `VAR EM AÇÃO! Gol de ${shooterDot.name} (${attClub?.shortName}) está sendo checado por possível impedimento...`,
            isHighlight: true,
          });
          positionTeamShape(live, shooterDot, attTeam, defTeam);
          return { scored: null, finished: false, halfTime: false, varEvent: 'checking' };
        }

        // Immediate valid goal
        scored = attTeam;
        finalizeGoal(
          live,
          state,
          attTeam,
          shooterDot.playerId,
          shooterDot.name,
          assisterDot?.playerId !== shooterDot.playerId ? assisterDot?.name : undefined,
          gkDot?.playerId,
          minDisplay,
          added,
          false
        );
      } else {
        // Great Save!
        setBallAction(live, {
          type: 'save',
          fromX,
          fromY,
          toX: attTeam === 'home' ? 94 : 6,
          toY: goalY + (Math.random() > 0.5 ? 5 : -5),
          speed: 0.1,
          isAir: true,
          team: attTeam,
          label: 'DEFESA',
        });
        if (attTeam === 'home') live.stats.awaySaves += 1;
        else live.stats.homeSaves += 1;
        if (gkDot) gkDot.rating = clamp((gkDot.rating + 0.35) * 10, 50, 100) / 10;
        shooterDot.rating = clamp((shooterDot.rating + 0.15) * 10, 50, 100) / 10;

        if (Math.random() < 0.48) {
          if (attTeam === 'home') live.stats.homeCorners += 1;
          else live.stats.awayCorners += 1;
        }

        live.events.unshift({
          minute: minDisplay,
          addedTime: added,
          type: 'shot_saved',
          teamId: attClubId,
          playerName: shooterDot.name,
          text: `ESPETACULAR ${gkDot?.name || 'goleiro'}! ${shooterDot.name} finalizou com perigo, mas o goleiro salvou o ${defClub?.shortName}!`,
          isHighlight: true,
        });
      }
    } else {
      // Shot off target
      setBallAction(live, {
        type: 'shot',
        fromX,
        fromY,
        toX: goalX,
        toY: Math.random() > 0.5 ? 28 + Math.random() * 10 : 62 + Math.random() * 10,
        speed: 0.095,
        isAir: true,
        team: attTeam,
        label: 'PRA FORA',
      });
      live.events.unshift({
        minute: minDisplay,
        addedTime: added,
        type: 'shot_miss',
        teamId: attClubId,
        playerName: shooterDot.name,
        text: `${shooterDot.name} arrisca de fora da área para o ${attClub?.shortName}, mas a bola sai pela linha de fundo.`,
      });
    }
    positionTeamShape(live, shooterDot, attTeam, defTeam);
  } else if (r > 0.90) {
    // Foul / Card event
    const fouler = pickRandomFieldDot(live.dots, defTeam, false);
    if (defTeam === 'home') live.stats.homeFouls += 1;
    else live.stats.awayFouls += 1;

    if (r > 0.968 && !fouler.yellow && !fouler.red) {
      fouler.yellow = true;
      fouler.rating = clamp((fouler.rating - 0.2) * 10, 50, 100) / 10;
      if (defTeam === 'home') live.stats.homeYellows += 1;
      else live.stats.awayYellows += 1;
      live.events.unshift({
        minute: minDisplay,
        addedTime: added,
        type: 'yellow',
        teamId: defClubId,
        playerName: fouler.name,
        text: `Cartão amarelo para ${fouler.name} (${defClub?.shortName}) após entrada dura no meio-campo.`,
        isHighlight: true,
      });
    } else if (r > 0.994 && !fouler.red) {
      fouler.red = true;
      if (defTeam === 'home') {
        live.stats.homeReds += 1;
        live.homeMomentum = clamp(live.homeMomentum - 14, -50, 50);
      } else {
        live.stats.awayReds += 1;
        live.homeMomentum = clamp(live.homeMomentum + 14, -50, 50);
      }
      live.events.unshift({
        minute: minDisplay,
        addedTime: added,
        type: 'red',
        teamId: defClubId,
        playerName: fouler.name,
        text: `CARTÃO VERMELHO! ${fouler.name} (${defClub?.shortName}) é expulso e deixa a equipe com um a menos!`,
        isHighlight: true,
      });
    } else if (r > 0.945) {
      live.events.unshift({
        minute: minDisplay,
        addedTime: added,
        type: 'foul',
        teamId: defClubId,
        playerName: fouler.name,
        text: `Falta marcada contra ${fouler.name} (${defClub?.shortName}). Jogo parado rapidamente.`,
      });
    }
    positionTeamShape(live, carrier, attTeam, defTeam);
  } else if (r > 0.855 && r <= 0.885) {
    // Corner kick (elevated arc into the box!)
    if (attTeam === 'home') live.stats.homeCorners += 1;
    else live.stats.awayCorners += 1;
    const cornerX = attTeam === 'home' ? 96.5 : 3.5;
    const cornerY = Math.random() > 0.5 ? 5.5 : 94.5;
    setBallAction(live, {
      type: 'corner',
      fromX: cornerX,
      fromY: cornerY,
      toX: attTeam === 'home' ? 89 : 11,
      toY: 43 + Math.random() * 14,
      speed: 0.055,
      isAir: true,
      team: attTeam,
      label: 'ESCANTEIO',
    });
    live.events.unshift({
      minute: minDisplay,
      addedTime: added,
      type: 'corner',
      teamId: attClubId,
      text: `Escanteio para o ${attClub?.shortName}. A área fica cheia!`,
    });
    positionTeamShape(live, carrier, attTeam, defTeam);
  } else if (r > 0.82 && r <= 0.855) {
    // Offside call! (Impedimento)
    const passer = carrier;
    const runner = pickRandomFieldDot(live.dots, attTeam, true, passer.playerId);
    const lineX = getLastDefenderX(live.dots, defTeam);
    const attX = attTeam === 'home' ? clamp(lineX + 3.5, 16, 92) : clamp(lineX - 3.5, 8, 84);
    const attY = clamp(24 + Math.random() * 52, 18, 82);

    if (attTeam === 'home') live.stats.homeOffsides += 1;
    else live.stats.awayOffsides += 1;

    setBallAction(live, {
      type: 'through_ball',
      fromX: passer.x,
      fromY: passer.y,
      toX: attX,
      toY: attY,
      speed: 0.075,
      isAir: true,
      team: attTeam,
      label: 'IMPEDIMENTO',
    });
    live.offsideFlash = {
      team: attTeam,
      playerName: runner.name,
      lineX,
      timer: 3,
    };
    live.events.unshift({
      minute: minDisplay,
      addedTime: added,
      type: 'offside',
      teamId: attClubId,
      playerName: runner.name,
      text: `IMPEDIMENTO! ${runner.name} arrancou adiantado no lançamento de ${passer.name}. Bandeirinha levantou!`,
      isHighlight: true,
    });
    // Possession goes to defending team
    const defGk = live.dots.find((d) => d.team === defTeam && d.isGK);
    live.ballOwnerTeam = defTeam;
    live.ballCarrierId = defGk?.playerId || null;
    positionTeamShape(live, runner, attTeam, defTeam);
  } else {
    // Dynamic Build-up Football: Pass, Through-Ball / Long-Ball, Dribble, or Carry!
    const buildRoll = Math.random();
    if (buildRoll < 0.44) {
      // Crisp short pass (troca de passes)
      const receiver = pickRandomFieldDot(live.dots, attTeam, Math.random() < 0.45, carrier.playerId);
      const fromX = carrier.x;
      const fromY = carrier.y;
      const toX = clamp(receiver.x + (attTeam === 'home' ? 2.5 : -2.5), 10, 90);
      const toY = clamp(receiver.y + (Math.random() - 0.5) * 4, 8, 92);
      setBallAction(live, {
        type: 'pass',
        fromX,
        fromY,
        toX,
        toY,
        speed: 0.08,
        isAir: false,
        team: attTeam,
        label: 'PASSE',
      });
      if (attTeam === 'home') live.stats.homePasses += 2;
      else live.stats.awayPasses += 2;
      live.ballCarrierId = receiver.playerId;
      positionTeamShape(live, receiver, attTeam, defTeam);
    } else if (buildRoll < 0.68) {
      // Elevated through-ball / long ball (lançamento!)
      const receiver = pickRandomFieldDot(live.dots, attTeam, true, carrier.playerId);
      const fromX = carrier.x;
      const fromY = carrier.y;
      const targetX = clamp(attTeam === 'home' ? Math.max(receiver.baseX, 55) + Math.random() * 20 : Math.min(receiver.baseX, 45) - Math.random() * 20, 12, 88);
      const targetY = clamp(16 + Math.random() * 68, 12, 88);
      setBallAction(live, {
        type: 'through_ball',
        fromX,
        fromY,
        toX: targetX,
        toY: targetY,
        speed: 0.055,
        isAir: true,
        team: attTeam,
        label: 'LANÇAMENTO',
      });
      if (attTeam === 'home') live.stats.homePasses += 1;
      else live.stats.awayPasses += 1;
      if (Math.random() < 0.34) {
        live.events.unshift({
          minute: minDisplay,
          addedTime: added,
          type: 'through_ball',
          teamId: attClubId,
          playerName: carrier.name,
          text: `Belo lançamento de ${carrier.name} buscando ${receiver.name} em velocidade nas costas da defesa!`,
        });
      }
      live.ballCarrierId = receiver.playerId;
      receiver.targetX = targetX;
      receiver.targetY = targetY;
      positionTeamShape(live, receiver, attTeam, defTeam);
    } else {
      // Dribble & ball carrying (condução e drible!)
      const carrierPlayer = state.players[carrier.playerId];
      const dribSkill = carrierPlayer?.attributes.dribbling || 12;
      const advance = (attTeam === 'home' ? 1 : -1) * (8 + (dribSkill / 20) * 9);
      const toX = clamp(carrier.x + advance, 10, 88);
      const toY = clamp(carrier.y + (Math.random() - 0.5) * 16, 10, 90);
      const isSkillDribble = Math.random() < 0.55;
      setBallAction(live, {
        type: isSkillDribble ? 'dribble' : 'carry',
        fromX: carrier.x,
        fromY: carrier.y,
        toX,
        toY,
        speed: 0.042,
        isAir: false,
        team: attTeam,
        label: isSkillDribble ? 'DRIBLE' : 'CONDUÇÃO',
      });
      if (isSkillDribble) {
        if (attTeam === 'home') live.stats.homeDribbles += 1;
        else live.stats.awayDribbles += 1;
        if (Math.random() < 0.38) {
          live.events.unshift({
            minute: minDisplay,
            addedTime: added,
            type: 'dribble',
            teamId: attClubId,
            playerName: carrier.name,
            text: `${carrier.name} parte para cima no drible, deixa o marcador para trás e ganha terreno para o ${attClub?.shortName}!`,
          });
        }
      }
      positionTeamShape(live, carrier, attTeam, defTeam);
    }
  }

  // Natural small momentum oscillation
  live.homeMomentum = clamp(live.homeMomentum * 0.96 + (Math.random() - 0.5) * 3, -45, 45);

  return { scored, finished: false, halfTime: false };
}

export function applyTouchlineShout(
  live: LiveMatchState,
  shout: 'encorajar' | 'cobrar' | 'focar' | 'tranquilizar',
  userIsHome: boolean
): void {
  if (live.shoutCooldown > 0) return;
  live.shoutCooldown = 10;

  const delta =
    shout === 'encorajar' ? 11 : shout === 'cobrar' ? 14 : shout === 'focar' ? 9 : 7;
  live.homeMomentum = clamp(live.homeMomentum + (userIsHome ? delta : -delta), -50, 50);

  const labelMap = {
    encorajar: 'Encorajar a equipe ("Vamos lá, continuem pressionando!")',
    cobrar: 'Cobrar mais intensidade ("Precisamos de mais foco e agressividade!")',
    focar: 'Manter concentração ("Organizem as linhas, não deem espaço!")',
    tranquilizar: 'Tranquilizar os jogadores ("Calma com a bola no pé!")',
  };

  live.lastShoutText = labelMap[shout];
  live.events.unshift({
    minute: live.minute,
    type: 'shout',
    text: `Beira de campo: ${labelMap[shout]}`,
  });
}

export type TeamTalkTone = 'inspirar' | 'exigir' | 'elogiar' | 'tranquilizar' | 'foco_defensivo';

export function applyTeamTalk(
  live: LiveMatchState,
  tone: TeamTalkTone,
  userIsHome: boolean,
  phase: 'pre' | 'halftime'
): { headline: string; delta: number; motivatedCount: number } {
  const userGoals = userIsHome ? live.homeGoals : live.awayGoals;
  const oppGoals = userIsHome ? live.awayGoals : live.homeGoals;
  const diff = userGoals - oppGoals;
  const userTeam: 'home' | 'away' = userIsHome ? 'home' : 'away';

  let delta = 8;
  let headline = 'O elenco escutou atentamente as instruções.';

  if (tone === 'inspirar') {
    delta = diff < 0 ? 18 : 13;
    headline =
      phase === 'pre'
        ? 'Vestiário empolgado! Os jogadores entraram no gramado cheios de confiança.'
        : 'Reação forte no vestiário! O time voltou determinado a virar a partida.';
  } else if (tone === 'exigir') {
    if (diff < 0) {
      delta = 20;
      headline = 'Cobrança dura surtiu efeito! Os jogadores reconheceram o erro e prometeram resposta imediata.';
    } else if (diff === 0) {
      delta = 12;
      headline = 'A equipe aceitou a cobrança por mais agressividade e concentração no segundo tempo.';
    } else {
      delta = -4;
      headline = 'Alguns jogadores acharam a cobrança excessiva mesmo vencendo o jogo.';
    }
  } else if (tone === 'elogiar') {
    if (diff > 0) {
      delta = 14;
      headline = 'Sorrisos e moral alta! Os atletas ganharam ainda mais confiança com o reconhecimento.';
    } else if (diff === 0) {
      delta = 6;
      headline = 'Os jogadores gostaram do incentivo, mas sabem que precisam melhorar a finalização.';
    } else {
      delta = -6;
      headline = 'Parte do elenco estranhou o elogio com o time em desvantagem no placar.';
    }
  } else if (tone === 'tranquilizar') {
    delta = diff < 0 ? 11 : 9;
    headline = 'Sem pressão desnecessária: a equipe parece mais leve e focada em trocar passes com calma.';
  } else if (tone === 'foco_defensivo') {
    delta = diff > 0 ? 15 : 8;
    headline = 'Setor defensivo alinhado! O time voltou mais compacto e atento às linhas de marcação.';
  }

  live.homeMomentum = clamp(live.homeMomentum + (userIsHome ? delta : -delta), -50, 50);

  let motivatedCount = 0;
  live.dots.forEach((d) => {
    if (d.team === userTeam && !d.red) {
      if (delta >= 0) {
        d.condition = clamp(d.condition + (phase === 'halftime' ? 3 : 0), 48, 100);
        if (Math.random() < 0.72) {
          d.rating = clamp((d.rating + 0.1) * 10, 50, 100) / 10;
          motivatedCount++;
        }
      } else if (Math.random() < 0.5) {
        d.rating = clamp((d.rating - 0.1) * 10, 50, 100) / 10;
      }
    }
  });

  live.events.unshift({
    minute: live.minute,
    type: 'shout',
    text: `Palestra (${phase === 'pre' ? 'Pré-jogo' : 'Intervalo'}): ${headline}`,
    isHighlight: true,
  });

  return { headline, delta, motivatedCount };
}

export function applyLiveSubstitution(
  live: LiveMatchState,
  state: SaveState,
  team: 'home' | 'away',
  outPlayerId: string,
  inPlayerId: string
): boolean {
  const subsUsed = team === 'home' ? live.homeSubsUsed : live.awaySubsUsed;
  if (subsUsed >= getMaxSubsAllowed(live)) return false;

  const dotIdx = live.dots.findIndex((d) => d.team === team && d.playerId === outPlayerId);
  const benchList = team === 'home' ? live.homeBench : live.awayBench;
  const inPlayer: Player | undefined = state.players[inPlayerId];
  const outPlayer: Player | undefined = state.players[outPlayerId];
  if (dotIdx === -1 || !inPlayer || !outPlayer) return false;
  if (!benchList.includes(inPlayerId)) return false;

  const oldDot = live.dots[dotIdx];
  if (oldDot.red) return false;

  if (!live.subLog) live.subLog = [];
  live.subLog.push({
    outId: outPlayerId,
    outDot: { ...oldDot },
    inId: inPlayerId,
    minute: Math.max(1, Math.min(live.wentToExtraTime ? 120 : 90, live.minute)),
  });

  live.dots[dotIdx] = {
    ...oldDot,
    playerId: inPlayer.id,
    name: inPlayer.name,
    number: inPlayer.number,
    rating: 6.7,
    yellow: false,
    red: false,
    condition: inPlayer.condition,
  };
  if (live.ballCarrierId === outPlayerId) live.ballCarrierId = inPlayerId;

  if (team === 'home') {
    live.homeSubsUsed += 1;
    live.homeBench = live.homeBench.filter((id) => id !== inPlayerId);
    live.homeLineup = live.homeLineup.map((id) => (id === outPlayerId ? inPlayerId : id));
  } else {
    live.awaySubsUsed += 1;
    live.awayBench = live.awayBench.filter((id) => id !== inPlayerId);
    live.awayLineup = live.awayLineup.map((id) => (id === outPlayerId ? inPlayerId : id));
  }

  live.events.unshift({
    minute: live.minute,
    type: 'sub',
    teamId: team === 'home' ? live.homeClubId : live.awayClubId,
    text: `Substituição: sai ${outPlayer.name}, entra ${inPlayer.name} (#${inPlayer.number}).`,
    isHighlight: true,
  });

  return true;
}

/**
 * Commits finished live match results into SaveState (stats, standings, finances, inbox, confidence).
 */
export function commitMatchResult(live: LiveMatchState, state: SaveState): void {
  const fixture = state.fixtures.find((f) => f.id === live.fixtureId);
  if (!fixture || fixture.played) return;

  fixture.played = true;
  fixture.homeGoals = live.homeGoals;
  fixture.awayGoals = live.awayGoals;
  fixture.homeXg = live.stats.homeXg;
  fixture.awayXg = live.stats.awayXg;
  fixture.homePossession = live.stats.homePossession;
  fixture.events = [...live.events].reverse();

  fixture.wentToExtraTime = Boolean(live.wentToExtraTime);
  if (live.penaltyShootout?.winner) {
    fixture.penaltyWinnerId =
      live.penaltyShootout.winner === 'home' ? fixture.homeClubId : fixture.awayClubId;
    fixture.homePenalties = live.penaltyShootout.homeScore;
    fixture.awayPenalties = live.penaltyShootout.awayScore;
  } else if ((fixture.stage === 'knockout' || fixture.competition === 'copa_mundial') && live.homeGoals === live.awayGoals) {
    fixture.penaltyWinnerId = Math.random() > 0.45 ? fixture.homeClubId : fixture.awayClubId;
  }

  const fullMinutes = live.wentToExtraTime || live.minute >= 105 ? 120 : 90;
  const subLog = live.subLog || [];
  const subInMinuteById: Record<string, number> = {};
  subLog.forEach((s) => {
    subInMinuteById[s.inId] = s.minute;
  });

  const allEntries: { dot: PitchDot; minutes: number; isStarter: boolean }[] = [];
  subLog.forEach((s) => {
    const startedAt = subInMinuteById[s.outId];
    allEntries.push({
      dot: s.outDot,
      minutes: Math.max(1, startedAt !== undefined ? s.minute - startedAt : s.minute),
      isStarter: startedAt === undefined,
    });
  });
  live.dots.forEach((d) => {
    const startedAt = subInMinuteById[d.playerId];
    allEntries.push({
      dot: d,
      minutes: Math.max(1, startedAt !== undefined ? fullMinutes - startedAt : fullMinutes),
      isStarter: startedAt === undefined,
    });
  });

  const bestEntry = [...allEntries].sort((a, b) => b.dot.rating - a.dot.rating)[0];
  const bestDot = bestEntry?.dot;
  fixture.motmPlayerId = bestDot?.playerId;

  const goalCounts: Record<string, number> = {};
  const assistCounts: Record<string, number> = {};
  live.events.forEach((ev) => {
    if ((ev.type === 'goal' || ev.type === 'penalty_goal') && ev.playerId) {
      goalCounts[ev.playerId] = (goalCounts[ev.playerId] || 0) + 1;
      if (ev.assistName) {
        const entry = allEntries.find((e) => e.dot.name === ev.assistName);
        if (entry) assistCounts[entry.dot.playerId] = (assistCounts[entry.dot.playerId] || 0) + 1;
      }
    }
  });

  const isOfficialMatch = fixture.competition !== 'amistoso';
  const participatedIds = new Set<string>();
  const suspendedNowNames: string[] = [];
  const userClubId = state.manager.clubId;

  allEntries.forEach(({ dot: d, minutes, isStarter }) => {
    const p = state.players[d.playerId];
    if (!p) return;
    participatedIds.add(p.id);
    p.stats.apps += 1;
    if (isStarter) p.stats.starts += 1;
    p.stats.minutes += minutes;
    p.stats.goals += goalCounts[p.id] || 0;
    p.stats.assists += assistCounts[p.id] || 0;
    if (d.yellow) {
      p.stats.yellowCards += 1;
      if (isOfficialMatch && !d.red && p.stats.yellowCards % 3 === 0) {
        p.suspendedMatches += 1;
        if (p.clubId === userClubId) {
          suspendedNowNames.push(`${p.name} (3º amarelo)`);
        }
      }
    }
    if (d.red) {
      p.stats.redCards += 1;
      if (isOfficialMatch) {
        p.suspendedMatches += 1;
        if (p.clubId === userClubId) {
          suspendedNowNames.push(`${p.name} (cartão vermelho)`);
        }
      }
    }
    if (d.isGK) {
      const conceded = d.team === 'home' ? live.awayGoals : live.homeGoals;
      if (conceded === 0 && minutes >= 45) p.stats.cleanSheets += 1;
    }
    p.stats.ratingSum += d.rating;
    p.stats.ratingCount += 1;
    p.form = [...p.form.slice(-4), d.rating];
    p.condition = Math.round(clamp(d.condition, 58, 98));
  });

  // Serve suspensions for players from both clubs who sat out this official fixture
  if (isOfficialMatch) {
    Object.values(state.players).forEach((p) => {
      if (
        (p.clubId === fixture.homeClubId || p.clubId === fixture.awayClubId) &&
        !participatedIds.has(p.id) &&
        p.suspendedMatches > 0
      ) {
        p.suspendedMatches = Math.max(0, p.suspendedMatches - 1);
      }
    });
  }

  const userIsHome = fixture.homeClubId === userClubId;
  const userGoals = userIsHome ? live.homeGoals : live.awayGoals;
  const oppGoals = userIsHome ? live.awayGoals : live.homeGoals;
  const oppClub = state.clubs[userIsHome ? fixture.awayClubId : fixture.homeClubId];
  const userClub = state.clubs[userClubId];

  state.careerStats.played += 1;
  state.careerStats.goalsFor += userGoals;
  state.careerStats.goalsAgainst += oppGoals;

  const matchOutcome: 'win' | 'draw' | 'loss' =
    userGoals > oppGoals ? 'win' : userGoals === oppGoals ? 'draw' : 'loss';
  if (matchOutcome === 'win') state.careerStats.won += 1;
  else if (matchOutcome === 'draw') state.careerStats.drawn += 1;
  else state.careerStats.lost += 1;

  if (isOfficialMatch) {
    evaluateUserBoardConfidence(state, matchOutcome, oppClub?.reputation ?? 60);
  }

  if (userIsHome) {
    const gateReceipt = Math.round(userClub.stadiumCapacity * (22 + Math.random() * 8));
    userClub.balance += gateReceipt;
  }

  const penSuffix =
    fixture.homePenalties !== undefined && fixture.awayPenalties !== undefined
      ? ` (pên. ${fixture.homePenalties}–${fixture.awayPenalties})`
      : fixture.wentToExtraTime
      ? ' (prorr.)'
      : '';
  const resultLabel =
    fixture.penaltyWinnerId
      ? fixture.penaltyWinnerId === userClubId
        ? 'Vitória nos Pênaltis'
        : 'Derrota nos Pênaltis'
      : userGoals > oppGoals
      ? 'Vitória'
      : userGoals === oppGoals
      ? 'Empate'
      : 'Derrota';
  const suspensionNote =
    suspendedNowNames.length > 0
      ? `\n\nSuspensões para o próximo jogo: ${suspendedNowNames.join(', ')}.`
      : '';
  state.inbox.unshift({
    id: `msg_post_${fixture.id}`,
    date: state.currentDate,
    from: 'Imprensa Esportiva',
    role: 'Resumo Pós-Jogo',
    subject: `${resultLabel}: ${userClub.shortName} ${userGoals} × ${oppGoals} ${oppClub?.shortName}${penSuffix}`,
    body: `Encerrado no ${state.clubs[fixture.homeClubId]?.stadium}. Craque da partida: ${bestDot?.name || 'Destaque coletivo'} (nota ${bestDot?.rating.toFixed(1) || '7.2'}).\n\nxG: ${live.stats.homeXg.toFixed(2)} – ${live.stats.awayXg.toFixed(2)} · Posse: ${live.stats.homePossession}% – ${100 - live.stats.homePossession}% · Finalizações: ${live.stats.homeShots} – ${live.stats.awayShots} · Passes: ${live.stats.homePasses} – ${live.stats.awayPasses} · Impedimentos: ${live.stats.homeOffsides} – ${live.stats.awayOffsides}.${suspensionNote}`,
    category: 'imprensa',
    read: false,
  });

  checkAndAdvanceCupRounds(state);
}
