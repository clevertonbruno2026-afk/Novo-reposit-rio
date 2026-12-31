import {
  FormationId,
  InternationalState,
  NationalCompId,
  NationalFixture,
  NationalJobVacancy,
  NationalTeam,
  Player,
  PositionCode,
  SaveState,
} from '../types/fm';

export interface NationMeta {
  code: string;
  name: string;
  confederation: 'CONMEBOL' | 'UEFA';
  primaryColor: string;
  secondaryColor: string;
  fifaPoints: number;
  coachName: string;
}

export const NATIONAL_TEAM_CATALOG: NationMeta[] = [
  { code: 'ARG', name: 'Argentina', confederation: 'CONMEBOL', primaryColor: '#74acdf', secondaryColor: '#0b2545', fifaPoints: 1867, coachName: 'Lionel Scaloni' },
  { code: 'FRA', name: 'França', confederation: 'UEFA', primaryColor: '#0055a4', secondaryColor: '#ef4135', fifaPoints: 1859, coachName: 'Didier Deschamps' },
  { code: 'ESP', name: 'Espanha', confederation: 'UEFA', primaryColor: '#aa151b', secondaryColor: '#f1bf00', fifaPoints: 1853, coachName: 'Luis de la Fuente' },
  { code: 'ENG', name: 'Inglaterra', confederation: 'UEFA', primaryColor: '#f8fafc', secondaryColor: '#ce1124', fifaPoints: 1813, coachName: 'Thomas Tuchel' },
  { code: 'BRA', name: 'Brasil', confederation: 'CONMEBOL', primaryColor: '#facc15', secondaryColor: '#15803d', fifaPoints: 1791, coachName: 'Dorival Júnior' },
  { code: 'POR', name: 'Portugal', confederation: 'UEFA', primaryColor: '#dc2626', secondaryColor: '#166534', fifaPoints: 1756, coachName: 'Roberto Martínez' },
  { code: 'GER', name: 'Alemanha', confederation: 'UEFA', primaryColor: '#e2e8f0', secondaryColor: '#111827', fifaPoints: 1742, coachName: 'Julian Nagelsmann' },
  { code: 'ITA', name: 'Itália', confederation: 'UEFA', primaryColor: '#0284c7', secondaryColor: '#f8fafc', fifaPoints: 1731, coachName: 'Luciano Spalletti' },
  { code: 'COL', name: 'Colômbia', confederation: 'CONMEBOL', primaryColor: '#facc15', secondaryColor: '#1d4ed8', fifaPoints: 1727, coachName: 'Néstor Lorenzo' },
  { code: 'URU', name: 'Uruguai', confederation: 'CONMEBOL', primaryColor: '#38bdf8', secondaryColor: '#0f172a', fifaPoints: 1712, coachName: 'Marcelo Bielsa' },
  { code: 'ECU', name: 'Equador', confederation: 'CONMEBOL', primaryColor: '#facc15', secondaryColor: '#1e3a8a', fifaPoints: 1584, coachName: 'Sebastián Beccacece' },
  { code: 'PER', name: 'Peru', confederation: 'CONMEBOL', primaryColor: '#dc2626', secondaryColor: '#f8fafc', fifaPoints: 1522, coachName: 'Jorge Fossati' },
  { code: 'VEN', name: 'Venezuela', confederation: 'CONMEBOL', primaryColor: '#7f1d1d', secondaryColor: '#e5e7eb', fifaPoints: 1510, coachName: 'Fernando Batista' },
  { code: 'CHI', name: 'Chile', confederation: 'CONMEBOL', primaryColor: '#dc2626', secondaryColor: '#1d4ed8', fifaPoints: 1495, coachName: 'Ricardo Gareca' },
  { code: 'PAR', name: 'Paraguai', confederation: 'CONMEBOL', primaryColor: '#dc2626', secondaryColor: '#1d4ed8', fifaPoints: 1488, coachName: 'Gustavo Alfaro' },
  { code: 'BOL', name: 'Bolívia', confederation: 'CONMEBOL', primaryColor: '#15803d', secondaryColor: '#f8fafc', fifaPoints: 1385, coachName: 'Óscar Villegas' },
];

export const NATIONAL_COMP_META: Record<
  NationalCompId,
  { name: string; shortName: string; desc: string }
> = {
  copa_mundo: {
    name: 'Copa do Mundo 2027',
    shortName: 'Copa do Mundo',
    desc: '16 seleções em 4 grupos de 4 avançam às Quartas, Semifinais e Final.',
  },
  copa_america: {
    name: 'Copa América 2027',
    shortName: 'Copa América',
    desc: 'As 10 seleções da CONMEBOL em 2 grupos de 5 rumo às Semifinais e Final.',
  },
  eurocopa: {
    name: 'Eurocopa 2027',
    shortName: 'Eurocopa',
    desc: 'As 6 principais potências europeias em turno único com os 2 líderes na Final.',
  },
  data_fifa: {
    name: 'Data FIFA · Amistosos Internacionais',
    shortName: 'Data FIFA',
    desc: 'Confrontos oficiais de preparação e pontuação no Ranking FIFA.',
  },
};

export const NATION_BY_CODE: Record<string, NationMeta> = Object.fromEntries(
  NATIONAL_TEAM_CATALOG.map((n) => [n.code, n])
);

const NAT_SYNONYMS: Record<string, string[]> = {
  Brasil: ['Brasil', 'Brazil', 'BRA'],
  Argentina: ['Argentina', 'ARG'],
  Uruguai: ['Uruguai', 'Uruguay', 'URU'],
  Colômbia: ['Colômbia', 'Colombia', 'COL'],
  Chile: ['Chile', 'CHI'],
  Equador: ['Equador', 'Ecuador', 'ECU'],
  Paraguai: ['Paraguai', 'Paraguay', 'PAR'],
  Peru: ['Peru', 'PER'],
  Bolívia: ['Bolívia', 'Bolivia', 'BOL'],
  Venezuela: ['Venezuela', 'VEN'],
  Inglaterra: ['Inglaterra', 'England', 'ENG', 'Reino Unido'],
  Espanha: ['Espanha', 'Spain', 'ESP'],
  Itália: ['Itália', 'Italy', 'ITA'],
  Alemanha: ['Alemanha', 'Germany', 'GER'],
  França: ['França', 'France', 'FRA'],
  Portugal: ['Portugal', 'POR'],
};

