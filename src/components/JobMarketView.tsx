import React, { useMemo, useState } from 'react';
import { SaveState } from '../types/fm';
import {
  ensureJobMarketState,
  getBoardStatusLabel,
} from '../engine/jobMarket';
import { getCompetitionShortName } from '../engine/season';
import { formatDatePt, formatMoney } from '../engine/attributes';
import { ClubCrest } from './ClubCrest';
import { CountryFlag } from './CountryFlag';
import {
  AlertTriangle,
  ArrowRightLeft,
  Briefcase,
  Check,
  Clock,
  History,
  LogOut,
  Send,
  ShieldCheck,
  TrendingDown,
  TrendingUp,
} from 'lucide-react';

interface JobMarketViewProps {
  state: SaveState;
  onApplyVacancy: (vacancyId: string) => void;
  onSignClub: (clubId: string, weeklySalary: number, years: number) => void;
  onResignClub: () => void;
}

type JobTab = 'vagas' | 'carrossel' | 'historico';
type VacFilter = 'todas' | 'candidatado' | 'pais';

const REASON_LABELS: Record<string, string> = {
  demissao: 'Demissão',
  aposentadoria: 'Aposentadoria',
  transferencia: 'Saída para outro clube',
  cargo_aberto: 'Cargo vago',
};

const EXIT_LABELS: Record<string, string> = {
  atual: 'Atual',
  demitido: 'Demitido',
  pediu_demissao: 'Pediu demissão',
  transferencia: 'Transferência',
};

