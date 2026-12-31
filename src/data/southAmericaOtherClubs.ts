import { Club, FormationId, LeagueId, PositionCode } from '../types/fm';
import { clamp, seededRand } from '../engine/attributes';
import { SAPlayerSeed } from './argentinaParaguayClubs';

type ConmebolCountry =
  | 'Bolívia'
  | 'Chile'
  | 'Colômbia'
  | 'Equador'
  | 'Peru'
  | 'Uruguai'
  | 'Venezuela';

function makeConmebolClub(
  id: string,
  name: string,
  shortName: string,
  abbr: string,
  leagueId: LeagueId,
  country: ConmebolCountry,
  city: string,
  stadium: string,
  stadiumCapacity: number,
  founded: number,
  primaryColor: string,
  secondaryColor: string,
  accentColor: string,
  reputation: number,
  rivalId: string,
  defaultFormation: FormationId,
  objective?: string
): Club {
  const isSecond = leagueId === 'uruguay_segunda';
  let transferBudget: number;
  let wageBudget: number;
  let balance: number;

  if (isSecond) {
    transferBudget = Math.round(((reputation - 48) * 55_000 + 200_000) / 20_000) * 20_000;
    wageBudget = Math.round(((reputation - 48) * 4_500 + 28_000) / 2_000) * 2_000;
    balance = Math.round(transferBudget * 2.8);
  } else {
    transferBudget = Math.round(((reputation - 56) * 320_000 + 950_000) / 50_000) * 50_000;
    wageBudget = Math.round(((reputation - 56) * 16_000 + 90_000) / 5_000) * 5_000;
    balance = Math.round(transferBudget * 2.9);
  }

  const defaultObj = isSecond
    ? reputation >= 60
      ? 'Brigar pelo acesso imediato à primeira divisão'
      : 'Consolidar a equipe e buscar o acesso'
    : reputation >= 73
    ? 'Conquistar o título nacional e avançar na Libertadores'
    : reputation >= 67
    ? 'Classificar-se às competições continentais'
    : 'Garantir permanência e brigar na metade superior';

  return {
    id,
    name,
    shortName,
    abbr,
    leagueId,
    country,
    city,
    stadium,
    stadiumCapacity,
    founded,
    primaryColor,
    secondaryColor,
    accentColor,
    reputation,
    transferBudget: Math.max(150_000, transferBudget),
    wageBudget: Math.max(24_000, wageBudget),
    balance: Math.max(450_000, balance),
    objective: objective || defaultObj,
    rivalId,
    defaultFormation,
    boardConfidence: 74,
    fanConfidence: 76,
  };
}

/** Bolívia — División Profesional 2027 (16 clubes) */
export const BOLIVIA_CLUBS: Club[] = [
  makeConmebolClub('bolivar', 'Club Bolívar', 'Bolívar', 'BOL', 'bolivia_profesional', 'Bolívia', 'La Paz', 'Hernando Siles', 41143, 1925, '#00a3e0', '#ffffff', '#005a87', 73, 'the_strongest', '4-3-3'),
  makeConmebolClub('the_strongest', 'Club The Strongest', 'The Strongest', 'STR', 'bolivia_profesional', 'Bolívia', 'La Paz', 'Hernando Siles', 41143, 1908, '#facc15', '#111111', '#ca8a04', 72, 'bolivar', '4-2-3-1'),
  makeConmebolClub('always_ready', 'Club Always Ready', 'Always Ready', 'CAR', 'bolivia_profesional', 'Bolívia', 'El Alto', 'Municipal de El Alto', 25000, 1933, '#d91023', '#ffffff', '#991b1b', 70, 'bolivar', '4-3-3'),
  makeConmebolClub('blooming', 'Club Blooming', 'Blooming', 'BLO', 'bolivia_profesional', 'Bolívia', 'Santa Cruz de la Sierra', 'Ramón Tahuichi Aguilera', 38000, 1946, '#0ea5e9', '#ffffff', '#003882', 68, 'oriente_petrolero', '4-2-3-1'),
  makeConmebolClub('oriente_petrolero', 'Club Deportivo Oriente Petrolero', 'Oriente Petrolero', 'ORI', 'bolivia_profesional', 'Bolívia', 'Santa Cruz de la Sierra', 'Ramón Tahuichi Aguilera', 38000, 1955, '#15803d', '#ffffff', '#166534', 67, 'blooming', '4-4-2'),
  makeConmebolClub('nacional_potosi', 'Club Atlético Nacional Potosí', 'Nacional Potosí', 'NPO', 'bolivia_profesional', 'Bolívia', 'Potosí', 'Víctor Agustín Ugarte', 32105, 1942, '#d91023', '#ffffff', '#991b1b', 67, 'real_potosi', '4-4-2'),
  makeConmebolClub('real_potosi', 'Club Real Potosí', 'Real Potosí', 'RPO', 'bolivia_profesional', 'Bolívia', 'Potosí', 'Víctor Agustín Ugarte', 32105, 1988, '#6b21a8', '#ffffff', '#581c87', 64, 'nacional_potosi', '4-4-2'),
  makeConmebolClub('aurora', 'Club Aurora', 'Aurora', 'AUR', 'bolivia_profesional', 'Bolívia', 'Cochabamba', 'Félix Capriles', 32000, 1935, '#0ea5e9', '#ffffff', '#0284c7', 66, 'fc_universitario', '4-2-3-1'),
  makeConmebolClub('guabira', 'Club Deportivo Guabirá', 'Guabirá', 'GUA', 'bolivia_profesional', 'Bolívia', 'Montero', 'Gilberto Parada', 13000, 1962, '#d91023', '#ffffff', '#991b1b', 64, 'blooming', '4-4-2'),
  makeConmebolClub('independiente_petro', 'Club Independiente Petrolero', 'Ind. Petrolero', 'CIP', 'bolivia_profesional', 'Bolívia', 'Sucre', 'Olímpico Patria', 30700, 1932, '#d91023', '#ffffff', '#111111', 64, 'aurora', '4-4-2'),
  makeConmebolClub('real_tomayapo', 'CD Real Tomayapo', 'Real Tomayapo', 'TOM', 'bolivia_profesional', 'Bolívia', 'Tarija', 'IV Centenario', 15000, 1999, '#15803d', '#ffffff', '#166534', 63, 'real_potosi', '4-4-2'),
  makeConmebolClub('san_antonio_bulo_bulo', 'CD San Antonio Bulo Bulo', 'San Antonio BB', 'SAB', 'bolivia_profesional', 'Bolívia', 'Entre Ríos', 'Dr. Carlos Villegas', 17000, 1962, '#0ea5e9', '#ffffff', '#16a34a', 64, 'aurora', '4-2-3-1'),
  makeConmebolClub('fc_universitario', 'FC Universitario de Vinto', 'Univ. de Vinto', 'UDV', 'bolivia_profesional', 'Bolívia', 'Vinto', 'Félix Capriles', 32000, 2005, '#15803d', '#ffffff', '#166534', 65, 'aurora', '4-4-2'),
  makeConmebolClub('real_oruro', 'CDT Real Oruro', 'Real Oruro', 'ORU', 'bolivia_profesional', 'Bolívia', 'Oruro', 'Jesús Bermúdez', 33000, 1962, '#d91023', '#003882', '#ffffff', 62, 'abb', '4-4-2'),
  makeConmebolClub('abb', 'Academia del Balompié Boliviano', 'ABB', 'ABB', 'bolivia_profesional', 'Bolívia', 'El Alto', 'Municipal de El Alto', 25000, 1985, '#facc15', '#111111', '#ca8a04', 61, 'always_ready', '4-4-2'),
  makeConmebolClub('san_juan_bolivia', 'Integración del Norte San Juan FC', 'IN San Juan', 'SJU', 'bolivia_profesional', 'Bolívia', 'Warnes', 'Samuel Vaca Jiménez', 9000, 2019, '#003882', '#ffffff', '#1d4ed8', 59, 'guabira', '4-4-2'),
];