function normalizeNat(s: string): string {
  return s
    .trim()
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '');
}

const NORMALIZED_NAT_MAP = new Map<string, string>();
NATIONAL_TEAM_CATALOG.forEach((meta) => {
  const syns = NAT_SYNONYMS[meta.name] || [meta.name];
  syns.forEach((syn) => {
    NORMALIZED_NAT_MAP.set(normalizeNat(syn), meta.code);
  });
});

export function getPlayerEligibleNationCode(
  player: Player,
  _clubs?: SaveState['clubs']
): string | null {
  if (!player.nationality) return null;
  return NORMALIZED_NAT_MAP.get(normalizeNat(player.nationality)) || null;
}

export function getEligiblePlayersForNation(
  nationCode: string,
  state: SaveState
): Player[] {
  const meta = NATION_BY_CODE[nationCode];
  if (!meta) return [];
  const exact = Object.values(state.players)
    .filter((p) => getPlayerEligibleNationCode(p) === nationCode)
    .sort((a, b) => b.overall - a.overall || b.potential - a.potential);
  // Only fall back to domestic-league players if a nation genuinely has fewer than 18 nationals in DB
  if (exact.length >= 18) return exact;
  const clubIds = new Set(
    Object.values(state.clubs)
      .filter((c) => c.country === meta.name)
      .map((c) => c.id)
  );
  const byClub = Object.values(state.players).filter(
    (p) => clubIds.has(p.clubId) && !exact.some((e) => e.id === p.id) && !getPlayerEligibleNationCode(p)
  );
  return [...exact, ...byClub].sort((a, b) => b.overall - a.overall || b.potential - a.potential);
}

const DEF_POS: PositionCode[] = ['ZAG', 'LE', 'LD'];
const MID_POS: PositionCode[] = ['VOL', 'MC', 'ME', 'MD', 'MEI'];
const ATT_POS: PositionCode[] = ['PE', 'PD', 'ATA'];

export function pickBestNationalXI(squadIds: string[], players: Record<string, Player>): string[] {
  const pool = squadIds.map((id) => players[id]).filter(Boolean);
  const byFitnessAndOverall = (a: Player, b: Player) => {
    const aFit = a.injuryDays <= 0 ? 1 : 0;
    const bFit = b.injuryDays <= 0 ? 1 : 0;
    if (aFit !== bFit) return bFit - aFit;
    return b.overall - a.overall;
  };
  const used = new Set<string>();
  const pick = (filter: (p: Player) => boolean, count: number) => {
    const chosen: string[] = [];
    const sorted = pool
      .filter((p) => !used.has(p.id) && filter(p))
      .sort(byFitnessAndOverall);
    for (const p of sorted) {
      if (chosen.length >= count) break;
      chosen.push(p.id);
      used.add(p.id);
    }
    return chosen;
  };
  const xi = [
    ...pick((p) => p.position === 'GOL', 1),
    ...pick((p) => DEF_POS.includes(p.position), 4),
    ...pick((p) => MID_POS.includes(p.position), 3),
    ...pick((p) => ATT_POS.includes(p.position), 3),
  ];
  // Fill any missing slots with highest remaining fit/overall player
  for (const p of [...pool].sort(byFitnessAndOverall)) {
    if (xi.length >= 11) break;
    if (!used.has(p.id)) {
      xi.push(p.id);
      used.add(p.id);
    }
  }
  return xi;
}

export function autoPickNationalSquad(nationCode: string, state: SaveState): {
  squadIds: string[];
  startingXI: string[];
} {
  const fullPool = getEligiblePlayersForNation(nationCode, state);
  const pool = [...fullPool].sort((a, b) => {
    const aFit = a.injuryDays <= 3 ? 1 : 0;
    const bFit = b.injuryDays <= 3 ? 1 : 0;
    if (aFit !== bFit) return bFit - aFit;
    return b.overall - a.overall || b.potential - a.potential;
  });
  const used = new Set<string>();
  const take = (fn: (p: Player) => boolean, count: number) => {
    for (const p of pool) {
      if (used.size >= 23 || count <= 0) break;
      if (!used.has(p.id) && fn(p)) {
        used.add(p.id);
        count--;
      }
    }
  };
  // Balanced 23-man national call-up: 3 GK, 8 DEF, 7 MID, 5 ATT
  take((p) => p.position === 'GOL', 3);
  take((p) => DEF_POS.includes(p.position), 8);
  take((p) => MID_POS.includes(p.position), 7);
  take((p) => ATT_POS.includes(p.position), 5);
  take(() => true, 23 - used.size);

  const squadIds = Array.from(used);
  const startingXI = pickBestNationalXI(squadIds, state.players);
  return { squadIds, startingXI };
}

function buildRoundRobinPairs(codes: string[]): [string, string][][] {
  const list = [...codes];
  if (list.length % 2 === 1) list.push('BYE');
  const rounds: [string, string][][] = [];
  const half = list.length / 2;
  for (let r = 0; r < list.length - 1; r++) {
    const pairs: [string, string][] = [];
    for (let i = 0; i < half; i++) {
      const h = list[i];
      const a = list[list.length - 1 - i];
      if (h !== 'BYE' && a !== 'BYE') {
        pairs.push(r % 2 === 0 ? [h, a] : [a, h]);
      }
    }
    rounds.push(pairs);
    list.splice(1, 0, list.pop()!);
  }
  return rounds;
}

