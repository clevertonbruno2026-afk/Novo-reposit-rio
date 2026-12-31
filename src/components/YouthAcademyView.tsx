import React, { useMemo, useState } from 'react';
import { IndividualFocus, Player, PositionGroup, SaveState } from '../types/fm';
import {
  formatMoney,
  getOverallColorClass,
  getPositionColorClass,
  getPositionGroup,
  getStarRating,
} from '../engine/attributes';
import { ArrowUpRight, Star } from 'lucide-react';

interface YouthAcademyViewProps {
  state: SaveState;
  onPromoteYouth: (playerId: string) => void;
  onDismissYouth: (playerId: string) => void;
  onSelectPlayer: (player: Player) => void;
  onSetYouthFocus?: (playerId: string, focus: IndividualFocus) => void;
}

export const YouthAcademyView: React.FC<YouthAcademyViewProps> = ({
  state,
  onPromoteYouth,
  onDismissYouth,
  onSelectPlayer,
  onSetYouthFocus,
}) => {
  const clubId = state.manager.clubId;
  const [posFilter, setPosFilter] = useState<'ALL' | PositionGroup>('ALL');
  const [query, setQuery] = useState('');
  const [confirmDismissId, setConfirmDismissId] = useState<string | null>(null);

  const seniorSquad = Object.values(state.players).filter((p) => p.clubId === clubId);
  const seniorAvg = seniorSquad.length
    ? Math.round(seniorSquad.reduce((s, p) => s + p.overall, 0) / seniorSquad.length)
    : 70;

  const youth = useMemo(
    () =>
      Object.values(state.youthPlayers)
        .filter((p) => !p.clubId || p.clubId === clubId)
        .filter((p) => posFilter === 'ALL' || getPositionGroup(p.position) === posFilter)
        .filter((p) => !query.trim() || p.name.toLowerCase().includes(query.toLowerCase()))
        .sort((a, b) => b.potential - a.potential || b.overall - a.overall),
    [state.youthPlayers, clubId, posFilter, query]
  );

  const readyCount = youth.filter((y) => Math.round((y.overall / Math.max(1, seniorAvg)) * 100) >= 92).length;
  const topPot = youth.length ? Math.max(...youth.map((y) => y.potential)) : 0;

  return (
    <div className="space-y-5">
      <div className="bg-[#0e1625] border border-slate-800 rounded-lg p-5 flex flex-wrap items-center justify-between gap-4">
        <div>
          <h3 className="font-display text-xl font-bold text-white">
            Talentos da Base · Sub-20
          </h3>
          <p className="text-xs text-slate-400 mt-1">
            A base evolui semanalmente aos domingos. Promova jovens prontos para atuar no elenco principal (média atual: <span className="font-mono-num text-white">{seniorAvg} OVR</span>).
          </p>
        </div>
        <div className="flex items-center gap-3 flex-wrap">
          <div className="text-xs text-slate-400">
            Atletas: <span className="font-mono-num text-white font-semibold">{youth.length}</span>
            {topPot > 0 && (
              <>
                {' '}· Maior POT: <span className="font-mono-num text-amber-300 font-semibold">{topPot}</span>
              </>
            )}
            {readyCount > 0 && (
              <>
                {' '}· <span className="text-emerald-400 font-semibold">{readyCount} pronto(s)</span>
              </>
            )}
          </div>
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Buscar jovem..."
            className="px-3 py-1.5 bg-[#080d17] border border-slate-700 rounded text-xs text-white placeholder-slate-500 w-36 focus:outline-none focus:border-emerald-500"
          />
          <select
            value={posFilter}
            onChange={(e) => setPosFilter(e.target.value as 'ALL' | PositionGroup)}
            className="px-3 py-1.5 bg-[#080d17] border border-slate-700 rounded text-xs text-slate-200"
          >
            <option value="ALL">Todas as Posições</option>
            <option value="GK">Goleiros</option>
            <option value="DEF">Defensores</option>
            <option value="MID">Meio-Campistas</option>
            <option value="ATT">Atacantes</option>
          </select>
        </div>
      </div>

      {youth.length === 0 ? (
        <div className="bg-[#0e1625] border border-slate-800 rounded-lg p-10 text-center text-sm text-slate-400">
          Nenhum talento encontrado nesta categoria.
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
          {youth.map((p) => {
            const stars = Math.round(getStarRating(p.potential));
            const readiness = Math.min(100, Math.round((p.overall / Math.max(1, seniorAvg)) * 100));
            const confirming = confirmDismissId === p.id;
            return (
              <div
                key={p.id}
                className="bg-[#0e1625] border border-slate-800 rounded-lg p-5 flex flex-col justify-between gap-4"
              >
                <div>
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <span className={`font-mono-num text-xs font-bold ${getPositionColorClass(p.position)}`}>
                        {p.position}
                      </span>
                      <button
                        onClick={() => onSelectPlayer(p)}
                        className="block font-display text-xl font-bold text-white hover:text-emerald-300 text-left mt-0.5 cursor-pointer"
                      >
                        {p.name}
                      </button>
                      <div className="text-xs text-slate-400 mt-0.5">
                        {p.age} anos · Pé {p.preferredFoot} · {p.nationality}
                      </div>
                    </div>
                    <div className="text-right">
                      <div className={`font-mono-num text-2xl font-bold ${getOverallColorClass(p.overall)}`}>
                        {p.overall}
                      </div>
                      <div className="text-[11px] font-mono-num text-amber-300">POT {p.potential}</div>
                    </div>
                  </div>

                  {/* Readiness vs first team */}
                  <div className="mt-4 space-y-1">
                    <div className="flex justify-between text-[11px] text-slate-400">
                      <span>
                        Prontidão p/ elenco principal{' '}
                        {readiness >= 92 && <span className="text-emerald-400 font-semibold">· Pronto</span>}
                      </span>
                      <span className="font-mono-num text-slate-200">{readiness}%</span>
                    </div>
                    <div className="w-full h-1.5 bg-slate-800 rounded-full overflow-hidden">
                      <div
                        className={`h-full rounded-full ${readiness >= 92 ? 'bg-emerald-500' : readiness >= 80 ? 'bg-amber-500' : 'bg-sky-500'}`}
                        style={{ width: `${readiness}%` }}
                      />
                    </div>
                  </div>

                  <div className="flex items-center justify-between mt-4 pt-3 border-t border-slate-800/80 text-xs">
                    <div className="flex items-center gap-0.5">
                      {[1, 2, 3, 4, 5].map((i) => (
                        <Star
                          key={i}
                          className={`w-3.5 h-3.5 ${i <= stars ? 'text-amber-400 fill-amber-400' : 'text-slate-700'}`}
                        />
                      ))}
                    </div>
                    <span className="font-mono-num text-slate-400">{formatMoney(p.salary)}/sem</span>
                  </div>
                  {onSetYouthFocus && (
                    <div className="mt-3">
                      <select
                        value={p.individualFocus}
                        onChange={(e) => onSetYouthFocus(p.id, e.target.value as IndividualFocus)}
                        className="w-full px-2.5 py-1.5 bg-[#080d17] border border-slate-700 rounded text-[11px] text-slate-200 focus:outline-none focus:border-emerald-500"
                      >
                        <option value="nenhum">Treino: Padrão da Base</option>
                        <option value="finalizacao">Treino: Finalização</option>
                        <option value="passe">Treino: Passe e Visão</option>
                        <option value="drible">Treino: Drible</option>
                        <option value="marcacao">Treino: Marcação</option>
                        <option value="velocidade">Treino: Velocidade</option>
                        <option value="resistencia">Treino: Resistência</option>
                        <option value="goleiro">Treino: Goleiro</option>
                      </select>
                    </div>
                  )}
                </div>

                <div className="grid grid-cols-2 gap-2">
                  <button
                    onClick={() => onPromoteYouth(p.id)}
                    className="flex items-center justify-center gap-1 py-2 bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-semibold rounded-md transition-colors cursor-pointer"
                  >
                    <ArrowUpRight className="w-3.5 h-3.5" />
                    Promover
                  </button>
                  {confirming ? (
                    <button
                      onClick={() => {
                        onDismissYouth(p.id);
                        setConfirmDismissId(null);
                      }}
                      className="py-2 bg-rose-600 hover:bg-rose-500 text-white text-xs font-semibold rounded-md transition-colors cursor-pointer"
                    >
                      Confirmar
                    </button>
                  ) : (
                    <button
                      onClick={() => setConfirmDismissId(p.id)}
                      className="py-2 bg-slate-800 hover:bg-rose-600/80 text-slate-300 hover:text-white text-xs font-medium rounded-md transition-colors cursor-pointer"
                    >
                      Dispensar
                    </button>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};
