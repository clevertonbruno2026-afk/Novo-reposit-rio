import { buildInitialClubsAndPlayers, INITIAL_CLUBS, LEAGUES, SERIE_D_GROUP_MAP, STATE_COMPETITIONS } from '../data/clubs';
import {
  Club,
  CompetitionType,
  ContinentId,
  Fixture,
  FormationId,
  InboxMessage,
  LeagueId,
  ManagerProfile,
  MatchEvent,
  Player,
  PositionCode,
  SaveState,
  ScoutAssignment,
  StandingRow,
  StateCompId,
  TacticsConfig,
} from '../types/fm';
import { clamp, estimateMarketValue, estimateWeeklySalary, FORMATIONS, formatMoney, generateAttributes, positionFitScore } from './attributes';
import { advanceInternationalDay, advanceInternationalSeason, ensureInternationalState } from './international';
import { advanceJobMarketDay, ensureJobMarketState } from './jobMarket';

const SAVE_KEY = 'pro_manager_27_save_v5';

export const ALL_DATABASE_COUNTRIES: { id: string; continent: ContinentId; label: string }[] = [
  { id: 'Brasil', continent: 'america_sul', label: 'Brasil' },
  { id: 'Argentina', continent: 'america_sul', label: 'Argentina' },
  { id: 'Uruguai', continent: 'america_sul', label: 'Uruguai' },
  { id: 'Paraguai', continent: 'america_sul', label: 'Paraguai' },
  { id: 'Chile', continent: 'america_sul', label: 'Chile' },
  { id: 'Equador', continent: 'america_sul', label: 'Equador' },
  { id: 'Bolívia', continent: 'america_sul', label: 'Bolívia' },
  { id: 'Colômbia', continent: 'america_sul', label: 'Colômbia' },
  { id: 'Peru', continent: 'america_sul', label: 'Peru' },
  { id: 'Venezuela', continent: 'america_sul', label: 'Venezuela' },
  { id: 'Inglaterra', continent: 'europa', label: 'Inglaterra' },
  { id: 'Espanha', continent: 'europa', label: 'Espanha' },
  { id: 'Itália', continent: 'europa', label: 'Itália' },
  { id: 'Alemanha', continent: 'europa', label: 'Alemanha' },
  { id: 'França', continent: 'europa', label: 'França' },
];

export const DEFAULT_ACTIVE_COUNTRIES = ALL_DATABASE_COUNTRIES.map((c) => c.id);

export const CUP_META: Record<
  'supercopa_brasil' | 'copa_brasil' | 'libertadores' | 'sulamericana' | 'champions_league' | 'copa_mundial',
  { name: string; shortName: string; formatSummary: string; color: string }
> = {
  supercopa_brasil: {
    name: 'Supercopa do Brasil',
    shortName: 'Supercopa',
    formatSummary: 'Final única em Brasília (Mané Garrincha) • Campeão Brasileiro × Campeão da Copa do Brasil',
    color: '#fbbf24',
  },
  copa_brasil: {
    name: 'Copa do Brasil',
    shortName: 'Copa do Brasil',
    formatSummary: '32 clubes • Mata-mata nacional (Dezesseis-avos → Oitavas → Quartas → Semi → Final)',
    color: '#10b981',
  },
  libertadores: {
    name: 'CONMEBOL Libertadores',
    shortName: 'Libertadores',
    formatSummary: '16 clubes sul-americanos • 4 Grupos (A–D) → Quartas → Semi → Final',
    color: '#eab308',
  },
  sulamericana: {
    name: 'CONMEBOL Sul-Americana',
    shortName: 'Sul-Americana',
    formatSummary: '16 clubes • Mata-mata continental (Oitavas → Quartas → Semi → Final)',
    color: '#38bdf8',
  },
  champions_league: {
    name: 'UEFA Champions League',
    shortName: 'Champions League',
    formatSummary: '16 potências europeias • 4 Grupos (A–D) → Quartas → Semi → Final',
    color: '#818cf8',
  },
  copa_mundial: {
    name: 'Copa Mundial de Clubes',
    shortName: 'Copa Mundial',
    formatSummary: '16 clubes de elite • Oitavas → Quartas → Semifinais → Final',
    color: '#f59e0b',
  },
};

const FOOT_CODES = ['Direito', 'Esquerdo', 'Ambidestro'] as const;
const STAGE_CODES = ['group', 'quadrangular', 'knockout', 'league'] as const;

export function saveGameState(state: SaveState): void {
  try {
    const userClubId = state.manager.clubId;
    const dict: string[] = [];
    const dictMap = new Map<string, number>();
    const intern = (s: string): number => {
      const existing = dictMap.get(s);
      if (existing !== undefined) return existing;
      const idx = dict.length;
      dict.push(s);
      dictMap.set(s, idx);
      return idx;
    };

    // Compact fixtures as tuples with interned strings (full object only for user matches with events)
    const compactFixtures = state.fixtures.map((f) => {
      const keepEvents =
        (f.homeClubId === userClubId || f.awayClubId === userClubId) && f.events && f.events.length > 0;
      if (keepEvents) return f;
      const base: any[] = [
        f.id,
        intern(f.competition),
        f.round,
        intern(f.roundLabel),
        intern(f.date),
        intern(f.homeClubId),
        intern(f.awayClubId),
      ];
      const stageIdx = f.stage ? STAGE_CODES.indexOf(f.stage) : -1;
      const hasExtra =
        f.played ||
        stageIdx >= 0 ||
        !!f.group ||
        f.homeGoals !== undefined ||
        f.awayGoals !== undefined ||
        !!f.penaltyWinnerId ||
        !!f.motmPlayerId;
      if (!hasExtra) return base;
      base.push(
        f.played ? 1 : 0,
        stageIdx,
        f.group ? intern(f.group) : -1,
        f.homeGoals ?? null,
        f.awayGoals ?? null,
        f.homeXg ?? null,
        f.awayXg ?? null,
        f.homePossession ?? null,
        f.penaltyWinnerId ? intern(f.penaltyWinnerId) : -1,
        f.motmPlayerId || ''
      );
      return base;
    });

    // Compact players as flat array of tuples with interned strings & omitted trailing defaults
    const compactPlayers: any[][] = [];
    for (const [id, p] of Object.entries(state.players)) {
      const s = p.stats;
      const hasStats =
        s.apps !== 0 ||
        s.starts !== 0 ||
        s.minutes !== 0 ||
        s.goals !== 0 ||
        s.assists !== 0 ||
        s.yellowCards !== 0 ||
        s.redCards !== 0 ||
        s.cleanSheets !== 0 ||
        s.xg !== 0 ||
        s.ratingSum !== 0 ||
        s.ratingCount !== 0;
      const row: any[] = [
        id,
        intern(p.clubId),
        p.name,
        p.number,
        intern(p.position),
        p.altPositions.length ? p.altPositions.map(intern) : 0,
        p.age,
        intern(p.nationality),
        FOOT_CODES.indexOf(p.preferredFoot),
        p.overall,
        p.potential,
        p.marketValue,
        p.salary,
        p.contractUntil,
        p.morale,
        p.condition,
        p.sharpness,
      ];
      const hasTail =
        p.injuryDays !== 0 ||
        !!p.injuryName ||
        p.suspendedMatches !== 0 ||
        p.transferListed ||
        !!p.isYouth ||
        (p.individualFocus && p.individualFocus !== 'nenhum') ||
        hasStats ||
        p.form.length > 0;
      if (hasTail) {
        row.push(
          p.injuryDays,
          p.injuryName ? intern(p.injuryName) : -1,
          p.suspendedMatches,
          (p.transferListed ? 1 : 0) | (p.isYouth ? 2 : 0),
          intern(p.individualFocus || 'nenhum'),
          hasStats
            ? [
                s.apps,
                s.starts,
                s.minutes,
                s.goals,
                s.assists,
                s.yellowCards,
                s.redCards,
                s.cleanSheets,
                s.xg,
                s.ratingSum,
                s.ratingCount,
              ]
            : 0,
          p.form.length ? p.form : 0
        );
      }
      compactPlayers.push(row);
    }

    // Compact tactics per club (intern enums & club-level player IDs, pack booleans into bitmask)
    const compactTactics: Record<string, any[]> = {};
    for (const [cid, t] of Object.entries(state.tactics)) {
      const flags =
        (t.counterAttack ? 1 : 0) |
        (t.playOutFromBack ? 2 : 0) |
        (t.tightMarking ? 4 : 0);
      compactTactics[cid] = [
        intern(t.formation),
        t.startingXI,
        t.bench,
        intern(t.mentality),
        intern(t.passingStyle),
        intern(t.pressing),
        intern(t.defensiveLine),
        intern(t.tempo),
        flags,
        t.captainId,
        t.penaltyTakerId,
        t.freeKickTakerId,
        t.cornerTakerId,
        t.familiarity,
      ];
    }

    const payload = {
      ...state,
      version: 6,
      d: dict,
      fixtures: compactFixtures,
      players: compactPlayers,
      tactics: compactTactics,
    };
    localStorage.setItem(SAVE_KEY, JSON.stringify(payload));
  } catch (e) {
    console.warn('Falha ao salvar carreira no localStorage:', e);
  }
}