function addDaysIso(isoDate: string, days: number): string {
  const d = new Date(isoDate + 'T12:00:00');
  d.setDate(d.getDate() + days);
  return d.toISOString().slice(0, 10);
}

export function generateInternationalFixtures(year: number): NationalFixture[] {
  const fixtures: NationalFixture[] = [];

  // 1) Data FIFA Amistosos (Março & Outubro)
  const marchPairs: [string, string][] = [
    ['BRA', 'ESP'],
    ['ARG', 'FRA'],
    ['ENG', 'ITA'],
    ['GER', 'POR'],
    ['URU', 'COL'],
    ['CHI', 'PAR'],
    ['ECU', 'PER'],
    ['VEN', 'BOL'],
  ];
  marchPairs.forEach(([h, a], idx) => {
    fixtures.push({
      id: `df_mar_${year}_${idx}`,
      competition: 'data_fifa',
      stage: 'friendly',
      round: 1,
      roundLabel: 'Data FIFA · Março',
      date: `${year}-03-25`,
      homeCode: h,
      awayCode: a,
      played: false,
    });
  });

  const octPairs: [string, string][] = [
    ['BRA', 'GER'],
    ['ARG', 'ENG'],
    ['FRA', 'ESP'],
    ['POR', 'ITA'],
    ['COL', 'ECU'],
    ['URU', 'CHI'],
    ['PAR', 'PER'],
    ['BOL', 'VEN'],
  ];
  octPairs.forEach(([h, a], idx) => {
    fixtures.push({
      id: `df_oct_${year}_${idx}`,
      competition: 'data_fifa',
      stage: 'friendly',
      round: 2,
      roundLabel: 'Data FIFA · Outubro',
      date: `${year}-10-12`,
      homeCode: h,
      awayCode: a,
      played: false,
    });
  });

  // 2) Copa América 2027 (Junho) — 2 groups of 5 CONMEBOL
  const caGroups: Record<string, string[]> = {
    A: ['ARG', 'COL', 'CHI', 'PER', 'VEN'],
    B: ['BRA', 'URU', 'ECU', 'PAR', 'BOL'],
  };
  Object.entries(caGroups).forEach(([grp, codes]) => {
    const rounds = buildRoundRobinPairs(codes);
    rounds.forEach((pairs, rIdx) => {
      pairs.forEach(([h, a], mIdx) => {
        fixtures.push({
          id: `ca_${year}_g${grp}_r${rIdx + 1}_${mIdx}`,
          competition: 'copa_america',
          stage: 'group',
          group: grp,
          round: rIdx + 1,
          roundLabel: `Grupo ${grp} · Rodada ${rIdx + 1}`,
          date: addDaysIso(`${year}-06-12`, rIdx * 3),
          homeCode: h,
          awayCode: a,
          played: false,
        });
      });
    });
  });

  // 3) Eurocopa 2027 (Junho) — 6 UEFA single round-robin
  const euroCodes = ['FRA', 'ESP', 'ENG', 'POR', 'GER', 'ITA'];
  const euroRounds = buildRoundRobinPairs(euroCodes);
  euroRounds.forEach((pairs, rIdx) => {
    pairs.forEach(([h, a], mIdx) => {
      fixtures.push({
        id: `euro_${year}_r${rIdx + 1}_${mIdx}`,
        competition: 'eurocopa',
        stage: 'group',
        group: 'U',
        round: rIdx + 1,
        roundLabel: `Fase de Liga · Rodada ${rIdx + 1}`,
        date: addDaysIso(`${year}-06-13`, rIdx * 3),
        homeCode: h,
        awayCode: a,
        played: false,
      });
    });
  });

  // 4) Copa do Mundo 2027 (Novembro) — 4 groups of 4
  const wcGroups: Record<string, string[]> = {
    A: ['BRA', 'ITA', 'COL', 'BOL'],
    B: ['ARG', 'GER', 'ECU', 'PER'],
    C: ['FRA', 'URU', 'POR', 'VEN'],
    D: ['ESP', 'ENG', 'CHI', 'PAR'],
  };
  Object.entries(wcGroups).forEach(([grp, codes]) => {
    const rounds = buildRoundRobinPairs(codes);
    rounds.forEach((pairs, rIdx) => {
      pairs.forEach(([h, a], mIdx) => {
        fixtures.push({
          id: `wc_${year}_g${grp}_r${rIdx + 1}_${mIdx}`,
          competition: 'copa_mundo',
          stage: 'group',
          group: grp,
          round: rIdx + 1,
          roundLabel: `Grupo ${grp} · Rodada ${rIdx + 1}`,
          date: addDaysIso(`${year}-11-08`, rIdx * 4),
          homeCode: h,
          awayCode: a,
          played: false,
        });
      });
    });
  });

  return fixtures.sort((a, b) => a.date.localeCompare(b.date));
}

export function ensureInternationalState(state: SaveState): InternationalState {
  if (state.international && Object.keys(state.international.teams).length >= 16) {
    if (!Array.isArray(state.international.vacancies)) {
      state.international.vacancies = seedInitialNationalVacancies(state);
    }
    return state.international;
  }
  const teams: Record<string, NationalTeam> = {};
  NATIONAL_TEAM_CATALOG.forEach((meta) => {
    const { squadIds, startingXI } = autoPickNationalSquad(meta.code, state);
    teams[meta.code] = {
      code: meta.code,
      name: meta.name,
      confederation: meta.confederation,
      primaryColor: meta.primaryColor,
      secondaryColor: meta.secondaryColor,
      fifaPoints: meta.fifaPoints,
      coachName: meta.coachName,
      formation: '4-3-3',
      squadIds,
      startingXI,
    };
  });
  const intl: InternationalState = {
    teams,
    fixtures: generateInternationalFixtures(state.seasonYear),
    userNationCode: null,
    activeWindow: false,
    windowLabel: '',
    lastCallUpDate: '',
    invitedCodes: [],
    vacancies: [],
    champions: [],
    pendingCallUpsForClub: [],
  };
  state.international = intl;
  intl.vacancies = seedInitialNationalVacancies(state);
  return intl;
}

