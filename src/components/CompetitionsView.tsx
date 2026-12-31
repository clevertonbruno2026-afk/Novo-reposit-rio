import React, { useState } from 'react';
import { LEAGUES, STATE_COMPETITIONS } from '../data/clubs';
import { CompetitionType, Fixture, LeagueId, SaveState, StandingRow, StateCompId } from '../types/fm';
import {
  calculateStandings,
  CUP_META,
  getTopAssists,
  getTopCleanSheets,
  getTopScorers,
  isNationalSeasonFinished,
} from '../engine/season';
import { ClubCrest } from './ClubCrest';
import { ArrowRight, Trophy } from 'lucide-react';

interface CompetitionsViewProps {
  state: SaveState;
  onStartNextSeason: () => void;
}

const BRAZIL_LEAGUES: LeagueId[] = ['brasileirao', 'serie_b', 'serie_c', 'serie_d'];
const BRAZIL_CUPS: CompetitionType[] = ['supercopa_brasil', 'copa_brasil'];
const INTL_LEAGUES: LeagueId[] = Object.values(LEAGUES)
  .filter((league) => league.continent === 'america_sul' || league.continent === 'europa')
  .map((league) => league.id);
const INTL_CUPS: CompetitionType[] = ['libertadores', 'sulamericana', 'champions_league', 'copa_mundial'];
const INTL_COMPS: CompetitionType[] = [...INTL_LEAGUES, ...INTL_CUPS];
const STATE_IDS: StateCompId[] = [
  'paulistao',
  'carioca',
  'mineiro',
  'gaucho',
  'paranaense',
  'catarinense',
  'pernambucano',
  'cearense',
  'baiano',
  'goiano',
  'paraense',
  'alagoano',
  'potiguar',
  'paraibano',
  'maranhense',
  'sergipano',
  'amazonense',
  'matogrossense',
  'candango',
  'capixaba',
  'piauiense',
  'sulmatogrossense',
  'acreano',
];

