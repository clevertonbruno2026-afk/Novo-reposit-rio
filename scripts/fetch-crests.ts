import fs from 'fs';
import path from 'path';
import { execFileSync } from 'child_process';
import { INITIAL_CLUBS } from '../src/data/clubs';
import { Club } from '../src/types/fm';

const OUT_DIR = path.resolve(process.cwd(), 'public/crests');
fs.mkdirSync(OUT_DIR, { recursive: true });

const UA = 'FM27ManagerApp/1.0 (https://example.local; contact@example.local)';

const norm = (s: string) =>
  s
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9]/g, '');

// Exact ESPN team ID overrides for clubs with ambiguous or differing ESPN names
const ESPN_EXACT_NAME_MAP: Record<string, string> = {
  inter: 'internazionale',
  bragantino: 'red bull bragantino',
  athletico_pr: 'athletico-pr',
  atletico_mg: 'atletico-mg',
  atletico_go: 'atletico-go',
  america_mg: 'america-mg',
  america_rn: 'america-rn',
  botafogo_sp: 'botafogo-sp',
  botafogo_pb: 'botafogo-pb',
  operario_pr: 'operario-pr',
  athletic_mg: 'athletic club',
  psg: 'paris saint-germain',
  man_city: 'manchester city',
  man_united: 'manchester united',
  real_madrid: 'real madrid',
  bayern: 'bayern munich',
  tottenham: 'tottenham hotspur',
  newcastle: 'newcastle united',
  aston_villa: 'aston villa',
  inter_limeira: 'inter de limeira',
  portuguesa_rj: 'portuguesa-rj',
  boavista_rj: 'boavista',
  volta_redonda: 'volta redonda',
  nova_iguacu: 'nova iguacu',
  sao_bernardo: 'sao bernardo',
  villa_nova_mg: 'villa nova',
  brasil_pelotas: 'brasil de pelotas',
  sao_jose_rs: 'sao jose',
  guarany_bage: 'guarany de bage',
  atletico_alagoinhas: 'atletico-ba',
  barcelona_ilheus: 'barcelona de ilheus',
  sampaio_correa_rj: 'sampaio correa-rj',
  sampaio_correa: 'sampaio correa',
  santa_cruz: 'santa cruz',
  santa_cruz_rn: 'santa cruz-rn',
  fluminense: 'fluminense',
  fluminense_pi: 'fluminense-pi',
  barcelona: 'barcelona',
  portuguesa: 'portuguesa',
  // Argentina
  river_plate: 'river plate',
  boca_juniors: 'boca juniors',
  rosario_central: 'rosario central',
  argentinos_jrs: 'argentinos juniors',
  racing: 'racing club',
  independiente: 'independiente',
  san_lorenzo: 'san lorenzo',
  velez_sarsfield: 'velez sarsfield',
  estudiantes_lp: 'estudiantes de la plata',
  talleres_cordoba: 'talleres (cordoba)',
  lanus: 'lanus',
  huracan: 'huracan',
  belgrano: 'belgrano (cordoba)',
  godoy_cruz: 'godoy cruz antonio tomba',
  defensa_justicia: 'defensa y justicia',
  newells_old_boys: "newell's old boys",
  gimnasia_lp: 'gimnasia la plata',
  union: 'union (santa fe)',
  banfield: 'banfield',
  atletico_tucuman: 'atletico tucuman',
  tigre: 'tigre',
  platense: 'platense',
  instituto_cordoba: 'instituto (cordoba)',
  independiente_rivadavia: 'independiente rivadavia',
  central_cordoba_sde: 'central cordoba (santiago del estero)',
  sarmiento_junin: 'sarmiento (junin)',
  barracas_central: 'barracas central',
  deportivo_riestra: 'deportivo riestra',
  gimnasia_mza: 'gimnasia (mendoza)',
  deportivo_madryn: 'deportivo madryn',
  agropecuario: 'agropecuario',
  aldosivi: 'aldosivi',
  all_boys: 'all boys',
  almagro: 'almagro',
  almirante_brown: 'almirante brown',
  central_norte_salta: 'central norte',
  chaco_for_ever: 'chaco for ever',
  deportivo_moron: 'deportivo moron',
  ferro_carril_oeste: 'ferro carril oeste',
  gimnasia_jujuy: 'gimnasia y esgrima (jujuy)',
  mitre_sde: 'mitre (santiago del estero)',
  patronato: 'patronato',
  quilmes: 'quilmes',
  racing_cordoba: 'racing (cordoba)',
  san_martin_sj: 'san martin (san juan)',
  temperley: 'temperley',
  atlanta: 'atlanta',
  atletico_rafaela: 'atletico rafaela',
  chacarita_juniors: 'chacarita juniors',
  ciudad_bolivar: 'ciudad de bolivar',
  colegiales: 'colegiales',
  colon: 'colon (santa fe)',
  defensores_belgrano: 'defensores de belgrano',
  deportivo_maipu: 'deportivo maipu',
  estudiantes_ba: 'estudiantes (buenos aires)',
  estudiantes_riocuarto: 'estudiantes de rio cuarto',
  gimnasia_tiro_salta: 'gimnasia y tiro (salta)',
  los_andes: 'los andes',
  midland: 'midland',
  san_martin_tucuman: 'san martin (tucuman)',
  san_telmo: 'san telmo',
  tristan_suarez: 'tristan suarez',
  // Paraguay
  olimpia: 'club olimpia',
  cerro_porteno: 'cerro porteno',
  libertad: 'libertad',
  nacional_py: 'nacional asuncion',
  guarani_py: 'guarani',
  sportivo_luqueno: 'sportivo luqueno',
  sportivo_ameliano: 'sportivo ameliano',
  sportivo_trinidense: 'sportivo trinidense',
  '2_de_mayo': '2 de mayo',
  deportivo_recoleta: 'deportivo recoleta',
  sportivo_san_lorenzo: 'sportivo san lorenzo',
  rubio_nu: 'rubio nu',
  // Bolivia
  bolivar: 'bolivar',
  the_strongest: 'the strongest',
  always_ready: 'always ready',
  blooming: 'blooming',
  oriente_petrolero: 'oriente petrolero',
  nacional_potosi: 'nacional potosi',
  real_potosi: 'real potosi',
  aurora: 'aurora',
  guabira: 'guabira',
  independiente_petro: 'independiente petrolero',
  real_tomayapo: 'real tomayapo',
  san_antonio_bulo_bulo: 'san antonio bulo bulo',
  fc_universitario: 'universitario de vinto',
  real_oruro: 'real oruro',
  abb: 'abb',
  // Chile
  colo_colo: 'colo colo',
  universidad_de_chile: 'universidad de chile',
  universidad_catolica_chile: 'universidad catolica',
  coquimbo_unido: 'coquimbo unido',
  palestino: 'palestino',
  huachipato: 'huachipato',
  everton_chile: 'everton cd',
  audax_italiano: 'audax italiano',
  cobresal: 'cobresal',
  nublense: 'nublense',
  ohiggins: "o'higgins",
  deportes_la_serena: 'la serena',
  deportes_limache: 'deportes limache',
  deportes_concepcion: 'deportes concepcion',
  // Colombia
  atletico_nacional: 'atletico nacional',
  millonarios: 'millonarios',
  america_cali: 'america de cali',
  junior_barranquilla: 'atletico junior',
  independiente_medellin: 'independiente medellin',
  independiente_santa_fe: 'independiente santa fe',
  deportes_tolima: 'deportes tolima',
  atletico_bucaramanga: 'atletico bucaramanga',
  deportivo_cali: 'deportivo cali',
  once_caldas: 'once caldas',
  deportivo_pereira: 'deportivo pereira',
  deportivo_pasto: 'deportivo pasto',
  aguilas_doradas: 'aguilas doradas',
  fortaleza_ceif: 'fortaleza ceif',
  alianza_fc_col: 'alianza fc',
  llaneros_fc: 'llaneros fc',
  internacional_bogota: 'internacional de bogota',
  cucuta_deportivo: 'cucuta deportivo',
  // Ecuador
  ind_del_valle: 'independiente del valle',
  ldu_quito: 'liga de quito',
  barcelona_sc: 'barcelona sc',
  emelec: 'emelec',
  u_catolica_ecu: 'universidad catolica (quito)',
  aucas: 'aucas',
  deportivo_cuenca: 'deportivo cuenca',
  macara: 'macara',
  tecnico_universitario: 'tecnico universitario',
  mushuc_runa: 'mushuc runa',
  orense: 'orense',
  libertad_ecu: 'libertad (ecuador)',
  guayaquil_city: 'guayaquil city fc',
  leones_ecu: 'leones',
  // Peru
  universitario_peru: 'universitario',
  alianza_lima: 'alianza lima',
  sporting_cristal: 'sporting cristal',
  melgar: 'melgar',
  cienciano: 'cienciano del cusco',
  cusco_fc: 'cusco fc',
  sport_huancayo: 'sport huancayo',
  adt: 'adt',
  deportivo_garcilaso: 'deportivo garcilaso',
  alianza_atletico: 'alianza atletico',
  atletico_grau: 'atletico grau',
  sport_boys: 'sport boys',
  comerciantes_unidos: 'comerciantes unidos',
  los_chankas: 'los chankas',
  juan_pablo_ii: 'juan pablo ii',
  deportivo_moquegua: 'deportivo moquegua',
  // Uruguay
  penarol: 'penarol',
  nacional_uruguay: 'nacional',
  liverpool_uruguay: 'liverpool',
  defensor_sporting: 'defensor sporting',
  boston_river: 'boston river',
  montevideo_city_torque: 'montevideo city torque',
  racing_uruguay: 'racing (montevideo)',
  wanderers_uruguay: 'montevideo wanderers',
  deportivo_maldonado: 'deportivo maldonado',
  cerro_uruguay: 'cerro',
  juventud_uruguay: 'juventud',
  albion: 'albion fc',
  central_espanol: 'central espanol futbol club',
  danubio: 'danubio',
  cerro_largo: 'cerro largo',
  progreso_uruguay: 'progreso',
  // Venezuela
  deportivo_tachira: 'deportivo tachira',
  caracas_fc: 'caracas fc',
  carabobo_fc: 'carabobo',
  deportivo_la_guaira: 'deportivo la guaira',
  academia_puerto_cabello: 'academia puerto cabello',
  metropolitanos_fc: 'metropolitanos',
  monagas_sc: 'monagas sc',
  zamora_fc: 'zamora fc',
  portuguesa_fc: 'portuguesa',
  rayo_zuliano: 'rayo zuliano',
  trujillanos_fc: 'trujillanos',
};

