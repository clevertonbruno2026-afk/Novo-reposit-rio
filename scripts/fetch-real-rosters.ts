import fs from 'fs';
import path from 'path';
import { INITIAL_CLUBS } from '../src/data/clubs';
import { REAL_ROSTERS_2027 } from '../src/data/realRosters2027';
import { Club, PositionCode } from '../src/types/fm';

const norm = (s: string) =>
  s
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9]/g, '');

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
  man_utd: 'manchester united',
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
  atletico_madrid: 'atletico madrid',
  milan: 'ac milan',
  juventus: 'juventus',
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

const COUNTRY_PT: Record<string, string> = {
  Brazil: 'Brasil',
  Argentina: 'Argentina',
  Uruguay: 'Uruguai',
  Colombia: 'Colômbia',
  Chile: 'Chile',
  Paraguay: 'Paraguai',
  Ecuador: 'Equador',
  Venezuela: 'Venezuela',
  Peru: 'Peru',
  Bolivia: 'Bolívia',
  Portugal: 'Portugal',
  Spain: 'Espanha',
  England: 'Inglaterra',
  France: 'França',
  Germany: 'Alemanha',
  Italy: 'Itália',
  Netherlands: 'Holanda',
  Belgium: 'Bélgica',
  Croatia: 'Croácia',
  Norway: 'Noruega',
  Sweden: 'Suécia',
  Denmark: 'Dinamarca',
  Switzerland: 'Suíça',
  Austria: 'Áustria',
  Poland: 'Polônia',
  Ukraine: 'Ucrânia',
  Serbia: 'Sérvia',
  Scotland: 'Escócia',
  'Northern Ireland': 'Irlanda do Norte',
  Wales: 'País de Gales',
  Ireland: 'Irlanda',
  Hungary: 'Hungria',
  Turkey: 'Turquia',
  'Türkiye': 'Turquia',
  Russia: 'Rússia',
  Greece: 'Grécia',
  'Czech Republic': 'República Tcheca',
  Slovakia: 'Eslováquia',
  Slovenia: 'Eslovênia',
  Georgia: 'Geórgia',
  Morocco: 'Marrocos',
  Senegal: 'Senegal',
  Nigeria: 'Nigéria',
  Cameroon: 'Camarões',
  Ghana: 'Gana',
  Algeria: 'Argélia',
  Egypt: 'Egito',
  'Ivory Coast': 'Costa do Marfim',
  "Cote d'Ivoire": 'Costa do Marfim',
  Angola: 'Angola',
  'DR Congo': 'RD Congo',
  Mali: 'Mali',
  Guinea: 'Guiné',
  Gabon: 'Gabão',
  'South Africa': 'África do Sul',
  Japan: 'Japão',
  'South Korea': 'Coreia do Sul',
  Australia: 'Austrália',
  'United States': 'EUA',
  USA: 'EUA',
  Canada: 'Canadá',
  Mexico: 'México',
  Uzbekistan: 'Uzbequistão',
  'Cape Verde': 'Cabo Verde',
  Mozambique: 'Moçambique',
  Panama: 'Panamá',
  'Costa Rica': 'Costa Rica',
  Honduras: 'Honduras',
  Jamaica: 'Jamaica',
  Armenia: 'Armênia',
  Romania: 'Romênia',
  Iceland: 'Islândia',
  Finland: 'Finlândia',
  Albania: 'Albânia',
  Montenegro: 'Montenegro',
  'Bosnia and Herzegovina': 'Bósnia',
};

interface EspnTeam {
  id: string;
  name: string;
  shortDisplayName: string;
  displayName: string;
  league: string;
}

const LEAGUES_ORDER = [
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
  'bol.1',
  'chi.1',
  'col.1',
  'ecu.1',
  'per.1',
  'uru.1',
  'ven.1',
  'conmebol.libertadores',
  'conmebol.sudamericana',
];