/** Chile — Liga de Primera 2027 (15 restantes + colo_colo = 16 clubes) */
export const CHILE_REMAINING_CLUBS: Club[] = [
  makeConmebolClub('universidad_de_chile', 'Club Universidad de Chile', 'U. de Chile', 'UCH', 'chile_primera', 'Chile', 'Santiago', 'Nacional Julio Martínez Prádanos', 48665, 1927, '#003882', '#d91023', '#ffffff', 74, 'colo_colo', '4-2-3-1'),
  makeConmebolClub('universidad_catolica_chile', 'CD Universidad Católica', 'U. Católica', 'UCA', 'chile_primera', 'Chile', 'Santiago', 'Claro Arena', 20000, 1937, '#003882', '#ffffff', '#d91023', 73, 'universidad_de_chile', '4-3-3'),
  makeConmebolClub('coquimbo_unido', 'Coquimbo Unido', 'Coquimbo Unido', 'COQ', 'chile_primera', 'Chile', 'Coquimbo', 'Francisco Sánchez Rumoroso', 18750, 1958, '#facc15', '#111111', '#ca8a04', 69, 'deportes_la_serena', '4-2-3-1'),
  makeConmebolClub('palestino', 'CD Palestino', 'Palestino', 'PAL', 'chile_primera', 'Chile', 'Santiago', 'Municipal de La Cisterna', 8000, 1920, '#15803d', '#d91023', '#111111', 70, 'audax_italiano', '4-3-3'),
  makeConmebolClub('huachipato', 'CD Huachipato', 'Huachipato', 'HUA', 'chile_primera', 'Chile', 'Talcahuano', 'Huachipato-CAP Acero', 10500, 1947, '#002b5c', '#111111', '#38bdf8', 69, 'deportes_concepcion', '4-2-3-1'),
  makeConmebolClub('everton_chile', 'Everton de Viña del Mar', 'Everton CHI', 'EVE', 'chile_primera', 'Chile', 'Viña del Mar', 'Sausalito', 23423, 1909, '#003882', '#facc15', '#ffffff', 69, 'san_luis_quillota', '4-4-2'),
  makeConmebolClub('audax_italiano', 'Audax Italiano', 'Audax Italiano', 'AUD', 'chile_primera', 'Chile', 'Santiago', 'Bicentenario de La Florida', 12000, 1910, '#15803d', '#ffffff', '#d91023', 67, 'palestino', '4-2-3-1'),
  makeConmebolClub('cobresal', 'CD Cobresal', 'Cobresal', 'COB', 'chile_primera', 'Chile', 'El Salvador', 'El Cobre', 12000, 1979, '#f97316', '#15803d', '#ffffff', 67, 'coquimbo_unido', '4-4-2'),
  makeConmebolClub('nublense', 'CD Ñublense', 'Ñublense', 'NUB', 'chile_primera', 'Chile', 'Chillán', 'Nelson Oyarzún Arenas', 12000, 1916, '#d91023', '#111111', '#ffffff', 68, 'huachipato', '4-3-3'),
  makeConmebolClub('ohiggins', "O'Higgins FC", "O'Higgins", 'OHI', 'chile_primera', 'Chile', 'Rancagua', 'El Teniente', 13849, 1955, '#0ea5e9', '#111111', '#ffffff', 67, 'audax_italiano', '4-4-2'),
  makeConmebolClub('deportes_la_serena', 'CD La Serena', 'La Serena', 'LSE', 'chile_primera', 'Chile', 'La Serena', 'La Portada', 18500, 1955, '#7c1c2c', '#ffffff', '#4c111b', 65, 'coquimbo_unido', '4-4-2'),
  makeConmebolClub('deportes_limache', 'CD Limache', 'Dep. Limache', 'LIM', 'chile_primera', 'Chile', 'Limache', 'Nicolás Chahuán', 9200, 2012, '#d91023', '#111111', '#ffffff', 64, 'everton_chile', '4-4-2'),
  makeConmebolClub('deportes_concepcion', 'Deportes Concepción', 'Dep. Concepción', 'CON', 'chile_primera', 'Chile', 'Concepción', 'Ester Roa Rebolledo', 30448, 1966, '#6b21a8', '#ffffff', '#581c87', 65, 'huachipato', '4-4-2'),
  makeConmebolClub('cobreloa', 'CD Cobreloa', 'Cobreloa', 'CLB', 'chile_primera', 'Chile', 'Calama', 'Zorros del Desierto', 12102, 1977, '#f97316', '#ffffff', '#ea580c', 67, 'colo_colo', '4-4-2'),
  makeConmebolClub('san_luis_quillota', 'San Luis de Quillota', 'San Luis', 'SLQ', 'chile_primera', 'Chile', 'Quillota', 'Lucio Fariña Fernández', 7700, 1919, '#facc15', '#111111', '#ca8a04', 63, 'everton_chile', '4-4-2'),
];