// Explicit Portuguese Wikipedia article titles for clubs whose names are ambiguous or hard to auto-search
const WIKI_TITLE_OVERRIDES: Record<string, string> = {
  inter: 'Football Club Internazionale Milano',
  barcelona: 'Futbol Club Barcelona',
  fluminense: 'Fluminense Football Club',
  fluminense_pi: 'Fluminense Esporte Clube',
  botafogo: 'Botafogo de Futebol e Regatas',
  botafogo_sp: 'Botafogo Futebol Clube (Ribeirão Preto)',
  botafogo_pb: 'Botafogo Futebol Clube (João Pessoa)',
  portuguesa: 'Associação Portuguesa de Desportos',
  portuguesa_rj: 'Associação Atlética Portuguesa (Rio de Janeiro)',
  sampaio_correa: 'Sampaio Corrêa Futebol Clube',
  sampaio_correa_rj: 'Sampaio Corrêa Futebol e Esporte',
  santa_cruz: 'Santa Cruz Futebol Clube',
  santa_cruz_rn: 'Santa Cruz Futebol Clube (Rio Grande do Norte)',
  operario_pr: 'Operário Ferroviário Esporte Clube',
  operario_ms: 'Operário Futebol Clube (Mato Grosso do Sul)',
  operario_vg: 'Clube Esportivo Operário Várzea-Grandense',
  rio_branco_es: 'Rio Branco Atlético Clube',
  rio_branco_pr: 'Rio Branco Sport Club',
  rio_branco_ac: 'Rio Branco Football Club',
  nacional_am: 'Nacional Futebol Clube (Amazonas)',
  nacional_patos: 'Nacional Atlético Clube (Patos)',
  barcelona_ilheus: 'Barcelona Futebol Clube (Bahia)',
  ituano: 'Ituano Futebol Clube',
  brusque: 'Brusque Futebol Clube',
  floresta: 'Floresta Esporte Clube',
  caxias: 'Sociedade Esportiva e Recreativa Caxias do Sul',
  maringa: 'Maringá Futebol Clube',
  ferroviario: 'Ferroviário Atlético Clube (Ceará)',
  retro: 'Retrô Futebol Clube Brasil',
  parana: 'Paraná Clube',
  inter_limeira: 'Associação Atlética Internacional (Limeira)',
  santo_andre: 'Esporte Clube Santo André',
  ferroviaria: 'Associação Ferroviária de Esportes',
  villa_nova_mg: 'Villa Nova Atlético Clube',
  treze: 'Treze Futebol Clube',
  jacuipense: 'Esporte Clube Jacuipense',
  central: 'Central Sport Club',
  brasiliense: 'Brasiliense Futebol Clube',
  manauara: 'Manauara Esporte Clube',
  tuna_luso: 'Tuna Luso Brasileira',
  aguia_maraba: 'Águia de Marabá Futebol Clube',
  independencia_ac: 'Independência Futebol Clube',
  humaita: 'Sport Clube Humaitá',
  gas_rr: 'Grêmio Atlético Sampaio',
  trem_ap: 'Trem Desportivo Clube',
  maranhao: 'Maranhão Atlético Clube',
  imperatriz: 'Sociedade Imperatriz de Desportos',
  altos: 'Associação Atlética de Altos',
  parnahyba: 'Parnahyba Sport Club',
  tocantinopolis: 'Tocantinópolis Esporte Clube',
  iguatu: 'Associação Desportiva Iguatu',
  maracana_ce: 'Maracanã Esporte Clube',
  sousa: 'Sousa Esporte Clube',
  horizonte: 'Horizonte Futebol Clube',
  maguary: 'Associação Atlética Maguary',
  petrolina: 'Petrolina Social Futebol Clube',
  jequie: 'Associação Desportiva Jequié',
  sergipe: 'Club Sportivo Sergipe',
  lagarto: 'Lagarto Futebol Clube',
  penedense: 'Sport Club Penedense',
  aparecidense: 'Associação Atlética Aparecidense',
  goiania: 'Goiânia Esporte Clube',
  goiatuba: 'Goiatuba Esporte Clube',
  uniao_rondonopolis: 'União Esporte Clube',
  luverdense: 'Luverdense Esporte Clube',
  mixto: 'Mixto Esporte Clube',
  pouso_alegre: 'Pouso Alegre Futebol Clube',
  itabirito: 'Itabirito Futebol Clube',
  agua_santa: 'Esporte Clube Água Santa',
  monte_azul: 'Atlético Monte Azul',
  cascavel: 'Futebol Clube Cascavel',
  azuriz: 'Azuriz Futebol Clube',
  marcilio_dias: 'Clube Náutico Marcílio Dias',
  barra_sc: 'Barra Futebol Clube',
  brasil_pelotas: 'Grêmio Esportivo Brasil',
  sao_jose_rs: 'Esporte Clube São José',
  marica: 'Maricá Futebol Clube',
  ipatinga: 'Ipatinga Futebol Clube',
  betim: 'Betim Futebol',
  guarany_bage: 'Guarany Futebol Clube',
  monsoon: 'Monsoon Futebol Clube',
  pelotas: 'Esporte Clube Pelotas',
  andraus: 'Clube Andraus Brasil',
  sao_joseense: 'Independente Futebol São-Joseense',
  hercilio_luz: 'Hercílio Luz Futebol Clube',
  concordia_sc: 'Concórdia Atlético Clube',
  caravaggio: 'Caravaggio Futebol Clube',
  santa_catarina: 'Santa Catarina Clube',
  afogados: 'Afogados da Ingazeira Futebol Clube',
  decisao_pe: 'Decisão Futebol Clube',
  jaguar_pe: 'Associação Desportiva Jaguar',
  barbalha: 'Barbalha Futebol Clube',
  cariri: 'Cariri Football Club',
  tirol_ce: 'Centro de Formação de Atletas do Tirol',
  porto_ba: 'Porto Sport Club',
  colo_colo_ba: 'Colo-Colo de Futebol e Regatas',
  jacobina: 'Jacobina Esporte Clube',
  crac: 'Clube Recreativo e Atlético Catalano',
  castanhal: 'Castanhal Esporte Clube',
  independente_pa: 'Independente Atlético Clube',
  cameta: 'Cametá Sport Club',
  murici: 'Murici Futebol Clube',
  coruripe: 'Associação Atlética Coruripe',
  globo_rn: 'Globo Futebol Clube',
  potiguar_mossoro: 'Associação Cultural e Desportiva Potiguar',
  laguna_rn: 'SAF Laguna',
  campinense: 'Campinense Clube',
  serra_branca: 'Serra Branca Esporte Clube',
  moto_club: 'Moto Club de São Luís',
  iape: 'Instituto de Administração de Projetos Educacionais Futebol Clube',
  tuntum: 'Tuntum Esporte Clube',
  dorense: 'Dorense Futebol Clube',
  falcon_se: 'Falcon Futebol Clube',
  princesa_solimoes: 'Princesa do Solimões Esporte Clube',
  parintins: 'Parintins Futebol Clube',
  nova_mutum: 'Nova Mutum Esporte Clube',
  gama: 'Sociedade Esportiva do Gama',
  capital_df: 'Capital Clube de Futebol',
  real_brasilia: 'Real Brasília Futebol Clube',
  samambaia: 'Samambaia Futebol Clube',
  desportiva_es: 'Associação Desportiva Ferroviária Vale do Rio Doce',
  real_noroeste: 'Real Noroeste Capixaba Futebol Clube',
  porto_vitoria: 'Porto Vitória Futebol Clube',
  nova_venecia: 'Nova Venécia Futebol Clube',
  river_pi: 'Ríver Atlético Clube',
  dourados_ms: 'Dourados Atlético Clube',
  costa_rica_ms: 'Costa Rica Esporte Clube',
  ivinhema: 'Ivinhema Futebol Clube',
  galvez_ac: 'Galvez Esporte Clube',
  bangu: 'Bangu Atlético Clube',
  madureira: 'Madureira Esporte Clube',
  uberlandia: 'Uberlândia Esporte Clube',
  novo_hamburgo: 'Esporte Clube Novo Hamburgo',
  avenida_rs: 'Esporte Clube Avenida',
  bragantino_pa: 'Bragantino Clube do Pará',
  itabaiana: 'Associação Olímpica de Itabaiana',
  juazeirense: 'Sociedade Desportiva Juazeirense',
  cianorte: 'Cianorte Futebol Clube',
  democrata_gv: 'Esporte Clube Democrata',
  vitoria_es: 'Vitória Futebol Clube',
  ceilandia: 'Ceilândia Esporte Clube',
  sergipe_alt: 'Club Sportivo Sergipe',
  boavista_rj: 'Boavista Sport Club',
  manaus: 'Manaus Futebol Clube',
  sao_bernardo: 'São Bernardo Futebol Clube',
  anapolis: 'Anápolis Futebol Clube',
  // Argentina
  arsenal_sarandi: 'Arsenal Fútbol Club',
  excursionistas: 'Club Atlético Excursionistas',
  cipolletti: 'Club Cipolletti',
  san_martin_formosa: 'Club Sportivo General San Martín (Formosa)',
  // Paraguay
  deportivo_santani: 'Club Deportivo Santaní',
  general_caballero_jlm: 'Club General Caballero (Juan León Mallorquín)',
  sol_de_america: 'Club Sol de América',
  guairena: 'Guaireña Fútbol Club',
  deportivo_capiata: 'Club Deportivo Capiatá',
  atletico_tembetary: 'Club Atlético Tembetary',
  '12_de_junio_vh': 'Club 12 de Junio de Villa Hayes',
  '12_de_octubre': 'Club 12 de Octubre Football Club',
  '15_de_mayo_itape': 'Club 15 de Mayo (Itapé)',
  atlantida_sc: 'Atlántida Sport Club',
  benjamin_aceval: 'Club Sportivo Benjamín Aceval',
  encarnacion: 'Encarnación Fútbol Club',
  independiente_cg: 'Club Independiente (Campo Grande)',
  paraguari_ac: 'Paraguarí Athletic Club',
  resistencia: 'Resistencia Sport Club',
  sportivo_carapegua: 'Club Sportivo Carapeguá',
  sportivo_san_lorenzo: 'Club Sportivo San Lorenzo',
  rubio_nu: 'Club Rubio Ñu',
  cerro_porteno: 'Club Cerro Porteño',
  libertad: 'Club Libertad',
  nacional_py: 'Club Nacional (Paraguay)',
  guarani_py: 'Club Guaraní (Paraguay)',
  sportivo_luqueno: 'Club Sportivo Luqueño',
  sportivo_ameliano: 'Club Sportivo Ameliano',
  sportivo_trinidense: 'Club Sportivo Trinidense',
  '2_de_mayo': 'Club Sportivo 2 de Mayo',
  deportivo_recoleta: 'Club Deportivo Recoleta',
  // Bolivia
  san_juan_bolivia: 'Club San Juan (Bolivia)',
  // Chile
  cobreloa: 'Club de Deportes Cobreloa',
  san_luis_quillota: 'Club Deportivo San Luis de Quillota',
  // Colombia
  deportes_quindio: 'Deportes Quindío',
  real_cartagena: 'Real Cartagena Fútbol Club',
  // Ecuador
  atletico_fc_ecu: 'Atlético Fútbol Club (Ecuador)',
  '9_de_octubre': '9 de Octubre Fútbol Club',
  // Peru
  universidad_san_martin: 'Club Deportivo Universidad de San Martín de Porres',
  carlos_a_mannucci: 'Club Carlos A. Mannucci',
  // Uruguay
  plaza_colonia: 'Club Plaza Colonia de Deportes',
  rentistas: 'Club Atlético Rentistas',
  colon_uruguay: 'Colón Fútbol Club',
  river_plate_uruguay: 'Club Atlético River Plate (Uruguay)',
  fenix_uruguay: 'Centro Atlético Fénix',
  miramar_misiones: 'Club Sportivo Miramar Misiones',
  atenas_san_carlos: 'Club Atlético Atenas',
  bella_vista_uruguay: 'Club Atlético Bella Vista',
  tacuarembo: 'Tacuarembó Fútbol Club',
  la_luz: 'La Luz Fútbol Club',
  oriental_la_paz: 'Club Oriental de Football',
  huracan_uruguay: 'Huracán Football Club (Uruguay)',
  paysandu_fc: 'Paysandú Fútbol Club',
  sportivo_bella_italia: 'Club Sportivo Bella Italia',
  // Venezuela
  ucv_fc: 'Universidad Central de Venezuela Fútbol Club',
  estudiantes_merida: 'Estudiantes de Mérida Fútbol Club',
  barquisimeto_sc: 'Barquisimeto Sport Club',
};

