import React, { useMemo, useState } from 'react';
import { Player, PositionGroup, SaveState } from '../types/fm';
import {
  formatMoney,
  getOverallColorClass,
  getPositionColorClass,
  getPositionGroup,
  getRatingColorClass,
} from '../engine/attributes';
import { ArrowUpDown, Search } from 'lucide-react';

interface SquadViewProps {
  state: SaveState;
  onSelectPlayer: (player: Player) => void;
}

type ViewMode = 'geral' | 'estatisticas' | 'contratos' | 'dinamica' | 'comparar';
type StatusFilter = 'ALL' | 'titular' | 'banco' | 'reserva' | 'lesionado' | 'convocado' | 'venda' | 'expirando';
type SortKey =
  | 'position'
  | 'name'
  | 'age'
  | 'overall'
  | 'potential'
  | 'condition'
  | 'sharpness'
  | 'morale'
  | 'marketValue'
  | 'salary'
  | 'contractUntil'
  | 'apps'
  | 'goals'
  | 'assists'
  | 'cards'
  | 'rating';

const GROUP_FILTERS: { id: 'ALL' | PositionGroup; label: string }[] = [
  { id: 'ALL', label: 'Todos' },
  { id: 'GK', label: 'Goleiros' },
  { id: 'DEF', label: 'Defesa' },
  { id: 'MID', label: 'Meio' },
  { id: 'ATT', label: 'Ataque' },
];

const POS_ORDER: Record<string, number> = {
  GOL: 1,
  ZAG: 2,
  LE: 3,
  LD: 4,
  VOL: 5,
  MC: 6,
  ME: 7,
  MD: 8,
  MEI: 9,
  PE: 10,
  PD: 11,
  ATA: 12,
};