export const CompetitionsView: React.FC<CompetitionsViewProps> = ({ state, onStartNextSeason }) => {
  const userClub = state.clubs[state.manager.clubId];
  const initialCategory =
    userClub.leagueId === 'estadual'
      ? 'estaduais'
      : BRAZIL_LEAGUES.includes(userClub.leagueId)
      ? 'nacionais'
      : 'internacional';
  const initialComp: CompetitionType =
    userClub.leagueId === 'estadual' && userClub.stateCompId
      ? userClub.stateCompId
      : userClub.leagueId;
  const [category, setCategory] = useState<'nacionais' | 'estaduais' | 'internacional'>(initialCategory);
  const [comp, setComp] = useState<CompetitionType>(initialComp);
  const [section, setSection] = useState<'tabela' | 'artilharia' | 'assistencias' | 'goleiros'>('tabela');
  const [serieCPhase, setSerieCPhase] = useState<'fase1' | 'quadrangular' | 'final'>('fase1');
  const [onlyMyClubStats, setOnlyMyClubStats] = useState(false);

  const seasonFinished = isNationalSeasonFinished(state);

  const handleCategorySwitch = (cat: 'nacionais' | 'estaduais' | 'internacional') => {
    setCategory(cat);
    setSection('tabela');
    if (cat === 'nacionais') {
      setComp(BRAZIL_LEAGUES.includes(userClub.leagueId) ? userClub.leagueId : 'brasileirao');
    } else if (cat === 'estaduais') {
      setComp(userClub.stateCompId && STATE_IDS.includes(userClub.stateCompId) ? userClub.stateCompId : 'paulistao');
    } else {
      setComp(INTL_COMPS.includes(userClub.leagueId) ? userClub.leagueId : 'libertadores');
    }
  };

  const renderCrest = (clubId: string, size = 20) => {
    const c = state.clubs[clubId];
    return (
      <ClubCrest
        clubId={clubId}
        size={size}
        primaryColor={c?.primaryColor}
        secondaryColor={c?.secondaryColor}
        accentColor={c?.accentColor}
        abbr={c?.abbr}
        pattern={c?.crestPattern}
      />
    );
  };

  const getRowZoneColor = (index: number, total: number, compId: CompetitionType, stage?: string): string => {
    if (compId === 'brasileirao') {
      if (index < 6) return 'text-emerald-400 font-bold';
      if (index < 12) return 'text-sky-400 font-semibold';
      if (index >= total - 4 && total >= 12) return 'text-rose-400 font-semibold';
    } else if (compId === 'serie_b') {
      if (index < 4) return 'text-emerald-400 font-bold';
      if (index >= total - 4 && total >= 12) return 'text-rose-400 font-semibold';
    } else if (compId === 'serie_c') {
      if (stage === 'quadrangular') {
        if (index < 2) return 'text-emerald-400 font-bold';
      } else {
        if (index < 8) return 'text-sky-400 font-semibold';
        const relCount = state.seasonYear === 2027 ? 2 : 4;
        if (index >= total - relCount && total >= 12) return 'text-rose-400 font-semibold';
      }
    } else if (compId === 'serie_d') {
      if (index < 4) return 'text-emerald-400 font-bold';
    } else if (compId === 'libertadores' || compId === 'champions_league') {
      if (index < 2) return 'text-emerald-400 font-bold';
    } else if (compId === 'paulistao') {
      if (index < 8) return 'text-emerald-400 font-bold';
      if (index >= total - 2 && total >= 12) return 'text-rose-400 font-semibold';
    } else if (compId === 'piauiense' || compId === 'sulmatogrossense' || compId === 'acreano') {
      if (index < 2) return 'text-emerald-400 font-bold';
    } else if (compId in STATE_COMPETITIONS) {
      if (index < 4) return 'text-emerald-400 font-bold';
    } else if (index === 0) {
      return 'text-amber-300 font-bold';
    } else if (index < 4) {
      return 'text-emerald-400 font-semibold';
    }
    return 'text-slate-400';
  };

  const renderStandingsTable = (rows: StandingRow[], compId: CompetitionType, title?: string, stage?: string) => (
    <div className="bg-[#0e1625] border border-slate-800 rounded-lg overflow-x-auto">
      {title && (
        <div className="px-4 py-2.5 border-b border-slate-800 bg-[#0b1220] flex items-center justify-between">
          <h4 className="font-display text-base font-bold text-white">{title}</h4>
          <span className="text-[11px] text-slate-400">{rows.length} clubes</span>
        </div>
      )}
      <table className="w-full text-xs whitespace-nowrap">
        <thead>
          <tr className="text-[11px] text-slate-400 border-b border-slate-800 bg-[#0b1220]/70">
            <th className="py-2.5 pl-4 text-left font-medium w-9">#</th>
            <th className="py-2.5 px-2 text-left font-medium">Clube</th>
            <th className="py-2.5 px-2 text-right font-medium">PTS</th>
            <th className="py-2.5 px-2 text-right font-medium">J</th>
            <th className="py-2.5 px-2 text-right font-medium">V</th>
            <th className="py-2.5 px-2 text-right font-medium">E</th>
            <th className="py-2.5 px-2 text-right font-medium">D</th>
            <th className="py-2.5 px-2 text-right font-medium">GP</th>
            <th className="py-2.5 px-2 text-right font-medium">GC</th>
            <th className="py-2.5 px-2 text-right font-medium">SG</th>
            {!title && <th className="py-2.5 pr-4 text-right font-medium">Últimos 5</th>}
          </tr>
        </thead>
        <tbody className="divide-y divide-slate-800/60">
          {rows.map((r, idx) => {
            const c = state.clubs[r.clubId];
            const isMe = r.clubId === userClub.id;
            const zoneCls = getRowZoneColor(idx, rows.length, compId, stage);
            return (
              <tr key={r.clubId} className={isMe ? 'bg-emerald-600/15' : 'hover:bg-[#152238]/60'}>
                <td className={`py-2.5 pl-4 font-mono-num ${zoneCls}`}>{idx + 1}</td>
                <td className="py-2.5 px-2">
                  <div className="flex items-center gap-2.5">
                    {renderCrest(r.clubId, 20)}
                    <span className={isMe ? 'font-semibold text-emerald-300' : 'text-slate-100 font-medium'}>
                      {title ? c?.shortName : c?.name}
                    </span>
                    {c?.state && !title && (
                      <span className="text-[10px] text-slate-500 font-mono-num">{c.state}</span>
                    )}
                  </div>
                </td>
                <td className="py-2.5 px-2 text-right font-mono-num font-bold text-white">{r.points}</td>
                <td className="py-2.5 px-2 text-right font-mono-num text-slate-300">{r.played}</td>
                <td className="py-2.5 px-2 text-right font-mono-num text-emerald-400">{r.won}</td>
                <td className="py-2.5 px-2 text-right font-mono-num text-amber-300">{r.drawn}</td>
                <td className="py-2.5 px-2 text-right font-mono-num text-rose-400">{r.lost}</td>
                <td className="py-2.5 px-2 text-right font-mono-num text-slate-300">{r.goalsFor}</td>
                <td className="py-2.5 px-2 text-right font-mono-num text-slate-300">{r.goalsAgainst}</td>
                <td className="py-2.5 px-2 text-right font-mono-num text-slate-200">
                  {r.goalDiff > 0 ? `+${r.goalDiff}` : r.goalDiff}
                </td>
                {!title && (
                  <td className="py-2.5 pr-4 text-right">
                    <div className="inline-flex items-center gap-1">
                      {r.form.length === 0 ? (
                        <span className="text-slate-500">-</span>
                      ) : (
                        r.form.map((res, i) => (
                          <span
                            key={i}
                            className={`w-4 h-4 rounded-sm font-mono-num text-[10px] font-bold flex items-center justify-center ${
                              res === 'V'
                                ? 'bg-emerald-600/30 text-emerald-300'
                                : res === 'E'
                                ? 'bg-amber-600/30 text-amber-300'
                                : 'bg-rose-600/30 text-rose-300'
                            }`}
                          >
                            {res}
                          </span>
                        ))
                      )}
                    </div>
                  </td>
                )}
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );

  const renderKnockoutCards = (matches: Fixture[], heading: string) => {
    const grouped = new Map<string, Fixture[]>();
    matches.forEach((m) => {
      const list = grouped.get(m.roundLabel) || [];
      list.push(m);
      grouped.set(m.roundLabel, list);
    });
    const entries = Array.from(grouped.entries());

    return (
      <div className="bg-[#0e1625] border border-slate-800 rounded-lg p-4 space-y-4">
        <h4 className="font-display text-lg font-bold text-amber-300 pb-2 border-b border-slate-800">
          {heading}
        </h4>
        {entries.length === 0 ? (
          <div className="text-xs text-slate-400 py-4 text-center">
            O mata-mata será definido automaticamente ao término da fase classificatória.
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
            {entries.map(([label, list]) => (
              <div key={label} className="space-y-2.5">
                <div className="text-xs font-semibold text-slate-300">{label}</div>
                {list.map((m) => {
                  const h = state.clubs[m.homeClubId];
                  const a = state.clubs[m.awayClubId];
                  const isMine = m.homeClubId === userClub.id || m.awayClubId === userClub.id;
                  return (
                    <div
                      key={m.id}
                      className={`p-3 rounded-md border text-xs space-y-2 ${
                        isMine ? 'bg-emerald-600/12 border-emerald-500/40' : 'bg-[#0b1220] border-slate-800'
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2">
                        <div className="flex items-center gap-2 min-w-0">
                          {renderCrest(m.homeClubId, 18)}
                          <span className="text-slate-200 truncate">{h?.shortName}</span>
                        </div>
                        <span className="font-mono-num font-bold text-white">
                          {m.played ? m.homeGoals : '-'}
                        </span>
                      </div>
                      <div className="flex items-center justify-between gap-2">
                        <div className="flex items-center gap-2 min-w-0">
                          {renderCrest(m.awayClubId, 18)}
                          <span className="text-slate-200 truncate">{a?.shortName}</span>
                        </div>
                        <span className="font-mono-num font-bold text-white">
                          {m.played ? m.awayGoals : '-'}
                        </span>
                      </div>
                      {m.penaltyWinnerId ? (
                        <div className="text-[10px] text-amber-300 pt-1 border-t border-slate-800/70">
                          Pênaltis
                          {m.homePenalties !== undefined && m.awayPenalties !== undefined
                            ? ` (${m.homePenalties}×${m.awayPenalties})`
                            : ''}
                          : {state.clubs[m.penaltyWinnerId]?.shortName} avançou
                        </div>
                      ) : m.wentToExtraTime ? (
                        <div className="text-[10px] text-slate-400 pt-1 border-t border-slate-800/70">
                          Decidido na prorrogação
                        </div>
                      ) : null}
                    </div>
                  );
                })}
              </div>
            ))}
          </div>
        )}
      </div>
    );
  };

  const isCupMeta = comp in CUP_META;
  const formatSummary =
    comp in LEAGUES
      ? LEAGUES[comp as LeagueId].formatSummary
      : comp in STATE_COMPETITIONS
      ? STATE_COMPETITIONS[comp as StateCompId].formatSummary
      : isCupMeta
      ? CUP_META[comp as keyof typeof CUP_META].formatSummary
      : '';

  const compTitle =
    comp in LEAGUES
      ? LEAGUES[comp as LeagueId].name
      : comp in STATE_COMPETITIONS
      ? STATE_COMPETITIONS[comp as StateCompId].name
      : isCupMeta
      ? CUP_META[comp as keyof typeof CUP_META].name
      : String(comp);

  const isCopa = comp === 'copa_mundial';
  const isPureKnockoutCup = comp === 'supercopa_brasil' || comp === 'copa_brasil' || comp === 'sulamericana';
  const isGroupCup = comp === 'libertadores' || comp === 'champions_league';
  const hideStatTabs = isCopa || isPureKnockoutCup;

  const topScorers = !hideStatTabs ? getTopScorers(comp, state) : [];
  const topAssists = !hideStatTabs ? getTopAssists(comp, state) : [];
  const topGKs = !hideStatTabs ? getTopCleanSheets(comp, state) : [];

  const cupMatches = state.fixtures.filter((f) => f.competition === 'copa_mundial');
  const koMatches = state.fixtures.filter((f) => f.competition === comp && f.stage === 'knockout');

  return (
    <div className="space-y-5">
      {/* Season turnover banner when user's national league ends */}
      {seasonFinished && (
        <div className="bg-emerald-950/60 border border-emerald-500/40 rounded-lg p-4 flex flex-wrap items-center justify-between gap-4">
          <div>
            <div className="font-display text-xl font-bold text-white">
              Temporada {state.seasonYear} concluída!
            </div>
            <p className="text-xs text-emerald-200/90 mt-0.5">
              Todas as partidas da sua liga nacional terminaram. Avance para {state.seasonYear + 1} para aplicar promoções e rebaixamentos entre as Séries A, B, C e D e iniciar os Estaduais.
            </p>
          </div>
          <button
            onClick={onStartNextSeason}
            className="flex items-center gap-2 px-5 py-2.5 bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            Iniciar Temporada {state.seasonYear + 1}
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      )}

      {/* Primary scope switcher + sub-selector */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-1 p-1 bg-[#0e1625] border border-slate-800 rounded-md">
          {([
            ['nacionais', 'Nacionais (A–D)'],
            ['estaduais', 'Estaduais'],
            ['internacional', 'Internacional'],
          ] as const).map(([id, label]) => (
            <button
              key={id}
              onClick={() => handleCategorySwitch(id)}
              className={`px-3.5 py-1.5 text-xs font-medium rounded transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                category === id ? 'bg-emerald-600 text-white' : 'text-slate-400 hover:text-white'
              }`}
            >
              {label}
            </button>
          ))}
        </div>

        {/* Sub-competition bar */}
        {category === 'nacionais' && (
          <div className="flex items-center gap-1 p-1 bg-[#0e1625] border border-slate-800 rounded-md overflow-x-auto max-w-full">
            {BRAZIL_LEAGUES.map((lid) => (
              <button
                key={lid}
                onClick={() => {
                  setComp(lid);
                  setSection('tabela');
                }}
                className={`px-3 py-1.5 text-xs font-medium rounded transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  comp === lid ? 'bg-slate-700 text-white' : 'text-slate-400 hover:text-white'
                }`}
              >
                {LEAGUES[lid].shortName}
              </button>
            ))}
            <span className="w-px h-4 bg-slate-800 mx-0.5 shrink-0" />
            {BRAZIL_CUPS.map((cid) => (
              <button
                key={cid}
                onClick={() => {
                  setComp(cid);
                  setSection('tabela');
                }}
                className={`px-3 py-1.5 text-xs font-medium rounded transition-colors whitespace-nowrap shrink-0 cursor-pointer flex items-center gap-1.5 ${
                  comp === cid ? 'bg-amber-600 text-white' : 'text-slate-400 hover:text-white'
                }`}
              >
                <Trophy className="w-3.5 h-3.5" />
                {CUP_META[cid as keyof typeof CUP_META].shortName}
              </button>
            ))}
          </div>
        )}

        {category === 'estaduais' && (
          <select
            value={comp in STATE_COMPETITIONS ? comp : 'paulistao'}
            onChange={(e) => {
              setComp(e.target.value as StateCompId);
              setSection('tabela');
            }}
            className="px-3.5 py-2 bg-[#0e1625] border border-slate-700 rounded-md text-xs text-white focus:outline-none focus:border-emerald-500"
          >
            {STATE_IDS.map((sid) => (
              <option key={sid} value={sid}>
                {STATE_COMPETITIONS[sid].name} ({STATE_COMPETITIONS[sid].uf})
              </option>
            ))}
          </select>
        )}

        {category === 'internacional' && (
          <div className="flex flex-wrap items-center gap-2.5 max-w-full">
            <div className="flex items-center gap-1 p-1 bg-[#0e1625] border border-slate-800 rounded-md overflow-x-auto max-w-full">
              {INTL_CUPS.map((cid) => (
                <button
                  key={cid}
                  onClick={() => {
                    setComp(cid);
                    setSection('tabela');
                  }}
                  className={`px-3 py-1.5 text-xs font-medium rounded transition-colors whitespace-nowrap shrink-0 cursor-pointer flex items-center gap-1.5 ${
                    comp === cid ? 'bg-amber-600 text-white' : 'text-slate-400 hover:text-white'
                  }`}
                >
                  <Trophy className="w-3.5 h-3.5" />
                  {CUP_META[cid as keyof typeof CUP_META].shortName}
                </button>
              ))}
            </div>
            <select
              value={INTL_LEAGUES.includes(comp as LeagueId) ? comp : ''}
              onChange={(e) => {
                if (!e.target.value) return;
                setComp(e.target.value as LeagueId);
                setSection('tabela');
              }}
              className="px-3.5 py-2 bg-[#0e1625] border border-slate-700 rounded-md text-xs text-white focus:outline-none focus:border-emerald-500 min-w-[230px]"
            >
              <option value="" disabled>
                Selecionar Liga Estrangeira...
              </option>
              {(['europa', 'america_sul'] as const).map((cont) => {
                const list = INTL_LEAGUES.filter(
                  (lid) =>
                    LEAGUES[lid].continent === cont &&
                    Object.values(state.clubs).some((c) => c.leagueId === lid)
                );
                if (list.length === 0) return null;
                return (
                  <optgroup
                    key={cont}
                    label={cont === 'europa' ? 'Europa (1ª e 2ª Divisão)' : 'América do Sul'}
                  >
                    {list.map((lid) => (
                      <option key={lid} value={lid}>
                        {LEAGUES[lid].country} — {LEAGUES[lid].name}
                      </option>
                    ))}
                  </optgroup>
                );
              })}
            </select>
          </div>
        )}
      </div>

      {/* Format info bar + view toggle */}
      <div className="bg-[#0e1625] border border-slate-800 rounded-lg px-4 py-3 flex flex-wrap items-center justify-between gap-3">
        <div className="min-w-0">
          <div className="font-display text-lg font-bold text-white leading-tight">{compTitle}</div>
          <div className="text-[11px] text-slate-400 mt-0.5">{formatSummary}</div>
        </div>
        {!hideStatTabs && (
          <div className="flex items-center gap-1 p-1 bg-[#080d17] border border-slate-800 rounded-md">
            {([
              ['tabela', 'Tabela'],
              ['artilharia', 'Artilharia'],
              ['assistencias', 'Assistências'],
              ['goleiros', 'Sem Sofrer Gol'],
            ] as const).map(([id, label]) => (
              <button
                key={id}
                onClick={() => setSection(id)}
                className={`px-3 py-1 text-xs font-medium rounded transition-colors whitespace-nowrap cursor-pointer ${
                  section === id ? 'bg-slate-700 text-white' : 'text-slate-400 hover:text-white'
                }`}
              >
                {label}
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Main Content */}
      {isCopa ? (
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-4">
          {[1, 2, 3, 4].map((r) => {
            const labels: Record<number, string> = {
              1: 'Oitavas de Final',
              2: 'Quartas de Final',
              3: 'Semifinais',
              4: 'Grande Final',
            };
            const matches = cupMatches.filter((m) => m.round === r);
            return (
              <div key={r} className="bg-[#0e1625] border border-slate-800 rounded-lg p-4 space-y-3">
                <h3 className="font-display text-lg font-bold text-amber-300 pb-2 border-b border-slate-800">
                  {labels[r]}
                </h3>
                {matches.length === 0 ? (
                  <div className="text-xs text-slate-500 py-4 text-center">
                    Aguardando definição da fase anterior.
                  </div>
                ) : (
                  matches.map((m) => (
                    <div
                      key={m.id}
                      className={`p-3 rounded-md border text-xs space-y-2 ${
                        m.homeClubId === userClub.id || m.awayClubId === userClub.id
                          ? 'bg-emerald-600/12 border-emerald-500/40'
                          : 'bg-[#0b1220] border-slate-800'
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2">
                        <div className="flex items-center gap-2 min-w-0">
                          {renderCrest(m.homeClubId, 18)}
                          <span className="text-slate-200 truncate">{state.clubs[m.homeClubId]?.shortName}</span>
                        </div>
                        <span className="font-mono-num font-bold text-white">{m.played ? m.homeGoals : '-'}</span>
                      </div>
                      <div className="flex items-center justify-between gap-2">
                        <div className="flex items-center gap-2 min-w-0">
                          {renderCrest(m.awayClubId, 18)}
                          <span className="text-slate-200 truncate">{state.clubs[m.awayClubId]?.shortName}</span>
                        </div>
                        <span className="font-mono-num font-bold text-white">{m.played ? m.awayGoals : '-'}</span>
                      </div>
                    </div>
                  ))
                )}
              </div>
            );
          })}
        </div>
      ) : isPureKnockoutCup ? (
        <div className="space-y-4">
          {koMatches.length === 0 ? (
            <div className="bg-[#0e1625] border border-slate-800 rounded-lg p-8 text-center text-xs text-slate-400">
              Esta competição não foi ativada na base de países selecionada para esta carreira.
            </div>
          ) : (
            renderKnockoutCards(koMatches, `${compTitle} ${state.seasonYear} — Confrontos Eliminatórios`)
          )}
        </div>
      ) : section === 'tabela' ? (
        <div className="space-y-5">
          {/* Continental Group + KO cups (Libertadores & Champions League) */}
          {isGroupCup && (
            Object.keys(state.cupGroups?.[comp] || {}).length === 0 ? (
              <div className="bg-[#0e1625] border border-slate-800 rounded-lg p-8 text-center text-xs text-slate-400">
                Esta competição não foi ativada na base de países selecionada para esta carreira.
              </div>
            ) : (
              <>
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                  {['A', 'B', 'C', 'D'].map((gKey) =>
                    renderStandingsTable(
                      calculateStandings(comp, state, { stage: 'group', group: gKey }),
                      comp,
                      `${comp === 'libertadores' ? 'Libertadores' : 'Champions League'} — Grupo ${gKey} (Top 2 avançam)`
                    )
                  )}
                </div>
                {renderKnockoutCards(koMatches, `Mata-Mata — ${compTitle} (Quartas → Semi → Final)`)}
              </>
            )
          )}

          {/* Série C real multi-phase switcher */}
          {comp === 'serie_c' && (
            <>
              <div className="flex items-center gap-1 p-1 bg-[#0e1625] border border-slate-800 rounded-md w-fit">
                {([
                  ['fase1', '1ª Fase (Turno Único)'],
                  ['quadrangular', 'Quadrangular do Acesso'],
                  ['final', 'Final'],
                ] as const).map(([id, label]) => (
                  <button
                    key={id}
                    onClick={() => setSerieCPhase(id)}
                    className={`px-3 py-1.5 text-xs font-medium rounded transition-colors whitespace-nowrap cursor-pointer ${
                      serieCPhase === id ? 'bg-amber-600 text-white' : 'text-slate-400 hover:text-white'
                    }`}
                  >
                    {label}
                  </button>
                ))}
              </div>
              {serieCPhase === 'fase1' &&
                renderStandingsTable(calculateStandings('serie_c', state, { stage: 'league' }), 'serie_c')}
              {serieCPhase === 'quadrangular' &&
                (Object.keys(state.serieCQuadrangular || {}).length === 0 ? (
                  <div className="bg-[#0e1625] border border-slate-800 rounded-lg p-8 text-center text-xs text-slate-400">
                    Os 2 Quadrangulares do Acesso (Grupos A e B) serão gerados automaticamente após as 19 rodadas da 1ª Fase.
                  </div>
                ) : (
                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                    {renderStandingsTable(
                      calculateStandings('serie_c', state, { stage: 'quadrangular', group: 'A' }),
                      'serie_c',
                      'Quadrangular — Grupo A (2 sobem)',
                      'quadrangular'
                    )}
                    {renderStandingsTable(
                      calculateStandings('serie_c', state, { stage: 'quadrangular', group: 'B' }),
                      'serie_c',
                      'Quadrangular — Grupo B (2 sobem)',
                      'quadrangular'
                    )}
                  </div>
                ))}
              {serieCPhase === 'final' && renderKnockoutCards(koMatches, 'Final do Brasileirão Série C')}
            </>
          )}

          {/* Série D: 8 Regional Groups (A1-A8) + 32-Team Knockout */}
          {comp === 'serie_d' && (
            <>
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                {['A1', 'A2', 'A3', 'A4', 'A5', 'A6', 'A7', 'A8'].map((gKey) =>
                  renderStandingsTable(
                    calculateStandings('serie_d', state, { stage: 'group', group: gKey }),
                    'serie_d',
                    `Grupo ${gKey} (Top 4 avançam)`
                  )
                )}
              </div>
              {renderKnockoutCards(koMatches, 'Mata-Mata da Série D (2ª Fase → Oitavas → Quartas → Semi → Final)')}
            </>
          )}

          {/* Paulistão: Real 2027 FPF 16-club League Phase (or legacy 4 groups) + Knockout */}
          {comp === 'paulistao' && (
            <>
              {state.stateGroups?.paulistao && Object.keys(state.stateGroups.paulistao).length > 0 ? (
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                  {['A', 'B', 'C', 'D'].map((gKey) =>
                    renderStandingsTable(
                      calculateStandings('paulistao', state, { group: gKey }),
                      'paulistao',
                      `Paulistão — Grupo ${gKey} (2 avançam)`
                    )
                  )}
                </div>
              ) : (
                renderStandingsTable(calculateStandings('paulistao', state), 'paulistao')
              )}
              {renderKnockoutCards(koMatches, 'Mata-Mata do Paulistão (Quartas → Semi → Final)')}
            </>
          )}

          {/* Other State Championships */}
          {comp !== 'paulistao' && comp in STATE_COMPETITIONS && (
            <>
              {renderStandingsTable(calculateStandings(comp, state), comp)}
              {renderKnockoutCards(koMatches, `Fase Final — ${STATE_COMPETITIONS[comp as StateCompId].shortName}`)}
            </>
          )}

          {/* Standard Round-Robin Leagues (Série A, B, Premier League, Europa Elite) */}
          {comp !== 'serie_c' && comp !== 'serie_d' && comp in LEAGUES && (
            renderStandingsTable(calculateStandings(comp, state), comp)
          )}

          {/* Color Zone Legend */}
          <div className="flex flex-wrap items-center gap-5 text-[11px] text-slate-400 px-1">
            {comp === 'brasileirao' && (
              <>
                <span className="text-emerald-400">● 1º–6º Libertadores</span>
                <span className="text-sky-400">● 7º–12º Sul-Americana</span>
                <span className="text-rose-400">● 17º–20º Rebaixamento à Série B</span>
              </>
            )}
            {comp === 'serie_b' && (
              <>
                <span className="text-emerald-400">● 1º–4º Acesso à Série A</span>
                <span className="text-rose-400">● 17º–20º Rebaixamento à Série C</span>
              </>
            )}
            {comp === 'serie_c' && (
              <>
                <span className="text-sky-400">● 1º–8º Classificados ao Quadrangular</span>
                <span className="text-emerald-400">● Top 2 de cada Quadrangular sobem à Série B</span>
                <span className="text-rose-400">
                  ● {state.seasonYear === 2027 ? '23º–24º' : 'Últimos 4'} Rebaixamento à Série D
                </span>
              </>
            )}
            {comp === 'serie_d' && (
              <span className="text-emerald-400">● Top 4 de cada grupo (A1–A8) vão à 2ª Fase • 4 semifinalistas sobem à Série C</span>
            )}
            {isGroupCup && (
              <span className="text-emerald-400">● 1º e 2º de cada grupo (A–D) avançam às Quartas de Final</span>
            )}
            {comp === 'paulistao' ? (
              state.stateGroups?.paulistao && Object.keys(state.stateGroups.paulistao).length > 0 ? (
                <span className="text-emerald-400">● 1º e 2º de cada grupo avançam às Quartas de Final</span>
              ) : (
                <>
                  <span className="text-emerald-400">● 1º–8º Quartas de Final</span>
                  <span className="text-rose-400">● 15º–16º Rebaixamento à Série A2</span>
                </>
              )
            ) : (
              comp in STATE_COMPETITIONS && (
                <span className="text-emerald-400">● Zona destacada em verde avança à fase final estadual</span>
              )
            )}
          </div>
        </div>
      ) : (
        <div className="bg-[#0e1625] border border-slate-800 rounded-lg overflow-hidden">
          <div className="px-4 py-2.5 border-b border-slate-800 bg-[#0b1220] flex items-center justify-between gap-3">
            <span className="text-xs font-semibold text-slate-200">
              {section === 'artilharia'
                ? 'Artilharia da Competição'
                : section === 'assistencias'
                ? 'Líderes de Assistências'
                : 'Goleiros com Mais Jogos Sem Sofrer Gol'}
            </span>
            <label className="flex items-center gap-2 text-[11px] text-slate-300 cursor-pointer whitespace-nowrap">
              <input
                type="checkbox"
                checked={onlyMyClubStats}
                onChange={(e) => setOnlyMyClubStats(e.target.checked)}
                className="accent-emerald-500 cursor-pointer"
              />
              Apenas meu elenco
            </label>
          </div>
          {(() => {
            const rawList = section === 'artilharia' ? topScorers : section === 'assistencias' ? topAssists : topGKs;
            const list = onlyMyClubStats ? rawList.filter((p) => p.clubId === userClub.id) : rawList;
            if (list.length === 0) {
              return (
                <div className="p-10 text-center text-sm text-slate-400">
                  {onlyMyClubStats
                    ? 'Nenhum atleta do seu elenco aparece neste ranking ainda.'
                    : 'As estatísticas individuais aparecerão assim que as rodadas forem disputadas.'}
                </div>
              );
            }
            return (
              <table className="w-full text-xs">
                <thead>
                  <tr className="text-[11px] text-slate-400 border-b border-slate-800 bg-[#0b1220]/70">
                    <th className="py-3 pl-4 text-left font-medium w-10">#</th>
                    <th className="py-3 px-2 text-left font-medium">Jogador</th>
                    <th className="py-3 px-2 text-left font-medium">Clube</th>
                    <th className="py-3 px-2 text-right font-medium">Jogos</th>
                    <th className="py-3 px-2 text-right font-medium">Média/J</th>
                    <th className="py-3 pr-4 text-right font-medium">
                      {section === 'artilharia' ? 'Gols' : section === 'assistencias' ? 'Assist.' : 'Clean Sheets'}
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-800/60">
                  {list.map((p, i) => {
                    const total =
                      section === 'artilharia'
                        ? p.stats.goals
                        : section === 'assistencias'
                        ? p.stats.assists
                        : p.stats.cleanSheets;
                    const avg = p.stats.apps > 0 ? (total / p.stats.apps).toFixed(2) : '0.00';
                    const isMe = p.clubId === userClub.id;
                    return (
                      <tr key={p.id} className={isMe ? 'bg-emerald-600/15' : 'hover:bg-[#152238]/60'}>
                        <td className="py-2.5 pl-4 font-mono-num text-slate-400">{i + 1}</td>
                        <td className={`py-2.5 px-2 font-medium ${isMe ? 'text-emerald-300' : 'text-white'}`}>
                          {p.name}
                        </td>
                        <td className="py-2.5 px-2">
                          <div className="flex items-center gap-2">
                            {renderCrest(p.clubId, 18)}
                            <span className="text-slate-300">{state.clubs[p.clubId]?.shortName}</span>
                          </div>
                        </td>
                        <td className="py-2.5 px-2 text-right font-mono-num text-slate-300">{p.stats.apps}</td>
                        <td className="py-2.5 px-2 text-right font-mono-num text-slate-400">{avg}</td>
                        <td className="py-2.5 pr-4 text-right font-mono-num font-bold text-emerald-400">
                          {total}
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            );
          })()}
        </div>
      )}

      {/* Trophy Cabinet */}
      {state.trophies.length > 0 && (
        <div className="bg-[#0e1625] border border-slate-800 rounded-lg p-4">
          <div className="flex items-center gap-2 text-sm font-display font-bold text-amber-300 mb-3">
            <Trophy className="w-4 h-4" />
            Galeria de Campeões
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5 text-xs">
            {state.trophies.slice(0, 12).map((t, idx) => (
              <div key={idx} className="flex items-center justify-between gap-2 px-3 py-2 bg-[#0b1220] border border-slate-800 rounded">
                <div className="flex items-center gap-2 min-w-0">
                  {renderCrest(t.clubId, 18)}
                  <span className="text-slate-200 truncate">{t.competition}</span>
                </div>
                <span className="font-semibold text-amber-300 shrink-0">{state.clubs[t.clubId]?.shortName}</span>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
