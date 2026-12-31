export type ContinentId = 'america_sul' | 'europa';

export type LeagueId =
  | 'brasileirao'
  | 'serie_b'
  | 'serie_c'
  | 'serie_d'
  | 'estadual'
  | 'argentina_primera'
  | 'argentina_nacional'
  | 'bolivia_profesional'
  | 'bolivia_sim_bolivar'
  | 'chile_primera'
  | 'chile_primera_b'
  | 'colombia_primera_a'
  | 'colombia_primera_b'
  | 'ecuador_serie_a'
  | 'ecuador_serie_b'
  | 'paraguay_primera'
  | 'paraguay_intermedia'
  | 'peru_liga1'
  | 'peru_liga2'
  | 'uruguay_primera'
  | 'uruguay_segunda'
  | 'venezuela_primera'
  | 'venezuela_segunda'
  | 'argentina_elite'
  | 'conmebol_elite'
  | 'premier_league'
  | 'championship'
  | 'laliga'
  | 'laliga2'
  | 'serie_a_ita'
  | 'serie_b_ita'
  | 'bundesliga'
  | 'bundesliga2'
  | 'ligue1'
  | 'ligue2'
  | 'europa_elite';

export type StateCompId =
  | 'paulistao'
  | 'carioca'
  | 'mineiro'
  | 'gaucho'
  | 'paranaense'
  | 'catarinense'
  | 'pernambucano'
  | 'cearense'
  | 'baiano'
  | 'goiano'
  | 'paraense'
  | 'alagoano'
  | 'potiguar'
  | 'paraibano'
  | 'maranhense'
  | 'sergipano'
  | 'amazonense'
  | 'matogrossense'
  | 'candango'
  | 'capixaba'
  | 'piauiense'
  | 'sulmatogrossense'
  | 'acreano'
  | 'copa_nordeste';

export type CompetitionType =
  | LeagueId
  | StateCompId
  | 'supercopa_brasil'
  | 'copa_brasil'
  | 'libertadores'
  | 'sulamericana'
  | 'champions_league'
  | 'copa_mundial'
  | 'amistoso';

export type CrestPattern =
  | 'stripes_v'
  | 'stripes_h'
  | 'sash'
  | 'halved'
  | 'quartered'
  | 'chevron'
  | 'circle_band'
  | 'solid_shield'
  | 'diamond';

export type PositionCode =
  | 'GOL'
  | 'ZAG'
  | 'LE'
  | 'LD'
  | 'VOL'
  | 'MC'
  | 'ME'
  | 'MD'
  | 'MEI'
  | 'PE'
  | 'PD'
  | 'ATA';

export type PositionGroup = 'GK' | 'DEF' | 'MID' | 'ATT';

export type FormationId =
  | '4-3-3'
  | '4-2-3-1'
  | '4-4-2'
  | '3-5-2'
  | '4-1-4-1'
  | '5-3-2'
  | '3-4-3';

export type Mentality =
  | 'muito_defensiva'
  | 'defensiva'
  | 'equilibrada'
  | 'ofensiva'
  | 'muito_ofensiva';

export type PassingStyle = 'curto' | 'misto' | 'direto';
export type PressingIntensity = 'baixa' | 'media' | 'alta';
export type DefensiveLine = 'recuada' | 'normal' | 'alta';
export type Tempo = 'cadenciado' | 'normal' | 'intenso';

export type TrainingFocus =
  | 'equilibrado'
  | 'tatico'
  | 'fisico'
  | 'ofensivo'
  | 'defensivo'
  | 'tecnico'
  | 'recuperacao';

export type TrainingIntensity = 'leve' | 'normal' | 'pesada';

export type IndividualFocus =
  | 'nenhum'
  | 'finalizacao'
  | 'passe'
  | 'drible'
  | 'marcacao'
  | 'velocidade'
  | 'resistencia'
  | 'goleiro';

export interface PlayerAttributes {
  // Technical (1-20)
  finishing: number;
  passing: number;
  dribbling: number;
  crossing: number;
  shooting: number;
  tackling: number;
  marking: number;
  heading: number;
  firstTouch: number;
  setPieces: number;
  // Mental (1-20)
  vision: number;
  decisions: number;
  positioning: number;
  workRate: number;
  composure: number;
  aggression: number;
  leadership: number;
  teamwork: number;
  // Physical (1-20)
  pace: number;
  acceleration: number;
  stamina: number;
  strength: number;
  agility: number;
  jumping: number;
  // Goalkeeping (1-20)
  reflexes: number;
  handling: number;
  kicking: number;
  oneOnOnes: number;
}