interface EspnTeam {
  id: string;
  name: string;
  shortDisplayName: string;
  displayName: string;
  logo: string;
  league: string;
}

async function fetchEspnTeams(): Promise<EspnTeam[]> {
  const slugs = [
    'bra.1',
    'bra.2',
    'bra.copa_do_brazil',
    'bra.camp.paulista',
    'bra.camp.carioca',
    'bra.camp.mineiro',
    'bra.camp.gaucho',
    'bra.copa_do_nordeste',
    'eng.1',
    'esp.1',
    'ita.1',
    'ger.1',
    'fra.1',
    'arg.1',
    'arg.2',
    'par.1',
    'conmebol.libertadores',
    'conmebol.sudamericana',
    'bol.1',
    'chi.1',
    'col.1',
    'ecu.1',
    'per.1',
    'uru.1',
    'ven.1',
  ];
  const seen = new Set<string>();
  const out: EspnTeam[] = [];
  for (const s of slugs) {
    try {
      const r = await fetch(`https://site.api.espn.com/apis/site/v2/sports/soccer/${s}/teams?limit=200`);
      if (!r.ok) {
        console.warn(`ESPN ${s} HTTP ${r.status}`);
        continue;
      }
      const j = (await r.json()) as any;
      for (const item of j?.sports?.[0]?.leagues?.[0]?.teams || []) {
        const t = item.team;
        if (!t || seen.has(t.id)) continue;
        const logo = t.logos?.[0]?.href || '';
        if (!logo) continue;
        seen.add(t.id);
        out.push({
          id: t.id,
          name: t.name || '',
          shortDisplayName: t.shortDisplayName || '',
          displayName: t.displayName || '',
          logo,
          league: s,
        });
      }
    } catch {
      // skip
    }
  }
  return out;
}

