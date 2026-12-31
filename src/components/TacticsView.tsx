import React, { useState } from 'react';
import {
  DefensiveLine,
  FormationId,
  Mentality,
  PassingStyle,
  Player,
  PositionCode,
  PressingIntensity,
  SaveState,
  TacticsConfig,
  Tempo,
} from '../types/fm';
import { FORMATIONS, getOverallColorClass, getPositionColorClass, getPositionGroup } from '../engine/attributes';
import { getTeamStrength, pickBestLineup } from '../engine/season';
import { RefreshCw, User, Wand2 } from 'lucide-react';

interface TacticsViewProps {
  state: SaveState;
  onUpdateTactics: (next: TacticsConfig) => void;
  onSelectPlayer: (player: Player) => void;
}

const FORMATION_LIST: FormationId[] = [
  '4-3-3',
  '4-2-3-1',
  '4-4-2',
  '3-5-2',
  '4-1-4-1',
  '5-3-2',
  '3-4-3',
];

const TACTICAL_PRESETS: {
  id: string;
  label: string;
  patch: Partial<TacticsConfig>;
}[] = [
  {
    id: 'gegenpress',
    label: 'Gegenpress',
    patch: {
      mentality: 'ofensiva',
      passingStyle: 'misto',
      pressing: 'alta',
      defensiveLine: 'alta',
      tempo: 'intenso',
      counterAttack: true,
      playOutFromBack: true,
      tightMarking: true,
    },
  },
  {
    id: 'tiki_taka',
    label: 'Tiki-Taka',
    patch: {
      mentality: 'ofensiva',
      passingStyle: 'curto',
      pressing: 'media',
      defensiveLine: 'alta',
      tempo: 'cadenciado',
      counterAttack: false,
      playOutFromBack: true,
      tightMarking: false,
    },
  },
  {
    id: 'contra_ataque',
    label: 'Contra-Ataque',
    patch: {
      mentality: 'defensiva',
      passingStyle: 'direto',
      pressing: 'baixa',
      defensiveLine: 'recuada',
      tempo: 'intenso',
      counterAttack: true,
      playOutFromBack: false,
      tightMarking: true,
    },
  },
  {
    id: 'equilibrado',
    label: 'Equilibrado',
    patch: {
      mentality: 'equilibrada',
      passingStyle: 'misto',
      pressing: 'media',
      defensiveLine: 'normal',
      tempo: 'normal',
      counterAttack: false,
      playOutFromBack: true,
      tightMarking: false,
    },
  },
];

function getPositionFit(player: Player, slotPos: PositionCode): 'natural' | 'ok' | 'out' {
  if (player.position === slotPos) return 'natural';
  if (player.altPositions.includes(slotPos)) return 'ok';
  if (getPositionGroup(player.position) === getPositionGroup(slotPos)) return 'ok';
  return 'out';
}

