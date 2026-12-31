import { Club, FormationId, LeagueId, PlayerAttributes, PositionCode } from '../types/fm';
import { clamp, seededRand } from '../engine/attributes';

export type SAPlayerSeed = [
  string,
  number,
  PositionCode,
  number,
  string,
  'Direito' | 'Esquerdo' | 'Ambidestro',
  number,
  number,
  number,
  PositionCode[]?,
  Partial<PlayerAttributes>?
];

function makeSAClub(
  id: string,
  name: string,
  shortName: string,
  abbr: string,
  leagueId: LeagueId,
  country: 'Argentina' | 'Paraguai',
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
  const isArg = country === 'Argentina';
  const isTop = leagueId === 'argentina_primera' || leagueId === 'paraguay_primera';

  let transferBudget: number;
  let wageBudget: number;
  let balance: number;

  if (isArg && isTop) {
    transferBudget = Math.round(((reputation - 60) * 750_000 + 2_200_000) / 100_000) * 100_000;
    wageBudget = Math.round(((reputation - 60) * 32_000 + 180_000) / 10_000) * 10_000;
    balance = Math.round(transferBudget * 2.8);
  } else if (isArg) {
    transferBudget = Math.round(((reputation - 52) * 120_000 + 450_000) / 50_000) * 50_000;
    wageBudget = Math.round(((reputation - 52) * 9_000 + 55_000) / 5_000) * 5_000;
    balance = Math.round(transferBudget * 3.0);
  } else if (isTop) {
    transferBudget = Math.round(((reputation - 56) * 280_000 + 900_000) / 50_000) * 50_000;
    wageBudget = Math.round(((reputation - 56) * 15_000 + 95_000) / 5_000) * 5_000;
    balance = Math.round(transferBudget * 2.9);
  } else {
    transferBudget = Math.round(((reputation - 48) * 60_000 + 220_000) / 20_000) * 20_000;
    wageBudget = Math.round(((reputation - 48) * 4_500 + 32_000) / 2_000) * 2_000;
    balance = Math.round(transferBudget * 3.0);
  }

  const defaultObj = isTop
    ? reputation >= 75
      ? 'Brigar pelo título nacional e vaga na Libertadores'
      : reputation >= 69
      ? 'Classificar-se às competições continentais'
      : 'Garantir permanência na primeira divisão'
    : reputation >= 62
    ? 'Brigar pelo acesso direto à primeira divisão'
    : 'Consolidar a equipe e buscar o acesso';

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
    wageBudget: Math.max(25_000, wageBudget),
    balance: Math.max(450_000, balance),
    objective: objective || defaultObj,
    rivalId,
    defaultFormation,
    boardConfidence: 74,
    fanConfidence: 76,
  };
}

/**
 * 26 remaining clubs of Argentina Primera División (Liga Profesional) 2027.
 * Combined with the 4 existing clubs (river_plate, boca_juniors, rosario_central, argentinos_jrs),
 * completes the exact 30-club AFA LPF 2027 roster.
 */