function seedInitialNationalVacancies(state: SaveState): NationalJobVacancy[] {
  const openCandidates = ['PER', 'VEN', 'CHI', 'BOL', 'PAR'];
  const picked = openCandidates
    .filter((code) => state.international?.userNationCode !== code)
    .sort(() => Math.random() - 0.5)
    .slice(0, 2);
  return picked.map((code) => {
    const meta = NATION_BY_CODE[code];
    if (state.international?.teams[code]) {
      state.international.teams[code].coachName = 'Cargo Vago';
    }
    return {
      nationCode: code,
      openedDate: state.currentDate,
      previousCoach: meta?.coachName || 'Treinador Anterior',
      reason: 'fim_ciclo' as const,
      applied: false,
    };
  });
}

export function advanceInternationalSeason(state: SaveState, newYear: number): void {
  const intl = ensureInternationalState(state);
  clearDataFifaCallUps(state);
  // Keep champion history and rankings; schedule fresh tournaments for newYear
  intl.fixtures = generateInternationalFixtures(newYear);
  intl.lastCallUpDate = '';
}

export interface NationalStandingRow {
  code: string;
  played: number;
  won: number;
  drawn: number;
  lost: number;
  gf: number;
  ga: number;
  gd: number;
  pts: number;
}

export function calculateNationalStandings(
  intl: InternationalState,
  competition: NationalCompId,
  group?: string
): NationalStandingRow[] {
  const map = new Map<string, NationalStandingRow>();
  const ensure = (code: string) => {
    if (!map.has(code)) {
      map.set(code, { code, played: 0, won: 0, drawn: 0, lost: 0, gf: 0, ga: 0, gd: 0, pts: 0 });
    }
    return map.get(code)!;
  };
  intl.fixtures
    .filter(
      (f) =>
        f.competition === competition &&
        f.stage === 'group' &&
        (!group || f.group === group)
    )
    .forEach((f) => {
      const h = ensure(f.homeCode);
      const a = ensure(f.awayCode);
      if (!f.played || f.homeGoals === undefined || f.awayGoals === undefined) return;
      h.played++;
      a.played++;
      h.gf += f.homeGoals;
      h.ga += f.awayGoals;
      a.gf += f.awayGoals;
      a.ga += f.homeGoals;
      if (f.homeGoals > f.awayGoals) {
        h.won++;
        h.pts += 3;
        a.lost++;
      } else if (f.homeGoals < f.awayGoals) {
        a.won++;
        a.pts += 3;
        h.lost++;
      } else {
        h.drawn++;
        a.drawn++;
        h.pts++;
        a.pts++;
      }
      h.gd = h.gf - h.ga;
      a.gd = a.gf - a.ga;
    });
  return Array.from(map.values()).sort(
    (x, y) => y.pts - x.pts || y.gd - x.gd || y.gf - x.gf || y.won - x.won
  );
}

function getNationalTeamStrength(team: NationalTeam, players: Record<string, Player>): number {
  const xi = team.startingXI.map((id) => players[id]).filter(Boolean);
  if (xi.length === 0) return Math.round(70 + (team.fifaPoints - 1400) * 0.03);
  const avg = xi.reduce((s, p) => s + p.overall, 0) / xi.length;
  return avg;
}

export function simulateNationalFixture(f: NationalFixture, state: SaveState): void {
  const intl = ensureInternationalState(state);
  const home = intl.teams[f.homeCode];
  const away = intl.teams[f.awayCode];
  if (!home || !away || f.played) return;

  const hStr = getNationalTeamStrength(home, state.players) + 1.5;
  const aStr = getNationalTeamStrength(away, state.players);
  const diff = (hStr - aStr) * 0.085;
  const hXg = Math.max(0.25, 1.35 + diff);
  const aXg = Math.max(0.25, 1.15 - diff);

  const sampleGoals = (lambda: number) => {
    let g = 0;
    let p = Math.exp(-lambda);
    let r = Math.random();
    while (r > p && g < 7) {
      r -= p;
      g++;
      p *= lambda / g;
    }
    return g;
  };

  const hg = sampleGoals(hXg);
  const ag = sampleGoals(aXg);
  f.played = true;
  f.homeGoals = hg;
  f.awayGoals = ag;

  const pickScorer = (team: NationalTeam) => {
    const attackers = team.startingXI
      .map((id) => state.players[id])
      .filter((p): p is Player => Boolean(p && p.position !== 'GOL'));
    if (attackers.length === 0) return 'Jogador';
    const weighted = attackers.flatMap((p) =>
      ATT_POS.includes(p.position) ? [p, p, p] : MID_POS.includes(p.position) ? [p, p] : [p]
    );
    return weighted[Math.floor(Math.random() * weighted.length)].name;
  };

  const scorers: { nationCode: string; playerName: string; minute: number }[] = [];
  for (let i = 0; i < hg; i++) {
    scorers.push({ nationCode: home.code, playerName: pickScorer(home), minute: 5 + Math.floor(Math.random() * 84) });
  }
  for (let i = 0; i < ag; i++) {
    scorers.push({ nationCode: away.code, playerName: pickScorer(away), minute: 5 + Math.floor(Math.random() * 84) });
  }
  scorers.sort((a, b) => a.minute - b.minute);
  f.scorers = scorers;

  if (f.stage === 'knockout' && hg === ag) {
    f.penaltyWinnerCode = Math.random() * (hStr + aStr) < hStr ? home.code : away.code;
  }

  // Update FIFA ranking points
  const winHome = hg > ag || f.penaltyWinnerCode === home.code;
  const winAway = ag > hg || f.penaltyWinnerCode === away.code;
  const weight = f.competition === 'copa_mundo' ? 18 : f.competition === 'data_fifa' ? 6 : 12;
  if (winHome) {
    home.fifaPoints += weight;
    away.fifaPoints = Math.max(1200, away.fifaPoints - Math.round(weight * 0.65));
  } else if (winAway) {
    away.fifaPoints += weight;
    home.fifaPoints = Math.max(1200, home.fifaPoints - Math.round(weight * 0.65));
  }
}

