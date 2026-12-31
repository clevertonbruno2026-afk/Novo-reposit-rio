import React, { useEffect, useState } from 'react';

export const PM27_LOGO_SRC =
  '/assets/aistudio/Meta_AI_pro_manager_27_modelo_novo_20261230_135504_307a10a6.png';

interface SplashIntroProps {
  clubCount: number;
  countryCount: number;
  onComplete: () => void;
}

export const SplashIntro: React.FC<SplashIntroProps> = ({
  clubCount,
  countryCount,
  onComplete,
}) => {
  const [exiting, setExiting] = useState(false);
  const [logoFailed, setLogoFailed] = useState(false);

  const dismiss = React.useCallback(() => {
    if (exiting) return;
    setExiting(true);
    window.setTimeout(() => {
      onComplete();
    }, 480);
  }, [exiting, onComplete]);

  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    const holdMs = prefersReduced ? 650 : 2350;
    const timer = window.setTimeout(() => {
      setExiting(true);
      window.setTimeout(onComplete, prefersReduced ? 180 : 480);
    }, holdMs);

    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape' || e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        dismiss();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => {
      window.clearTimeout(timer);
      window.removeEventListener('keydown', onKey);
    };
  }, [dismiss, onComplete]);

  return (
    <div
      role="dialog"
      aria-label="Abertura Pro Manager 27"
      onClick={dismiss}
      className={`fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#060a12] overflow-hidden cursor-pointer select-none transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] ${
        exiting ? 'opacity-0 scale-[1.035]' : 'opacity-100 scale-100'
      }`}
    >
      {/* Dimmed stadium night photography */}
      <img
        src="/src/assets/images/hero_stadium_night_1798630830453.jpg"
        alt=""
        aria-hidden="true"
        referrerPolicy="no-referrer"
        className="absolute inset-0 w-full h-full object-cover opacity-20 pointer-events-none"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(14,22,37,0.45)_0%,rgba(6,10,18,0.92)_72%,rgba(4,7,13,0.98)_100%)] pointer-events-none"
      />

      {/* Subtle tactical pitch geometry lines */}
      <svg
        aria-hidden="true"
        viewBox="0 0 1200 700"
        fill="none"
        className="pm-animate-pitch absolute inset-0 w-full h-full object-cover pointer-events-none"
      >
        <rect x="120" y="60" width="960" height="580" stroke="#e2b755" strokeWidth="1.2" />
        <line x1="600" y1="60" x2="600" y2="640" stroke="#e2b755" strokeWidth="1.2" />
        <circle cx="600" cy="350" r="88" stroke="#e2b755" strokeWidth="1.2" />
        <circle cx="600" cy="350" r="4" fill="#e2b755" />
        <rect x="120" y="210" width="140" height="280" stroke="#e2b755" strokeWidth="1.2" />
        <rect x="940" y="210" width="140" height="280" stroke="#e2b755" strokeWidth="1.2" />
        <rect x="120" y="280" width="52" height="140" stroke="#e2b755" strokeWidth="1.2" />
        <rect x="1028" y="280" width="52" height="140" stroke="#e2b755" strokeWidth="1.2" />
      </svg>

      {/* Center logo stage */}
      <div className="relative flex flex-col items-center justify-center px-6 max-w-xl w-full">
        {/* Warm gold halo behind the emblem */}
        <div
          aria-hidden="true"
          className="pm-animate-glow absolute -top-6 w-80 h-80 md:w-96 md:h-96 rounded-full bg-[radial-gradient(circle,rgba(234,179,8,0.34)_0%,rgba(16,185,129,0.12)_42%,transparent_72%)] blur-2xl pointer-events-none"
        />

        {/* Logo with diagonal light sheen sweep */}
        <div className="relative w-64 h-64 sm:w-80 sm:h-80 md:w-[360px] md:h-[360px] flex items-center justify-center overflow-hidden">
          {logoFailed ? (
            <div className="pm-animate-logo text-center">
              <div className="font-display text-6xl font-bold tracking-tight text-white">
                PRO <span className="text-amber-400">MANAGER 27</span>
              </div>
            </div>
          ) : (
            <img
              src={PM27_LOGO_SRC}
              alt="Pro Manager 27"
              referrerPolicy="no-referrer"
              onError={() => setLogoFailed(true)}
              className="pm-animate-logo w-full h-full object-contain select-none"
              draggable={false}
            />
          )}
          <div
            aria-hidden="true"
            className="pm-animate-sheen absolute inset-y-8 w-24 opacity-0 bg-gradient-to-r from-transparent via-white/35 to-transparent pointer-events-none"
          />
        </div>

        {/* Minimal season caption & hairline progress track */}
        <div className="pm-animate-caption mt-4 flex flex-col items-center gap-3 w-64 sm:w-72">
          <div className="text-xs tracking-[0.14em] uppercase text-slate-300 font-medium text-center">
            Temporada 2027
          </div>
          <div className="w-full h-[2px] bg-slate-800/90 overflow-hidden rounded-full">
            <div className="pm-animate-bar h-full w-full bg-gradient-to-r from-amber-400 via-amber-300 to-emerald-400" />
          </div>
          <div className="text-xs text-slate-400 tabular-nums">
            {clubCount} clubes · {countryCount} países · Base oficial
          </div>
        </div>
      </div>

      {/* Discrete skip control */}
      <button
        type="button"
        onClick={(e) => {
          e.stopPropagation();
          dismiss();
        }}
        className="absolute bottom-6 right-6 px-3.5 py-1.5 text-xs font-medium text-slate-400 hover:text-white transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400/70 rounded"
      >
        Pular introdução
      </button>
    </div>
  );
};
