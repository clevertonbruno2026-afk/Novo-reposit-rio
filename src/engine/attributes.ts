import { FormationId, PlayerAttributes, PositionCode, PositionGroup } from '../types/fm';

export function seededRand(seed: string): () => number {
  let h = 2166136261 >>> 0;
  for (let i = 0; i < seed.length; i++) {
    h ^= seed.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return () => {
    h += 0x6d2b79f5;
    let t = Math.imul(h ^ (h >>> 15), 1 | h);
    t ^= t + Math.imul(t ^ (t >>> 7), 61 | t);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export function clamp(val: number, min: number, max: number): number {
  return Math.max(min, Math.min(max, Math.round(val)));
}

export function getPositionGroup(pos: PositionCode): PositionGroup {
  if (pos === 'GOL') return 'GK';
  if (['ZAG', 'LE', 'LD'].includes(pos)) return 'DEF';
  if (['VOL', 'MC', 'ME', 'MD', 'MEI'].includes(pos)) return 'MID';
  return 'ATT';
}

export function getPositionColorClass(pos: PositionCode): string {
  const g = getPositionGroup(pos);
  if (g === 'GK') return 'text-amber-400';
  if (g === 'DEF') return 'text-sky-400';
  if (g === 'MID') return 'text-emerald-400';
  return 'text-rose-400';
}

/**
 * Football Manager attribute color scale (1-20)
 */
export function getAttrColorClass(value: number): string {
  if (value >= 18) return 'text-amber-300 font-semibold';
  if (value >= 15) return 'text-emerald-400 font-semibold';
  if (value >= 12) return 'text-slate-100';
  if (value >= 9) return 'text-slate-400';
  return 'text-slate-500';
}

export function getOverallColorClass(overall: number): string {
  if (overall >= 88) return 'text-amber-300';
  if (overall >= 82) return 'text-emerald-400';
  if (overall >= 76) return 'text-sky-300';
  if (overall >= 70) return 'text-slate-200';
  return 'text-slate-400';
}

export function getRatingColorClass(rating: number): string {
  if (rating >= 8.0) return 'text-emerald-300 font-semibold';
  if (rating >= 7.2) return 'text-emerald-400';
  if (rating >= 6.6) return 'text-slate-200';
  if (rating >= 6.0) return 'text-amber-400';
  return 'text-rose-400';
}

/**
 * Deterministically builds authentic 1-20 FM attributes for a player
 * based on their position, overall rating (CA), age, and optional style tweaks.
 */
export function generateAttributes(
  seed: string,
  pos: PositionCode,
  overall: number,
  age: number,
  boosts?: Partial<PlayerAttributes>
): PlayerAttributes {
  const rand = seededRand(seed);
  // Base 1-20 value mapped smoothly from 55..94 overall -> ~8..18 base
  const base = 4.2 + ((overall - 50) / 45) * 12.2;
  const jitter = (amt = 2.6) => (rand() - 0.5) * amt * 2;
  const agePaceMod = age <= 24 ? 1.4 : age <= 28 ? 0.6 : age <= 31 ? -0.4 : -2.2;
  const ageMentalMod = age >= 29 ? 1.5 : age >= 25 ? 0.6 : -0.8;

  const g = getPositionGroup(pos);
  const isWide = ['LE', 'LD', 'ME', 'MD', 'PE', 'PD'].includes(pos);
  const isCenter = ['ZAG', 'VOL', 'MC', 'MEI', 'ATA'].includes(pos);
  const isStriker = pos === 'ATA';
  const isWinger = pos === 'PE' || pos === 'PD';
  const isCAM = pos === 'MEI';
  const isDM = pos === 'VOL';
  const isCB = pos === 'ZAG';

  const v = (offset: number, j = 2.2) => clamp(base + offset + jitter(j), 3, 20);

  const attrs: PlayerAttributes = {
    finishing: v(isStriker ? 3.2 : isWinger ? 1.4 : isCAM ? 1.1 : g === 'DEF' ? -5 : g === 'GK' ? -8 : -1),
    passing: v(isCAM || pos === 'MC' ? 2.5 : isDM ? 1.6 : g === 'ATT' ? 0.3 : isCB ? -1 : g === 'GK' ? -2.5 : 0.4),
    dribbling: v(isWinger ? 3.1 : isCAM ? 2.4 : isStriker ? 1.0 : g === 'DEF' ? -3.2 : g === 'GK' ? -7.5 : 0.2),
    crossing: v(isWide ? 2.5 : isStriker ? -1.5 : isCB ? -4.5 : g === 'GK' ? -7.5 : -0.8),
    shooting: v(isStriker || isCAM ? 2.2 : isWinger ? 1.4 : pos === 'MC' ? 0.8 : g === 'DEF' ? -4 : g === 'GK' ? -8 : 0),
    tackling: v(isCB ? 3.2 : isDM ? 2.8 : pos === 'LE' || pos === 'LD' ? 2.0 : g === 'ATT' ? -5.5 : g === 'GK' ? -8 : -0.6),
    marking: v(isCB ? 3.3 : isDM ? 2.4 : pos === 'LE' || pos === 'LD' ? 1.8 : g === 'ATT' ? -6 : g === 'GK' ? -8 : -1.1),
    heading: v(isCB ? 3.0 : isStriker ? 2.1 : isWinger ? -2.2 : g === 'GK' ? -2.5 : -0.6),
    firstTouch: v(isCAM || isWinger ? 2.6 : isStriker ? 1.8 : pos === 'MC' ? 1.6 : g === 'GK' ? -2 : -0.4),
    setPieces: v(isCAM || isWide ? 1.3 : isCB ? -2.5 : g === 'GK' ? -4 : 0),

    vision: v(ageMentalMod * 0.5 + (isCAM ? 3.0 : pos === 'MC' ? 2.2 : isWinger ? 1.0 : g === 'DEF' ? -2.2 : g === 'GK' ? -1.5 : 0)),
    decisions: v(ageMentalMod + (isCenter ? 1.2 : 0.2)),
    positioning: v(ageMentalMod * 0.7 + (isCB || isDM || g === 'GK' ? 2.6 : isStriker ? 1.5 : 0.2)),
    workRate: v(isDM || pos === 'LE' || pos === 'LD' || pos === 'MC' ? 2.0 : isWinger ? 0.5 : -0.2),
    composure: v(ageMentalMod + (isStriker || isCAM ? 1.8 : g === 'GK' ? 1.5 : 0.3)),
    aggression: v(isCB || isDM ? 2.0 : isWinger ? -1.2 : -0.2, 3.0),
    leadership: v(ageMentalMod * 1.1 + (isCB || g === 'GK' ? 1.0 : -0.5), 3.4),
    teamwork: v(isDM || pos === 'MC' ? 1.8 : 0.6),

    pace: v(agePaceMod + (isWinger ? 2.8 : pos === 'LE' || pos === 'LD' ? 2.0 : isStriker ? 0.8 : isCB ? -0.8 : g === 'GK' ? -4.5 : 0)),
    acceleration: v(agePaceMod + (isWinger ? 3.0 : isCAM ? 1.2 : pos === 'LE' || pos === 'LD' ? 1.8 : isCB ? -1.2 : g === 'GK' ? -4 : 0)),
    stamina: v(isWide || pos === 'MC' || isDM ? 2.0 : isCB ? 0.2 : g === 'GK' ? -3 : 0.6),
    strength: v(isCB ? 2.6 : isStriker ? 1.3 : isDM ? 1.4 : isWinger ? -1.8 : g === 'GK' ? 0.5 : 0),
    agility: v(agePaceMod * 0.6 + (isWinger || isCAM ? 2.5 : g === 'GK' ? 1.5 : isCB ? -1.8 : 0.2)),
    jumping: v(isCB ? 2.5 : g === 'GK' ? 2.2 : isStriker ? 1.3 : isWinger ? -2 : 0),

    reflexes: g === 'GK' ? v(3.0, 1.5) : clamp(2 + rand() * 3, 1, 5),
    handling: g === 'GK' ? v(2.6, 1.5) : clamp(2 + rand() * 3, 1, 5),
    kicking: g === 'GK' ? v(1.8, 2.0) : clamp(2 + rand() * 3, 1, 5),
    oneOnOnes: g === 'GK' ? v(2.5, 1.7) : clamp(1 + rand() * 3, 1, 5),
  };

  if (boosts) {
    Object.entries(boosts).forEach(([k, val]) => {
      if (typeof val === 'number') {
        attrs[k as keyof PlayerAttributes] = clamp(val, 1, 20);
      }
    });
  }

  return attrs;
}

export function estimateMarketValue(overall: number, age: number, pos: PositionCode): number {
  const exp = Math.pow(Math.max(1, (overall - 54) / 10), 2.55);
  let raw = exp * 2_400_000;
  if (age <= 21) raw *= 1.42;
  else if (age <= 25) raw *= 1.25;
  else if (age <= 28) raw *= 1.0;
  else if (age <= 31) raw *= 0.68;
  else raw *= 0.34;
  if (pos === 'ATA' || pos === 'PE' || pos === 'PD' || pos === 'MEI') raw *= 1.18;
  if (pos === 'GOL') raw *= 0.82;
  return Math.max(400_000, Math.round(raw / 100_000) * 100_000);
}

export function estimateWeeklySalary(overall: number, reputation: number): number {
  const base = Math.pow(Math.max(1, (overall - 55) / 8), 2.2) * 8_500;
  const repMult = 0.45 + (reputation / 100) * 0.95;
  return Math.max(4_000, Math.round((base * repMult) / 500) * 500);
}

export function formatMoney(amount: number, compact = true): string {
  const abs = Math.abs(amount);
  const sign = amount < 0 ? '-' : '';
  if (compact) {
    if (abs >= 1_000_000) {
      const m = abs / 1_000_000;
      return `${sign}€ ${m >= 100 ? m.toFixed(0) : m.toFixed(1).replace('.', ',')}M`;
    }
    if (abs >= 1_000) {
      return `${sign}€ ${(abs / 1_000).toFixed(0)}k`;
    }
  }
  return `${sign}€ ${Math.round(abs).toLocaleString('pt-BR')}`;
}

export function formatDatePt(isoDate: string, long = false): string {
  const d = new Date(isoDate + 'T12:00:00');
  if (isNaN(d.getTime())) return isoDate;
  return d.toLocaleDateString('pt-BR', long ? { weekday: 'short', day: '2-digit', month: 'long', year: 'numeric' } : { day: '2-digit', month: 'short', year: 'numeric' });
}

export function getStarRating(value: number): number {
  // 55..94 -> 1..5 stars in 0.5 increments
  const s = 1 + ((value - 55) / 38) * 4;
  return Math.max(1, Math.min(5, Math.round(s * 2) / 2));
}

export interface FormationSlot {
  label: PositionCode;
  x: number; // 0..100 horizontal (top-down tactics pitch: left->right in match, bottom->top in tactics)
  y: number; // 0..100 vertical (0 = opponent goal, 100 = own goal)
  matchX: number; // 0..100 horizontal (0 = own goal, 100 = opponent goal)
  matchY: number; // 0..100 vertical
}

export const FORMATIONS: Record<FormationId, FormationSlot[]> = {
  '4-3-3': [
    { label: 'GOL', x: 50, y: 90, matchX: 6, matchY: 50 },
    { label: 'LE', x: 14, y: 72, matchX: 25, matchY: 16 },
    { label: 'ZAG', x: 37, y: 76, matchX: 21, matchY: 38 },
    { label: 'ZAG', x: 63, y: 76, matchX: 21, matchY: 62 },
    { label: 'LD', x: 86, y: 72, matchX: 25, matchY: 84 },
    { label: 'VOL', x: 50, y: 58, matchX: 38, matchY: 50 },
    { label: 'MC', x: 30, y: 47, matchX: 50, matchY: 30 },
    { label: 'MC', x: 70, y: 47, matchX: 50, matchY: 70 },
    { label: 'PE', x: 18, y: 24, matchX: 72, matchY: 18 },
    { label: 'ATA', x: 50, y: 17, matchX: 79, matchY: 50 },
    { label: 'PD', x: 82, y: 24, matchX: 72, matchY: 82 },
  ],
  '4-2-3-1': [
    { label: 'GOL', x: 50, y: 90, matchX: 6, matchY: 50 },
    { label: 'LE', x: 14, y: 72, matchX: 24, matchY: 16 },
    { label: 'ZAG', x: 37, y: 76, matchX: 20, matchY: 38 },
    { label: 'ZAG', x: 63, y: 76, matchX: 20, matchY: 62 },
    { label: 'LD', x: 86, y: 72, matchX: 24, matchY: 84 },
    { label: 'VOL', x: 36, y: 58, matchX: 38, matchY: 38 },
    { label: 'VOL', x: 64, y: 58, matchX: 38, matchY: 62 },
    { label: 'PE', x: 18, y: 36, matchX: 62, matchY: 18 },
    { label: 'MEI', x: 50, y: 38, matchX: 60, matchY: 50 },
    { label: 'PD', x: 82, y: 36, matchX: 62, matchY: 82 },
    { label: 'ATA', x: 50, y: 16, matchX: 80, matchY: 50 },
  ],
  '4-4-2': [
    { label: 'GOL', x: 50, y: 90, matchX: 6, matchY: 50 },
    { label: 'LE', x: 14, y: 72, matchX: 24, matchY: 16 },
    { label: 'ZAG', x: 37, y: 76, matchX: 20, matchY: 38 },
    { label: 'ZAG', x: 63, y: 76, matchX: 20, matchY: 62 },
    { label: 'LD', x: 86, y: 72, matchX: 24, matchY: 84 },
    { label: 'ME', x: 16, y: 47, matchX: 48, matchY: 16 },
    { label: 'MC', x: 38, y: 50, matchX: 45, matchY: 38 },
    { label: 'MC', x: 62, y: 50, matchX: 45, matchY: 62 },
    { label: 'MD', x: 84, y: 47, matchX: 48, matchY: 84 },
    { label: 'ATA', x: 36, y: 20, matchX: 76, matchY: 38 },
    { label: 'ATA', x: 64, y: 20, matchX: 76, matchY: 62 },
  ],
  '3-5-2': [
    { label: 'GOL', x: 50, y: 90, matchX: 6, matchY: 50 },
    { label: 'ZAG', x: 25, y: 74, matchX: 21, matchY: 26 },
    { label: 'ZAG', x: 50, y: 77, matchX: 19, matchY: 50 },
    { label: 'ZAG', x: 75, y: 74, matchX: 21, matchY: 74 },
    { label: 'LE', x: 12, y: 50, matchX: 46, matchY: 12 },
    { label: 'VOL', x: 34, y: 55, matchX: 40, matchY: 35 },
    { label: 'VOL', x: 66, y: 55, matchX: 40, matchY: 65 },
    { label: 'LD', x: 88, y: 50, matchX: 46, matchY: 88 },
    { label: 'MEI', x: 50, y: 38, matchX: 59, matchY: 50 },
    { label: 'ATA', x: 36, y: 18, matchX: 78, matchY: 36 },
    { label: 'ATA', x: 64, y: 18, matchX: 78, matchY: 64 },
  ],
  '4-1-4-1': [
    { label: 'GOL', x: 50, y: 90, matchX: 6, matchY: 50 },
    { label: 'LE', x: 14, y: 72, matchX: 24, matchY: 16 },
    { label: 'ZAG', x: 37, y: 76, matchX: 20, matchY: 38 },
    { label: 'ZAG', x: 63, y: 76, matchX: 20, matchY: 62 },
    { label: 'LD', x: 86, y: 72, matchX: 24, matchY: 84 },
    { label: 'VOL', x: 50, y: 60, matchX: 35, matchY: 50 },
    { label: 'PE', x: 16, y: 40, matchX: 57, matchY: 16 },
    { label: 'MC', x: 38, y: 43, matchX: 53, matchY: 38 },
    { label: 'MC', x: 62, y: 43, matchX: 53, matchY: 62 },
    { label: 'PD', x: 84, y: 40, matchX: 57, matchY: 84 },
    { label: 'ATA', x: 50, y: 17, matchX: 79, matchY: 50 },
  ],
  '5-3-2': [
    { label: 'GOL', x: 50, y: 90, matchX: 6, matchY: 50 },
    { label: 'LE', x: 12, y: 66, matchX: 30, matchY: 14 },
    { label: 'ZAG', x: 30, y: 76, matchX: 20, matchY: 30 },
    { label: 'ZAG', x: 50, y: 78, matchX: 18, matchY: 50 },
    { label: 'ZAG', x: 70, y: 76, matchX: 20, matchY: 70 },
    { label: 'LD', x: 88, y: 66, matchX: 30, matchY: 86 },
    { label: 'MC', x: 28, y: 48, matchX: 48, matchY: 28 },
    { label: 'VOL', x: 50, y: 52, matchX: 42, matchY: 50 },
    { label: 'MC', x: 72, y: 48, matchX: 48, matchY: 72 },
    { label: 'ATA', x: 36, y: 20, matchX: 76, matchY: 36 },
    { label: 'ATA', x: 64, y: 20, matchX: 76, matchY: 64 },
  ],
  '3-4-3': [
    { label: 'GOL', x: 50, y: 90, matchX: 6, matchY: 50 },
    { label: 'ZAG', x: 25, y: 74, matchX: 21, matchY: 26 },
    { label: 'ZAG', x: 50, y: 77, matchX: 19, matchY: 50 },
    { label: 'ZAG', x: 75, y: 74, matchX: 21, matchY: 74 },
    { label: 'ME', x: 13, y: 48, matchX: 48, matchY: 14 },
    { label: 'MC', x: 38, y: 52, matchX: 43, matchY: 38 },
    { label: 'MC', x: 62, y: 52, matchX: 43, matchY: 62 },
    { label: 'MD', x: 87, y: 48, matchX: 48, matchY: 86 },
    { label: 'PE', x: 20, y: 23, matchX: 73, matchY: 20 },
    { label: 'ATA', x: 50, y: 17, matchX: 79, matchY: 50 },
    { label: 'PD', x: 80, y: 23, matchX: 73, matchY: 80 },
  ],
};

export function positionFitScore(playerPos: PositionCode, slotPos: PositionCode, altPositions: PositionCode[] = []): number {
  if (playerPos === slotPos) return 1.0;
  if (altPositions.includes(slotPos)) return 0.94;
  const pg = getPositionGroup(playerPos);
  const sg = getPositionGroup(slotPos);
  if (pg === 'GK' || sg === 'GK') return pg === sg ? 1.0 : 0.25;
  if (pg === sg) return 0.86;
  if ((pg === 'MID' && sg === 'ATT') || (pg === 'ATT' && sg === 'MID')) return 0.72;
  if ((pg === 'DEF' && sg === 'MID') || (pg === 'MID' && sg === 'DEF')) return 0.68;
  return 0.45;
}