export interface PlayerSeasonStats {
  apps: number;
  starts: number;
  minutes: number;
  goals: number;
  assists: number;
  yellowCards: number;
  redCards: number;
  cleanSheets: number;
  xg: number;
  ratingSum: number;
  ratingCount: number;
}

export interface Player {
  id: string;
  clubId: string; // 'free_agent' for free agents
  name: string;
  number: number;
  position: PositionCode;
  altPositions: PositionCode[];
  age: number;
  nationality: string;
  preferredFoot: 'Direito' | 'Esquerdo' | 'Ambidestro';
  overall: number; // 1-99 current ability
  potential: number; // 1-99 potential ability
  marketValue: number; // EUR
  salary: number; // EUR per week
  contractUntil: number; // year e.g. 2028
  morale: number; // 0-100
  condition: number; // 0-100 match fitness
  sharpness: number; // 0-100
  injuryDays: number;
  injuryName?: string;
  suspendedMatches: number;
  transferListed: boolean;
  isYouth?: boolean;
  individualFocus: IndividualFocus;
  attributes: PlayerAttributes;
  stats: PlayerSeasonStats;
  form: number[]; // last 5 match ratings
  calledUpFor?: string; // nation name when away on international duty
}

export interface Club {
  id: string;
  name: string;
  shortName: string;
  abbr: string;
  leagueId: LeagueId;
  state?: string; // UF e.g. 'SP', 'RJ', 'MG', 'RS', 'PR', 'SC', 'PE', 'CE', 'BA'
  stateCompId?: StateCompId;
  crestPattern?: CrestPattern;
  country: string;
  city: string;
  stadium: string;
  stadiumCapacity: number;
  founded: number;
  primaryColor: string;
  secondaryColor: string;
  accentColor: string;
  reputation: number; // 1-100
  transferBudget: number; // EUR
  wageBudget: number; // EUR per week
  balance: number; // EUR total cash
  objective: string;
  rivalId: string;
  defaultFormation: FormationId;
  boardConfidence: number; // 0-100
  fanConfidence: number; // 0-100
}

export interface League {
  id: LeagueId;
  name: string;
  shortName: string;
  country: string;
  continent?: ContinentId;
  trophyColor: string;
  currencyLabel: string;
  tier?: number; // 1=A, 2=B, 3=C, 4=D
  promotionSlots?: number;
  relegationSlots?: number;
  formatSummary: string;
}

export interface StateCompetition {
  id: StateCompId;
  name: string;
  shortName: string;
  uf: string;
  trophyColor: string;
  formatSummary: string;
}

export interface TacticsConfig {
  formation: FormationId;
  startingXI: string[]; // 11 player IDs matching formation slot order
  bench: string[]; // up to 7 player IDs
  mentality: Mentality;
  passingStyle: PassingStyle;
  pressing: PressingIntensity;
  defensiveLine: DefensiveLine;
  tempo: Tempo;
  counterAttack: boolean;
  playOutFromBack: boolean;
  tightMarking: boolean;
  captainId: string;
  penaltyTakerId: string;
  freeKickTakerId: string;
  cornerTakerId: string;
  familiarity: number; // 0-100
}

export interface TrainingConfig {
  focus: TrainingFocus;
  intensity: TrainingIntensity;
  restAfterMatch: boolean;
  weeklyProgress: number;
}

export interface Fixture {
  id: string;
  competition: CompetitionType;
  stage?: 'group' | 'quadrangular' | 'knockout' | 'league';
  group?: string; // e.g. 'A', 'B', 'C', 'D' for Paulistão, Série C Quadrangular, Série D Groups
  round: number;
  roundLabel: string;
  date: string; // ISO YYYY-MM-DD
  homeClubId: string;
  awayClubId: string;
  played: boolean;
  homeGoals?: number;
  awayGoals?: number;
  homeXg?: number;
  awayXg?: number;
  homePossession?: number;
  penaltyWinnerId?: string;
  homePenalties?: number;
  awayPenalties?: number;
  wentToExtraTime?: boolean;
  events?: MatchEvent[];
  motmPlayerId?: string;
}