function matchEspn(club: Club, teams: EspnTeam[]): EspnTeam | undefined {
  const countryLeagueMap: Record<string, string[]> = {
    Brasil: [],
    Argentina: ['arg.1', 'arg.2'],
    Paraguai: ['par.1'],
    Bolívia: ['bol.1'],
    Chile: ['chi.1'],
    Colômbia: ['col.1'],
    Equador: ['ecu.1'],
    Peru: ['per.1'],
    Uruguai: ['uru.1'],
    Venezuela: ['ven.1'],
  };
  const pool =
    club.country === 'Brasil'
      ? teams.filter((t) => t.league.startsWith('bra.'))
      : club.country in countryLeagueMap
      ? teams.filter(
          (t) =>
            countryLeagueMap[club.country].includes(t.league) ||
            t.league.startsWith('conmebol.')
        )
      : teams.filter((t) => ['eng.1', 'esp.1', 'ita.1', 'ger.1', 'fra.1'].includes(t.league));

  const override = ESPN_EXACT_NAME_MAP[club.id];
  if (override) {
    const o = norm(override);
    const hit = pool.find(
      (t) => norm(t.displayName) === o || norm(t.name) === o || norm(t.shortDisplayName) === o
    );
    if (hit) return hit;
  }

  // Strict exact match first (preserving -SP/-RJ/-MG/-RN/-PB/-BA suffixes!)
  const candidates = [norm(club.shortName), norm(club.name)];
  let hit = pool.find((t) =>
    candidates.some(
      (c) => c.length >= 3 && (norm(t.displayName) === c || norm(t.name) === c || norm(t.shortDisplayName) === c)
    )
  );
  if (hit) return hit;

  // Reject bare matches for clubs known to have state-name collisions
  const ambiguous = new Set([
    'botafogo_sp',
    'botafogo_pb',
    'portuguesa_rj',
    'sampaio_correa_rj',
    'santa_cruz_rn',
    'fluminense_pi',
    'barcelona_ilheus',
    'operario_ms',
    'operario_vg',
    'rio_branco_pr',
    'rio_branco_ac',
    'nacional_am',
    'nacional_patos',
    'atletico_alagoinhas',
    'america_rn',
    'america_mg',
    'atletico_go',
    'atletico_mg',
    'villa_nova_mg',
    'bragantino_pa',
  ]);
  if (ambiguous.has(club.id)) return undefined;

  const bare = norm(club.shortName.replace(/-[A-Z]{2}$/, ''));
  if (bare.length >= 5) {
    hit = pool.find(
      (t) =>
        norm(t.displayName) === bare ||
        norm(t.name) === bare ||
        norm(t.shortDisplayName) === bare
    );
    if (hit) return hit;
  }
  return undefined;
}