/** Colômbia — Primera A 2027 (20 clubes) */
export const COLOMBIA_CLUBS: Club[] = [
  makeConmebolClub('atletico_nacional', 'Atlético Nacional', 'Atl. Nacional', 'NAL', 'colombia_primera_a', 'Colômbia', 'Medellín', 'Atanasio Girardot', 44826, 1947, '#15803d', '#ffffff', '#166534', 76, 'independiente_medellin', '4-2-3-1'),
  makeConmebolClub('millonarios', 'Millonarios FC', 'Millonarios', 'MIL', 'colombia_primera_a', 'Colômbia', 'Bogotá', 'Nemesio Camacho El Campín', 39512, 1946, '#003882', '#ffffff', '#1d4ed8', 75, 'independiente_santa_fe', '4-2-3-1'),
  makeConmebolClub('america_cali', 'América de Cali', 'América de Cali', 'AME', 'colombia_primera_a', 'Colômbia', 'Cali', 'Pascual Guerrero', 37899, 1927, '#d91023', '#ffffff', '#991b1b', 74, 'deportivo_cali', '4-3-3'),
  makeConmebolClub('junior_barranquilla', 'Junior FC', 'Junior', 'JUN', 'colombia_primera_a', 'Colômbia', 'Barranquilla', 'Metropolitano Roberto Meléndez', 46692, 1924, '#d91023', '#ffffff', '#003882', 74, 'atletico_nacional', '4-2-3-1'),
  makeConmebolClub('independiente_medellin', 'Independiente Medellín', 'Ind. Medellín', 'DIM', 'colombia_primera_a', 'Colômbia', 'Medellín', 'Atanasio Girardot', 44826, 1913, '#d91023', '#002b5c', '#ffffff', 73, 'atletico_nacional', '4-2-3-1'),
  makeConmebolClub('independiente_santa_fe', 'Independiente Santa Fe', 'Santa Fe', 'SFE', 'colombia_primera_a', 'Colômbia', 'Bogotá', 'Nemesio Camacho El Campín', 39512, 1941, '#d91023', '#ffffff', '#991b1b', 73, 'millonarios', '4-4-2'),
  makeConmebolClub('deportes_tolima', 'Club Deportes Tolima', 'Dep. Tolima', 'TOL', 'colombia_primera_a', 'Colômbia', 'Ibagué', 'Manuel Murillo Toro', 28100, 1954, '#7c1c2c', '#d4af37', '#4c111b', 72, 'once_caldas', '4-2-3-1'),
  makeConmebolClub('atletico_bucaramanga', 'Club Atlético Bucaramanga', 'Bucaramanga', 'BUC', 'colombia_primera_a', 'Colômbia', 'Bucaramanga', 'Américo Montanini', 25000, 1949, '#facc15', '#15803d', '#111111', 70, 'cucuta_deportivo', '4-2-3-1'),
  makeConmebolClub('deportivo_cali', 'Asociación Deportivo Cali', 'Dep. Cali', 'CAL', 'colombia_primera_a', 'Colômbia', 'Cali', 'Deportivo Cali', 44000, 1912, '#15803d', '#ffffff', '#166534', 71, 'america_cali', '4-2-3-1'),
  makeConmebolClub('once_caldas', 'Once Caldas DAF', 'Once Caldas', 'ONC', 'colombia_primera_a', 'Colômbia', 'Manizales', 'Palogrande', 28678, 1961, '#ffffff', '#111111', '#15803d', 70, 'deportivo_pereira', '4-2-3-1'),
  makeConmebolClub('deportivo_pereira', 'Deportivo Pereira FC', 'Dep. Pereira', 'PER', 'colombia_primera_a', 'Colômbia', 'Pereira', 'Hernán Ramírez Villegas', 30297, 1944, '#facc15', '#d91023', '#ca8a04', 69, 'once_caldas', '4-3-3'),
  makeConmebolClub('deportivo_pasto', 'Asociación Deportivo Pasto', 'Dep. Pasto', 'PAS', 'colombia_primera_a', 'Colômbia', 'Pasto', 'Departamental Libertad', 18000, 1949, '#d91023', '#003882', '#ffffff', 67, 'america_cali', '4-4-2'),
  makeConmebolClub('aguilas_doradas', 'Águilas Doradas', 'Águilas Doradas', 'AGD', 'colombia_primera_a', 'Colômbia', 'Rionegro', 'Alberto Grisales', 14000, 2008, '#d4af37', '#111111', '#b45309', 68, 'independiente_medellin', '4-2-3-1'),
  makeConmebolClub('fortaleza_ceif', 'Fortaleza CEIF', 'Fortaleza CEIF', 'FOR', 'colombia_primera_a', 'Colômbia', 'Bogotá', 'Metropolitano de Techo', 10000, 2010, '#003882', '#d91023', '#ffffff', 66, 'internacional_bogota', '4-4-2'),
  makeConmebolClub('alianza_fc_col', 'Alianza FC', 'Alianza FC', 'ALI', 'colombia_primera_a', 'Colômbia', 'Valledupar', 'Armando Maestre Pavajeau', 11000, 2024, '#002b5c', '#ffffff', '#0ea5e9', 65, 'junior_barranquilla', '4-4-2'),
  makeConmebolClub('llaneros_fc', 'Llaneros FC', 'Llaneros FC', 'LLA', 'colombia_primera_a', 'Colômbia', 'Villavicencio', 'Bello Horizonte', 15000, 2012, '#111111', '#facc15', '#334155', 65, 'fortaleza_ceif', '4-4-2'),
  makeConmebolClub('internacional_bogota', 'Internacional de Bogotá', 'Inter Bogotá', 'IBG', 'colombia_primera_a', 'Colômbia', 'Bogotá', 'Metropolitano de Techo', 10000, 2024, '#002b5c', '#facc15', '#1d4ed8', 65, 'fortaleza_ceif', '4-4-2'),
  makeConmebolClub('cucuta_deportivo', 'Cúcuta Deportivo FC', 'Cúcuta Dep.', 'CUC', 'colombia_primera_a', 'Colômbia', 'Cúcuta', 'General Santander', 42901, 1924, '#d91023', '#111111', '#991b1b', 67, 'atletico_bucaramanga', '4-4-2'),
  makeConmebolClub('deportes_quindio', 'Deportes Quindío', 'Dep. Quindío', 'QUI', 'colombia_primera_a', 'Colômbia', 'Armenia', 'Centenario de Armenia', 20716, 1951, '#15803d', '#facc15', '#166534', 65, 'deportivo_pereira', '4-4-2'),
  makeConmebolClub('real_cartagena', 'Real Cartagena FC', 'Real Cartagena', 'RCA', 'colombia_primera_a', 'Colômbia', 'Cartagena', 'Jaime Morón León', 16068, 1971, '#facc15', '#15803d', '#ca8a04', 65, 'junior_barranquilla', '4-4-2'),
];

