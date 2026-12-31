import React, { useMemo, useState } from 'react';
import { INITIAL_CLUBS, LEAGUES, STATE_COMPETITIONS } from '../data/clubs';
import { Club, ContinentId, LeagueId, ManagerProfile } from '../types/fm';
import { formatMoney } from '../engine/attributes';
import { ALL_DATABASE_COUNTRIES, DEFAULT_ACTIVE_COUNTRIES } from '../engine/season';
import { ClubCrest } from './ClubCrest';
import { PM27_LOGO_SRC } from './SplashIntro';
import {
  ArrowLeft,
  ArrowRight,
  Check,
  Globe,
  Play,
  RotateCcw,
  Search,
  Shield,
  Trash2,
  Trophy,
  UserCheck,
  X,
} from 'lucide-react';

interface CareerSetupProps {
  hasSavedCareer: boolean;
  savedClubId?: string;
  savedClubName?: string;
  savedManagerName?: string;
  savedDate?: string;
  savedSeasonYear?: number;
  onContinueCareer: () => void;
  onDeleteSavedCareer: () => void;
  onStartCareer: (
    managerName: string,
    nationality: string,
    style: ManagerProfile['style'],
    clubId: string,
    config?: { activeContinents: ContinentId[]; activeCountries: string[] }
  ) => void;
}

type SetupMode = 'home' | 'setup';
type SetupStep = 'club' | 'manager' | 'database';
type ContinentFilter = 'all' | ContinentId;
type ClubSort = 'reputation' | 'budget' | 'name';

const STYLE_OPTIONS: { id: ManagerProfile['style']; summary: string }[] = [
  {
    id: 'Gegenpress',
    summary: 'Pressão alta imediata após perda da bola e transições verticais.',
  },
  {
    id: 'Posse de Bola',
    summary: 'Saída apoiada, linhas próximas e controle territorial pelo passe curto.',
  },
  {
    id: 'Contra-Ataque',
    summary: 'Bloco organizado, proteção do corredor central e ataques rápidos.',
  },
  {
    id: 'Equilibrado',
    summary: 'Adaptação tática conforme o adversário e o momento da partida.',
  },
];

const NATIONALITIES = [
  'Brasil',
  'Portugal',
  'Argentina',
  'Uruguai',
  'Paraguai',
  'Chile',
  'Colômbia',
  'Equador',
  'Peru',
  'Bolívia',
  'Venezuela',
  'Espanha',
  'Inglaterra',
  'Itália',
  'França',
  'Alemanha',
];

const CLUB_BY_ID: Record<string, Club> = Object.fromEntries(INITIAL_CLUBS.map((c) => [c.id, c]));

const CountryFlag: React.FC<{ country: string; size?: 'sm' | 'md' }> = ({
  country,
  size = 'sm',
}) => {
  const cls =
    size === 'md'
      ? 'w-6 h-4 rounded-[2px] shrink-0 overflow-hidden border border-white/15'
      : 'w-[18px] h-[12px] rounded-[2px] shrink-0 overflow-hidden border border-white/15';

  switch (country) {
    case 'Brasil':
      return (
        <svg viewBox="0 0 24 16" className={cls} aria-hidden="true">
          <rect width="24" height="16" fill="#009c3b" />
          <polygon points="12,2 21,8 12,14 3,8" fill="#ffdf00" />
          <circle cx="12" cy="8" r="3.4" fill="#002776" />
        </svg>
      );
    case 'Argentina':
      return (
        <svg viewBox="0 0 24 16" className={cls} aria-hidden="true">
          <rect width="24" height="5.33" fill="#74acdf" />
          <rect y="5.33" width="24" height="5.34" fill="#ffffff" />
          <rect y="10.67" width="24" height="5.33" fill="#74acdf" />
          <circle cx="12" cy="8" r="1.8" fill="#f6b40e" />
        </svg>
      );
    case 'Uruguai':
      return (
        <svg viewBox="0 0 24 16" className={cls} aria-hidden="true">
          <rect width="24" height="16" fill="#ffffff" />
          <rect y="2" width="24" height="2" fill="#0038a8" />
          <rect y="6" width="24" height="2" fill="#0038a8" />
          <rect y="10" width="24" height="2" fill="#0038a8" />
          <rect y="14" width="24" height="2" fill="#0038a8" />
          <rect width="9" height="8" fill="#ffffff" />
          <circle cx="4.5" cy="4" r="2" fill="#fcd116" />
        </svg>
      );
    case 'Paraguai':
      return (
        <svg viewBox="0 0 24 16" className={cls} aria-hidden="true">
          <rect width="24" height="5.33" fill="#d52b1e" />
          <rect y="5.33" width="24" height="5.34" fill="#ffffff" />
          <rect y="10.67" width="24" height="5.33" fill="#0038a8" />
          <circle cx="12" cy="8" r="1.5" fill="#facc15" />
        </svg>
      );
    case 'Chile':
      return (
        <svg viewBox="0 0 24 16" className={cls} aria-hidden="true">
          <rect width="24" height="8" fill="#ffffff" />
          <rect y="8" width="24" height="8" fill="#d52b1e" />
          <rect width="8" height="8" fill="#0039a6" />
          <circle cx="4" cy="4" r="1.5" fill="#ffffff" />
        </svg>
      );
    case 'Colômbia':
      return (
        <svg viewBox="0 0 24 16" className={cls} aria-hidden="true">
          <rect width="24" height="8" fill="#fcd116" />
          <rect y="8" width="24" height="4" fill="#003893" />
          <rect y="12" width="24" height="4" fill="#ce1126" />
        </svg>
      );
    case 'Equador':
      return (
        <svg viewBox="0 0 24 16" className={cls} aria-hidden="true">
          <rect width="24" height="8" fill="#ffdd00" />
          <rect y="8" width="24" height="4" fill="#034ea2" />
          <rect y="12" width="24" height="4" fill="#ed1c24" />
          <circle cx="12" cy="8" r="1.7" fill="#b45309" />
        </svg>
      );
    case 'Bolívia':
      return (
        <svg viewBox="0 0 24 16" className={cls} aria-hidden="true">
          <rect width="24" height="5.33" fill="#d52b1e" />
          <rect y="5.33" width="24" height="5.34" fill="#f9e300" />
          <rect y="10.67" width="24" height="5.33" fill="#007934" />
        </svg>
      );
    case 'Peru':
      return (
        <svg viewBox="0 0 24 16" className={cls} aria-hidden="true">
          <rect width="8" height="16" fill="#d91023" />
          <rect x="8" width="8" height="16" fill="#ffffff" />
          <rect x="16" width="8" height="16" fill="#d91023" />
        </svg>
      );
    case 'Venezuela':
      return (
        <svg viewBox="0 0 24 16" className={cls} aria-hidden="true">
          <rect width="24" height="5.33" fill="#fcd116" />
          <rect y="5.33" width="24" height="5.34" fill="#00247d" />
          <rect y="10.67" width="24" height="5.33" fill="#cf142b" />
          <path d="M8.5 8.8a3.8 3.8 0 0 1 7 0" stroke="#ffffff" strokeWidth="0.9" fill="none" />
        </svg>
      );
    case 'Inglaterra':
      return (
        <svg viewBox="0 0 24 16" className={cls} aria-hidden="true">
          <rect width="24" height="16" fill="#ffffff" />
          <rect x="10.2" width="3.6" height="16" fill="#cf142b" />
          <rect y="6.2" width="24" height="3.6" fill="#cf142b" />
        </svg>
      );
    case 'Espanha':
      return (
        <svg viewBox="0 0 24 16" className={cls} aria-hidden="true">
          <rect width="24" height="4" fill="#aa151b" />
          <rect y="4" width="24" height="8" fill="#f1bf00" />
          <rect y="12" width="24" height="4" fill="#aa151b" />
        </svg>
      );
    case 'Itália':
      return (
        <svg viewBox="0 0 24 16" className={cls} aria-hidden="true">
          <rect width="8" height="16" fill="#009246" />
          <rect x="8" width="8" height="16" fill="#ffffff" />
          <rect x="16" width="8" height="16" fill="#ce2b37" />
        </svg>
      );
    case 'Alemanha':
      return (
        <svg viewBox="0 0 24 16" className={cls} aria-hidden="true">
          <rect width="24" height="5.33" fill="#111111" />
          <rect y="5.33" width="24" height="5.34" fill="#dd0000" />
          <rect y="10.67" width="24" height="5.33" fill="#ffce00" />
        </svg>
      );
    case 'França':
      return (
        <svg viewBox="0 0 24 16" className={cls} aria-hidden="true">
          <rect width="8" height="16" fill="#0055a4" />
          <rect x="8" width="8" height="16" fill="#ffffff" />
          <rect x="16" width="8" height="16" fill="#ef4135" />
        </svg>
      );
    default:
      return (
        <span className={`${cls} inline-flex items-center justify-center bg-slate-800 text-[8px] font-bold text-slate-300`}>
          {country.slice(0, 2).toUpperCase()}
        </span>
      );
  }
};