const BAD_IMG_WORDS = /(estadio|stadium|arena|torcida|mapa|map|flag|bandeira|commons-logo|ambox|disambig|question|edit-clear|stub|soccer\.svg|football\.svg|pictogram|jersey|kit_|shirt|camisa|uniform|prefeitura|coat_of_arms_of|brasao_d[eo]_municipio|silhueta|star_full|gold_medal|trophy|medal|cup_icon|arrow|crystal|increase|decrease|steady|c_puzzle)/i;
const GOOD_CREST_WORDS = /(escudo|logo|crest|emblem|simbolo|wappen|brand|sigla|badge|shield|club|futebol|esporte|atletico|fc|ec|ac|sc)/i;

const isBadImageUrl = (url: string) => {
  try {
    const pathname = new URL(url).pathname;
    const filename = pathname.split('/').pop() || pathname;
    return BAD_IMG_WORDS.test(decodeURIComponent(filename));
  } catch {
    return false;
  }
};

async function fetchWikiCrestUrl(club: Club): Promise<string | null> {
  const title = WIKI_TITLE_OVERRIDES[club.id] || club.name;
  const enc = encodeURIComponent(title);

  // 1) Try exact page summary thumbnail first
  const tryLang = async (lang: 'pt' | 'es' | 'en'): Promise<string | null> => {
    try {
      const api = `https://${lang}.wikipedia.org/w/api.php?action=query&titles=${enc}&prop=pageimages|images&pithumbsize=220&imlimit=20&redirects=1&format=json`;
      const r = await fetch(api, { headers: { 'User-Agent': UA } });
      if (!r.ok) return null;
      const j = (await r.json()) as any;
      const pages = Object.values(j?.query?.pages || {}) as any[];
      const page = pages[0];
      if (!page || page.missing !== undefined) return null;

      // Prefer explicit crest image from page.images if its name strongly matches
      const imgList: string[] = (page.images || []).map((x: any) => x.title as string).filter(Boolean);
      const thumb: string | undefined = page.thumbnail?.source;
      if (thumb && !isBadImageUrl(thumb)) {
        return thumb;
      }

      // Score candidate images in the article
      const scored = imgList
        .filter((t) => /\.(png|svg|webp|jpg|jpeg)$/i.test(t) && !BAD_IMG_WORDS.test(t))
        .map((t) => {
          let score = 0;
          if (/escudo|logo|crest|emblem|simbolo|badge/i.test(t)) score += 10;
          if (/\.svg$/i.test(t)) score += 4;
          if (/\.png$/i.test(t)) score += 3;
          const base = norm(club.shortName.replace(/-[A-Z]{2}$/, ''));
          if (base.length >= 4 && norm(t).includes(base)) score += 6;
          if (GOOD_CREST_WORDS.test(t)) score += 2;
          return { t, score };
        })
        .filter((x) => x.score >= 5)
        .sort((a, b) => b.score - a.score);

      for (const cand of scored.slice(0, 3)) {
        const infoUrl = `https://${lang}.wikipedia.org/w/api.php?action=query&titles=${encodeURIComponent(cand.t)}&prop=imageinfo&iiprop=url|mime&iiurlwidth=220&format=json`;
        const ir = await fetch(infoUrl, { headers: { 'User-Agent': UA } });
        if (!ir.ok) continue;
        const ij = (await ir.json()) as any;
        const ip = Object.values(ij?.query?.pages || {})[0] as any;
        const ii = ip?.imageinfo?.[0];
        const url = ii?.thumburl || ii?.url;
        if (url && !isBadImageUrl(url)) return url;
      }
    } catch {
      return null;
    }
    return null;
  };

  const hispanicCountries = new Set(['Argentina', 'Paraguai', 'Bolívia', 'Chile', 'Colômbia', 'Equador', 'Peru', 'Uruguai', 'Venezuela']);
  const langs: ('es' | 'pt' | 'en')[] =
    hispanicCountries.has(club.country)
      ? ['es', 'en', 'pt']
      : ['pt', 'en'];
  for (const lang of langs) {
    const found = await tryLang(lang);
    if (found) return found;
  }

  // Fallback: Wikipedia search on preferred language for exact club name + city/country
  const searchLang = hispanicCountries.has(club.country) ? 'es' : 'pt';
  try {
    const q = encodeURIComponent(`${club.name} ${club.state || club.city}`);
    const sr = await fetch(
      `https://${searchLang}.wikipedia.org/w/api.php?action=query&list=search&srsearch=${q}&srlimit=3&format=json`,
      { headers: { 'User-Agent': UA } }
    );
    if (sr.ok) {
      const sj = (await sr.json()) as any;
      for (const hit of sj?.query?.search || []) {
        const t = encodeURIComponent(hit.title);
        const r = await fetch(
          `https://${searchLang}.wikipedia.org/w/api.php?action=query&titles=${t}&prop=pageimages&pithumbsize=220&redirects=1&format=json`,
          { headers: { 'User-Agent': UA } }
        );
        if (!r.ok) continue;
        const j = (await r.json()) as any;
        const p = Object.values(j?.query?.pages || {})[0] as any;
        const thumb = p?.thumbnail?.source;
        if (thumb && !isBadImageUrl(thumb)) {
          return thumb;
        }
      }
    }
  } catch {
    // ignore
  }

  return null;
}

