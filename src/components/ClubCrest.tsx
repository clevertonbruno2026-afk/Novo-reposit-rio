import React, { useEffect, useState } from 'react';
import { CrestPattern } from '../types/fm';

interface ClubCrestProps {
  clubId: string;
  size?: number;
  className?: string;
  /** Optional fallback styling if the raster PNG ever fails to load */
  primaryColor?: string;
  secondaryColor?: string;
  accentColor?: string;
  abbr?: string;
  pattern?: CrestPattern;
}

// Purely monochrome dark crests that benefit from a subtle light halo on dark UI surfaces
const DARK_CREST_HALO_IDS = new Set([
  'juventus',
  'tottenham',
  'maringa',
  'sao_joseense',
]);

/**
 * Renders the authentic raster PNG crest image (`/crests/{clubId}.png`)
 * for all 209 clubs across Brazil (Séries A–D + 23 Estaduais) and Europe.
 * Strictly zero vector/SVG rendering.
 */
export const ClubCrest: React.FC<ClubCrestProps> = ({
  clubId,
  size = 40,
  className = '',
  primaryColor = '#1e293b',
  secondaryColor = '#ffffff',
  accentColor = '#10b981',
  abbr,
}) => {
  const [failed, setFailed] = useState(false);
  useEffect(() => {
    setFailed(false);
  }, [clubId]);
  const label = (abbr || clubId.slice(0, 3)).toUpperCase().slice(0, 4);

  if (failed) {
    return (
      <span
        role="img"
        aria-label={`Escudo ${label}`}
        className={`inline-flex items-center justify-center shrink-0 select-none rounded-md font-bold tracking-tight border ${className}`}
        style={{
          width: size,
          height: size,
          backgroundColor: primaryColor,
          color: secondaryColor,
          borderColor: accentColor,
          fontSize: Math.max(8, Math.round(size * 0.28)),
          lineHeight: 1,
        }}
      >
        {label}
      </span>
    );
  }

  const haloClass = DARK_CREST_HALO_IDS.has(clubId)
    ? '[filter:drop-shadow(0_0_1.5px_rgba(255,255,255,0.85))_drop-shadow(0_0_3px_rgba(255,255,255,0.45))]'
    : 'drop-shadow-[0_1px_2px_rgba(0,0,0,0.45)]';

  return (
    <img
      src={`/crests/${clubId}.png`}
      alt={`Escudo ${label}`}
      width={size}
      height={size}
      loading="lazy"
      decoding="async"
      draggable={false}
      onError={() => setFailed(true)}
      className={`inline-block object-contain shrink-0 select-none ${haloClass} ${className}`}
      style={{ width: size, height: size }}
    />
  );
};
