import React, { useEffect, useState } from 'react';
import { Club, IndividualFocus, Player } from '../types/fm';
import {
  formatMoney,
  getAttrColorClass,
  getOverallColorClass,
  getPositionColorClass,
  getRatingColorClass,
  getStarRating,
} from '../engine/attributes';
import { ClubCrest } from './ClubCrest';
import { Star, X } from 'lucide-react';

interface PlayerModalProps {
  player: Player;
  club?: Club;
  seasonYear?: number;
  isOwnPlayer: boolean;
  isShortlisted: boolean;
  onClose: () => void;
  onRenewContract?: (playerId: string, newSalary: number, years: number) => void;
  onToggleTransferList?: (playerId: string) => void;
  onPraise?: (playerId: string) => void;
  onSetFocus?: (playerId: string, focus: IndividualFocus) => void;
  onToggleShortlist?: (playerId: string) => void;
  onOpenOffer?: (player: Player) => void;
  onRelease?: (playerId: string) => void;
  onCriticize?: (playerId: string) => void;
  onPromisePlayingTime?: (playerId: string) => void;
  onOfferToClubs?: (playerId: string) => void;
}

const FOCUS_OPTIONS: { id: IndividualFocus; label: string }[] = [
  { id: 'nenhum', label: 'Padrão da Equipe' },
  { id: 'finalizacao', label: 'Finalização' },
  { id: 'passe', label: 'Passe e Visão' },
  { id: 'drible', label: 'Drible e Controle' },
  { id: 'marcacao', label: 'Marcação e Desarme' },
  { id: 'velocidade', label: 'Velocidade e Explosão' },
  { id: 'resistencia', label: 'Resistência Física' },
  { id: 'goleiro', label: 'Fundamentos de Goleiro' },
];

