import React, { useMemo, useState } from 'react';
import {
  ActiveTab,
  FormationId,
  NationalCompId,
  NationalFixture,
  Player,
  SaveState,
} from '../types/fm';
import {
  NATIONAL_COMP_META,
  NATION_BY_CODE,
  calculateNationalStandings,
  ensureInternationalState,
  getEligiblePlayersForNation,
  getPlayerEligibleNationCode,
} from '../engine/international';
import {
  formatDatePt,
  getOverallColorClass,
  getPositionColorClass,
} from '../engine/attributes';
import { CountryFlag } from './CountryFlag';
import { ClubCrest } from './ClubCrest';
import {
  Award,
  Calendar,
  Clock,
  Globe2,
  Lock,
  LogOut,
  Mail,
  Search,
  Send,
  Shield,
  Sparkles,
  UserCheck,
  UserMinus,
  UserPlus,
  X,
} from 'lucide-react';

interface NationalTeamsViewProps {
  state: SaveState;
  onApplyVacancy: (nationCode: string) => void;
  onResignJob: () => void;
  onToggleCallUp: (nationCode: string, playerId: string) => void;
  onAutoPick: (nationCode: string) => void;
  onUpdateFormation: (nationCode: string, formation: FormationId) => void;
  onNavigateInbox: (tab: ActiveTab) => void;
  onSelectPlayer: (player: Player) => void;
}

type IntlTab = 'selecao' | 'competicoes' | 'ranking' | 'clube';
type PosFilter = 'TODAS' | 'GOL' | 'DEF' | 'MEI' | 'ATA';

const FORMATIONS: FormationId[] = ['4-3-3', '4-2-3-1', '4-4-2', '3-5-2', '4-1-4-1'];
const COMP_IDS: NationalCompId[] = ['copa_mundo', 'copa_america', 'eurocopa', 'data_fifa'];

const DEF_POS = ['ZAG', 'LE', 'LD'];
const MID_POS = ['VOL', 'MC', 'ME', 'MD', 'MEI'];
const ATT_POS = ['PE', 'PD', 'ATA'];

function matchesPosGroup(pos: string, filter: PosFilter): boolean {
  if (filter === 'TODAS') return true;
  if (filter === 'GOL') return pos === 'GOL';
  if (filter === 'DEF') return DEF_POS.includes(pos);
  if (filter === 'MEI') return MID_POS.includes(pos);
  return ATT_POS.includes(pos);
}