export type MatchEventType =
  | 'kickoff'
  | 'goal'
  | 'own_goal'
  | 'penalty_goal'
  | 'penalty_miss'
  | 'shot_saved'
  | 'shot_miss'
  | 'yellow'
  | 'red'
  | 'injury'
  | 'sub'
  | 'corner'
  | 'foul'
  | 'offside'
  | 'var_review'
  | 'var_confirm'
  | 'var_cancel'
  | 'pass'
  | 'through_ball'
  | 'dribble'
  | 'halftime'
  | 'extra_time'
  | 'penalties'
  | 'fulltime'
  | 'shout'
  | 'tactic';

export interface MatchEvent {
  minute: number;
  addedTime?: number;
  type: MatchEventType;
  teamId?: string;
  playerId?: string;
  playerName?: string;
  assistName?: string;
  text: string;
  isHighlight?: boolean;
}

export interface StandingRow {
  clubId: string;
  group?: string;
  played: number;
  won: number;
  drawn: number;
  lost: number;
  goalsFor: number;
  goalsAgainst: number;
  goalDiff: number;
  points: number;
  form: ('V' | 'E' | 'D')[];
}

export type InboxCategory =
  | 'diretoria'
  | 'transferencia'
  | 'lesao'
  | 'olheiro'
  | 'imprensa'
  | 'contrato'
  | 'base'
  | 'competicao';

export interface TransferBidAction {
  type: 'incoming_bid';
  playerId: string;
  fromClubId: string;
  amount: number;
  status: 'pending' | 'accepted' | 'rejected';
}

export interface ContractAlertAction {
  type: 'contract_alert';
  playerId: string;
  status: 'pending' | 'renewed' | 'ignored';
}

export interface YouthPromotionAction {
  type: 'youth_intake';
  playerId: string;
  status: 'pending' | 'promoted' | 'dismissed';
}

export interface NationalOfferAction {
  type: 'national_offer';
  nationCode: string;
  nationName: string;
  status: 'pending' | 'accepted' | 'rejected';
}

export interface ClubOfferAction {
  type: 'club_offer';
  clubId: string;
  clubName: string;
  weeklySalary: number;
  years: number;
  transferBudget: number;
  status: 'pending' | 'accepted' | 'rejected';
}

export interface InboxMessage {
  id: string;
  date: string;
  from: string;
  role: string;
  subject: string;
  body: string;
  category: InboxCategory;
  read: boolean;
  important?: boolean;
  action?:
    | TransferBidAction
    | ContractAlertAction
    | YouthPromotionAction
    | NationalOfferAction
    | ClubOfferAction;
}

export interface TransferRecord {
  id: string;
  date: string;
  playerId: string;
  playerName: string;
  fromClubId: string;
  toClubId: string;
  fee: number;
}

export interface FinancialMonth {
  label: string;
  income: number;
  expenses: number;
  tickets: number;
  tv: number;
  sponsors: number;
  wages: number;
  transfers: number;
}

export interface ScoutAssignment {
  id: string;
  region: 'america_sul' | 'europa' | 'sub21_global';
  label: string;
  scoutName: string;
  progress: number; // 0-100
  active: boolean;
  discoveredPlayerIds: string[];
}

export interface ManagerProfile {
  name: string;
  nationality: string;
  style: 'Posse de Bola' | 'Gegenpress' | 'Contra-Ataque' | 'Equilibrado';
  clubId: string;
  reputation: number;
}

export type ActiveTab =
  | 'inicio'
  | 'elenco'
  | 'taticas'
  | 'calendario'
  | 'transferencias'
  | 'olheiros'
  | 'treinamento'
  | 'competicoes'
  | 'selecoes'
  | 'empregos'
  | 'financas'
  | 'base'
  | 'online';

export type NationalCompId = 'copa_mundo' | 'copa_america' | 'eurocopa' | 'data_fifa';

export interface NationalTeam {
  code: string; // e.g. 'BRA'
  name: string; // e.g. 'Brasil'
  confederation: 'CONMEBOL' | 'UEFA';
  primaryColor: string;
  secondaryColor: string;
  fifaPoints: number;
  coachName: string;
  formation: FormationId;
  squadIds: string[]; // 23 called-up player IDs from state.players
  startingXI: string[]; // 11 player IDs
}

export interface NationalFixture {
  id: string;
  competition: NationalCompId;
  stage: 'group' | 'knockout' | 'friendly';
  group?: string;
  round: number;
  roundLabel: string;
  date: string;
  homeCode: string;
  awayCode: string;
  played: boolean;
  homeGoals?: number;
  awayGoals?: number;
  penaltyWinnerCode?: string;
  scorers?: { nationCode: string; playerName: string; minute: number }[];
}

