import React, { useMemo, useState } from 'react';
import { Player, PositionGroup, SaveState, ScoutAssignment } from '../types/fm';
import {
  formatMoney,
  getOverallColorClass,
  getPositionColorClass,
  getPositionGroup,
  getStarRating,
} from '../engine/attributes';
import { ClubCrest } from './ClubCrest';
import { Search, Star, X } from 'lucide-react';

interface ScoutingViewProps {
  state: SaveState;
  onToggleScout: (scoutId: string) => void;
  onChangeScoutRegion?: (scoutId: string, region: ScoutAssignment['region']) => void;
  onToggleShortlist: (playerId: string) => void;
  onOpenOffer: (player: Player) => void;
  onSelectPlayer: (player: Player) => void;
}

type ScoutTab = 'missoes' | 'wonderkids' | 'observacao';

export const ScoutingView: React.FC<ScoutingViewProps> = ({
  state,
  onToggleScout,
  onChangeScoutRegion,
  onToggleShortlist,
  onOpenOffer,
  onSelectPlayer,
}) => {
  const userClubId = state.manager.clubId;
  const userBudget = state.clubs[userClubId]?.transferBudget ?? 0;
  const [tab, setTab] = useState<ScoutTab>('missoes');
  const [posFilter, setPosFilter] = useState<'ALL' | PositionGroup>('ALL');
  const [maxAge, setMaxAge] = useState<number>(22);
  const [withinBudgetOnly, setWithinBudgetOnly] = useState(false);
  const [query, setQuery] = useState('');

  const matchFilters = (p: Player) => {
    if (posFilter !== 'ALL' && getPositionGroup(p.position) !== posFilter) return false;
    if (withinBudgetOnly && p.clubId !== 'free_agent' && p.marketValue > userBudget) return false;
    const q = query.trim().toLowerCase();
    if (q) {
      const club = state.clubs[p.clubId];
      const hay = `${p.name} ${p.nationality} ${club?.name ?? ''} ${club?.shortName ?? ''}`.toLowerCase();
      if (!hay.includes(q)) return false;
    }
    return true;
  };

  const discoveredPlayers = useMemo(() => {
    const ids = Array.from(new Set(state.scouts.flatMap((s) => s.discoveredPlayerIds)));
    return ids
      .map((id) => state.players[id])
      .filter((p): p is Player => Boolean(p && p.clubId !== userClubId))
      .filter(matchFilters);
  }, [state.scouts, state.players, state.clubs, userClubId, posFilter, withinBudgetOnly, userBudget, query]);

  const wonderkids = useMemo(() => {
    return Object.values(state.players)
      .filter((p) => p.clubId !== userClubId && p.age <= maxAge && p.potential >= 82)
      .filter(matchFilters)
      .sort((a, b) => b.potential - a.potential || b.overall - a.overall)
      .slice(0, 40);
  }, [state.players, state.clubs, userClubId, posFilter, maxAge, withinBudgetOnly, userBudget, query]);

  const shortlisted = useMemo(() => {
    return state.shortlist
      .map((id) => state.players[id])
      .filter((p): p is Player => Boolean(p && p.clubId !== userClubId))
      .filter(matchFilters);
  }, [state.shortlist, state.players, state.clubs, userClubId, posFilter, withinBudgetOnly, userBudget, query]);

  const renderPlayerTable = (list: Player[], emptyMsg: string) => (
    <div className="bg-[#0e1625] border border-slate-800 rounded-lg overflow-x-auto">
      {list.length === 0 ? (
        <div className="p-10 text-center text-sm text-slate-400">{emptyMsg}</div>
      ) : (
        <table className="w-full text-xs whitespace-nowrap">
          <thead>
            <tr className="text-[11px] text-slate-400 border-b border-slate-800 bg-[#0b1220]">
              <th className="py-3 pl-4 text-left font-medium">Pos</th>
              <th className="py-3 px-2 text-left font-medium">Jogador</th>
              <th className="py-3 px-2 text-left font-medium">Clube</th>
              <th className="py-3 px-2 text-right font-medium">Idade</th>
              <th className="py-3 px-2 text-right font-medium">OVR</th>
              <th className="py-3 px-2 text-right font-medium">POT</th>
              <th className="py-3 px-2 text-center font-medium">Estrelas</th>
              <th className="py-3 px-2 text-right font-medium">Valor Est.</th>
              <th className="py-3 pl-2 pr-4 text-right font-medium">Ação</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-800/60">
            {list.map((p) => {
              const c = state.clubs[p.clubId];
              const stars = Math.round(getStarRating(p.potential));
              const starred = state.shortlist.includes(p.id);
              return (
                <tr key={p.id} className="hover:bg-[#152238] transition-colors">
                  <td className={`py-2.5 pl-4 font-mono-num font-bold ${getPositionColorClass(p.position)}`}>
                    {p.position}
                  </td>
                  <td className="py-2.5 px-2">
                    <button
                      onClick={() => onSelectPlayer(p)}
                      className="font-medium text-white hover:text-emerald-300 text-left cursor-pointer"
                    >
                      {p.name}
                    </button>
                    <div className="text-[11px] text-slate-500">{p.nationality}</div>
                  </td>
                  <td className="py-2.5 px-2">
                    {c ? (
                      <div className="flex items-center gap-2">
                        <ClubCrest
                          clubId={c.id}
                          size={18}
                          primaryColor={c.primaryColor}
                          secondaryColor={c.secondaryColor}
                          accentColor={c.accentColor}
                          abbr={c.abbr}
                          pattern={c.crestPattern}
                        />
                        <span className="text-slate-300">{c.shortName}</span>
                      </div>
                    ) : (
                      <span className="text-emerald-400">Sem Clube</span>
                    )}
                  </td>
                  <td className="py-2.5 px-2 text-right font-mono-num text-slate-300">{p.age}</td>
                  <td className={`py-2.5 px-2 text-right font-mono-num font-bold ${getOverallColorClass(p.overall)}`}>
                    {p.overall}
                  </td>
                  <td className="py-2.5 px-2 text-right font-mono-num font-semibold text-amber-300">
                    {p.potential}
                  </td>
                  <td className="py-2.5 px-2">
                    <div className="flex items-center justify-center gap-0.5">
                      {[1, 2, 3, 4, 5].map((i) => (
                        <Star key={i} className={`w-3 h-3 ${i <= stars ? 'text-amber-400 fill-amber-400' : 'text-slate-700'}`} />
                      ))}
                    </div>
                  </td>
                  <td className="py-2.5 px-2 text-right font-mono-num text-emerald-400">
                    {p.clubId === 'free_agent' ? 'Livre' : formatMoney(p.marketValue)}
                  </td>
                  <td className="py-2.5 pl-2 pr-4 text-right">
                    <div className="inline-flex items-center gap-2">
                      <button
                        onClick={() => onToggleShortlist(p.id)}
                        className="p-1.5 rounded hover:bg-slate-800 cursor-pointer"
                        title={starred ? 'Remover da observação' : 'Adicionar à observação'}
                      >
                        <Star className={`w-3.5 h-3.5 ${starred ? 'text-amber-400 fill-amber-400' : 'text-slate-500'}`} />
                      </button>
                      <button
                        onClick={() => onOpenOffer(p)}
                        className="px-2.5 py-1 bg-emerald-600/20 hover:bg-emerald-600 border border-emerald-500/40 text-emerald-300 hover:text-white text-[11px] font-medium rounded transition-colors cursor-pointer"
                      >
                        Proposta
                      </button>
                    </div>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      )}
    </div>
  );

  return (
    <div className="space-y-6">
      {/* Scouting Assignments */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {state.scouts.map((sc) => (
          <div key={sc.id} className="bg-[#0e1625] border border-slate-800 rounded-lg p-5 flex flex-col justify-between gap-4">
            <div>
              <div className="flex items-center justify-between text-xs text-slate-400">
                <span>{sc.scoutName}</span>
                <span className={sc.active ? 'text-emerald-400 font-medium' : 'text-slate-500'}>
                  {sc.active ? 'Em missão' : 'Pausado'}
                </span>
              </div>
              <h3 className="font-display text-xl font-bold text-white mt-1">{sc.label}</h3>
              {onChangeScoutRegion && (
                <select
                  value={sc.region}
                  onChange={(e) => onChangeScoutRegion(sc.id, e.target.value as ScoutAssignment['region'])}
                  aria-label={`Região de ${sc.scoutName}`}
                  className="mt-2.5 w-full px-2.5 py-1.5 bg-[#080d17] border border-slate-700 rounded text-xs text-slate-200 focus:outline-none focus:border-emerald-500 cursor-pointer"
                >
                  <option value="america_sul">América do Sul & Brasil</option>
                  <option value="europa">Grandes Ligas da Europa</option>
                  <option value="sub21_global">Joias Sub-21 (Wonderkids)</option>
                </select>
              )}
              <div className="mt-3">
                <div className="flex justify-between text-[11px] text-slate-400 mb-1">
                  <span>Progresso do relatório</span>
                  <span className="font-mono-num">{sc.progress}%</span>
                </div>
                <div className="w-full h-1.5 bg-slate-800 rounded-full overflow-hidden">
                  <div className="h-full bg-emerald-500 rounded-full" style={{ width: `${sc.progress}%` }} />
                </div>
              </div>
              <div className="text-[11px] text-slate-400 mt-3">
                Jogadores mapeados: <span className="font-mono-num text-white">{sc.discoveredPlayerIds.length}</span>
              </div>
            </div>

            <button
              onClick={() => onToggleScout(sc.id)}
              className={`w-full py-2 text-xs font-medium rounded-md transition-colors cursor-pointer ${
                sc.active
                  ? 'bg-slate-800 hover:bg-slate-700 text-slate-200'
                  : 'bg-emerald-600 hover:bg-emerald-500 text-white'
              }`}
            >
              {sc.active ? 'Pausar Observação' : 'Ativar Missão'}
            </button>
          </div>
        ))}
      </div>

      {/* Sub-tabs + Position Filter */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-1 p-1 bg-[#0e1625] border border-slate-800 rounded-md">
          {([
            ['missoes', `Relatórios Recebidos (${discoveredPlayers.length})`],
            ['wonderkids', 'Wonderkids Sub-22'],
            ['observacao', `Observação (${shortlisted.length})`],
          ] as [ScoutTab, string][]).map(([id, label]) => (
            <button
              key={id}
              onClick={() => setTab(id)}
              className={`px-3 py-1.5 text-xs font-medium rounded transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                tab === id ? 'bg-emerald-600 text-white' : 'text-slate-400 hover:text-white'
              }`}
            >
              {label}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-2.5 flex-wrap">
          <div className="relative">
            <Search className="w-3.5 h-3.5 text-slate-500 absolute left-2.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Buscar jogador, clube ou país..."
              className="pl-8 pr-7 py-1.5 w-56 bg-[#0e1625] border border-slate-700 rounded text-xs text-slate-100 placeholder:text-slate-500 focus:outline-none focus:border-emerald-500"
            />
            {query && (
              <button
                type="button"
                onClick={() => setQuery('')}
                className="absolute right-2 top-1/2 -translate-y-1/2 text-slate-500 hover:text-slate-200 cursor-pointer"
                aria-label="Limpar busca"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            )}
          </div>
          <label className="flex items-center gap-1.5 text-xs text-slate-300 cursor-pointer">
            <input
              type="checkbox"
              checked={withinBudgetOnly}
              onChange={(e) => setWithinBudgetOnly(e.target.checked)}
              className="accent-emerald-500 cursor-pointer"
            />
            Dentro da verba
          </label>
          {tab === 'wonderkids' && (
            <select
              value={maxAge}
              onChange={(e) => setMaxAge(Number(e.target.value))}
              className="px-2.5 py-1.5 bg-[#0e1625] border border-slate-700 rounded text-xs text-slate-200"
            >
              <option value={19}>Até 19 anos</option>
              <option value={21}>Até 21 anos</option>
              <option value={22}>Até 22 anos</option>
              <option value={24}>Até 24 anos</option>
            </select>
          )}
          <select
            value={posFilter}
            onChange={(e) => setPosFilter(e.target.value as 'ALL' | PositionGroup)}
            className="px-3 py-1.5 bg-[#0e1625] border border-slate-700 rounded text-xs text-slate-200"
          >
            <option value="ALL">Todas as Posições</option>
            <option value="GK">Goleiros</option>
            <option value="DEF">Defensores</option>
            <option value="MID">Meio-Campistas</option>
            <option value="ATT">Atacantes</option>
          </select>
        </div>
      </div>

      {tab === 'missoes' &&
        renderPlayerTable(
          discoveredPlayers,
          'Os olheiros ainda estão em campo. Avance os dias para receber relatórios semanais com jogadores mapeados.'
        )}

      {tab === 'wonderkids' &&
        renderPlayerTable(wonderkids, 'Nenhuma promessa encontrada para o filtro selecionado.')}

      {tab === 'observacao' &&
        renderPlayerTable(
          shortlisted,
          'Sua lista de observação está vazia. Clique na estrela de qualquer jogador no mercado para acompanhá-lo.'
        )}
    </div>
  );
};