let loggedErr = 0;
async function downloadAndResizePng(url: string, destPath: string): Promise<boolean> {
  try {
    const isWiki = /wiki(media|pedia)\.org/i.test(url);
    const r = await fetch(url, isWiki ? { headers: { 'User-Agent': UA } } : undefined);
    if (!r.ok) {
      if (loggedErr++ < 10) console.warn(`DL HTTP ${r.status} for ${url}`);
      return false;
    }
    const buf = Buffer.from(await r.arrayBuffer());
    if (buf.length < 400) {
      if (loggedErr++ < 10) console.warn(`DL too small (${buf.length}B) for ${url}`);
      return false;
    }

    // Validate image magic bytes (PNG, JPEG, WEBP, GIF, or reject HTML/SVG error pages)
    const isPng = buf[0] === 0x89 && buf[1] === 0x50 && buf[2] === 0x4e && buf[3] === 0x47;
    const isJpg = buf[0] === 0xff && buf[1] === 0xd8 && buf[2] === 0xff;
    const isWebp = buf.slice(0, 4).toString('ascii') === 'RIFF' && buf.slice(8, 12).toString('ascii') === 'WEBP';
    const isGif = buf.slice(0, 3).toString('ascii') === 'GIF';
    if (!isPng && !isJpg && !isWebp && !isGif) {
      if (loggedErr++ < 10) console.warn(`DL bad magic bytes for ${url}`);
      return false;
    }

    const ext = isPng ? '.png' : isJpg ? '.jpg' : isWebp ? '.webp' : '.gif';
    const tmpPath = `${destPath}.tmp${ext}`;
    fs.writeFileSync(tmpPath, buf);
    try {
      execFileSync('convert', [tmpPath, '-background', 'none', '-resize', '128x128>', '-gravity', 'center', '-extent', '128x128', destPath], {
        stdio: 'ignore',
      });
    } catch {
      fs.copyFileSync(tmpPath, destPath);
    } finally {
      if (fs.existsSync(tmpPath)) fs.unlinkSync(tmpPath);
    }
    return fs.existsSync(destPath) && fs.statSync(destPath).size > 200;
  } catch (e: any) {
    if (loggedErr++ < 10) console.warn(`DL err for ${url}: ${e?.message}`);
    return false;
  }
}