export interface NationalJobVacancy {
  nationCode: string;
  openedDate: string;
  previousCoach: string;
  reason: 'demissao' | 'aposentadoria' | 'fim_ciclo';
  applied: boolean;
  decision?: 'pending' | 'offered' | 'rejected';
  decisionDate?: string;
}

export interface InternationalState {
  teams: Record<string, NationalTeam>;
  fixtures: NationalFixture[];
  userNationCode: string | null;
  activeWindow: boolean;
  windowLabel: string;
  lastCallUpDate: string;
  invitedCodes: string[]; // nations that already sent an offer
  vacancies?: NationalJobVacancy[]; // open national team jobs (FM style)
  champions: { year: number; competition: NationalCompId; nationCode: string }[];
  pendingCallUpsForClub: string[]; // user's club player IDs currently called up
}

export interface JobVacancy {
  id: string;
  clubId: string;
  reason: 'demissao' | 'aposentadoria' | 'transferencia' | 'cargo_aberto';
  openedDate: string;
  previousCoach: string;
  weeklySalary: number;
  pressure: 'Alta' | 'Média' | 'Baixa';
  applied: boolean;
  interviewDecision?: 'pending' | 'offered' | 'rejected';
  decisionDate?: string;
}

export interface ManagerHistoryEntry {
  clubId: string;
  clubName: string;
  startDate: string;
  endDate?: string;
  played: number;
  won: number;
  drawn: number;
  lost: number;
  reason?: 'atual' | 'demitido' | 'pediu_demissao' | 'transferencia';
}

export interface ManagerCarouselEvent {
  id: string;
  date: string;
  clubId: string;
  clubName: string;
  type: 'demissao' | 'contratacao';
  coachName: string;
  detail: string;
}

export interface JobMarketState {
  vacancies: JobVacancy[];
  history: ManagerHistoryEntry[];
  carousel: ManagerCarouselEvent[];
  isUnemployed: boolean;
  lastEvaluatedDate: string;
  boardStatus: 'seguro' | 'estavel' | 'pressionado' | 'critico' | 'demitido';
  ultimatumSent: boolean;
  userSalary: number;
  userContractUntil: number;
}

export interface SaveState {
  version: number;
  createdAt: string;
  seasonYear: number; // 2026 -> 2026/27
  currentDate: string; // ISO YYYY-MM-DD
  manager: ManagerProfile;
  clubs: Record<string, Club>;
  players: Record<string, Player>;
  youthPlayers: Record<string, Player>;
  tactics: Record<string, TacticsConfig>;
  training: TrainingConfig;
  fixtures: Fixture[];
  activeContinents?: ContinentId[];
  activeCountries?: string[];
  stateGroups?: Record<string, Record<string, string>>; // compId -> clubId -> groupLetter
  serieDGroups?: Record<string, string>; // clubId -> groupLetter
  serieCQuadrangular?: Record<string, string>; // clubId -> 'A' | 'B'
  cupGroups?: Record<string, Record<string, string>>; // cupId (libertadores/champions_league) -> clubId -> 'A'|'B'|'C'|'D'
  inbox: InboxMessage[];
  shortlist: string[];
  scoutedIds: string[];
  scouts: ScoutAssignment[];
  transfers: TransferRecord[];
  finances: FinancialMonth[];
  trophies: { year: string; competition: string; clubId: string }[];
  careerStats: {
    played: number;
    won: number;
    drawn: number;
    lost: number;
    goalsFor: number;
    goalsAgainst: number;
  };
  international?: InternationalState;
  jobMarket?: JobMarketState;
}

export interface MatchStats {
  homePossession: number;
  homeShots: number;
  awayShots: number;
  homeOnTarget: number;
  awayOnTarget: number;
  homeXg: number;
  awayXg: number;
  homeCorners: number;
  awayCorners: number;
  homeFouls: number;
  awayFouls: number;
  homeYellows: number;
  awayYellows: number;
  homeReds: number;
  awayReds: number;
  homeSaves: number;
  awaySaves: number;
  homeOffsides: number;
  awayOffsides: number;
  homePasses: number;
  awayPasses: number;
  homeDribbles: number;
  awayDribbles: number;
}