export const ARGENTINA_PRIMERA_REMAINING_CLUBS: Club[] = [
  makeSAClub('racing', 'Racing Club', 'Racing', 'RAC', 'argentina_primera', 'Argentina', 'Avellaneda', 'El Cilindro', 51389, 1903, '#6cb4ee', '#ffffff', '#003882', 79, 'independiente', '4-3-3', 'Conquistar o título argentino e brigar pela Libertadores'),
  makeSAClub('independiente', 'CA Independiente', 'Independiente', 'IND', 'argentina_primera', 'Argentina', 'Avellaneda', 'Libertadores de América', 42069, 1905, '#d91023', '#ffffff', '#991b1b', 77, 'racing', '4-2-3-1'),
  makeSAClub('san_lorenzo', 'CA San Lorenzo de Almagro', 'San Lorenzo', 'SLO', 'argentina_primera', 'Argentina', 'Buenos Aires', 'Pedro Bidegain', 47964, 1908, '#002b5c', '#d91023', '#ffffff', 75, 'huracan', '4-2-3-1'),
  makeSAClub('velez_sarsfield', 'CA Vélez Sarsfield', 'Vélez Sarsfield', 'VEL', 'argentina_primera', 'Argentina', 'Buenos Aires', 'José Amalfitani', 49540, 1910, '#003882', '#ffffff', '#60a5fa', 76, 'san_lorenzo', '4-2-3-1'),
  makeSAClub('estudiantes_lp', 'Club Estudiantes de La Plata', 'Estudiantes LP', 'EST', 'argentina_primera', 'Argentina', 'La Plata', 'Jorge Luis Hirschi', 32530, 1905, '#d91023', '#ffffff', '#111111', 77, 'gimnasia_lp', '4-4-2'),
  makeSAClub('talleres_cordoba', 'CA Talleres', 'Talleres', 'TAL', 'argentina_primera', 'Argentina', 'Córdoba', 'Mario Alberto Kempes', 57000, 1913, '#002b5c', '#ffffff', '#60a5fa', 75, 'belgrano', '4-2-3-1'),
  makeSAClub('lanus', 'CA Lanús', 'Lanús', 'LAN', 'argentina_primera', 'Argentina', 'Lanús', 'Néstor Díaz Pérez', 47027, 1915, '#7c1c2c', '#ffffff', '#4c111b', 74, 'banfield', '4-3-3'),
  makeSAClub('huracan', 'CA Huracán', 'Huracán', 'HUR', 'argentina_primera', 'Argentina', 'Buenos Aires', 'Tomás Adolfo Ducó', 48314, 1908, '#d91023', '#ffffff', '#991b1b', 73, 'san_lorenzo', '4-2-3-1'),
  makeSAClub('belgrano', 'CA Belgrano', 'Belgrano', 'BEL', 'argentina_primera', 'Argentina', 'Córdoba', 'Julio César Villagra', 34830, 1905, '#0ea5e9', '#111111', '#ffffff', 72, 'talleres_cordoba', '4-4-2'),
  makeSAClub('godoy_cruz', 'CD Godoy Cruz Antonio Tomba', 'Godoy Cruz', 'GCR', 'argentina_primera', 'Argentina', 'Mendoza', 'Feliciano Gambarte', 18000, 1921, '#003882', '#ffffff', '#0ea5e9', 72, 'independiente_rivadavia', '4-3-3'),
  makeSAClub('defensa_justicia', 'CSD Defensa y Justicia', 'Defensa y Justicia', 'DYJ', 'argentina_primera', 'Argentina', 'Florencio Varela', 'Norberto Tomaghello', 20000, 1935, '#15803d', '#facc15', '#166534', 72, 'lanus', '4-2-3-1'),
  makeSAClub('newells_old_boys', "CA Newell's Old Boys", "Newell's", 'NOB', 'argentina_primera', 'Argentina', 'Rosário', 'Marcelo Bielsa', 42000, 1903, '#d91023', '#111111', '#ffffff', 73, 'rosario_central', '4-2-3-1'),
  makeSAClub('gimnasia_lp', 'Club de Gimnasia y Esgrima La Plata', 'Gimnasia LP', 'GLP', 'argentina_primera', 'Argentina', 'La Plata', 'Juan Carmelo Zerillo', 31000, 1887, '#002b5c', '#ffffff', '#1e40af', 71, 'estudiantes_lp', '4-4-2'),
  makeSAClub('union', 'CA Unión', 'Unión', 'UNI', 'argentina_primera', 'Argentina', 'Santa Fe', '15 de Abril', 27000, 1907, '#d91023', '#ffffff', '#111111', 70, 'colon', '4-4-2'),
  makeSAClub('banfield', 'CA Banfield', 'Banfield', 'BAN', 'argentina_primera', 'Argentina', 'Banfield', 'Florencio Sola', 34901, 1896, '#15803d', '#ffffff', '#166534', 70, 'lanus', '4-4-2'),
  makeSAClub('atletico_tucuman', 'CA Tucumán', 'Atl. Tucumán', 'ATU', 'argentina_primera', 'Argentina', 'San Miguel de Tucumán', 'Monumental José Fierro', 35200, 1902, '#38bdf8', '#ffffff', '#003882', 70, 'san_martin_tucuman', '4-4-2'),
  makeSAClub('tigre', 'CA Tigre', 'Tigre', 'TIG', 'argentina_primera', 'Argentina', 'Victoria', 'José Dellagiovanna', 26282, 1902, '#003882', '#d91023', '#ffffff', 71, 'platense', '4-2-3-1'),
  makeSAClub('platense', 'CA Platense', 'Platense', 'PLA', 'argentina_primera', 'Argentina', 'Vicente López', 'Ciudad de Vicente López', 28530, 1905, '#5c3317', '#ffffff', '#3e2210', 70, 'tigre', '4-4-2'),
  makeSAClub('instituto_cordoba', 'Instituto AC Córdoba', 'Instituto', 'INS', 'argentina_primera', 'Argentina', 'Córdoba', 'Juan Domingo Perón', 26000, 1918, '#d91023', '#ffffff', '#111111', 70, 'belgrano', '4-2-3-1'),
  makeSAClub('independiente_rivadavia', 'CS Independiente Rivadavia', 'Ind. Rivadavia', 'IRI', 'argentina_primera', 'Argentina', 'Mendoza', 'Bautista Gargantini', 24000, 1913, '#003882', '#ffffff', '#1d4ed8', 69, 'godoy_cruz', '4-4-2'),
  makeSAClub('central_cordoba_sde', 'CA Central Córdoba (SdE)', 'Central Córdoba', 'CCS', 'argentina_primera', 'Argentina', 'Santiago del Estero', 'Único Madre de Ciudades', 30000, 1919, '#111111', '#ffffff', '#475569', 69, 'mitre_sde', '4-2-3-1'),
  makeSAClub('sarmiento_junin', 'CA Sarmiento (Junín)', 'Sarmiento', 'SAR', 'argentina_primera', 'Argentina', 'Junín', 'Eva Perón', 23000, 1911, '#15803d', '#ffffff', '#166534', 67, 'banfield', '5-3-2'),
  makeSAClub('barracas_central', 'CA Barracas Central', 'Barracas Central', 'BAR', 'argentina_primera', 'Argentina', 'Buenos Aires', 'Claudio Chiqui Tapia', 18000, 1904, '#d91023', '#ffffff', '#991b1b', 68, 'deportivo_riestra', '4-4-2'),
  makeSAClub('deportivo_riestra', 'CD Riestra', 'Dep. Riestra', 'RIE', 'argentina_primera', 'Argentina', 'Buenos Aires', 'Guillermo Laza', 4000, 1931, '#111111', '#ffffff', '#334155', 67, 'barracas_central', '5-3-2'),
  makeSAClub('gimnasia_mza', 'CA Gimnasia y Esgrima (Mendoza)', 'Gimnasia Mza', 'GMZ', 'argentina_primera', 'Argentina', 'Mendoza', 'Víctor Antonio Legrotaglie', 14000, 1908, '#111111', '#ffffff', '#475569', 66, 'independiente_rivadavia', '4-4-2'),
  makeSAClub('deportivo_madryn', 'Club Social y Deportivo Madryn', 'Dep. Madryn', 'DMN', 'argentina_primera', 'Argentina', 'Puerto Madryn', 'Abel Sastre', 25000, 1924, '#facc15', '#111111', '#ca8a04', 65, 'cipolletti', '4-4-2'),
];