function formatShortDate(iso?: string): string {
  if (!iso) return '';
  const parts = iso.split('-');
  if (parts.length !== 3) return iso;
  return `${parts[2]}/${parts[1]}/${parts[0]}`;
}

export const CareerSetup: React.FC<CareerSetupProps> = ({
  hasSavedCareer,
  savedClubId,
  savedClubName,
  savedManagerName,
  savedDate,
  savedSeasonYear,
  onContinueCareer,
  onDeleteSavedCareer,
  onStartCareer,
}) => {
  const [mode, setMode] = useState<SetupMode>('home');
  const [step, setStep] = useState<SetupStep>('club');
  const [confirmDelete, setConfirmDelete] = useState(false);

  const [continentFilter, setContinentFilter] = useState<ContinentFilter>('all');
  const [selectedCountry, setSelectedCountry] = useState<string>('Brasil');
  const [selectedLeague, setSelectedLeague] = useState<LeagueId>('brasileirao');
  const [selectedClubId, setSelectedClubId] = useState<string>('flamengo');

  const [clubQuery, setClubQuery] = useState('');
  const [stateFilter, setStateFilter] = useState('ALL');
  const [clubSort, setClubSort] = useState<ClubSort>('reputation');

  const [managerName, setManagerName] = useState<string>('Carlos Silva');
  const [nationality, setNationality] = useState<string>('Brasil');
  const [style, setStyle] = useState<ManagerProfile['style']>('Gegenpress');
  const [activeCountries, setActiveCountries] = useState<string[]>(DEFAULT_ACTIVE_COUNTRIES);

  const ALL_LEAGUE_IDS = useMemo(() => Object.keys(LEAGUES) as LeagueId[], []);

  // Total unique leagues that actually have clubs in INITIAL_CLUBS
  const populatedLeagueCount = useMemo(
    () => ALL_LEAGUE_IDS.filter((lid) => INITIAL_CLUBS.some((c) => c.leagueId === lid)).length,
    [ALL_LEAGUE_IDS]
  );

  // Country index derived from INITIAL_CLUBS so every count is exact
  const countryMetaMap = useMemo(() => {
    const map: Record<string, { clubs: number; leagues: LeagueId[] }> = {};
    for (const c of ALL_DATABASE_COUNTRIES) {
      const countryClubs = INITIAL_CLUBS.filter((cl) => cl.country === c.id);
      const leagues = ALL_LEAGUE_IDS.filter((lid) => countryClubs.some((cl) => cl.leagueId === lid));
      map[c.id] = { clubs: countryClubs.length, leagues };
    }
    return map;
  }, [ALL_LEAGUE_IDS]);

  const visibleCountries = useMemo(() => {
    return ALL_DATABASE_COUNTRIES.filter((c) => {
      if (continentFilter !== 'all' && c.continent !== continentFilter) return false;
      return (countryMetaMap[c.id]?.clubs || 0) > 0;
    });
  }, [continentFilter, countryMetaMap]);

  // Leagues that contain clubs for the currently selected country
  const countryLeagues = useMemo(
    () => countryMetaMap[selectedCountry]?.leagues || [],
    [countryMetaMap, selectedCountry]
  );

  const availableStates = useMemo(() => {
    const set = new Set<string>();
    INITIAL_CLUBS.filter(
      (c) => c.country === selectedCountry && c.leagueId === selectedLeague && c.state
    ).forEach((c) => set.add(c.state!));
    return Array.from(set).sort();
  }, [selectedCountry, selectedLeague]);

  const displayedClubs = useMemo(() => {
    const q = clubQuery.trim().toLowerCase();
    const filtered = INITIAL_CLUBS.filter((c) => {
      if (c.country !== selectedCountry) return false;
      if (c.leagueId !== selectedLeague) return false;
      if (stateFilter !== 'ALL' && c.state !== stateFilter) return false;
      if (q) {
        return (
          c.name.toLowerCase().includes(q) ||
          c.shortName.toLowerCase().includes(q) ||
          c.city.toLowerCase().includes(q) ||
          (c.state || '').toLowerCase().includes(q)
        );
      }
      return true;
    });
    return [...filtered].sort((a, b) => {
      if (clubSort === 'budget') return b.transferBudget - a.transferBudget;
      if (clubSort === 'name') return a.shortName.localeCompare(b.shortName, 'pt-BR');
      return b.reputation - a.reputation || b.transferBudget - a.transferBudget;
    });
  }, [selectedCountry, selectedLeague, stateFilter, clubQuery, clubSort]);

  const selectedClub = CLUB_BY_ID[selectedClubId] || INITIAL_CLUBS[0];
  const rivalClub = selectedClub.rivalId ? CLUB_BY_ID[selectedClub.rivalId] : undefined;
  const savedClub = savedClubId ? CLUB_BY_ID[savedClubId] : undefined;

  const activeContinents = useMemo<ContinentId[]>(() => {
    const out: ContinentId[] = [];
    if (
      ALL_DATABASE_COUNTRIES.some(
        (c) => c.continent === 'america_sul' && activeCountries.includes(c.id)
      )
    ) {
      out.push('america_sul');
    }
    if (
      ALL_DATABASE_COUNTRIES.some(
        (c) => c.continent === 'europa' && activeCountries.includes(c.id)
      )
    ) {
      out.push('europa');
    }
    return out;
  }, [activeCountries]);

  const activeClubPoolCount = useMemo(
    () => INITIAL_CLUBS.filter((c) => activeCountries.includes(c.country)).length,
    [activeCountries]
  );

  const handleSelectCountry = (countryId: string) => {
    setSelectedCountry(countryId);
    setStateFilter('ALL');
    setClubQuery('');
    const leagues = countryMetaMap[countryId]?.leagues || [];
    const nextLeague = leagues[0] || selectedLeague;
    setSelectedLeague(nextLeague);
    const bestClub = INITIAL_CLUBS.filter(
      (c) => c.country === countryId && c.leagueId === nextLeague
    ).sort((a, b) => b.reputation - a.reputation)[0];
    if (bestClub) setSelectedClubId(bestClub.id);
    // Keep selected club's country enabled in the database
    if (!activeCountries.includes(countryId)) {
      setActiveCountries((prev) => Array.from(new Set([...prev, countryId])));
    }
  };

  const handleSelectLeague = (lid: LeagueId) => {
    setSelectedLeague(lid);
    setStateFilter('ALL');
    setClubQuery('');
    const bestClub = INITIAL_CLUBS.filter(
      (c) => c.country === selectedCountry && c.leagueId === lid
    ).sort((a, b) => b.reputation - a.reputation)[0];
    if (bestClub) setSelectedClubId(bestClub.id);
  };

  const handleContinentFilter = (next: ContinentFilter) => {
    setContinentFilter(next);
    if (next !== 'all') {
      const currentMeta = ALL_DATABASE_COUNTRIES.find((c) => c.id === selectedCountry);
      if (!currentMeta || currentMeta.continent !== next) {
        const firstInCont = ALL_DATABASE_COUNTRIES.find(
          (c) => c.continent === next && (countryMetaMap[c.id]?.clubs || 0) > 0
        );
        if (firstInCont) handleSelectCountry(firstInCont.id);
      }
    }
  };

  const toggleCountryInDatabase = (countryId: string) => {
    if (countryId === selectedClub.country) return; // keep chosen club's country active
    setActiveCountries((prev) =>
      prev.includes(countryId) ? prev.filter((c) => c !== countryId) : [...prev, countryId]
    );
  };

  const toggleContinentInDatabase = (continent: ContinentId) => {
    const contCountries = ALL_DATABASE_COUNTRIES.filter((c) => c.continent === continent).map(
      (c) => c.id
    );
    const allOn = contCountries.every((id) => activeCountries.includes(id));
    if (allOn) {
      const next = activeCountries.filter(
        (id) => !contCountries.includes(id) || id === selectedClub.country
      );
      setActiveCountries(next.length > 0 ? next : [selectedClub.country]);
    } else {
      setActiveCountries((prev) => Array.from(new Set([...prev, ...contCountries])));
    }
  };

  const launchCareer = () => {
    const finalName = managerName.trim() || 'Carlos Silva';
    const ensuredCountries = Array.from(new Set([...activeCountries, selectedClub.country]));
    const ensuredContinents: ContinentId[] = [];
    if (
      ALL_DATABASE_COUNTRIES.some(
        (c) => c.continent === 'america_sul' && ensuredCountries.includes(c.id)
      )
    ) {
      ensuredContinents.push('america_sul');
    }
    if (
      ALL_DATABASE_COUNTRIES.some(
        (c) => c.continent === 'europa' && ensuredCountries.includes(c.id)
      )
    ) {
      ensuredContinents.push('europa');
    }
    onStartCareer(finalName, nationality, style, selectedClub.id, {
      activeContinents: ensuredContinents,
      activeCountries: ensuredCountries,
    });
  };

  // ==================== SCREEN A: FM 27 HOME HUB ====================
  if (mode === 'home') {
    return (
      <div className="min-h-screen w-full bg-[#060a12] text-slate-100 relative overflow-hidden flex flex-col">
        {/* Full-bleed stadium backdrop */}
        <div className="fixed inset-0 z-0 pointer-events-none">
          <img
            src="/src/assets/images/hero_stadium_night_1798630830453.jpg"
            alt="Estádio iluminado à noite"
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover opacity-35"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#060a12]/95 via-[#060a12]/80 to-[#060a12]/55" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#060a12] via-transparent to-[#060a12]/60" />
        </div>

        <main className="relative z-10 flex-1 max-w-[1320px] w-full mx-auto px-6 sm:px-10 py-10 flex flex-col justify-between">
          {/* Top quiet line */}
          <div className="flex items-center justify-between gap-4 text-xs text-slate-400">
            <span className="font-medium tracking-wide text-slate-300">Temporada 2027</span>
            <span className="tabular-nums">
              {INITIAL_CLUBS.length} clubes · {ALL_DATABASE_COUNTRIES.length} países ·{' '}
              {populatedLeagueCount} ligas
            </span>
          </div>

          {/* Center hero split: Logo + FM 27 Menu */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center my-10">
            {/* Left: User's official logo */}
            <div className="lg:col-span-6 flex flex-col items-center lg:items-start text-center lg:text-left">
              <div className="relative w-64 h-64 sm:w-80 sm:h-80 lg:w-[390px] lg:h-[390px] flex items-center justify-center">
                <div
                  aria-hidden="true"
                  className="absolute inset-8 rounded-full bg-[radial-gradient(circle,rgba(234,179,8,0.18)_0%,rgba(16,185,129,0.08)_45%,transparent_72%)] blur-2xl pointer-events-none"
                />
                <img
                  src={PM27_LOGO_SRC}
                  alt="Pro Manager 27"
                  referrerPolicy="no-referrer"
                  draggable={false}
                  className="relative w-full h-full object-contain drop-shadow-[0_18px_36px_rgba(0,0,0,0.6)] select-none"
                />
              </div>
              <p className="text-sm text-slate-300 max-w-md mt-2 leading-relaxed">
                Comande clubes da América do Sul e da Europa com elencos e escudos reais,
                mercado de transferências, táticas e motor de partida 2D ao vivo.
              </p>
            </div>

            {/* Right: Clean FM 27 Action Stack */}
            <div className="lg:col-span-6 flex flex-col items-stretch max-w-md w-full mx-auto lg:ml-auto lg:mr-0 space-y-3">
              {hasSavedCareer && (
                <div className="bg-[#0e1625]/92 border border-slate-700/80 rounded-lg p-5 backdrop-blur-sm">
                  <div className="flex items-center gap-3.5 mb-4">
                    <ClubCrest
                      clubId={savedClubId || 'flamengo'}
                      size={48}
                      primaryColor={savedClub?.primaryColor}
                      secondaryColor={savedClub?.secondaryColor}
                      accentColor={savedClub?.accentColor}
                      abbr={savedClub?.abbr}
                    />
                    <div className="min-w-0 flex-1">
                      <div className="text-xs text-slate-400">Carreira salva</div>
                      <div className="font-display text-2xl font-bold text-white leading-tight truncate">
                        {savedClubName || savedClub?.shortName || 'Clube'}
                      </div>
                      <div className="text-xs text-slate-300 mt-0.5 tabular-nums truncate">
                        {savedManagerName || 'Treinador'}
                        {savedDate ? ` · ${formatShortDate(savedDate)}` : savedSeasonYear ? ` · ${savedSeasonYear}` : ''}
                      </div>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={onContinueCareer}
                    className="w-full flex items-center justify-center gap-2.5 px-5 py-3 bg-emerald-600 hover:bg-emerald-500 text-white font-semibold text-sm rounded-md transition-colors cursor-pointer whitespace-nowrap"
                  >
                    <RotateCcw className="w-4 h-4" />
                    Continuar Carreira
                  </button>
                </div>
              )}

              <button
                type="button"
                onClick={() => {
                  setMode('setup');
                  setStep('club');
                }}
                className={`w-full flex items-center justify-between px-6 py-4 rounded-lg font-semibold text-base transition-colors cursor-pointer border ${
                  hasSavedCareer
                    ? 'bg-[#0e1625]/92 hover:bg-[#142036] text-white border-slate-700/80 hover:border-amber-400/60'
                    : 'bg-emerald-600 hover:bg-emerald-500 text-white border-emerald-500/80 shadow-lg shadow-emerald-950/40'
                }`}
              >
                <span className="flex items-center gap-3">
                  <Play className="w-4 h-4 fill-current" />
                  Nova Carreira
                </span>
                <ArrowRight className="w-4 h-4 opacity-80" />
              </button>

              <button
                type="button"
                onClick={() => {
                  setMode('setup');
                  setStep('database');
                }}
                className="w-full flex items-center justify-between px-6 py-3.5 bg-[#0e1625]/75 hover:bg-[#142036]/90 text-slate-200 border border-slate-800 hover:border-slate-700 rounded-lg text-sm font-medium transition-colors cursor-pointer"
              >
                <span className="flex items-center gap-3">
                  <Globe className="w-4 h-4 text-slate-400" />
                  Base de Dados ({activeCountries.length}/{ALL_DATABASE_COUNTRIES.length} países)
                </span>
                <ArrowRight className="w-4 h-4 text-slate-500" />
              </button>

              {hasSavedCareer && (
                <div className="pt-2 flex items-center justify-end">
                  {!confirmDelete ? (
                    <button
                      type="button"
                      onClick={() => setConfirmDelete(true)}
                      className="inline-flex items-center gap-1.5 text-xs text-slate-400 hover:text-rose-400 transition-colors cursor-pointer py-1 px-2"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                      Excluir save salvo
                    </button>
                  ) : (
                    <div className="flex items-center gap-3 text-xs">
                      <span className="text-slate-300">Apagar progresso?</span>
                      <button
                        type="button"
                        onClick={() => {
                          onDeleteSavedCareer();
                          setConfirmDelete(false);
                        }}
                        className="text-rose-400 hover:text-rose-300 font-semibold cursor-pointer"
                      >
                        Confirmar
                      </button>
                      <button
                        type="button"
                        onClick={() => setConfirmDelete(false)}
                        className="text-slate-400 hover:text-white cursor-pointer"
                      >
                        Cancelar
                      </button>
                    </div>
                  )}
                </div>
              )}
            </div>
          </div>

          {/* Bottom database summary */}
          <footer className="flex flex-wrap items-center justify-between gap-4 pt-5 border-t border-slate-800/70 text-xs text-slate-400">
            <div className="flex flex-wrap items-center gap-3 tabular-nums">
              <span>América do Sul (10 países)</span>
              <span aria-hidden="true">·</span>
              <span>Europa (5 países)</span>
              <span aria-hidden="true">·</span>
              <span>Salvamento automático no navegador</span>
            </div>
            <div className="flex items-center gap-1.5 text-slate-400">
              <Shield className="w-3.5 h-3.5 text-slate-500" />
              <span>Escudos e elencos da temporada 2027</span>
            </div>
          </footer>
        </main>
      </div>
    );
  }

  // ==================== SCREEN B: FM 27 CAREER SETUP WIZARD ====================
  const STEPS: { id: SetupStep; num: string; label: string }[] = [
    { id: 'club', num: '1', label: 'Escolha seu Clube' },
    { id: 'manager', num: '2', label: 'Treinador' },
    { id: 'database', num: '3', label: 'Base de Dados' },
  ];

  return (
    <div className="min-h-screen w-full bg-[#080d17] text-slate-100 relative overflow-x-hidden flex flex-col">
      {/* Subtle dark backdrop */}
      <div className="fixed inset-0 z-0 pointer-events-none">
        <img
          src="/src/assets/images/hero_stadium_night_1798630830453.jpg"
          alt=""
          aria-hidden="true"
          referrerPolicy="no-referrer"
          className="w-full h-full object-cover opacity-15"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#080d17]/90 via-[#080d17]/95 to-[#080d17]" />
      </div>

      {/* Clean 3-zone Top Bar */}
      <header className="relative z-20 border-b border-slate-800/90 bg-[#0b1220]/90 backdrop-blur-md">
        <div className="max-w-[1440px] mx-auto px-5 h-16 flex items-center justify-between gap-6">
          {/* Zone 1: Brand / Home */}
          <button
            type="button"
            onClick={() => setMode('home')}
            className="flex items-center gap-2.5 text-left cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500 rounded"
          >
            <img
              src={PM27_LOGO_SRC}
              alt="Pro Manager 27"
              referrerPolicy="no-referrer"
              className="w-9 h-9 object-contain shrink-0"
            />
            <span className="font-display text-xl font-bold tracking-tight text-white">
              Pro Manager 27
            </span>
          </button>

          {/* Zone 2: Stepper */}
          <nav className="flex items-center gap-1 p-1 bg-[#080d17] border border-slate-800 rounded-md overflow-x-auto">
            {STEPS.map((s) => {
              const active = step === s.id;
              return (
                <button
                  key={s.id}
                  type="button"
                  onClick={() => setStep(s.id)}
                  className={`px-3.5 py-1.5 text-xs font-medium rounded transition-colors whitespace-nowrap shrink-0 cursor-pointer flex items-center gap-2 ${
                    active
                      ? 'bg-emerald-600 text-white'
                      : 'text-slate-400 hover:text-white'
                  }`}
                >
                  <span className="font-mono-num opacity-80">{s.num}.</span>
                  <span>{s.label}</span>
                </button>
              );
            })}
          </nav>

          {/* Zone 3: Back to Menu */}
          <button
            type="button"
            onClick={() => setMode('home')}
            className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-slate-300 hover:text-white transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            Menu Inicial
          </button>
        </div>
      </header>

      <main className="relative z-10 flex-1 max-w-[1440px] w-full mx-auto px-5 py-6">
        {/* ==================== STEP 1: COUNTRY -> LEAGUE -> CLUB ==================== */}
        {step === 'club' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
            {/* PANE 1: COUNTRIES */}
            <aside className="lg:col-span-3 bg-[#0e1625]/92 border border-slate-800 rounded-lg overflow-hidden">
              <div className="p-3.5 border-b border-slate-800/90">
                <h2 className="font-display text-lg font-bold text-white leading-none">
                  1. País
                </h2>
                <div className="flex items-center gap-1 p-1 bg-[#080d17] border border-slate-800 rounded-md mt-3">
                  {([
                    ['all', 'Todos'],
                    ['america_sul', 'Am. Sul'],
                    ['europa', 'Europa'],
                  ] as [ContinentFilter, string][]).map(([id, label]) => (
                    <button
                      key={id}
                      type="button"
                      onClick={() => handleContinentFilter(id)}
                      className={`flex-1 px-2 py-1 text-[11px] font-medium rounded transition-colors whitespace-nowrap cursor-pointer ${
                        continentFilter === id
                          ? 'bg-[#1a2740] text-white'
                          : 'text-slate-400 hover:text-slate-200'
                      }`}
                    >
                      {label}
                    </button>
                  ))}
                </div>
              </div>

              <div className="max-h-[58vh] lg:max-h-[calc(100vh-220px)] overflow-y-auto divide-y divide-slate-800/50">
                {visibleCountries.map((country) => {
                  const meta = countryMetaMap[country.id];
                  const active = selectedCountry === country.id;
                  return (
                    <button
                      key={country.id}
                      type="button"
                      onClick={() => handleSelectCountry(country.id)}
                      className={`w-full px-3.5 py-2.5 flex items-center justify-between gap-2.5 text-left transition-colors cursor-pointer ${
                        active
                          ? 'bg-emerald-600/18 text-white'
                          : 'text-slate-300 hover:bg-[#141f33]/80'
                      }`}
                    >
                      <span className="flex items-center gap-2.5 min-w-0">
                        <CountryFlag country={country.id} />
                        <span className="text-sm font-medium truncate">{country.label}</span>
                      </span>
                      <span
                        className={`font-mono-num text-[11px] shrink-0 ${
                          active ? 'text-emerald-300 font-semibold' : 'text-slate-500'
                        }`}
                      >
                        {meta?.clubs || 0}
                      </span>
                    </button>
                  );
                })}
              </div>
            </aside>

            {/* PANE 2: LEAGUES OF SELECTED COUNTRY + CLUB LIST */}
            <section className="lg:col-span-6 bg-[#0e1625]/92 border border-slate-800 rounded-lg overflow-hidden flex flex-col">
              {/* Country header + its leagues */}
              <div className="p-4 border-b border-slate-800/90 space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-2.5 min-w-0">
                    <CountryFlag country={selectedCountry} size="md" />
                    <h2 className="font-display text-xl font-bold text-white truncate">
                      {selectedCountry}
                    </h2>
                  </div>
                  <span className="text-xs text-slate-400 tabular-nums">
                    {countryLeagues.length}{' '}
                    {countryLeagues.length === 1 ? 'liga' : 'ligas'} ·{' '}
                    {countryMetaMap[selectedCountry]?.clubs || 0} clubes
                  </span>
                </div>

                {/* Leagues strictly for the chosen country */}
                <div className="flex items-center gap-1.5 overflow-x-auto pb-0.5">
                  {countryLeagues.map((lid) => {
                    const count = INITIAL_CLUBS.filter(
                      (c) => c.country === selectedCountry && c.leagueId === lid
                    ).length;
                    const active = selectedLeague === lid;
                    return (
                      <button
                        key={lid}
                        type="button"
                        onClick={() => handleSelectLeague(lid)}
                        className={`px-3.5 py-2 text-xs font-semibold rounded-md border transition-colors whitespace-nowrap shrink-0 cursor-pointer flex items-center gap-2 ${
                          active
                            ? 'bg-emerald-600 border-emerald-500 text-white'
                            : 'bg-[#080d17] border-slate-800 text-slate-300 hover:text-white hover:border-slate-700'
                        }`}
                      >
                        <span>{LEAGUES[lid].name}</span>
                        <span className="font-mono-num opacity-75">{count}</span>
                      </button>
                    );
                  })}
                </div>

                <p className="text-xs text-slate-400 leading-relaxed">
                  {LEAGUES[selectedLeague]?.formatSummary}
                </p>

                {/* Search + State + Sort bar */}
                <div className="flex flex-wrap items-center gap-2 pt-1">
                  <div className="relative flex-1 min-w-[170px]">
                    <Search className="w-3.5 h-3.5 text-slate-500 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                    <input
                      type="text"
                      value={clubQuery}
                      onChange={(e) => setClubQuery(e.target.value)}
                      placeholder="Buscar clube ou cidade..."
                      className="w-full pl-8 pr-8 py-2 bg-[#080d17] border border-slate-700/80 rounded-md text-xs text-white placeholder-slate-500 focus:outline-none focus:border-emerald-500"
                    />
                    {clubQuery && (
                      <button
                        type="button"
                        aria-label="Limpar busca"
                        onClick={() => setClubQuery('')}
                        className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-500 hover:text-white cursor-pointer"
                      >
                        <X className="w-3.5 h-3.5" />
                      </button>
                    )}
                  </div>

                  {availableStates.length > 1 && (
                    <select
                      aria-label="Filtrar por estado"
                      value={stateFilter}
                      onChange={(e) => setStateFilter(e.target.value)}
                      className="px-2.5 py-2 bg-[#080d17] border border-slate-700/80 rounded-md text-xs text-slate-200 focus:outline-none focus:border-emerald-500"
                    >
                      <option value="ALL">Todos UFs ({availableStates.length})</option>
                      {availableStates.map((uf) => (
                        <option key={uf} value={uf}>
                          {uf}
                        </option>
                      ))}
                    </select>
                  )}

                  <select
                    aria-label="Ordenar clubes"
                    value={clubSort}
                    onChange={(e) => setClubSort(e.target.value as ClubSort)}
                    className="px-2.5 py-2 bg-[#080d17] border border-slate-700/80 rounded-md text-xs text-slate-200 focus:outline-none focus:border-emerald-500"
                  >
                    <option value="reputation">Reputação</option>
                    <option value="budget">Orçamento</option>
                    <option value="name">Nome (A–Z)</option>
                  </select>
                </div>
              </div>

              {/* Club list header */}
              <div className="px-4 py-2 bg-[#080d17]/70 border-b border-slate-800/80 flex items-center text-[11px] font-medium text-slate-400">
                <span className="flex-1">Clube</span>
                <span className="w-24 text-right hidden sm:block">Orçamento</span>
                <span className="w-14 text-right">Rep.</span>
              </div>

              {/* High-density FM 27 Club Rows */}
              <div className="max-h-[55vh] lg:max-h-[calc(100vh-340px)] overflow-y-auto divide-y divide-slate-800/50">
                {displayedClubs.length === 0 ? (
                  <div className="p-10 text-center">
                    <p className="text-sm text-slate-300">
                      Nenhum clube encontrado com os filtros atuais.
                    </p>
                    <button
                      type="button"
                      onClick={() => {
                        setClubQuery('');
                        setStateFilter('ALL');
                      }}
                      className="mt-3 px-4 py-2 text-xs font-medium text-emerald-300 hover:text-emerald-200 border border-emerald-500/40 rounded-md cursor-pointer"
                    >
                      Limpar filtros
                    </button>
                  </div>
                ) : (
                  displayedClubs.map((club) => {
                    const active = club.id === selectedClubId;
                    return (
                      <button
                        key={club.id}
                        type="button"
                        onClick={() => setSelectedClubId(club.id)}
                        className={`w-full px-4 py-2.5 flex items-center gap-3 text-left transition-colors cursor-pointer ${
                          active
                            ? 'bg-emerald-600/18 text-white'
                            : 'hover:bg-[#141f33]/85 text-slate-200'
                        }`}
                      >
                        <ClubCrest
                          clubId={club.id}
                          size={34}
                          primaryColor={club.primaryColor}
                          secondaryColor={club.secondaryColor}
                          accentColor={club.accentColor}
                          abbr={club.abbr}
                        />
                        <div className="min-w-0 flex-1">
                          <div className="text-sm font-semibold text-white truncate">
                            {club.shortName}
                          </div>
                          <div className="text-[11px] text-slate-400 truncate">
                            {club.city}
                            {club.state ? `-${club.state}` : ''} · {club.stadium}
                          </div>
                        </div>
                        <span className="w-24 text-right font-mono-num text-xs text-emerald-400 hidden sm:block shrink-0">
                          {formatMoney(club.transferBudget)}
                        </span>
                        <span
                          className={`w-14 text-right font-mono-num text-xs font-semibold shrink-0 ${
                            active ? 'text-amber-300' : 'text-slate-300'
                          }`}
                        >
                          {club.reputation}
                        </span>
                      </button>
                    );
                  })
                )}
              </div>
            </section>

            {/* PANE 3: SELECTED CLUB DOSSIER */}
            <aside className="lg:col-span-3 bg-[#0e1625]/92 border border-slate-800 rounded-lg p-5 lg:sticky lg:top-6">
              <div className="flex flex-col items-center text-center pb-5 border-b border-slate-800/80">
                <ClubCrest
                  clubId={selectedClub.id}
                  size={78}
                  primaryColor={selectedClub.primaryColor}
                  secondaryColor={selectedClub.secondaryColor}
                  accentColor={selectedClub.accentColor}
                  abbr={selectedClub.abbr}
                />
                <div className="flex items-center gap-1.5 text-xs text-slate-400 mt-3">
                  <CountryFlag country={selectedClub.country} />
                  <span>{LEAGUES[selectedClub.leagueId].name}</span>
                </div>
                <h3 className="font-display text-2xl font-bold text-white leading-tight mt-1">
                  {selectedClub.name}
                </h3>
                <div className="text-xs text-slate-400 mt-1">
                  {selectedClub.city}
                  {selectedClub.state ? `-${selectedClub.state}` : ''}
                  {selectedClub.founded ? ` · Fundado em ${selectedClub.founded}` : ''}
                </div>
              </div>

              {/* Financial & reputation metrics */}
              <div className="grid grid-cols-2 gap-x-4 gap-y-3.5 py-4 border-b border-slate-800/80">
                <div>
                  <div className="text-[11px] text-slate-400">Transferências</div>
                  <div className="font-mono-num text-sm font-semibold text-emerald-400 mt-0.5">
                    {formatMoney(selectedClub.transferBudget)}
                  </div>
                </div>
                <div>
                  <div className="text-[11px] text-slate-400">Salários / sem</div>
                  <div className="font-mono-num text-sm font-semibold text-slate-100 mt-0.5">
                    {formatMoney(selectedClub.wageBudget)}
                  </div>
                </div>
                <div>
                  <div className="text-[11px] text-slate-400">Reputação</div>
                  <div className="font-mono-num text-sm font-semibold text-amber-300 mt-0.5">
                    {selectedClub.reputation}/100
                  </div>
                </div>
                <div>
                  <div className="text-[11px] text-slate-400">Formação Base</div>
                  <div className="font-mono-num text-sm font-semibold text-slate-100 mt-0.5">
                    {selectedClub.defaultFormation}
                  </div>
                </div>
              </div>

              {/* Stadium, rival, state comp */}
              <div className="space-y-2 py-4 border-b border-slate-800/80 text-xs">
                <div className="flex justify-between gap-2">
                  <span className="text-slate-400 shrink-0">Estádio</span>
                  <span className="text-slate-200 text-right truncate">
                    {selectedClub.stadium}
                  </span>
                </div>
                <div className="flex justify-between gap-2">
                  <span className="text-slate-400 shrink-0">Capacidade</span>
                  <span className="font-mono-num text-slate-200">
                    {selectedClub.stadiumCapacity.toLocaleString('pt-BR')}
                  </span>
                </div>
                {rivalClub && (
                  <div className="flex justify-between gap-2">
                    <span className="text-slate-400 shrink-0">Rival</span>
                    <span className="text-slate-200 text-right truncate">
                      {rivalClub.shortName}
                    </span>
                  </div>
                )}
                {selectedClub.stateCompId && (
                  <div className="flex justify-between gap-2">
                    <span className="text-slate-400 shrink-0">Estadual</span>
                    <span className="text-emerald-300 text-right truncate">
                      {STATE_COMPETITIONS[selectedClub.stateCompId].shortName}
                    </span>
                  </div>
                )}
              </div>

              <div className="py-4 flex items-start gap-2.5 text-xs">
                <Trophy className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
                <div>
                  <div className="text-slate-400">Objetivo da Diretoria</div>
                  <div className="text-white font-medium mt-0.5 leading-snug">
                    {selectedClub.objective}
                  </div>
                </div>
              </div>

              <button
                type="button"
                onClick={() => setStep('manager')}
                className="w-full flex items-center justify-center gap-2 px-4 py-3 bg-emerald-600 hover:bg-emerald-500 text-white font-semibold text-sm rounded-md transition-colors cursor-pointer"
              >
                Avançar: Treinador
                <ArrowRight className="w-4 h-4" />
              </button>
            </aside>
          </div>
        )}

        {/* ==================== STEP 2: MANAGER PROFILE ==================== */}
        {step === 'manager' && (
          <div className="max-w-4xl mx-auto grid grid-cols-1 md:grid-cols-12 gap-6 items-start">
            {/* Left: Selected Club Anchor */}
            <aside className="md:col-span-5 bg-[#0e1625]/92 border border-slate-800 rounded-lg p-6">
              <div className="text-xs text-slate-400 mb-3">Clube escolhido</div>
              <div className="flex items-center gap-4 pb-5 border-b border-slate-800/80">
                <ClubCrest
                  clubId={selectedClub.id}
                  size={64}
                  primaryColor={selectedClub.primaryColor}
                  secondaryColor={selectedClub.secondaryColor}
                  accentColor={selectedClub.accentColor}
                  abbr={selectedClub.abbr}
                />
                <div className="min-w-0">
                  <h3 className="font-display text-2xl font-bold text-white leading-tight truncate">
                    {selectedClub.name}
                  </h3>
                  <div className="flex items-center gap-1.5 text-xs text-slate-400 mt-1">
                    <CountryFlag country={selectedClub.country} />
                    <span className="truncate">{LEAGUES[selectedClub.leagueId].name}</span>
                  </div>
                </div>
              </div>

              <div className="space-y-2.5 py-4 border-b border-slate-800/80 text-xs">
                <div className="flex justify-between">
                  <span className="text-slate-400">Orçamento de Transferências</span>
                  <span className="font-mono-num text-emerald-400 font-semibold">
                    {formatMoney(selectedClub.transferBudget)}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-400">Reputação</span>
                  <span className="font-mono-num text-amber-300 font-semibold">
                    {selectedClub.reputation}/100
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-400">Objetivo</span>
                  <span className="text-slate-200 text-right max-w-[180px]">
                    {selectedClub.objective}
                  </span>
                </div>
              </div>

              <div className="pt-4 flex flex-col gap-2">
                <button
                  type="button"
                  onClick={() => setStep('club')}
                  className="w-full px-4 py-2 text-xs font-medium text-slate-300 hover:text-white border border-slate-700 hover:border-slate-600 rounded-md transition-colors cursor-pointer"
                >
                  Trocar clube
                </button>
                <button
                  type="button"
                  onClick={() => setStep('database')}
                  className="w-full px-4 py-2 text-xs font-medium text-slate-400 hover:text-emerald-300 transition-colors cursor-pointer tabular-nums"
                >
                  Base de Dados: {activeCountries.length}/{ALL_DATABASE_COUNTRIES.length} países ativos · Ajustar
                </button>
              </div>
            </aside>

            {/* Right: Manager Profile Form */}
            <section className="md:col-span-7 bg-[#0e1625]/92 border border-slate-800 rounded-lg p-6 space-y-6">
              <div className="flex items-center gap-4 pb-5 border-b border-slate-800/80">
                <img
                  src="/src/assets/images/manager_portrait_default_1798630830251.jpg"
                  alt="Retrato do treinador"
                  referrerPolicy="no-referrer"
                  className="w-16 h-16 rounded-md object-cover border border-slate-700 shrink-0"
                />
                <div>
                  <h2 className="font-display text-2xl font-bold text-white leading-tight">
                    Perfil do Treinador
                  </h2>
                  <p className="text-xs text-slate-400 mt-1">
                    Defina seu nome, nacionalidade e filosofia tática para a temporada 2027
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="pm-manager-name"
                    className="block text-xs font-medium text-slate-300 mb-1.5"
                  >
                    Nome do Técnico
                  </label>
                  <input
                    id="pm-manager-name"
                    type="text"
                    value={managerName}
                    onChange={(e) => setManagerName(e.target.value)}
                    placeholder="Ex: Carlos Silva"
                    className="w-full px-3.5 py-2.5 bg-[#080d17] border border-slate-700 rounded-md text-sm text-white placeholder-slate-500 focus:outline-none focus:border-emerald-500"
                  />
                </div>
                <div>
                  <label
                    htmlFor="pm-manager-nat"
                    className="block text-xs font-medium text-slate-300 mb-1.5"
                  >
                    Nacionalidade
                  </label>
                  <select
                    id="pm-manager-nat"
                    value={nationality}
                    onChange={(e) => setNationality(e.target.value)}
                    className="w-full px-3.5 py-2.5 bg-[#080d17] border border-slate-700 rounded-md text-sm text-white focus:outline-none focus:border-emerald-500"
                  >
                    {NATIONALITIES.map((nat) => (
                      <option key={nat} value={nat}>
                        {nat}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <div className="text-xs font-medium text-slate-300 mb-2">
                  Estilo Tático Preferido
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {STYLE_OPTIONS.map((opt) => {
                    const active = style === opt.id;
                    return (
                      <button
                        key={opt.id}
                        type="button"
                        onClick={() => setStyle(opt.id)}
                        className={`p-3.5 text-left rounded-md border transition-colors cursor-pointer ${
                          active
                            ? 'bg-emerald-600/18 border-emerald-500 text-white'
                            : 'bg-[#080d17] border-slate-800 text-slate-300 hover:border-slate-700'
                        }`}
                      >
                        <div className="flex items-center justify-between gap-2">
                          <span className="text-sm font-semibold">{opt.id}</span>
                          {active && <Check className="w-4 h-4 text-emerald-400 shrink-0" />}
                        </div>
                        <p className="text-[11px] text-slate-400 mt-1 leading-snug">
                          {opt.summary}
                        </p>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="pt-2 flex flex-wrap items-center justify-between gap-3 border-t border-slate-800/80">
                <button
                  type="button"
                  onClick={() => setStep('club')}
                  className="inline-flex items-center gap-1.5 px-4 py-2.5 text-xs font-medium text-slate-300 hover:text-white cursor-pointer"
                >
                  <ArrowLeft className="w-4 h-4" />
                  Voltar
                </button>
                <button
                  type="button"
                  onClick={launchCareer}
                  className="inline-flex items-center gap-2 px-6 py-3 bg-emerald-600 hover:bg-emerald-500 text-white font-semibold text-sm rounded-md transition-colors cursor-pointer"
                >
                  <UserCheck className="w-4 h-4" />
                  Assumir o {selectedClub.shortName}
                </button>
              </div>
            </section>
          </div>
        )}

        {/* ==================== STEP 3: DATABASE SETUP ==================== */}
        {step === 'database' && (
          <div className="max-w-5xl mx-auto bg-[#0e1625]/92 border border-slate-800 rounded-lg p-6 space-y-6">
            <div className="flex flex-wrap items-center justify-between gap-4 pb-4 border-b border-slate-800/80">
              <div>
                <h2 className="font-display text-2xl font-bold text-white">
                  Base de Dados da Carreira
                </h2>
                <p className="text-xs text-slate-400 mt-1 tabular-nums">
                  {activeContinents.length} continente(s) · {activeCountries.length}/
                  {ALL_DATABASE_COUNTRIES.length} países ativos · {activeClubPoolCount} clubes
                  carregados
                </p>
              </div>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setActiveCountries(DEFAULT_ACTIVE_COUNTRIES)}
                  className="px-3 py-1.5 text-xs font-medium text-slate-200 bg-[#080d17] border border-slate-700 hover:border-slate-500 rounded-md cursor-pointer whitespace-nowrap"
                >
                  Ativar todos (15)
                </button>
                <button
                  type="button"
                  onClick={() => setActiveCountries([selectedClub.country])}
                  className="px-3 py-1.5 text-xs font-medium text-slate-400 hover:text-white bg-[#080d17] border border-slate-800 hover:border-slate-700 rounded-md cursor-pointer whitespace-nowrap"
                >
                  Apenas {selectedClub.country}
                </button>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              {([
                ['america_sul', 'América do Sul'],
                ['europa', 'Europa'],
              ] as [ContinentId, string][]).map(([contId, contLabel]) => {
                const countries = ALL_DATABASE_COUNTRIES.filter((c) => c.continent === contId);
                const allOn = countries.every((c) => activeCountries.includes(c.id));
                const activeCount = countries.filter((c) => activeCountries.includes(c.id)).length;
                return (
                  <div
                    key={contId}
                    className="bg-[#080d17]/75 border border-slate-800 rounded-lg overflow-hidden"
                  >
                    <div className="px-4 py-3 border-b border-slate-800/80 flex items-center justify-between gap-2">
                      <div>
                        <div className="text-sm font-semibold text-white">{contLabel}</div>
                        <div className="text-[11px] text-slate-400 tabular-nums">
                          {activeCount}/{countries.length} países selecionados
                        </div>
                      </div>
                      <button
                        type="button"
                        onClick={() => toggleContinentInDatabase(contId)}
                        className="px-3 py-1 text-xs font-medium text-emerald-300 hover:text-emerald-200 cursor-pointer whitespace-nowrap"
                      >
                        {allOn ? 'Desativar' : 'Ativar todos'}
                      </button>
                    </div>
                    <div className="divide-y divide-slate-800/60">
                      {countries.map((country) => {
                        const on = activeCountries.includes(country.id);
                        const locked = country.id === selectedClub.country;
                        const meta = countryMetaMap[country.id];
                        return (
                          <button
                            key={country.id}
                            type="button"
                            disabled={locked}
                            onClick={() => toggleCountryInDatabase(country.id)}
                            className={`w-full px-4 py-2.5 flex items-center justify-between gap-3 text-left transition-colors ${
                              locked ? 'cursor-default' : 'cursor-pointer hover:bg-[#141f33]/70'
                            }`}
                          >
                            <span className="flex items-center gap-2.5 min-w-0">
                              <span
                                className={`w-4 h-4 rounded border flex items-center justify-center shrink-0 ${
                                  on
                                    ? 'bg-emerald-600 border-emerald-500 text-white'
                                    : 'border-slate-600 bg-transparent'
                                }`}
                              >
                                {on && <Check className="w-3 h-3" />}
                              </span>
                              <CountryFlag country={country.id} />
                              <span
                                className={`text-sm truncate ${
                                  on ? 'text-white font-medium' : 'text-slate-400'
                                }`}
                              >
                                {country.label}
                              </span>
                            </span>
                            <span className="text-[11px] text-slate-400 tabular-nums shrink-0">
                              {locked
                                ? 'Clube escolhido'
                                : `${meta?.clubs || 0} clubes · ${meta?.leagues.length || 0} ${
                                    meta?.leagues.length === 1 ? 'liga' : 'ligas'
                                  }`}
                            </span>
                          </button>
                        );
                      })}
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-slate-800/80">
              <button
                type="button"
                onClick={() => setStep('club')}
                className="inline-flex items-center gap-1.5 px-4 py-2.5 text-xs font-medium text-slate-300 hover:text-white cursor-pointer"
              >
                <ArrowLeft className="w-4 h-4" />
                Escolher Clube
              </button>
              <button
                type="button"
                onClick={() => setStep('manager')}
                className="inline-flex items-center gap-2 px-5 py-2.5 bg-emerald-600 hover:bg-emerald-500 text-white text-sm font-semibold rounded-md transition-colors cursor-pointer"
              >
                Ir para Perfil do Treinador
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        )}
      </main>
    </div>
  );
};