/** Equador — LigaPro Serie A 2027 (15 restantes + ind_del_valle = 16 clubes) */
export const ECUADOR_REMAINING_CLUBS: Club[] = [
  makeConmebolClub('ldu_quito', 'LDU Quito', 'LDU Quito', 'LDU', 'ecuador_serie_a', 'Equador', 'Quito', 'Rodrigo Paz Delgado', 41575, 1918, '#ffffff', '#002b5c', '#d91023', 75, 'barcelona_sc', '4-2-3-1'),
  makeConmebolClub('barcelona_sc', 'Barcelona SC', 'Barcelona SC', 'BSC', 'ecuador_serie_a', 'Equador', 'Guayaquil', 'Monumental Banco Pichincha', 57267, 1925, '#facc15', '#111111', '#d91023', 75, 'emelec', '4-2-3-1'),
  makeConmebolClub('emelec', 'CS Emelec', 'Emelec', 'EME', 'ecuador_serie_a', 'Equador', 'Guayaquil', 'George Capwell', 40000, 1929, '#003882', '#64748b', '#0ea5e9', 72, 'barcelona_sc', '4-4-2'),
  makeConmebolClub('u_catolica_ecu', 'CD Universidad Católica (Quito)', 'U. Católica ECU', 'UCE', 'ecuador_serie_a', 'Equador', 'Quito', 'Olímpico Atahualpa', 35258, 1963, '#0ea5e9', '#ffffff', '#003882', 70, 'ldu_quito', '4-3-3'),
  makeConmebolClub('aucas', 'SD Aucas', 'Aucas', 'AUC', 'ecuador_serie_a', 'Equador', 'Quito', 'Gonzalo Pozo Ripalda', 18799, 1945, '#facc15', '#d91023', '#ca8a04', 70, 'ldu_quito', '4-2-3-1'),
  makeConmebolClub('deportivo_cuenca', 'CD Cuenca', 'Dep. Cuenca', 'CUE', 'ecuador_serie_a', 'Equador', 'Cuenca', 'Alejandro Serrano Aguilar', 18549, 1971, '#d91023', '#111111', '#991b1b', 67, 'orense', '4-4-2'),
  makeConmebolClub('macara', 'CSD Macará', 'Macará', 'MAC', 'ecuador_serie_a', 'Equador', 'Ambato', 'Bellavista', 16467, 1939, '#0ea5e9', '#ffffff', '#003882', 66, 'tecnico_universitario', '4-4-2'),
  makeConmebolClub('tecnico_universitario', 'CD Técnico Universitario', 'Téc. Univ.', 'TEC', 'ecuador_serie_a', 'Equador', 'Ambato', 'Bellavista', 16467, 1971, '#d91023', '#ffffff', '#991b1b', 65, 'macara', '4-4-2'),
  makeConmebolClub('mushuc_runa', 'Mushuc Runa SC', 'Mushuc Runa', 'MUS', 'ecuador_serie_a', 'Equador', 'Ambato', 'Echaleche', 8200, 2003, '#15803d', '#d91023', '#ffffff', 66, 'macara', '4-4-2'),
  makeConmebolClub('orense', 'Orense SC', 'Orense', 'ORE', 'ecuador_serie_a', 'Equador', 'Machala', '9 de Mayo', 16500, 2009, '#15803d', '#ffffff', '#166534', 66, 'deportivo_cuenca', '4-4-2'),
  makeConmebolClub('libertad_ecu', 'Libertad FC', 'Libertad ECU', 'LIB', 'ecuador_serie_a', 'Equador', 'Loja', 'Reina del Cisne', 14935, 2017, '#f97316', '#111111', '#ea580c', 64, 'deportivo_cuenca', '4-4-2'),
  makeConmebolClub('guayaquil_city', 'Guayaquil City FC', 'Guayaquil City', 'GCY', 'ecuador_serie_a', 'Equador', 'Guayaquil', 'Christian Benítez Betancourt', 10152, 2007, '#0ea5e9', '#ffffff', '#003882', 64, 'barcelona_sc', '4-4-2'),
  makeConmebolClub('leones_ecu', 'Leones FC', 'Leones FC', 'LEO', 'ecuador_serie_a', 'Equador', 'Atuntaqui', 'Olímpico de Ibarra', 17300, 2017, '#111111', '#facc15', '#334155', 62, 'u_catolica_ecu', '4-4-2'),
  makeConmebolClub('atletico_fc_ecu', 'Atlético FC', 'Atlético FC', 'AFC', 'ecuador_serie_a', 'Equador', 'Guayaquil', 'Modelo Alberto Spencer', 42000, 2020, '#d91023', '#002b5c', '#ffffff', 61, '9_de_octubre', '4-4-2'),
  makeConmebolClub('9_de_octubre', '9 de Octubre FC', '9 de Octubre', '9OC', 'ecuador_serie_a', 'Equador', 'Guayaquil', 'Los Chirijos', 15000, 1926, '#0ea5e9', '#ffffff', '#003882', 63, 'guayaquil_city', '4-4-2'),
];

