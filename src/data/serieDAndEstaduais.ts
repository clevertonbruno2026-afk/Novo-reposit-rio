import { CrestPattern, StateCompId } from '../types/fm';
import { ExtraClubSeed } from './brazilianClubs';

/**
 * Maps the 19 existing Brazilian clubs from brazilianClubs.ts that did not yet
 * have a dedicated State Championship into their authentic real Estadual.
 */
export const EXISTING_CLUB_STATE_MAP: Record<string, StateCompId> = {
  goias: 'goiano',
  atletico_go: 'goiano',
  vila_nova: 'goiano',
  anapolis: 'goiano',
  cuiaba: 'matogrossense',
  crb: 'alagoano',
  csa: 'alagoano',
  asa: 'alagoano',
  paysandu: 'paraense',
  remo: 'paraense',
  amazonas: 'amazonense',
  manaus: 'amazonense',
  abc: 'potiguar',
  america_rn: 'potiguar',
  confianca: 'sergipano',
  botafogo_pb: 'paraibano',
  treze: 'paraibano',
  sampaio_correa: 'maranhense',
  brasiliense: 'candango',
};

/**
 * Official-style 8 regional groups (A1–A8) for the full 64-club Brasileirão Série D.
 * Every group has exactly 8 clubs grouped geographically.
 */
export const SERIE_D_GROUP_MAP: Record<string, string> = {
  // A1 — Norte (AM, PA, AC, RR, AP) — 8
  manaus: 'A1',
  manauara: 'A1',
  tuna_luso: 'A1',
  aguia_maraba: 'A1',
  independencia_ac: 'A1',
  humaita: 'A1',
  gas_rr: 'A1',
  trem_ap: 'A1',

  // A2 — Meio-Norte / Nordeste (MA, PI, TO, CE) — 8
  sampaio_correa: 'A2',
  ferroviario: 'A2',
  imperatriz: 'A2',
  altos: 'A2',
  parnahyba: 'A2',
  tocantinopolis: 'A2',
  iguatu: 'A2',
  maracana_ce: 'A2',

  // A3 — Nordeste Oriental (RN, PB, PE, CE) — 8
  america_rn: 'A3',
  santa_cruz_rn: 'A3',
  treze: 'A3',
  sousa: 'A3',
  central: 'A3',
  horizonte: 'A3',
  maguary: 'A3',
  petrolina: 'A3',

  // A4 — Nordeste Baixa / BA-SE-AL (AL, SE, BA) — 8
  csa: 'A4',
  jacuipense: 'A4',
  juazeirense: 'A4',
  jequie: 'A4',
  barcelona_ilheus: 'A4',
  sergipe: 'A4',
  lagarto: 'A4',
  penedense: 'A4',

  // A5 — Centro-Oeste / PE — 8
  brasiliense: 'A5',
  ceilandia: 'A5',
  aparecidense: 'A5',
  goiania: 'A5',
  retro: 'A5',
  uniao_rondonopolis: 'A5',
  luverdense: 'A5',
  mixto: 'A5',

  // A6 — Sudeste MG/RJ/ES — 8
  nova_iguacu: 'A6',
  villa_nova_mg: 'A6',
  pouso_alegre: 'A6',
  democrata_gv: 'A6',
  itabirito: 'A6',
  portuguesa_rj: 'A6',
  boavista_rj: 'A6',
  rio_branco_es: 'A6',

  // A7 — Sudeste/Nordeste — 8
  portuguesa: 'A7',
  confianca: 'A7',
  santo_andre: 'A7',
  itabaiana: 'A7',
  agua_santa: 'A7',
  monte_azul: 'A7',
  operario_ms: 'A7',
  cascavel: 'A7',

  // A8 — Sul / MG — 8
  parana: 'A8',
  joinville: 'A8',
  cianorte: 'A8',
  azuriz: 'A8',
  marcilio_dias: 'A8',
  tombense: 'A8',
  brasil_pelotas: 'A8',
  sao_jose_rs: 'A8',
};

function makeClub(
  id: string,
  name: string,
  shortName: string,
  abbr: string,
  leagueId: 'serie_d' | 'estadual',
  state: string,
  stateCompId: StateCompId | undefined,
  city: string,
  stadium: string,
  stadiumCapacity: number,
  founded: number,
  primaryColor: string,
  secondaryColor: string,
  accentColor: string,
  crestPattern: CrestPattern,
  reputation: number,
  rivalId: string,
  defaultFormation: ExtraClubSeed['defaultFormation'] = '4-2-3-1'
): ExtraClubSeed {
  const isD = leagueId === 'serie_d';
  return {
    id,
    name,
    shortName,
    abbr,
    leagueId,
    state,
    stateCompId,
    crestPattern,
    city,
    stadium,
    stadiumCapacity,
    founded,
    primaryColor,
    secondaryColor,
    accentColor,
    reputation,
    transferBudget: isD ? 380_000 : 180_000,
    wageBudget: isD ? 42_000 : 24_000,
    balance: isD ? 1_200_000 : 600_000,
    objective: isD
      ? 'Brigar pela classificação no grupo e pelo acesso à Série C'
      : 'Fazer boa campanha no campeonato estadual e buscar vaga na Série D',
    rivalId,
    defaultFormation,
  };
}

/**
 * 48 additional real Brasileirão Série D clubs (totaling all 64 clubs!).
 */