export function checkAndAdvanceInternationalKnockouts(state: SaveState): void {
  const intl = ensureInternationalState(state);
  const year = state.seasonYear;

  const winnerOf = (f: NationalFixture) => {
    if (f.homeGoals! > f.awayGoals!) return f.homeCode;
    if (f.awayGoals! > f.homeGoals!) return f.awayCode;
    return f.penaltyWinnerCode || f.homeCode;
  };

  // Copa América: 2 groups -> Semifinais -> Final
  const caGroupsDone = intl.fixtures
    .filter((f) => f.competition === 'copa_america' && f.stage === 'group')
    .every((f) => f.played);
  const hasCaSemi = intl.fixtures.some((f) => f.id.startsWith(`ca_${year}_sf_`));
  if (caGroupsDone && !hasCaSemi) {
    const gA = calculateNationalStandings(intl, 'copa_america', 'A');
    const gB = calculateNationalStandings(intl, 'copa_america', 'B');
    if (gA.length >= 2 && gB.length >= 2) {
      intl.fixtures.push(
        { id: `ca_${year}_sf_1`, competition: 'copa_america', stage: 'knockout', round: 6, roundLabel: 'Semifinal', date: `${year}-06-27`, homeCode: gA[0].code, awayCode: gB[1].code, played: false },
        { id: `ca_${year}_sf_2`, competition: 'copa_america', stage: 'knockout', round: 6, roundLabel: 'Semifinal', date: `${year}-06-28`, homeCode: gB[0].code, awayCode: gA[1].code, played: false }
      );
    }
  }
  const caSemis = intl.fixtures.filter((f) => f.id.startsWith(`ca_${year}_sf_`));
  if (caSemis.length === 2 && caSemis.every((f) => f.played) && !intl.fixtures.some((f) => f.id === `ca_${year}_final`)) {
    intl.fixtures.push({
      id: `ca_${year}_final`,
      competition: 'copa_america',
      stage: 'knockout',
      round: 7,
      roundLabel: 'Final',
      date: `${year}-07-02`,
      homeCode: winnerOf(caSemis[0]),
      awayCode: winnerOf(caSemis[1]),
      played: false,
    });
  }
  const caFinal = intl.fixtures.find((f) => f.id === `ca_${year}_final`);
  if (caFinal?.played && !intl.champions.some((c) => c.competition === 'copa_america' && c.year === year)) {
    const champ = winnerOf(caFinal);
    intl.champions.push({ year, competition: 'copa_america', nationCode: champ });
    notifyNationalChampion(state, 'copa_america', champ);
  }

  // Eurocopa: 6 UEFA round-robin -> Final
  const euroDone = intl.fixtures
    .filter((f) => f.competition === 'eurocopa' && f.stage === 'group')
    .every((f) => f.played);
  if (euroDone && !intl.fixtures.some((f) => f.id === `euro_${year}_final`)) {
    const table = calculateNationalStandings(intl, 'eurocopa', 'U');
    if (table.length >= 2) {
      intl.fixtures.push({
        id: `euro_${year}_final`,
        competition: 'eurocopa',
        stage: 'knockout',
        round: 6,
        roundLabel: 'Final',
        date: `${year}-07-01`,
        homeCode: table[0].code,
        awayCode: table[1].code,
        played: false,
      });
    }
  }
  const euroFinal = intl.fixtures.find((f) => f.id === `euro_${year}_final`);
  if (euroFinal?.played && !intl.champions.some((c) => c.competition === 'eurocopa' && c.year === year)) {
    const champ = winnerOf(euroFinal);
    intl.champions.push({ year, competition: 'eurocopa', nationCode: champ });
    notifyNationalChampion(state, 'eurocopa', champ);
  }

  // Copa do Mundo: 4 groups -> Quartas -> Semifinais -> Final
  const wcDone = intl.fixtures
    .filter((f) => f.competition === 'copa_mundo' && f.stage === 'group')
    .every((f) => f.played);
  if (wcDone && !intl.fixtures.some((f) => f.id.startsWith(`wc_${year}_qf_`))) {
    const gA = calculateNationalStandings(intl, 'copa_mundo', 'A');
    const gB = calculateNationalStandings(intl, 'copa_mundo', 'B');
    const gC = calculateNationalStandings(intl, 'copa_mundo', 'C');
    const gD = calculateNationalStandings(intl, 'copa_mundo', 'D');
    if (gA.length >= 2 && gB.length >= 2 && gC.length >= 2 && gD.length >= 2) {
      intl.fixtures.push(
        { id: `wc_${year}_qf_1`, competition: 'copa_mundo', stage: 'knockout', round: 4, roundLabel: 'Quartas de Final', date: `${year}-11-20`, homeCode: gA[0].code, awayCode: gB[1].code, played: false },
        { id: `wc_${year}_qf_2`, competition: 'copa_mundo', stage: 'knockout', round: 4, roundLabel: 'Quartas de Final', date: `${year}-11-20`, homeCode: gC[0].code, awayCode: gD[1].code, played: false },
        { id: `wc_${year}_qf_3`, competition: 'copa_mundo', stage: 'knockout', round: 4, roundLabel: 'Quartas de Final', date: `${year}-11-21`, homeCode: gB[0].code, awayCode: gA[1].code, played: false },
        { id: `wc_${year}_qf_4`, competition: 'copa_mundo', stage: 'knockout', round: 4, roundLabel: 'Quartas de Final', date: `${year}-11-21`, homeCode: gD[0].code, awayCode: gC[1].code, played: false }
      );
    }
  }
  const wcQfs = intl.fixtures.filter((f) => f.id.startsWith(`wc_${year}_qf_`));
  if (wcQfs.length === 4 && wcQfs.every((f) => f.played) && !intl.fixtures.some((f) => f.id.startsWith(`wc_${year}_sf_`))) {
    intl.fixtures.push(
      { id: `wc_${year}_sf_1`, competition: 'copa_mundo', stage: 'knockout', round: 5, roundLabel: 'Semifinal', date: `${year}-11-25`, homeCode: winnerOf(wcQfs[0]), awayCode: winnerOf(wcQfs[1]), played: false },
      { id: `wc_${year}_sf_2`, competition: 'copa_mundo', stage: 'knockout', round: 5, roundLabel: 'Semifinal', date: `${year}-11-26`, homeCode: winnerOf(wcQfs[2]), awayCode: winnerOf(wcQfs[3]), played: false }
    );
  }
  const wcSfs = intl.fixtures.filter((f) => f.id.startsWith(`wc_${year}_sf_`));
  if (wcSfs.length === 2 && wcSfs.every((f) => f.played) && !intl.fixtures.some((f) => f.id === `wc_${year}_final`)) {
    intl.fixtures.push({
      id: `wc_${year}_final`,
      competition: 'copa_mundo',
      stage: 'knockout',
      round: 6,
      roundLabel: 'Final',
      date: `${year}-11-30`,
      homeCode: winnerOf(wcSfs[0]),
      awayCode: winnerOf(wcSfs[1]),
      played: false,
    });
  }
  const wcFinal = intl.fixtures.find((f) => f.id === `wc_${year}_final`);
  if (wcFinal?.played && !intl.champions.some((c) => c.competition === 'copa_mundo' && c.year === year)) {
    const champ = winnerOf(wcFinal);
    intl.champions.push({ year, competition: 'copa_mundo', nationCode: champ });
    notifyNationalChampion(state, 'copa_mundo', champ);
  }
}