/** Peru — Liga 1 2027 (18 clubes) */
export const PERU_CLUBS: Club[] = [
  makeConmebolClub('universitario_peru', 'Club Universitario de Deportes', 'Universitario', 'UNI', 'peru_liga1', 'Peru', 'Lima', 'Monumental U Marathon', 80093, 1924, '#fef3c7', '#7c1c2c', '#991b1b', 74, 'alianza_lima', '3-5-2'),
  makeConmebolClub('alianza_lima', 'Club Alianza Lima', 'Alianza Lima', 'ALI', 'peru_liga1', 'Peru', 'Lima', 'Alejandro Villanueva', 33938, 1901, '#002b5c', '#ffffff', '#1e40af', 74, 'universitario_peru', '4-2-3-1'),
  makeConmebolClub('sporting_cristal', 'Club Sporting Cristal', 'Sporting Cristal', 'CRI', 'peru_liga1', 'Peru', 'Lima', 'Alberto Gallardo', 11600, 1955, '#0ea5e9', '#ffffff', '#0284c7', 73, 'universitario_peru', '4-3-3'),
  makeConmebolClub('melgar', 'FBC Melgar', 'Melgar', 'MEL', 'peru_liga1', 'Peru', 'Arequipa', 'Monumental de la UNSA', 40370, 1915, '#d91023', '#111111', '#991b1b', 71, 'cienciano', '4-2-3-1'),
  makeConmebolClub('cienciano', 'Club Cienciano', 'Cienciano', 'CIE', 'peru_liga1', 'Peru', 'Cusco', 'Inca Garcilaso de la Vega', 42056, 1901, '#d91023', '#ffffff', '#991b1b', 69, 'cusco_fc', '4-2-3-1'),
  makeConmebolClub('cusco_fc', 'Cusco FC', 'Cusco FC', 'CUS', 'peru_liga1', 'Peru', 'Cusco', 'Inca Garcilaso de la Vega', 42056, 2009, '#d4af37', '#111111', '#b45309', 68, 'cienciano', '4-2-3-1'),
  makeConmebolClub('sport_huancayo', 'Club Sport Huancayo', 'Sport Huancayo', 'SHU', 'peru_liga1', 'Peru', 'Huancayo', 'IPD Huancayo', 20000, 2007, '#d91023', '#15803d', '#ffffff', 67, 'adt', '4-4-2'),
  makeConmebolClub('adt', 'Asociación Deportiva Tarma', 'ADT', 'ADT', 'peru_liga1', 'Peru', 'Tarma', 'Unión Tarma', 9100, 1929, '#0ea5e9', '#ffffff', '#003882', 66, 'sport_huancayo', '4-4-2'),
  makeConmebolClub('deportivo_garcilaso', 'CD Garcilaso', 'Dep. Garcilaso', 'GAR', 'peru_liga1', 'Peru', 'Cusco', 'Inca Garcilaso de la Vega', 42056, 1957, '#0ea5e9', '#ffffff', '#003882', 66, 'cienciano', '4-4-2'),
  makeConmebolClub('alianza_atletico', 'Club Alianza Atlético de Sullana', 'Alianza Atl.', 'AAS', 'peru_liga1', 'Peru', 'Sullana', 'Campeones del 36', 12000, 1920, '#0ea5e9', '#ffffff', '#003882', 65, 'atletico_grau', '4-4-2'),
  makeConmebolClub('atletico_grau', 'Club Atlético Grau', 'Atl. Grau', 'AGR', 'peru_liga1', 'Peru', 'Piura', 'Campeones del 36', 12000, 1919, '#facc15', '#d91023', '#ca8a04', 65, 'alianza_atletico', '4-4-2'),
  makeConmebolClub('sport_boys', 'Sport Boys Association', 'Sport Boys', 'SBA', 'peru_liga1', 'Peru', 'Callao', 'Miguel Grau', 17000, 1927, '#ec4899', '#111111', '#db2777', 66, 'universitario_peru', '4-4-2'),
  makeConmebolClub('comerciantes_unidos', 'Comerciantes Unidos', 'Com. Unidos', 'COM', 'peru_liga1', 'Peru', 'Cutervo', 'Juan Maldonado Gamarra', 8000, 2002, '#6b21a8', '#ffffff', '#581c87', 63, 'carlos_a_mannucci', '4-4-2'),
  makeConmebolClub('los_chankas', 'CD Los Chankas CYC', 'Los Chankas', 'CHA', 'peru_liga1', 'Peru', 'Andahuaylas', 'Los Chankas', 10000, 1989, '#7c1c2c', '#facc15', '#4c111b', 64, 'cienciano', '4-4-2'),
  makeConmebolClub('juan_pablo_ii', 'AD Juan Pablo II College', 'Juan Pablo II', 'JP2', 'peru_liga1', 'Peru', 'Chongoyape', 'Municipal de la Juventud', 8000, 2015, '#facc15', '#ffffff', '#003882', 62, 'carlos_a_mannucci', '4-4-2'),
  makeConmebolClub('deportivo_moquegua', 'CD Moquegua', 'Dep. Moquegua', 'MOQ', 'peru_liga1', 'Peru', 'Moquegua', '25 de Noviembre', 21000, 2021, '#0ea5e9', '#111111', '#0284c7', 61, 'melgar', '4-4-2'),
  makeConmebolClub('universidad_san_martin', 'CD Universidad de San Martín', 'U. San Martín', 'USM', 'peru_liga1', 'Peru', 'Lima', 'Alberto Gallardo', 11600, 2004, '#ffffff', '#003882', '#1d4ed8', 63, 'sporting_cristal', '4-4-2'),
  makeConmebolClub('carlos_a_mannucci', 'Club Carlos A. Mannucci', 'C.A. Mannucci', 'CAM', 'peru_liga1', 'Peru', 'Trujillo', 'Mansiche', 25036, 1959, '#002b5c', '#d91023', '#ffffff', 64, 'alianza_atletico', '4-4-2'),
];