/**
 * All 36 clubs of Argentina Primera Nacional 2027 (Zona A 18 + Zona B 18).
 */
export const ARGENTINA_NACIONAL_CLUBS: Club[] = [
  // Zona A (18)
  makeSAClub('agropecuario', 'Club Agropecuario Argentino', 'Agropecuario', 'AGR', 'argentina_nacional', 'Argentina', 'Carlos Casares', 'Ofelia Rosenzuaig', 8000, 2011, '#15803d', '#d91023', '#ffffff', 60, 'sarmiento_junin', '4-4-2'),
  makeSAClub('aldosivi', 'CA Aldosivi', 'Aldosivi', 'ALD', 'argentina_nacional', 'Argentina', 'Mar del Plata', 'José María Minella', 35180, 1913, '#15803d', '#facc15', '#166534', 64, 'quilmes', '4-2-3-1'),
  makeSAClub('all_boys', 'CA All Boys', 'All Boys', 'ALL', 'argentina_nacional', 'Argentina', 'Buenos Aires', 'Islas Malvinas', 21500, 1913, '#111111', '#ffffff', '#334155', 62, 'almagro', '4-4-2'),
  makeSAClub('almagro', 'Club Almagro', 'Almagro', 'ALM', 'argentina_nacional', 'Argentina', 'José Ingenieros', 'Tres de Febrero', 19000, 1911, '#003882', '#111111', '#ffffff', 60, 'all_boys', '4-4-2'),
  makeSAClub('almirante_brown', 'Club Almirante Brown', 'Alm. Brown', 'ABR', 'argentina_nacional', 'Argentina', 'Isidro Casanova', 'Fragata Sarmiento', 25000, 1922, '#facc15', '#111111', '#ca8a04', 61, 'deportivo_moron', '4-4-2'),
  makeSAClub('arsenal_sarandi', 'Arsenal FC', 'Arsenal Sarandí', 'ARS', 'argentina_nacional', 'Argentina', 'Sarandí', 'Julio Humberto Grondona', 16300, 1957, '#38bdf8', '#d91023', '#ffffff', 62, 'quilmes', '4-4-2'),
  makeSAClub('central_norte_salta', 'CA Central Norte', 'Central Norte', 'CNO', 'argentina_nacional', 'Argentina', 'Salta', 'Padre Martearena', 20408, 1921, '#111111', '#ffffff', '#334155', 60, 'gimnasia_tiro_salta', '4-4-2'),
  makeSAClub('chaco_for_ever', 'CA Chaco For Ever', 'Chaco For Ever', 'CFE', 'argentina_nacional', 'Argentina', 'Resistencia', 'Juan Alberto García', 25000, 1913, '#111111', '#ffffff', '#475569', 60, 'san_martin_formosa', '4-4-2'),
  makeSAClub('deportivo_moron', 'CD Morón', 'Dep. Morón', 'MOR', 'argentina_nacional', 'Argentina', 'Morón', 'Nuevo Francisco Urbano', 32000, 1947, '#d91023', '#ffffff', '#991b1b', 62, 'almirante_brown', '4-2-3-1'),
  makeSAClub('excursionistas', 'CA Excursionistas', 'Excursionistas', 'EXC', 'argentina_nacional', 'Argentina', 'Buenos Aires', 'Coliseo del Bajo Belgrano', 7200, 1910, '#15803d', '#ffffff', '#166534', 58, 'defensores_belgrano', '4-4-2'),
  makeSAClub('ferro_carril_oeste', 'Club Ferro Carril Oeste', 'Ferro', 'FCO', 'argentina_nacional', 'Argentina', 'Buenos Aires', 'Arquitecto Ricardo Etcheverri', 24442, 1904, '#15803d', '#ffffff', '#166534', 63, 'velez_sarsfield', '4-2-3-1'),
  makeSAClub('gimnasia_jujuy', 'CA Gimnasia y Esgrima (Jujuy)', 'Gimnasia Jujuy', 'GEJ', 'argentina_nacional', 'Argentina', 'San Salvador de Jujuy', '23 de Agosto', 24000, 1931, '#38bdf8', '#ffffff', '#003882', 62, 'gimnasia_tiro_salta', '4-4-2'),
  makeSAClub('mitre_sde', 'CA Mitre (SdE)', 'Mitre SdE', 'MIT', 'argentina_nacional', 'Argentina', 'Santiago del Estero', 'Doctores José y Antonio Castiglione', 16000, 1907, '#facc15', '#111111', '#ca8a04', 60, 'central_cordoba_sde', '4-4-2'),
  makeSAClub('patronato', 'CA Patronato', 'Patronato', 'PAT', 'argentina_nacional', 'Argentina', 'Paraná', 'Presbítero Bartolomé Grella', 22000, 1914, '#d91023', '#111111', '#991b1b', 62, 'colon', '4-4-2'),
  makeSAClub('quilmes', 'Quilmes AC', 'Quilmes', 'QUI', 'argentina_nacional', 'Argentina', 'Quilmes', 'Centenario Ciudad de Quilmes', 30200, 1887, '#002b5c', '#ffffff', '#1e40af', 64, 'arsenal_sarandi', '4-2-3-1'),
  makeSAClub('racing_cordoba', 'CA Racing (Córdoba)', 'Racing Cba', 'RCO', 'argentina_nacional', 'Argentina', 'Córdoba', 'Miguel Sancho', 22000, 1924, '#38bdf8', '#ffffff', '#0284c7', 61, 'instituto_cordoba', '4-4-2'),
  makeSAClub('san_martin_sj', 'CA San Martín (San Juan)', 'San Martín SJ', 'SMS', 'argentina_nacional', 'Argentina', 'San Juan', 'Ingeniero Hilario Sánchez', 26500, 1907, '#15803d', '#111111', '#ffffff', 64, 'godoy_cruz', '4-2-3-1'),
  makeSAClub('temperley', 'CA Temperley', 'Temperley', 'TEM', 'argentina_nacional', 'Argentina', 'Temperley', 'Alfredo Beranger', 22000, 1912, '#38bdf8', '#ffffff', '#0284c7', 62, 'los_andes', '4-4-2'),

  // Zona B (18)
  makeSAClub('atlanta', 'CA Atlanta', 'Atlanta', 'ATL', 'argentina_nacional', 'Argentina', 'Buenos Aires', 'Don León Kolbowski', 18000, 1904, '#facc15', '#002b5c', '#ca8a04', 62, 'chacarita_juniors', '4-2-3-1'),
  makeSAClub('atletico_rafaela', 'AMSD Atlético de Rafaela', 'Atl. Rafaela', 'RAF', 'argentina_nacional', 'Argentina', 'Rafaela', 'Nuevo Monumental', 20660, 1907, '#38bdf8', '#ffffff', '#0284c7', 61, 'union', '4-4-2'),
  makeSAClub('chacarita_juniors', 'CA Chacarita Juniors', 'Chacarita', 'CHA', 'argentina_nacional', 'Argentina', 'San Martín', 'Chacarita Juniors', 26530, 1906, '#d91023', '#111111', '#ffffff', 63, 'atlanta', '4-2-3-1'),
  makeSAClub('cipolletti', 'Club Cipolletti', 'Cipolletti', 'CIP', 'argentina_nacional', 'Argentina', 'Cipolletti', 'La Visera de Cemento', 12000, 1926, '#111111', '#ffffff', '#334155', 58, 'deportivo_madryn', '4-4-2'),
  makeSAClub('ciudad_bolivar', 'Club Ciudad de Bolívar', 'Ciudad Bolívar', 'CBO', 'argentina_nacional', 'Argentina', 'San Carlos de Bolívar', 'Municipal Eva Perón', 4000, 2002, '#0ea5e9', '#111111', '#ffffff', 58, 'agropecuario', '4-4-2'),
  makeSAClub('colegiales', 'CA Colegiales', 'Colegiales', 'COL', 'argentina_nacional', 'Argentina', 'Munro', 'Libertarios Unidos', 6500, 1908, '#003882', '#facc15', '#d91023', 59, 'chacarita_juniors', '4-4-2'),
  makeSAClub('colon', 'CA Colón', 'Colón', 'CLN', 'argentina_nacional', 'Argentina', 'Santa Fe', 'Brigadier Estanislao López', 40000, 1905, '#d91023', '#111111', '#ffffff', 66, 'union', '4-2-3-1'),
  makeSAClub('defensores_belgrano', 'CA Defensores de Belgrano', 'Def. Belgrano', 'DBE', 'argentina_nacional', 'Argentina', 'Buenos Aires', 'Juan Pasquale', 10000, 1906, '#d91023', '#111111', '#991b1b', 61, 'excursionistas', '4-4-2'),
  makeSAClub('deportivo_maipu', 'CD Maipú', 'Dep. Maipú', 'MAI', 'argentina_nacional', 'Argentina', 'Maipú', 'Omar Higinio Sperdutti', 8000, 1927, '#d91023', '#111111', '#ffffff', 61, 'gimnasia_mza', '4-3-3'),
  makeSAClub('estudiantes_ba', 'CA Estudiantes (BA)', 'Estudiantes BA', 'EBA', 'argentina_nacional', 'Argentina', 'Caseros', 'Ciudad de Caseros', 16740, 1898, '#111111', '#ffffff', '#475569', 62, 'almagro', '4-4-2'),
  makeSAClub('estudiantes_riocuarto', 'AA Estudiantes (Río Cuarto)', 'Est. Río Cuarto', 'ERC', 'argentina_nacional', 'Argentina', 'Río Cuarto', 'Antonio Candini', 12000, 1912, '#38bdf8', '#ffffff', '#0284c7', 63, 'racing_cordoba', '4-4-2'),
  makeSAClub('gimnasia_tiro_salta', 'Club de Gimnasia y Tiro', 'Gimnasia y Tiro', 'GYT', 'argentina_nacional', 'Argentina', 'Salta', 'Gigante del Norte', 24300, 1902, '#38bdf8', '#ffffff', '#003882', 61, 'central_norte_salta', '4-4-2'),
  makeSAClub('los_andes', 'CA Los Andes', 'Los Andes', 'LAN', 'argentina_nacional', 'Argentina', 'Lomas de Zamora', 'Eduardo Gallardón', 36942, 1917, '#d91023', '#ffffff', '#991b1b', 60, 'temperley', '4-4-2'),
  makeSAClub('midland', 'CA Ferrocarril Midland', 'Midland', 'MID', 'argentina_nacional', 'Argentina', 'Libertad', 'Ciudad de Libertad', 7000, 1914, '#003882', '#ffffff', '#1d4ed8', 58, 'deportivo_moron', '4-4-2'),
  makeSAClub('san_martin_formosa', 'CSyD San Martín (Formosa)', 'San Martín Fsa', 'SMF', 'argentina_nacional', 'Argentina', 'Formosa', '17 de Octubre', 3000, 1941, '#003882', '#ffffff', '#1e40af', 57, 'chaco_for_ever', '4-4-2'),
  makeSAClub('san_martin_tucuman', 'CA San Martín (Tucumán)', 'San Martín Tuc', 'SMT', 'argentina_nacional', 'Argentina', 'San Miguel de Tucumán', 'La Ciudadela', 30500, 1909, '#d91023', '#ffffff', '#991b1b', 65, 'atletico_tucuman', '4-2-3-1'),
  makeSAClub('san_telmo', 'CA San Telmo', 'San Telmo', 'STE', 'argentina_nacional', 'Argentina', 'Isla Maciel', 'Dr. Osvaldo Baletto', 10500, 1904, '#38bdf8', '#facc15', '#003882', 60, 'san_lorenzo', '4-4-2'),
  makeSAClub('tristan_suarez', 'CSD Tristán Suárez', 'Tristán Suárez', 'TSU', 'argentina_nacional', 'Argentina', 'Tristán Suárez', '20 de Octubre', 15000, 1929, '#003882', '#ffffff', '#1e40af', 60, 'temperley', '4-4-2'),
];