export const EXTRA_SERIE_D_CLUBS: ExtraClubSeed[] = [
  // ---- A1 (Norte) ----
  makeClub('manauara', 'Manauara EC', 'Manauara', 'MAN', 'serie_d', 'AM', 'amazonense', 'Manaus', 'Ismael Benigno', 10000, 2020, '#f97316', '#111111', '#ffffff', 'stripes_v', 55, 'manaus', '4-3-3'),
  makeClub('tuna_luso', 'Tuna Luso Brasileira', 'Tuna Luso', 'TUN', 'serie_d', 'PA', 'paraense', 'Belém', 'Souza', 6000, 1903, '#006437', '#ffffff', '#c8102e', 'sash', 58, 'paysandu', '4-2-3-1'),
  makeClub('aguia_maraba', 'Águia de Marabá FC', 'Águia de Marabá', 'AGM', 'serie_d', 'PA', 'paraense', 'Marabá', 'Zinho Oliveira', 5000, 1982, '#003399', '#c8102e', '#ffffff', 'halved', 56, 'remo', '4-4-2'),
  makeClub('independencia_ac', 'Independência FC', 'Independência', 'IND', 'serie_d', 'AC', 'acreano', 'Rio Branco', 'Arena da Floresta', 20000, 1946, '#006437', '#ffffff', '#111111', 'stripes_h', 52, 'humaita', '4-4-2'),
  makeClub('humaita', 'SC Humaitá', 'Humaitá', 'HUM', 'serie_d', 'AC', 'acreano', 'Porto Acre', 'Arena da Floresta', 20000, 2003, '#111111', '#006437', '#fbbf24', 'quartered', 51, 'independencia_ac', '4-2-3-1'),
  makeClub('gas_rr', 'Grêmio Atlético Sampaio', 'GAS', 'GAS', 'serie_d', 'RR', undefined, 'Boa Vista', 'Canarinho', 4556, 1965, '#c8102e', '#111111', '#ffffff', 'stripes_v', 50, 'manaus', '4-4-2'),
  makeClub('trem_ap', 'Trem Desportivo Clube', 'Trem-AP', 'TRM', 'serie_d', 'AP', undefined, 'Macapá', 'Zerão', 13680, 1947, '#c8102e', '#111111', '#ffffff', 'stripes_h', 52, 'tuna_luso', '4-2-3-1'),

  // ---- A2 (Meio-Norte / NE) ----
  makeClub('maranhao', 'Maranhão AC', 'Maranhão', 'MAC', 'serie_d', 'MA', 'maranhense', 'São Luís', 'Castelão', 40149, 1932, '#003399', '#c8102e', '#ffffff', 'stripes_h', 56, 'sampaio_correa', '4-3-3'),
  makeClub('imperatriz', 'SD Imperatriz', 'Imperatriz', 'IMP', 'serie_d', 'MA', 'maranhense', 'Imperatriz', 'Frei Epifânio', 10000, 1962, '#c8102e', '#ffffff', '#111111', 'stripes_v', 54, 'maranhao', '4-4-2'),
  makeClub('altos', 'AA Altos', 'Altos', 'ALT', 'serie_d', 'PI', 'piauiense', 'Altos', 'Lindolfo Monteiro', 12760, 2013, '#006437', '#fbbf24', '#ffffff', 'stripes_v', 56, 'parnahyba', '4-2-3-1'),
  makeClub('parnahyba', 'Parnahyba SC', 'Parnahyba', 'PAR', 'serie_d', 'PI', 'piauiense', 'Parnaíba', 'Pedro Alelaf', 4700, 1913, '#003399', '#ffffff', '#0ea5e9', 'stripes_v', 52, 'altos', '4-4-2'),
  makeClub('tocantinopolis', 'Tocantinópolis EC', 'Tocantinópolis', 'TEC', 'serie_d', 'TO', undefined, 'Tocantinópolis', 'Ribeirão', 8000, 1989, '#006437', '#ffffff', '#fbbf24', 'chevron', 53, 'imperatriz', '4-3-3'),
  makeClub('iguatu', 'AD Iguatu', 'Iguatu', 'IGU', 'serie_d', 'CE', 'cearense', 'Iguatu', 'Morenão', 3600, 2010, '#003399', '#c8102e', '#ffffff', 'halved', 53, 'maracana_ce', '4-2-3-1'),
  makeClub('maracana_ce', 'Maracanã EC', 'Maracanã', 'MRC', 'serie_d', 'CE', 'cearense', 'Maracanaú', 'Almir Dutra', 18000, 2005, '#003399', '#ffffff', '#1e40af', 'stripes_v', 53, 'iguatu', '4-4-2'),

  // ---- A3 (Nordeste Oriental) ----
  makeClub('santa_cruz_rn', 'Santa Cruz de Natal', 'Santa Cruz-RN', 'SCR', 'serie_d', 'RN', 'potiguar', 'Natal', 'Frasqueirão', 15082, 2003, '#c8102e', '#111111', '#ffffff', 'stripes_h', 52, 'america_rn', '4-4-2'),
  makeClub('sousa', 'Sousa EC', 'Sousa', 'SOU', 'serie_d', 'PB', 'paraibano', 'Sousa', 'Marizão', 9500, 1991, '#006437', '#ffffff', '#14532d', 'solid_shield', 56, 'treze', '4-2-3-1'),
  makeClub('horizonte', 'Horizonte FC', 'Horizonte', 'HOR', 'serie_d', 'CE', 'cearense', 'Horizonte', 'Domingão', 10500, 2004, '#fbbf24', '#003399', '#ffffff', 'stripes_v', 52, 'iguatu', '4-4-2'),
  makeClub('maguary', 'AA Maguary', 'Maguary', 'MAG', 'serie_d', 'PE', 'pernambucano', 'Bonito', 'Arthur Tavares', 4000, 1971, '#003399', '#ffffff', '#38bdf8', 'circle_band', 52, 'central', '4-3-3'),
  makeClub('petrolina', 'Petrolina SFC', 'Petrolina', 'PTR', 'serie_d', 'PE', 'pernambucano', 'Petrolina', 'Paulo Coelho', 5000, 1998, '#006437', '#c8102e', '#ffffff', 'stripes_v', 52, 'central', '4-4-2'),

  // ---- A4 (BA / SE / AL) ----
  makeClub('juazeirense', 'SD Juazeirense', 'Juazeirense', 'JUA', 'serie_d', 'BA', 'baiano', 'Juazeiro', 'Adauto Moraes', 8000, 2006, '#f59e0b', '#006437', '#111111', 'stripes_v', 56, 'jacuipense', '4-2-3-1'),
  makeClub('jequie', 'AD Jequié', 'Jequié', 'JEQ', 'serie_d', 'BA', 'baiano', 'Jequié', 'Waldomiro Borges', 4000, 1969, '#eab308', '#111111', '#ffffff', 'stripes_h', 52, 'barcelona_ilheus', '4-4-2'),
  makeClub('barcelona_ilheus', 'Barcelona de Ilhéus', 'Barcelona-BA', 'BAR', 'serie_d', 'BA', 'baiano', 'Ilhéus', 'Mário Pessoa', 7000, 2019, '#003399', '#c8102e', '#fbbf24', 'stripes_v', 53, 'jequie', '4-3-3'),
  makeClub('sergipe', 'CS Sergipe', 'Sergipe', 'SER', 'serie_d', 'SE', 'sergipano', 'Aracaju', 'Batistão', 15575, 1909, '#c8102e', '#ffffff', '#991b1b', 'solid_shield', 56, 'confianca', '4-2-3-1'),
  makeClub('lagarto', 'Lagarto FC', 'Lagarto', 'LAG', 'serie_d', 'SE', 'sergipano', 'Lagarto', 'Barretão', 8000, 2009, '#006437', '#ffffff', '#15803d', 'stripes_v', 53, 'sergipe', '4-4-2'),
  makeClub('penedense', 'SC Penedense', 'Penedense', 'PEN', 'serie_d', 'AL', 'alagoano', 'Penedo', 'Alfredo Leahy', 6000, 1909, '#c8102e', '#ffffff', '#111111', 'stripes_v', 51, 'asa', '4-4-2'),

  // ---- A5 (Centro-Oeste) ----
  makeClub('ceilandia', 'Ceilândia EC', 'Ceilândia', 'CEI', 'serie_d', 'DF', 'candango', 'Ceilândia', 'Abadião', 4000, 1963, '#111111', '#ffffff', '#64748b', 'stripes_v', 55, 'brasiliense', '4-2-3-1'),
  makeClub('aparecidense', 'AA Aparecidense', 'Aparecidense', 'APA', 'serie_d', 'GO', 'goiano', 'Aparecida de Goiânia', 'Annibal Batista', 4800, 1985, '#003399', '#c8102e', '#ffffff', 'halved', 58, 'goiania', '4-3-3'),
  makeClub('goiania', 'Goiânia EC', 'Goiânia', 'GNA', 'serie_d', 'GO', 'goiano', 'Goiânia', 'Olímpico', 13500, 1938, '#111111', '#ffffff', '#c8102e', 'stripes_v', 55, 'goias', '4-4-2'),
  makeClub('goiatuba', 'Goiatuba EC', 'Goiatuba', 'GTB', 'serie_d', 'GO', 'goiano', 'Goiatuba', 'Divino Garcia', 12000, 1970, '#003399', '#ffffff', '#fbbf24', 'diamond', 53, 'aparecidense', '4-4-2'),
  makeClub('uniao_rondonopolis', 'União Rondonópolis', 'União-MT', 'UNI', 'serie_d', 'MT', 'matogrossense', 'Rondonópolis', 'Luthero Lopes', 19000, 1973, '#c8102e', '#ffffff', '#111111', 'stripes_h', 54, 'mixto', '4-2-3-1'),
  makeClub('luverdense', 'Luverdense EC', 'Luverdense', 'LUV', 'serie_d', 'MT', 'matogrossense', 'Lucas do Rio Verde', 'Passo das Emas', 10000, 2004, '#006437', '#ffffff', '#14532d', 'stripes_v', 56, 'cuiaba', '4-2-3-1'),
  makeClub('mixto', 'Mixto EC', 'Mixto', 'MIX', 'serie_d', 'MT', 'matogrossense', 'Cuiabá', 'Dutrinha', 7500, 1934, '#111111', '#ffffff', '#94a3b8', 'stripes_v', 54, 'cuiaba', '4-4-2'),

  // ---- A6 (Sudeste MG/RJ/ES) ----
  makeClub('pouso_alegre', 'Pouso Alegre FC', 'Pouso Alegre', 'PAF', 'serie_d', 'MG', 'mineiro', 'Pouso Alegre', 'Manduzão', 26000, 1913, '#c8102e', '#111111', '#ffffff', 'stripes_v', 57, 'villa_nova_mg', '4-2-3-1'),
  makeClub('democrata_gv', 'EC Democrata', 'Democrata-GV', 'DGV', 'serie_d', 'MG', 'mineiro', 'Gov. Valadares', 'Mamudão', 8674, 1932, '#111111', '#ffffff', '#64748b', 'stripes_v', 55, 'pouso_alegre', '4-4-2'),
  makeClub('itabirito', 'Itabirito FC', 'Itabirito', 'ITA', 'serie_d', 'MG', 'mineiro', 'Itabirito', 'Independência', 23018, 2022, '#c8102e', '#111111', '#ffffff', 'halved', 55, 'villa_nova_mg', '4-3-3'),
  makeClub('portuguesa_rj', 'AA Portuguesa-RJ', 'Portuguesa-RJ', 'PRJ', 'serie_d', 'RJ', 'carioca', 'Rio de Janeiro', 'Luso Brasileiro', 5044, 1924, '#c8102e', '#006437', '#ffffff', 'quartered', 58, 'nova_iguacu', '4-2-3-1'),
  makeClub('boavista_rj', 'Boavista SC', 'Boavista-RJ', 'BOA', 'serie_d', 'RJ', 'carioca', 'Saquarema', 'Elcyr Resende', 4315, 1961, '#006437', '#ffffff', '#14532d', 'stripes_h', 56, 'volta_redonda', '4-4-2'),
  makeClub('rio_branco_es', 'Rio Branco AC', 'Rio Branco-ES', 'RBE', 'serie_d', 'ES', 'capixaba', 'Vitória', 'Kléber Andrade', 21000, 1913, '#111111', '#ffffff', '#fbbf24', 'sash', 55, 'desportiva_es', '4-2-3-1'),

  // ---- A7 (SP / PR / MS) ----
  makeClub('agua_santa', 'EC Água Santa', 'Água Santa', 'AGS', 'serie_d', 'SP', undefined, 'Diadema', 'Inamar', 10000, 1981, '#003399', '#ffffff', '#38bdf8', 'stripes_v', 58, 'santo_andre', '4-2-3-1'),
  makeClub('monte_azul', 'Atlético Monte Azul', 'Monte Azul', 'AMA', 'serie_d', 'SP', undefined, 'Monte Azul Paulista', 'Otacília Patrício', 13100, 1920, '#003399', '#ffffff', '#eab308', 'stripes_h', 53, 'inter_limeira', '4-4-2'),
  makeClub('operario_ms', 'Operário FC-MS', 'Operário-MS', 'OMS', 'serie_d', 'MS', 'sulmatogrossense', 'Campo Grande', 'Morenão', 29670, 1938, '#111111', '#ffffff', '#94a3b8', 'stripes_v', 54, 'costa_rica_ms', '4-4-2'),
  makeClub('cascavel', 'FC Cascavel', 'Cascavel', 'CAS', 'serie_d', 'PR', 'paranaense', 'Cascavel', 'Olímpico Regional', 28125, 2008, '#eab308', '#111111', '#ffffff', 'stripes_v', 58, 'cianorte', '4-2-3-1'),

  // ---- A8 (Sul) ----
  makeClub('cianorte', 'Cianorte FC', 'Cianorte', 'CIA', 'serie_d', 'PR', 'paranaense', 'Cianorte', 'Albino Turbay', 4000, 2002, '#003399', '#ffffff', '#0ea5e9', 'stripes_v', 57, 'cascavel', '4-3-3'),
  makeClub('azuriz', 'Azuriz FC', 'Azuriz', 'AZU', 'serie_d', 'PR', 'paranaense', 'Pato Branco', 'Os Pioneiros', 1500, 2018, '#0ea5e9', '#0f172a', '#ffffff', 'diamond', 56, 'maringa', '4-2-3-1'),
  makeClub('marcilio_dias', 'CN Marcílio Dias', 'Marcílio Dias', 'MAR', 'serie_d', 'SC', 'catarinense', 'Itajaí', 'Gigantão das Avenidas', 6010, 1919, '#c8102e', '#003399', '#ffffff', 'stripes_v', 57, 'barra_sc', '4-4-2'),
  makeClub('barra_sc', 'Barra FC', 'Barra-SC', 'BRC', 'serie_d', 'SC', 'catarinense', 'Balneário Camboriú', 'Arena Barra', 5500, 2013, '#003399', '#ffffff', '#38bdf8', 'circle_band', 55, 'marcilio_dias', '4-2-3-1'),
  makeClub('brasil_pelotas', 'GE Brasil', 'Brasil de Pelotas', 'GEB', 'serie_d', 'RS', 'gaucho', 'Pelotas', 'Bento Freitas', 18000, 1911, '#c8102e', '#111111', '#ffffff', 'stripes_h', 58, 'pelotas', '4-2-3-1'),
  makeClub('sao_jose_rs', 'EC São José-RS', 'São José-RS', 'SJO', 'serie_d', 'RS', 'gaucho', 'Porto Alegre', 'Passo d\'Areia', 10646, 1913, '#003399', '#ffffff', '#1e40af', 'stripes_v', 57, 'caxias', '4-4-2'),
];