export interface VarReviewState {
  team: 'home' | 'away';
  reason: 'impedimento' | 'gol_duvidoso';
  playerName: string;
  decision: 'checking' | 'confirmed' | 'cancelled';
  timer: number;
  lineX: number;
  attackerX: number;
}

export interface BallActionVisual {
  type: 'pass' | 'long_ball' | 'through_ball' | 'dribble' | 'carry' | 'shot' | 'goal' | 'corner' | 'save' | 'penalty';
  fromX: number;
  fromY: number;
  toX: number;
  toY: number;
  progress: number; // 0..1 animated smoothly on canvas
  speed: number;
  isAir: boolean;
  team: 'home' | 'away';
  label?: string;
}

export interface PendingPenaltyState {
  team: 'home' | 'away';
  takerId: string;
  takerName: string;
  gkId?: string;
  gkName: string;
  minDisplay: number;
  added?: number;
  status: 'awaiting_kick' | 'kicking' | 'scored' | 'saved' | 'missed';
  timer: number;
  goalY?: number;
  gkDiveY?: number;
}

export interface PenaltyKickRecord {
  round: number; // 1..5, 6+ sudden death
  team: 'home' | 'away';
  takerId: string;
  takerName: string;
  outcome: 'scored' | 'saved' | 'missed';
}

export interface PenaltyShootoutState {
  homeOrder: string[];
  awayOrder: string[];
  kicks: PenaltyKickRecord[];
  homeScore: number;
  awayScore: number;
  homeTaken: number;
  awayTaken: number;
  nextTeam: 'home' | 'away';
  firstTeam: 'home' | 'away';
  round: number;
  isSuddenDeath: boolean;
  winner: 'home' | 'away' | null;
  lastKick: PenaltyKickRecord | null;
  animatingKick: {
    team: 'home' | 'away';
    takerName: string;
    outcome: 'scored' | 'saved' | 'missed';
    goalY: number;
    gkDiveY: number;
    timer: number;
  } | null;
}

export interface PendingVarGoal {
  team: 'home' | 'away';
  scorerId: string;
  scorerName: string;
  assistName?: string;
  gkId?: string;
  minDisplay: number;
  added?: number;
  isValid: boolean;
  reason: 'impedimento' | 'gol_duvidoso';
  lineX: number;
  attackerX: number;
}

export interface PitchDot {
  playerId: string;
  name: string;
  number: number;
  team: 'home' | 'away';
  isGK: boolean;
  baseX: number; // 0..100 horizontal (home left -> right)
  baseY: number; // 0..100 vertical
  x: number;
  y: number;
  targetX: number;
  targetY: number;
  vx?: number;
  vy?: number;
  rating: number;
  yellow: boolean;
  red: boolean;
  condition: number;
}

export interface LiveMatchState {
  fixtureId: string;
  homeClubId: string;
  awayClubId: string;
  minute: number;
  addedTime: number;
  phase:
    | 'pre'
    | 'first_half'
    | 'halftime'
    | 'second_half'
    | 'pre_extra_time'
    | 'extra_first'
    | 'extra_halftime'
    | 'extra_second'
    | 'penalties'
    | 'fulltime';
  needsExtraTime?: boolean;
  wentToExtraTime?: boolean;
  homeGoals: number;
  awayGoals: number;
  homeMentality: Mentality;
  awayMentality: Mentality;
  homeMomentum: number; // -50 to +50
  homeSubsUsed: number;
  awaySubsUsed: number;
  homeLineup: string[];
  homeBench: string[];
  awayLineup: string[];
  awayBench: string[];
  ballX: number;
  ballY: number;
  ballTargetX: number;
  ballTargetY: number;
  ballOwnerTeam: 'home' | 'away';
  ballCarrierId?: string | null;
  ballTrail?: { x: number; y: number }[];
  ballAction?: BallActionVisual | null;
  ballActionLabel?: string | null;
  offsideFlash?: { team: 'home' | 'away'; playerName: string; lineX: number; timer: number } | null;
  varReview?: VarReviewState | null;
  pendingVarGoal?: PendingVarGoal | null;
  pendingPenalty?: PendingPenaltyState | null;
  penaltyShootout?: PenaltyShootoutState | null;
  dots: PitchDot[];
  subLog?: { outId: string; outDot: PitchDot; inId: string; minute: number }[];
  events: MatchEvent[];
  stats: MatchStats;
  goalFlash?: { team: 'home' | 'away'; scorer: string; timer: number } | null;
  shoutCooldown: number;
  lastShoutText?: string;
}