/**
 * 11 remaining clubs of Paraguay División de Honor 2027.
 * Combined with existing `olimpia`, completes the exact 12-club APF 2027 top flight.
 */
export const PARAGUAY_PRIMERA_REMAINING_CLUBS: Club[] = [
  makeSAClub('cerro_porteno', 'Club Cerro Porteño', 'Cerro Porteño', 'CCP', 'paraguay_primera', 'Paraguai', 'Assunção', 'General Pablo Rojas', 45000, 1912, '#002b5c', '#d91023', '#ffffff', 75, 'olimpia', '4-2-3-1', 'Conquistar o título paraguaio e avançar na Libertadores'),
  makeSAClub('libertad', 'Club Libertad', 'Libertad', 'LIB', 'paraguay_primera', 'Paraguai', 'Assunção', 'Tigo La Huerta', 10100, 1905, '#111111', '#ffffff', '#334155', 74, 'olimpia', '4-3-3', 'Manter a hegemonia nacional e ir longe na Libertadores'),
  makeSAClub('nacional_py', 'Club Nacional', 'Nacional PY', 'NAC', 'paraguay_primera', 'Paraguai', 'Assunção', 'Arsenio Erico', 4434, 1904, '#d91023', '#002b5c', '#ffffff', 69, 'libertad', '4-4-2'),
  makeSAClub('guarani_py', 'Club Guaraní', 'Guaraní PY', 'GUA', 'paraguay_primera', 'Paraguai', 'Assunção', 'Rogelio Livieres', 8000, 1903, '#facc15', '#111111', '#ca8a04', 71, 'cerro_porteno', '4-2-3-1'),
  makeSAClub('sportivo_luqueno', 'Club Sportivo Luqueño', 'Sp. Luqueño', 'LUQ', 'paraguay_primera', 'Paraguai', 'Luque', 'Feliciano Cáceres', 26974, 1921, '#003882', '#facc15', '#ffffff', 68, 'olimpia', '4-4-2'),
  makeSAClub('sportivo_ameliano', 'Club Sportivo Ameliano', 'Sp. Ameliano', 'AME', 'paraguay_primera', 'Paraguai', 'Villeta', 'Ameliano Villeta', 7000, 1936, '#002b5c', '#ffffff', '#1e40af', 67, 'sportivo_trinidense', '4-2-3-1'),
  makeSAClub('sportivo_trinidense', 'Club Sportivo Trinidense', 'Sp. Trinidense', 'TRI', 'paraguay_primera', 'Paraguai', 'Assunção', 'Martín Torres', 3000, 1935, '#003882', '#facc15', '#ffffff', 66, 'rubio_nu', '4-4-2'),
  makeSAClub('2_de_mayo', 'Club Sportivo 2 de Mayo', '2 de Mayo', '2DM', 'paraguay_primera', 'Paraguai', 'Pedro Juan Caballero', 'Río Parapití', 25000, 1935, '#003882', '#ffffff', '#0284c7', 66, 'general_caballero_jlm', '4-3-3'),
  makeSAClub('deportivo_recoleta', 'Club Deportivo Recoleta', 'Dep. Recoleta', 'REC', 'paraguay_primera', 'Paraguai', 'Assunção', 'Roque Battilana', 6000, 1931, '#facc15', '#111111', '#ca8a04', 65, 'nacional_py', '4-4-2'),
  makeSAClub('deportivo_santani', 'Club Deportivo Santaní', 'Dep. Santaní', 'SAN', 'paraguay_primera', 'Paraguai', 'San Estanislao', 'Juan José Vázquez', 10000, 2009, '#111111', '#ffffff', '#475569', 64, '2_de_mayo', '4-4-2'),
  makeSAClub('general_caballero_jlm', 'Club General Caballero JLM', 'Gral. Caballero', 'GCA', 'paraguay_primera', 'Paraguai', 'Juan León Mallorquín', 'Ka\'arendy', 10120, 1962, '#d91023', '#ffffff', '#991b1b', 65, '2_de_mayo', '4-4-2'),
];