export const TacticsView: React.FC<TacticsViewProps> = ({
  state,
  onUpdateTactics,
  onSelectPlayer,
}) => {
  const clubId = state.manager.clubId;
  const club = state.clubs[clubId];
  const tac = state.tactics[clubId];
  const [selectedSlotIdx, setSelectedSlotIdx] = useState<number | null>(null);
  const [selectedBenchId, setSelectedBenchId] = useState<string | null>(null);

  const squad = Object.values(state.players).filter((p) => p.clubId === clubId);
  const slots = FORMATIONS[tac.formation];
  const strength = getTeamStrength(clubId, state);

  const reserves = squad.filter(
    (p) => !tac.startingXI.includes(p.id) && !tac.bench.includes(p.id)
  );

  const pickBestRoles = (xiIds: string[]) => {
    const xi = xiIds.map((id) => state.players[id]).filter(Boolean);
    const outfield = xi.filter((p) => p.position !== 'GOL');
    const pool = outfield.length > 0 ? outfield : xi;
    const byAttr = (score: (p: Player) => number) =>
      [...pool].sort((a, b) => score(b) - score(a))[0]?.id || xiIds[0] || '';
    return {
      captainId: [...xi].sort((a, b) => b.attributes.leadership - a.attributes.leadership || b.age - a.age)[0]?.id || xiIds[0] || '',
      penaltyTakerId: byAttr((p) => p.attributes.finishing + p.attributes.composure + p.attributes.setPieces * 0.5),
      freeKickTakerId: byAttr((p) => p.attributes.setPieces * 1.4 + p.attributes.shooting * 0.6),
      cornerTakerId: byAttr((p) => p.attributes.crossing + p.attributes.setPieces),
    };
  };

  const syncRolesIfMissing = (xiIds: string[]) => {
    const best = pickBestRoles(xiIds);
    return {
      captainId: xiIds.includes(tac.captainId) ? tac.captainId : best.captainId,
      penaltyTakerId: xiIds.includes(tac.penaltyTakerId) ? tac.penaltyTakerId : best.penaltyTakerId,
      freeKickTakerId: xiIds.includes(tac.freeKickTakerId) ? tac.freeKickTakerId : best.freeKickTakerId,
      cornerTakerId: xiIds.includes(tac.cornerTakerId) ? tac.cornerTakerId : best.cornerTakerId,
    };
  };

  const handleFormationChange = (formation: FormationId) => {
    const picked = pickBestLineup(clubId, formation, state.players);
    onUpdateTactics({
      ...tac,
      formation,
      startingXI: picked.startingXI,
      bench: picked.bench,
      ...syncRolesIfMissing(picked.startingXI),
      familiarity: Math.max(48, tac.familiarity - 6),
    });
    setSelectedSlotIdx(null);
    setSelectedBenchId(null);
  };

  const handleAutoPick = () => {
    const picked = pickBestLineup(clubId, tac.formation, state.players);
    onUpdateTactics({
      ...tac,
      startingXI: picked.startingXI,
      bench: picked.bench,
      ...syncRolesIfMissing(picked.startingXI),
    });
    setSelectedSlotIdx(null);
    setSelectedBenchId(null);
  };

  const handleRotateTired = () => {
    const nextXI = [...tac.startingXI];
    const nextBench = [...tac.bench];
    const available = squad
      .filter((p) => !nextXI.includes(p.id) && p.injuryDays === 0 && p.suspendedMatches === 0 && !p.calledUpFor && p.condition >= 74)
      .sort((a, b) => b.condition - a.condition || b.overall - a.overall);

    for (let i = 0; i < slots.length; i++) {
      const current = state.players[nextXI[i]];
      const currentUnavail = !current || current.injuryDays > 0 || current.suspendedMatches > 0 || Boolean(current.calledUpFor);
      if (!currentUnavail && current.condition >= 78) continue;
      const slotPos = slots[i].label;
      const replIdx = available.findIndex((p) => getPositionFit(p, slotPos) !== 'out' && !nextXI.includes(p.id));
      if (replIdx >= 0) {
        const repl = available.splice(replIdx, 1)[0];
        const bIdx = nextBench.indexOf(repl.id);
        if (bIdx >= 0) {
          if (current && !currentUnavail) nextBench[bIdx] = current.id;
          else nextBench.splice(bIdx, 1);
        }
        nextXI[i] = repl.id;
      }
    }
    onUpdateTactics({
      ...tac,
      startingXI: nextXI,
      bench: nextBench,
      ...syncRolesIfMissing(nextXI),
    });
    setSelectedSlotIdx(null);
    setSelectedBenchId(null);
  };

  const handlePitchClick = (idx: number) => {
    if (selectedBenchId) {
      const outId = tac.startingXI[idx];
      const nextXI = [...tac.startingXI];
      nextXI[idx] = selectedBenchId;
      const nextBench = tac.bench.includes(selectedBenchId)
        ? tac.bench.map((id) => (id === selectedBenchId ? outId : id))
        : tac.bench;
      onUpdateTactics({ ...tac, startingXI: nextXI, bench: nextBench });
      setSelectedBenchId(null);
      setSelectedSlotIdx(null);
      return;
    }

    if (selectedSlotIdx === null) {
      setSelectedSlotIdx(idx);
    } else if (selectedSlotIdx === idx) {
      setSelectedSlotIdx(null);
    } else {
      const nextXI = [...tac.startingXI];
      const tmp = nextXI[selectedSlotIdx];
      nextXI[selectedSlotIdx] = nextXI[idx];
      nextXI[idx] = tmp;
      onUpdateTactics({ ...tac, startingXI: nextXI });
      setSelectedSlotIdx(null);
    }
  };

  const handleSubListClick = (playerId: string) => {
    if (selectedSlotIdx !== null) {
      const outId = tac.startingXI[selectedSlotIdx];
      const nextXI = [...tac.startingXI];
      nextXI[selectedSlotIdx] = playerId;
      const nextBench = tac.bench.includes(playerId)
        ? tac.bench.map((id) => (id === playerId ? outId : id))
        : tac.bench;
      onUpdateTactics({ ...tac, startingXI: nextXI, bench: nextBench });
      setSelectedSlotIdx(null);
      setSelectedBenchId(null);
    } else {
      setSelectedBenchId(selectedBenchId === playerId ? null : playerId);
    }
  };

  const xiPlayers = tac.startingXI.map((id) => state.players[id]).filter(Boolean);
  const selectedSlotPlayer =
    selectedSlotIdx !== null ? state.players[tac.startingXI[selectedSlotIdx]] : undefined;
  const outOfPosCount = slots.reduce((acc, slot, idx) => {
    const p = state.players[tac.startingXI[idx]];
    return p && getPositionFit(p, slot.label) === 'out' ? acc + 1 : acc;
  }, 0);
  const unavailableCount = xiPlayers.filter((p) => p.injuryDays > 0 || p.suspendedMatches > 0 || Boolean(p.calledUpFor)).length;

  return (
    <div className="grid grid-cols-1 xl:grid-cols-12 gap-5 items-start">
      {/* Left: Tactical Pitch Board */}
      <div className="xl:col-span-5 space-y-4">
        <div className="bg-[#0e1625] border border-slate-800 rounded-lg p-4">
          <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
            <select
              value={tac.formation}
              onChange={(e) => handleFormationChange(e.target.value as FormationId)}
              className="px-3 py-1.5 bg-[#080d17] border border-slate-700 rounded-md text-xs font-semibold text-white focus:outline-none focus:border-emerald-500"
            >
              {FORMATION_LIST.map((f) => (
                <option key={f} value={f}>
                  Formação {f}
                </option>
              ))}
            </select>

            <div className="flex items-center gap-1.5">
              <button
                onClick={handleRotateTired}
                title="Substituir titulares cansados (<78%) ou indisponíveis"
                className="flex items-center gap-1.5 px-2.5 py-1.5 bg-slate-800 hover:bg-slate-700 border border-slate-700 text-slate-200 text-xs font-medium rounded-md transition-colors cursor-pointer"
              >
                <RefreshCw className="w-3.5 h-3.5" />
                Poupar
              </button>
              <button
                onClick={handleAutoPick}
                className="flex items-center gap-1.5 px-3 py-1.5 bg-emerald-600/20 hover:bg-emerald-600/30 border border-emerald-500/40 text-emerald-300 text-xs font-medium rounded-md transition-colors cursor-pointer"
              >
                <Wand2 className="w-3.5 h-3.5" />
                Melhor XI
              </button>
            </div>
          </div>

          {(outOfPosCount > 0 || unavailableCount > 0) && (
            <div className="mb-3 px-3 py-2 rounded-md bg-amber-500/12 border border-amber-500/30 text-[11px] text-amber-200">
              {unavailableCount > 0 && `${unavailableCount} titular(es) indisponível(is). `}
              {outOfPosCount > 0 && `${outOfPosCount} atleta(s) improvisado(s) fora da posição.`}
            </div>
          )}

          {/* Interactive SVG Pitch */}
          <div className="relative w-full aspect-[3/4] rounded-md overflow-hidden border border-emerald-900/60 bg-[#0b4728] select-none">
            <svg className="absolute inset-0 w-full h-full" viewBox="0 0 300 400" preserveAspectRatio="none">
              {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => (
                <rect key={i} x="0" y={i * 50} width="300" height="50" fill={i % 2 === 0 ? '#0d532f' : '#0a4627'} />
              ))}
              <rect x="12" y="12" width="276" height="376" fill="none" stroke="rgba(255,255,255,0.45)" strokeWidth="1.5" />
              <line x1="12" y1="200" x2="288" y2="200" stroke="rgba(255,255,255,0.45)" strokeWidth="1.5" />
              <circle cx="150" cy="200" r="38" fill="none" stroke="rgba(255,255,255,0.45)" strokeWidth="1.5" />
              <circle cx="150" cy="200" r="2.5" fill="rgba(255,255,255,0.65)" />
              <rect x="75" y="12" width="150" height="56" fill="none" stroke="rgba(255,255,255,0.45)" strokeWidth="1.5" />
              <rect x="112" y="12" width="76" height="22" fill="none" stroke="rgba(255,255,255,0.45)" strokeWidth="1.5" />
              <rect x="75" y="332" width="150" height="56" fill="none" stroke="rgba(255,255,255,0.45)" strokeWidth="1.5" />
              <rect x="112" y="366" width="76" height="22" fill="none" stroke="rgba(255,255,255,0.45)" strokeWidth="1.5" />
            </svg>

            {slots.map((slot, idx) => {
              const p = state.players[tac.startingXI[idx]];
              const isSelected = selectedSlotIdx === idx;
              const shortName = p ? p.name.split(' ').slice(-1)[0] : slot.label;
              const fit = p ? getPositionFit(p, slot.label) : 'natural';
              const isCapt = p && tac.captainId === p.id;
              const isUnavail = p && (p.injuryDays > 0 || p.suspendedMatches > 0 || Boolean(p.calledUpFor));
              return (
                <button
                  key={`${tac.formation}-${idx}`}
                  type="button"
                  onClick={() => handlePitchClick(idx)}
                  style={{ left: `${slot.x}%`, top: `${slot.y}%` }}
                  className="absolute -translate-x-1/2 -translate-y-1/2 flex flex-col items-center group cursor-pointer focus:outline-none"
                >
                  <div className="relative">
                    <div
                      className={`w-9 h-9 rounded-full flex items-center justify-center font-mono-num text-xs font-bold border-2 transition-transform ${
                        isSelected
                          ? 'scale-115 border-amber-300 ring-4 ring-amber-400/35'
                          : isUnavail
                          ? 'border-rose-400'
                          : fit === 'out'
                          ? 'border-amber-400'
                          : 'border-white group-hover:scale-105'
                      }`}
                      style={{
                        backgroundColor: idx === 0 ? '#d97706' : club.primaryColor,
                        color: '#ffffff',
                      }}
                    >
                      {p?.number ?? idx + 1}
                    </div>
                    {isCapt && (
                      <span className="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-amber-400 text-[#080d17] text-[9px] font-bold flex items-center justify-center">
                        C
                      </span>
                    )}
                    {isUnavail && (
                      <span className="absolute -top-1 -left-1 w-4 h-4 rounded-full bg-rose-500 text-white text-[9px] font-bold flex items-center justify-center">
                        !
                      </span>
                    )}
                  </div>
                  <div className="mt-1 px-1.5 py-0.5 rounded bg-[#080d17]/90 text-[10px] font-semibold text-white whitespace-nowrap max-w-[82px] truncate">
                    {shortName}
                  </div>
                  <div className="text-[9px] font-mono-num text-slate-200/90 bg-[#080d17]/75 px-1 rounded-sm mt-0.5">
                    {slot.label}
                    {fit === 'out' ? ' · Imp' : ''}
                  </div>
                  {p && (
                    <div className="w-10 h-1 bg-slate-900 rounded-full overflow-hidden mt-0.5">
                      <div
                        className={`h-full ${
                          p.condition >= 85 ? 'bg-emerald-400' : p.condition >= 70 ? 'bg-amber-400' : 'bg-rose-400'
                        }`}
                        style={{ width: `${p.condition}%` }}
                      />
                    </div>
                  )}
                </button>
              );
            })}
          </div>

          <div className="mt-3 flex items-center justify-between gap-2 text-[11px] text-slate-400">
            <span className="truncate">
              {selectedSlotIdx !== null
                ? 'Selecione outro jogador para trocar posição.'
                : selectedBenchId
                ? 'Agora clique em uma posição no campo.'
                : 'Clique em dois atletas para alternar.'}
            </span>
            {selectedSlotPlayer && (
              <button
                type="button"
                onClick={() => onSelectPlayer(selectedSlotPlayer)}
                className="inline-flex items-center gap-1 px-2.5 py-1 bg-slate-800 hover:bg-slate-700 text-emerald-300 rounded shrink-0 cursor-pointer"
              >
                <User className="w-3 h-3" />
                Perfil
              </button>
            )}
          </div>
        </div>

        {/* Sector Ratings */}
        <div className="bg-[#0e1625] border border-slate-800 rounded-lg p-4">
          <div className="grid grid-cols-5 gap-2 text-center">
            {[
              ['Geral', strength.overall, 'text-emerald-400'],
              ['GOL', strength.gk, 'text-amber-300'],
              ['DEF', strength.defense, 'text-sky-300'],
              ['MEI', strength.midfield, 'text-emerald-300'],
              ['ATA', strength.attack, 'text-rose-300'],
            ].map(([lbl, val, cls]) => (
              <div key={lbl as string}>
                <div className="text-[11px] text-slate-400">{lbl}</div>
                <div className={`font-mono-num text-lg font-bold ${cls}`}>{val}</div>
              </div>
            ))}
          </div>
          <div className="mt-3 pt-3 border-t border-slate-800/80 flex items-center justify-between text-xs">
            <span className="text-slate-400">Familiaridade Tática</span>
            <span className="font-mono-num text-emerald-400 font-semibold">{tac.familiarity}%</span>
          </div>
          <div className="w-full h-1.5 bg-slate-800 rounded-full overflow-hidden mt-1.5">
            <div className="h-full bg-emerald-500 rounded-full" style={{ width: `${tac.familiarity}%` }} />
          </div>
        </div>
      </div>

      {/* Center: Bench & Reserves Swap List */}
      <div className="xl:col-span-4 bg-[#0e1625] border border-slate-800 rounded-lg overflow-hidden">
        <div className="px-4 py-3 border-b border-slate-800 flex items-center justify-between">
          <h3 className="font-display text-lg font-bold text-white">Banco e Reservas</h3>
          <span className="text-[11px] text-slate-400">Clique para escalar</span>
        </div>

        <div className="divide-y divide-slate-800/60 max-h-[650px] overflow-y-auto">
          <div className="px-4 py-1.5 bg-[#0b1220] text-[11px] font-medium text-sky-400">
            Banco de Reservas ({tac.bench.length}/7)
          </div>
          {tac.bench.map((id) => {
            const p = state.players[id];
            if (!p) return null;
            const active = selectedBenchId === p.id;
            return (
              <div
                key={p.id}
                onClick={() => handleSubListClick(p.id)}
                className={`px-4 py-2.5 flex items-center justify-between gap-2 cursor-pointer transition-colors ${
                  active ? 'bg-amber-500/18' : 'hover:bg-slate-800/45'
                }`}
              >
                <div className="flex items-center gap-2.5 min-w-0">
                  <span className={`font-mono-num text-xs font-bold w-8 ${getPositionColorClass(p.position)}`}>
                    {p.position}
                  </span>
                  <div className="min-w-0">
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        onSelectPlayer(p);
                      }}
                      className="text-xs font-medium text-slate-100 hover:text-emerald-300 truncate block cursor-pointer"
                    >
                      {p.name}
                    </button>
                    <div className="text-[11px] text-slate-500">
                      Cond. {p.condition}% · Moral {p.morale}%
                      {p.injuryDays > 0 && <span className="text-rose-400"> · Lesionado ({p.injuryDays}d)</span>}
                      {p.calledUpFor && <span className="text-sky-400"> · Seleção ({p.calledUpFor})</span>}
                    </div>
                  </div>
                </div>
                <span className={`font-mono-num text-sm font-bold ${getOverallColorClass(p.overall)}`}>
                  {p.overall}
                </span>
              </div>
            );
          })}

          <div className="px-4 py-1.5 bg-[#0b1220] text-[11px] font-medium text-slate-400">
            Não Relacionados ({reserves.length})
          </div>
          {reserves.map((p) => {
            const active = selectedBenchId === p.id;
            return (
              <div
                key={p.id}
                onClick={() => handleSubListClick(p.id)}
                className={`px-4 py-2.5 flex items-center justify-between gap-2 cursor-pointer transition-colors ${
                  active ? 'bg-amber-500/18' : 'hover:bg-slate-800/45'
                }`}
              >
                <div className="flex items-center gap-2.5 min-w-0">
                  <span className={`font-mono-num text-xs font-bold w-8 ${getPositionColorClass(p.position)}`}>
                    {p.position}
                  </span>
                  <div className="min-w-0">
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        onSelectPlayer(p);
                      }}
                      className="text-xs font-medium text-slate-200 hover:text-emerald-300 truncate block cursor-pointer"
                    >
                      {p.name}
                    </button>
                    <div className="text-[11px] text-slate-500">
                      Cond. {p.condition}% · Moral {p.morale}%
                      {p.injuryDays > 0 && <span className="text-rose-400"> · Lesionado ({p.injuryDays}d)</span>}
                      {p.calledUpFor && <span className="text-sky-400"> · Seleção ({p.calledUpFor})</span>}
                    </div>
                  </div>
                </div>
                <span className={`font-mono-num text-sm font-bold ${getOverallColorClass(p.overall)}`}>
                  {p.overall}
                </span>
              </div>
            );
          })}
        </div>
      </div>

      {/* Right: Presets, Team Instructions & Set Pieces */}
      <div className="xl:col-span-3 space-y-4">
        <div className="bg-[#0e1625] border border-slate-800 rounded-lg p-4 space-y-3">
          <h3 className="font-display text-lg font-bold text-white pb-2 border-b border-slate-800">
            Estilo Tático (Predefinições)
          </h3>
          <div className="grid grid-cols-2 gap-2">
            {TACTICAL_PRESETS.map((preset) => (
              <button
                key={preset.id}
                onClick={() => onUpdateTactics({ ...tac, ...preset.patch })}
                className="px-2.5 py-2 bg-[#080d17] hover:bg-emerald-600/20 border border-slate-700 hover:border-emerald-500/50 text-slate-200 text-xs font-medium rounded-md transition-colors cursor-pointer"
              >
                {preset.label}
              </button>
            ))}
          </div>
        </div>

        <div className="bg-[#0e1625] border border-slate-800 rounded-lg p-4 space-y-3.5">
          <h3 className="font-display text-lg font-bold text-white pb-2 border-b border-slate-800">
            Instruções da Equipe
          </h3>

          <div>
            <label className="block text-[11px] text-slate-400 mb-1">Mentalidade</label>
            <select
              value={tac.mentality}
              onChange={(e) => onUpdateTactics({ ...tac, mentality: e.target.value as Mentality })}
              className="w-full px-3 py-2 bg-[#080d17] border border-slate-700 rounded-md text-xs text-white focus:outline-none focus:border-emerald-500"
            >
              <option value="muito_defensiva">Muito Defensiva</option>
              <option value="defensiva">Defensiva (Cautelosa)</option>
              <option value="equilibrada">Equilibrada</option>
              <option value="ofensiva">Ofensiva (Positiva)</option>
              <option value="muito_ofensiva">Muito Ofensiva</option>
            </select>
          </div>

          <div>
            <label className="block text-[11px] text-slate-400 mb-1">Estilo de Passe</label>
            <select
              value={tac.passingStyle}
              onChange={(e) => onUpdateTactics({ ...tac, passingStyle: e.target.value as PassingStyle })}
              className="w-full px-3 py-2 bg-[#080d17] border border-slate-700 rounded-md text-xs text-white focus:outline-none focus:border-emerald-500"
            >
              <option value="curto">Curto (Tiki-Taka)</option>
              <option value="misto">Misto / Equilibrado</option>
              <option value="direto">Direto / Vertical</option>
            </select>
          </div>

          <div>
            <label className="block text-[11px] text-slate-400 mb-1">Pressão</label>
            <select
              value={tac.pressing}
              onChange={(e) => onUpdateTactics({ ...tac, pressing: e.target.value as PressingIntensity })}
              className="w-full px-3 py-2 bg-[#080d17] border border-slate-700 rounded-md text-xs text-white focus:outline-none focus:border-emerald-500"
            >
              <option value="baixa">Bloco Baixo</option>
              <option value="media">Pressão Média</option>
              <option value="alta">Gegenpress (Alta)</option>
            </select>
          </div>

          <div>
            <label className="block text-[11px] text-slate-400 mb-1">Linha Defensiva</label>
            <select
              value={tac.defensiveLine}
              onChange={(e) => onUpdateTactics({ ...tac, defensiveLine: e.target.value as DefensiveLine })}
              className="w-full px-3 py-2 bg-[#080d17] border border-slate-700 rounded-md text-xs text-white focus:outline-none focus:border-emerald-500"
            >
              <option value="recuada">Recuada</option>
              <option value="normal">Normal</option>
              <option value="alta">Adiantada (Alta)</option>
            </select>
          </div>

          <div>
            <label className="block text-[11px] text-slate-400 mb-1">Ritmo de Jogo</label>
            <select
              value={tac.tempo}
              onChange={(e) => onUpdateTactics({ ...tac, tempo: e.target.value as Tempo })}
              className="w-full px-3 py-2 bg-[#080d17] border border-slate-700 rounded-md text-xs text-white focus:outline-none focus:border-emerald-500"
            >
              <option value="cadenciado">Cadenciado</option>
              <option value="normal">Normal</option>
              <option value="intenso">Intenso</option>
            </select>
          </div>

          <div className="pt-2 space-y-2.5 text-xs">
            {[
              ['counterAttack', 'Contra-Ataque Rápido'],
              ['playOutFromBack', 'Sair Jogando da Defesa'],
              ['tightMarking', 'Marcação Individual'],
            ].map(([key, label]) => {
              const checked = tac[key as 'counterAttack' | 'playOutFromBack' | 'tightMarking'];
              return (
                <label key={key} className="flex items-center justify-between cursor-pointer text-slate-300">
                  <span>{label}</span>
                  <input
                    type="checkbox"
                    checked={checked}
                    onChange={(e) => onUpdateTactics({ ...tac, [key]: e.target.checked })}
                    className="accent-emerald-500 w-4 h-4 cursor-pointer"
                  />
                </label>
              );
            })}
          </div>
        </div>

        {/* Set pieces & Captain */}
        <div className="bg-[#0e1625] border border-slate-800 rounded-lg p-4 space-y-3">
          <div className="flex items-center justify-between gap-2 pb-2 border-b border-slate-800">
            <h3 className="font-display text-lg font-bold text-white">
              Liderança e Bolas Paradas
            </h3>
            <button
              type="button"
              onClick={() => onUpdateTactics({ ...tac, ...pickBestRoles(tac.startingXI) })}
              className="px-2 py-1 text-[10px] font-semibold bg-emerald-600/20 hover:bg-emerald-600/35 border border-emerald-500/40 text-emerald-300 rounded cursor-pointer whitespace-nowrap"
              title="Definir automaticamente capitão e batedores pelos melhores atributos"
            >
              Auto-definir
            </button>
          </div>

          {[
            ['captainId', 'Capitão'],
            ['penaltyTakerId', 'Pênaltis'],
            ['freeKickTakerId', 'Faltas'],
            ['cornerTakerId', 'Escanteios'],
          ].map(([key, label]) => (
            <div key={key}>
              <label className="block text-[11px] text-slate-400 mb-1">{label}</label>
              <select
                value={tac[key as 'captainId' | 'penaltyTakerId' | 'freeKickTakerId' | 'cornerTakerId']}
                onChange={(e) => onUpdateTactics({ ...tac, [key]: e.target.value })}
                className="w-full px-3 py-1.5 bg-[#080d17] border border-slate-700 rounded-md text-xs text-white focus:outline-none focus:border-emerald-500"
              >
                {xiPlayers.map((p) => (
                  <option key={p.id} value={p.id}>
                    #{p.number} {p.name} ({p.position})
                  </option>
                ))}
              </select>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