async function loadEspnTeams(): Promise<EspnTeam[]> {
  const out: EspnTeam[] = [];
  const seenKey = new Set<string>();
  for (const s of LEAGUES_ORDER) {
    try {
      const r = await fetch(`https://site.api.espn.com/apis/site/v2/sports/soccer/${s}/teams?limit=200`);
      if (!r.ok) {
        console.warn(`ESPN ${s} HTTP ${r.status}`);
        continue;
      }
      const j = (await r.json()) as any;
      for (const item of j?.sports?.[0]?.leagues?.[0]?.teams || []) {
        const t = item.team;
        if (!t) continue;
        const key = `${s}:${t.id}`;
        if (seenKey.has(key)) continue;
        seenKey.add(key);
        out.push({
          id: String(t.id),
          name: t.name || '',
          shortDisplayName: t.shortDisplayName || '',
          displayName: t.displayName || '',
          league: s,
        });
      }
    } catch {
      // skip
    }
  }
  return out;
}

function matchEspn(club: Club, teams: EspnTeam[]): EspnTeam[] {
  const countryLeagueMap: Record<string, string[]> = {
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
  const matches: EspnTeam[] = [];
  if (override) {
    const o = norm(override);
    for (const t of pool) {
      if (norm(t.displayName) === o || norm(t.name) === o || norm(t.shortDisplayName) === o) {
        matches.push(t);
      }
    }
    if (matches.length > 0) return matches;
  }

  const candidates = [norm(club.shortName), norm(club.name)];
  for (const t of pool) {
    if (
      candidates.some(
        (c) => c.length >= 3 && (norm(t.displayName) === c || norm(t.name) === c || norm(t.shortDisplayName) === c)
      )
    ) {
      matches.push(t);
    }
  }
  if (matches.length > 0) return matches;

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
  if (ambiguous.has(club.id)) return [];

  const bare = norm(club.shortName.replace(/-[A-Z]{2}$/, ''));
  if (bare.length >= 5) {
    for (const t of pool) {
      if (norm(t.displayName) === bare || norm(t.name) === bare || norm(t.shortDisplayName) === bare) {
        matches.push(t);
      }
    }
  }
  return matches;
}

// Specific position mapping helper (alternating realistic sub-roles within G/D/M/F when ESPN only provides broad bucket)
function assignDetailedPositions(
  rawAthletes: Array<{
    name: string;
    jersey: number;
    broadPos: 'G' | 'D' | 'M' | 'F';
    age: number;
    nat: string;
  }>
): Array<[string, number, PositionCode, number, string]> {
  let dIdx = 0;
  let mIdx = 0;
  let fIdx = 0;
  const dCycle: PositionCode[] = ['ZAG', 'ZAG', 'LE', 'LD', 'ZAG', 'LD', 'LE', 'ZAG'];
  const mCycle: PositionCode[] = ['VOL', 'MC', 'MEI', 'MC', 'VOL', 'MEI', 'MC', 'VOL'];
  const fCycle: PositionCode[] = ['ATA', 'PE', 'PD', 'ATA', 'PD', 'PE', 'ATA'];

  return rawAthletes.map((a) => {
    let pos: PositionCode = 'MC';
    if (a.broadPos === 'G') pos = 'GOL';
    else if (a.broadPos === 'D') pos = dCycle[dIdx++ % dCycle.length];
    else if (a.broadPos === 'M') pos = mCycle[mIdx++ % mCycle.length];
    else if (a.broadPos === 'F') pos = fCycle[fIdx++ % fCycle.length];
    return [a.name, a.jersey, pos, a.age, a.nat];
  });
}

async function fetchClubRoster(matches: EspnTeam[], maxPlayers: number) {
  for (const t of matches) {
    const urls = [
      `https://site.api.espn.com/apis/site/v2/sports/soccer/${t.league}/teams/${t.id}?enable=roster`,
      `https://site.api.espn.com/apis/site/v2/sports/soccer/${t.league}/teams/${t.id}/roster`,
    ];
    for (const url of urls) {
      try {
        const r = await fetch(url);
        if (!r.ok) continue;
        const j = (await r.json()) as any;
        const athletes = (j?.team?.athletes || j?.athletes || []) as any[];
        if (!Array.isArray(athletes) || athletes.length < 11) continue;

        const cleaned = athletes
          .map((a) => {
            const rawName = String(a?.displayName || a?.fullName || '').trim();
            if (!rawName || rawName.length < 2) return null;
            const abbr = String(a?.position?.abbreviation || 'M').toUpperCase();
            const broadPos: 'G' | 'D' | 'M' | 'F' =
              abbr.startsWith('G') ? 'G' : abbr.startsWith('D') ? 'D' : abbr.startsWith('F') || abbr.startsWith('S') ? 'F' : 'M';
            const jerseyRaw = parseInt(String(a?.jersey || '0'), 10);
            const jersey = Number.isFinite(jerseyRaw) && jerseyRaw >= 1 && jerseyRaw <= 99 ? jerseyRaw : 99;
            const ageRaw = parseInt(String(a?.age || '0'), 10);
            const age = Number.isFinite(ageRaw) && ageRaw >= 16 && ageRaw <= 46 ? ageRaw : 24;
            const rawNat = String(a?.citizenship || a?.flag?.alt || 'Brazil').trim();
            const nat = COUNTRY_PT[rawNat] || rawNat || 'Brasil';
            return { name: rawName, jersey, broadPos, age, nat };
          })
          .filter((x): x is NonNullable<typeof x> => Boolean(x));

        // Deduplicate by normalized name
        const seen = new Set<string>();
        const unique = cleaned.filter((x) => {
          const k = norm(x.name);
          if (seen.has(k)) return false;
          seen.add(k);
          return true;
        });

        if (unique.length < 12) continue;

        // Prioritize genuine first-team squad: lower shirt numbers (1-25) including elite teenagers like Yamal/Cubarsí
        const scorePlayer = (p: (typeof unique)[number]) => {
          let sc = 0;
          if (p.jersey >= 1 && p.jersey <= 11) sc += 50;
          else if (p.jersey <= 25) sc += 44;
          else if (p.jersey <= 35) sc += 26;
          else if (p.jersey <= 45) sc += 18;
          else sc += 4;
          if (p.age >= 17 && p.age <= 35) sc += 12;
          return sc;
        };

        const gks = unique.filter((p) => p.broadPos === 'G').sort((a, b) => scorePlayer(b) - scorePlayer(a));
        const defs = unique.filter((p) => p.broadPos === 'D').sort((a, b) => scorePlayer(b) - scorePlayer(a));
        const mids = unique.filter((p) => p.broadPos === 'M').sort((a, b) => scorePlayer(b) - scorePlayer(a));
        const fwds = unique.filter((p) => p.broadPos === 'F').sort((a, b) => scorePlayer(b) - scorePlayer(a));

        if (gks.length < 1 || defs.length < 3 || mids.length < 3 || fwds.length < 2) continue;

        const targetG = Math.min(gks.length, maxPlayers >= 22 ? 3 : 2);
        const targetD = Math.min(defs.length, maxPlayers >= 22 ? 8 : maxPlayers >= 18 ? 6 : 5);
        const targetM = Math.min(mids.length, maxPlayers >= 22 ? 7 : maxPlayers >= 18 ? 6 : 5);
        const targetF = Math.min(fwds.length, maxPlayers >= 22 ? 6 : maxPlayers >= 18 ? 5 : 4);

        const selected = [
          ...gks.slice(0, targetG),
          ...defs.slice(0, targetD),
          ...mids.slice(0, targetM),
          ...fwds.slice(0, targetF),
        ];

        // Top up if under maxPlayers
        if (selected.length < maxPlayers) {
          const pickedSet = new Set(selected.map((p) => norm(p.name)));
          const extras = unique
            .filter((p) => !pickedSet.has(norm(p.name)) && p.broadPos !== 'G')
            .sort((a, b) => scorePlayer(b) - scorePlayer(a));
          selected.push(...extras.slice(0, maxPlayers - selected.length));
        }

        // Fix jersey numbers if duplicate or 99
        const usedJ = new Set<number>();
        let nextJ = 1;
        for (const p of selected) {
          if (p.jersey === 99 || usedJ.has(p.jersey)) {
            while (usedJ.has(nextJ)) nextJ++;
            p.jersey = nextJ;
          }
          usedJ.add(p.jersey);
        }

        return {
          source: `${t.league}:${t.id}`,
          players: assignDetailedPositions(selected),
        };
      } catch {
        // try next
      }
    }
  }
  return null;
}

async function run() {
  console.log('Loading ESPN team index...');
  const teams = await loadEspnTeams();
  console.log(`Loaded ${teams.length} ESPN team entries across ${LEAGUES_ORDER.length} leagues.`);

  const out: Record<string, Array<[string, number, PositionCode, number, string]>> = {
    ...REAL_ROSTERS_2027,
  };
  const matchedSources: Record<string, string> = {};
  let totalPlayers = 0;

  const onlyMissing = process.argv.includes('--missing-only');
  const clubsToFetch = onlyMissing ? INITIAL_CLUBS.filter((c) => !out[c.id]) : INITIAL_CLUBS;
  console.log(`Fetching rosters for ${clubsToFetch.length} clubs (${Object.keys(out).length} already present)...`);
  const concurrency = 6;
  for (let i = 0; i < clubsToFetch.length; i += concurrency) {
    const batch = clubsToFetch.slice(i, i + concurrency);
    await Promise.all(
      batch.map(async (club) => {
        const matches = matchEspn(club, teams);
        if (matches.length === 0) return;
        const maxPlayers =
          club.reputation >= 72 || club.country !== 'Brasil'
            ? club.leagueId === 'argentina_nacional' ||
              club.leagueId === 'paraguay_intermedia' ||
              club.leagueId === 'uruguay_segunda'
              ? 18
              : 24
            : club.leagueId === 'serie_b' || club.leagueId === 'serie_c'
            ? 16
            : 14;
        const res = await fetchClubRoster(matches, maxPlayers);
        if (res && res.players.length >= 12) {
          out[club.id] = res.players;
          matchedSources[club.id] = res.source;
          totalPlayers += res.players.length;
        }
      })
    );
  }

  const fetchedIds = Object.keys(out).sort();
  console.log(`REAL Dec 2026 / 2027 rosters total: ${fetchedIds.length} / ${INITIAL_CLUBS.length} clubs (+${totalPlayers} newly fetched players)!`);

  // Report coverage for top divisions
  for (const lg of [
    'brasileirao',
    'serie_b',
    'serie_c',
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
    'europa_elite',
  ]) {
    const all = INITIAL_CLUBS.filter((c) => c.leagueId === lg);
    const hit = all.filter((c) => Boolean(out[c.id]));
    const miss = all.filter((c) => !out[c.id]).map((c) => c.id);
    console.log(`  ${lg}: ${hit.length}/${all.length}${miss.length ? ` (miss: ${miss.join(', ')})` : ''}`);
  }

  const dest = path.resolve('src/data/realRosters2027.ts');
  const fileContent = `import { PositionCode } from '../types/fm';

// Real 2026/2027 club rosters sourced from official ESPN team feeds (updated Dec 2026).
// Tuple format: [name, number, fallbackPosition, age, nationality]
export type RealRosterTuple = [string, number, PositionCode, number, string];

export const REAL_ROSTERS_2027: Record<string, RealRosterTuple[]> = ${JSON.stringify(out, null, 2)};
`;
  fs.writeFileSync(dest, fileContent);
  console.log(`Saved ${dest} (${(fs.statSync(dest).size / 1024).toFixed(1)} KB)`);
}

run().catch((e) => {
  console.error(e);
  process.exit(1);
});