function notifyNationalChampion(state: SaveState, comp: NationalCompId, nationCode: string): void {
  const intl = state.international;
  if (!intl) return;
  const meta = NATION_BY_CODE[nationCode];
  const compMeta = NATIONAL_COMP_META[comp];
  state.inbox.unshift({
    id: `msg_intl_champ_${comp}_${state.seasonYear}`,
    date: state.currentDate,
    from: 'FIFA / Confederações',
    role: 'Notícias Internacionais',
    subject: `${meta?.name || nationCode} conquista a ${compMeta.shortName} ${state.seasonYear}!`,
    body: `A seleção de ${meta?.name || nationCode} levantou o troféu da ${compMeta.name}.\n${
      intl.userNationCode === nationCode
        ? 'Parabéns! Você entrou para a história do futebol mundial com esse título no comando da seleção.'
        : 'Confira a tabela completa e o chaveamento na aba Seleções.'
    }`,
    category: 'competicao',
    read: false,
    important: intl.userNationCode === nationCode,
  });
}

export function triggerDataFifaCallUps(state: SaveState, label: string): number {
  const intl = ensureInternationalState(state);
  const userClubId = state.manager.clubId;

  // Clear previous call-ups first
  Object.values(state.players).forEach((p) => {
    if (p.calledUpFor) delete p.calledUpFor;
  });

  const calledFromClub: { player: Player; nation: string }[] = [];
  Object.values(intl.teams).forEach((team) => {
    // Keep user's custom 23 if managing that team, pruning invalid IDs and refreshing injured starters
    if (team.code !== intl.userNationCode || team.squadIds.length < 18) {
      const auto = autoPickNationalSquad(team.code, state);
      team.squadIds = auto.squadIds;
      team.startingXI = auto.startingXI;
    } else {
      team.squadIds = team.squadIds.filter((pid) => Boolean(state.players[pid]));
      team.startingXI = pickBestNationalXI(team.squadIds, state.players);
    }
    team.squadIds.forEach((pid) => {
      const p = state.players[pid];
      if (!p) return;
      p.calledUpFor = team.name;
      if (p.clubId === userClubId) {
        calledFromClub.push({ player: p, nation: team.name });
      }
    });
  });

  intl.activeWindow = true;
  intl.windowLabel = label;
  intl.lastCallUpDate = state.currentDate;
  intl.pendingCallUpsForClub = calledFromClub.map((x) => x.player.id);

  const clubName = state.clubs[userClubId]?.shortName || 'seu clube';
  state.inbox.unshift({
    id: `msg_callup_${state.currentDate}_${Date.now()}`,
    date: state.currentDate,
    from: 'Departamento de Seleções',
    role: 'Convocação Data FIFA',
    subject:
      calledFromClub.length > 0
        ? `Convocação: ${calledFromClub.length} atleta(s) do ${clubName} chamado(s)`
        : `Data FIFA aberta: ${label}`,
    body:
      calledFromClub.length > 0
        ? `Durante a janela ${label}, os seguintes jogadores do ${clubName} foram convocados para defender suas seleções:\n\n${calledFromClub
            .map((x) => `• ${x.player.name} (${x.player.position}) → ${x.nation}`)
            .join('\n')}\n\nEles retornam ao clube ao encerramento da janela com bônus de moral.`
        : `A janela ${label} está aberta! As 16 seleções já fecharam suas listas de 23 jogadores. Nenhum atleta do ${clubName} foi convocado desta vez.`,
    category: 'competicao',
    read: false,
    important: calledFromClub.length > 0,
  });

  return 1;
}