/**
 * All 16 clubs of Paraguay División Intermedia 2027.
 */
export const PARAGUAY_INTERMEDIA_CLUBS: Club[] = [
  makeSAClub('sportivo_san_lorenzo', 'Club Sportivo San Lorenzo', 'Sp. San Lorenzo', 'SSL', 'paraguay_intermedia', 'Paraguai', 'San Lorenzo', 'Gunther Vogel', 5000, 1930, '#d91023', '#ffffff', '#991b1b', 62, 'sportivo_luqueno', '4-4-2'),
  makeSAClub('rubio_nu', 'Club Rubio Ñu', 'Rubio Ñu', 'RBN', 'paraguay_intermedia', 'Paraguai', 'Assunção', 'La Arboleda', 8000, 1913, '#15803d', '#ffffff', '#166534', 61, 'sportivo_trinidense', '4-2-3-1'),
  makeSAClub('sol_de_america', 'Club Sol de América', 'Sol de América', 'SOL', 'paraguay_intermedia', 'Paraguai', 'Villa Elisa', 'Luis Alfonso Giagni', 11000, 1909, '#003882', '#ffffff', '#1d4ed8', 63, 'guarani_py', '4-2-3-1'),
  makeSAClub('guairena', 'Guaireña FC', 'Guaireña', 'GAI', 'paraguay_intermedia', 'Paraguai', 'Villarrica', 'Parque del Guairá', 15000, 2016, '#38bdf8', '#ffffff', '#0284c7', 61, '15_de_mayo_itape', '4-4-2'),
  makeSAClub('deportivo_capiata', 'Club Deportivo Capiatá', 'Dep. Capiatá', 'CAP', 'paraguay_intermedia', 'Paraguai', 'Capiatá', 'Erico Galeano', 15000, 2008, '#facc15', '#003882', '#ca8a04', 60, 'sportivo_san_lorenzo', '4-4-2'),
  makeSAClub('atletico_tembetary', 'Club Atlético Tembetary', 'Tembetary', 'TEM', 'paraguay_intermedia', 'Paraguai', 'Ypané', 'Complejo Tembetary', 4000, 1912, '#15803d', '#d91023', '#ffffff', 60, 'sol_de_america', '4-4-2'),
  makeSAClub('12_de_junio_vh', 'Club 12 de Junio de Villa Hayes', '12 de Junio', '12J', 'paraguay_intermedia', 'Paraguai', 'Villa Hayes', 'Facundo de León Fossati', 5000, 1936, '#003882', '#facc15', '#ffffff', 58, 'benjamin_aceval', '4-4-2'),
  makeSAClub('12_de_octubre', 'Club 12 de Octubre Football Club', '12 de Octubre', '12O', 'paraguay_intermedia', 'Paraguai', 'Itauguá', 'Luis Alberto Salinas', 12000, 1914, '#003882', '#ffffff', '#1d4ed8', 60, 'deportivo_capiata', '4-4-2'),
  makeSAClub('15_de_mayo_itape', 'Club 15 de Mayo de Itapé', '15 de Mayo', '15M', 'paraguay_intermedia', 'Paraguai', 'Itapé', 'Estadio Itapé', 3500, 1923, '#003882', '#15803d', '#ffffff', 54, 'guairena', '4-4-2'),
  makeSAClub('atlantida_sc', 'Atlántida SC', 'Atlántida SC', 'ATL', 'paraguay_intermedia', 'Paraguai', 'Nueva Asunción', 'Flaviano Díaz', 3000, 1906, '#d91023', '#ffffff', '#111111', 56, 'resistencia', '4-4-2'),
  makeSAClub('benjamin_aceval', 'Club Sportivo Benjamín Aceval', 'Benj. Aceval', 'BAC', 'paraguay_intermedia', 'Paraguai', 'Villa Hayes', 'Isidro Roussillón', 5000, 1918, '#d91023', '#ffffff', '#991b1b', 57, '12_de_junio_vh', '4-4-2'),
  makeSAClub('encarnacion', 'Encarnación FC', 'Encarnación', 'ENC', 'paraguay_intermedia', 'Paraguai', 'Encarnación', 'Villa Alegre', 16000, 2023, '#003882', '#ffffff', '#0ea5e9', 59, 'general_caballero_jlm', '4-2-3-1'),
  makeSAClub('independiente_cg', 'Independiente FBC (Campo Grande)', 'Independiente CG', 'ICG', 'paraguay_intermedia', 'Paraguai', 'Assunção', 'Ricardo Gregor', 4000, 1925, '#003882', '#ffffff', '#1e40af', 60, 'resistencia', '4-4-2'),
  makeSAClub('paraguari_ac', 'Paraguarí Atlético Club', 'Paraguarí AC', 'PAC', 'paraguay_intermedia', 'Paraguai', 'Paraguarí', 'Municipal de Paraguarí', 4000, 2025, '#15803d', '#ffffff', '#166534', 55, 'sportivo_carapegua', '4-4-2'),
  makeSAClub('resistencia', 'Resistencia SC', 'Resistencia', 'RES', 'paraguay_intermedia', 'Paraguai', 'Assunção', 'Tomás Beggan Correa', 6500, 1917, '#0ea5e9', '#d91023', '#ffffff', 60, 'independiente_cg', '4-4-2'),
  makeSAClub('sportivo_carapegua', 'Club Sportivo Carapeguá', 'Sp. Carapeguá', 'SCA', 'paraguay_intermedia', 'Paraguai', 'Carapeguá', 'Municipal de Carapeguá', 10000, 2010, '#d91023', '#111111', '#ffffff', 59, 'paraguari_ac', '4-4-2'),
];