export function loadGameState(): SaveState | null {
  try {
    const raw = localStorage.getItem(SAVE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as any;
    if (!parsed || !parsed.manager || !parsed.clubs || !parsed.players) return null;

    if (parsed.version === 6 && Array.isArray(parsed.d)) {
      const d = parsed.d as string[];
      const getS = (idx: number): string => (idx >= 0 && idx < d.length ? d[idx] : '');

      // Decode v6 fixtures
      if (Array.isArray(parsed.fixtures)) {
        parsed.fixtures = parsed.fixtures.map((item: any) => {
          if (!Array.isArray(item)) return item;
          const fx: Fixture = {
            id: item[0],
            competition: getS(item[1]) as CompetitionType,
            round: item[2],
            roundLabel: getS(item[3]),
            date: getS(item[4]),
            homeClubId: getS(item[5]),
            awayClubId: getS(item[6]),
            played: item.length > 7 ? item[7] === 1 : false,
          };
          if (item.length > 8 && item[8] >= 0) fx.stage = STAGE_CODES[item[8]];
          if (item.length > 9 && item[9] >= 0) fx.group = getS(item[9]);
          if (item.length > 10 && item[10] !== null && item[10] !== undefined) fx.homeGoals = item[10];
          if (item.length > 11 && item[11] !== null && item[11] !== undefined) fx.awayGoals = item[11];
          if (item.length > 12 && item[12] !== null && item[12] !== undefined) fx.homeXg = item[12];
          if (item.length > 13 && item[13] !== null && item[13] !== undefined) fx.awayXg = item[13];
          if (item.length > 14 && item[14] !== null && item[14] !== undefined) fx.homePossession = item[14];
          if (item.length > 15 && item[15] >= 0) fx.penaltyWinnerId = getS(item[15]);
          if (item.length > 16 && item[16]) fx.motmPlayerId = item[16];
          return fx;
        });
      }

      // Decode v6 players
      const decodedPlayers: Record<string, Player> = {};
      if (Array.isArray(parsed.players)) {
        for (const val of parsed.players) {
          const id = val[0] as string;
          const pos = getS(val[4]) as PositionCode;
          const age = val[6] as number;
          const overall = val[9] as number;
          const hasTail = val.length > 17;
          const flags = hasTail ? (val[20] as number) : 0;
          const st = hasTail && Array.isArray(val[22]) ? val[22] : null;
          const p: Player = {
            id,
            clubId: getS(val[1]),
            name: val[2],
            number: val[3],
            position: pos,
            altPositions: Array.isArray(val[5]) ? val[5].map((i: number) => getS(i) as PositionCode) : [],
            age,
            nationality: getS(val[7]),
            preferredFoot: FOOT_CODES[val[8]] || 'Direito',
            overall,
            potential: val[10],
            marketValue: val[11],
            salary: val[12],
            contractUntil: val[13],
            morale: val[14],
            condition: val[15],
            sharpness: val[16],
            injuryDays: hasTail ? val[17] : 0,
            suspendedMatches: hasTail ? val[19] : 0,
            transferListed: (flags & 1) !== 0,
            individualFocus: hasTail ? ((getS(val[21]) as Player['individualFocus']) || 'nenhum') : 'nenhum',
            attributes: generateAttributes(id, pos, overall, age),
            stats: st
              ? {
                  apps: st[0],
                  starts: st[1],
                  minutes: st[2],
                  goals: st[3],
                  assists: st[4],
                  yellowCards: st[5],
                  redCards: st[6],
                  cleanSheets: st[7],
                  xg: st[8],
                  ratingSum: st[9],
                  ratingCount: st[10],
                }
              : {
                  apps: 0,
                  starts: 0,
                  minutes: 0,
                  goals: 0,
                  assists: 0,
                  yellowCards: 0,
                  redCards: 0,
                  cleanSheets: 0,
                  xg: 0,
                  ratingSum: 0,
                  ratingCount: 0,
                },
            form: hasTail && Array.isArray(val[23]) ? val[23] : [],
          };
          if (hasTail && val[18] >= 0) p.injuryName = getS(val[18]);
          if ((flags & 2) !== 0) p.isYouth = true;
          decodedPlayers[id] = p;
        }
      }
      parsed.players = decodedPlayers;

      // Decode v6 tactics
      if (parsed.tactics && typeof parsed.tactics === 'object') {
        const decodedTactics: Record<string, TacticsConfig> = {};
        for (const [cid, val] of Object.entries(parsed.tactics as Record<string, any>)) {
          if (Array.isArray(val)) {
            const flags = val[8] as number;
            decodedTactics[cid] = {
              formation: getS(val[0]) as FormationId,
              startingXI: val[1],
              bench: val[2],
              mentality: getS(val[3]) as TacticsConfig['mentality'],
              passingStyle: getS(val[4]) as TacticsConfig['passingStyle'],
              pressing: getS(val[5]) as TacticsConfig['pressing'],
              defensiveLine: getS(val[6]) as TacticsConfig['defensiveLine'],
              tempo: getS(val[7]) as TacticsConfig['tempo'],
              counterAttack: (flags & 1) !== 0,
              playOutFromBack: (flags & 2) !== 0,
              tightMarking: (flags & 4) !== 0,
              captainId: val[9],
              penaltyTakerId: val[10],
              freeKickTakerId: val[11],
              cornerTakerId: val[12],
              familiarity: val[13],
            };
          } else {
            decodedTactics[cid] = val as TacticsConfig;
          }
        }
        parsed.tactics = decodedTactics;
      }

      delete parsed.d;
      parsed.version = 6;
      const loaded = parsed as SaveState;
      const intl = ensureInternationalState(loaded);
      if (intl.activeWindow) {
        Object.values(intl.teams).forEach((t) => {
          t.squadIds.forEach((pid) => {
            if (loaded.players[pid]) loaded.players[pid].calledUpFor = t.name;
          });
        });
      }
      ensureJobMarketState(loaded);
      return loaded;
    }

    if (parsed.version !== 5) return null;

    // Legacy v5 decoder
    if (Array.isArray(parsed.fixtures)) {
      parsed.fixtures = parsed.fixtures.map((item: any) => {
        if (!Array.isArray(item)) return item;
        const fx: Fixture = {
          id: item[0],
          competition: item[1],
          round: item[2],
          roundLabel: item[3],
          date: item[4],
          homeClubId: item[5],
          awayClubId: item[6],
          played: item[7] === 1,
        };
        if (item[8] >= 0) fx.stage = STAGE_CODES[item[8]];
        if (item[9]) fx.group = item[9];
        if (item[10] !== null && item[10] !== undefined) fx.homeGoals = item[10];
        if (item[11] !== null && item[11] !== undefined) fx.awayGoals = item[11];
        if (item[12] !== null && item[12] !== undefined) fx.homeXg = item[12];
        if (item[13] !== null && item[13] !== undefined) fx.awayXg = item[13];
        if (item[14] !== null && item[14] !== undefined) fx.homePossession = item[14];
        if (item[15]) fx.penaltyWinnerId = item[15];
        if (item[16]) fx.motmPlayerId = item[16];
        return fx;
      });
    }

    const decodedPlayers: Record<string, Player> = {};
    for (const [id, val] of Object.entries(parsed.players as Record<string, any>)) {
      if (Array.isArray(val)) {
        const st = Array.isArray(val[22]) ? val[22] : null;
        const pos = val[3] as PositionCode;
        const overall = val[8] as number;
        const age = val[5] as number;
        const p: Player = {
          id,
          clubId: val[0],
          name: val[1],
          number: val[2],
          position: pos,
          altPositions: Array.isArray(val[4]) ? val[4] : [],
          age,
          nationality: val[6],
          preferredFoot: FOOT_CODES[val[7]] || 'Direito',
          overall,
          potential: val[9],
          marketValue: val[10],
          salary: val[11],
          contractUntil: val[12],
          morale: val[13],
          condition: val[14],
          sharpness: val[15],
          injuryDays: val[16],
          suspendedMatches: val[18],
          transferListed: val[19] === 1,
          individualFocus: val[21] || 'nenhum',
          attributes: generateAttributes(id, pos, overall, age),
          stats: st
            ? {
                apps: st[0],
                starts: st[1],
                minutes: st[2],
                goals: st[3],
                assists: st[4],
                yellowCards: st[5],
                redCards: st[6],
                cleanSheets: st[7],
                xg: st[8],
                ratingSum: st[9],
                ratingCount: st[10],
              }
            : {
                apps: 0,
                starts: 0,
                minutes: 0,
                goals: 0,
                assists: 0,
                yellowCards: 0,
                redCards: 0,
                cleanSheets: 0,
                xg: 0,
                ratingSum: 0,
                ratingCount: 0,
              },
          form: Array.isArray(val[23]) ? val[23] : [],
        };
        if (val[17]) p.injuryName = val[17];
        if (val[20] === 1) p.isYouth = true;
        decodedPlayers[id] = p;
      } else {
        if (!val.attributes) {
          val.attributes = generateAttributes(val.id, val.position, val.overall, val.age);
        }
        decodedPlayers[id] = val as Player;
      }
    }
    parsed.players = decodedPlayers;
    return parsed as SaveState;
  } catch {
    return null;
  }
}

export function clearGameState(): void {
  try {
    localStorage.removeItem(SAVE_KEY);
    localStorage.removeItem('pro_manager_27_save_v4');
    localStorage.removeItem('fm27_manager_pro_save_v3');
    localStorage.removeItem('fm27_manager_pro_save_v2');
    localStorage.removeItem('fm27_manager_pro_save_v1');
  } catch {
    // ignore
  }
}

export function addDays(isoDate: string, days: number): string {
  const d = new Date(isoDate + 'T12:00:00');
  d.setDate(d.getDate() + days);
  return d.toISOString().slice(0, 10);
}

export function pickBestLineup(
  clubId: string,
  formation: FormationId,
  players: Record<string, Player>
): { startingXI: string[]; bench: string[] } {
  const squad = Object.values(players).filter(
    (p) => p.clubId === clubId && p.injuryDays <= 0 && p.suspendedMatches <= 0
  );
  const allClub = Object.values(players).filter((p) => p.clubId === clubId);
  const pool = squad.length >= 11 ? squad : allClub;

  const slots = FORMATIONS[formation];
  const chosen = new Set<string>();
  const startingXI: string[] = [];

  for (const slot of slots) {
    let best: Player | null = null;
    let bestScore = -1;
    for (const p of pool) {
      if (chosen.has(p.id)) continue;
      const fit = positionFitScore(p.position, slot.label, p.altPositions);
      const fitness = 0.72 + (p.condition / 100) * 0.28;
      const score = p.overall * fit * fitness;
      if (score > bestScore) {
        bestScore = score;
        best = p;
      }
    }
    if (best) {
      chosen.add(best.id);
      startingXI.push(best.id);
    }
  }

  const bench = pool
    .filter((p) => !chosen.has(p.id))
    .sort((a, b) => b.overall - a.overall)
    .slice(0, 7)
    .map((p) => p.id);

  return { startingXI, bench };
}

export function generateDefaultTactics(
  club: Club,
  players: Record<string, Player>
): TacticsConfig {
  const formation = club.defaultFormation || '4-3-3';
  const { startingXI, bench } = pickBestLineup(club.id, formation, players);
  const xiPlayers = startingXI.map((id) => players[id]).filter(Boolean);

  const captain = [...xiPlayers].sort((a, b) => b.attributes.leadership + b.age * 0.25 - (a.attributes.leadership + a.age * 0.25))[0];
  const penTaker = [...xiPlayers].sort((a, b) => b.attributes.finishing + b.attributes.composure - (a.attributes.finishing + a.attributes.composure))[0];
  const fkTaker = [...xiPlayers].sort((a, b) => b.attributes.setPieces + b.attributes.passing - (a.attributes.setPieces + a.attributes.passing))[0];
  const cornerTaker = [...xiPlayers].sort((a, b) => b.attributes.crossing + b.attributes.setPieces - (a.attributes.crossing + a.attributes.setPieces))[0];

  return {
    formation,
    startingXI,
    bench,
    mentality: club.reputation >= 85 ? 'ofensiva' : 'equilibrada',
    passingStyle: club.reputation >= 86 ? 'curto' : 'misto',
    pressing: club.reputation >= 84 ? 'alta' : 'media',
    defensiveLine: club.reputation >= 86 ? 'alta' : 'normal',
    tempo: 'normal',
    counterAttack: club.reputation < 84,
    playOutFromBack: club.reputation >= 80,
    tightMarking: false,
    captainId: captain?.id || startingXI[0] || '',
    penaltyTakerId: penTaker?.id || startingXI[0] || '',
    freeKickTakerId: fkTaker?.id || startingXI[0] || '',
    cornerTakerId: cornerTaker?.id || startingXI[0] || '',
    familiarity: 72,
  };
}

function buildMatchDates(
  startDate: string,
  totalRounds: number,
  intervalDays: number,
  pauseWindow?: { start: string; end: string }
): string[] {
  const dates: string[] = [];
  let cursor = startDate;
  for (let i = 0; i < totalRounds; i++) {
    if (pauseWindow && cursor >= pauseWindow.start && cursor <= pauseWindow.end) {
      cursor = pauseWindow.end;
    }
    dates.push(cursor);
    cursor = addDays(cursor, intervalDays);
  }
  return dates;
}

function generateRoundRobinFixtures(
  clubIds: string[],
  competition: CompetitionType,
  startDate: string,
  intervalDays = 6,
  options?: {
    doubleRound?: boolean;
    stage?: Fixture['stage'];
    group?: string;
    roundPrefix?: string;
    idSuffix?: string;
    pauseWindow?: { start: string; end: string };
  }
): Fixture[] {
  const doubleRound = options?.doubleRound ?? true;
  const stage = options?.stage ?? 'league';
  const group = options?.group;
  const roundPrefix = options?.roundPrefix ?? 'Rodada';
  const idSuffix = options?.idSuffix ? `_${options.idSuffix}` : '';

  const list = [...clubIds];
  if (list.length < 2) return [];
  if (list.length % 2 === 1) list.push('__BYE__');
  const n = list.length;
  const halfRounds = n - 1;
  const totalRounds = doubleRound ? halfRounds * 2 : halfRounds;
  const roundDates = buildMatchDates(startDate, totalRounds, intervalDays, options?.pauseWindow);
  const fixtures: Fixture[] = [];

  for (let round = 0; round < totalRounds; round++) {
    const isSecondHalf = round >= halfRounds;
    const matchDate = roundDates[round];

    for (let i = 0; i < n / 2; i++) {
      const a = list[i];
      const b = list[n - 1 - i];
      if (a === '__BYE__' || b === '__BYE__') continue;
      const home = isSecondHalf ? b : a;
      const away = isSecondHalf ? a : b;
      fixtures.push({
        id: `${competition}${idSuffix}_r${round + 1}_${i}`,
        competition,
        stage,
        group,
        round: round + 1,
        roundLabel: group ? `Grupo ${group} • ${roundPrefix} ${round + 1}` : `${roundPrefix} ${round + 1}`,
        date: matchDate,
        homeClubId: home,
        awayClubId: away,
        played: false,
      });
    }

    const last = list.pop()!;
    list.splice(1, 0, last);
  }

  return fixtures;
}

const STATE_2027_SCHEDULE: Partial<Record<StateCompId, { start: string; endGroup: string }>> = {
  pernambucano: { start: '01-02', endGroup: '02-14' },
  mineiro: { start: '01-03', endGroup: '02-21' },
  cearense: { start: '01-03', endGroup: '02-21' },
  goiano: { start: '01-03', endGroup: '02-21' },
  paranaense: { start: '01-03', endGroup: '02-21' },
  paulistao: { start: '01-09', endGroup: '02-14' },
  gaucho: { start: '01-09', endGroup: '02-21' },
  baiano: { start: '01-09', endGroup: '02-21' },
  catarinense: { start: '01-09', endGroup: '02-21' },
  paraense: { start: '01-09', endGroup: '02-21' },
  alagoano: { start: '01-09', endGroup: '02-21' },
  potiguar: { start: '01-09', endGroup: '02-21' },
  amazonense: { start: '01-09', endGroup: '02-21' },
  matogrossense: { start: '01-09', endGroup: '02-21' },
  candango: { start: '01-09', endGroup: '02-21' },
  maranhense: { start: '01-09', endGroup: '02-21' },
  sergipano: { start: '01-09', endGroup: '02-21' },
  piauiense: { start: '01-09', endGroup: '02-21' },
  sulmatogrossense: { start: '01-09', endGroup: '02-21' },
  acreano: { start: '01-09', endGroup: '02-21' },
  capixaba: { start: '01-12', endGroup: '02-23' },
  carioca: { start: '01-13', endGroup: '02-21' },
  paraibano: { start: '01-16', endGroup: '02-24' },
};

// Generates a conflict-free 16-club round-robin matrix with 15 disjoint rounds of 8 matches
function buildRoundRobinRounds(clubIds: string[]): [string, string][][] {
  const list = [...clubIds];
  if (list.length % 2 === 1) list.push('__BYE__');
  const n = list.length;
  const rounds: [string, string][][] = [];
  for (let r = 0; r < n - 1; r++) {
    const pairs: [string, string][] = [];
    for (let i = 0; i < n / 2; i++) {
      const a = list[i];
      const b = list[n - 1 - i];
      if (a !== '__BYE__' && b !== '__BYE__') pairs.push([a, b]);
    }
    rounds.push(pairs);
    const last = list.pop()!;
    list.splice(1, 0, last);
  }
  return rounds;
}

function pairMatches(pair: [string, string], a: string, b: string): boolean {
  return (pair[0] === a && pair[1] === b) || (pair[0] === b && pair[1] === a);
}

// Reorders rounds so desired single match(es) land on specific round indices while keeping a valid round-robin
function assignRoundDateMap(
  rounds: [string, string][][],
  desired: { roundIdx: number; a: string; b: string; forceHome?: string }[]
): [string, string][][] {
  const out = rounds.map((r) => r.map((p): [string, string] => [p[0], p[1]]));
  for (const d of desired) {
    if (d.roundIdx < 0 || d.roundIdx >= out.length) continue;
    const foundIdx = out.findIndex((r) => r.some((p) => pairMatches(p, d.a, d.b)));
    if (foundIdx === -1) continue;
    if (foundIdx !== d.roundIdx) {
      const tmp = out[d.roundIdx];
      out[d.roundIdx] = out[foundIdx];
      out[foundIdx] = tmp;
    }
    if (d.forceHome) {
      const m = out[d.roundIdx].find((p) => pairMatches(p, d.a, d.b));
      if (m && m[0] !== d.forceHome) {
        const tmp = m[0];
        m[0] = m[1];
        m[1] = tmp;
      }
    }
  }
  return out;
}

/**
 * Paulistão 2027 — Real FPF "Champions League" League Phase:
 * 16 clubs, 8 rounds (09/01 to 14/02/2027), exact Round 1 clashes and ALL 6 exact classic dates.
 * Every club plays exactly 8 unique matches with zero conflicts.
 */
function generatePaulistao2027Fixtures(year: number, clubIds: string[]): Fixture[] {
  const lockedRounds: { date: string; altDate?: string; pairs: [string, string][] }[] = [
    // R1 (09/01 e 10/01/2027) — Real FPF opening round
    {
      date: `${year}-01-09`,
      altDate: `${year}-01-10`,
      pairs: [
        ['corinthians', 'novorizontino'],
        ['ferroviaria', 'portuguesa'],
        ['santos', 'guarani'],
        ['sao_paulo', 'mirassol'],
        ['palmeiras', 'ponte_preta'],
        ['bragantino', 'botafogo_sp'],
        ['santo_andre', 'sao_bernardo'],
        ['ituano', 'inter_limeira'],
      ],
    },
    // R2 (13/01/2027) — Palmeiras × Santos
    { date: `${year}-01-13`, pairs: [['palmeiras', 'santos']] },
    // R3 (17/01/2027) — São Paulo × Corinthians
    { date: `${year}-01-17`, pairs: [['sao_paulo', 'corinthians']] },
    // R4 (20/01/2027) — Santos × São Paulo
    { date: `${year}-01-20`, pairs: [['santos', 'sao_paulo']] },
    // R5 (24/01/2027) — Corinthians × Santos
    { date: `${year}-01-24`, pairs: [['corinthians', 'santos']] },
    // R6 (31/01/2027) — Palmeiras × Corinthians
    { date: `${year}-01-31`, pairs: [['palmeiras', 'corinthians']] },
    // R7 (06/02/2027) — São Paulo × Palmeiras
    { date: `${year}-02-06`, pairs: [['sao_paulo', 'palmeiras']] },
    // R8 (14/02/2027) — Closing round of league phase
    { date: `${year}-02-14`, pairs: [] },
  ];

  const valid = new Set(clubIds);
  const usedKey = new Set<string>();
  const pairKey = (a: string, b: string) => (a < b ? `${a}|${b}` : `${b}|${a}`);

  const fixtures: Fixture[] = [];

  // Record locked pairs first so later rounds never repeat them
  lockedRounds.forEach((lr) => {
    lr.pairs = lr.pairs.filter(([a, b]) => valid.has(a) && valid.has(b));
    lr.pairs.forEach(([a, b]) => usedKey.add(pairKey(a, b)));
  });

  // Fill remaining slots in each round using deterministic backtracking (guaranteed perfect matching of 16)
  const fillRound = (already: [string, string][]): [string, string][] | null => {
    const busy = new Set<string>();
    already.forEach(([a, b]) => {
      busy.add(a);
      busy.add(b);
    });
    const remaining = clubIds.filter((id) => !busy.has(id));
    const added: [string, string][] = [];

    const backtrack = (rem: string[]): boolean => {
      if (rem.length === 0) return true;
      const first = rem[0];
      for (let i = 1; i < rem.length; i++) {
        const opp = rem[i];
        const k = pairKey(first, opp);
        if (usedKey.has(k)) continue;
        usedKey.add(k);
        added.push([first, opp]);
        const nextRem = rem.filter((_, idx) => idx !== 0 && idx !== i);
        if (backtrack(nextRem)) return true;
        added.pop();
        usedKey.delete(k);
      }
      return false;
    };

    if (!backtrack(remaining)) return null;
    return [...already, ...added];
  };

  lockedRounds.forEach((lr, rIdx) => {
    const completed = fillRound(lr.pairs) || lr.pairs;
    completed.forEach(([home, away], mIdx) => {
      // Split Round 1 realistically across Sat 09/01 and Sun 10/01, and move Palmeiras' R5 match off Supercopa day (24/01)
      let date =
        rIdx === 0 && lr.altDate && (home === 'santos' || home === 'sao_paulo' || home === 'santo_andre' || home === 'ituano')
          ? lr.altDate
          : lr.date;
      if (rIdx === 4 && (home === 'palmeiras' || away === 'palmeiras') && !(home === 'corinthians' && away === 'santos')) {
        date = `${year}-01-22`;
      }
      fixtures.push({
        id: `paulistao_r${rIdx + 1}_${mIdx}_${year}`,
        competition: 'paulistao',
        stage: 'group',
        round: rIdx + 1,
        roundLabel: `Rodada ${rIdx + 1}`,
        date,
        homeClubId: home,
        awayClubId: away,
        played: false,
      });
    });
  });

  return fixtures;
}

function generateStateChampionshipFixtures(
  clubs: Record<string, Club>,
  seasonStartJan: string
): { fixtures: Fixture[]; stateGroups: Record<string, Record<string, string>> } {
  const year = Number(seasonStartJan.slice(0, 4));
  const fixtures: Fixture[] = [];
  const stateGroups: Record<string, Record<string, string>> = {};
  const stateIds = Object.keys(STATE_COMPETITIONS).filter((id) => id !== 'copa_nordeste') as StateCompId[];

  // Real 2027 key dates / opening matches per federation
  const realKeyDates: Partial<
    Record<StateCompId, { roundIdx: number; a: string; b: string; forceHome?: string }[]>
  > = {
    baiano: [
      // Real 2027 Ba-Vi on Round 5 (23/01/2027, Arena Fonte Nova)
      { roundIdx: 4, a: 'bahia', b: 'vitoria', forceHome: 'bahia' },
    ],
    paranaense: [
      { roundIdx: 0, a: 'sao_joseense', b: 'cascavel', forceHome: 'sao_joseense' },
      { roundIdx: 2, a: 'coritiba', b: 'parana', forceHome: 'coritiba' },
      { roundIdx: 3, a: 'athletico_pr', b: 'coritiba', forceHome: 'athletico_pr' },
    ],
    goiano: [
      // Real 2027 Round 2: Vila Nova × Goiás
      { roundIdx: 1, a: 'vila_nova', b: 'goias', forceHome: 'vila_nova' },
    ],
    carioca: [
      { roundIdx: 0, a: 'flamengo', b: 'boavista_rj', forceHome: 'flamengo' },
    ],
    mineiro: [
      { roundIdx: 0, a: 'atletico_mg', b: 'itabirito', forceHome: 'atletico_mg' },
    ],
    gaucho: [
      { roundIdx: 0, a: 'gremio', b: 'ypiranga', forceHome: 'gremio' },
    ],
    pernambucano: [
      { roundIdx: 0, a: 'sport', b: 'decisao_pe', forceHome: 'sport' },
    ],
    cearense: [
      { roundIdx: 0, a: 'ferroviario', b: 'floresta', forceHome: 'ferroviario' },
    ],
    catarinense: [
      { roundIdx: 0, a: 'santa_catarina', b: 'brusque', forceHome: 'santa_catarina' },
    ],
    alagoano: [
      { roundIdx: 0, a: 'murici', b: 'csa', forceHome: 'murici' },
    ],
    paraense: [
      { roundIdx: 0, a: 'cameta', b: 'castanhal', forceHome: 'cameta' },
    ],
    potiguar: [
      { roundIdx: 0, a: 'abc', b: 'laguna_rn', forceHome: 'abc' },
    ],
  };

  // Explicit exact Round 1 pairings (guaranteed disjoint clubs!) for real 2027 openers
  const exactOpeners: Partial<Record<StateCompId, { pairs: [string, string][]; altDate?: string; altHome?: string[] }>> = {
    carioca: {
      pairs: [
        ['botafogo', 'sampaio_correa_rj'],
        ['fluminense', 'volta_redonda'],
        ['vasco', 'madureira'],
        ['bangu', 'portuguesa_rj'],
        ['flamengo', 'boavista_rj'],
        ['nova_iguacu', 'marica'],
      ],
      altDate: `${year}-01-14`,
      altHome: ['bangu', 'flamengo'],
    },
    mineiro: {
      pairs: [
        ['pouso_alegre', 'america_mg'],
        ['tombense', 'democrata_gv'],
        ['ipatinga', 'athletic_mg'],
        ['betim', 'uberlandia'],
        ['villa_nova_mg', 'cruzeiro'],
        ['atletico_mg', 'itabirito'],
      ],
      altDate: `${year}-01-06`,
      altHome: ['betim', 'villa_nova_mg', 'atletico_mg'],
    },
    gaucho: {
      pairs: [
        ['sao_jose_rs', 'internacional'],
        ['gremio', 'ypiranga'],
        ['monsoon', 'brasil_pelotas'],
        ['guarany_bage', 'juventude'],
        ['caxias', 'novo_hamburgo'],
        ['avenida_rs', 'pelotas'],
      ],
      altDate: `${year}-01-10`,
      altHome: ['guarany_bage', 'caxias', 'avenida_rs'],
    },
    pernambucano: {
      pairs: [
        ['sport', 'decisao_pe'],
        ['nautico', 'central'],
        ['santa_cruz', 'petrolina'],
        ['retro', 'maguary'],
        ['afogados', 'jaguar_pe'],
      ],
      altDate: `${year}-01-03`,
      altHome: ['nautico', 'afogados'],
    },
    cearense: {
      pairs: [
        ['ferroviario', 'floresta'],
        ['horizonte', 'ceara'],
        ['maracana_ce', 'iguatu'],
        ['fortaleza', 'tirol_ce'],
        ['barbalha', 'cariri'],
      ],
      altDate: `${year}-01-05`,
      altHome: ['ferroviario', 'horizonte'],
    },
  };

  for (const stateId of stateIds) {
    const participants = Object.values(clubs)
      .filter((c) => c.stateCompId === stateId)
      .sort((a, b) => b.reputation - a.reputation);

    if (participants.length < 2) continue;

    if (stateId === 'paulistao' && participants.length === 16) {
      fixtures.push(...generatePaulistao2027Fixtures(year, participants.map((c) => c.id)));
      continue;
    }

    const sched = STATE_2027_SCHEDULE[stateId] || { start: '01-09', endGroup: '02-21' };
    const startDate = `${year}-${sched.start}`;
    const endDate = `${year}-${sched.endGroup}`;
    const isDouble = stateId === 'piauiense' || stateId === 'sulmatogrossense' || stateId === 'acreano';
    const baseRounds = buildRoundRobinRounds(participants.map((c) => c.id));
    const orderedFirst = realKeyDates[stateId]
      ? assignRoundDateMap(baseRounds, realKeyDates[stateId]!)
      : baseRounds;

    let allRounds: [string, string][][] = isDouble
      ? [
          ...orderedFirst,
          ...orderedFirst.map((r) => r.map(([h, a]): [string, string] => [a, h])),
        ]
      : orderedFirst;

    // Exact opener matrix: order circle-method vertices so Round 1 IS cleanOpener, guaranteeing a complete conflict-free N-1 round-robin
    const opener = exactOpeners[stateId];
    if (opener && !isDouble) {
      const validIds = new Set(participants.map((c) => c.id));
      const cleanOpener = opener.pairs.filter(([a, b]) => validIds.has(a) && validIds.has(b));
      const usedInOpener = new Set(cleanOpener.flatMap(([a, b]) => [a, b]));
      if (cleanOpener.length * 2 === participants.length && usedInOpener.size === participants.length) {
        const n = participants.length;
        const orderedIds = new Array<string>(n);
        cleanOpener.forEach(([home, away], k) => {
          orderedIds[k] = home;
          orderedIds[n - 1 - k] = away;
        });
        const openerRounds = buildRoundRobinRounds(orderedIds);
        allRounds = realKeyDates[stateId]
          ? assignRoundDateMap(
              openerRounds,
              realKeyDates[stateId]!.filter((d) => d.roundIdx > 0)
            )
          : openerRounds;
      }
    }

    const totalRounds = allRounds.length;
    const spanDays = Math.max(
      totalRounds * 3,
      Math.round((new Date(endDate + 'T12:00:00').getTime() - new Date(startDate + 'T12:00:00').getTime()) / 86_400_000)
    );
    const stepDays = totalRounds > 1 ? Math.max(3, Math.floor(spanDays / (totalRounds - 1))) : 0;

    allRounds.forEach((pairs, rIdx) => {
      const defaultDate = addDays(startDate, rIdx * stepDays);
      // Pin Ba-Vi exact date on 23/01/2027, Atletiba on 16/01/2027, Coritiba x Paraná on 13/01/2027
      let roundDate = defaultDate;
      if (stateId === 'baiano' && rIdx === 4) roundDate = `${year}-01-23`;
      if (stateId === 'paranaense' && rIdx === 2) roundDate = `${year}-01-13`;
      if (stateId === 'paranaense' && rIdx === 3) roundDate = `${year}-01-16`;

      pairs.forEach(([home, away], mIdx) => {
        const matchDate =
          rIdx === 0 && opener?.altDate && opener.altHome?.includes(home) ? opener.altDate : roundDate;
        fixtures.push({
          id: `${stateId}_r${rIdx + 1}_${mIdx}_${year}`,
          competition: stateId,
          stage: 'group',
          round: rIdx + 1,
          roundLabel: `Rodada ${rIdx + 1}`,
          date: matchDate,
          homeClubId: home,
          awayClubId: away,
          played: false,
        });
      });
    });
  }

  return { fixtures, stateGroups };
}

function generateSerieDFixtures(
  serieDClubs: Club[],
  startDate: string
): { fixtures: Fixture[]; serieDGroups: Record<string, string> } {
  const groupKeys = ['A1', 'A2', 'A3', 'A4', 'A5', 'A6', 'A7', 'A8'];
  const groups: Record<string, string[]> = {
    A1: [],
    A2: [],
    A3: [],
    A4: [],
    A5: [],
    A6: [],
    A7: [],
    A8: [],
  };
  const serieDGroups: Record<string, string> = {};

  // Use official CBF regional group map first; distribute any newly relegated clubs evenly
  const unassigned: Club[] = [];
  for (const club of serieDClubs) {
    const mapped = SERIE_D_GROUP_MAP[club.id];
    if (mapped && groups[mapped]) {
      groups[mapped].push(club.id);
      serieDGroups[club.id] = mapped;
    } else {
      unassigned.push(club);
    }
  }
  unassigned.forEach((club) => {
    const target = [...groupKeys].sort((a, b) => groups[a].length - groups[b].length)[0];
    groups[target].push(club.id);
    serieDGroups[club.id] = target;
  });

  const fixtures: Fixture[] = [];
  for (const gKey of groupKeys) {
    if (groups[gKey].length < 2) continue;
    fixtures.push(
      ...generateRoundRobinFixtures(groups[gKey], 'serie_d', startDate, 7, {
        doubleRound: true,
        stage: 'group',
        group: gKey,
        idSuffix: `g${gKey}`,
      })
    );
  }

  return { fixtures, serieDGroups };
}

function generateCupRoundOne(clubs: Record<string, Club>, startDate: string): Fixture[] {
  const top16 = Object.values(clubs)
    .sort((a, b) => b.reputation - a.reputation)
    .slice(0, 16)
    .map((c) => c.id);

  const shuffled = [...top16].sort((a, b) => (a > b ? 1 : -1));
  const pairs: Fixture[] = [];
  for (let i = 0; i < 8; i++) {
    pairs.push({
      id: `copa_mundial_r1_${i}`,
      competition: 'copa_mundial',
      stage: 'knockout',
      round: 1,
      roundLabel: 'Oitavas de Final',
      date: addDays(startDate, 24),
      homeClubId: shuffled[i],
      awayClubId: shuffled[15 - i],
      played: false,
    });
  }
  return pairs;
}

function generateGroupCupFixtures(
  clubIds: string[],
  competition: 'libertadores' | 'champions_league',
  startDate: string,
  intervalDays = 14
): { fixtures: Fixture[]; groups: Record<string, string> } {
  const uniqueIds = Array.from(new Set(clubIds)).slice(0, 16);
  const groupKeys = ['A', 'B', 'C', 'D'];
  const bucket: Record<string, string[]> = { A: [], B: [], C: [], D: [] };
  const groups: Record<string, string> = {};

  // Snake-seed into 4 balanced groups of 4
  uniqueIds.forEach((id, idx) => {
    const row = Math.floor(idx / 4);
    const col = row % 2 === 0 ? idx % 4 : 3 - (idx % 4);
    const gKey = groupKeys[col];
    bucket[gKey].push(id);
    groups[id] = gKey;
  });

  const fixtures: Fixture[] = [];
  for (const gKey of groupKeys) {
    if (bucket[gKey].length < 2) continue;
    fixtures.push(
      ...generateRoundRobinFixtures(bucket[gKey], competition, startDate, intervalDays, {
        doubleRound: true,
        stage: 'group',
        group: gKey,
        idSuffix: `g${gKey}`,
      })
    );
  }
  return { fixtures, groups };
}

function generateKnockoutPairs(
  clubIds: string[],
  competition: CompetitionType,
  matchDate: string,
  roundLabel: string
): Fixture[] {
  const list = Array.from(new Set(clubIds));
  const count = Math.floor(list.length / 2);
  const fixtures: Fixture[] = [];
  for (let i = 0; i < count; i++) {
    fixtures.push({
      id: `${competition}_ko_r1_${i}_${matchDate.slice(0, 4)}`,
      competition,
      stage: 'knockout',
      round: 1,
      roundLabel,
      date: matchDate,
      homeClubId: list[i],
      awayClubId: list[list.length - 1 - i],
      played: false,
    });
  }
  return fixtures;
}

function generateSeasonFixtures(
  clubs: Record<string, Club>,
  seasonYear: number,
  options?: {
    activeCountries?: string[];
    supercopaPair?: [string, string];
    libertadoresOverride?: string[];
  }
): {
  fixtures: Fixture[];
  stateGroups: Record<string, Record<string, string>>;
  serieDGroups: Record<string, string>;
  cupGroups: Record<string, Record<string, string>>;
} {
  const activeSet = new Set(
    options?.activeCountries && options.activeCountries.length > 0
      ? options.activeCountries
      : DEFAULT_ACTIVE_COUNTRIES
  );
  const isCountryActive = (country: string) => activeSet.has(country);

  const hasBrazil = isCountryActive('Brasil');
  const hasArgentina = isCountryActive('Argentina');
  const hasConmebolOther = ['Bolívia', 'Chile', 'Colômbia', 'Equador', 'Paraguai', 'Peru', 'Uruguai', 'Venezuela'].some(isCountryActive);
  const hasEngland = isCountryActive('Inglaterra');
  const hasEuropeOther = ['Espanha', 'Itália', 'Alemanha', 'França'].some(isCountryActive);

  // Real 2027 CBF calendar dates (including FIFA Women's World Cup pause in Brazil: 17 Jun – 28 Jul 2027)
  const janStart = `${seasonYear}-01-10`;
  const serieAStart = `${seasonYear}-01-27`;
  const serieBStart = `${seasonYear}-03-20`;
  const serieCDStart = `${seasonYear}-04-04`;
  const euStart = `${seasonYear}-08-15`;
  const cbfPause = seasonYear === 2027 ? { start: '2027-06-17', end: '2027-07-28' } : undefined;

  const fixtures: Fixture[] = [];
  let stateGroups: Record<string, Record<string, string>> = {};
  let serieDGroups: Record<string, string> = {};
  const cupGroups: Record<string, Record<string, string>> = {};

  if (hasBrazil) {
    // 1) State championships (Jan 10 – Mar 07, real compact cadence)
    const stateRes = generateStateChampionshipFixtures(clubs, janStart);
    fixtures.push(...stateRes.fixtures);
    stateGroups = stateRes.stateGroups;

    // 2) Supercopa do Brasil 2027 (Flamengo × Palmeiras on 2027-01-24, Mané Garrincha)
    const [supH, supA] = options?.supercopaPair || ['flamengo', 'palmeiras'];
    if (clubs[supH] && clubs[supA] && supH !== supA) {
      fixtures.push({
        id: `supercopa_brasil_final_${seasonYear}`,
        competition: 'supercopa_brasil',
        stage: 'knockout',
        round: 1,
        roundLabel: 'Final Única • Mané Garrincha',
        date: `${seasonYear}-01-24`,
        homeClubId: supH,
        awayClubId: supA,
        played: false,
      });
    }

    // 3) Brasileirão Série A (20 clubs, 38 rounds, Jan 27 – Dec 01 with Jun–Jul pause)
    const serieAIds = Object.values(clubs)
      .filter((c) => c.leagueId === 'brasileirao')
      .map((c) => c.id);
    fixtures.push(
      ...generateRoundRobinFixtures(serieAIds, 'brasileirao', serieAStart, 7, {
        pauseWindow: cbfPause,
      })
    );

    // 4) Brasileirão Série B (20 clubs, 38 rounds, Mar 20 – Nov 27)
    const serieBIds = Object.values(clubs)
      .filter((c) => c.leagueId === 'serie_b')
      .map((c) => c.id);
    fixtures.push(
      ...generateRoundRobinFixtures(serieBIds, 'serie_b', serieBStart, 6, {
        pauseWindow: cbfPause,
      })
    );

    // 5) Brasileirão Série C (24 clubs, 23 rounds → Quadrangulares → Final)
    const serieCIds = Object.values(clubs)
      .filter((c) => c.leagueId === 'serie_c')
      .map((c) => c.id);
    fixtures.push(
      ...generateRoundRobinFixtures(serieCIds, 'serie_c', serieCDStart, 6, {
        doubleRound: false,
        stage: 'league',
      })
    );

    // 6) Brasileirão Série D (64 clubs, 8 regional groups A1–A8)
    const serieDClubs = Object.values(clubs).filter((c) => c.leagueId === 'serie_d');
    const serieDRes = generateSerieDFixtures(serieDClubs, addDays(serieCDStart, 1));
    fixtures.push(...serieDRes.fixtures);
    serieDGroups = serieDRes.serieDGroups;

    // 7) Copa do Brasil 2027 (32 Brazilian clubs, Feb 03 start)
    const copaBrPool = [
      ...serieAIds,
      ...Object.values(clubs)
        .filter((c) => c.leagueId === 'serie_b')
        .sort((a, b) => b.reputation - a.reputation)
        .slice(0, 12)
        .map((c) => c.id),
    ].slice(0, 32);
    if (copaBrPool.length >= 16) {
      fixtures.push(
        ...generateKnockoutPairs(copaBrPool, 'copa_brasil', `${seasonYear}-02-03`, 'Dezesseis-avos de Final')
      );
    }
  }

  // 8) South American domestic leagues (Argentina & CONMEBOL Elite)
  if (hasArgentina) {
    const argIds = Object.values(clubs)
      .filter((c) => c.leagueId === 'argentina_elite')
      .map((c) => c.id);
    if (argIds.length >= 2) {
      fixtures.push(...generateRoundRobinFixtures(argIds, 'argentina_elite', `${seasonYear}-02-07`, 14));
    }
  }
  if (hasConmebolOther) {
    const conIds = Object.values(clubs)
      .filter((c) => c.leagueId === 'conmebol_elite' && isCountryActive(c.country))
      .map((c) => c.id);
    if (conIds.length >= 2) {
      fixtures.push(...generateRoundRobinFixtures(conIds, 'conmebol_elite', `${seasonYear}-02-08`, 14));
    }
  }

  // National leagues for all other active CONMEBOL associations.
  const southAmericanLeagueIds = Object.values(LEAGUES)
    .filter((league) =>
      league.continent === 'america_sul' &&
      league.tier !== undefined &&
      league.tier <= 2 &&
      !['Brasil', 'América do Sul'].includes(league.country) &&
      activeSet.has(league.country) &&
      !['argentina_elite', 'conmebol_elite'].includes(league.id)
    )
    .map((league) => league.id);
  southAmericanLeagueIds.forEach((leagueId) => {
    const league = LEAGUES[leagueId];
    const ids = Object.values(clubs).filter((club) => club.leagueId === leagueId).map((club) => club.id);
    if (ids.length >= 2) {
      const monthStart = league.tier === 1 ? '02-01' : '02-21';
      // Large 30-36 club divisions play a single round-robin (29/35 dates) so the full league finishes in-year.
      const useSingleRound = ids.length > 20;
      const spacing = useSingleRound ? (ids.length > 30 ? 8 : 9) : 7;
      fixtures.push(
        ...generateRoundRobinFixtures(ids, leagueId, `${seasonYear}-${monthStart}`, spacing, {
          doubleRound: !useSingleRound,
        })
      );
    }
  });

  // 9) CONMEBOL Libertadores 2027 (16 real qualifiers, 4 groups A–D × 4)
  if (hasBrazil || hasArgentina || hasConmebolOther) {
    const defaultLib2027 = [
      'palmeiras',
      'flamengo',
      'river_plate',
      'boca_juniors',
      'fluminense',
      'cruzeiro',
      'gremio',
      'penarol',
      'bahia',
      'athletico_pr',
      'santos',
      'ind_del_valle',
      'olimpia',
      'colo_colo',
      'rosario_central',
      'argentinos_jrs',
    ];
    const libSource = (options?.libertadoresOverride && options.libertadoresOverride.length >= 8
      ? options.libertadoresOverride
      : defaultLib2027
    ).filter((id) => Boolean(clubs[id]));
    const fallbackSA = Object.values(clubs)
      .filter((c) => ['Brasil', 'Argentina', 'Bolívia', 'Chile', 'Colômbia', 'Equador', 'Paraguai', 'Peru', 'Uruguai', 'Venezuela'].includes(c.country))
      .sort((a, b) => b.reputation - a.reputation)
      .map((c) => c.id);
    const lib16 = Array.from(new Set([...libSource, ...fallbackSA])).slice(0, 16);
    if (lib16.length >= 8) {
      const libRes = generateGroupCupFixtures(lib16, 'libertadores', `${seasonYear}-02-17`, 14);
      fixtures.push(...libRes.fixtures);
      cupGroups.libertadores = libRes.groups;
    }

    // 10) CONMEBOL Sul-Americana 2027 (16 Brazilian Série A/B clubs not in Libertadores)
    const libSet = new Set(lib16);
    const sula16 = Object.values(clubs)
      .filter(
        (c) =>
          c.country === 'Brasil' &&
          !libSet.has(c.id) &&
          (c.leagueId === 'brasileirao' || c.leagueId === 'serie_b')
      )
      .sort((a, b) => b.reputation - a.reputation)
      .slice(0, 16)
      .map((c) => c.id);
    if (sula16.length >= 8) {
      fixtures.push(
        ...generateKnockoutPairs(sula16, 'sulamericana', `${seasonYear}-03-10`, 'Oitavas de Final')
      );
    }
  }

  // 11) European Leagues (1st & 2nd divisions of England, Spain, Italy, Germany, France) & UEFA Champions League
  const europeanLeagueIds: LeagueId[] = [
    'premier_league',
    'championship',
    'laliga',
    'laliga2',
    'serie_a_ita',
    'serie_b_ita',
    'bundesliga',
    'bundesliga2',
    'ligue1',
    'ligue2',
  ];
  europeanLeagueIds.forEach((lid) => {
    const lg = LEAGUES[lid];
    if (!lg || !isCountryActive(lg.country)) return;
    const ids = Object.values(clubs)
      .filter((c) => c.leagueId === lid)
      .map((c) => c.id);
    if (ids.length >= 2) {
      // >20 club leagues (Championship 24, LaLiga 2 22) use single round-robin to stay crisp & finish cleanly
      const useSingleRound = ids.length > 20;
      const spacing = useSingleRound ? 7 : 7;
      fixtures.push(
        ...generateRoundRobinFixtures(ids, lid, euStart, spacing, {
          doubleRound: !useSingleRound,
        })
      );
    }
  });
  if (hasEngland || hasEuropeOther) {
    const topEuroLeagues = new Set<LeagueId>([
      'premier_league',
      'laliga',
      'serie_a_ita',
      'bundesliga',
      'ligue1',
    ]);
    const ucl16 = Object.values(clubs)
      .filter((c) => topEuroLeagues.has(c.leagueId) && isCountryActive(c.country))
      .sort((a, b) => b.reputation - a.reputation)
      .slice(0, 16)
      .map((c) => c.id);
    if (ucl16.length >= 8) {
      const uclRes = generateGroupCupFixtures(ucl16, 'champions_league', `${seasonYear}-09-15`, 14);
      fixtures.push(...uclRes.fixtures);
      cupGroups.champions_league = uclRes.groups;
    }
  }

  // 12) Copa Mundial de Clubes (top 16 from active database)
  const activeClubMap: Record<string, Club> = {};
  Object.values(clubs).forEach((c) => {
    if (isCountryActive(c.country)) activeClubMap[c.id] = c;
  });
  const worldPool = Object.keys(activeClubMap).length >= 16 ? activeClubMap : clubs;
  fixtures.push(...generateCupRoundOne(worldPool, `${seasonYear}-05-15`));

  fixtures.sort((a, b) => a.date.localeCompare(b.date));
  return { fixtures, stateGroups, serieDGroups, cupGroups };
}

function generateYouthProspects(clubId: string, clubRep: number): Record<string, Player> {
  const firstNames = ['Lucas', 'Matheus', 'Gabriel', 'Enzo', 'Cauã', 'Pedro', 'Rafael', 'Arthur', 'Davi', 'Bernardo', 'Thiago', 'Vinícius', 'Gustavo', 'Bruno'];
  const lastNames = ['Almeida', 'Santos', 'Oliveira', 'Ferreira', 'Costa', 'Mendes', 'Ribeiro', 'Carvalho', 'Barbosa', 'Teixeira', 'Nogueira', 'Rocha'];
  const positions: PositionCode[] = ['GOL', 'ZAG', 'LE', 'LD', 'VOL', 'MC', 'MEI', 'PE', 'PD', 'ATA'];

  const youth: Record<string, Player> = {};
  for (let i = 0; i < 6; i++) {
    const pos = positions[(i * 2 + 1) % positions.length];
    const age = 16 + (i % 4);
    const overall = clamp(52 + (clubRep - 55) * 0.45 + (i % 5) * 2, 48, 72);
    const potential = clamp(overall + 14 + (i % 4) * 3, 70, 93);
    const name = `${firstNames[(i * 3 + clubId.length) % firstNames.length]} ${lastNames[(i * 5 + clubId.charCodeAt(0)) % lastNames.length]}`;
    const id = `youth_${clubId}_${i}_${Date.now()}`;
    youth[id] = {
      id,
      clubId,
      name,
      number: 50 + i,
      position: pos,
      altPositions: [],
      age,
      nationality: clubRep > 86 ? 'Europa' : 'Brasil',
      preferredFoot: i % 3 === 0 ? 'Esquerdo' : 'Direito',
      overall,
      potential,
      marketValue: estimateMarketValue(overall, age, pos),
      salary: estimateWeeklySalary(overall, Math.max(55, clubRep - 12)),
      contractUntil: 2029,
      morale: 84,
      condition: 98,
      sharpness: 80,
      injuryDays: 0,
      suspendedMatches: 0,
      transferListed: false,
      isYouth: true,
      individualFocus: 'nenhum',
      attributes: generateAttributes(id, pos, overall, age),
      stats: {
        apps: 0,
        starts: 0,
        minutes: 0,
        goals: 0,
        assists: 0,
        yellowCards: 0,
        redCards: 0,
        cleanSheets: 0,
        xg: 0,
        ratingSum: 0,
        ratingCount: 0,
      },
      form: [],
    };
  }
  return youth;
}

export function createNewCareer(
  managerName: string,
  nationality: string,
  style: ManagerProfile['style'],
  clubId: string,
  config?: {
    activeContinents?: ContinentId[];
    activeCountries?: string[];
  }
): SaveState {
  const { clubs, players } = buildInitialClubsAndPlayers();
  const tactics: Record<string, TacticsConfig> = {};
  Object.values(clubs).forEach((c) => {
    tactics[c.id] = generateDefaultTactics(c, players);
  });

  const userClub = clubs[clubId] || clubs[INITIAL_CLUBS[0].id];
  const baseCountries =
    config?.activeCountries && config.activeCountries.length > 0
      ? config.activeCountries
      : DEFAULT_ACTIVE_COUNTRIES;
  const activeCountries = Array.from(new Set([...baseCountries, userClub.country]));
  const activeContinents: ContinentId[] =
    config?.activeContinents && config.activeContinents.length > 0
      ? Array.from(
          new Set([
            ...config.activeContinents,
            LEAGUES[userClub.leagueId].continent || 'america_sul',
          ])
        )
      : ['america_sul', 'europa'];

  const isSouthAmerican = ['Brasil', 'Argentina', 'Bolívia', 'Chile', 'Colômbia', 'Equador', 'Paraguai', 'Peru', 'Uruguai', 'Venezuela'].includes(userClub.country);
  const startDate = userClub.country === 'Brasil' ? '2027-01-02' : isSouthAmerican ? '2027-02-01' : '2027-08-08';

  const { fixtures, stateGroups, serieDGroups, cupGroups } = generateSeasonFixtures(clubs, 2027, {
    activeCountries,
    supercopaPair: ['flamengo', 'palmeiras'],
  });
  const youthPlayers = generateYouthProspects(userClub.id, userClub.reputation);

  const scouts: ScoutAssignment[] = [
    {
      id: 'scout_sa',
      region: 'america_sul',
      label: 'América do Sul & Brasil',
      scoutName: 'Roberto Mendes',
      progress: 35,
      active: true,
      discoveredPlayerIds: [],
    },
    {
      id: 'scout_eu',
      region: 'europa',
      label: 'Grandes Ligas da Europa',
      scoutName: 'Henrique Tavares',
      progress: 20,
      active: activeContinents.includes('europa'),
      discoveredPlayerIds: [],
    },
    {
      id: 'scout_u21',
      region: 'sub21_global',
      label: 'Joias Sub-21 (Wonderkids)',
      scoutName: 'Carla Nogueira',
      progress: 45,
      active: true,
      discoveredPlayerIds: [],
    },
  ];

  const monthlyWages =
    Object.values(players)
      .filter((p) => p.clubId === clubId)
      .reduce((sum, p) => sum + p.salary, 0) * 4;

  const stateComp = userClub.stateCompId ? STATE_COMPETITIONS[userClub.stateCompId] : null;
  const leagueName = LEAGUES[userClub.leagueId].name;
  const inLibertadores = Boolean(cupGroups.libertadores?.[clubId]);
  const inSupercopa = clubId === 'flamengo' || clubId === 'palmeiras';
  const inChampions = Boolean(cupGroups.champions_league?.[clubId]);

  const extraComps: string[] = [];
  if (inSupercopa) extraComps.push('Supercopa do Brasil (24/01)');
  if (userClub.country === 'Brasil' && (userClub.leagueId === 'brasileirao' || userClub.leagueId === 'serie_b')) {
    extraComps.push('Copa do Brasil');
  }
  if (inLibertadores) extraComps.push('CONMEBOL Libertadores');
  if (inChampions) extraComps.push('UEFA Champions League');

  const inbox: InboxMessage[] = [
    {
      id: `msg_welcome_${Date.now()}`,
      date: startDate,
      from: 'Presidência do Clube',
      role: 'Diretoria Executiva',
      subject: `Bem-vindo ao ${userClub.name}, ${managerName}`,
      body: `É uma honra oficializar sua chegada ao comando técnico do ${userClub.shortName} no Pro Manager 27.\n\nBase carregada: ${activeCountries.length} país(es) (${activeCountries.join(', ')}).\nCompetições em 2027: ${[stateComp?.name, leagueName, ...extraComps].filter(Boolean).join(', ')}.\nObjetivo da diretoria: ${userClub.objective}.\nOrçamento de transferências: ${formatMoney(userClub.transferBudget)}.\nTeto salarial semanal: ${formatMoney(userClub.wageBudget)}.\n\nContamos com sua liderança no ${userClub.stadium} para honrar nossas cores.`,
      category: 'diretoria',
      read: false,
      important: true,
    },
    {
      id: `msg_calendar_${Date.now()}`,
      date: startDate,
      from: 'Comissão Técnica',
      role: 'Auxiliar Técnico',
      subject: stateComp ? `Calendário oficial 2027: ${stateComp.shortName}, ${LEAGUES[userClub.leagueId].shortName} e Copas` : 'Relatório inicial do elenco e tática',
      body: stateComp
        ? `O calendário real dos estaduais de 2027 começa em 02/01 (Pernambucano), 03/01 (Mineiro, Cearense, Goiano e Paranaense), 09/01 (Paulistão em Fase de Liga com clássicos, Gauchão, Baiano e Catarinense) e 13/01 (Carioca). A Supercopa do Brasil (Flamengo × Palmeiras) é em 24/01, a Série A inicia em 27/01 e a Copa do Brasil abre em 03/02.\n\nAjuste a escalação no esquema ${tactics[userClub.id].formation} e gerencie o condicionamento físico para chegar forte às decisões.`
        : `Preparamos a escalação base no esquema ${tactics[userClub.id].formation} com os jogadores em melhor forma física.\n\nRecomendamos revisar a aba Táticas antes da estreia e ajustar o foco semanal de treinamentos.`,
      category: 'competicao',
      read: false,
    },
    {
      id: `msg_scout_${Date.now()}`,
      date: startDate,
      from: 'Carla Nogueira',
      role: 'Chefe de Olheiros',
      subject: 'Monitoramento de jovens promessas ativado',
      body: `Nossa rede de observação iniciou buscas na América do Sul e no mercado global Sub-21. À medida que você avançar os dias da temporada, enviaremos relatórios com joias prontas para contratação.`,
      category: 'olheiro',
      read: true,
    },
  ];

  const firstYouth = Object.values(youthPlayers)[0];
  if (firstYouth) {
    inbox.push({
      id: `msg_youth_${Date.now()}`,
      date: startDate,
      from: 'Coordenação da Base',
      role: 'Sub-20',
      subject: `Destaque da base: ${firstYouth.name} (${firstYouth.age} anos)`,
      body: `O jovem ${firstYouth.position} ${firstYouth.name} vem se destacando nos treinos do Sub-20 e possui potencial estimado elevado. Deseja promovê-lo imediatamente ao elenco principal?`,
      category: 'base',
      read: false,
      action: {
        type: 'youth_intake',
        playerId: firstYouth.id,
        status: 'pending',
      },
    });
  }

  const state: SaveState = {
    version: 5,
    createdAt: new Date().toISOString(),
    seasonYear: 2027,
    currentDate: startDate,
    manager: {
      name: managerName.trim() || 'Técnico',
      nationality,
      style,
      clubId,
      reputation: Math.max(48, Math.min(95, userClub.reputation - 5)),
    },
    clubs,
    players,
    youthPlayers,
    tactics,
    training: {
      focus: 'equilibrado',
      intensity: 'normal',
      restAfterMatch: true,
      weeklyProgress: 0,
    },
    fixtures,
    activeContinents,
    activeCountries,
    stateGroups,
    serieDGroups,
    serieCQuadrangular: {},
    cupGroups,
    inbox,
    shortlist: [],
    scoutedIds: Object.values(players)
      .filter((p) => p.clubId === clubId)
      .map((p) => p.id),
    scouts,
    transfers: [],
    finances: [
      {
        label: isSouthAmerican ? 'Dez/26' : 'Jul/27',
        tickets: Math.round(userClub.stadiumCapacity * 32),
        tv: Math.round(userClub.reputation * 52_000),
        sponsors: Math.round(userClub.reputation * 44_000),
        income: Math.round(userClub.stadiumCapacity * 32 + userClub.reputation * 96_000),
        wages: Math.round(monthlyWages),
        transfers: 0,
        expenses: Math.round(monthlyWages * 1.15),
      },
    ],
    trophies: [],
    careerStats: {
      played: 0,
      won: 0,
      drawn: 0,
      lost: 0,
      goalsFor: 0,
      goalsAgainst: 0,
    },
  };

  ensureInternationalState(state);
  ensureJobMarketState(state);
  saveGameState(state);
  return state;
}

export function getTeamStrength(
  clubId: string,
  state: SaveState
): { overall: number; attack: number; midfield: number; defense: number; gk: number } {
  const tac = state.tactics[clubId];
  const ids = tac?.startingXI?.length === 11 ? tac.startingXI : pickBestLineup(clubId, '4-3-3', state.players).startingXI;
  const xi = ids.map((id) => state.players[id]).filter(Boolean);
  if (xi.length === 0) return { overall: 65, attack: 65, midfield: 65, defense: 65, gk: 65 };

  const avg = (arr: Player[]) =>
    arr.length > 0 ? arr.reduce((s, p) => s + p.overall * (0.8 + (p.condition / 100) * 0.2), 0) / arr.length : 65;

  const gks = xi.filter((p) => p.position === 'GOL');
  const defs = xi.filter((p) => ['ZAG', 'LE', 'LD'].includes(p.position));
  const mids = xi.filter((p) => ['VOL', 'MC', 'ME', 'MD', 'MEI'].includes(p.position));
  const atts = xi.filter((p) => ['PE', 'PD', 'ATA'].includes(p.position));

  return {
    overall: Math.round(avg(xi)),
    attack: Math.round(avg(atts.length ? atts : xi)),
    midfield: Math.round(avg(mids.length ? mids : xi)),
    defense: Math.round(avg(defs.length ? defs : xi)),
    gk: Math.round(avg(gks.length ? gks : xi)),
  };
}

export function calculateStandings(
  competition: CompetitionType,
  state: SaveState,
  options?: { stage?: Fixture['stage']; group?: string }
): StandingRow[] {
  const rows: Record<string, StandingRow> = {};

  const ensureRow = (clubId: string, group?: string) => {
    if (!rows[clubId]) {
      rows[clubId] = {
        clubId,
        group,
        played: 0,
        won: 0,
        drawn: 0,
        lost: 0,
        goalsFor: 0,
        goalsAgainst: 0,
        goalDiff: 0,
        points: 0,
        form: [],
      };
    }
    return rows[clubId];
  };

  // Seed participating clubs so standings show 0-played rows before kick-off
  if (competition in LEAGUES) {
    if (options?.stage === 'quadrangular' && options.group && state.serieCQuadrangular) {
      Object.entries(state.serieCQuadrangular)
        .filter(([, g]) => g === options.group)
        .forEach(([cid]) => ensureRow(cid, options.group));
    } else if (competition === 'serie_d' && options?.group && state.serieDGroups) {
      Object.entries(state.serieDGroups)
        .filter(([, g]) => g === options.group)
        .forEach(([cid]) => ensureRow(cid, options.group));
    } else {
      Object.values(state.clubs)
        .filter((c) => c.leagueId === competition)
        .forEach((c) => ensureRow(c.id, competition === 'serie_d' ? state.serieDGroups?.[c.id] : undefined));
    }
  } else if (competition in STATE_COMPETITIONS) {
    const stateMap = state.stateGroups?.[competition];
    Object.values(state.clubs)
      .filter((c) => c.stateCompId === competition)
      .forEach((c) => {
        const g = stateMap?.[c.id];
        if (options?.group && g !== options.group) return;
        ensureRow(c.id, g);
      });
  } else if (state.cupGroups?.[competition]) {
    const gMap = state.cupGroups[competition];
    Object.entries(gMap).forEach(([cid, g]) => {
      if (options?.group && g !== options.group) return;
      ensureRow(cid, g);
    });
  }

  const relevantFixtures = state.fixtures
    .filter((f) => {
      if (f.competition !== competition || !f.played) return false;
      if (options?.stage) {
        if (f.stage !== options.stage) return false;
      } else if (competition in STATE_COMPETITIONS) {
        // Default state standings exclude knockout matches
        if (f.stage === 'knockout') return false;
      } else if (competition === 'serie_c') {
        if (f.stage && f.stage !== 'league') return false;
      } else if (competition === 'serie_d' || competition === 'libertadores' || competition === 'champions_league') {
        if (f.stage === 'knockout') return false;
      }
      if (options?.group && f.group !== options.group) return false;
      return true;
    })
    .sort((a, b) => a.date.localeCompare(b.date));

  for (const f of relevantFixtures) {
    const h = ensureRow(f.homeClubId, f.group);
    const a = ensureRow(f.awayClubId, f.group);
    if (f.homeGoals === undefined || f.awayGoals === undefined) continue;

    h.played++;
    a.played++;
    h.goalsFor += f.homeGoals;
    h.goalsAgainst += f.awayGoals;
    a.goalsFor += f.awayGoals;
    a.goalsAgainst += f.homeGoals;

    if (f.homeGoals > f.awayGoals) {
      h.won++;
      h.points += 3;
      h.form.push('V');
      a.lost++;
      a.form.push('D');
    } else if (f.awayGoals > f.homeGoals) {
      a.won++;
      a.points += 3;
      a.form.push('V');
      h.lost++;
      h.form.push('D');
    } else {
      h.drawn++;
      a.drawn++;
      h.points += 1;
      a.points += 1;
      h.form.push('E');
      a.form.push('E');
    }
  }

  const isEuroLeague =
    competition in LEAGUES && LEAGUES[competition as LeagueId].continent === 'europa';

  return Object.values(rows)
    .map((r) => ({
      ...r,
      goalDiff: r.goalsFor - r.goalsAgainst,
      form: r.form.slice(-5),
    }))
    .sort((a, b) => {
      if (b.points !== a.points) return b.points - a.points;
      if (isEuroLeague) {
        if (b.goalDiff !== a.goalDiff) return b.goalDiff - a.goalDiff;
        if (b.goalsFor !== a.goalsFor) return b.goalsFor - a.goalsFor;
        return b.won - a.won;
      }
      if (b.won !== a.won) return b.won - a.won;
      if (b.goalDiff !== a.goalDiff) return b.goalDiff - a.goalDiff;
      return b.goalsFor - a.goalsFor;
    });
}

function poissonRandom(lambda: number): number {
  const L = Math.exp(-lambda);
  let k = 0;
  let p = 1;
  do {
    k++;
    p *= Math.random();
  } while (p > L && k < 10);
  return k - 1;
}

/**
 * Fast AI vs AI match simulation (also used for "Simular Resultado" button).
 */
export function simulateQuickMatch(
  fixture: Fixture,
  state: SaveState,
  includeEvents = true
): {
  homeGoals: number;
  awayGoals: number;
  homeXg: number;
  awayXg: number;
  homePossession: number;
  events: MatchEvent[];
  motmPlayerId?: string;
} {
  const hs = getTeamStrength(fixture.homeClubId, state);
  const as = getTeamStrength(fixture.awayClubId, state);

  const diff = (hs.overall - as.overall) / 14;
  const homeLambda = Math.max(0.35, Math.min(3.8, 1.48 + diff * 0.85));
  const awayLambda = Math.max(0.28, Math.min(3.5, 1.15 - diff * 0.8));

  const homeGoals = poissonRandom(homeLambda);
  const awayGoals = poissonRandom(awayLambda);
  const homePossession = clamp(50 + (hs.midfield - as.midfield) * 1.4 + (Math.random() - 0.5) * 10, 32, 68);
  const events: MatchEvent[] = [];

  const homeSquad = (state.tactics[fixture.homeClubId]?.startingXI || [])
    .map((id) => state.players[id])
    .filter(Boolean);
  const awaySquad = (state.tactics[fixture.awayClubId]?.startingXI || [])
    .map((id) => state.players[id])
    .filter(Boolean);

  const pickScorer = (squad: Player[]): Player | undefined => {
    if (!squad.length) return undefined;
    const weighted = squad.map((p) => ({
      p,
      w: p.position === 'ATA' ? 5 : p.position === 'PE' || p.position === 'PD' ? 3.5 : p.position === 'MEI' ? 2.8 : p.position === 'MC' ? 1.5 : p.position === 'GOL' ? 0 : 0.6,
    }));
    const total = weighted.reduce((s, x) => s + x.w, 0);
    let r = Math.random() * total;
    for (const item of weighted) {
      r -= item.w;
      if (r <= 0) return item.p;
    }
    return squad[squad.length - 1];
  };

  const pickAssister = (squad: Player[], scorerId: string): Player | undefined => {
    const eligible = squad.filter((p) => p.id !== scorerId && p.position !== 'GOL');
    if (!eligible.length || Math.random() > 0.78) return undefined;
    const weighted = eligible.map((p) => ({
      p,
      w: p.position === 'MEI' ? 4 : p.position === 'PE' || p.position === 'PD' ? 3.5 : p.position === 'ME' || p.position === 'MD' ? 3.2 : p.position === 'MC' ? 2.4 : p.position === 'LE' || p.position === 'LD' ? 2.0 : p.position === 'ATA' ? 1.8 : 0.7,
    }));
    const total = weighted.reduce((s, x) => s + x.w, 0);
    let r = Math.random() * total;
    for (const item of weighted) {
      r -= item.w;
      if (r <= 0) return item.p;
    }
    return eligible[0];
  };

  for (let i = 0; i < homeGoals; i++) {
    const scorer = pickScorer(homeSquad);
    if (scorer) {
      scorer.stats.goals++;
      scorer.stats.xg = Number((scorer.stats.xg + 0.25 + Math.random() * 0.45).toFixed(2));
      const assister = pickAssister(homeSquad, scorer.id);
      if (assister) assister.stats.assists++;
      if (includeEvents) {
        events.push({
          minute: clamp(4 + Math.floor(Math.random() * 86), 1, 90),
          type: 'goal',
          teamId: fixture.homeClubId,
          playerId: scorer.id,
          playerName: scorer.name,
          assistName: assister?.name,
          text: assister
            ? `GOL de ${scorer.name} (${state.clubs[fixture.homeClubId]?.shortName}), assistência de ${assister.name}!`
            : `GOL de ${scorer.name} (${state.clubs[fixture.homeClubId]?.shortName})!`,
          isHighlight: true,
        });
      }
    }
  }
  for (let i = 0; i < awayGoals; i++) {
    const scorer = pickScorer(awaySquad);
    if (scorer) {
      scorer.stats.goals++;
      scorer.stats.xg = Number((scorer.stats.xg + 0.25 + Math.random() * 0.45).toFixed(2));
      const assister = pickAssister(awaySquad, scorer.id);
      if (assister) assister.stats.assists++;
      if (includeEvents) {
        events.push({
          minute: clamp(4 + Math.floor(Math.random() * 86), 1, 90),
          type: 'goal',
          teamId: fixture.awayClubId,
          playerId: scorer.id,
          playerName: scorer.name,
          assistName: assister?.name,
          text: assister
            ? `GOL de ${scorer.name} (${state.clubs[fixture.awayClubId]?.shortName}), assistência de ${assister.name}!`
            : `GOL de ${scorer.name} (${state.clubs[fixture.awayClubId]?.shortName})!`,
          isHighlight: true,
        });
      }
    }
  }

  const isOfficial = fixture.competition !== 'amistoso';
  let bestMotmId: string | undefined;
  let bestMotmRating = -1;

  const updateTeamStats = (squad: Player[], gf: number, ga: number, clubId: string) => {
    const playedIds = new Set<string>();
    squad.forEach((p) => {
      playedIds.add(p.id);
      p.stats.apps++;
      p.stats.starts++;
      p.stats.minutes += 90;
      if (ga === 0 && p.position === 'GOL') p.stats.cleanSheets++;
      const baseRating = gf > ga ? 7.2 : gf === ga ? 6.7 : 6.2;
      const rating = Math.round(clamp((baseRating + (Math.random() - 0.35) * 1.4) * 10, 52, 96)) / 10;
      if (rating > bestMotmRating) {
        bestMotmRating = rating;
        bestMotmId = p.id;
      }
      p.stats.ratingSum += rating;
      p.stats.ratingCount++;
      p.form = [...p.form.slice(-4), rating];
      p.condition = Math.round(clamp(p.condition - (6 + Math.random() * 5), 62, 100));

      // Realistic cards & official match suspensions
      if (isOfficial && Math.random() < 0.12) {
        p.stats.yellowCards += 1;
        if (p.stats.yellowCards % 3 === 0) {
          p.suspendedMatches += 1;
        }
        if (includeEvents) {
          events.push({
            minute: clamp(8 + Math.floor(Math.random() * 80), 1, 90),
            type: 'yellow',
            teamId: clubId,
            playerId: p.id,
            playerName: p.name,
            text: `Cartão amarelo para ${p.name} (${state.clubs[clubId]?.shortName}).`,
          });
        }
      } else if (isOfficial && Math.random() < 0.008) {
        p.stats.redCards += 1;
        p.suspendedMatches += 1;
        if (includeEvents) {
          events.push({
            minute: clamp(20 + Math.floor(Math.random() * 68), 1, 90),
            type: 'red',
            teamId: clubId,
            playerId: p.id,
            playerName: p.name,
            text: `CARTÃO VERMELHO! ${p.name} (${state.clubs[clubId]?.shortName}) foi expulso!`,
            isHighlight: true,
          });
        }
      }
    });

    if (isOfficial) {
      Object.values(state.players).forEach((p) => {
        if (p.clubId === clubId && !playedIds.has(p.id) && p.suspendedMatches > 0) {
          p.suspendedMatches = Math.max(0, p.suspendedMatches - 1);
        }
      });
    }
  };
  updateTeamStats(homeSquad, homeGoals, awayGoals, fixture.homeClubId);
  updateTeamStats(awaySquad, awayGoals, homeGoals, fixture.awayClubId);

  if (includeEvents) events.sort((a, b) => a.minute - b.minute);

  return {
    homeGoals,
    awayGoals,
    homeXg: Number((homeLambda * (0.85 + Math.random() * 0.3)).toFixed(2)),
    awayXg: Number((awayLambda * (0.85 + Math.random() * 0.3)).toFixed(2)),
    homePossession,
    events,
    motmPlayerId: bestMotmId,
  };
}

function getMatchWinner(f: Fixture): string {
  if ((f.homeGoals || 0) > (f.awayGoals || 0)) return f.homeClubId;
  if ((f.awayGoals || 0) > (f.homeGoals || 0)) return f.awayClubId;
  return f.penaltyWinnerId || f.homeClubId;
}

function recordTrophyOnce(state: SaveState, competitionTitle: string, winnerId: string, body: string): void {
  const yearLabel = `${state.seasonYear}`;
  if (state.trophies.some((t) => t.competition === competitionTitle && t.year === yearLabel)) return;
  state.trophies.push({
    year: yearLabel,
    competition: competitionTitle,
    clubId: winnerId,
  });
  state.inbox.unshift({
    id: `msg_champ_${competitionTitle.replace(/\W+/g, '_')}_${Date.now()}`,
    date: state.currentDate,
    from: 'Federação / CBF',
    role: 'Competição Oficial',
    subject: `${state.clubs[winnerId]?.shortName} conquista ${competitionTitle}!`,
    body,
    category: 'competicao',
    read: false,
    important: winnerId === state.manager.clubId,
  });
}

function advanceKnockoutStage(
  state: SaveState,
  comp: CompetitionType,
  compLabel: string,
  currentRound: number,
  currentMatches: Fixture[],
  daysToNext: number,
  nextRoundLabel: string,
  isFinal: boolean
): void {
  if (currentMatches.length === 0 || !currentMatches.every((f) => f.played)) return;

  if (isFinal) {
    const finalMatch = currentMatches[0];
    const winnerId = getMatchWinner(finalMatch);
    recordTrophyOnce(
      state,
      compLabel,
      winnerId,
      winnerId === state.manager.clubId
        ? `Parabéns! Sua equipe levantou a taça de ${compLabel} após uma grande decisão. A diretoria e a torcida celebram a conquista!`
        : `O ${state.clubs[winnerId]?.name} sagrou-se campeão de ${compLabel}.`
    );
    return;
  }

  const nextRound = currentRound + 1;
  const exists = state.fixtures.some((f) => f.competition === comp && f.stage === 'knockout' && f.round === nextRound);
  if (exists) return;

  const winners = currentMatches.map(getMatchWinner);
  const nextDate = addDays(state.currentDate, daysToNext);
  for (let i = 0; i < winners.length; i += 2) {
    if (!winners[i + 1]) break;
    state.fixtures.push({
      id: `${comp}_ko_r${nextRound}_${i / 2}_${state.seasonYear}`,
      competition: comp,
      stage: 'knockout',
      round: nextRound,
      roundLabel: nextRoundLabel,
      date: nextDate,
      homeClubId: winners[i],
      awayClubId: winners[i + 1],
      played: false,
    });
  }
  state.fixtures.sort((a, b) => a.date.localeCompare(b.date));
}

export function checkAndAdvanceCupRounds(state: SaveState): void {
  // 1) Supercopa do Brasil (single-leg final)
  const supFixtures = state.fixtures.filter((f) => f.competition === 'supercopa_brasil');
  if (supFixtures.length > 0 && supFixtures.every((f) => f.played)) {
    advanceKnockoutStage(
      state,
      'supercopa_brasil',
      `Supercopa do Brasil ${state.seasonYear}`,
      1,
      supFixtures,
      0,
      'Final Única',
      true
    );
  }

  // 2) Copa do Brasil (32 → 16 → 8 → 4 → 2 → Campeão)
  const cdbFixtures = state.fixtures.filter((f) => f.competition === 'copa_brasil');
  const maxCdbRound = cdbFixtures.reduce((m, f) => Math.max(m, f.round), 0);
  if (maxCdbRound > 0) {
    const cur = cdbFixtures.filter((f) => f.round === maxCdbRound);
    const nextLabel =
      cur.length === 16
        ? 'Oitavas de Final'
        : cur.length === 8
        ? 'Quartas de Final'
        : cur.length === 4
        ? 'Semifinal'
        : 'Grande Final';
    advanceKnockoutStage(
      state,
      'copa_brasil',
      `Copa do Brasil ${state.seasonYear}`,
      maxCdbRound,
      cur,
      28,
      nextLabel,
      cur.length === 1
    );
  }

  // 3) Sul-Americana (16 → 8 → 4 → 2 → Campeão)
  const sulaFixtures = state.fixtures.filter((f) => f.competition === 'sulamericana');
  const maxSulaRound = sulaFixtures.reduce((m, f) => Math.max(m, f.round), 0);
  if (maxSulaRound > 0) {
    const cur = sulaFixtures.filter((f) => f.round === maxSulaRound);
    const nextLabel =
      cur.length === 8 ? 'Quartas de Final' : cur.length === 4 ? 'Semifinal' : 'Grande Final';
    advanceKnockoutStage(
      state,
      'sulamericana',
      `Sul-Americana ${state.seasonYear}`,
      maxSulaRound,
      cur,
      28,
      nextLabel,
      cur.length === 1
    );
  }

  // 4) Group → Knockout continental cups (Libertadores & Champions League)
  for (const cupId of ['libertadores', 'champions_league'] as const) {
    const allC = state.fixtures.filter((f) => f.competition === cupId);
    if (allC.length === 0) continue;
    const grp = allC.filter((f) => f.stage === 'group');
    const ko = allC.filter((f) => f.stage === 'knockout');
    const cupTitle = cupId === 'libertadores' ? `Libertadores ${state.seasonYear}` : `Champions League ${state.seasonYear}`;

    if (ko.length === 0 && grp.length > 0 && grp.every((f) => f.played)) {
      const gA = calculateStandings(cupId, state, { stage: 'group', group: 'A' });
      const gB = calculateStandings(cupId, state, { stage: 'group', group: 'B' });
      const gC = calculateStandings(cupId, state, { stage: 'group', group: 'C' });
      const gD = calculateStandings(cupId, state, { stage: 'group', group: 'D' });
      const pairs: [string | undefined, string | undefined][] = [
        [gA[0]?.clubId, gB[1]?.clubId],
        [gB[0]?.clubId, gA[1]?.clubId],
        [gC[0]?.clubId, gD[1]?.clubId],
        [gD[0]?.clubId, gC[1]?.clubId],
      ];
      const nextDate = addDays(state.currentDate, 21);
      pairs.forEach(([h, a], i) => {
        if (!h || !a) return;
        state.fixtures.push({
          id: `${cupId}_ko_r1_${i}_${state.seasonYear}`,
          competition: cupId,
          stage: 'knockout',
          round: 1,
          roundLabel: 'Quartas de Final',
          date: nextDate,
          homeClubId: h,
          awayClubId: a,
          played: false,
        });
      });
      state.fixtures.sort((a, b) => a.date.localeCompare(b.date));
    } else if (ko.length > 0) {
      const maxR = ko.reduce((m, f) => Math.max(m, f.round), 0);
      const cur = ko.filter((f) => f.round === maxR);
      const nextLabel = cur.length === 4 ? 'Semifinal' : 'Grande Final';
      advanceKnockoutStage(
        state,
        cupId,
        cupTitle,
        maxR,
        cur,
        21,
        nextLabel,
        cur.length === 1
      );
    }
  }

  // 5) Copa Mundial
  const cupFixtures = state.fixtures.filter((f) => f.competition === 'copa_mundial');
  const maxCupRound = cupFixtures.reduce((m, f) => Math.max(m, f.round), 0);
  if (maxCupRound > 0) {
    const cur = cupFixtures.filter((f) => f.round === maxCupRound);
    const labels: Record<number, string> = { 1: 'Quartas de Final', 2: 'Semifinal', 3: 'Grande Final' };
    advanceKnockoutStage(
      state,
      'copa_mundial',
      `Copa Mundial ${state.seasonYear}`,
      maxCupRound,
      cur,
      21,
      labels[maxCupRound] || 'Fase Final',
      maxCupRound >= 4
    );
  }

  // 2) Estaduais
  const stateIds = Object.keys(STATE_COMPETITIONS).filter((id) => id !== 'copa_nordeste') as StateCompId[];
  for (const stateId of stateIds) {
    const sMeta = STATE_COMPETITIONS[stateId];
    const allS = state.fixtures.filter((f) => f.competition === stateId);
    if (allS.length === 0) continue;
    const ko = allS.filter((f) => f.stage === 'knockout');
    const groupFx = allS.filter((f) => f.stage !== 'knockout');

    if (ko.length === 0 && groupFx.every((f) => f.played)) {
      const nextDate = addDays(state.currentDate, 7);
      if (stateId === 'paulistao') {
        const hasGroups = state.stateGroups?.[stateId] && Object.keys(state.stateGroups[stateId]).length > 0;
        let pairs: [string | undefined, string | undefined][];
        if (hasGroups) {
          const gA = calculateStandings(stateId, state, { group: 'A' });
          const gB = calculateStandings(stateId, state, { group: 'B' });
          const gC = calculateStandings(stateId, state, { group: 'C' });
          const gD = calculateStandings(stateId, state, { group: 'D' });
          pairs = [
            [gA[0]?.clubId, gB[1]?.clubId],
            [gB[0]?.clubId, gA[1]?.clubId],
            [gC[0]?.clubId, gD[1]?.clubId],
            [gD[0]?.clubId, gC[1]?.clubId],
          ];
        } else {
          // Real 2027 FPF format: Top 8 of single 16-club league table advance to Quartas
          const table = calculateStandings(stateId, state);
          pairs = [
            [table[0]?.clubId, table[7]?.clubId],
            [table[1]?.clubId, table[6]?.clubId],
            [table[2]?.clubId, table[5]?.clubId],
            [table[3]?.clubId, table[4]?.clubId],
          ];
        }
        pairs.forEach(([h, a], i) => {
          if (!h || !a) return;
          state.fixtures.push({
            id: `${stateId}_ko_r1_${i}_${state.seasonYear}`,
            competition: stateId,
            stage: 'knockout',
            round: 1,
            roundLabel: 'Quartas de Final',
            date: nextDate,
            homeClubId: h,
            awayClubId: a,
            played: false,
          });
        });
      } else if (stateId === 'piauiense' || stateId === 'sulmatogrossense' || stateId === 'acreano') {
        const table = calculateStandings(stateId, state);
        if (table.length >= 2) {
          state.fixtures.push({
            id: `${stateId}_ko_r1_0_${state.seasonYear}`,
            competition: stateId,
            stage: 'knockout',
            round: 1,
            roundLabel: 'Final Estadual',
            date: nextDate,
            homeClubId: table[0].clubId,
            awayClubId: table[1].clubId,
            played: false,
          });
        }
      } else {
        const table = calculateStandings(stateId, state);
        if (table.length >= 4) {
          const pairs: [string, string][] = [
            [table[0].clubId, table[3].clubId],
            [table[1].clubId, table[2].clubId],
          ];
          pairs.forEach(([h, a], i) => {
            state.fixtures.push({
              id: `${stateId}_ko_r1_${i}_${state.seasonYear}`,
              competition: stateId,
              stage: 'knockout',
              round: 1,
              roundLabel: 'Semifinal',
              date: nextDate,
              homeClubId: h,
              awayClubId: a,
              played: false,
            });
          });
        }
      }
      state.fixtures.sort((a, b) => a.date.localeCompare(b.date));
    } else if (ko.length > 0) {
      const maxR = ko.reduce((m, f) => Math.max(m, f.round), 0);
      const cur = ko.filter((f) => f.round === maxR);
      const isFinal = cur.length === 1;
      const nextLabel = cur.length === 4 ? 'Semifinal' : 'Final Estadual';
      advanceKnockoutStage(
        state,
        stateId,
        `${sMeta.name} ${state.seasonYear}`,
        maxR,
        cur,
        7,
        nextLabel,
        isFinal
      );
    }
  }

  // 3) Série C: 1ª Fase → Quadrangular do Acesso (Grupos A e B) → Final
  const cAll = state.fixtures.filter((f) => f.competition === 'serie_c');
  if (cAll.length > 0) {
    const cFirst = cAll.filter((f) => !f.stage || f.stage === 'league');
    const cQuad = cAll.filter((f) => f.stage === 'quadrangular');
    const cFinal = cAll.filter((f) => f.stage === 'knockout');

    if (cQuad.length === 0 && cFirst.length > 0 && cFirst.every((f) => f.played)) {
      const top8 = calculateStandings('serie_c', state, { stage: 'league' }).slice(0, 8).map((r) => r.clubId);
      if (top8.length === 8) {
        const gA = [top8[0], top8[3], top8[4], top8[7]];
        const gB = [top8[1], top8[2], top8[5], top8[6]];
        const quadMap: Record<string, string> = {};
        gA.forEach((id) => (quadMap[id] = 'A'));
        gB.forEach((id) => (quadMap[id] = 'B'));
        state.serieCQuadrangular = quadMap;

        const qStart = addDays(state.currentDate, 7);
        state.fixtures.push(
          ...generateRoundRobinFixtures(gA, 'serie_c', qStart, 7, {
            doubleRound: true,
            stage: 'quadrangular',
            group: 'A',
            roundPrefix: 'Quad.',
            idSuffix: 'qA',
          }),
          ...generateRoundRobinFixtures(gB, 'serie_c', qStart, 7, {
            doubleRound: true,
            stage: 'quadrangular',
            group: 'B',
            roundPrefix: 'Quad.',
            idSuffix: 'qB',
          })
        );
        state.fixtures.sort((a, b) => a.date.localeCompare(b.date));
        state.inbox.unshift({
          id: `msg_seriec_quad_${state.seasonYear}`,
          date: state.currentDate,
          from: 'CBF — Diretoria de Competições',
          role: 'Série C',
          subject: 'Definidos os Quadrangulares do Acesso da Série C!',
          body: `A 1ª Fase da Série C chegou ao fim. Os 8 melhores clubes foram divididos em dois quadrangulares decisivos — os 2 primeiros de cada grupo sobem para a Série B!\n\nGrupo A: ${gA.map((id) => state.clubs[id]?.shortName).join(', ')}\nGrupo B: ${gB.map((id) => state.clubs[id]?.shortName).join(', ')}`,
          category: 'competicao',
          read: false,
          important: true,
        });
      }
    } else if (cFinal.length === 0 && cQuad.length > 0 && cQuad.every((f) => f.played)) {
      const qA = calculateStandings('serie_c', state, { stage: 'quadrangular', group: 'A' });
      const qB = calculateStandings('serie_c', state, { stage: 'quadrangular', group: 'B' });
      if (qA[0] && qB[0]) {
        state.fixtures.push({
          id: `serie_c_final_${state.seasonYear}`,
          competition: 'serie_c',
          stage: 'knockout',
          round: 1,
          roundLabel: 'Grande Final',
          date: addDays(state.currentDate, 7),
          homeClubId: qA[0].clubId,
          awayClubId: qB[0].clubId,
          played: false,
        });
        state.fixtures.sort((a, b) => a.date.localeCompare(b.date));
      }
    } else if (cFinal.length > 0 && cFinal.every((f) => f.played)) {
      const winnerId = getMatchWinner(cFinal[0]);
      recordTrophyOnce(
        state,
        `Brasileirão Série C ${state.seasonYear}`,
        winnerId,
        winnerId === state.manager.clubId
          ? `Parabéns! O ${state.clubs[winnerId]?.shortName} conquistou o título do Brasileirão Série C e garantiu o acesso à Série B!`
          : `O ${state.clubs[winnerId]?.name} sagrou-se campeão do Brasileirão Série C ${state.seasonYear}.`
      );
    }
  }

  // 4) Série D: 8 Grupos Regionais (A1–A8) → 2ª Fase (32) → Oitavas (16) → Quartas (8, vale acesso!) → Semi (4 sobem!) → Final
  const dAll = state.fixtures.filter((f) => f.competition === 'serie_d');
  if (dAll.length > 0) {
    const dGroups = dAll.filter((f) => f.stage === 'group');
    const dKo = dAll.filter((f) => f.stage === 'knockout');

    if (dKo.length === 0 && dGroups.length > 0 && dGroups.every((f) => f.played)) {
      const gKeys = ['A1', 'A2', 'A3', 'A4', 'A5', 'A6', 'A7', 'A8'];
      const standingsMap: Record<string, StandingRow[]> = {};
      gKeys.forEach((k) => {
        standingsMap[k] = calculateStandings('serie_d', state, { stage: 'group', group: k });
      });

      // Official CBF cross-bracket between adjacent groups: (A1×A2), (A3×A4), (A5×A6), (A7×A8)
      const pairs: [string | undefined, string | undefined][] = [];
      for (let i = 0; i < gKeys.length; i += 2) {
        const g1 = standingsMap[gKeys[i]] || [];
        const g2 = standingsMap[gKeys[i + 1]] || [];
        pairs.push([g1[0]?.clubId, g2[3]?.clubId]);
        pairs.push([g2[1]?.clubId, g1[2]?.clubId]);
        pairs.push([g2[0]?.clubId, g1[3]?.clubId]);
        pairs.push([g1[1]?.clubId, g2[2]?.clubId]);
      }

      const nextDate = addDays(state.currentDate, 7);
      pairs.forEach(([h, a], i) => {
        if (!h || !a) return;
        state.fixtures.push({
          id: `serie_d_ko_r1_${i}_${state.seasonYear}`,
          competition: 'serie_d',
          stage: 'knockout',
          round: 1,
          roundLabel: '2ª Fase (Mata-Mata)',
          date: nextDate,
          homeClubId: h,
          awayClubId: a,
          played: false,
        });
      });
      state.fixtures.sort((a, b) => a.date.localeCompare(b.date));
    } else if (dKo.length > 0) {
      const maxR = dKo.reduce((m, f) => Math.max(m, f.round), 0);
      const cur = dKo.filter((f) => f.round === maxR);
      const isFinal = cur.length === 1;
      const nextLabel =
        cur.length === 16
          ? 'Oitavas de Final'
          : cur.length === 8
          ? 'Quartas de Final (Vale Acesso)'
          : cur.length === 4
          ? 'Semifinal (Acesso Garantido!)'
          : 'Grande Final';
      advanceKnockoutStage(
        state,
        'serie_d',
        `Brasileirão Série D ${state.seasonYear}`,
        maxR,
        cur,
        7,
        nextLabel,
        isFinal
      );
    }
  }
}

export function isNationalSeasonFinished(state: SaveState): boolean {
  const userClub = state.clubs[state.manager.clubId];
  if (!userClub) return false;
  if (userClub.leagueId === 'estadual') {
    const myFx = state.fixtures.filter(
      (f) => f.homeClubId === userClub.id || f.awayClubId === userClub.id
    );
    return myFx.length > 0 && myFx.every((f) => f.played);
  }
  const leagueFixtures = state.fixtures.filter((f) => f.competition === userClub.leagueId);
  if (leagueFixtures.length === 0) return false;
  return leagueFixtures.every((f) => f.played);
}

/**
 * Virada de Temporada: Promoção e Rebaixamento reais entre Séries A ↔ B ↔ C ↔ D,
 * entrega de títulos nacionais, envelhecimento do elenco e novo calendário!
 */
export function startNextSeason(state: SaveState): {
  newYear: number;
  summaryMessage: string;
} {
  const oldYear = state.seasonYear;
  const newYear = oldYear + 1;
  const userClubId = state.manager.clubId;
  const oldUserLeague = state.clubs[userClubId].leagueId;

  // Record league champions
  ([
    'brasileirao',
    'serie_b',
    'argentina_primera',
    'argentina_nacional',
    'paraguay_primera',
    'paraguay_intermedia',
    'bolivia_profesional',
    'chile_primera',
    'colombia_primera_a',
    'ecuador_serie_a',
    'peru_liga1',
    'uruguay_primera',
    'uruguay_segunda',
    'venezuela_primera',
    'premier_league',
    'championship',
    'laliga',
    'laliga2',
    'serie_a_ita',
    'serie_b_ita',
    'bundesliga',
    'bundesliga2',
    'ligue1',
    'ligue2',
  ] as LeagueId[]).forEach((lid) => {
    const tbl = calculateStandings(lid, state);
    if (tbl[0]) {
      recordTrophyOnce(
        state,
        `${LEAGUES[lid].name} ${oldYear}`,
        tbl[0].clubId,
        `O ${state.clubs[tbl[0].clubId]?.name} encerrou a temporada como campeão da ${LEAGUES[lid].name} ${oldYear}.`
      );
    }
  });

  // Compute promotions & relegations in Brazil
  const aTable = calculateStandings('brasileirao', state);
  const bTable = calculateStandings('serie_b', state);
  const cFirst = calculateStandings('serie_c', state, { stage: 'league' });
  const cQuadA = calculateStandings('serie_c', state, { stage: 'quadrangular', group: 'A' });
  const cQuadB = calculateStandings('serie_c', state, { stage: 'quadrangular', group: 'B' });

  const relegatedFromA = aTable.slice(-4).map((r) => r.clubId);
  const promotedFromB = bTable.slice(0, 4).map((r) => r.clubId);
  const relegatedFromB = bTable.slice(-4).map((r) => r.clubId);
  const promotedFromC = [...cQuadA.slice(0, 2), ...cQuadB.slice(0, 2)].map((r) => r.clubId);
  const relegatedFromC = cFirst.slice(-(oldYear === 2027 ? 2 : 4)).map((r) => r.clubId);

  // Série D 4 semifinalists promoted to Série C (winners of Quartas = round 3 KO in 64-club format)
  const dQuarters = state.fixtures.filter((f) => f.competition === 'serie_d' && f.stage === 'knockout' && f.round === 3);
  const promotedFromD = dQuarters.filter((f) => f.played).map(getMatchWinner);

  relegatedFromA.forEach((id) => {
    if (state.clubs[id]) state.clubs[id].leagueId = 'serie_b';
  });
  promotedFromB.forEach((id) => {
    if (state.clubs[id]) state.clubs[id].leagueId = 'brasileirao';
  });
  relegatedFromB.forEach((id) => {
    if (state.clubs[id]) state.clubs[id].leagueId = 'serie_c';
  });
  promotedFromC.forEach((id) => {
    if (state.clubs[id]) state.clubs[id].leagueId = 'serie_b';
  });
  relegatedFromC.forEach((id) => {
    if (state.clubs[id]) state.clubs[id].leagueId = 'serie_d';
  });
  promotedFromD.forEach((id) => {
    if (state.clubs[id]) state.clubs[id].leagueId = 'serie_c';
  });

  // Compute promotions & relegations in Argentina (2 up / 2 down)
  const arg1Table = calculateStandings('argentina_primera', state);
  const arg2Table = calculateStandings('argentina_nacional', state);
  if (arg1Table.length >= 20 && arg2Table.length >= 20) {
    arg1Table.slice(-2).forEach((r) => {
      if (state.clubs[r.clubId]) state.clubs[r.clubId].leagueId = 'argentina_nacional';
    });
    arg2Table.slice(0, 2).forEach((r) => {
      if (state.clubs[r.clubId]) state.clubs[r.clubId].leagueId = 'argentina_primera';
    });
  }

  // Compute promotions & relegations in Paraguay (2 up / 2 down)
  const par1Table = calculateStandings('paraguay_primera', state);
  const par2Table = calculateStandings('paraguay_intermedia', state);
  if (par1Table.length >= 10 && par2Table.length >= 10) {
    par1Table.slice(-2).forEach((r) => {
      if (state.clubs[r.clubId]) state.clubs[r.clubId].leagueId = 'paraguay_intermedia';
    });
    par2Table.slice(0, 2).forEach((r) => {
      if (state.clubs[r.clubId]) state.clubs[r.clubId].leagueId = 'paraguay_primera';
    });
  }

  // Compute promotions & relegations in Uruguay (2 up / 2 down)
  const uru1Table = calculateStandings('uruguay_primera', state);
  const uru2Table = calculateStandings('uruguay_segunda', state);
  if (uru1Table.length >= 12 && uru2Table.length >= 10) {
    uru1Table.slice(-2).forEach((r) => {
      if (state.clubs[r.clubId]) state.clubs[r.clubId].leagueId = 'uruguay_segunda';
    });
    uru2Table.slice(0, 2).forEach((r) => {
      if (state.clubs[r.clubId]) state.clubs[r.clubId].leagueId = 'uruguay_primera';
    });
  }

  // Compute promotions & relegations across the 5 major European leagues
  const euroPairs: [LeagueId, LeagueId, number][] = [
    ['premier_league', 'championship', 3],
    ['laliga', 'laliga2', 3],
    ['serie_a_ita', 'serie_b_ita', 3],
    ['bundesliga', 'bundesliga2', 2],
    ['ligue1', 'ligue2', 2],
  ];
  for (const [topLid, secLid, slots] of euroPairs) {
    const topTbl = calculateStandings(topLid, state);
    const secTbl = calculateStandings(secLid, state);
    if (topTbl.length >= 10 && secTbl.length >= 10) {
      topTbl.slice(-slots).forEach((r) => {
        if (state.clubs[r.clubId]) state.clubs[r.clubId].leagueId = secLid;
      });
      secTbl.slice(0, slots).forEach((r) => {
        if (state.clubs[r.clubId]) state.clubs[r.clubId].leagueId = topLid;
      });
    }
  }

  // Age players & reset season stats
  Object.values(state.players).forEach((p) => {
    p.age += 1;
    if (p.age <= 22 && p.overall < p.potential) {
      p.overall = Math.min(p.potential, p.overall + 1);
    } else if (p.age >= 34 && Math.random() < 0.45) {
      p.overall = Math.max(48, p.overall - 1);
    }
    p.marketValue = estimateMarketValue(p.overall, p.age, p.position);
    p.condition = 96;
    p.sharpness = 78;
    p.injuryDays = 0;
    p.injuryName = undefined;
    p.suspendedMatches = 0;
    p.calledUpFor = undefined;
    if (p.clubId !== userClubId && p.clubId !== 'free_agent' && p.contractUntil <= state.seasonYear) {
      p.contractUntil = newYear + 2;
    }
    p.stats = {
      apps: 0,
      starts: 0,
      minutes: 0,
      goals: 0,
      assists: 0,
      yellowCards: 0,
      redCards: 0,
      cleanSheets: 0,
      xg: 0,
      ratingSum: 0,
      ratingCount: 0,
    };
    p.form = [];
  });

  // Advance season year & regenerate full calendar
  state.seasonYear = newYear;
  const userCountry = state.clubs[userClubId].country;
  const isSouthAmerican = ['Brasil', 'Argentina', 'Bolívia', 'Chile', 'Colômbia', 'Equador', 'Paraguai', 'Peru', 'Uruguai', 'Venezuela'].includes(userCountry);
  state.currentDate = userCountry === 'Brasil' ? `${newYear}-01-02` : isSouthAmerican ? `${newYear}-02-01` : `${newYear}-08-08`;

  // Next year's Supercopa features previous Brasileirão champion × Copa do Brasil champion
  const cdbFinal = state.fixtures
    .filter((f) => f.competition === 'copa_brasil' && f.stage === 'knockout')
    .sort((a, b) => b.round - a.round)[0];
  const prevSerAChamp = aTable[0]?.clubId || 'flamengo';
  const prevCdbChamp = cdbFinal && cdbFinal.played ? getMatchWinner(cdbFinal) : aTable[1]?.clubId || 'palmeiras';
  const supercopaPair: [string, string] = [
    prevSerAChamp,
    prevCdbChamp === prevSerAChamp ? aTable[1]?.clubId || 'palmeiras' : prevCdbChamp,
  ];
  const libertadoresOverride = [
    ...aTable.slice(0, 8).map((r) => r.clubId),
    'river_plate',
    'boca_juniors',
    'rosario_central',
    'argentinos_jrs',
    'penarol',
    'olimpia',
    'colo_colo',
    'ind_del_valle',
  ];

  const { fixtures, stateGroups, serieDGroups, cupGroups } = generateSeasonFixtures(state.clubs, newYear, {
    activeCountries: state.activeCountries,
    supercopaPair,
    libertadoresOverride,
  });
  state.fixtures = fixtures;
  state.stateGroups = stateGroups;
  state.serieDGroups = serieDGroups;
  state.cupGroups = cupGroups;
  state.serieCQuadrangular = {};
  advanceInternationalSeason(state, newYear);

  // Check if user moved division
  const newUserLeague = state.clubs[userClubId].leagueId;
  const userMoveNote =
    newUserLeague !== oldUserLeague
      ? `Seu clube mudou da ${LEAGUES[oldUserLeague].shortName} para a ${LEAGUES[newUserLeague].shortName}!`
      : `Seu clube permanece na ${LEAGUES[newUserLeague].shortName}.`;

  // Inject new-season budget bonus
  const userClub = state.clubs[userClubId];
  const tierBonus =
    newUserLeague === 'brasileirao'
      ? 12_000_000
      : newUserLeague === 'serie_b'
      ? 4_000_000
      : newUserLeague === 'serie_c'
      ? 1_500_000
      : newUserLeague === 'serie_d'
      ? 700_000
      : newUserLeague === 'argentina_primera'
      ? 5_500_000
      : newUserLeague === 'argentina_nacional'
      ? 1_200_000
      : newUserLeague === 'paraguay_primera'
      ? 2_200_000
      : newUserLeague === 'paraguay_intermedia'
      ? 650_000
      : newUserLeague === 'colombia_primera_a'
      ? 3_500_000
      : newUserLeague === 'chile_primera'
      ? 3_200_000
      : newUserLeague === 'ecuador_serie_a'
      ? 3_000_000
      : newUserLeague === 'peru_liga1'
      ? 2_800_000
      : newUserLeague === 'uruguay_primera'
      ? 2_600_000
      : newUserLeague === 'bolivia_profesional'
      ? 2_200_000
      : newUserLeague === 'venezuela_primera'
      ? 2_000_000
      : newUserLeague === 'uruguay_segunda'
      ? 650_000
      : newUserLeague === 'premier_league'
      ? 40_000_000
      : newUserLeague === 'championship'
      ? 12_000_000
      : newUserLeague === 'laliga' || newUserLeague === 'serie_a_ita' || newUserLeague === 'bundesliga'
      ? 26_000_000
      : newUserLeague === 'ligue1'
      ? 22_000_000
      : ['laliga2', 'serie_b_ita', 'bundesliga2', 'ligue2'].includes(newUserLeague)
      ? 5_500_000
      : 10_000_000;
  userClub.transferBudget += tierBonus;
  userClub.balance += tierBonus;

  const summaryMessage = `Temporada ${newYear} iniciada! ${userMoveNote}`;

  state.inbox.unshift({
    id: `msg_new_season_${newYear}`,
    date: state.currentDate,
    from: 'CBF — Boletim Oficial',
    role: 'Virada de Temporada',
    subject: `Temporada ${newYear}: Promoções e Rebaixamentos definidos`,
    body: `${userMoveNote}\n\n• Subiram para a Série A: ${promotedFromB.map((id) => state.clubs[id]?.shortName).join(', ') || '—'}\n• Caíram para a Série B: ${relegatedFromA.map((id) => state.clubs[id]?.shortName).join(', ') || '—'}\n• Subiram para a Série B: ${promotedFromC.map((id) => state.clubs[id]?.shortName).join(', ') || '—'}\n• Caíram para a Série C: ${relegatedFromB.map((id) => state.clubs[id]?.shortName).join(', ') || '—'}\n• Subiram para a Série C: ${promotedFromD.map((id) => state.clubs[id]?.shortName).join(', ') || '—'}\n• Caíram para a Série D: ${relegatedFromC.map((id) => state.clubs[id]?.shortName).join(', ') || '—'}\n\nOrçamento adicional liberado pela diretoria: ${formatMoney(tierBonus)}.`,
    category: 'diretoria',
    read: false,
    important: true,
  });

  return { newYear, summaryMessage };
}

export function getNextUserFixture(state: SaveState): Fixture | null {
  if (state.jobMarket?.isUnemployed) return null;
  const clubId = state.manager.clubId;
  return (
    state.fixtures
      .filter((f) => !f.played && (f.homeClubId === clubId || f.awayClubId === clubId))
      .sort((a, b) => a.date.localeCompare(b.date))[0] || null
  );
}

/**
 * Advances the simulation by 1 day:
 * - Recovers player condition & heals injuries
 * - Applies training progress every week
 * - Simulates AI vs AI fixtures scheduled for today
 * - Generates organic transfer bids, scouting discoveries & news
 * - Returns matchToday if user has a match TODAY
 */
export function advanceOneDay(state: SaveState): { matchToday: Fixture | null; messagesAdded: number } {
  const nextDate = addDays(state.currentDate, 1);
  state.currentDate = nextDate;
  const userClubId = state.manager.clubId;
  const userClub = state.clubs[userClubId];
  let messagesAdded = 0;

  const userClubPlayedYesterday = state.fixtures.some(
    (f) =>
      f.played &&
      f.date === addDays(nextDate, -1) &&
      (f.homeClubId === userClubId || f.awayClubId === userClubId)
  );

  // Player daily recovery & injury healing
  Object.values(state.players).forEach((p) => {
    if (p.injuryDays > 0) {
      p.injuryDays = Math.max(0, p.injuryDays - 1);
      if (p.injuryDays === 0 && p.clubId === userClubId) {
        p.injuryName = undefined;
        state.inbox.unshift({
          id: `msg_heal_${p.id}_${nextDate}`,
          date: nextDate,
          from: 'Departamento Médico',
          role: 'Fisioterapia',
          subject: `${p.name} liberado para jogos`,
          body: `${p.name} concluiu a recuperação no departamento médico e está novamente à disposição para os treinamentos e partidas oficiais.`,
          category: 'lesao',
          read: false,
        });
        messagesAdded++;
      }
    }
    let recoveryRate =
      p.clubId === userClubId
        ? state.training.intensity === 'leve'
          ? 6
          : state.training.intensity === 'pesada'
          ? 2.5
          : 4
        : 4;
    if (p.clubId === userClubId) {
      if (state.training.focus === 'recuperacao') recoveryRate += 3;
      else if (state.training.focus === 'fisico') recoveryRate += 1;
      if (state.training.restAfterMatch && userClubPlayedYesterday) recoveryRate += 4;
    }
    if (p.condition < 100) p.condition = Math.min(100, Math.round(p.condition + recoveryRate));
    if (p.clubId === userClubId && p.sharpness < 100 && p.injuryDays === 0) {
      const sharpGain = state.training.focus === 'fisico' ? 2 : state.training.focus === 'recuperacao' ? 0 : 1;
      p.sharpness = Math.min(100, p.sharpness + sharpGain);
    }
  });

  // Update weekly progress bar (Mon=1 .. Sun=0 -> 14%..100%)
  const dayOfWeek = new Date(nextDate + 'T12:00:00').getDay();
  state.training.weeklyProgress = dayOfWeek === 0 ? 100 : Math.round((dayOfWeek / 7) * 100);

  const isUnemployed = Boolean(state.jobMarket?.isUnemployed);

  // Weekly training & tactical familiarity tick (Sundays)
  if (!isUnemployed && dayOfWeek === 0 && userClub) {
    const tac = state.tactics[userClubId];
    if (tac) {
      const famGain =
        state.training.focus === 'tatico'
          ? 5
          : state.training.focus === 'equilibrado'
          ? 3
          : state.training.focus === 'recuperacao'
          ? 1
          : 2;
      tac.familiarity = Math.min(100, tac.familiarity + famGain);
    }

    const squad = Object.values(state.players).filter((p) => p.clubId === userClubId);
    const focusBoost = (p: Player) => {
      if (state.training.focus === 'ofensivo' && ['MEI', 'PE', 'PD', 'ATA', 'ME', 'MD'].includes(p.position)) return 0.06;
      if (state.training.focus === 'defensivo' && ['GOL', 'ZAG', 'LE', 'LD', 'VOL'].includes(p.position)) return 0.06;
      if (state.training.focus === 'fisico') return 0.05;
      if (state.training.focus === 'equilibrado') return 0.03;
      return 0;
    };
    const intensityChance =
      state.training.intensity === 'pesada' ? 0.24 : state.training.intensity === 'normal' ? 0.15 : 0.08;
    const injuryChance =
      state.training.focus === 'recuperacao'
        ? 0.004
        : state.training.intensity === 'pesada'
        ? 0.025
        : state.training.intensity === 'normal'
        ? 0.006
        : 0.002;

    const applyFocusBoost = (pl: Player) => {
      const a = pl.attributes;
      const bump = (key: keyof typeof a) => {
        a[key] = Math.min(20, a[key] + 1);
      };
      if (pl.individualFocus === 'finalizacao') { bump('finishing'); bump('composure'); }
      else if (pl.individualFocus === 'passe') { bump('passing'); bump('vision'); }
      else if (pl.individualFocus === 'drible') { bump('dribbling'); bump('firstTouch'); }
      else if (pl.individualFocus === 'marcacao') { bump('tackling'); bump('marking'); }
      else if (pl.individualFocus === 'velocidade') { bump('pace'); bump('acceleration'); }
      else if (pl.individualFocus === 'resistencia') { bump('stamina'); bump('strength'); }
      else if (pl.individualFocus === 'goleiro') { bump('reflexes'); bump('handling'); }
    };

    squad.forEach((p) => {
      if (p.age <= 25 && p.overall < p.potential && p.injuryDays === 0) {
        const indivBoost = p.individualFocus && p.individualFocus !== 'nenhum' ? 0.04 : 0;
        const chance = intensityChance + focusBoost(p) + indivBoost;
        if (Math.random() < chance) {
          p.overall = Math.min(p.potential, p.overall + 1);
          p.marketValue = estimateMarketValue(p.overall, p.age, p.position);
          p.attributes = generateAttributes(p.id, p.position, p.overall, p.age);
          applyFocusBoost(p);
        }
      }
      if (p.injuryDays === 0 && Math.random() < injuryChance) {
        const days = 5 + Math.floor(Math.random() * 14);
        const injNames = ['Estiramento muscular leve', 'Contratura na panturrilha', 'Entorse leve no tornozelo', 'Desgaste muscular'];
        p.injuryDays = days;
        p.injuryName = injNames[Math.floor(Math.random() * injNames.length)];
        state.inbox.unshift({
          id: `msg_inj_${p.id}_${nextDate}`,
          date: nextDate,
          from: 'Departamento Médico',
          role: 'Médico do Clube',
          subject: `Lesão no treino: ${p.name}`,
          body: `Durante a sessão de treinamento (${state.training.intensity}), ${p.name} sofreu ${p.injuryName.toLowerCase()} e deve ficar fora por aproximadamente ${days} dias.`,
          category: 'lesao',
          read: false,
          important: true,
        });
        messagesAdded++;
      }
    });

    // Weekly youth academy progression
    Object.values(state.youthPlayers).forEach((yp) => {
      if (yp.clubId && yp.clubId !== userClubId) return;
      const indivBoost = yp.individualFocus && yp.individualFocus !== 'nenhum' ? 0.06 : 0;
      if (yp.overall < yp.potential && Math.random() < 0.22 + indivBoost) {
        yp.overall = Math.min(yp.potential, yp.overall + 1);
        yp.marketValue = estimateMarketValue(yp.overall, yp.age, yp.position);
        yp.attributes = generateAttributes(yp.id, yp.position, yp.overall, yp.age);
      }
      if (yp.condition < 100) yp.condition = Math.min(100, yp.condition + 8);
    });

    const weeklyWages = squad.reduce((s, p) => s + p.salary, 0);
    userClub.balance -= weeklyWages;

    // Scout progress with genuine regional pools & shuffled sampling
    const southAmericaNats = ['Brasil', 'Argentina', 'Uruguai', 'Colômbia', 'Equador', 'Paraguai', 'Chile', 'Peru', 'Bolívia', 'Venezuela'];
    const europeNats = ['Inglaterra', 'Espanha', 'Itália', 'Alemanha', 'França', 'Portugal', 'Holanda', 'Bélgica', 'Croácia', 'Sérvia', 'Suíça', 'Dinamarca', 'Noruega', 'Suécia', 'Polônia', 'Áustria', 'Escócia', 'País de Gales', 'Irlanda', 'Ucrânia', 'Turquia'];
    state.scouts.forEach((sc) => {
      if (!sc.active) return;
      sc.progress = Math.min(100, sc.progress + 20);
      if (sc.progress >= 100) {
        sc.progress = 0;
        const candidates = Object.values(state.players).filter((p) => {
          if (p.clubId === userClubId || p.clubId === 'free_agent' || state.scoutedIds.includes(p.id)) return false;
          if (sc.region === 'sub21_global') return p.age <= 21 && p.potential >= 80;
          if (sc.region === 'america_sul') return southAmericaNats.includes(p.nationality) && p.overall >= 68;
          return europeNats.includes(p.nationality) && p.overall >= 74;
        });
        // Pick top + varied candidates instead of always insertion order
        const pool = candidates.sort((a, b) => b.potential - a.potential || b.overall - a.overall).slice(0, 30);
        const found: Player[] = [];
        while (found.length < 3 && pool.length > 0) {
          const idx = Math.floor(Math.random() * pool.length);
          found.push(pool.splice(idx, 1)[0]);
        }
        found.forEach((fp) => {
          state.scoutedIds.push(fp.id);
          sc.discoveredPlayerIds.unshift(fp.id);
        });
        if (found.length > 0) {
          state.inbox.unshift({
            id: `msg_scout_rep_${sc.id}_${nextDate}`,
            date: nextDate,
            from: sc.scoutName,
            role: 'Olheiro Sênior',
            subject: `Novo relatório: ${sc.label}`,
            body: `Concluímos nossa missão em ${sc.label} e mapeamos ${found.length} jogadores recomendados:\n\n${found
              .map((p) => `• ${p.name} (${p.position}, ${p.age} anos, OVR ${p.overall} / POT ${p.potential}) — Valor est. ${formatMoney(p.marketValue)}`)
              .join('\n')}\n\nConfira a aba Olheiros ou Transferências para abrir negociação.`,
            category: 'olheiro',
            read: false,
          });
          messagesAdded++;
        }
      }
    });

    // Random AI transfer bid targeting a random eligible player
    if (Math.random() < 0.16 && squad.length > 14) {
      const eligible = squad.filter((p) => p.transferListed || p.overall >= 65);
      const listedFirst = eligible.filter((p) => p.transferListed);
      const pool = listedFirst.length > 0 && Math.random() < 0.65 ? listedFirst : eligible;
      const target = pool.length > 0 ? pool[Math.floor(Math.random() * pool.length)] : undefined;
      const aiClubs = Object.values(state.clubs).filter(
        (c) => c.id !== userClubId && c.transferBudget > (target?.marketValue || 999_999_999) * 0.8
      );
      if (target && aiClubs.length > 0) {
        const buyer = aiClubs[Math.floor(Math.random() * aiClubs.length)];
        const bidAmount =
          Math.round((target.marketValue * (target.transferListed ? 0.92 : 1.08 + Math.random() * 0.15)) / 50_000) * 50_000;
        state.inbox.unshift({
          id: `msg_bid_${target.id}_${nextDate}`,
          date: nextDate,
          from: buyer.name,
          role: 'Proposta Oficial',
          subject: `Oferta por ${target.name}: ${formatMoney(bidAmount)}`,
          body: `O ${buyer.name} enviou uma proposta oficial de ${formatMoney(bidAmount)} para contratar ${target.name} (${target.position}, ${target.age} anos).\n\nValor de mercado estimado: ${formatMoney(target.marketValue)}.\nVocê pode aceitar ou recusar a proposta diretamente abaixo.`,
          category: 'transferencia',
          read: false,
          important: true,
          action: {
            type: 'incoming_bid',
            playerId: target.id,
            fromClubId: buyer.id,
            amount: bidAmount,
            status: 'pending',
          },
        });
        messagesAdded++;
      }
    }
  }

  // Monthly financial summary on the 1st of the month
  if (!isUnemployed && nextDate.endsWith('-01') && userClub) {
    const squad = Object.values(state.players).filter((p) => p.clubId === userClubId);
    const monthlyWages = squad.reduce((s, p) => s + p.salary, 0) * 4;
    const overhead = Math.round(monthlyWages * 0.12);
    const tickets = Math.round(userClub.stadiumCapacity * (35 + Math.random() * 14));
    const tv = Math.round(userClub.reputation * 62_000);
    const sponsors = Math.round(userClub.reputation * 50_000);
    const income = tickets + tv + sponsors;
    const expenses = monthlyWages + overhead;
    // Weekly wages are already deducted on Sundays; apply monthly income minus non-wage overhead
    userClub.balance += income - overhead;

    const d = new Date(nextDate + 'T12:00:00');
    const label = d.toLocaleDateString('pt-BR', { month: 'short', year: '2-digit' }).replace('.', '');
    state.finances.push({
      label,
      income,
      expenses,
      tickets,
      tv,
      sponsors,
      wages: monthlyWages,
      transfers: 0,
    });
    if (state.finances.length > 10) state.finances.shift();
  }

  // Simulate AI vs AI matches scheduled on or before today
  let matchToday: Fixture | null = null;
  for (const f of state.fixtures) {
    if (f.played || f.date > nextDate) continue;
    if (!isUnemployed && (f.homeClubId === userClubId || f.awayClubId === userClubId)) {
      if (!matchToday) matchToday = f;
    } else {
      const res = simulateQuickMatch(f, state, false);
      f.played = true;
      f.homeGoals = res.homeGoals;
      f.awayGoals = res.awayGoals;
      f.homeXg = res.homeXg;
      f.awayXg = res.awayXg;
      f.homePossession = res.homePossession;
      f.motmPlayerId = res.motmPlayerId;
      if ((f.stage === 'knockout' || f.competition === 'copa_mundial') && res.homeGoals === res.awayGoals) {
        f.penaltyWinnerId = Math.random() > 0.5 ? f.homeClubId : f.awayClubId;
      }
    }
  }

  checkAndAdvanceCupRounds(state);
  messagesAdded += advanceInternationalDay(state);
  messagesAdded += advanceJobMarketDay(state);

  return { matchToday, messagesAdded };
}

export function getCompetitionName(comp: CompetitionType): string {
  if (comp === 'amistoso') return 'Amistoso';
  if (comp in CUP_META) return CUP_META[comp as keyof typeof CUP_META].name;
  if (comp in LEAGUES) return LEAGUES[comp as LeagueId].name;
  if (comp in STATE_COMPETITIONS) return STATE_COMPETITIONS[comp as StateCompId].name;
  return String(comp);
}

export function getCompetitionShortName(comp: CompetitionType): string {
  if (comp === 'amistoso') return 'Amist.';
  if (comp in CUP_META) return CUP_META[comp as keyof typeof CUP_META].shortName;
  if (comp in LEAGUES) return LEAGUES[comp as LeagueId].shortName;
  if (comp in STATE_COMPETITIONS) return STATE_COMPETITIONS[comp as StateCompId].shortName;
  return String(comp);
}

export function getTopScorers(competition: CompetitionType, state: SaveState, limit = 10): Player[] {
  let clubIds: Set<string>;
  if (competition in LEAGUES) {
    clubIds = new Set(Object.values(state.clubs).filter((c) => c.leagueId === competition).map((c) => c.id));
  } else if (competition in STATE_COMPETITIONS) {
    clubIds = new Set(Object.values(state.clubs).filter((c) => c.stateCompId === competition).map((c) => c.id));
  } else {
    clubIds = new Set(Object.keys(state.clubs));
  }
  return Object.values(state.players)
    .filter((p) => clubIds.has(p.clubId) && p.stats.goals > 0)
    .sort((a, b) => b.stats.goals - a.stats.goals || b.stats.assists - a.stats.assists)
    .slice(0, limit);
}

export function getTopAssists(competition: CompetitionType, state: SaveState, limit = 10): Player[] {
  let clubIds: Set<string>;
  if (competition in LEAGUES) {
    clubIds = new Set(Object.values(state.clubs).filter((c) => c.leagueId === competition).map((c) => c.id));
  } else if (competition in STATE_COMPETITIONS) {
    clubIds = new Set(Object.values(state.clubs).filter((c) => c.stateCompId === competition).map((c) => c.id));
  } else {
    clubIds = new Set(Object.keys(state.clubs));
  }
  return Object.values(state.players)
    .filter((p) => clubIds.has(p.clubId) && p.stats.assists > 0)
    .sort((a, b) => b.stats.assists - a.stats.assists || b.stats.goals - a.stats.goals)
    .slice(0, limit);
}

export function getTopCleanSheets(competition: CompetitionType, state: SaveState, limit = 8): Player[] {
  let clubIds: Set<string>;
  if (competition in LEAGUES) {
    clubIds = new Set(Object.values(state.clubs).filter((c) => c.leagueId === competition).map((c) => c.id));
  } else if (competition in STATE_COMPETITIONS) {
    clubIds = new Set(Object.values(state.clubs).filter((c) => c.stateCompId === competition).map((c) => c.id));
  } else {
    clubIds = new Set(Object.keys(state.clubs));
  }
  return Object.values(state.players)
    .filter((p) => clubIds.has(p.clubId) && p.position === 'GOL')
    .sort((a, b) => b.stats.cleanSheets - a.stats.cleanSheets || b.overall - a.overall)
    .slice(0, limit);
}