export const JobMarketView: React.FC<JobMarketViewProps> = ({
  state,
  onApplyVacancy,
  onSignClub,
  onResignClub,
}) => {
  const jm = ensureJobMarketState(state);
  const currentClub = state.clubs[state.manager.clubId];
  const [tab, setTab] = useState<JobTab>('vagas');
  const [vacFilter, setVacFilter] = useState<VacFilter>('todas');
  const [confirmResign, setConfirmResign] = useState(false);

  const statusColor =
    jm.boardStatus === 'seguro'
      ? 'text-emerald-400'
      : jm.boardStatus === 'estavel'
      ? 'text-sky-300'
      : jm.boardStatus === 'pressionado'
      ? 'text-amber-300'
      : 'text-rose-400';

  const barColor =
    jm.boardStatus === 'seguro'
      ? 'bg-emerald-500'
      : jm.boardStatus === 'estavel'
      ? 'bg-sky-500'
      : jm.boardStatus === 'pressionado'
      ? 'bg-amber-500'
      : 'bg-rose-500';

  const filteredVacancies = useMemo(() => {
    return jm.vacancies.filter((v) => {
      if (vacFilter === 'candidatado') return v.applied;
      if (vacFilter === 'pais') {
        const c = state.clubs[v.clubId];
        return c?.country === state.manager.nationality || c?.country === currentClub?.country;
      }
      return true;
    });
  }, [jm.vacancies, vacFilter, state.clubs, state.manager.nationality, currentClub?.country]);

  const winRate =
    state.careerStats.played > 0
      ? Math.round(
          ((state.careerStats.won * 3 + state.careerStats.drawn) /
            (state.careerStats.played * 3)) *
            100
        )
      : 0;

  return (
    <div className="space-y-5">
      {/* Top Manager / Job Security Banner */}
      <div className="bg-[#0e1625] border border-slate-800 rounded-lg p-5">
        {jm.isUnemployed ? (
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-md bg-amber-500/15 border border-amber-500/40 flex items-center justify-center shrink-0">
                <Briefcase className="w-6 h-6 text-amber-400" />
              </div>
              <div>
                <div className="text-[11px] uppercase tracking-wider text-amber-300 font-semibold">
                  Livre no Mercado
                </div>
                <h2 className="font-display text-2xl font-bold text-white leading-tight mt-0.5">
                  {state.manager.name} — Sem Clube
                </h2>
                <p className="text-xs text-slate-400 mt-0.5">
                  Reputação {state.manager.reputation}/100 · Candidate-se às vagas abaixo ou avance os dias para receber propostas na Caixa de Entrada.
                </p>
              </div>
            </div>
            <div className="flex items-center gap-6 text-right">
              <div>
                <div className="text-[11px] text-slate-400">Vagas abertas</div>
                <div className="font-mono-num text-xl font-bold text-white">{jm.vacancies.length}</div>
              </div>
              <div>
                <div className="text-[11px] text-slate-400">Aproveitamento</div>
                <div className="font-mono-num text-xl font-bold text-emerald-400">{winRate}%</div>
              </div>
            </div>
          </div>
        ) : (
          <div className="flex flex-wrap items-center justify-between gap-5">
            <div className="flex items-center gap-4 min-w-0">
              {currentClub && (
                <ClubCrest
                  clubId={currentClub.id}
                  size={52}
                  primaryColor={currentClub.primaryColor}
                  secondaryColor={currentClub.secondaryColor}
                  accentColor={currentClub.accentColor}
                  abbr={currentClub.abbr}
                  pattern={currentClub.crestPattern}
                />
              )}
              <div className="min-w-0">
                <div className="flex items-center gap-2 text-[11px] text-slate-400">
                  {jm.boardStatus === 'critico' || jm.boardStatus === 'pressionado' ? (
                    <AlertTriangle className="w-3.5 h-3.5 text-amber-400 shrink-0" />
                  ) : (
                    <ShieldCheck className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                  )}
                  <span>
                    Status no cargo:{' '}
                    <span className={`font-semibold ${statusColor}`}>
                      {getBoardStatusLabel(jm.boardStatus)}
                    </span>
                  </span>
                </div>
                <h2 className="font-display text-2xl font-bold text-white leading-tight mt-0.5 truncate">
                  {currentClub?.name}
                </h2>
                <div className="text-xs text-slate-400 mt-0.5 flex items-center gap-2 flex-wrap">
                  <span>Contrato até Jun/{jm.userContractUntil}</span>
                  <span>·</span>
                  <span className="font-mono-num">{formatMoney(jm.userSalary)}/sem</span>
                  <span>·</span>
                  <span className="font-mono-num">Reputação {state.manager.reputation}</span>
                </div>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-5">
              <div className="w-48">
                <div className="flex items-center justify-between text-[11px] mb-1">
                  <span className="text-slate-400">Confiança da Diretoria</span>
                  <span className={`font-mono-num font-bold ${statusColor}`}>
                    {currentClub?.boardConfidence ?? 0}%
                  </span>
                </div>
                <div className="w-full h-2 bg-[#080d17] rounded-full overflow-hidden border border-slate-800">
                  <div
                    className={`h-full transition-all ${barColor}`}
                    style={{ width: `${Math.max(2, currentClub?.boardConfidence ?? 0)}%` }}
                  />
                </div>
                <div className="text-[10px] text-slate-500 mt-1">
                  Abaixo de 13% resulta em demissão automática.
                </div>
              </div>

              {confirmResign ? (
                <div className="flex items-center gap-1.5">
                  <button
                    onClick={() => {
                      onResignClub();
                      setConfirmResign(false);
                    }}
                    className="px-3 py-2 bg-rose-600 hover:bg-rose-500 text-white text-xs font-semibold rounded-md cursor-pointer"
                  >
                    Confirmar Demissão
                  </button>
                  <button
                    onClick={() => setConfirmResign(false)}
                    className="px-2.5 py-2 bg-slate-800 text-slate-300 text-xs rounded-md cursor-pointer"
                  >
                    Cancelar
                  </button>
                </div>
              ) : (
                <button
                  onClick={() => setConfirmResign(true)}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 bg-rose-500/12 hover:bg-rose-500/22 border border-rose-500/30 text-rose-300 text-xs font-medium rounded-md transition-colors cursor-pointer"
                >
                  <LogOut className="w-3.5 h-3.5" />
                  Pedir Demissão
                </button>
              )}
            </div>
          </div>
        )}
      </div>

      {/* Sub-navigation */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-1 p-1 bg-[#0e1625] border border-slate-800 rounded-md w-fit">
          {(
            [
              { id: 'vagas', label: `Vagas Abertas (${jm.vacancies.length})`, icon: Briefcase },
              { id: 'carrossel', label: 'Demissões e Contratações', icon: ArrowRightLeft },
              { id: 'historico', label: 'Minha Carreira', icon: History },
            ] as { id: JobTab; label: string; icon: React.FC<{ className?: string }> }[]
          ).map((item) => {
            const Icon = item.icon;
            return (
              <button
                key={item.id}
                onClick={() => setTab(item.id)}
                className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 text-xs font-medium rounded transition-colors cursor-pointer whitespace-nowrap ${
                  tab === item.id
                    ? 'bg-emerald-600 text-white'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                <Icon className="w-3.5 h-3.5" />
                {item.label}
              </button>
            );
          })}
        </div>

        {tab === 'vagas' && (
          <div className="flex items-center gap-1 p-0.5 bg-[#0e1625] border border-slate-800 rounded-md">
            {(
              [
                { id: 'todas', label: 'Todas' },
                { id: 'pais', label: 'Meu País' },
                { id: 'candidatado', label: 'Candidatado' },
              ] as { id: VacFilter; label: string }[]
            ).map((f) => (
              <button
                key={f.id}
                onClick={() => setVacFilter(f.id)}
                className={`px-2.5 py-1 text-[11px] font-medium rounded transition-colors cursor-pointer ${
                  vacFilter === f.id
                    ? 'bg-emerald-600 text-white'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                {f.label}
              </button>
            ))}
          </div>
        )}
      </div>

      {/* TAB 1: Open Vacancies */}
      {tab === 'vagas' && (
        <section className="bg-[#0e1625] border border-slate-800 rounded-lg overflow-hidden">
          {filteredVacancies.length === 0 ? (
            <div className="p-10 text-center text-sm text-slate-400">
              Nenhuma vaga disponível neste filtro. Avance os dias para novas movimentações no mercado.
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-xs">
                <thead>
                  <tr className="text-slate-400 border-b border-slate-800 bg-[#0b1220]">
                    <th className="py-2.5 pl-4 text-left font-medium">Clube</th>
                    <th className="py-2.5 text-left font-medium">País / Liga</th>
                    <th className="py-2.5 text-left font-medium">Motivo</th>
                    <th className="py-2.5 text-center font-medium">Rep.</th>
                    <th className="py-2.5 text-center font-medium">Pressão</th>
                    <th className="py-2.5 text-right font-medium">Salário Est.</th>
                    <th className="py-2.5 text-right font-medium">Orçamento</th>
                    <th className="py-2.5 pr-4 text-right font-medium">Ação</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-800/60">
                  {filteredVacancies.map((v) => {
                    const c = state.clubs[v.clubId];
                    if (!c) return null;
                    return (
                      <tr key={v.id} className="hover:bg-slate-800/35">
                        <td className="py-3 pl-4">
                          <div className="flex items-center gap-2.5">
                            <ClubCrest
                              clubId={c.id}
                              size={28}
                              primaryColor={c.primaryColor}
                              secondaryColor={c.secondaryColor}
                              accentColor={c.accentColor}
                              abbr={c.abbr}
                              pattern={c.crestPattern}
                            />
                            <div>
                              <div className="font-semibold text-white">{c.shortName}</div>
                              <div className="text-[10px] text-slate-500">
                                Ex: {v.previousCoach}
                              </div>
                            </div>
                          </div>
                        </td>
                        <td className="py-3">
                          <div className="flex items-center gap-2 text-slate-300">
                            <CountryFlag country={c.country} size="sm" />
                            <span>{getCompetitionShortName(c.leagueId)}</span>
                          </div>
                        </td>
                        <td className="py-3 text-slate-400">
                          <div>{REASON_LABELS[v.reason] || v.reason}</div>
                          <div className="font-mono-num text-[10px] text-slate-500">
                            {formatDatePt(v.openedDate).slice(0, 6)}
                          </div>
                        </td>
                        <td className="py-3 text-center font-mono-num font-bold text-slate-200">
                          {c.reputation}
                        </td>
                        <td className="py-3 text-center">
                          <span
                            className={`text-[11px] font-medium ${
                              v.pressure === 'Alta'
                                ? 'text-rose-400'
                                : v.pressure === 'Média'
                                ? 'text-amber-300'
                                : 'text-emerald-400'
                            }`}
                          >
                            {v.pressure}
                          </span>
                        </td>
                        <td className="py-3 text-right font-mono-num text-slate-200">
                          {formatMoney(v.weeklySalary)}/s
                        </td>
                        <td className="py-3 text-right font-mono-num text-emerald-400">
                          {formatMoney(c.transferBudget)}
                        </td>
                        <td className="py-3 pr-4 text-right">
                          {v.interviewDecision === 'offered' ? (
                            <button
                              onClick={() => onSignClub(c.id, v.weeklySalary, 2)}
                              className="inline-flex items-center gap-1 px-3 py-1.5 bg-emerald-600 hover:bg-emerald-500 text-white text-[11px] font-semibold rounded cursor-pointer"
                            >
                              <Check className="w-3.5 h-3.5" />
                              Assinar
                            </button>
                          ) : v.interviewDecision === 'rejected' ? (
                            <span className="text-[11px] text-rose-400">Recusado</span>
                          ) : v.applied ? (
                            <span className="inline-flex items-center gap-1 text-[11px] text-amber-300">
                              <Clock className="w-3 h-3" />
                              Em análise
                            </span>
                          ) : (
                            <button
                              onClick={() => onApplyVacancy(v.id)}
                              className="inline-flex items-center gap-1 px-3 py-1.5 bg-slate-800 hover:bg-emerald-600 text-slate-200 hover:text-white text-[11px] font-medium rounded transition-colors cursor-pointer"
                            >
                              <Send className="w-3 h-3" />
                              Candidatar-se
                            </button>
                          )}
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          )}
        </section>
      )}

      {/* TAB 2: AI Coach Carousel */}
      {tab === 'carrossel' && (
        <section className="bg-[#0e1625] border border-slate-800 rounded-lg divide-y divide-slate-800/70">
          {jm.carousel.length === 0 ? (
            <div className="p-8 text-center text-sm text-slate-400">
              Nenhuma movimentação registrada ainda.
            </div>
          ) : (
            jm.carousel.map((ev) => {
              const c = state.clubs[ev.clubId];
              const isSack = ev.type === 'demissao';
              return (
                <div key={ev.id} className="px-5 py-3.5 flex items-center justify-between gap-4">
                  <div className="flex items-center gap-3.5 min-w-0">
                    <div
                      className={`w-8 h-8 rounded-md flex items-center justify-center shrink-0 ${
                        isSack
                          ? 'bg-rose-500/15 text-rose-400'
                          : 'bg-emerald-500/15 text-emerald-400'
                      }`}
                    >
                      {isSack ? (
                        <TrendingDown className="w-4 h-4" />
                      ) : (
                        <TrendingUp className="w-4 h-4" />
                      )}
                    </div>
                    {c && (
                      <ClubCrest
                        clubId={c.id}
                        size={26}
                        primaryColor={c.primaryColor}
                        secondaryColor={c.secondaryColor}
                        accentColor={c.accentColor}
                        abbr={c.abbr}
                        pattern={c.crestPattern}
                      />
                    )}
                    <div className="min-w-0">
                      <div className="text-xs font-semibold text-white truncate">
                        <span className={isSack ? 'text-rose-300' : 'text-emerald-300'}>
                          {isSack ? 'Demissão' : 'Contratação'}
                        </span>
                        {' · '}
                        {ev.coachName} — {ev.clubName}
                      </div>
                      <div className="text-[11px] text-slate-400 truncate mt-0.5">{ev.detail}</div>
                    </div>
                  </div>
                  <div className="font-mono-num text-[11px] text-slate-500 shrink-0">
                    {formatDatePt(ev.date)}
                  </div>
                </div>
              );
            })
          )}
        </section>
      )}

      {/* TAB 3: Career History */}
      {tab === 'historico' && (
        <div className="space-y-4">
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            <div className="bg-[#0e1625] border border-slate-800 rounded-lg p-4">
              <div className="text-xs text-slate-400">Reputação</div>
              <div className="font-mono-num text-2xl font-bold text-amber-300 mt-1">
                {state.manager.reputation}
              </div>
            </div>
            <div className="bg-[#0e1625] border border-slate-800 rounded-lg p-4">
              <div className="text-xs text-slate-400">Jogos na Carreira</div>
              <div className="font-mono-num text-2xl font-bold text-white mt-1">
                {state.careerStats.played}
              </div>
            </div>
            <div className="bg-[#0e1625] border border-slate-800 rounded-lg p-4">
              <div className="text-xs text-slate-400">Vitórias / Empates / Derrotas</div>
              <div className="font-mono-num text-lg font-bold text-emerald-400 mt-1">
                {state.careerStats.won} / {state.careerStats.drawn} / {state.careerStats.lost}
              </div>
            </div>
            <div className="bg-[#0e1625] border border-slate-800 rounded-lg p-4">
              <div className="text-xs text-slate-400">Aproveitamento</div>
              <div className="font-mono-num text-2xl font-bold text-emerald-400 mt-1">
                {winRate}%
              </div>
            </div>
          </div>

          <section className="bg-[#0e1625] border border-slate-800 rounded-lg overflow-hidden">
            <div className="px-5 py-3 border-b border-slate-800">
              <h3 className="font-display text-lg font-bold text-white">Histórico de Clubes</h3>
            </div>
            <table className="w-full text-xs">
              <thead>
                <tr className="text-slate-400 border-b border-slate-800 bg-[#0b1220]">
                  <th className="py-2.5 pl-4 text-left font-medium">Clube</th>
                  <th className="py-2.5 text-left font-medium">Período</th>
                  <th className="py-2.5 text-right font-medium">J</th>
                  <th className="py-2.5 text-right font-medium">V</th>
                  <th className="py-2.5 text-right font-medium">E</th>
                  <th className="py-2.5 text-right font-medium">D</th>
                  <th className="py-2.5 text-right font-medium">Aprov.</th>
                  <th className="py-2.5 pr-4 text-right font-medium">Saída</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800/60">
                {jm.history.map((h, i) => {
                  const c = state.clubs[h.clubId];
                  const pct =
                    h.played > 0
                      ? Math.round(((h.won * 3 + h.drawn) / (h.played * 3)) * 100)
                      : 0;
                  return (
                    <tr key={`${h.clubId}_${i}`} className={!h.endDate ? 'bg-emerald-600/8' : ''}>
                      <td className="py-2.5 pl-4">
                        <div className="flex items-center gap-2">
                          {c && (
                            <ClubCrest
                              clubId={c.id}
                              size={20}
                              primaryColor={c.primaryColor}
                              secondaryColor={c.secondaryColor}
                              accentColor={c.accentColor}
                              abbr={c.abbr}
                              pattern={c.crestPattern}
                            />
                          )}
                          <span className="font-semibold text-white">{h.clubName}</span>
                        </div>
                      </td>
                      <td className="py-2.5 font-mono-num text-slate-400">
                        {formatDatePt(h.startDate)} — {h.endDate ? formatDatePt(h.endDate) : 'Atual'}
                      </td>
                      <td className="py-2.5 text-right font-mono-num text-slate-300">{h.played}</td>
                      <td className="py-2.5 text-right font-mono-num text-emerald-400">{h.won}</td>
                      <td className="py-2.5 text-right font-mono-num text-amber-300">{h.drawn}</td>
                      <td className="py-2.5 text-right font-mono-num text-rose-400">{h.lost}</td>
                      <td className="py-2.5 text-right font-mono-num text-white">{pct}%</td>
                      <td className="py-2.5 pr-4 text-right">
                        <span
                          className={`text-[11px] font-medium ${
                            h.reason === 'demitido'
                              ? 'text-rose-400'
                              : h.reason === 'atual'
                              ? 'text-emerald-400'
                              : 'text-slate-400'
                          }`}
                        >
                          {EXIT_LABELS[h.reason || 'atual']}
                        </span>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </section>
        </div>
      )}
    </div>
  );
};