/** Uruguai — Primera División 2027 (15 restantes + penarol = 16 clubes) */
export const URUGUAY_PRIMERA_REMAINING_CLUBS: Club[] = [
  makeConmebolClub('nacional_uruguay', 'Club Nacional de Football', 'Nacional UY', 'NAC', 'uruguay_primera', 'Uruguai', 'Montevidéu', 'Gran Parque Central', 34000, 1899, '#003882', '#d91023', '#ffffff', 76, 'penarol', '4-2-3-1'),
  makeConmebolClub('liverpool_uruguay', 'Liverpool Fútbol Club', 'Liverpool UY', 'LIV', 'uruguay_primera', 'Uruguai', 'Montevidéu', 'Belvedere', 8384, 1915, '#111111', '#003882', '#334155', 70, 'wanderers_uruguay', '4-3-3'),
  makeConmebolClub('defensor_sporting', 'Defensor Sporting Club', 'Defensor', 'DEF', 'uruguay_primera', 'Uruguai', 'Montevidéu', 'Luis Franzini', 18000, 1913, '#6b21a8', '#ffffff', '#581c87', 69, 'danubio', '4-2-3-1'),
  makeConmebolClub('boston_river', 'CA Boston River', 'Boston River', 'BOR', 'uruguay_primera', 'Uruguai', 'Montevidéu', 'Campeones Olímpicos', 7000, 1939, '#d91023', '#15803d', '#ffffff', 67, 'racing_uruguay', '4-2-3-1'),
  makeConmebolClub('montevideo_city_torque', 'Montevideo City Torque', 'MC Torque', 'MCT', 'uruguay_primera', 'Uruguai', 'Montevidéu', 'Centenario', 60235, 2007, '#38bdf8', '#002b5c', '#ffffff', 67, 'liverpool_uruguay', '4-3-3'),
  makeConmebolClub('racing_uruguay', 'Racing Club de Montevideo', 'Racing UY', 'RAC', 'uruguay_primera', 'Uruguai', 'Montevidéu', 'Parque Osvaldo Roberto', 5400, 1919, '#15803d', '#ffffff', '#166534', 66, 'boston_river', '4-4-2'),
  makeConmebolClub('wanderers_uruguay', 'Montevideo Wanderers FC', 'Wanderers', 'WAN', 'uruguay_primera', 'Uruguai', 'Montevidéu', 'Parque Alfredo Víctor Viera', 11000, 1902, '#111111', '#ffffff', '#475569', 67, 'river_plate_uruguay', '4-4-2'),
  makeConmebolClub('deportivo_maldonado', 'Club Deportivo Maldonado', 'Dep. Maldonado', 'MAL', 'uruguay_primera', 'Uruguai', 'Maldonado', 'Domingo Burgueño Miguel', 25000, 1928, '#d91023', '#15803d', '#ffffff', 65, 'atenas_san_carlos', '4-4-2'),
  makeConmebolClub('cerro_uruguay', 'CA Cerro', 'Cerro UY', 'CER', 'uruguay_primera', 'Uruguai', 'Montevidéu', 'Luis Tróccoli', 25000, 1922, '#0ea5e9', '#ffffff', '#003882', 64, 'defensor_sporting', '4-4-2'),
  makeConmebolClub('juventud_uruguay', 'CA Juventud de Las Piedras', 'Juventud', 'JUV', 'uruguay_primera', 'Uruguai', 'Las Piedras', 'Parque Artigas', 6148, 1935, '#003882', '#ffffff', '#1d4ed8', 63, 'progreso_uruguay', '4-4-2'),
  makeConmebolClub('plaza_colonia', 'Club Plaza Colonia', 'Plaza Colonia', 'PLA', 'uruguay_primera', 'Uruguai', 'Colonia del Sacramento', 'Parque Juan Prandi', 4500, 1917, '#15803d', '#ffffff', '#166534', 64, 'deportivo_maldonado', '4-4-2'),
  makeConmebolClub('albion', 'Albion FC', 'Albion', 'ALB', 'uruguay_primera', 'Uruguai', 'Montevidéu', 'Parque Saroldi', 5165, 1891, '#d91023', '#002b5c', '#ffffff', 62, 'central_espanol', '4-4-2'),
  makeConmebolClub('central_espanol', 'Central Español FC', 'Central Español', 'CES', 'uruguay_primera', 'Uruguai', 'Montevidéu', 'Parque Palermo', 6500, 1905, '#d91023', '#003882', '#ffffff', 62, 'albion', '4-4-2'),
  makeConmebolClub('rentistas', 'CA Rentistas', 'Rentistas', 'REN', 'uruguay_primera', 'Uruguai', 'Montevidéu', 'Complejo Rentistas', 8200, 1933, '#d91023', '#ffffff', '#991b1b', 62, 'cerro_uruguay', '4-4-2'),
  makeConmebolClub('colon_uruguay', 'Colón FC', 'Colón UY', 'CLU', 'uruguay_primera', 'Uruguai', 'Montevidéu', 'Parque Palermo', 6500, 1907, '#15803d', '#ffffff', '#166534', 60, 'fenix_uruguay', '4-4-2'),
];

