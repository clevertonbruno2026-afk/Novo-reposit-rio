import React from 'react';

interface CountryFlagProps {
  country: string;
  size?: 'sm' | 'md' | 'lg';
}

export const CountryFlag: React.FC<CountryFlagProps> = ({ country, size = 'sm' }) => {
  const cls =
    size === 'lg'
      ? 'w-9 h-6 rounded-[3px] shrink-0 overflow-hidden border border-white/15'
      : size === 'md'
      ? 'w-6 h-4 rounded-[2px] shrink-0 overflow-hidden border border-white/15'
      : 'w-[18px] h-[12px] rounded-[2px] shrink-0 overflow-hidden border border-white/15';

  switch (country) {
    case 'Brasil':
    case 'BRA':
      return (
        <svg viewBox="0 0 24 16" className={cls} aria-hidden="true">
          <rect width="24" height="16" fill="#009c3b" />
          <polygon points="12,2 21,8 12,14 3,8" fill="#ffdf00" />
          <circle cx="12" cy="8" r="3.4" fill="#002776" />
        </svg>
      );
    case 'Argentina':
    case 'ARG':
      return (
        <svg viewBox="0 0 24 16" className={cls} aria-hidden="true">
          <rect width="24" height="5.33" fill="#74acdf" />
          <rect y="5.33" width="24" height="5.34" fill="#ffffff" />
          <rect y="10.67" width="24" height="5.33" fill="#74acdf" />
          <circle cx="12" cy="8" r="1.8" fill="#f6b40e" />
        </svg>
      );
    case 'Uruguai':
    case 'URU':
      return (
        <svg viewBox="0 0 24 16" className={cls} aria-hidden="true">
          <rect width="24" height="16" fill="#ffffff" />
          <rect y="2" width="24" height="2" fill="#0038a8" />
          <rect y="6" width="24" height="2" fill="#0038a8" />
          <rect y="10" width="24" height="2" fill="#0038a8" />
          <rect y="14" width="24" height="2" fill="#0038a8" />
          <rect width="9" height="8" fill="#ffffff" />
          <circle cx="4.5" cy="4" r="2.2" fill="#fcd116" />
        </svg>
      );
    case 'Paraguai':
    case 'PAR':
      return (
        <svg viewBox="0 0 24 16" className={cls} aria-hidden="true">
          <rect width="24" height="5.33" fill="#d52b1e" />
          <rect y="5.33" width="24" height="5.34" fill="#ffffff" />
          <rect y="10.67" width="24" height="5.33" fill="#0038a8" />
          <circle cx="12" cy="8" r="1.6" fill="#f6b40e" />
        </svg>
      );
    case 'Colômbia':
    case 'COL':
      return (
        <svg viewBox="0 0 24 16" className={cls} aria-hidden="true">
          <rect width="24" height="8" fill="#fcd116" />
          <rect y="8" width="24" height="4" fill="#003893" />
          <rect y="12" width="24" height="4" fill="#ce1126" />
        </svg>
      );
    case 'Chile':
    case 'CHI':
      return (
        <svg viewBox="0 0 24 16" className={cls} aria-hidden="true">
          <rect width="24" height="8" fill="#ffffff" />
          <rect y="8" width="24" height="8" fill="#d52b1e" />
          <rect width="8" height="8" fill="#0039a6" />
          <circle cx="4" cy="4" r="1.5" fill="#ffffff" />
        </svg>
      );
    case 'Equador':
    case 'ECU':
      return (
        <svg viewBox="0 0 24 16" className={cls} aria-hidden="true">
          <rect width="24" height="8" fill="#ffdd00" />
          <rect y="8" width="24" height="4" fill="#034ea2" />
          <rect y="12" width="24" height="4" fill="#ed1c24" />
          <circle cx="12" cy="8" r="1.8" fill="#8b5a2b" />
        </svg>
      );
    case 'Peru':
    case 'PER':
      return (
        <svg viewBox="0 0 24 16" className={cls} aria-hidden="true">
          <rect width="8" height="16" fill="#d91023" />
          <rect x="8" width="8" height="16" fill="#ffffff" />
          <rect x="16" width="8" height="16" fill="#d91023" />
        </svg>
      );
    case 'Bolívia':
    case 'BOL':
      return (
        <svg viewBox="0 0 24 16" className={cls} aria-hidden="true">
          <rect width="24" height="5.33" fill="#d52b1e" />
          <rect y="5.33" width="24" height="5.34" fill="#f9e300" />
          <rect y="10.67" width="24" height="5.33" fill="#007934" />
        </svg>
      );
    case 'Venezuela':
    case 'VEN':
      return (
        <svg viewBox="0 0 24 16" className={cls} aria-hidden="true">
          <rect width="24" height="5.33" fill="#cf142b" />
          <rect y="0" width="24" height="5.33" fill="#ffcc00" />
          <rect y="5.33" width="24" height="5.34" fill="#00247d" />
          <rect y="10.67" width="24" height="5.33" fill="#cf142b" />
          <circle cx="12" cy="8" r="1.1" fill="#ffffff" />
        </svg>
      );
    case 'Inglaterra':
    case 'ENG':
      return (
        <svg viewBox="0 0 24 16" className={cls} aria-hidden="true">
          <rect width="24" height="16" fill="#ffffff" />
          <rect x="10" width="4" height="16" fill="#ce1124" />
          <rect y="6" width="24" height="4" fill="#ce1124" />
        </svg>
      );
    case 'Espanha':
    case 'ESP':
      return (
        <svg viewBox="0 0 24 16" className={cls} aria-hidden="true">
          <rect width="24" height="4" fill="#aa151b" />
          <rect y="4" width="24" height="8" fill="#f1bf00" />
          <rect y="12" width="24" height="4" fill="#aa151b" />
        </svg>
      );
    case 'Itália':
    case 'ITA':
      return (
        <svg viewBox="0 0 24 16" className={cls} aria-hidden="true">
          <rect width="8" height="16" fill="#009246" />
          <rect x="8" width="8" height="16" fill="#ffffff" />
          <rect x="16" width="8" height="16" fill="#ce2b37" />
        </svg>
      );
    case 'Alemanha':
    case 'GER':
      return (
        <svg viewBox="0 0 24 16" className={cls} aria-hidden="true">
          <rect width="24" height="5.33" fill="#111111" />
          <rect y="5.33" width="24" height="5.34" fill="#dd0000" />
          <rect y="10.67" width="24" height="5.33" fill="#ffce00" />
        </svg>
      );
    case 'França':
    case 'FRA':
      return (
        <svg viewBox="0 0 24 16" className={cls} aria-hidden="true">
          <rect width="8" height="16" fill="#0055a4" />
          <rect x="8" width="8" height="16" fill="#ffffff" />
          <rect x="16" width="8" height="16" fill="#ef4135" />
        </svg>
      );
    case 'Portugal':
    case 'POR':
      return (
        <svg viewBox="0 0 24 16" className={cls} aria-hidden="true">
          <rect width="9.5" height="16" fill="#006600" />
          <rect x="9.5" width="14.5" height="16" fill="#ff0000" />
          <circle cx="9.5" cy="8" r="2.6" fill="#ffcc00" />
        </svg>
      );
    default:
      return (
        <svg viewBox="0 0 24 16" className={cls} aria-hidden="true">
          <rect width="24" height="16" fill="#334155" />
          <circle cx="12" cy="8" r="3" fill="#94a3b8" />
        </svg>
      );
  }
};
