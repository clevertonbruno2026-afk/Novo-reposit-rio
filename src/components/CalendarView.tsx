import React, { useMemo, useState } from 'react';
import { CompetitionType, Fixture, SaveState } from '../types/fm';
import { formatDatePt } from '../engine/attributes';
import { getCompetitionName } from '../engine/season';
import { ClubCrest } from './ClubCrest';
import { FileText, Play, Plus, X } from 'lucide-react';

interface CalendarViewProps {
  state: SaveState;
  onPlayMatch: (fixture: Fixture) => void;
  onScheduleFriendly?: (opponentClubId: string) => void;
}

type StatusFilter = 'todos' | 'agendados' | 'disputados' | 'casa' | 'fora';

export const CalendarView: React.FC<CalendarViewProps> = ({
  state,
  onPlayMatch,
  onScheduleFriendly,
}) => {
  const clubId = state.manager.clubId;
  const [compFilter, setCompFilter] = useState<'ALL' | CompetitionType>('ALL');
  const [statusFilter, setStatusFilter] = useState<StatusFilter>('todos');
  const [monthFilter, setMonthFilter] = useState<string>('ALL');
  const [reportFixture, setReportFixture] = useState<Fixture | null>(null);
  const [showFriendlyModal, setShowFriendlyModal] = useState(false);
  const [friendlyOppId, setFriendlyOppId] = useState<string>('');

  const myFixtures = useMemo(
    () =>
      state.fixtures
        .filter((f) => f.homeClubId === clubId || f.awayClubId === clubId)
        .sort((a, b) => a.date.localeCompare(b.date)),
    [state.fixtures, clubId]
  );

  const competitions = useMemo(() => {
    const set = new Set<CompetitionType>();
    myFixtures.forEach((f) => set.add(f.competition));
    return Array.from(set);
  }, [myFixtures]);

  const months = useMemo(() => {
    const set = new Set<string>();
    myFixtures.forEach((f) => set.add(f.date.slice(0, 7)));
    return Array.from(set).sort();
  }, [myFixtures]);

  const filtered = useMemo(() => {
    return myFixtures.filter((f) => {
      if (compFilter !== 'ALL' && f.competition !== compFilter) return false;
      if (monthFilter !== 'ALL' && !f.date.startsWith(monthFilter)) return false;
      const isHome = f.homeClubId === clubId;
      if (statusFilter === 'agendados' && f.played) return false;
      if (statusFilter === 'disputados' && !f.played) return false;
      if (statusFilter === 'casa' && !isHome) return false;
      if (statusFilter === 'fora' && isHome) return false;
      return true;
    });
  }, [myFixtures, compFilter, monthFilter, statusFilter, clubId]);

  const stats = useMemo(() => {
    let won = 0;
    let drawn = 0;
    let lost = 0;
    let gf = 0;
    let ga = 0;
    filtered.forEach((f) => {
      if (!f.played || f.homeGoals === undefined || f.awayGoals === undefined) return;
      const isHome = f.homeClubId === clubId;
      const myG = isHome ? f.homeGoals : f.awayGoals;
      const opG = isHome ? f.awayGoals : f.homeGoals;
      gf += myG;
      ga += opG;
      if (myG > opG) won++;
      else if (myG === opG) drawn++;
      else lost++;
    });
    const played = won + drawn + lost;
    const pct = played > 0 ? Math.round(((won * 3 + drawn) / (played * 3)) * 100) : 0;
    return { played, won, drawn, lost, gf, ga, pct };
  }, [filtered, clubId]);

  const formatMonthLabel = (ym: string) => {
    const d = new Date(`${ym}-15T12:00:00`);
    return d.toLocaleDateString('pt-BR', { month: 'short', year: 'numeric' }).replace('.', '');
  };

  return (
    <div className="space-y-5">
      {/* Season summary KPI strip */}
      <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-3">
        {[
          ['Disputados', stats.played, 'text-white'],
          ['Vitórias', stats.won, 'text-emerald-400'],
          ['Empates', stats.drawn, 'text-amber-300'],
          ['Derrotas', stats.lost, 'text-rose-400'],
          ['Gols Pró', stats.gf, 'text-slate-100'],
          ['Gols Contra', stats.ga, 'text-slate-300'],
          ['Saldo (SG)', stats.gf - stats.ga > 0 ? `+${stats.gf - stats.ga}` : stats.gf - stats.ga, stats.gf - stats.ga > 0 ? 'text-emerald-400' : stats.gf - stats.ga < 0 ? 'text-rose-400' : 'text-slate-300'],
          ['Aproveit.', `${stats.pct}%`, 'text-emerald-300'],
        ].map(([label, val, cls]) => (
          <div key={label as string} className="bg-[#0e1625] border border-slate-800 rounded-lg px-4 py-3">
            <div className="text-[11px] text-slate-400">{label}</div>
            <div className={`font-mono-num text-xl font-bold mt-0.5 ${cls}`}>{val}</div>
          </div>
        ))}
      </div>

      {/* Filters toolbar */}
      <div className="bg-[#0e1625] border border-slate-800 rounded-lg p-3.5 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-1 p-1 bg-[#080d17] border border-slate-800 rounded-md overflow-x-auto">
          {([
            ['todos', 'Todos'],
            ['agendados', 'Próximos'],
            ['disputados', 'Disputados'],
            ['casa', 'Casa'],
            ['fora', 'Fora'],
          ] as [StatusFilter, string][]).map(([id, label]) => (
            <button
              key={id}
              onClick={() => setStatusFilter(id)}
              className={`px-3 py-1.5 text-xs font-medium rounded transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                statusFilter === id ? 'bg-emerald-600 text-white' : 'text-slate-400 hover:text-white'
              }`}
            >
              {label}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-2.5 flex-wrap">
          <select
            value={compFilter}
            onChange={(e) => setCompFilter(e.target.value as 'ALL' | CompetitionType)}
            className="px-3 py-1.5 bg-[#080d17] border border-slate-700 rounded text-xs text-slate-200 focus:outline-none focus:border-emerald-500"
          >
            <option value="ALL">Todas as Competições</option>
            {competitions.map((cid) => (
              <option key={cid} value={cid}>
                {getCompetitionName(cid)}
              </option>
            ))}
          </select>

          <select
            value={monthFilter}
            onChange={(e) => setMonthFilter(e.target.value)}
            className="px-3 py-1.5 bg-[#080d17] border border-slate-700 rounded text-xs text-slate-200 focus:outline-none focus:border-emerald-500"
          >
            <option value="ALL">Todos os Meses</option>
            {months.map((ym) => (
              <option key={ym} value={ym}>
                {formatMonthLabel(ym)}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Fixtures Table */}
      <div className="bg-[#0e1625] border border-slate-800 rounded-lg overflow-hidden">
        <div className="px-5 py-3.5 border-b border-slate-800 flex flex-wrap items-center justify-between gap-3">
          <h3 className="font-display text-lg font-bold text-white">
            Calendário · {state.clubs[clubId]?.shortName}
          </h3>
          <div className="flex items-center gap-3">
            <span className="text-xs text-slate-400 font-mono-num">
              {filtered.length} partidas exibidas
            </span>
            {onScheduleFriendly && (
              <button
                onClick={() => setShowFriendlyModal(true)}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-sky-600/20 hover:bg-sky-600/30 border border-sky-500/40 text-sky-300 text-xs font-medium rounded-md cursor-pointer"
              >
                <Plus className="w-3.5 h-3.5" />
                Agendar Amistoso
              </button>
            )}
          </div>
        </div>

        <div className="overflow-x-auto">
          {filtered.length === 0 ? (
            <div className="p-10 text-center text-sm text-slate-400">
              Nenhuma partida encontrada para os filtros selecionados.
            </div>
          ) : (
            <table className="w-full text-xs whitespace-nowrap">
              <thead>
                <tr className="text-[11px] text-slate-400 border-b border-slate-800 bg-[#0b1220]">
                  <th className="py-3 pl-4 text-left font-medium">Data</th>
                  <th className="py-3 px-2 text-left font-medium">Competição</th>
                  <th className="py-3 px-2 text-left font-medium">Local</th>
                  <th className="py-3 px-2 text-left font-medium">Adversário</th>
                  <th className="py-3 px-2 text-center font-medium">Placar</th>
                  <th className="py-3 px-2 text-right font-medium">xG</th>
                  <th className="py-3 px-2 text-right font-medium">Posse</th>
                  <th className="py-3 pr-4 text-right font-medium">Situação</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800/60">
                {filtered.map((f) => {
                  const isHome = f.homeClubId === clubId;
                  const oppId = isHome ? f.awayClubId : f.homeClubId;
                  const opp = state.clubs[oppId];
                  const isToday = !f.played && f.date <= state.currentDate;
                  const myPoss = f.homePossession !== undefined ? (isHome ? f.homePossession : 100 - f.homePossession) : undefined;

                  let resLabel = 'Agendado';
                  let resClass = 'text-slate-400';
                  if (f.played && f.homeGoals !== undefined && f.awayGoals !== undefined) {
                    const gf = isHome ? f.homeGoals : f.awayGoals;
                    const ga = isHome ? f.awayGoals : f.homeGoals;
                    if (gf > ga) {
                      resLabel = 'Vitória';
                      resClass = 'text-emerald-400 font-semibold';
                    } else if (gf === ga) {
                      resLabel = 'Empate';
                      resClass = 'text-amber-300 font-semibold';
                    } else {
                      resLabel = 'Derrota';
                      resClass = 'text-rose-400 font-semibold';
                    }
                  }

                  return (
                    <tr key={f.id} className={isToday ? 'bg-emerald-600/12' : 'hover:bg-[#152238]/60'}>
                      <td className="py-2.5 pl-4 font-mono-num text-slate-300">{formatDatePt(f.date)}</td>
                      <td className="py-2.5 px-2 text-slate-400">
                        {getCompetitionName(f.competition)} · {f.roundLabel}
                      </td>
                      <td className="py-2.5 px-2 text-slate-400">{isHome ? 'Casa' : 'Fora'}</td>
                      <td className="py-2.5 px-2">
                        <div className="flex items-center gap-2">
                          <ClubCrest
                            clubId={oppId}
                            size={20}
                            primaryColor={opp?.primaryColor}
                            secondaryColor={opp?.secondaryColor}
                            accentColor={opp?.accentColor}
                            abbr={opp?.abbr}
                            pattern={opp?.crestPattern}
                          />
                          <span className="text-slate-100 font-medium">{opp?.name}</span>
                        </div>
                      </td>
                      <td className="py-2.5 px-2 text-center font-mono-num font-bold text-white">
                        {f.played ? (
                          <div>
                            <div>{`${f.homeGoals} × ${f.awayGoals}`}</div>
                            {f.homePenalties !== undefined && f.awayPenalties !== undefined ? (
                              <div className="text-[10px] font-semibold text-amber-300">
                                pên. {f.homePenalties}×{f.awayPenalties}
                              </div>
                            ) : f.wentToExtraTime ? (
                              <div className="text-[10px] font-normal text-slate-400">prorr.</div>
                            ) : null}
                          </div>
                        ) : (
                          '-'
                        )}
                      </td>
                      <td
                        className="py-2.5 px-2 text-right font-mono-num text-slate-400"
                        title="xG na ordem Mandante – Visitante (igual ao placar)"
                      >
                        {f.played && f.homeXg !== undefined && f.awayXg !== undefined
                          ? `${f.homeXg.toFixed(1)} – ${f.awayXg.toFixed(1)}`
                          : '-'}
                      </td>
                      <td className="py-2.5 px-2 text-right font-mono-num text-slate-400">
                        {f.played && myPoss !== undefined ? `${Math.round(myPoss)}%` : '-'}
                      </td>
                      <td className="py-2.5 pr-4 text-right">
                        {isToday ? (
                          <button
                            onClick={() => onPlayMatch(f)}
                            className="inline-flex items-center gap-1.5 px-3 py-1 bg-emerald-600 hover:bg-emerald-500 text-white text-[11px] font-semibold rounded cursor-pointer"
                          >
                            <Play className="w-3 h-3 fill-current" />
                            Jogar Hoje
                          </button>
                        ) : f.played ? (
                          <button
                            onClick={() => setReportFixture(f)}
                            className={`inline-flex items-center gap-1.5 hover:underline cursor-pointer ${resClass}`}
                            title="Ver relatório e lances da partida"
                          >
                            <FileText className="w-3 h-3 opacity-80" />
                            {resLabel}
                          </button>
                        ) : (
                          <span className={resClass}>{resLabel}</span>
                        )}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          )}
        </div>
      </div>

      {/* Match Report Modal */}
      {reportFixture && (
        <div
          className="fixed inset-0 z-50 bg-black/75 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setReportFixture(null)}
        >
          <div
            className="w-full max-w-xl max-h-[85vh] flex flex-col bg-[#0e1625] border border-slate-700 rounded-lg overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="px-5 py-4 bg-[#0b1220] border-b border-slate-800 flex items-center justify-between">
              <div>
                <div className="text-[11px] text-slate-400">
                  {getCompetitionName(reportFixture.competition)} · {formatDatePt(reportFixture.date)}
                </div>
                <div className="font-display text-2xl font-bold text-white mt-0.5">
                  {state.clubs[reportFixture.homeClubId]?.shortName} {reportFixture.homeGoals} × {reportFixture.awayGoals} {state.clubs[reportFixture.awayClubId]?.shortName}
                </div>
                {reportFixture.homePenalties !== undefined && reportFixture.awayPenalties !== undefined ? (
                  <div className="text-[11px] font-semibold text-amber-300 mt-0.5">
                    Pênaltis: {reportFixture.homePenalties} × {reportFixture.awayPenalties}
                    {reportFixture.penaltyWinnerId
                      ? ` (${state.clubs[reportFixture.penaltyWinnerId]?.shortName} venceu)`
                      : ''}
                  </div>
                ) : reportFixture.wentToExtraTime ? (
                  <div className="text-[11px] text-slate-400 mt-0.5">Encerrado após prorrogação</div>
                ) : null}
              </div>
              <button
                onClick={() => setReportFixture(null)}
                className="p-1.5 text-slate-400 hover:text-white cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="p-5 overflow-y-auto space-y-4">
              <div className="grid grid-cols-3 gap-3 text-center text-xs bg-[#080d17] border border-slate-800 rounded-md p-3">
                <div>
                  <div className="text-slate-400 text-[10px]">xG</div>
                  <div className="font-mono-num text-white font-bold mt-0.5">
                    {(reportFixture.homeXg ?? 0).toFixed(2)} – {(reportFixture.awayXg ?? 0).toFixed(2)}
                  </div>
                </div>
                <div>
                  <div className="text-slate-400 text-[10px]">Posse</div>
                  <div className="font-mono-num text-white font-bold mt-0.5">
                    {reportFixture.homePossession ?? 50}% – {100 - (reportFixture.homePossession ?? 50)}%
                  </div>
                </div>
                <div>
                  <div className="text-slate-400 text-[10px]">Craque</div>
                  <div className="text-amber-300 font-semibold mt-0.5 truncate">
                    {reportFixture.motmPlayerId ? state.players[reportFixture.motmPlayerId]?.name || '-' : '-'}
                  </div>
                </div>
              </div>
              <div className="space-y-2">
                <div className="text-xs font-semibold text-slate-300">Lances e Estatísticas</div>
                {reportFixture.events && reportFixture.events.length > 0 ? (
                  reportFixture.events
                    .filter((e) =>
                      [
                        'goal',
                        'penalty_goal',
                        'penalty_miss',
                        'own_goal',
                        'injury',
                        'var_review',
                        'var_confirm',
                        'var_cancel',
                        'offside',
                        'yellow',
                        'red',
                        'sub',
                        'shot_saved',
                      ].includes(e.type)
                    )
                    .map((ev, i) => (
                      <div
                        key={i}
                        className={`text-xs px-3 py-2 rounded ${
                          ev.type === 'goal'
                            ? 'bg-emerald-600/18 border border-emerald-500/40 text-emerald-200'
                            : ev.type === 'var_cancel'
                            ? 'bg-rose-600/18 border border-rose-500/40 text-rose-200'
                            : ev.type === 'var_review'
                            ? 'bg-amber-600/18 border border-amber-500/40 text-amber-200'
                            : ev.type === 'offside'
                            ? 'bg-orange-600/15 text-orange-200'
                            : 'bg-[#0b1220] text-slate-300'
                        }`}
                      >
                        <span className="font-mono-num text-[11px] text-slate-400 mr-2">{ev.minute}'</span>
                        {ev.text}
                      </div>
                    ))
                ) : (
                  <div className="text-xs text-slate-500">Partida simulada rapidamente sem lances detalhados.</div>
                )}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Schedule Friendly Modal */}
      {showFriendlyModal && onScheduleFriendly && (
        <div
          className="fixed inset-0 z-50 bg-black/75 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setShowFriendlyModal(false)}
        >
          <div
            className="w-full max-w-md bg-[#0e1625] border border-slate-700 rounded-lg p-6 space-y-4"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between">
              <div>
                <h3 className="font-display text-xl font-bold text-white">Agendar Amistoso</h3>
                <p className="text-xs text-slate-400 mt-1">
                  Marque um amistoso na próxima data livre do calendário para ganhar ritmo de jogo e testar táticas sem risco de demissão.
                </p>
              </div>
              <button
                onClick={() => setShowFriendlyModal(false)}
                className="p-1.5 text-slate-400 hover:text-white cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <select
              value={friendlyOppId}
              onChange={(e) => setFriendlyOppId(e.target.value)}
              className="w-full px-3 py-2 bg-[#080d17] border border-slate-700 rounded-md text-xs text-white"
            >
              <option value="">Selecione um adversário...</option>
              {Object.values(state.clubs)
                .filter((c) => c.id !== clubId)
                .sort((a, b) => b.reputation - a.reputation)
                .slice(0, 60)
                .map((c) => (
                  <option key={c.id} value={c.id}>
                    {c.name} ({c.country})
                  </option>
                ))}
            </select>
            <div className="flex justify-end gap-2">
              <button
                onClick={() => setShowFriendlyModal(false)}
                className="px-4 py-2 text-xs text-slate-400 hover:text-white cursor-pointer"
              >
                Cancelar
              </button>
              <button
                disabled={!friendlyOppId}
                onClick={() => {
                  onScheduleFriendly(friendlyOppId);
                  setFriendlyOppId('');
                  setShowFriendlyModal(false);
                }}
                className="px-4 py-2 bg-sky-600 hover:bg-sky-500 disabled:opacity-40 text-white text-xs font-semibold rounded-md cursor-pointer"
              >
                Confirmar Amistoso
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