/** Uruguai — Segunda División 2027 (14 clubes) */
export const URUGUAY_SEGUNDA_CLUBS: Club[] = [
  makeConmebolClub('danubio', 'Danubio FC', 'Danubio', 'DAN', 'uruguay_segunda', 'Uruguai', 'Montevidéu', 'Jardines del Hipódromo', 18000, 1932, '#111111', '#ffffff', '#334155', 66, 'defensor_sporting', '4-2-3-1'),
  makeConmebolClub('cerro_largo', 'Cerro Largo FC', 'Cerro Largo', 'CLA', 'uruguay_segunda', 'Uruguai', 'Melo', 'Antonio Ubilla', 9000, 2002, '#003882', '#ffffff', '#1d4ed8', 63, 'tacuarembo', '4-4-2'),
  makeConmebolClub('river_plate_uruguay', 'CA River Plate (Uruguay)', 'River Plate UY', 'RPU', 'uruguay_segunda', 'Uruguai', 'Montevidéu', 'Parque Federico Saroldi', 5165, 1932, '#d91023', '#ffffff', '#991b1b', 63, 'wanderers_uruguay', '4-4-2'),
  makeConmebolClub('progreso_uruguay', 'CA Progreso', 'Progreso', 'PRO', 'uruguay_segunda', 'Uruguai', 'Montevidéu', 'Parque Abraham Paladino', 8000, 1917, '#facc15', '#d91023', '#ca8a04', 61, 'fenix_uruguay', '4-4-2'),
  makeConmebolClub('fenix_uruguay', 'CA Fénix', 'Fénix', 'FEN', 'uruguay_segunda', 'Uruguai', 'Montevidéu', 'Parque Capurro', 5500, 1916, '#6b21a8', '#ffffff', '#581c87', 61, 'racing_uruguay', '4-4-2'),
  makeConmebolClub('miramar_misiones', 'CS Miramar Misiones', 'Miramar Misiones', 'MIR', 'uruguay_segunda', 'Uruguai', 'Montevidéu', 'Parque Méndez Piana', 6500, 1980, '#111111', '#ffffff', '#475569', 60, 'bella_vista_uruguay', '4-4-2'),
  makeConmebolClub('atenas_san_carlos', 'CA Atenas (San Carlos)', 'Atenas', 'ATE', 'uruguay_segunda', 'Uruguai', 'San Carlos', 'Domingo Burgueño Miguel', 25000, 1928, '#003882', '#d91023', '#ffffff', 59, 'deportivo_maldonado', '4-4-2'),
  makeConmebolClub('bella_vista_uruguay', 'CA Bella Vista', 'Bella Vista', 'BVI', 'uruguay_segunda', 'Uruguai', 'Montevidéu', 'José Nasazzi', 5002, 1920, '#facc15', '#ffffff', '#111111', 59, 'miramar_misiones', '4-4-2'),
  makeConmebolClub('tacuarembo', 'Tacuarembó FC', 'Tacuarembó', 'TAC', 'uruguay_segunda', 'Uruguai', 'Tacuarembó', 'Raúl Goyenola', 12000, 1998, '#d91023', '#ffffff', '#991b1b', 58, 'cerro_largo', '4-4-2'),
  makeConmebolClub('la_luz', 'La Luz FC', 'La Luz', 'LLZ', 'uruguay_segunda', 'Uruguai', 'Montevidéu', 'Parque Palermo', 6500, 1928, '#15803d', '#ffffff', '#166534', 57, 'oriental_la_paz', '4-4-2'),
  makeConmebolClub('oriental_la_paz', 'Club Oriental de Football', 'Oriental', 'ORI', 'uruguay_segunda', 'Uruguai', 'La Paz', 'Parque Oriental', 1500, 1924, '#0ea5e9', '#ffffff', '#003882', 56, 'juventud_uruguay', '4-4-2'),
  makeConmebolClub('huracan_uruguay', 'Huracán FC', 'Huracán UY', 'HUR', 'uruguay_segunda', 'Uruguai', 'Montevidéu', 'Parque Maracaná', 8000, 1954, '#003882', '#d91023', '#ffffff', 56, 'la_luz', '4-4-2'),
  makeConmebolClub('paysandu_fc', 'Paysandú FC', 'Paysandú UY', 'PAY', 'uruguay_segunda', 'Uruguai', 'Paysandú', 'Parque Artigas Paysandú', 22000, 2003, '#ffffff', '#003882', '#1d4ed8', 56, 'tacuarembo', '4-4-2'),
  makeConmebolClub('sportivo_bella_italia', 'Sportivo Bella Italia', 'Bella Italia', 'SBI', 'uruguay_segunda', 'Uruguai', 'Montevidéu', 'Parque Palermo', 6500, 1984, '#003882', '#d91023', '#15803d', 55, 'huracan_uruguay', '4-4-2'),
];

/** Venezuela — Primera División 2027 (14 clubes) */
export const VENEZUELA_CLUBS: Club[] = [
  makeConmebolClub('deportivo_tachira', 'Deportivo Táchira FC', 'Dep. Táchira', 'TAC', 'venezuela_primera', 'Venezuela', 'San Cristóbal', 'Polideportivo de Pueblo Nuevo', 38755, 1974, '#facc15', '#111111', '#ca8a04', 72, 'caracas_fc', '4-2-3-1'),
  makeConmebolClub('caracas_fc', 'Caracas FC', 'Caracas FC', 'CFC', 'venezuela_primera', 'Venezuela', 'Caracas', 'Olímpico de la UCV', 20900, 1967, '#d91023', '#111111', '#991b1b', 71, 'deportivo_tachira', '4-2-3-1'),
  makeConmebolClub('carabobo_fc', 'Carabobo FC', 'Carabobo', 'CAR', 'venezuela_primera', 'Venezuela', 'Valencia', 'Misael Delgado', 10400, 1997, '#7c1c2c', '#ffffff', '#4c111b', 69, 'academia_puerto_cabello', '4-2-3-1'),
  makeConmebolClub('deportivo_la_guaira', 'Deportivo La Guaira FC', 'Dep. La Guaira', 'DLG', 'venezuela_primera', 'Venezuela', 'Caracas', 'Olímpico de la UCV', 20900, 2008, '#f97316', '#ffffff', '#ea580c', 68, 'metropolitanos_fc', '4-3-3'),
  makeConmebolClub('academia_puerto_cabello', 'Academia Puerto Cabello', 'Puerto Cabello', 'APC', 'venezuela_primera', 'Venezuela', 'Puerto Cabello', 'Complejo La Bombonerita', 7500, 2011, '#003882', '#f97316', '#ffffff', 67, 'carabobo_fc', '4-2-3-1'),
  makeConmebolClub('metropolitanos_fc', 'Metropolitanos FC', 'Metropolitanos', 'MET', 'venezuela_primera', 'Venezuela', 'Caracas', 'Olímpico de la UCV', 20900, 2011, '#6b21a8', '#ffffff', '#581c87', 66, 'deportivo_la_guaira', '4-4-2'),
  makeConmebolClub('monagas_sc', 'Monagas SC', 'Monagas SC', 'MON', 'venezuela_primera', 'Venezuela', 'Maturín', 'Monumental de Maturín', 51796, 1987, '#002b5c', '#d91023', '#ffffff', 66, 'caracas_fc', '4-2-3-1'),
  makeConmebolClub('ucv_fc', 'Universidad Central de Venezuela FC', 'UCV FC', 'UCV', 'venezuela_primera', 'Venezuela', 'Caracas', 'Olímpico de la UCV', 20900, 1950, '#facc15', '#002b5c', '#d91023', 66, 'caracas_fc', '4-4-2'),
  makeConmebolClub('zamora_fc', 'Zamora FC', 'Zamora FC', 'ZAM', 'venezuela_primera', 'Venezuela', 'Barinas', 'Agustín Tovar', 29800, 2002, '#111111', '#ffffff', '#475569', 65, 'estudiantes_merida', '4-4-2'),
  makeConmebolClub('portuguesa_fc', 'Portuguesa FC', 'Portuguesa VEN', 'POR', 'venezuela_primera', 'Venezuela', 'Acarigua', 'José Antonio Páez', 18000, 1972, '#d91023', '#111111', '#991b1b', 65, 'zamora_fc', '4-4-2'),
  makeConmebolClub('estudiantes_merida', 'Estudiantes de Mérida FC', 'Est. Mérida', 'ESM', 'venezuela_primera', 'Venezuela', 'Mérida', 'Metropolitano de Mérida', 42200, 1971, '#d91023', '#ffffff', '#991b1b', 64, 'deportivo_tachira', '4-4-2'),
  makeConmebolClub('rayo_zuliano', 'Deportivo Rayo Zuliano', 'Rayo Zuliano', 'RZU', 'venezuela_primera', 'Venezuela', 'Maracaibo', 'José Encarnación Pachencho Romero', 40800, 2005, '#003882', '#facc15', '#1d4ed8', 63, 'trujillanos_fc', '4-4-2'),
  makeConmebolClub('trujillanos_fc', 'Trujillanos FC', 'Trujillanos', 'TRU', 'venezuela_primera', 'Venezuela', 'Valera', 'José Alberto Pérez', 24000, 1981, '#facc15', '#7c2d12', '#ca8a04', 62, 'rayo_zuliano', '4-4-2'),
  makeConmebolClub('barquisimeto_sc', 'Barquisimeto SC', 'Barquisimeto', 'BAR', 'venezuela_primera', 'Venezuela', 'Barquisimeto', 'Metropolitano de Lara', 47913, 2024, '#d91023', '#111111', '#991b1b', 61, 'portuguesa_fc', '4-4-2'),
];