export function clearDataFifaCallUps(state: SaveState): void {
  const intl = ensureInternationalState(state);
  intl.pendingCallUpsForClub.forEach((pid) => {
    const p = state.players[pid];
    if (p) {
      p.morale = Math.min(100, p.morale + 4);
      p.condition = Math.max(68, p.condition - 5);
    }
  });
  Object.values(state.players).forEach((p) => {
    if (p.calledUpFor) delete p.calledUpFor;
  });
  intl.activeWindow = false;
  intl.windowLabel = '';
  intl.pendingCallUpsForClub = [];
}

export function sendNationalCoachOffer(state: SaveState, preferredCode?: string): boolean {
  const intl = ensureInternationalState(state);
  if (intl.userNationCode) return false;

  const candidates = NATIONAL_TEAM_CATALOG.filter((n) => !intl.invitedCodes.includes(n.code));
  if (candidates.length === 0) return false;

  let chosen = preferredCode ? candidates.find((c) => c.code === preferredCode) : undefined;
  if (!chosen) {
    // Prefer manager's nationality first, else club's country, else random strong federation
    chosen =
      candidates.find((c) => c.name === state.manager.nationality) ||
      candidates.find((c) => c.name === state.clubs[state.manager.clubId]?.country) ||
      candidates[Math.floor(Math.random() * candidates.length)];
  }
  intl.invitedCodes.push(chosen.code);

  state.inbox.unshift({
    id: `msg_nat_offer_${chosen.code}_${state.currentDate}`,
    date: state.currentDate,
    from: `Federação — ${chosen.name}`,
    role: 'Convite Oficial de Seleção',
    subject: `Convite: assuma o comando da Seleção de ${chosen.name}`,
    body: `A direção da seleção de ${chosen.name} (${chosen.confederation}) ficou impressionada com o seu trabalho e oferece a você o cargo de técnico principal.\n\nNo modelo de dupla função do Pro Manager 27, você mantém o comando do seu clube e assume também a convocação de 23 atletas, escalação e torneios oficiais da seleção.`,
    category: 'diretoria',
    read: false,
    important: true,
    action: {
      type: 'national_offer',
      nationCode: chosen.code,
      nationName: chosen.name,
      status: 'pending',
    },
  });
  return true;
}

export function acceptNationalTeamJob(state: SaveState, nationCode: string): void {
  const intl = ensureInternationalState(state);
  const team = intl.teams[nationCode];
  if (!team) return;

  // Clear old nation's coach name and call-ups if switching during an active window
  if (intl.userNationCode && intl.userNationCode !== nationCode) {
    const prev = intl.teams[intl.userNationCode];
    if (prev) {
      prev.coachName = NATION_BY_CODE[prev.code]?.coachName || 'Cargo Vago';
      if (intl.activeWindow) {
        prev.squadIds.forEach((pid) => {
          if (state.players[pid]?.calledUpFor === prev.name) delete state.players[pid].calledUpFor;
        });
      }
    }
  }

  intl.userNationCode = nationCode;
  team.coachName = state.manager.name;
  intl.vacancies = (intl.vacancies || []).filter((v) => v.nationCode !== nationCode);

  // Ensure fresh 23-man real squad
  const auto = autoPickNationalSquad(nationCode, state);
  team.squadIds = auto.squadIds;
  team.startingXI = auto.startingXI;
  if (intl.activeWindow) {
    team.squadIds.forEach((pid) => {
      if (state.players[pid]) state.players[pid].calledUpFor = team.name;
    });
  }

  // Mark pending offers resolved
  state.inbox.forEach((m) => {
    if (m.action?.type === 'national_offer' && m.action.status === 'pending') {
      m.action.status = m.action.nationCode === nationCode ? 'accepted' : 'rejected';
    }
  });
  state.inbox.unshift({
    id: `msg_nat_welcome_${nationCode}_${Date.now()}`,
    date: state.currentDate,
    from: `Federação — ${team.name}`,
    role: 'Apresentação Oficial',
    subject: `Bem-vindo à Seleção de ${team.name}, ${state.manager.name}!`,
    body: `Você agora comanda a Seleção de ${team.name}${
      state.jobMarket?.isUnemployed ? '' : ` em dupla função com o ${state.clubs[state.manager.clubId]?.shortName || 'seu clube'}`
    }. Acesse a aba Seleções para revisar sua lista de 23 convocados, ajustar a formação titular e disputar a Copa América, Eurocopa, Copa do Mundo e Data FIFA.`,
    category: 'diretoria',
    read: false,
    important: true,
  });
}

export function resignNationalTeamJob(state: SaveState): void {
  const intl = ensureInternationalState(state);
  if (!intl.userNationCode) return;
  const code = intl.userNationCode;
  const team = intl.teams[code];
  if (team) {
    team.coachName = 'Cargo Vago';
    intl.vacancies = (intl.vacancies || []).filter((v) => v.nationCode !== code);
    intl.vacancies.unshift({
      nationCode: code,
      openedDate: state.currentDate,
      previousCoach: state.manager.name,
      reason: 'fim_ciclo',
      applied: false,
    });
  }
  intl.userNationCode = null;
}

export function applyForNationalVacancy(
  state: SaveState,
  nationCode: string
): { ok: boolean; msg: string } {
  const intl = ensureInternationalState(state);
  if (intl.userNationCode === nationCode) {
    return { ok: false, msg: 'Você já comanda esta seleção.' };
  }
  const vac = (intl.vacancies || []).find((v) => v.nationCode === nationCode);
  if (!vac) {
    return { ok: false, msg: 'Esta seleção não possui vaga aberta no momento.' };
  }
  if (vac.applied) {
    return { ok: false, msg: 'Sua candidatura já está em análise.' };
  }
  vac.applied = true;
  vac.decision = 'pending';
  vac.decisionDate = addDaysIso(state.currentDate, 3);
  const nationName = intl.teams[nationCode]?.name || nationCode;
  state.inbox.unshift({
    id: `msg_nat_app_${nationCode}_${state.currentDate}`,
    date: state.currentDate,
    from: `Federação — ${nationName}`,
    role: 'Candidatura Recebida',
    subject: `Candidatura enviada: Seleção de ${nationName}`,
    body: `A federação de ${nationName} recebeu seu interesse em assumir o comando técnico da seleção. Uma decisão será enviada até ${vac.decisionDate.split('-').reverse().join('/')}.`,
    category: 'diretoria',
    read: false,
  });
  return { ok: true, msg: `Candidatura enviada para a Seleção de ${nationName}!` };
}