export const NationalTeamsView: React.FC<NationalTeamsViewProps> = ({
  state,
  onApplyVacancy,
  onResignJob,
  onToggleCallUp,
  onAutoPick,
  onUpdateFormation,
  onNavigateInbox,
  onSelectPlayer,
}) => {
  const intl = ensureInternationalState(state);
  const userNation = intl.userNationCode ? intl.teams[intl.userNationCode] : null;
  const userClub = state.clubs[state.manager.clubId];
  const isUnemployed = Boolean(state.jobMarket?.isUnemployed);
  const vacancies = intl.vacancies || [];

  const [tab, setTab] = useState<IntlTab>(userNation ? 'selecao' : 'ranking');
  const [confFilter, setConfFilter] = useState<'TODAS' | 'CONMEBOL' | 'UEFA'>('TODAS');
  const [selectedComp, setSelectedComp] = useState<NationalCompId>('copa_mundo');
  const [search, setSearch] = useState('');
  const [posFilter, setPosFilter] = useState<PosFilter>('TODAS');
  const [confirmResign, setConfirmResign] = useState(false);

  const pendingInboxOffers = useMemo(
    () =>
      state.inbox.filter(
        (m) => m.action?.type === 'national_offer' && m.action.status === 'pending'
      ),
    [state.inbox]
  );

  const getAvgXI = (code: string): number => {
    const t = intl.teams[code];
    if (!t) return 0;
    const xi = t.startingXI.map((id) => state.players[id]).filter(Boolean);
    if (xi.length === 0) return 0;
    return Math.round(xi.reduce((s, p) => s + p.overall, 0) / xi.length);
  };

  const rankedTeams = useMemo(() => {
    return Object.values(intl.teams)
      .filter((t) => confFilter === 'TODAS' || t.confederation === confFilter)
      .sort((a, b) => b.fifaPoints - a.fifaPoints || getAvgXI(b.code) - getAvgXI(a.code));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [intl.teams, confFilter, state.players]);

  const eligiblePool = useMemo(() => {
    if (!userNation) return [];
    const q = search.trim().toLowerCase();
    return getEligiblePlayersForNation(userNation.code, state).filter((p) => {
      if (!matchesPosGroup(p.position, posFilter)) return false;
      if (!q) return true;
      const cName = state.clubs[p.clubId]?.shortName?.toLowerCase() || '';
      return p.name.toLowerCase().includes(q) || cName.includes(q);
    });
  }, [userNation, state, search, posFilter]);

  const compFixtures = useMemo(() => {
    return intl.fixtures
      .filter((f) => f.competition === selectedComp)
      .sort((a, b) => a.date.localeCompare(b.date) || a.round - b.round);
  }, [intl.fixtures, selectedComp]);

  const compGroups = useMemo(() => {
    if (selectedComp === 'copa_mundo') return ['A', 'B', 'C', 'D'];
    if (selectedComp === 'copa_america') return ['A', 'B'];
    if (selectedComp === 'eurocopa') return ['U'];
    return [];
  }, [selectedComp]);

  const compChampion = intl.champions.find(
    (c) => c.competition === selectedComp && c.year === state.seasonYear
  );

  const nextNationFixture = useMemo(() => {
    if (!userNation) return null;
    return (
      intl.fixtures
        .filter(
          (f) =>
            !f.played &&
            (f.homeCode === userNation.code || f.awayCode === userNation.code)
        )
        .sort((a, b) => a.date.localeCompare(b.date))[0] || null
    );
  }, [intl.fixtures, userNation]);

  const groupedFixtures = useMemo(() => {
    const map = new Map<string, NationalFixture[]>();
    compFixtures.forEach((f) => {
      const key = `${f.roundLabel} · ${formatDatePt(f.date)}`;
      if (!map.has(key)) map.set(key, []);
      map.get(key)!.push(f);
    });
    return Array.from(map.entries());
  }, [compFixtures]);

  const myClubPlayers = useMemo(() => {
    if (isUnemployed || !userClub) return [];
    return Object.values(state.players)
      .filter((p) => p.clubId === userClub.id)
      .sort((a, b) => {
        const ac = a.calledUpFor ? 1 : 0;
        const bc = b.calledUpFor ? 1 : 0;
        if (ac !== bc) return bc - ac;
        return b.overall - a.overall;
      });
  }, [state.players, userClub, isUnemployed]);

  const calledUpFromClubCount = myClubPlayers.filter((p) => Boolean(p.calledUpFor)).length;
  const unplayedSelectedCount = compFixtures.filter((f) => !f.played).length;

  const year = state.seasonYear;
  const fifaWindows = [
    { label: `Data FIFA · Março ${year}`, dates: `20–28 Mar ${year}` },
    { label: `Copa América & Eurocopa ${year}`, dates: `08 Jun–04 Jul ${year}` },
    { label: `Data FIFA · Outubro ${year}`, dates: `08–15 Out ${year}` },
    { label: `Copa do Mundo ${year}`, dates: `03 Nov–02 Dez ${year}` },
  ];

  const getVacancyFor = (code: string) => vacancies.find((v) => v.nationCode === code);

  return (
    <div className="space-y-5">
      {/* Header banner */}
      <div className="bg-[#0e1625] border border-slate-800 rounded-lg p-5 flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-4 min-w-0">
          {userNation ? (
            <CountryFlag country={userNation.code} size="lg" />
          ) : (
            <div className="w-12 h-12 rounded-md bg-slate-800/80 border border-slate-700 flex items-center justify-center shrink-0">
              <Globe2 className="w-6 h-6 text-emerald-400" />
            </div>
          )}
          <div className="min-w-0">
            <div className="text-[11px] uppercase tracking-wider text-slate-400 flex items-center gap-2 flex-wrap">
              <span>{intl.activeWindow ? `Janela Ativa: ${intl.windowLabel}` : `Calendário Internacional ${year}`}</span>
              {intl.activeWindow && (
                <span className="text-sky-400 font-semibold">· Convocações em vigor</span>
              )}
            </div>
            <h2 className="font-display text-2xl font-bold text-white leading-tight mt-0.5 truncate">
              {userNation
                ? `Seleção de ${userNation.name} (${userNation.confederation})`
                : 'Seleções & Futebol Internacional'}
            </h2>
            <p className="text-xs text-slate-400 mt-0.5">
              {userNation
                ? `${isUnemployed ? 'Dedicação exclusiva' : `Dupla função: ${userClub?.shortName} + ${userNation.name}`} · ${userNation.squadIds.length}/23 convocados · Força XI ${getAvgXI(userNation.code)}`
                : 'No modelo FM, você só comanda uma seleção se receber um convite oficial na Caixa de Entrada ou for aprovado em uma vaga aberta.'}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-3 flex-wrap">
          {pendingInboxOffers.length > 0 && (
            <button
              onClick={() => onNavigateInbox('inicio')}
              className="inline-flex items-center gap-2 px-3.5 py-2 bg-amber-500/20 hover:bg-amber-500/30 border border-amber-500/45 text-amber-200 text-xs font-semibold rounded-md transition-colors cursor-pointer"
            >
              <Mail className="w-3.5 h-3.5" />
              {pendingInboxOffers.length} convite(s) na Caixa de Entrada
            </button>
          )}
          {userNation && nextNationFixture && (
            <div className="px-3.5 py-2 bg-[#080d17] border border-slate-800 rounded-md text-xs">
              <div className="text-[10px] text-slate-400">Próximo jogo · {formatDatePt(nextNationFixture.date)}</div>
              <div className="flex items-center gap-1.5 mt-0.5 font-semibold text-white">
                <CountryFlag country={nextNationFixture.homeCode} size="sm" />
                <span>{nextNationFixture.homeCode}</span>
                <span className="text-slate-500">×</span>
                <span>{nextNationFixture.awayCode}</span>
                <CountryFlag country={nextNationFixture.awayCode} size="sm" />
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Sub-navigation tabs */}
      <div className="flex items-center gap-1 p-1 bg-[#0e1625] border border-slate-800 rounded-md w-fit max-w-full overflow-x-auto">
        {(
          [
            { id: 'selecao', label: userNation ? `Minha Seleção (${userNation.squadIds.length}/23)` : 'Minha Seleção' },
            { id: 'competicoes', label: 'Competições' },
            { id: 'ranking', label: `Ranking & Vagas (${vacancies.length})` },
            ...(!isUnemployed ? [{ id: 'clube' as IntlTab, label: `Convocados do Clube (${calledUpFromClubCount})` }] : []),
          ] as { id: IntlTab; label: string }[]
        ).map((item) => (
          <button
            key={item.id}
            onClick={() => setTab(item.id)}
            className={`px-3.5 py-1.5 text-xs font-medium rounded transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              tab === item.id
                ? 'bg-emerald-600 text-white'
                : 'text-slate-400 hover:text-white'
            }`}
          >
            {item.label}
          </button>
        ))}
      </div>

      {/* TAB 1: Minha Seleção (ONLY if officially hired/invited) */}
      {tab === 'selecao' && (
        <>
          {!userNation ? (
            <div className="bg-[#0e1625] border border-slate-800 rounded-lg p-10 text-center space-y-4">
              <Shield className="w-10 h-10 text-slate-500 mx-auto" />
              <div>
                <h3 className="font-display text-2xl font-bold text-white">Sem comando de seleção</h3>
                <p className="text-sm text-slate-400 mt-1 max-w-lg mx-auto">
                  Assim como no Football Manager, você só assume uma seleção ao aceitar um <strong className="text-slate-200">convite oficial</strong> na Caixa de Entrada (conquistado com bons resultados pelo clube) ou ao se candidatar a uma <strong className="text-slate-200">vaga aberta</strong> e ser aprovado pela federação.
                </p>
              </div>
              <div className="flex flex-wrap items-center justify-center gap-2.5 pt-2">
                {pendingInboxOffers.length > 0 && (
                  <button
                    onClick={() => onNavigateInbox('inicio')}
                    className="inline-flex items-center gap-2 px-4 py-2 bg-amber-600 hover:bg-amber-500 text-white text-xs font-semibold rounded-md cursor-pointer"
                  >
                    <Mail className="w-3.5 h-3.5" />
                    Ver Convite na Caixa de Entrada
                  </button>
                )}
                <button
                  onClick={() => setTab('ranking')}
                  className="inline-flex items-center gap-2 px-4 py-2 bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-semibold rounded-md cursor-pointer"
                >
                  <Globe2 className="w-3.5 h-3.5" />
                  Ver Vagas Abertas ({vacancies.length})
                </button>
              </div>
            </div>
          ) : (
            <div className="space-y-5">
              {/* Controls bar */}
              <div className="bg-[#0e1625] border border-slate-800 rounded-lg p-4 flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-3 flex-wrap">
                  <div className="text-xs text-slate-400">Formação da seleção</div>
                  <div className="flex items-center gap-1 p-0.5 bg-[#080d17] border border-slate-800 rounded-md">
                    {FORMATIONS.map((fmt) => (
                      <button
                        key={fmt}
                        onClick={() => onUpdateFormation(userNation.code, fmt)}
                        className={`px-2.5 py-1 text-xs font-mono-num rounded transition-colors cursor-pointer ${
                          userNation.formation === fmt
                            ? 'bg-emerald-600 text-white font-semibold'
                            : 'text-slate-400 hover:text-white'
                        }`}
                      >
                        {fmt}
                      </button>
                    ))}
                  </div>
                </div>
                <div className="flex items-center gap-2 flex-wrap">
                  <button
                    onClick={() => onAutoPick(userNation.code)}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-medium rounded-md cursor-pointer"
                  >
                    <Sparkles className="w-3.5 h-3.5 text-amber-400" />
                    Auto-Convocar 23
                  </button>
                  {confirmResign ? (
                    <div className="flex items-center gap-1.5">
                      <button
                        onClick={() => {
                          onResignJob();
                          setConfirmResign(false);
                          setTab('ranking');
                        }}
                        className="px-3 py-1.5 bg-rose-600 hover:bg-rose-500 text-white text-xs font-semibold rounded-md cursor-pointer"
                      >
                        Confirmar Saída
                      </button>
                      <button
                        onClick={() => setConfirmResign(false)}
                        className="px-2.5 py-1.5 bg-slate-800 text-slate-300 text-xs rounded-md cursor-pointer"
                      >
                        Cancelar
                      </button>
                    </div>
                  ) : (
                    <button
                      onClick={() => setConfirmResign(true)}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-rose-500/12 hover:bg-rose-500/22 border border-rose-500/30 text-rose-300 text-xs font-medium rounded-md cursor-pointer"
                    >
                      <LogOut className="w-3.5 h-3.5" />
                      Deixar Seleção
                    </button>
                  )}
                </div>
              </div>

              <div className="grid grid-cols-1 xl:grid-cols-12 gap-5 items-start">
                {/* Current 23-man list */}
                <section className="xl:col-span-6 bg-[#0e1625] border border-slate-800 rounded-lg overflow-hidden">
                  <div className="px-5 py-3 border-b border-slate-800 flex items-center justify-between">
                    <h3 className="font-display text-lg font-bold text-white">
                      Convocação Oficial ({userNation.squadIds.length}/23)
                    </h3>
                    <span className="font-mono-num text-xs text-emerald-400">
                      XI titular: {userNation.startingXI.length}/11
                    </span>
                  </div>
                  <div className="max-h-[540px] overflow-y-auto divide-y divide-slate-800/60">
                    {userNation.squadIds
                      .map((id) => state.players[id])
                      .filter(Boolean)
                      .sort((a, b) => {
                        const aXI = userNation.startingXI.includes(a.id) ? 1 : 0;
                        const bXI = userNation.startingXI.includes(b.id) ? 1 : 0;
                        if (aXI !== bXI) return bXI - aXI;
                        return b.overall - a.overall;
                      })
                      .map((p) => {
                        const isStarter = userNation.startingXI.includes(p.id);
                        const c = state.clubs[p.clubId];
                        return (
                          <div
                            key={p.id}
                            className={`px-4 py-2.5 flex items-center justify-between gap-3 ${
                              isStarter ? 'bg-emerald-600/8' : 'hover:bg-slate-800/35'
                            }`}
                          >
                            <div
                              onClick={() => onSelectPlayer(p)}
                              className="flex items-center gap-3 min-w-0 cursor-pointer flex-1"
                            >
                              <span
                                className={`font-mono-num text-[11px] font-bold w-8 ${getPositionColorClass(
                                  p.position
                                )}`}
                              >
                                {p.position}
                              </span>
                              <div className="min-w-0 flex-1">
                                <div className="flex items-center gap-2">
                                  <span className="text-xs font-semibold text-white truncate hover:text-emerald-300">
                                    {p.name}
                                  </span>
                                  {isStarter && (
                                    <span className="text-[10px] font-mono-num text-emerald-400 font-semibold">
                                      TIT
                                    </span>
                                  )}
                                  {p.injuryDays > 0 && (
                                    <span className="text-[10px] text-rose-400 font-medium">
                                      DM {p.injuryDays}d
                                    </span>
                                  )}
                                </div>
                                <div className="flex items-center gap-1.5 text-[11px] text-slate-400">
                                  {c && (
                                    <ClubCrest
                                      clubId={c.id}
                                      size={13}
                                      primaryColor={c.primaryColor}
                                      secondaryColor={c.secondaryColor}
                                      accentColor={c.accentColor}
                                      abbr={c.abbr}
                                      pattern={c.crestPattern}
                                    />
                                  )}
                                  <span className="truncate">{c?.shortName || 'Livre'}</span>
                                  <span>·</span>
                                  <span className="font-mono-num">{p.age}a</span>
                                  <span>·</span>
                                  <span
                                    className={`font-mono-num ${
                                      p.condition >= 85
                                        ? 'text-emerald-400'
                                        : p.condition >= 70
                                        ? 'text-amber-300'
                                        : 'text-rose-400'
                                    }`}
                                  >
                                    {Math.round(p.condition)}%
                                  </span>
                                </div>
                              </div>
                            </div>
                            <div className="flex items-center gap-3 shrink-0">
                              <span className={`font-mono-num text-sm font-bold ${getOverallColorClass(p.overall)}`}>
                                {p.overall}
                              </span>
                              <button
                                onClick={() => onToggleCallUp(userNation.code, p.id)}
                                className="p-1.5 rounded bg-slate-800 hover:bg-rose-600/80 text-slate-400 hover:text-white transition-colors cursor-pointer"
                                title="Desconvocar jogador"
                              >
                                <UserMinus className="w-3.5 h-3.5" />
                              </button>
                            </div>
                          </div>
                        );
                      })}
                  </div>
                </section>

                {/* Eligible players pool */}
                <section className="xl:col-span-6 bg-[#0e1625] border border-slate-800 rounded-lg overflow-hidden">
                  <div className="px-5 py-3 border-b border-slate-800 space-y-2.5">
                    <div className="flex items-center justify-between gap-2">
                      <h3 className="font-display text-lg font-bold text-white">
                        Pool Nacional ({eligiblePool.length})
                      </h3>
                      <div className="flex items-center gap-1 p-0.5 bg-[#080d17] border border-slate-800 rounded-md">
                        {(['TODAS', 'GOL', 'DEF', 'MEI', 'ATA'] as PosFilter[]).map((pf) => (
                          <button
                            key={pf}
                            onClick={() => setPosFilter(pf)}
                            className={`px-2 py-0.5 text-[10px] font-medium rounded cursor-pointer ${
                              posFilter === pf ? 'bg-emerald-600 text-white' : 'text-slate-400 hover:text-white'
                            }`}
                          >
                            {pf}
                          </button>
                        ))}
                      </div>
                    </div>
                    <div className="relative">
                      <Search className="w-3.5 h-3.5 text-slate-500 absolute left-3 top-1/2 -translate-y-1/2" />
                      <input
                        type="text"
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                        placeholder="Buscar por nome ou clube..."
                        className="w-full pl-8 pr-8 py-1.5 bg-[#080d17] border border-slate-700 rounded-md text-xs text-slate-100 placeholder:text-slate-500 focus:outline-none focus:border-emerald-500"
                      />
                      {search && (
                        <button
                          onClick={() => setSearch('')}
                          aria-label="Limpar busca"
                          className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-500 hover:text-slate-200 cursor-pointer"
                        >
                          <X className="w-3.5 h-3.5" />
                        </button>
                      )}
                    </div>
                  </div>
                  <div className="max-h-[480px] overflow-y-auto divide-y divide-slate-800/60">
                    {eligiblePool.length === 0 && (
                      <div className="p-6 text-center text-xs text-slate-500">
                        Nenhum jogador elegível encontrado para este filtro.
                      </div>
                    )}
                    {eligiblePool.slice(0, 80).map((p) => {
                      const inSquad = userNation.squadIds.includes(p.id);
                      const full = userNation.squadIds.length >= 23;
                      const c = state.clubs[p.clubId];
                      return (
                        <div
                          key={p.id}
                          className="px-4 py-2.5 flex items-center justify-between gap-3 hover:bg-slate-800/35"
                        >
                          <div
                            onClick={() => onSelectPlayer(p)}
                            className="flex items-center gap-3 min-w-0 cursor-pointer flex-1"
                          >
                            <span
                              className={`font-mono-num text-[11px] font-bold w-8 ${getPositionColorClass(
                                p.position
                              )}`}
                            >
                              {p.position}
                            </span>
                            <div className="min-w-0 flex-1">
                              <div className="flex items-center gap-2">
                                <span className="text-xs font-semibold text-white truncate hover:text-emerald-300">
                                  {p.name}
                                </span>
                                {p.injuryDays > 0 && (
                                  <span className="text-[10px] text-rose-400">DM {p.injuryDays}d</span>
                                )}
                              </div>
                              <div className="text-[11px] text-slate-400 truncate">
                                {c?.shortName || 'Livre'} · {p.age}a · Pot {p.potential}
                              </div>
                            </div>
                          </div>
                          <div className="flex items-center gap-3 shrink-0">
                            <span className={`font-mono-num text-sm font-bold ${getOverallColorClass(p.overall)}`}>
                              {p.overall}
                            </span>
                            <button
                              onClick={() => onToggleCallUp(userNation.code, p.id)}
                              disabled={!inSquad && full}
                              className={`inline-flex items-center gap-1 px-2.5 py-1 rounded text-[11px] font-medium transition-colors ${
                                inSquad
                                  ? 'bg-emerald-600/20 border border-emerald-500/40 text-emerald-300 cursor-pointer'
                                  : full
                                  ? 'bg-slate-800/50 text-slate-600 cursor-not-allowed'
                                  : 'bg-slate-800 hover:bg-emerald-600 text-slate-200 hover:text-white cursor-pointer'
                              }`}
                            >
                              {inSquad ? (
                                <>
                                  <UserCheck className="w-3 h-3" />
                                  Convocado
                                </>
                              ) : (
                                <>
                                  <UserPlus className="w-3 h-3" />
                                  Convocar
                                </>
                              )}
                            </button>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </section>
              </div>
            </div>
          )}
        </>
      )}

      {/* TAB 2: International Competitions (advances strictly with calendar) */}
      {tab === 'competicoes' && (
        <div className="space-y-5">
          <div className="bg-[#0e1625] border border-slate-800 rounded-lg p-4 flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-1.5 flex-wrap">
              {COMP_IDS.map((cid) => (
                <button
                  key={cid}
                  onClick={() => setSelectedComp(cid)}
                  className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors cursor-pointer ${
                    selectedComp === cid
                      ? 'bg-emerald-600 text-white'
                      : 'bg-[#080d17] text-slate-400 hover:text-white border border-slate-800'
                  }`}
                >
                  {NATIONAL_COMP_META[cid].shortName}
                </button>
              ))}
            </div>
            <div className="text-xs text-slate-400">
              {unplayedSelectedCount > 0
                ? `${unplayedSelectedCount} partida(s) programada(s) no calendário`
                : 'Competição encerrada'}
            </div>
          </div>

          <div className="bg-[#0e1625] border border-slate-800 rounded-lg px-5 py-3 flex flex-wrap items-center justify-between gap-3">
            <div>
              <h3 className="font-display text-lg font-bold text-white">
                {selectedComp === 'data_fifa'
                  ? NATIONAL_COMP_META[selectedComp].name
                  : `${NATIONAL_COMP_META[selectedComp].shortName} ${year}`}
              </h3>
              <p className="text-xs text-slate-400">{NATIONAL_COMP_META[selectedComp].desc}</p>
            </div>
            {compChampion && (
              <div className="flex items-center gap-2.5 px-3.5 py-2 bg-amber-500/12 border border-amber-500/40 rounded-md">
                <Award className="w-4 h-4 text-amber-400" />
                <CountryFlag country={compChampion.nationCode} size="sm" />
                <span className="text-xs font-semibold text-amber-200">
                  Campeão: {NATION_BY_CODE[compChampion.nationCode]?.name}
                </span>
              </div>
            )}
          </div>

          {compGroups.length > 0 && (
            <div className={`grid grid-cols-1 ${compGroups.length > 1 ? 'md:grid-cols-2' : ''} gap-4`}>
              {compGroups.map((grp) => {
                const rows = calculateNationalStandings(intl, selectedComp, grp);
                return (
                  <div key={grp} className="bg-[#0e1625] border border-slate-800 rounded-lg overflow-hidden">
                    <div className="px-4 py-2.5 border-b border-slate-800 bg-[#0b1220] text-xs font-semibold text-slate-200">
                      {grp === 'U' ? 'Classificação Geral (2 primeiros vão à Final)' : `Grupo ${grp} (2 primeiros avançam)`}
                    </div>
                    <table className="w-full text-xs">
                      <thead>
                        <tr className="text-slate-400 border-b border-slate-800/70">
                          <th className="py-2 pl-3 text-left font-medium w-7">#</th>
                          <th className="py-2 text-left font-medium">Seleção</th>
                          <th className="py-2 text-right font-medium">J</th>
                          <th className="py-2 text-right font-medium">V</th>
                          <th className="py-2 text-right font-medium">E</th>
                          <th className="py-2 text-right font-medium">D</th>
                          <th className="py-2 text-right font-medium">SG</th>
                          <th className="py-2 pr-3 text-right font-medium">Pts</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-800/50">
                        {rows.map((r, i) => {
                          const isMine = r.code === intl.userNationCode;
                          const q = i < 2;
                          return (
                            <tr
                              key={r.code}
                              className={isMine ? 'bg-emerald-600/12' : 'hover:bg-slate-800/30'}
                            >
                              <td className={`py-2 pl-3 font-mono-num ${q ? 'text-emerald-400 font-bold' : 'text-slate-500'}`}>
                                {i + 1}
                              </td>
                              <td className="py-2">
                                <div className="flex items-center gap-2">
                                  <CountryFlag country={r.code} size="sm" />
                                  <span className={isMine ? 'text-emerald-300 font-semibold' : 'text-slate-200'}>
                                    {NATION_BY_CODE[r.code]?.name || r.code}
                                  </span>
                                </div>
                              </td>
                              <td className="py-2 text-right font-mono-num text-slate-400">{r.played}</td>
                              <td className="py-2 text-right font-mono-num text-slate-400">{r.won}</td>
                              <td className="py-2 text-right font-mono-num text-slate-400">{r.drawn}</td>
                              <td className="py-2 text-right font-mono-num text-slate-400">{r.lost}</td>
                              <td className="py-2 text-right font-mono-num text-slate-400">
                                {r.gd > 0 ? `+${r.gd}` : r.gd}
                              </td>
                              <td className="py-2 pr-3 text-right font-mono-num font-bold text-white">
                                {r.pts}
                              </td>
                            </tr>
                          );
                        })}
                      </tbody>
                    </table>
                  </div>
                );
              })}
            </div>
          )}

          <div className="space-y-3">
            {groupedFixtures.map(([header, matches]) => (
              <div key={header} className="bg-[#0e1625] border border-slate-800 rounded-lg overflow-hidden">
                <div className="px-4 py-2 bg-[#0b1220] border-b border-slate-800 text-[11px] font-semibold text-slate-400">
                  {header}
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 divide-y md:divide-y-0 md:gap-px bg-slate-800/60">
                  {matches.map((f) => {
                    const isMine =
                      f.homeCode === intl.userNationCode || f.awayCode === intl.userNationCode;
                    return (
                      <div
                        key={f.id}
                        className={`p-3.5 ${isMine ? 'bg-[#122033]' : 'bg-[#0e1625]'}`}
                      >
                        <div className="flex items-center justify-between gap-2 text-xs">
                          <div className="flex items-center gap-2 flex-1 min-w-0 justify-end">
                            <span className="truncate font-medium text-slate-100">
                              {NATION_BY_CODE[f.homeCode]?.name || f.homeCode}
                            </span>
                            <CountryFlag country={f.homeCode} size="sm" />
                          </div>
                          <div className="px-2.5 py-1 bg-[#080d17] border border-slate-800 rounded font-mono-num font-bold text-white text-xs shrink-0 min-w-[54px] text-center">
                            {f.played ? `${f.homeGoals} × ${f.awayGoals}` : '×'}
                          </div>
                          <div className="flex items-center gap-2 flex-1 min-w-0">
                            <CountryFlag country={f.awayCode} size="sm" />
                            <span className="truncate font-medium text-slate-100">
                              {NATION_BY_CODE[f.awayCode]?.name || f.awayCode}
                            </span>
                          </div>
                        </div>
                        {f.penaltyWinnerCode && (
                          <div className="text-center text-[10px] text-amber-300 mt-1">
                            Pênaltis: vitória de {NATION_BY_CODE[f.penaltyWinnerCode]?.name}
                          </div>
                        )}
                        {f.played && f.scorers && f.scorers.length > 0 && (
                          <div className="text-[10px] text-slate-500 text-center mt-1.5 truncate">
                            {f.scorers.map((s) => `${s.playerName} ${s.minute}'`).join(' · ')}
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* TAB 3: Ranking FIFA & Strictly FM Vacancies */}
      {tab === 'ranking' && (
        <div className="grid grid-cols-1 xl:grid-cols-12 gap-5 items-start">
          <section className="xl:col-span-8 bg-[#0e1625] border border-slate-800 rounded-lg overflow-hidden">
            <div className="px-5 py-3.5 border-b border-slate-800 flex flex-wrap items-center justify-between gap-3">
              <div>
                <h3 className="font-display text-lg font-bold text-white">Ranking Mundial FIFA</h3>
                <div className="text-xs text-slate-400">
                  Apenas seleções com cargo vago aceitam candidatura; demais exigem convite da federação.
                </div>
              </div>
              <div className="flex items-center gap-1 p-0.5 bg-[#080d17] border border-slate-800 rounded-md">
                {(['TODAS', 'CONMEBOL', 'UEFA'] as const).map((c) => (
                  <button
                    key={c}
                    onClick={() => setConfFilter(c)}
                    className={`px-2.5 py-1 text-[11px] font-medium rounded transition-colors cursor-pointer ${
                      confFilter === c ? 'bg-emerald-600 text-white' : 'text-slate-400 hover:text-white'
                    }`}
                  >
                    {c === 'TODAS' ? 'Todas' : c}
                  </button>
                ))}
              </div>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-xs">
                <thead>
                  <tr className="text-slate-400 border-b border-slate-800/80 bg-[#0b1220]">
                    <th className="py-2.5 pl-4 text-left font-medium w-10">#</th>
                    <th className="py-2.5 text-left font-medium">Seleção</th>
                    <th className="py-2.5 text-left font-medium">Conf.</th>
                    <th className="py-2.5 text-left font-medium">Treinador</th>
                    <th className="py-2.5 text-right font-medium">XI OVR</th>
                    <th className="py-2.5 text-right font-medium">Pts FIFA</th>
                    <th className="py-2.5 pr-4 text-right font-medium">Situação</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-800/60">
                  {rankedTeams.map((team, idx) => {
                    const isMine = intl.userNationCode === team.code;
                    const vac = getVacancyFor(team.code);
                    const hasInvite = pendingInboxOffers.some(
                      (m) => m.action?.type === 'national_offer' && m.action.nationCode === team.code
                    );
                    const avgOvr = getAvgXI(team.code);
                    return (
                      <tr
                        key={team.code}
                        className={isMine ? 'bg-emerald-600/12' : 'hover:bg-slate-800/35'}
                      >
                        <td className="py-2.5 pl-4 font-mono-num text-slate-400">{idx + 1}</td>
                        <td className="py-2.5">
                          <div className="flex items-center gap-2.5">
                            <CountryFlag country={team.code} size="md" />
                            <div>
                              <div className={`font-semibold ${isMine ? 'text-emerald-300' : 'text-white'}`}>
                                {team.name}
                              </div>
                              <div className="font-mono-num text-[10px] text-slate-500">
                                {team.code} · {team.squadIds.length} convocados
                              </div>
                            </div>
                          </div>
                        </td>
                        <td className="py-2.5 text-slate-400">{team.confederation}</td>
                        <td className={`py-2.5 ${vac ? 'text-amber-300 font-medium' : 'text-slate-300'}`}>
                          {vac ? 'Cargo Vago' : team.coachName}
                        </td>
                        <td className={`py-2.5 text-right font-mono-num font-bold ${getOverallColorClass(avgOvr)}`}>
                          {avgOvr}
                        </td>
                        <td className="py-2.5 text-right font-mono-num text-white font-semibold">
                          {team.fifaPoints}
                        </td>
                        <td className="py-2.5 pr-4 text-right">
                          {isMine ? (
                            <button
                              onClick={() => setTab('selecao')}
                              className="inline-flex items-center gap-1 px-2.5 py-1 bg-emerald-600/25 border border-emerald-500/40 text-emerald-300 text-[11px] font-semibold rounded cursor-pointer"
                            >
                              <UserCheck className="w-3 h-3" />
                              No Comando
                            </button>
                          ) : hasInvite ? (
                            <button
                              onClick={() => onNavigateInbox('inicio')}
                              className="inline-flex items-center gap-1 px-2.5 py-1 bg-amber-600 hover:bg-amber-500 text-white text-[11px] font-semibold rounded cursor-pointer"
                            >
                              <Mail className="w-3 h-3" />
                              Ver Convite
                            </button>
                          ) : vac ? (
                            vac.applied && vac.decision === 'pending' ? (
                              <span className="inline-flex items-center gap-1 text-[11px] text-amber-300">
                                <Clock className="w-3 h-3" />
                                Em análise
                              </span>
                            ) : vac.decision === 'rejected' ? (
                              <span className="text-[11px] text-rose-400">Recusado</span>
                            ) : (
                              <button
                                onClick={() => onApplyVacancy(team.code)}
                                className="inline-flex items-center gap-1 px-2.5 py-1 bg-slate-800 hover:bg-emerald-600 text-slate-100 hover:text-white text-[11px] font-medium rounded transition-colors cursor-pointer"
                              >
                                <Send className="w-3 h-3" />
                                Candidatar-se
                              </button>
                            )
                          ) : (
                            <span className="inline-flex items-center gap-1 text-[11px] text-slate-500">
                              <Lock className="w-3 h-3" />
                              Ocupado
                            </span>
                          )}
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </section>

          <aside className="xl:col-span-4 space-y-5">
            <div className="bg-[#0e1625] border border-slate-800 rounded-lg p-5">
              <div className="flex items-center gap-2 pb-3 border-b border-slate-800">
                <Award className="w-4 h-4 text-amber-400" />
                <h3 className="font-display text-base font-bold text-white">Galeria de Campeões</h3>
              </div>
              {intl.champions.length === 0 ? (
                <p className="text-xs text-slate-400 mt-3 leading-relaxed">
                  Nenhum torneio internacional encerrado ainda. Os títulos aparecem automaticamente conforme o calendário avança.
                </p>
              ) : (
                <div className="mt-3 space-y-2.5">
                  {intl.champions.map((ch) => (
                    <div
                      key={`${ch.competition}_${ch.year}`}
                      className="flex items-center justify-between gap-3 p-2.5 bg-[#080d17] border border-slate-800 rounded-md"
                    >
                      <div className="flex items-center gap-2.5">
                        <CountryFlag country={ch.nationCode} size="md" />
                        <div>
                          <div className="text-xs font-semibold text-white">
                            {NATION_BY_CODE[ch.nationCode]?.name || ch.nationCode}
                          </div>
                          <div className="text-[11px] text-slate-400">
                            {NATIONAL_COMP_META[ch.competition].shortName} {ch.year}
                          </div>
                        </div>
                      </div>
                      <Award className="w-4 h-4 text-amber-400 shrink-0" />
                    </div>
                  ))}
                </div>
              )}
            </div>

            <div className="bg-[#0e1625] border border-slate-800 rounded-lg p-5">
              <div className="flex items-center gap-2 pb-3 border-b border-slate-800">
                <Calendar className="w-4 h-4 text-sky-400" />
                <h3 className="font-display text-base font-bold text-white">Janelas Data FIFA {year}</h3>
              </div>
              <div className="mt-3 space-y-2.5">
                {fifaWindows.map((w) => {
                  const isActive = intl.activeWindow && intl.windowLabel === w.label;
                  return (
                    <div
                      key={w.label}
                      className={`p-2.5 rounded-md border text-xs ${
                        isActive
                          ? 'bg-sky-500/12 border-sky-500/40 text-sky-200'
                          : 'bg-[#080d17] border-slate-800 text-slate-300'
                      }`}
                    >
                      <div className="font-semibold">{w.label}</div>
                      <div className="font-mono-num text-[11px] text-slate-400 mt-0.5">{w.dates}</div>
                    </div>
                  );
                })}
              </div>
            </div>
          </aside>
        </div>
      )}

      {/* TAB 4: User club call-ups */}
      {tab === 'clube' && !isUnemployed && userClub && (
        <section className="bg-[#0e1625] border border-slate-800 rounded-lg overflow-hidden">
          <div className="px-5 py-3.5 border-b border-slate-800 flex flex-wrap items-center justify-between gap-2">
            <div>
              <h3 className="font-display text-lg font-bold text-white">
                Convocados & Elegíveis — {userClub.shortName}
              </h3>
              <p className="text-xs text-slate-400">
                {intl.activeWindow
                  ? `${calledUpFromClubCount} atleta(s) do seu elenco estão servindo seleções em ${intl.windowLabel}.`
                  : 'Fora de janela Data FIFA: jogadores do seu elenco e suas respectivas seleções reais.'}
              </p>
            </div>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-xs">
              <thead>
                <tr className="text-slate-400 border-b border-slate-800/80 bg-[#0b1220]">
                  <th className="py-2.5 pl-4 text-left font-medium">Pos</th>
                  <th className="py-2.5 text-left font-medium">Jogador</th>
                  <th className="py-2.5 text-left font-medium">Nacionalidade / Seleção</th>
                  <th className="py-2.5 text-right font-medium">Idade</th>
                  <th className="py-2.5 text-right font-medium">OVR</th>
                  <th className="py-2.5 pr-4 text-right font-medium">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800/60">
                {myClubPlayers.map((p) => {
                  const nCode = getPlayerEligibleNationCode(p);
                  return (
                    <tr
                      key={p.id}
                      onClick={() => onSelectPlayer(p)}
                      className="hover:bg-slate-800/35 cursor-pointer"
                    >
                      <td className={`py-2.5 pl-4 font-mono-num font-bold ${getPositionColorClass(p.position)}`}>
                        {p.position}
                      </td>
                      <td className="py-2.5 font-semibold text-white">{p.name}</td>
                      <td className="py-2.5">
                        <div className="flex items-center gap-2 text-slate-300">
                          {nCode && <CountryFlag country={nCode} size="sm" />}
                          <span>{nCode ? NATION_BY_CODE[nCode]?.name : p.nationality}</span>
                        </div>
                      </td>
                      <td className="py-2.5 text-right font-mono-num text-slate-400">{p.age}</td>
                      <td className={`py-2.5 text-right font-mono-num font-bold ${getOverallColorClass(p.overall)}`}>
                        {p.overall}
                      </td>
                      <td className="py-2.5 pr-4 text-right">
                        {p.calledUpFor ? (
                          <span className="text-[11px] font-semibold text-sky-400">
                            Convocado · {p.calledUpFor}
                          </span>
                        ) : p.injuryDays > 0 ? (
                          <span className="text-[11px] font-medium text-rose-400">
                            DM · {p.injuryDays}d
                          </span>
                        ) : p.suspendedMatches > 0 ? (
                          <span className="text-[11px] font-medium text-amber-300">
                            Susp. ({p.suspendedMatches})
                          </span>
                        ) : (
                          <span className="text-[11px] text-slate-500">No clube</span>
                        )}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </section>
      )}
    </div>
  );
};