async function run() {
  const manifest: Record<string, string> = {};
  const missing: string[] = [];
  let cachedCount = 0;
  let espnCount = 0;
  let wikiCount = 0;
  let ldtCount = 0;

  const toFetch: Club[] = [];
  for (const club of INITIAL_CLUBS) {
    const dest = path.join(OUT_DIR, `${club.id}.png`);
    if (fs.existsSync(dest) && fs.statSync(dest).size > 400) {
      manifest[club.id] = 'cached';
      cachedCount++;
    } else {
      toFetch.push(club);
    }
  }
  console.log(`Already cached: ${cachedCount}. Remaining to fetch: ${toFetch.length}`);

  const needsWiki: Club[] = [];
  if (toFetch.length > 0) {
    const espnTeams = await fetchEspnTeams();
    console.log(`Loaded ${espnTeams.length} unique ESPN teams.`);
    for (const club of toFetch) {
      const dest = path.join(OUT_DIR, `${club.id}.png`);
      const hit = matchEspn(club, espnTeams);
      if (hit) {
        const ok = await downloadAndResizePng(hit.logo, dest);
        if (ok) {
          manifest[club.id] = 'espn';
          espnCount++;
          continue;
        }
      }
      needsWiki.push(club);
    }
  }

  console.log(`Trying Wikipedia + logodetimes for ${needsWiki.length} remaining clubs...`);
  const concurrency = 4;
  for (let i = 0; i < needsWiki.length; i += concurrency) {
    const batch = needsWiki.slice(i, i + concurrency);
    await Promise.all(
      batch.map(async (club) => {
        const dest = path.join(OUT_DIR, `${club.id}.png`);
        // 1) Wikipedia raster PNG thumbnail
        const url = await fetchWikiCrestUrl(club);
        if (url && (await downloadAndResizePng(url, dest))) {
          manifest[club.id] = 'wiki';
          wikiCount++;
          return;
        }
        // 2) Fallback: logodetimes.com slug variants
        const slugBase = club.shortName
          .toLowerCase()
          .normalize('NFD')
          .replace(/[\u0300-\u036f]/g, '')
          .replace(/[^a-z0-9]+/g, '-')
          .replace(/^-|-$/g, '');
        const slugState = club.state ? `${slugBase.replace(new RegExp(`-${club.state.toLowerCase()}$`), '')}-${club.state.toLowerCase()}` : slugBase;
        for (const sl of Array.from(new Set([slugBase, slugState, slugBase.replace(/-/g, '')]))) {
          if (await downloadAndResizePng(`https://logodetimes.com/wp-content/uploads/${sl}.png`, dest)) {
            manifest[club.id] = 'logodetimes';
            ldtCount++;
            return;
          }
        }
        missing.push(`${club.id} (${club.shortName} - ${club.state || club.country})`);
      })
    );
    await new Promise((res) => setTimeout(res, 120));
  }

  console.log(`DONE! Cached: ${cachedCount} | ESPN: ${espnCount} | Wikipedia: ${wikiCount} | LogoDeTimes: ${ldtCount} | Missing: ${missing.length}`);
  if (missing.length > 0) {
    console.log('Missing clubs:');
    missing.forEach((m) => console.log('  -', m));
  }

  const manifestPath = path.resolve(process.cwd(), 'src/data/crestManifest.ts');
  const ids = Object.keys(manifest).sort();
  fs.writeFileSync(
    manifestPath,
    `// Auto-generated verified real raster PNG crest manifest (${ids.length}/${INITIAL_CLUBS.length} clubs)\nexport const REAL_CREST_IDS = new Set<string>(${JSON.stringify(ids, null, 2)});\n`
  );
}

run().catch((e) => {
  console.error(e);
  process.exit(1);
});