export function simulateNextNationalRound(
  state: SaveState,
  competition?: NationalCompId
): { playedCount: number; label: string } {
  const intl = ensureInternationalState(state);
  const unplayed = intl.fixtures
    .filter((f) => !f.played && (!competition || f.competition === competition))
    .sort((a, b) => a.date.localeCompare(b.date));
  if (unplayed.length === 0) return { playedCount: 0, label: 'Todas as partidas concluídas' };

  const targetDate = unplayed[0].date;
  const targetComp = unplayed[0].competition;
  const batch = unplayed.filter(
    (f) => f.competition === targetComp && f.date === targetDate
  );
  batch.forEach((f) => simulateNationalFixture(f, state));
  checkAndAdvanceInternationalKnockouts(state);
  return {
    playedCount: batch.length,
    label: `${NATIONAL_COMP_META[targetComp].shortName} · ${batch[0].roundLabel}`,
  };
}

export function advanceInternationalDay(state: SaveState): number {
  const intl = ensureInternationalState(state);
  let msgs = 0;
  const date = state.currentDate;
  const year = state.seasonYear;

  // Trigger Data FIFA call-ups on official dates
  const callUpWindows: { date: string; end: string; label: string }[] = [
    { date: `${year}-03-20`, end: `${year}-03-28`, label: `Data FIFA · Março ${year}` },
    { date: `${year}-06-08`, end: `${year}-07-04`, label: `Copa América & Eurocopa ${year}` },
    { date: `${year}-10-08`, end: `${year}-10-15`, label: `Data FIFA · Outubro ${year}` },
    { date: `${year}-11-03`, end: `${year}-12-02`, label: `Copa do Mundo ${year}` },
  ];

  for (const w of callUpWindows) {
    if (date === w.date && intl.lastCallUpDate !== date) {
      msgs += triggerDataFifaCallUps(state, w.label);
    }
    if (date === w.end && intl.activeWindow) {
      clearDataFifaCallUps(state);
    }
  }

  // Simulate any international fixtures scheduled on or before today
  let anyPlayed = false;
  intl.fixtures.forEach((f) => {
    if (!f.played && f.date <= date) {
      simulateNationalFixture(f, state);
      anyPlayed = true;
    }
  });
  if (anyPlayed) {
    checkAndAdvanceInternationalKnockouts(state);
  }

  // Resolve pending national team vacancy applications
  const vacancies = intl.vacancies || [];
  for (const vac of vacancies) {
    if (vac.applied && vac.decision === 'pending' && vac.decisionDate && vac.decisionDate <= date) {
      const team = intl.teams[vac.nationCode];
      if (!team) continue;
      const expectedRep = Math.round(45 + (team.fifaPoints - 1350) * 0.08);
      const winRate =
        state.careerStats.played > 0 ? state.careerStats.won / state.careerStats.played : 0.45;
      const chance = Math.max(
        0.25,
        Math.min(0.95, 0.52 + (state.manager.reputation - expectedRep) * 0.015 + (winRate - 0.45) * 0.55)
      );
      if (Math.random() < chance) {
        vac.decision = 'offered';
        if (!intl.invitedCodes.includes(vac.nationCode)) intl.invitedCodes.push(vac.nationCode);
        state.inbox.unshift({
          id: `msg_nat_offer_${vac.nationCode}_${date}`,
          date,
          from: `Federação — ${team.name}`,
          role: 'Convite Oficial de Seleção',
          subject: `Proposta aprovada: assuma a Seleção de ${team.name}`,
          body: `Após avaliar sua candidatura, a federação de ${team.name} (${team.confederation}) aprovou seu nome como novo técnico principal da seleção.\n\nNo modelo de dupla função, você mantém seu clube atual (se tiver um) e assume as convocações e torneios oficiais de ${team.name}.`,
          category: 'diretoria',
          read: false,
          important: true,
          action: {
            type: 'national_offer',
            nationCode: vac.nationCode,
            nationName: team.name,
            status: 'pending',
          },
        });
        msgs++;
      } else {
        vac.decision = 'rejected';
        state.inbox.unshift({
          id: `msg_nat_rej_${vac.nationCode}_${date}`,
          date,
          from: `Federação — ${team.name}`,
          role: 'Processo Seletivo',
          subject: `Candidatura não aprovada: ${team.name}`,
          body: `Agradecemos seu interesse no comando da Seleção de ${team.name}. Desta vez, a federação optou por outro perfil.`,
          category: 'diretoria',
          read: false,
        });
        msgs++;
      }
    }
  }

  // Send organic national team coach invitation after strong club performance
  if (
    !intl.userNationCode &&
    state.careerStats.played >= 4 &&
    state.careerStats.won >= 2
  ) {
    const hasPending = state.inbox.some(
      (m) => m.action?.type === 'national_offer' && m.action.status === 'pending'
    );
    const shouldInvite =
      !hasPending &&
      (intl.invitedCodes.length === 0 ||
        (new Date(date + 'T12:00:00').getDay() === 0 &&
          state.careerStats.played >= 10 &&
          state.careerStats.won / Math.max(1, state.careerStats.played) >= 0.55 &&
          Math.random() < 0.08));
    if (shouldInvite && sendNationalCoachOffer(state)) msgs++;
  }

  return msgs;
}