export const ARGENTINA_PARAGUAY_CLUBS: Club[] = [
  ...ARGENTINA_PRIMERA_REMAINING_CLUBS,
  ...ARGENTINA_NACIONAL_CLUBS,
  ...PARAGUAY_PRIMERA_REMAINING_CLUBS,
  ...PARAGUAY_INTERMEDIA_CLUBS,
];

const ARG_FIRST_NAMES = [
  'Santiago', 'Mateo', 'Nicolás', 'Tomás', 'Joaquín', 'Bautista', 'Franco', 'Lucas',
  'Matías', 'Agustín', 'Facundo', 'Ezequiel', 'Ignacio', 'Lautaro', 'Ramiro', 'Nahuel',
  'Gonzalo', 'Julián', 'Luciano', 'Valentín', 'Juan', 'Federico', 'Gastón', 'Emiliano',
  'Bruno', 'Axel', 'Thiago', 'Enzo', 'Alan', 'Diego', 'Pablo', 'Martín', 'Rodrigo',
  'Leonardo', 'Sebastián', 'Cristian', 'Claudio', 'Maximiliano', 'Alexis', 'Iván',
];

const ARG_LAST_NAMES = [
  'González', 'Rodríguez', 'Gómez', 'Fernández', 'López', 'Díaz', 'Martínez', 'Pérez',
  'García', 'Sánchez', 'Romero', 'Sosa', 'Torres', 'Álvarez', 'Ruiz', 'Ramírez',
  'Flores', 'Benítez', 'Acosta', 'Medina', 'Herrera', 'Suárez', 'Aguirre', 'Giménez',
  'Gutiérrez', 'Pereyra', 'Rojas', 'Molina', 'Castro', 'Ortiz', 'Silva', 'Núñez',
  'Luna', 'Juárez', 'Cabrera', 'Ríos', 'Ferreyra', 'Godoy', 'Navarro', 'Domínguez',
];