export const SquadView: React.FC<SquadViewProps> = ({ state, onSelectPlayer }) => {
  const clubId = state.manager.clubId;
  const tactics = state.tactics[clubId];
  const [viewMode, setViewMode] = useState<ViewMode>('geral');
  const [groupFilter, setGroupFilter] = useState<'ALL' | PositionGroup>('ALL');
  const [statusFilter, setStatusFilter] = useState<StatusFilter>('ALL');
  const [query, setQuery] = useState('');
  const [sortKey, setSortKey] = useState<SortKey>('overall');
  const [sortAsc, setSortAsc] = useState(false);

  const allClubPlayers = useMemo(
    () => Object.values(state.players).filter((p) => p.clubId === clubId).sort((a, b) => b.overall - a.overall),
    [state.players, clubId]
  );
  const [cmpIdA, setCmpIdA] = useState<string>('');
  const [cmpIdB, setCmpIdB] = useState<string>('');

  const playerA = allClubPlayers.find((p) => p.id === cmpIdA) || allClubPlayers[0];
  const playerB = allClubPlayers.find((p) => p.id === cmpIdB) || allClubPlayers[1] || allClubPlayers[0];

  const squad = useMemo(() => {
    const base = Object.values(state.players).filter((p) => p.clubId === clubId);
    const filtered = base.filter((p) => {
      if (groupFilter !== 'ALL' && getPositionGroup(p.position) !== groupFilter) return false;
      const isStarter = tactics?.startingXI.includes(p.id);
      const isBench = tactics?.bench.includes(p.id);
      if (statusFilter === 'titular' && !isStarter) return false;
      if (statusFilter === 'banco' && !isBench) return false;
      if (statusFilter === 'reserva' && (isStarter || isBench)) return false;
      if (statusFilter === 'lesionado' && p.injuryDays <= 0 && p.suspendedMatches <= 0) return false;
      if (statusFilter === 'convocado' && !p.calledUpFor) return false;
      if (statusFilter === 'venda' && !p.transferListed) return false;
      if (statusFilter === 'expirando' && p.contractUntil > state.seasonYear) return false;
      if (query.trim()) {
        const q = query.toLowerCase();
        return (
          p.name.toLowerCase().includes(q) ||
          p.position.toLowerCase().includes(q) ||
          p.nationality.toLowerCase().includes(q)
        );
      }
      return true;
    });

    return filtered.sort((a, b) => {
      const avgA = a.stats.ratingCount ? a.stats.ratingSum / a.stats.ratingCount : 0;
      const avgB = b.stats.ratingCount ? b.stats.ratingSum / b.stats.ratingCount : 0;
      let cmp = 0;
      switch (sortKey) {
        case 'position':
          cmp = (POS_ORDER[a.position] || 99) - (POS_ORDER[b.position] || 99);
          break;
        case 'name':
          cmp = a.name.localeCompare(b.name);
          break;
        case 'age':
          cmp = a.age - b.age;
          break;
        case 'overall':
          cmp = a.overall - b.overall;
          break;
        case 'potential':
          cmp = a.potential - b.potential;
          break;
        case 'condition':
          cmp = a.condition - b.condition;
          break;
        case 'sharpness':
          cmp = a.sharpness - b.sharpness;
          break;
        case 'morale':
          cmp = a.morale - b.morale;
          break;
        case 'marketValue':
          cmp = a.marketValue - b.marketValue;
          break;
        case 'salary':
          cmp = a.salary - b.salary;
          break;
        case 'contractUntil':
          cmp = a.contractUntil - b.contractUntil;
          break;
        case 'apps':
          cmp = a.stats.apps - b.stats.apps;
          break;
        case 'goals':
          cmp = a.stats.goals - b.stats.goals;
          break;
        case 'assists':
          cmp = a.stats.assists - b.stats.assists;
          break;
        case 'cards':
          cmp = a.stats.yellowCards + a.stats.redCards * 3 - (b.stats.yellowCards + b.stats.redCards * 3);
          break;
        case 'rating':
          cmp = avgA - avgB;
          break;
      }
      return sortAsc ? cmp : -cmp;
    });
  }, [state.players, state.seasonYear, clubId, tactics, groupFilter, statusFilter, query, sortKey, sortAsc]);

  const handleSort = (key: SortKey) => {
    if (sortKey === key) setSortAsc(!sortAsc);
    else {
      setSortKey(key);
      setSortAsc(key === 'position' || key === 'name' || key === 'age' || key === 'contractUntil');
    }
  };

  const totalValue = squad.reduce((s, p) => s + p.marketValue, 0);
  const totalWages = squad.reduce((s, p) => s + p.salary, 0);
  const avgAge = squad.length ? (squad.reduce((s, p) => s + p.age, 0) / squad.length).toFixed(1) : '0';

  const thBtn = (label: string, key: SortKey, right = false) => (
    <button
      onClick={() => handleSort(key)}
      className={`inline-flex items-center gap-1 hover:text-white transition-colors cursor-pointer ${right ? 'justify-end w-full' : ''}`}
    >
      <span>{label}</span>
      <ArrowUpDown className={`w-3 h-3 ${sortKey === key ? 'text-emerald-400' : 'text-slate-600'}`} />
    </button>
  );

  return (
    <div className="space-y-4">
      {/* View mode + summary bar */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-1 p-1 bg-[#0e1625] border border-slate-800 rounded-md">
          {([
            ['geral', 'Visão Geral'],
            ['estatisticas', 'Estatísticas & Forma'],
            ['contratos', 'Contratos & Finanças'],
            ['dinamica', 'Dinâmica'],
            ['comparar', 'Comparar'],
          ] as [ViewMode, string][]).map(([id, label]) => (
            <button
              key={id}
              onClick={() => setViewMode(id)}
              className={`px-3 py-1.5 text-xs font-medium rounded transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                viewMode === id ? 'bg-emerald-600 text-white' : 'text-slate-400 hover:text-white'
              }`}
            >
              {label}
            </button>
          ))}
        </div>

        <div className="text-xs text-slate-400">
          {squad.length} jogadores · Média {avgAge} anos · Valor{' '}
          <span className="font-mono-num text-emerald-400">{formatMoney(totalValue)}</span> · Folha{' '}
          <span className="font-mono-num text-slate-200">{formatMoney(totalWages)}/sem</span>
        </div>
      </div>

      {/* Dressing Room Dynamics Sub-View */}
      {viewMode === 'dinamica' && (() => {
        const avgMorale = allClubPlayers.length
          ? Math.round(allClubPlayers.reduce((s, p) => s + p.morale, 0) / allClubPlayers.length)
          : 70;
        const avgCond = allClubPlayers.length
          ? Math.round(allClubPlayers.reduce((s, p) => s + p.condition, 0) / allClubPlayers.length)
          : 85;
        const cohesion = Math.min(98, Math.max(42, Math.round(avgMorale * 0.65 + (state.clubs[clubId]?.boardConfidence || 65) * 0.35)));
        const highRiskCount = allClubPlayers.filter((p) => p.condition < 74 && p.injuryDays === 0).length;
        const injuredCount = allClubPlayers.filter((p) => p.injuryDays > 0).length;
        const rankedLeaders = [...allClubPlayers]
          .sort(
            (a, b) =>
              b.attributes.leadership * 2 + b.overall * 0.5 + b.age * 0.4 -
              (a.attributes.leadership * 2 + a.overall * 0.5 + a.age * 0.4)
          );
        const leaders = rankedLeaders.slice(0, 3);
        const influential = rankedLeaders.slice(3, 8);
        const currentCaptain = allClubPlayers.find((p) => p.id === tactics?.captainId);

        return (
          <div className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
              <div className="bg-[#0e1625] border border-slate-800 rounded-lg p-5">
                <div className="text-xs text-slate-400">Atmosfera do Vestiário</div>
                <div className={`font-mono-num text-2xl font-bold mt-1 ${avgMorale >= 75 ? 'text-emerald-400' : avgMorale >= 58 ? 'text-amber-300' : 'text-rose-400'}`}>
                  {avgMorale}%
                </div>
                <div className="text-[11px] text-slate-500 mt-1">
                  {avgMorale >= 80 ? 'Ambiente excelente' : avgMorale >= 65 ? 'Grupo satisfeito' : 'Clima de atenção'}
                </div>
              </div>
              <div className="bg-[#0e1625] border border-slate-800 rounded-lg p-5">
                <div className="text-xs text-slate-400">Coesão Tática</div>
                <div className="font-mono-num text-2xl font-bold text-sky-400 mt-1">{cohesion}%</div>
                <div className="text-[11px] text-slate-500 mt-1">Entrosamento dentro de campo</div>
              </div>
              <div className="bg-[#0e1625] border border-slate-800 rounded-lg p-5">
                <div className="text-xs text-slate-400">Risco de Lesão (DM)</div>
                <div className={`font-mono-num text-2xl font-bold mt-1 ${highRiskCount >= 4 ? 'text-rose-400' : highRiskCount >= 2 ? 'text-amber-300' : 'text-emerald-400'}`}>
                  {highRiskCount} em alerta
                </div>
                <div className="text-[11px] text-slate-500 mt-1">{injuredCount} lesionado(s) · Cond. média {avgCond}%</div>
              </div>
              <div className="bg-[#0e1625] border border-slate-800 rounded-lg p-5">
                <div className="text-xs text-slate-400">Capitão Atual</div>
                <div className="font-display text-xl font-bold text-white mt-1 truncate">
                  {currentCaptain ? currentCaptain.name : leaders[0]?.name || 'Não definido'}
                </div>
                <div className="text-[11px] text-slate-500 mt-1">
                  Recomendado: <span className="text-emerald-400">{leaders[0]?.name}</span> (Lid. {leaders[0]?.attributes.leadership})
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
              <div className="bg-[#0e1625] border border-slate-800 rounded-lg p-5 space-y-3">
                <h3 className="font-display text-lg font-bold text-white">Líderes da Equipe</h3>
                <div className="space-y-2">
                  {leaders.map((p) => (
                    <button
                      key={p.id}
                      onClick={() => onSelectPlayer(p)}
                      className="w-full flex items-center justify-between gap-3 p-3 rounded-md bg-[#0b1220] hover:bg-[#152238] border border-slate-800 cursor-pointer text-left"
                    >
                      <div>
                        <div className="text-xs font-semibold text-white">{p.name}</div>
                        <div className="text-[11px] text-slate-400">{p.position} · {p.age} anos · Moral {p.morale}%</div>
                      </div>
                      <div className="text-right">
                        <div className="font-mono-num text-xs font-bold text-amber-300">Lid. {p.attributes.leadership}</div>
                        <div className={`font-mono-num text-[11px] ${getOverallColorClass(p.overall)}`}>OVR {p.overall}</div>
                      </div>
                    </button>
                  ))}
                </div>
              </div>

              <div className="bg-[#0e1625] border border-slate-800 rounded-lg p-5 space-y-3">
                <h3 className="font-display text-lg font-bold text-white">Jogadores Influentes</h3>
                <div className="space-y-2">
                  {influential.map((p) => (
                    <button
                      key={p.id}
                      onClick={() => onSelectPlayer(p)}
                      className="w-full flex items-center justify-between gap-3 p-2.5 rounded-md bg-[#0b1220] hover:bg-[#152238] border border-slate-800 cursor-pointer text-left"
                    >
                      <div className="flex items-center gap-2.5">
                        <span className={`font-mono-num text-[11px] font-bold ${getPositionColorClass(p.position)}`}>{p.position}</span>
                        <span className="text-xs font-medium text-slate-200">{p.name}</span>
                      </div>
                      <div className="flex items-center gap-3 font-mono-num text-[11px]">
                        <span className="text-slate-400">Lid. {p.attributes.leadership}</span>
                        <span className={p.morale >= 75 ? 'text-emerald-400' : 'text-amber-300'}>{p.morale}%</span>
                      </div>
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>
        );
      })()}

      {/* Player Comparison Dual-Radar Sub-View */}
      {viewMode === 'comparar' && playerA && playerB && (() => {
        const getRadar = (p: Player) => {
          const a = p.attributes;
          return [
            { label: 'RIT', val: (a.pace + a.acceleration) / 2 },
            { label: 'FIN', val: p.position === 'GOL' ? a.reflexes : (a.finishing + a.shooting) / 2 },
            { label: 'PAS', val: (a.passing + a.vision) / 2 },
            { label: 'DRI', val: p.position === 'GOL' ? a.handling : (a.dribbling + a.firstTouch) / 2 },
            { label: 'DEF', val: p.position === 'GOL' ? a.oneOnOnes : (a.tackling + a.marking) / 2 },
            { label: 'FIS', val: (a.stamina + a.strength) / 2 },
          ];
        };
        const rA = getRadar(playerA);
        const rB = getRadar(playerB);
        const poly = (vals: { val: number }[]) =>
          vals
            .map((item, i) => {
              const ang = (Math.PI * 2 * i) / 6 - Math.PI / 2;
              const r = (item.val / 20) * 86;
              return `${120 + Math.cos(ang) * r},${120 + Math.sin(ang) * r}`;
            })
            .join(' ');

        const compareGK = playerA.position === 'GOL' || playerB.position === 'GOL';
        const attrRows: [string, number, number][] = compareGK
          ? [
              ['Overall', playerA.overall, playerB.overall],
              ['Potencial', playerA.potential, playerB.potential],
              ['Reflexos', playerA.attributes.reflexes, playerB.attributes.reflexes],
              ['Manuseio', playerA.attributes.handling, playerB.attributes.handling],
              ['Reposição', playerA.attributes.kicking, playerB.attributes.kicking],
              ['Um contra Um', playerA.attributes.oneOnOnes, playerB.attributes.oneOnOnes],
              ['Posicionamento', playerA.attributes.positioning, playerB.attributes.positioning],
              ['Decisões', playerA.attributes.decisions, playerB.attributes.decisions],
              ['Agilidade', playerA.attributes.agility, playerB.attributes.agility],
              ['Liderança', playerA.attributes.leadership, playerB.attributes.leadership],
            ]
          : [
              ['Overall', playerA.overall, playerB.overall],
              ['Potencial', playerA.potential, playerB.potential],
              ['Finalização', playerA.attributes.finishing, playerB.attributes.finishing],
              ['Passe', playerA.attributes.passing, playerB.attributes.passing],
              ['Drible', playerA.attributes.dribbling, playerB.attributes.dribbling],
              ['Desarme', playerA.attributes.tackling, playerB.attributes.tackling],
              ['Visão de Jogo', playerA.attributes.vision, playerB.attributes.vision],
              ['Velocidade', playerA.attributes.pace, playerB.attributes.pace],
              ['Resistência', playerA.attributes.stamina, playerB.attributes.stamina],
              ['Liderança', playerA.attributes.leadership, playerB.attributes.leadership],
            ];

        return (
          <div className="bg-[#0e1625] border border-slate-800 rounded-lg p-6 space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-[11px] font-semibold text-emerald-400 mb-1.5">Atleta A (Verde)</label>
                <select
                  value={playerA.id}
                  onChange={(e) => setCmpIdA(e.target.value)}
                  className="w-full px-3 py-2 bg-[#080d17] border border-emerald-500/50 rounded-md text-xs text-white"
                >
                  {allClubPlayers.map((p) => (
                    <option key={p.id} value={p.id}>
                      {p.position} · {p.name} (OVR {p.overall})
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-[11px] font-semibold text-sky-400 mb-1.5">Atleta B (Azul)</label>
                <select
                  value={playerB.id}
                  onChange={(e) => setCmpIdB(e.target.value)}
                  className="w-full px-3 py-2 bg-[#080d17] border border-sky-500/50 rounded-md text-xs text-white"
                >
                  {allClubPlayers.map((p) => (
                    <option key={p.id} value={p.id}>
                      {p.position} · {p.name} (OVR {p.overall})
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
              <div className="lg:col-span-5 flex flex-col items-center">
                <svg viewBox="0 0 240 240" className="w-60 h-60">
                  {[0.33, 0.66, 1].map((scale) => (
                    <polygon
                      key={scale}
                      points={Array.from({ length: 6 }, (_, i) => {
                        const ang = (Math.PI * 2 * i) / 6 - Math.PI / 2;
                        const r = 86 * scale;
                        return `${120 + Math.cos(ang) * r},${120 + Math.sin(ang) * r}`;
                      }).join(' ')}
                      fill="none"
                      stroke="rgba(148,163,184,0.22)"
                      strokeWidth="1"
                    />
                  ))}
                  {rA.map((item, i) => {
                    const ang = (Math.PI * 2 * i) / 6 - Math.PI / 2;
                    return (
                      <text
                        key={item.label}
                        x={120 + Math.cos(ang) * 105}
                        y={120 + Math.sin(ang) * 105}
                        textAnchor="middle"
                        dominantBaseline="middle"
                        fill="#cbd5e1"
                        fontSize="11"
                        fontWeight="600"
                      >
                        {item.label}
                      </text>
                    );
                  })}
                  <polygon
                    points={poly(rB)}
                    fill="rgba(56,189,248,0.22)"
                    stroke="#38bdf8"
                    strokeWidth="2"
                  />
                  <polygon
                    points={poly(rA)}
                    fill="rgba(52,211,153,0.24)"
                    stroke="#34d399"
                    strokeWidth="2"
                  />
                </svg>
                <div className="flex items-center gap-5 text-[11px] text-slate-300 mt-1">
                  <span className="flex items-center gap-1.5">
                    <span className="w-2.5 h-2.5 rounded-sm bg-emerald-400 inline-block" />
                    {playerA.name}
                  </span>
                  <span className="flex items-center gap-1.5">
                    <span className="w-2.5 h-2.5 rounded-sm bg-sky-400 inline-block" />
                    {playerB.name}
                  </span>
                </div>
              </div>

              <div className="lg:col-span-7 space-y-2">
                <div className="grid grid-cols-12 text-[11px] text-slate-400 pb-1.5 border-b border-slate-800 font-semibold">
                  <span className="col-span-3 text-right text-emerald-400">{playerA.name.split(' ').slice(-1)[0]}</span>
                  <span className="col-span-6 text-center">Atributo</span>
                  <span className="col-span-3 text-left text-sky-400">{playerB.name.split(' ').slice(-1)[0]}</span>
                </div>
                {attrRows.map(([label, va, vb]) => {
                  const diff = va - vb;
                  return (
                    <div key={label} className="grid grid-cols-12 items-center text-xs py-1 border-b border-slate-800/50">
                      <span className={`col-span-3 text-right font-mono-num font-semibold ${diff > 0 ? 'text-emerald-400' : 'text-slate-300'}`}>
                        {va} {diff > 0 && <span className="text-[10px]">(+{diff})</span>}
                      </span>
                      <span className="col-span-6 text-center text-slate-400">{label}</span>
                      <span className={`col-span-3 text-left font-mono-num font-semibold ${diff < 0 ? 'text-sky-400' : 'text-slate-300'}`}>
                        {vb} {diff < 0 && <span className="text-[10px]">(+{-diff})</span>}
                      </span>
                    </div>
                  );
                })}
                <div className="grid grid-cols-2 gap-4 pt-3 text-xs text-slate-300">
                  <div className="bg-[#0b1220] border border-slate-800 rounded p-2.5">
                    <div className="text-[10px] text-slate-400">Valor / Salário ({playerA.name.split(' ').slice(-1)[0]})</div>
                    <div className="font-mono-num text-emerald-400 font-semibold mt-0.5">{formatMoney(playerA.marketValue)}</div>
                    <div className="font-mono-num text-[11px] text-slate-400">{formatMoney(playerA.salary)}/sem · {playerA.age}a</div>
                  </div>
                  <div className="bg-[#0b1220] border border-slate-800 rounded p-2.5">
                    <div className="text-[10px] text-slate-400">Valor / Salário ({playerB.name.split(' ').slice(-1)[0]})</div>
                    <div className="font-mono-num text-sky-400 font-semibold mt-0.5">{formatMoney(playerB.marketValue)}</div>
                    <div className="font-mono-num text-[11px] text-slate-400">{formatMoney(playerB.salary)}/sem · {playerB.age}a</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        );
      })()}

      {/* Filters Toolbar */}
      {viewMode !== 'dinamica' && viewMode !== 'comparar' && (
      <>
      <div className="bg-[#0e1625] border border-slate-800 rounded-lg p-3 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2 flex-wrap">
          <div className="flex items-center gap-1 p-0.5 bg-[#080d17] border border-slate-800 rounded-md">
            {GROUP_FILTERS.map((gf) => (
              <button
                key={gf.id}
                onClick={() => setGroupFilter(gf.id)}
                className={`px-2.5 py-1 text-xs font-medium rounded transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  groupFilter === gf.id
                    ? 'bg-slate-700 text-white'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                {gf.label}
              </button>
            ))}
          </div>

          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value as StatusFilter)}
            className="px-3 py-1.5 bg-[#080d17] border border-slate-700 rounded text-xs text-slate-200 focus:outline-none focus:border-emerald-500"
          >
            <option value="ALL">Todos os Status</option>
            <option value="titular">Titulares (XI)</option>
            <option value="banco">Banco de Reservas</option>
            <option value="reserva">Não Relacionados</option>
            <option value="lesionado">Lesionados / Suspensos</option>
            <option value="convocado">Convocados (Seleção)</option>
            <option value="venda">Listados para Venda</option>
            <option value="expirando">Fim de Contrato</option>
          </select>
        </div>

        <div className="relative">
          <Search className="w-3.5 h-3.5 text-slate-500 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Buscar jogador..."
            className="pl-8 pr-3 py-1.5 bg-[#080d17] border border-slate-700 rounded-md text-xs text-slate-100 placeholder-slate-500 focus:outline-none focus:border-emerald-500 w-52"
          />
        </div>
      </div>

      {/* High-density FM data table */}
      <div className="bg-[#0e1625] border border-slate-800 rounded-lg overflow-x-auto">
        {squad.length === 0 ? (
          <div className="p-10 text-center text-sm text-slate-400">
            Nenhum jogador encontrado com os filtros aplicados.
          </div>
        ) : (
          <table className="w-full text-xs whitespace-nowrap">
            <thead>
              <tr className="text-[11px] text-slate-400 border-b border-slate-800 bg-[#0b1220]">
                <th className="py-3 pl-4 pr-2 text-left font-medium">#</th>
                <th className="py-3 px-2 text-left font-medium">{thBtn('Pos', 'position')}</th>
                <th className="py-3 px-2 text-left font-medium">{thBtn('Jogador', 'name')}</th>
                <th className="py-3 px-2 text-left font-medium">Status</th>
                <th className="py-3 px-2 text-right font-medium">{thBtn('Idade', 'age', true)}</th>
                <th className="py-3 px-2 text-right font-medium">{thBtn('OVR', 'overall', true)}</th>
                <th className="py-3 px-2 text-right font-medium">{thBtn('POT', 'potential', true)}</th>

                {viewMode === 'geral' && (
                  <>
                    <th className="py-3 px-2 text-right font-medium">{thBtn('Condição', 'condition', true)}</th>
                    <th className="py-3 px-2 text-right font-medium">{thBtn('Ritmo', 'sharpness', true)}</th>
                    <th className="py-3 px-2 text-right font-medium">{thBtn('Moral', 'morale', true)}</th>
                    <th className="py-3 px-2 text-right font-medium">{thBtn('Nota', 'rating', true)}</th>
                    <th className="py-3 pl-2 pr-4 text-right font-medium">{thBtn('Valor', 'marketValue', true)}</th>
                  </>
                )}

                {viewMode === 'estatisticas' && (
                  <>
                    <th className="py-3 px-2 text-right font-medium">{thBtn('Jogos', 'apps', true)}</th>
                    <th className="py-3 px-2 text-right font-medium">{thBtn('Gols', 'goals', true)}</th>
                    <th className="py-3 px-2 text-right font-medium">{thBtn('Assist.', 'assists', true)}</th>
                    <th className="py-3 px-2 text-right font-medium">xG</th>
                    <th className="py-3 px-2 text-right font-medium">{thBtn('Cart.', 'cards', true)}</th>
                    <th className="py-3 px-2 text-right font-medium">{thBtn('Nota', 'rating', true)}</th>
                    <th className="py-3 pl-2 pr-4 text-right font-medium">Forma</th>
                  </>
                )}

                {viewMode === 'contratos' && (
                  <>
                    <th className="py-3 px-2 text-right font-medium">{thBtn('Valor', 'marketValue', true)}</th>
                    <th className="py-3 px-2 text-right font-medium">{thBtn('Salário/s', 'salary', true)}</th>
                    <th className="py-3 px-2 text-right font-medium">Salário/ano</th>
                    <th className="py-3 px-2 text-right font-medium">{thBtn('Contrato até', 'contractUntil', true)}</th>
                    <th className="py-3 pl-2 pr-4 text-right font-medium">Mercado</th>
                  </>
                )}
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/60">
              {squad.map((p) => {
                const isStarter = tactics?.startingXI.includes(p.id);
                const isBench = tactics?.bench.includes(p.id);
                const avgRating = p.stats.ratingCount ? p.stats.ratingSum / p.stats.ratingCount : 0;
                const expiring = p.contractUntil <= state.seasonYear;

                let statusText = 'Reserva';
                let statusClass = 'text-slate-500';
                if (p.injuryDays > 0) {
                  statusText = `Lesionado (${p.injuryDays}d)`;
                  statusClass = 'text-rose-400';
                } else if (p.suspendedMatches > 0) {
                  statusText = `Suspenso (${p.suspendedMatches}j)`;
                  statusClass = 'text-rose-400';
                } else if (isStarter) {
                  statusText = tactics?.captainId === p.id ? 'Titular (C)' : 'Titular';
                  statusClass = 'text-emerald-400';
                } else if (isBench) {
                  statusText = 'Banco';
                  statusClass = 'text-sky-400';
                }

                return (
                  <tr
                    key={p.id}
                    onClick={() => onSelectPlayer(p)}
                    className="hover:bg-[#152238] transition-colors cursor-pointer"
                  >
                    <td className="py-2.5 pl-4 pr-2 font-mono-num text-slate-500">{p.number}</td>
                    <td className={`py-2.5 px-2 font-mono-num font-semibold ${getPositionColorClass(p.position)}`}>
                      {p.position}
                    </td>
                    <td className="py-2.5 px-2">
                      <div className="font-medium text-slate-100">
                        {p.name}
                        {p.calledUpFor && (
                          <span className="ml-2 text-[10px] font-semibold text-sky-300">
                            CONV ({p.calledUpFor})
                          </span>
                        )}
                      </div>
                      <div className="text-[11px] text-slate-500">
                        {p.nationality} · Até {p.contractUntil}
                        {p.transferListed && <span className="text-amber-400"> · À venda</span>}
                      </div>
                    </td>
                    <td className={`py-2.5 px-2 text-[11px] font-medium ${statusClass}`}>{statusText}</td>
                    <td className="py-2.5 px-2 text-right font-mono-num text-slate-300">{p.age}</td>
                    <td className={`py-2.5 px-2 text-right font-mono-num font-bold ${getOverallColorClass(p.overall)}`}>
                      {p.overall}
                    </td>
                    <td className="py-2.5 px-2 text-right font-mono-num text-amber-300/90">{p.potential}</td>

                    {viewMode === 'geral' && (
                      <>
                        <td className="py-2.5 px-2 text-right">
                          <div className="inline-flex items-center gap-2 justify-end">
                            <div className="w-12 h-1.5 bg-slate-800 rounded-full overflow-hidden">
                              <div
                                className={`h-full rounded-full ${
                                  p.condition >= 85
                                    ? 'bg-emerald-500'
                                    : p.condition >= 70
                                    ? 'bg-amber-500'
                                    : 'bg-rose-500'
                                }`}
                                style={{ width: `${p.condition}%` }}
                              />
                            </div>
                            <span className="font-mono-num text-slate-300 w-7">{p.condition}%</span>
                          </div>
                        </td>
                        <td className="py-2.5 px-2 text-right font-mono-num text-slate-300">{p.sharpness}%</td>
                        <td className="py-2.5 px-2 text-right font-mono-num text-slate-300">{p.morale}%</td>
                        <td className={`py-2.5 px-2 text-right font-mono-num ${avgRating ? getRatingColorClass(avgRating) : 'text-slate-500'}`}>
                          {avgRating ? avgRating.toFixed(1) : '-'}
                        </td>
                        <td className="py-2.5 pl-2 pr-4 text-right font-mono-num text-slate-200">
                          {formatMoney(p.marketValue)}
                        </td>
                      </>
                    )}

                    {viewMode === 'estatisticas' && (
                      <>
                        <td className="py-2.5 px-2 text-right font-mono-num text-slate-300">
                          {p.stats.apps} ({p.stats.starts})
                        </td>
                        <td className="py-2.5 px-2 text-right font-mono-num text-emerald-300 font-semibold">
                          {p.stats.goals}
                        </td>
                        <td className="py-2.5 px-2 text-right font-mono-num text-sky-300">
                          {p.stats.assists}
                        </td>
                        <td className="py-2.5 px-2 text-right font-mono-num text-slate-400">
                          {p.stats.xg.toFixed(1)}
                        </td>
                        <td
                          className="py-2.5 px-2 text-right font-mono-num"
                          title={
                            p.stats.yellowCards > 0 && p.stats.yellowCards % 3 === 2
                              ? 'Pendurado (próximo amarelo suspende)'
                              : 'Cartões amarelos / vermelhos'
                          }
                        >
                          <span
                            className={
                              p.stats.yellowCards > 0 && p.stats.yellowCards % 3 === 2
                                ? 'text-amber-300 font-bold'
                                : 'text-slate-400'
                            }
                          >
                            {p.stats.yellowCards}
                          </span>
                          <span className="text-slate-600"> / </span>
                          <span className={p.stats.redCards > 0 ? 'text-rose-400 font-bold' : 'text-slate-500'}>
                            {p.stats.redCards}
                          </span>
                        </td>
                        <td className={`py-2.5 px-2 text-right font-mono-num ${avgRating ? getRatingColorClass(avgRating) : 'text-slate-500'}`}>
                          {avgRating ? avgRating.toFixed(2) : '-'}
                        </td>
                        <td className="py-2.5 pl-2 pr-4 text-right">
                          <div className="inline-flex items-center gap-1 justify-end">
                            {p.form.length === 0 ? (
                              <span className="text-slate-500">-</span>
                            ) : (
                              p.form.slice(-5).map((r, i) => (
                                <span key={i} className={`font-mono-num text-[10px] ${getRatingColorClass(r)}`}>
                                  {r.toFixed(1)}
                                </span>
                              ))
                            )}
                          </div>
                        </td>
                      </>
                    )}

                    {viewMode === 'contratos' && (
                      <>
                        <td className="py-2.5 px-2 text-right font-mono-num text-emerald-400">
                          {formatMoney(p.marketValue)}
                        </td>
                        <td className="py-2.5 px-2 text-right font-mono-num text-slate-200">
                          {formatMoney(p.salary)}
                        </td>
                        <td className="py-2.5 px-2 text-right font-mono-num text-slate-400">
                          {formatMoney(p.salary * 52)}
                        </td>
                        <td className={`py-2.5 px-2 text-right font-mono-num ${expiring ? 'text-rose-400 font-semibold' : 'text-slate-300'}`}>
                          Jun/{p.contractUntil}{expiring ? ' (Expira)' : ''}
                        </td>
                        <td className="py-2.5 pl-2 pr-4 text-right text-[11px]">
                          {p.transferListed ? (
                            <span className="text-amber-400 font-medium">À venda</span>
                          ) : (
                            <span className="text-slate-500">Vinculado</span>
                          )}
                        </td>
                      </>
                    )}
                  </tr>
                );
              })}
            </tbody>
          </table>
        )}
      </div>
      </>
      )}
    </div>
  );
};