export const PlayerModal: React.FC<PlayerModalProps> = ({
  player,
  club,
  seasonYear,
  isOwnPlayer,
  isShortlisted,
  onClose,
  onRenewContract,
  onToggleTransferList,
  onPraise,
  onSetFocus,
  onToggleShortlist,
  onOpenOffer,
  onRelease,
  onCriticize,
  onPromisePlayingTime,
  onOfferToClubs,
}) => {
  const [feedback, setFeedback] = useState<string | null>(null);
  const [confirmRelease, setConfirmRelease] = useState(false);
  const [showRenew, setShowRenew] = useState(false);
  const [renewYears, setRenewYears] = useState(3);
  const [renewSalary, setRenewSalary] = useState(Math.round((player.salary * 1.12) / 500) * 500);

  useEffect(() => {
    setFeedback(null);
    setConfirmRelease(false);
    setShowRenew(false);
    setRenewYears(3);
    setRenewSalary(Math.round((player.salary * 1.12) / 500) * 500);
  }, [player.id]);

  const a = player.attributes;
  const maxContractYear = (seasonYear ?? Math.max(2027, player.contractUntil)) + 5;
  const remainingExtendable = Math.max(0, maxContractYear - player.contractUntil);
  const targetContractYear = Math.min(maxContractYear, player.contractUntil + renewYears);

  const avgRating =
    player.stats.ratingCount > 0 ? player.stats.ratingSum / player.stats.ratingCount : 0;

  const techList: [string, number][] = [
    ['Finalização', a.finishing],
    ['Passe', a.passing],
    ['Drible', a.dribbling],
    ['Cruzamento', a.crossing],
    ['Chute de Longe', a.shooting],
    ['Desarme', a.tackling],
    ['Marcação', a.marking],
    ['Cabeceio', a.heading],
    ['Primeiro Toque', a.firstTouch],
    ['Bola Parada', a.setPieces],
  ];

  const mentalList: [string, number][] = [
    ['Visão de Jogo', a.vision],
    ['Decisões', a.decisions],
    ['Posicionamento', a.positioning],
    ['Índice de Trabalho', a.workRate],
    ['Compostura', a.composure],
    ['Agressividade', a.aggression],
    ['Liderança', a.leadership],
    ['Trabalho em Equipe', a.teamwork],
  ];

  const physList: [string, number][] = [
    ['Velocidade', a.pace],
    ['Aceleração', a.acceleration],
    ['Resistência', a.stamina],
    ['Força', a.strength],
    ['Agilidade', a.agility],
    ['Impulsão', a.jumping],
  ];

  const gkList: [string, number][] = [
    ['Reflexos', a.reflexes],
    ['Manuseio', a.handling],
    ['Reposição', a.kicking],
    ['Um contra Um', a.oneOnOnes],
  ];

  const radarValues = [
    { label: 'RIT', val: (a.pace + a.acceleration) / 2 },
    { label: 'FIN', val: player.position === 'GOL' ? a.reflexes : (a.finishing + a.shooting) / 2 },
    { label: 'PAS', val: (a.passing + a.vision) / 2 },
    { label: 'DRI', val: player.position === 'GOL' ? a.handling : (a.dribbling + a.firstTouch) / 2 },
    { label: 'DEF', val: player.position === 'GOL' ? a.oneOnOnes : (a.tackling + a.marking) / 2 },
    { label: 'FIS', val: (a.stamina + a.strength) / 2 },
  ];

  const radarPoints = radarValues
    .map((item, i) => {
      const ang = (Math.PI * 2 * i) / 6 - Math.PI / 2;
      const r = (item.val / 20) * 54;
      return `${70 + Math.cos(ang) * r},${70 + Math.sin(ang) * r}`;
    })
    .join(' ');

  const potStars = getStarRating(player.potential);
  const expectedMinSal = Math.round((player.salary * 1.05) / 500) * 500;
  const severanceEst = Math.round(player.salary * 6);

  return (
    <div className="fixed inset-0 z-50 bg-black/75 backdrop-blur-sm flex items-center justify-center p-4" onClick={onClose}>
      <div
        className="w-full max-w-[960px] max-h-[90vh] overflow-y-auto bg-[#0e1625] border border-slate-700/80 rounded-lg text-slate-100"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="px-6 py-5 border-b border-slate-800 flex items-start justify-between gap-4">
          <div className="flex items-center gap-4 min-w-0">
            {club ? (
              <ClubCrest
                clubId={club.id}
                size={52}
                primaryColor={club.primaryColor}
                secondaryColor={club.secondaryColor}
                accentColor={club.accentColor}
                abbr={club.abbr}
                pattern={club.crestPattern}
              />
            ) : (
              <div className="w-12 h-12 rounded-md bg-slate-800 flex items-center justify-center font-display font-bold text-slate-300">
                LV
              </div>
            )}
            <div className="min-w-0">
              <div className="flex items-center gap-3 flex-wrap">
                <span className="font-mono-num text-sm text-slate-400">#{player.number}</span>
                <h2 className="font-display text-3xl font-bold text-white leading-none">
                  {player.name}
                </h2>
                <span className={`font-mono-num text-sm font-bold ${getPositionColorClass(player.position)}`}>
                  {player.position}
                </span>
              </div>
              <div className="text-xs text-slate-400 mt-1.5 flex items-center gap-2 flex-wrap">
                <span>{club ? club.name : 'Sem Clube (Agente Livre)'}</span>
                <span>·</span>
                <span>{player.nationality}</span>
                <span>·</span>
                <span>{player.age} anos</span>
                <span>·</span>
                <span>Pé {player.preferredFoot}</span>
                {player.altPositions.length > 0 && (
                  <>
                    <span>·</span>
                    <span>Alt: {player.altPositions.join(', ')}</span>
                  </>
                )}
              </div>
            </div>
          </div>

          <div className="flex items-center gap-5 shrink-0">
            <div className="text-right">
              <div className="text-[11px] text-slate-400">Overall / Potencial</div>
              <div className="flex items-center gap-2 mt-0.5 justify-end">
                <span className={`font-mono-num text-2xl font-bold ${getOverallColorClass(player.overall)}`}>
                  {player.overall}
                </span>
                <span className="text-slate-600">/</span>
                <span className="font-mono-num text-lg font-semibold text-amber-300">
                  {player.potential}
                </span>
              </div>
            </div>
            <button
              onClick={onClose}
              className="p-2 rounded-md text-slate-400 hover:text-white hover:bg-slate-800 transition-colors cursor-pointer"
              aria-label="Fechar perfil"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Key metrics strip */}
        <div className="grid grid-cols-2 sm:grid-cols-5 border-b border-slate-800 text-xs">
          <div className="px-5 py-3 border-r border-slate-800/70">
            <div className="text-slate-400">Valor de Mercado</div>
            <div className="font-mono-num text-sm font-semibold text-emerald-400 mt-0.5">
              {formatMoney(player.marketValue)}
            </div>
          </div>
          <div className="px-5 py-3 border-r border-slate-800/70">
            <div className="text-slate-400">Salário / sem</div>
            <div className="font-mono-num text-sm font-semibold text-slate-100 mt-0.5">
              {formatMoney(player.salary)}
            </div>
          </div>
          <div className="px-5 py-3 border-r border-slate-800/70">
            <div className="text-slate-400">Contrato até</div>
            <div className="font-mono-num text-sm font-semibold text-slate-100 mt-0.5">
              Jun/{player.contractUntil}
            </div>
          </div>
          <div className="px-5 py-3 border-r border-slate-800/70">
            <div className="text-slate-400">Cond. / Ritmo / Moral</div>
            <div className="font-mono-num text-sm font-semibold text-slate-100 mt-0.5">
              {player.condition}% · {player.sharpness}% · {player.morale}%
            </div>
          </div>
          <div className="px-5 py-3">
            <div className="text-slate-400">Potencial</div>
            <div className="flex items-center gap-0.5 mt-1">
              {[1, 2, 3, 4, 5].map((s) => (
                <Star
                  key={s}
                  className={`w-3.5 h-3.5 ${
                    s <= Math.round(potStars)
                      ? 'text-amber-400 fill-amber-400'
                      : 'text-slate-700'
                  }`}
                />
              ))}
            </div>
          </div>
        </div>

        {player.injuryDays > 0 && (
          <div className="mx-6 mt-4 px-4 py-2.5 bg-rose-500/12 border border-rose-500/30 rounded-md text-xs text-rose-300">
            Lesionado: {player.injuryName || 'Problema físico'} · Retorno previsto em {player.injuryDays} dias.
          </div>
        )}

        {player.suspendedMatches > 0 && (
          <div className="mx-6 mt-3 px-4 py-2.5 bg-amber-500/12 border border-amber-500/35 rounded-md text-xs text-amber-300">
            Suspenso: indisponível por {player.suspendedMatches} {player.suspendedMatches === 1 ? 'partida' : 'partidas'} devido a cartões.
          </div>
        )}

        {player.calledUpFor && (
          <div className="mx-6 mt-3 px-4 py-2.5 bg-sky-500/12 border border-sky-500/30 rounded-md text-xs text-sky-300">
            Convocado pela Seleção de {player.calledUpFor} na janela Data FIFA atual.
          </div>
        )}

        {/* Attributes Grid + Radar */}
        <div className="p-6 grid grid-cols-1 md:grid-cols-12 gap-6">
          <div className="md:col-span-3">
            <h3 className="text-xs font-semibold text-slate-300 pb-2 border-b border-slate-800 mb-2">
              Técnicos
            </h3>
            <div className="space-y-1.5">
              {techList.map(([label, val]) => (
                <div key={label} className="flex items-center justify-between text-xs">
                  <span className="text-slate-400">{label}</span>
                  <span className={`font-mono-num ${getAttrColorClass(val)}`}>{val}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="md:col-span-3">
            <h3 className="text-xs font-semibold text-slate-300 pb-2 border-b border-slate-800 mb-2">
              Mentais
            </h3>
            <div className="space-y-1.5">
              {mentalList.map(([label, val]) => (
                <div key={label} className="flex items-center justify-between text-xs">
                  <span className="text-slate-400">{label}</span>
                  <span className={`font-mono-num ${getAttrColorClass(val)}`}>{val}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="md:col-span-3">
            <h3 className="text-xs font-semibold text-slate-300 pb-2 border-b border-slate-800 mb-2">
              Físicos
            </h3>
            <div className="space-y-1.5">
              {physList.map(([label, val]) => (
                <div key={label} className="flex items-center justify-between text-xs">
                  <span className="text-slate-400">{label}</span>
                  <span className={`font-mono-num ${getAttrColorClass(val)}`}>{val}</span>
                </div>
              ))}
            </div>

            {player.position === 'GOL' && (
              <>
                <h3 className="text-xs font-semibold text-slate-300 pb-2 border-b border-slate-800 mt-5 mb-2">
                  Goleiro
                </h3>
                <div className="space-y-1.5">
                  {gkList.map(([label, val]) => (
                    <div key={label} className="flex items-center justify-between text-xs">
                      <span className="text-slate-400">{label}</span>
                      <span className={`font-mono-num ${getAttrColorClass(val)}`}>{val}</span>
                    </div>
                  ))}
                </div>
              </>
            )}
          </div>

          {/* Radar & Season Stats */}
          <div className="md:col-span-3 flex flex-col justify-between">
            <div>
              <h3 className="text-xs font-semibold text-slate-300 pb-2 border-b border-slate-800 mb-2">
                Perfil Visual
              </h3>
              <div className="flex justify-center py-2">
                <svg viewBox="0 0 140 140" className="w-[140px] h-[140px]">
                  {[0.33, 0.66, 1].map((scale) => (
                    <polygon
                      key={scale}
                      points={radarValues
                        .map((_, i) => {
                          const ang = (Math.PI * 2 * i) / 6 - Math.PI / 2;
                          const r = scale * 54;
                          return `${70 + Math.cos(ang) * r},${70 + Math.sin(ang) * r}`;
                        })
                        .join(' ')}
                      fill="none"
                      stroke="rgba(148,163,184,0.2)"
                      strokeWidth="1"
                    />
                  ))}
                  <polygon
                    points={radarPoints}
                    fill="rgba(16,185,129,0.25)"
                    stroke="#10b981"
                    strokeWidth="2"
                  />
                  {radarValues.map((item, i) => {
                    const ang = (Math.PI * 2 * i) / 6 - Math.PI / 2;
                    return (
                      <text
                        key={item.label}
                        x={70 + Math.cos(ang) * 64}
                        y={74 + Math.sin(ang) * 64}
                        textAnchor="middle"
                        className="fill-slate-400 text-[9px] font-mono-num"
                      >
                        {item.label}
                      </text>
                    );
                  })}
                </svg>
              </div>
            </div>

            <div className="pt-3 border-t border-slate-800 space-y-1.5 text-xs">
              <div className="flex justify-between">
                <span className="text-slate-400">Jogos (Titular)</span>
                <span className="font-mono-num text-white">
                  {player.stats.apps} ({player.stats.starts})
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-400">Minutos</span>
                <span className="font-mono-num text-slate-300">{player.stats.minutes}'</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-400">Gols / Assist.</span>
                <span className="font-mono-num text-white">
                  {player.stats.goals} / {player.stats.assists}
                </span>
              </div>
              {player.position === 'GOL' ? (
                <div className="flex justify-between">
                  <span className="text-slate-400">Clean Sheets</span>
                  <span className="font-mono-num text-emerald-300">{player.stats.cleanSheets}</span>
                </div>
              ) : (
                <div className="flex justify-between">
                  <span className="text-slate-400">xG Acumulado</span>
                  <span className="font-mono-num text-slate-300">{player.stats.xg.toFixed(2)}</span>
                </div>
              )}
              <div className="flex justify-between">
                <span className="text-slate-400">Cartões (Am/Vm)</span>
                <span className="font-mono-num text-slate-300">
                  {player.stats.yellowCards} / {player.stats.redCards}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-400">Nota Média</span>
                <span className={`font-mono-num ${avgRating ? getRatingColorClass(avgRating) : 'text-slate-500'}`}>
                  {avgRating ? avgRating.toFixed(2) : '-'}
                </span>
              </div>
              {player.form.length > 0 && (
                <div className="flex justify-between items-center pt-1">
                  <span className="text-slate-400">Forma</span>
                  <div className="flex items-center gap-1">
                    {player.form.slice(-5).map((r, i) => (
                      <span key={i} className={`font-mono-num text-[10px] ${getRatingColorClass(r)}`}>
                        {r.toFixed(1)}
                      </span>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Inline Contract Renewal Drawer */}
        {isOwnPlayer && showRenew && onRenewContract && (
          <div className="mx-6 mb-4 p-4 bg-[#0b1220] border border-emerald-500/40 rounded-md space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
              <span className="font-semibold text-emerald-300">Negociação de Renovação</span>
              <span className="text-slate-400">
                Expectativa mínima: <span className="font-mono-num text-slate-200">{formatMoney(expectedMinSal)}/sem</span>
              </span>
            </div>
            {remainingExtendable === 0 ? (
              <div className="text-xs text-amber-300 bg-amber-500/10 border border-amber-500/30 rounded px-3 py-2">
                Este contrato já atingiu o limite máximo de 5 temporadas (até Jun/{maxContractYear}).
              </div>
            ) : (
              <>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 items-center">
                  <div>
                    <label className="block text-[11px] text-slate-400 mb-1">
                      Novo salário semanal: <span className="font-mono-num text-white">{formatMoney(renewSalary)}</span>
                      <span className="text-slate-500 ml-1.5">({formatMoney(renewSalary * 52)}/ano)</span>
                    </label>
                    <input
                      type="range"
                      min={Math.max(500, Math.round((player.salary * 0.8) / 500) * 500)}
                      max={Math.max(2000, Math.round((player.salary * 1.8) / 500) * 500)}
                      step={500}
                      value={renewSalary}
                      onChange={(e) => setRenewSalary(Number(e.target.value))}
                      className="w-full accent-emerald-500"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] text-slate-400 mb-1">
                      Extensão de contrato (até Jun/{targetContractYear} · máx. Jun/{maxContractYear})
                    </label>
                    <div className="grid grid-cols-5 gap-1.5">
                      {[1, 2, 3, 4, 5].map((y) => {
                        const disabled = y > remainingExtendable;
                        return (
                          <button
                            key={y}
                            disabled={disabled}
                            onClick={() => setRenewYears(y)}
                            className={`py-1.5 text-xs rounded border cursor-pointer disabled:opacity-35 disabled:cursor-not-allowed ${
                              Math.min(renewYears, remainingExtendable) === y
                                ? 'bg-emerald-600/25 border-emerald-500 text-emerald-300 font-semibold'
                                : 'bg-[#080d17] border-slate-700 text-slate-400'
                            }`}
                          >
                            +{y}a
                          </button>
                        );
                      })}
                    </div>
                  </div>
                </div>
                <div className="flex items-center justify-end gap-2">
                  <button
                    onClick={() => setShowRenew(false)}
                    className="px-3 py-1.5 text-xs text-slate-400 hover:text-white cursor-pointer"
                  >
                    Cancelar
                  </button>
                  <button
                    onClick={() => {
                      if (renewSalary < expectedMinSal) {
                        setFeedback(`${player.name} recusou: espera ao menos ${formatMoney(expectedMinSal)}/sem.`);
                        return;
                      }
                      const appliedYears = Math.min(renewYears, remainingExtendable);
                      onRenewContract(player.id, renewSalary, appliedYears);
                      setFeedback(`Contrato renovado até Jun/${player.contractUntil + appliedYears} por ${formatMoney(renewSalary)}/sem.`);
                      setShowRenew(false);
                    }}
                    className="px-4 py-1.5 bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-semibold rounded-md cursor-pointer"
                  >
                    Assinar Renovação
                  </button>
                </div>
              </>
            )}
          </div>
        )}

        {/* Actions footer */}
        <div className="px-6 py-4 border-t border-slate-800 bg-[#0b1220] flex flex-wrap items-center justify-between gap-3">
          {feedback && (
            <div className="text-xs text-emerald-400 font-medium w-full mb-1">{feedback}</div>
          )}

          {isOwnPlayer ? (
            <>
              <div className="flex items-center gap-2 flex-wrap">
                {onSetFocus && (
                  <select
                    value={player.individualFocus}
                    onChange={(e) => {
                      onSetFocus(player.id, e.target.value as IndividualFocus);
                      setFeedback('Foco de treinamento individual atualizado.');
                    }}
                    className="px-3 py-1.5 bg-[#0e1625] border border-slate-700 rounded-md text-xs text-slate-200 focus:outline-none focus:border-emerald-500"
                  >
                    {FOCUS_OPTIONS.map((f) => (
                      <option key={f.id} value={f.id}>
                        Treino: {f.label}
                      </option>
                    ))}
                  </select>
                )}

                {onPraise && (
                  <button
                    onClick={() => {
                      onPraise(player.id);
                      setFeedback(`${player.name} ficou motivado com o elogio (+moral).`);
                    }}
                    className="px-3 py-1.5 bg-slate-800 hover:bg-slate-700 text-slate-100 text-xs font-medium rounded-md transition-colors cursor-pointer"
                  >
                    Elogiar
                  </button>
                )}

                {onCriticize && (
                  <button
                    onClick={() => {
                      onCriticize(player.id);
                      setFeedback(`Você cobrou mais entrega de ${player.name}. A reação foi registrada na Caixa de Entrada.`);
                    }}
                    className="px-3 py-1.5 bg-slate-800 hover:bg-amber-600/25 border border-slate-700 hover:border-amber-500/40 text-amber-200 text-xs font-medium rounded-md transition-colors cursor-pointer"
                  >
                    Cobrar Forma
                  </button>
                )}

                {onPromisePlayingTime && (
                  <button
                    onClick={() => {
                      onPromisePlayingTime(player.id);
                      setFeedback(`Promessa de mais minutos feita para ${player.name} (+moral).`);
                    }}
                    className="px-3 py-1.5 bg-slate-800 hover:bg-sky-600/25 border border-slate-700 hover:border-sky-500/40 text-sky-200 text-xs font-medium rounded-md transition-colors cursor-pointer"
                  >
                    Prometer Minutos
                  </button>
                )}

                {onOfferToClubs && (
                  <button
                    onClick={() => {
                      onOfferToClubs(player.id);
                      setFeedback(`${player.name} foi oferecido ao mercado! Confira propostas na Caixa de Entrada.`);
                    }}
                    className="px-3 py-1.5 bg-indigo-600/20 hover:bg-indigo-600/30 border border-indigo-500/40 text-indigo-200 text-xs font-medium rounded-md transition-colors cursor-pointer"
                  >
                    Oferecer aos Clubes
                  </button>
                )}

                {onRenewContract && (
                  <button
                    onClick={() => {
                      setShowRenew(!showRenew);
                      setConfirmRelease(false);
                    }}
                    className="px-3 py-1.5 bg-emerald-600/20 hover:bg-emerald-600/30 border border-emerald-500/40 text-emerald-300 text-xs font-medium rounded-md transition-colors cursor-pointer"
                  >
                    {showRenew ? 'Fechar Renovação' : 'Renovar Contrato'}
                  </button>
                )}
              </div>

              <div className="flex items-center gap-2">
                {onToggleTransferList && (
                  <button
                    onClick={() => {
                      onToggleTransferList(player.id);
                      setFeedback(
                        player.transferListed
                          ? 'Removido da lista de transferências.'
                          : 'Adicionado à lista de transferências.'
                      );
                    }}
                    className="px-3 py-1.5 bg-amber-500/15 hover:bg-amber-500/25 border border-amber-500/30 text-amber-300 text-xs font-medium rounded-md transition-colors cursor-pointer"
                  >
                    {player.transferListed ? 'Remover da Lista' : 'Listar para Venda'}
                  </button>
                )}
                {onRelease && (
                  confirmRelease ? (
                    <div className="flex items-center gap-1.5">
                      <button
                        onClick={() => {
                          onRelease(player.id);
                          onClose();
                        }}
                        className="px-3 py-1.5 bg-rose-600 hover:bg-rose-500 text-white text-xs font-semibold rounded-md cursor-pointer"
                      >
                        Confirmar ({formatMoney(severanceEst)})
                      </button>
                      <button
                        onClick={() => setConfirmRelease(false)}
                        className="px-2.5 py-1.5 bg-slate-800 text-slate-300 text-xs rounded-md cursor-pointer"
                      >
                        Não
                      </button>
                    </div>
                  ) : (
                    <button
                      onClick={() => {
                        setConfirmRelease(true);
                        setShowRenew(false);
                      }}
                      className="px-3 py-1.5 bg-rose-500/12 hover:bg-rose-500/22 border border-rose-500/30 text-rose-300 text-xs font-medium rounded-md transition-colors cursor-pointer"
                    >
                      Rescindir
                    </button>
                  )
                )}
              </div>
            </>
          ) : (
            <div className="flex items-center justify-between w-full gap-3">
              {onToggleShortlist && (
                <button
                  onClick={() => {
                    onToggleShortlist(player.id);
                    setFeedback(isShortlisted ? 'Removido da lista de observação.' : 'Adicionado à lista de observação.');
                  }}
                  className="px-3.5 py-2 bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-medium rounded-md transition-colors cursor-pointer"
                >
                  {isShortlisted ? 'Remover da Observação' : 'Observar Jogador'}
                </button>
              )}
              {onOpenOffer && (
                <button
                  onClick={() => onOpenOffer(player)}
                  className="px-5 py-2 bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-semibold rounded-md transition-colors cursor-pointer"
                >
                  Fazer Proposta
                </button>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