const PAR_FIRST_NAMES = [
  'Carlos', 'Jorge', 'Óscar', 'Víctor', 'Diego', 'Juan', 'Luis', 'Marcos',
  'Derlis', 'Richard', 'Rubén', 'Julio', 'Ángel', 'Gustavo', 'Rodrigo', 'Iván',
  'Nelson', 'Pedro', 'Sergio', 'Mathías', 'Tobías', 'Lucas', 'Kevin', 'Fernando',
  'Hugo', 'Fabián', 'Cristhian', 'Alex', 'Néstor', 'Blas', 'Marcelo', 'Aldo',
  'Antonio', 'Ramón', 'Guillermo', 'Santiago', 'Enzo', 'Brahian', 'César', 'Ever',
];

const PAR_LAST_NAMES = [
  'González', 'Benítez', 'Martínez', 'López', 'Giménez', 'Vera', 'Duarte', 'Ramírez',
  'Villalba', 'Fernández', 'Gómez', 'Acosta', 'Cáceres', 'Rojas', 'Ortiz', 'Caballero',
  'Romero', 'Torres', 'Báez', 'Núñez', 'Cardozo', 'Ayala', 'Medina', 'Sanabria',
  'Insfrán', 'Espínola', 'Mendoza', 'Sánchez', 'Ovelar', 'Ferreira', 'Bogado', 'Paredes',
  'Lezcano', 'Aguilar', 'Gamarra', 'Salinas', 'Domínguez', 'Barrios', 'Riveros', 'Ledesma',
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
 * Generates realistic Argentine or Paraguayan squads calibrated to the club's tier/reputation.
 * Used only as fallback when a club does not have a live ESPN roster in REAL_ROSTERS_2027.
 */
export function buildGeneratedSouthAmericanSquad(club: Club): SAPlayerSeed[] {
  const rand = seededRand(`sa_squad_${club.id}`);
  const isArg = club.country === 'Argentina';
  const fns = isArg ? ARG_FIRST_NAMES : PAR_FIRST_NAMES;
  const lns = isArg ? ARG_LAST_NAMES : PAR_LAST_NAMES;
  const nat = isArg ? 'Argentina' : 'Paraguai';

  const tierBase =
    club.leagueId === 'argentina_primera'
      ? Math.round(club.reputation - 5)
      : club.leagueId === 'argentina_nacional'
      ? Math.round(club.reputation - 1)
      : club.leagueId === 'paraguay_primera'
      ? Math.round(club.reputation - 3)
      : Math.round(club.reputation + 1);

  const count = club.leagueId === 'argentina_primera' || club.leagueId === 'paraguay_primera' ? 18 : 16;

  return SQUAD_TEMPLATE.slice(0, count).map(([pos, num]) => {
    const fn = fns[Math.floor(rand() * fns.length)];
    const ln = lns[Math.floor(rand() * lns.length)];
    const age = clamp(19 + Math.floor(rand() * 16), 18, 36);
    const jitter = Math.round((rand() - 0.5) * 6);
    const overall = clamp(tierBase + jitter, 50, 77);
    const pot = clamp(
      overall + (age <= 21 ? 8 + Math.floor(rand() * 6) : age <= 25 ? 3 + Math.floor(rand() * 4) : 0),
      overall,
      84
    );
    const foot: 'Direito' | 'Esquerdo' | 'Ambidestro' =
      pos === 'LE' || pos === 'PE' ? 'Esquerdo' : rand() < 0.2 ? 'Esquerdo' : rand() < 0.08 ? 'Ambidestro' : 'Direito';
    return [`${fn} ${ln}`, num, pos, age, nat, foot, overall, pot, 2027 + Math.floor(rand() * 3)];
  });
}