/**
 * Additional real Estadual-only clubs to complete the elite divisions of the
 * Brazilian State Championships (RJ 12, MG 12, RS 12, PR 12, SC 12, PE 10, CE 10,
 * BA 10, GO 8, PA 8, AL 6, RN 6, PB 6, MA 6, SE 6, AM 6, MT 6, DF 6, ES 6, PI 4, MS 4, AC 4).
 */
export const EXTRA_ESTADUAL_CLUBS: ExtraClubSeed[] = [
  // ---- Carioca (completing 12) ----
  makeClub('bangu', 'Bangu AC', 'Bangu', 'BAN', 'estadual', 'RJ', 'carioca', 'Rio de Janeiro', 'Moça Bonita', 9024, 1904, '#c8102e', '#ffffff', '#991b1b', 'stripes_v', 54, 'madureira', '4-4-2'),
  makeClub('madureira', 'Madureira EC', 'Madureira', 'MAD', 'estadual', 'RJ', 'carioca', 'Rio de Janeiro', 'Conselheiro Galvão', 5014, 1914, '#c8102e', '#003399', '#fbbf24', 'stripes_h', 53, 'bangu', '4-2-3-1'),
  makeClub('sampaio_correa_rj', 'Sampaio Corrêa-RJ', 'Sampaio-RJ', 'SRJ', 'estadual', 'RJ', 'carioca', 'Saquarema', 'Lourival Gomes', 4000, 2006, '#003399', '#fbbf24', '#ffffff', 'stripes_v', 52, 'boavista_rj', '4-4-2'),
  makeClub('marica', 'Maricá FC', 'Maricá', 'MRI', 'estadual', 'RJ', 'carioca', 'Maricá', 'João Saldanha', 2500, 2001, '#003399', '#c8102e', '#ffffff', 'quartered', 53, 'sampaio_correa_rj', '4-3-3'),

  // ---- Mineiro (completing 12) ----
  makeClub('ipatinga', 'Ipatinga FC', 'Ipatinga', 'IPA', 'estadual', 'MG', 'mineiro', 'Ipatinga', 'Ipatingão', 22500, 1998, '#003399', '#c8102e', '#ffffff', 'stripes_v', 53, 'democrata_gv', '4-4-2'),
  makeClub('betim', 'Betim Futebol', 'Betim', 'BET', 'estadual', 'MG', 'mineiro', 'Betim', 'Arena Vera Cruz', 3000, 2019, '#003399', '#ffffff', '#0ea5e9', 'diamond', 53, 'itabirito', '4-2-3-1'),
  makeClub('uberlandia', 'Uberlândia EC', 'Uberlândia', 'UBE', 'estadual', 'MG', 'mineiro', 'Uberlândia', 'Parque do Sabiá', 53350, 1922, '#006437', '#ffffff', '#14532d', 'stripes_v', 54, 'pouso_alegre', '4-2-3-1'),

  // ---- Gauchão (completing 12) ----
  makeClub('novo_hamburgo', 'EC Novo Hamburgo', 'Novo Hamburgo', 'ECN', 'estadual', 'RS', 'gaucho', 'Novo Hamburgo', 'Estádio do Vale', 5196, 1911, '#003399', '#ffffff', '#1d4ed8', 'solid_shield', 54, 'sao_jose_rs', '4-4-2'),
  makeClub('avenida_rs', 'EC Avenida', 'Avenida', 'AVE', 'estadual', 'RS', 'gaucho', 'Santa Cruz do Sul', 'Eucaliptos', 3600, 1944, '#006437', '#ffffff', '#15803d', 'stripes_v', 51, 'guarany_bage', '4-4-2'),
  makeClub('guarany_bage', 'Guarany FC', 'Guarany de Bagé', 'GBG', 'estadual', 'RS', 'gaucho', 'Bagé', 'Estrela D\'Alva', 10000, 1907, '#c8102e', '#ffffff', '#991b1b', 'solid_shield', 51, 'brasil_pelotas', '4-2-3-1'),
  makeClub('monsoon', 'Monsoon FC', 'Monsoon', 'MON', 'estadual', 'RS', 'gaucho', 'Porto Alegre', 'Estádio do Vale', 5196, 2021, '#0f172a', '#38bdf8', '#ffffff', 'chevron', 51, 'sao_jose_rs', '4-3-3'),
  makeClub('pelotas', 'EC Pelotas', 'Pelotas', 'PEL', 'estadual', 'RS', 'gaucho', 'Pelotas', 'Boca do Lobo', 23336, 1908, '#eab308', '#003399', '#ffffff', 'stripes_v', 53, 'brasil_pelotas', '4-2-3-1'),

  // ---- Paranaense (completing 12) ----
  makeClub('andraus', 'Andraus Brasil', 'Andraus', 'AND', 'estadual', 'PR', 'paranaense', 'Campo Largo', 'Vila Capanema', 20083, 2003, '#003399', '#eab308', '#ffffff', 'halved', 51, 'sao_joseense', '4-4-2'),
  makeClub('rio_branco_pr', 'Rio Branco SC-PR', 'Rio Branco-PR', 'RBP', 'estadual', 'PR', 'paranaense', 'Paranaguá', 'Estradinha', 4500, 1913, '#c8102e', '#ffffff', '#991b1b', 'stripes_v', 51, 'parana', '4-4-2'),
  makeClub('sao_joseense', 'Independente São Joseense', 'São Joseense', 'ISJ', 'estadual', 'PR', 'paranaense', 'São José dos Pinhais', 'Pinhão', 4047, 2015, '#003399', '#eab308', '#ffffff', 'stripes_h', 52, 'andraus', '4-2-3-1'),

  // ---- Catarinense (completing 12) ----
  makeClub('hercilio_luz', 'Hercílio Luz FC', 'Hercílio Luz', 'HLU', 'estadual', 'SC', 'catarinense', 'Tubarão', 'Aníbal Torres Costa', 3570, 1918, '#c8102e', '#ffffff', '#991b1b', 'solid_shield', 53, 'caravaggio', '4-2-3-1'),
  makeClub('concordia_sc', 'Concórdia AC', 'Concórdia', 'CON', 'estadual', 'SC', 'catarinense', 'Concórdia', 'Domingos Lima', 5000, 2005, '#003399', '#ffffff', '#1e40af', 'stripes_v', 53, 'chapecoense', '4-4-2'),
  makeClub('caravaggio', 'Caravaggio FC', 'Caravaggio', 'CRV', 'estadual', 'SC', 'catarinense', 'Nova Veneza', 'Montanha', 2500, 1970, '#003399', '#ffffff', '#0ea5e9', 'stripes_h', 50, 'hercilio_luz', '4-4-2'),
  makeClub('santa_catarina', 'Santa Catarina Clube', 'Santa Catarina', 'SCC', 'estadual', 'SC', 'catarinense', 'Rio do Sul', 'Alfredo João Krieck', 3500, 1998, '#006437', '#c8102e', '#ffffff', 'halved', 51, 'marcilio_dias', '4-2-3-1'),

  // ---- Pernambucano (completing 10) ----
  makeClub('afogados', 'Afogados da Ingazeira', 'Afogados', 'AFO', 'estadual', 'PE', 'pernambucano', 'Afogados', 'Vianão', 1735, 2013, '#003399', '#c8102e', '#ffffff', 'stripes_h', 50, 'petrolina', '4-4-2'),
  makeClub('decisao_pe', 'Decisão Sertânia', 'Decisão', 'DEC', 'estadual', 'PE', 'pernambucano', 'Sertânia', 'Odilon Ferreira', 5000, 1996, '#006437', '#ffffff', '#eab308', 'stripes_v', 49, 'afogados', '4-4-2'),
  makeClub('jaguar_pe', 'AD Jaguar', 'Jaguar', 'JAG', 'estadual', 'PE', 'pernambucano', 'Jaboatão', 'Arena Pernambuco', 44300, 2012, '#006437', '#111111', '#eab308', 'diamond', 50, 'retro', '4-3-3'),

  // ---- Cearense (completing 10) ----
  makeClub('barbalha', 'Barbalha FC', 'Barbalha', 'BRB', 'estadual', 'CE', 'cearense', 'Barbalha', 'Inaldão', 3000, 2002, '#006437', '#c8102e', '#ffffff', 'stripes_v', 49, 'cariri', '4-4-2'),
  makeClub('cariri', 'Cariri FC', 'Cariri', 'CRR', 'estadual', 'CE', 'cearense', 'Juazeiro do Norte', 'Romeirão', 17230, 2020, '#003399', '#fbbf24', '#ffffff', 'chevron', 49, 'barbalha', '4-2-3-1'),
  makeClub('tirol_ce', 'CEFAT Tirol', 'Tirol', 'TIR', 'estadual', 'CE', 'cearense', 'Fortaleza', 'Presidente Vargas', 20268, 2011, '#0f172a', '#10b981', '#ffffff', 'sash', 50, 'floresta', '4-3-3'),

  // ---- Baiano (completing 10) ----
  makeClub('atletico_alagoinhas', 'Atlético de Alagoinhas', 'Atlético-BA', 'ABA', 'estadual', 'BA', 'baiano', 'Alagoinhas', 'Carneirão', 16000, 1970, '#003399', '#ffffff', '#0ea5e9', 'stripes_v', 53, 'jacuipense', '4-2-3-1'),
  makeClub('porto_ba', 'Porto Sport Club', 'Porto-BA', 'PBA', 'estadual', 'BA', 'baiano', 'Porto Seguro', 'Agnaldo Bento', 4000, 2024, '#003399', '#c8102e', '#ffffff', 'halved', 50, 'barcelona_ilheus', '4-3-3'),
  makeClub('colo_colo_ba', 'Colo-Colo FR', 'Colo-Colo-BA', 'COL', 'estadual', 'BA', 'baiano', 'Ilhéus', 'Mário Pessoa', 7000, 1948, '#eab308', '#003399', '#ffffff', 'stripes_h', 50, 'barcelona_ilheus', '4-4-2'),
  makeClub('jacobina', 'Jacobina EC', 'Jacobina', 'JAC', 'estadual', 'BA', 'baiano', 'Jacobina', 'José Rocha', 5000, 1993, '#c8102e', '#003399', '#ffffff', 'stripes_v', 49, 'juazeirense', '4-4-2'),

  // ---- Goiano (completing 8) ----
  makeClub('crac', 'CRAC', 'CRAC', 'CRC', 'estadual', 'GO', 'goiano', 'Catalão', 'Genervino da Fonseca', 8500, 1931, '#003399', '#ffffff', '#0ea5e9', 'stripes_h', 53, 'goiatuba', '4-4-2'),

  // ---- Paraense (completing 8) ----
  makeClub('castanhal', 'Castanhal EC', 'Castanhal', 'CST', 'estadual', 'PA', 'paraense', 'Castanhal', 'Modelão', 5000, 1924, '#eab308', '#111111', '#ffffff', 'stripes_v', 52, 'bragantino_pa', '4-2-3-1'),
  makeClub('bragantino_pa', 'Bragantino-PA', 'Bragantino-PA', 'BRP', 'estadual', 'PA', 'paraense', 'Bragança', 'Diogão', 5000, 1975, '#003399', '#c8102e', '#ffffff', 'stripes_v', 51, 'castanhal', '4-4-2'),
  makeClub('independente_pa', 'Independente-PA', 'Independente-PA', 'IPA', 'estadual', 'PA', 'paraense', 'Tucuruí', 'Navegantão', 8000, 1972, '#003399', '#ffffff', '#38bdf8', 'circle_band', 51, 'aguia_maraba', '4-4-2'),
  makeClub('cameta', 'Cametá SC', 'Cametá', 'CMT', 'estadual', 'PA', 'paraense', 'Cametá', 'Parque do Bacurau', 8000, 2007, '#003399', '#fbbf24', '#ffffff', 'diamond', 51, 'tuna_luso', '4-3-3'),

  // ---- Alagoano (completing 6) ----
  makeClub('murici', 'Murici FC', 'Murici', 'MUR', 'estadual', 'AL', 'alagoano', 'Murici', 'José Gomes da Costa', 3500, 1974, '#006437', '#ffffff', '#14532d', 'stripes_v', 50, 'coruripe', '4-4-2'),
  makeClub('coruripe', 'AA Coruripe', 'Coruripe', 'COR', 'estadual', 'AL', 'alagoano', 'Coruripe', 'Gerson Amaral', 5000, 2003, '#006437', '#ffffff', '#eab308', 'stripes_h', 50, 'murici', '4-4-2'),

  // ---- Potiguar (completing 6) ----
  makeClub('globo_rn', 'Globo FC', 'Globo-RN', 'GLO', 'estadual', 'RN', 'potiguar', 'Ceará-Mirim', 'Barretão', 10000, 2012, '#003399', '#c8102e', '#ffffff', 'circle_band', 51, 'potiguar_mossoro', '4-4-2'),
  makeClub('potiguar_mossoro', 'ACD Potiguar', 'Potiguar-RN', 'PTG', 'estadual', 'RN', 'potiguar', 'Mossoró', 'Nogueirão', 4000, 1945, '#c8102e', '#111111', '#ffffff', 'stripes_h', 51, 'globo_rn', '4-2-3-1'),
  makeClub('laguna_rn', 'SAF Laguna', 'Laguna', 'LGN', 'estadual', 'RN', 'potiguar', 'Tibau do Sul', 'Frasqueirão', 15082, 2022, '#0ea5e9', '#0f172a', '#ffffff', 'chevron', 49, 'santa_cruz_rn', '4-3-3'),

  // ---- Paraibano (completing 6) ----
  makeClub('campinense', 'Campinense Clube', 'Campinense', 'CMP', 'estadual', 'PB', 'paraibano', 'Campina Grande', 'Amigão', 19000, 1915, '#c8102e', '#111111', '#ffffff', 'stripes_h', 55, 'treze', '4-2-3-1'),
  makeClub('serra_branca', 'Serra Branca EC', 'Serra Branca', 'SBR', 'estadual', 'PB', 'paraibano', 'Campina Grande', 'Amigão', 19000, 2022, '#003399', '#eab308', '#ffffff', 'halved', 51, 'campinense', '4-3-3'),
  makeClub('nacional_patos', 'Nacional de Patos', 'Nacional-PB', 'NPB', 'estadual', 'PB', 'paraibano', 'Patos', 'José Cavalcanti', 5000, 1961, '#006437', '#ffffff', '#14532d', 'stripes_v', 51, 'sousa', '4-4-2'),

  // ---- Maranhense (completing 6) ----
  makeClub('moto_club', 'Moto Club', 'Moto Club', 'MOT', 'estadual', 'MA', 'maranhense', 'São Luís', 'Castelão', 40149, 1937, '#c8102e', '#111111', '#ffffff', 'stripes_h', 54, 'sampaio_correa', '4-2-3-1'),
  makeClub('iape', 'IAPE', 'IAPE', 'IAP', 'estadual', 'MA', 'maranhense', 'São Luís', 'Castelão', 40149, 2008, '#003399', '#ffffff', '#38bdf8', 'stripes_v', 49, 'tuntum', '4-4-2'),
  makeClub('tuntum', 'Tuntum EC', 'Tuntum', 'TNT', 'estadual', 'MA', 'maranhense', 'Tuntum', 'Rafael Seabra', 7000, 2021, '#003399', '#eab308', '#ffffff', 'diamond', 50, 'imperatriz', '4-3-3'),

  // ---- Sergipano (completing 6) ----
  makeClub('itabaiana', 'AO Itabaiana', 'Itabaiana', 'ITB', 'estadual', 'SE', 'sergipano', 'Itabaiana', 'Etelvino Mendonça', 10000, 1938, '#003399', '#c8102e', '#ffffff', 'stripes_h', 55, 'confianca', '4-2-3-1'),
  makeClub('dorense', 'Dorense FC', 'Dorense', 'DOR', 'estadual', 'SE', 'sergipano', 'NS das Dores', 'Ariston Azevedo', 3000, 1948, '#c8102e', '#ffffff', '#111111', 'stripes_v', 49, 'lagarto', '4-4-2'),
  makeClub('falcon_se', 'Falcon FC', 'Falcon', 'FAL', 'estadual', 'SE', 'sergipano', 'Barra dos Coqueiros', 'Batistão', 15575, 2020, '#111111', '#eab308', '#ffffff', 'chevron', 50, 'sergipe', '4-3-3'),

  // ---- Amazonense (completing 6) ----
  makeClub('nacional_am', 'Nacional FC-AM', 'Nacional-AM', 'NAM', 'estadual', 'AM', 'amazonense', 'Manaus', 'Arena da Amazônia', 44000, 1913, '#003399', '#ffffff', '#0ea5e9', 'solid_shield', 54, 'manaus', '4-2-3-1'),
  makeClub('princesa_solimoes', 'Princesa do Solimões', 'Princesa-AM', 'PRI', 'estadual', 'AM', 'amazonense', 'Manacapuru', 'Gilbertão', 8000, 1971, '#c8102e', '#ffffff', '#111111', 'stripes_v', 52, 'nacional_am', '4-4-2'),
  makeClub('parintins', 'Parintins FC', 'Parintins', 'PNT', 'estadual', 'AM', 'amazonense', 'Parintins', 'Chicão', 4000, 2021, '#003399', '#c8102e', '#ffffff', 'halved', 51, 'manauara', '4-3-3'),

  // ---- Mato-Grossense (completing 6) ----
  makeClub('nova_mutum', 'Nova Mutum EC', 'Nova Mutum', 'NMU', 'estadual', 'MT', 'matogrossense', 'Nova Mutum', 'Valdir Doilho Wons', 1200, 1988, '#003399', '#ffffff', '#fbbf24', 'stripes_v', 51, 'luverdense', '4-4-2'),
  makeClub('operario_vg', 'CE Operário-VG', 'Operário-VG', 'OVG', 'estadual', 'MT', 'matogrossense', 'Várzea Grande', 'Dito Souza', 2600, 1949, '#006437', '#c8102e', '#ffffff', 'stripes_h', 52, 'mixto', '4-2-3-1'),

  // ---- Candango / DF (completing 6) ----
  makeClub('gama', 'SE Gama', 'Gama', 'GAM', 'estadual', 'DF', 'candango', 'Gama', 'Bezerrão', 20310, 1975, '#006437', '#ffffff', '#14532d', 'stripes_v', 55, 'brasiliense', '4-2-3-1'),
  makeClub('capital_df', 'Capital CF', 'Capital-DF', 'CAP', 'estadual', 'DF', 'candango', 'Paranoá', 'JK', 6000, 2005, '#003399', '#38bdf8', '#ffffff', 'chevron', 53, 'ceilandia', '4-3-3'),
  makeClub('real_brasilia', 'Real Brasília', 'Real Brasília', 'RBR', 'estadual', 'DF', 'candango', 'Brasília', 'Defelê', 1500, 1996, '#003399', '#eab308', '#ffffff', 'diamond', 51, 'capital_df', '4-4-2'),
  makeClub('samambaia', 'Samambaia FC', 'Samambaia', 'SAM', 'estadual', 'DF', 'candango', 'Samambaia', 'Serejão', 27000, 1993, '#c8102e', '#eab308', '#ffffff', 'stripes_h', 50, 'gama', '4-4-2'),

  // ---- Capixaba / ES (completing 6) ----
  makeClub('desportiva_es', 'Desportiva Ferroviária', 'Desportiva', 'DES', 'estadual', 'ES', 'capixaba', 'Cariacica', 'Engenheiro Araripe', 7700, 1963, '#8a1538', '#ffffff', '#111111', 'solid_shield', 53, 'rio_branco_es', '4-2-3-1'),
  makeClub('vitoria_es', 'Vitória FC-ES', 'Vitória-ES', 'VES', 'estadual', 'ES', 'capixaba', 'Vitória', 'Salvador Costa', 3000, 1912, '#003399', '#ffffff', '#1d4ed8', 'stripes_h', 52, 'rio_branco_es', '4-4-2'),
  makeClub('real_noroeste', 'Real Noroeste', 'Real Noroeste', 'RNO', 'estadual', 'ES', 'capixaba', 'Águia Branca', 'José Olímpio', 5281, 2008, '#c8102e', '#ffffff', '#111111', 'stripes_v', 52, 'porto_vitoria', '4-3-3'),
  makeClub('porto_vitoria', 'Porto Vitória', 'Porto Vitória', 'PVI', 'estadual', 'ES', 'capixaba', 'Vitória', 'Kléber Andrade', 21000, 2014, '#006437', '#fbbf24', '#ffffff', 'halved', 52, 'real_noroeste', '4-2-3-1'),
  makeClub('nova_venecia', 'Nova Venécia FC', 'Nova Venécia', 'NVE', 'estadual', 'ES', 'capixaba', 'Nova Venécia', 'Zenor Pedrosa', 2000, 2021, '#006437', '#eab308', '#111111', 'stripes_v', 51, 'desportiva_es', '4-4-2'),

  // ---- Piauiense / PI (completing 4) ----
  makeClub('river_pi', 'Ríver AC', 'Ríver-PI', 'RIV', 'estadual', 'PI', 'piauiense', 'Teresina', 'Albertão', 52296, 1946, '#c8102e', '#111111', '#ffffff', 'stripes_v', 53, 'altos', '4-2-3-1'),
  makeClub('fluminense_pi', 'Fluminense EC-PI', 'Fluminense-PI', 'FPI', 'estadual', 'PI', 'piauiense', 'Teresina', 'Lindolfo Monteiro', 12760, 1938, '#006341', '#8a1538', '#ffffff', 'stripes_v', 51, 'river_pi', '4-4-2'),

  // ---- Sul-Mato-Grossense / MS (completing 4) ----
  makeClub('dourados_ms', 'Dourados AC', 'Dourados', 'DOU', 'estadual', 'MS', 'sulmatogrossense', 'Dourados', 'Douradão', 30000, 2020, '#003399', '#c8102e', '#ffffff', 'halved', 50, 'operario_ms', '4-4-2'),
  makeClub('costa_rica_ms', 'Costa Rica EC', 'Costa Rica-MS', 'CRI', 'estadual', 'MS', 'sulmatogrossense', 'Costa Rica', 'Laertão', 5000, 2004, '#003399', '#ffffff', '#0ea5e9', 'stripes_v', 51, 'operario_ms', '4-2-3-1'),
  makeClub('ivinhema', 'Ivinhema FC', 'Ivinhema', 'IVI', 'estadual', 'MS', 'sulmatogrossense', 'Ivinhema', 'Saraivão', 6000, 2006, '#003399', '#c8102e', '#ffffff', 'stripes_h', 49, 'dourados_ms', '4-4-2'),

  // ---- Acreano / AC (completing 4) ----
  makeClub('rio_branco_ac', 'Rio Branco FC-AC', 'Rio Branco-AC', 'RBA', 'estadual', 'AC', 'acreano', 'Rio Branco', 'Arena da Floresta', 20000, 1919, '#c8102e', '#ffffff', '#991b1b', 'solid_shield', 52, 'independencia_ac', '4-2-3-1'),
  makeClub('galvez_ac', 'Galvez EC', 'Galvez', 'GAL', 'estadual', 'AC', 'acreano', 'Rio Branco', 'Arena da Floresta', 20000, 2011, '#c8102e', '#111111', '#eab308', 'stripes_v', 50, 'rio_branco_ac', '4-4-2'),
];

export const ALL_EXTRA_D_AND_ESTADUAL: ExtraClubSeed[] = [
  ...EXTRA_SERIE_D_CLUBS,
  ...EXTRA_ESTADUAL_CLUBS,
];