export const SOUTH_AMERICA_OTHER_CLUBS: Club[] = [
  ...BOLIVIA_CLUBS,
  ...CHILE_REMAINING_CLUBS,
  ...COLOMBIA_CLUBS,
  ...ECUADOR_REMAINING_CLUBS,
  ...PERU_CLUBS,
  ...URUGUAY_PRIMERA_REMAINING_CLUBS,
  ...URUGUAY_SEGUNDA_CLUBS,
  ...VENEZUELA_CLUBS,
];

const HISP_FIRST_NAMES = [
  'Mateo', 'Sebastián', 'Diego', 'Santiago', 'Nicolás', 'Martín', 'Gabriel', 'Juan',
  'Luis', 'Carlos', 'Andrés', 'Daniel', 'Alejandro', 'David', 'José', 'Miguel',
  'Felipe', 'Cristian', 'Fernando', 'Javier', 'Pablo', 'Rodrigo', 'Víctor', 'Kevin',
  'Bryan', 'Jhon', 'Lucas', 'Tomás', 'Ignacio', 'Matías', 'Jorge', 'Óscar',
  'Adrián', 'Brayan', 'Álvaro', 'Sergio', 'Rafael', 'Héctor', 'César', 'Mauricio',
];

const HISP_LAST_NAMES = [
  'González', 'Rodríguez', 'Gómez', 'Fernández', 'López', 'Díaz', 'Martínez', 'Pérez',
  'García', 'Sánchez', 'Ramírez', 'Torres', 'Flores', 'Vargas', 'Rojas', 'Castillo',
  'Jiménez', 'Morales', 'Herrera', 'Medina', 'Castro', 'Ortiz', 'Ramos', 'Reyes',
  'Ruiz', 'Mendoza', 'Aguilar', 'Suárez', 'Salazar', 'Romero', 'Cruz', 'Delgado',
  'Peña', 'Chávez', 'Cárdenas', 'Ríos', 'Vega', 'Acosta', 'Cabrera', 'Muñoz',
];

const SQUAD_TEMPLATE: [PositionCode, number][] = [
  ['GOL', 1],
  ['GOL', 12],
  ['ZAG', 2],
  ['ZAG', 4],
  ['ZAG', 6],
  ['LE', 3],
  ['LD', 13],
  ['VOL', 5],
  ['MC', 8],
  ['MC', 14],
  ['MEI', 10],
  ['PE', 11],
  ['PD', 7],
  ['ATA', 9],
  ['ATA', 19],
  ['ZAG', 15],
  ['VOL', 16],
  ['ATA', 18],
];

/**
 * Generates realistic country-calibrated South American squads when a club has no live ESPN feed.
 */
export function buildGeneratedConmebolSquad(club: Club): SAPlayerSeed[] {
  const rand = seededRand(`conmebol_squad_${club.id}`);
  const tierBase =
    club.leagueId === 'uruguay_segunda'
      ? Math.round(club.reputation + 1)
      : Math.round(club.reputation - 3);
  const count = club.leagueId === 'uruguay_segunda' ? 16 : 18;

  return SQUAD_TEMPLATE.slice(0, count).map(([pos, num]) => {
    const fn = HISP_FIRST_NAMES[Math.floor(rand() * HISP_FIRST_NAMES.length)];
    const ln = HISP_LAST_NAMES[Math.floor(rand() * HISP_LAST_NAMES.length)];
    const age = clamp(19 + Math.floor(rand() * 16), 18, 36);
    const jitter = Math.round((rand() - 0.5) * 6);
    const overall = clamp(tierBase + jitter, 52, 76);
    const pot = clamp(
      overall + (age <= 21 ? 8 + Math.floor(rand() * 6) : age <= 25 ? 3 + Math.floor(rand() * 4) : 0),
      overall,
      83
    );
    const foot: 'Direito' | 'Esquerdo' | 'Ambidestro' =
      pos === 'LE' || pos === 'PE' ? 'Esquerdo' : rand() < 0.2 ? 'Esquerdo' : rand() < 0.08 ? 'Ambidestro' : 'Direito';
    return [`${fn} ${ln}`, num, pos, age, club.country, foot, overall, pot, 2027 + Math.floor(rand() * 3)];
  });
}
