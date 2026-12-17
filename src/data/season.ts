/**
 * Franja de temporada de la portada (Nadal, Cap d'Any, Reis, Amic invisible).
 *
 * Es decideix en temps de build: la web és estàtica i es reconstrueix a cada
 * merge i amb el `schedule` de .github/workflows/main.yml, així que la franja
 * apareix sola l'1 de desembre i desapareix sola després de Reis.
 *
 * Per provar-la fora de temporada: `SEASON=on pnpm run build` (o `SEASON=off`).
 */

const TZ = "Europe/Madrid";

/** Ocasions de la franja, en ordre, amb el darrer dia (mes, dia) en què tenen sentit. */
export const SEASON_ITEMS: { id: string; until: [number, number] }[] = [
  { id: "christmas", until: [12, 26] },
  { id: "secretsanta", until: [12, 26] },
  { id: "newyear", until: [1, 1] },
  { id: "kings", until: [1, 7] },
];

function monthDay(date: Date): [number, number] {
  const parts = new Intl.DateTimeFormat("en-GB", { timeZone: TZ, month: "numeric", day: "numeric" }).formatToParts(date);
  const get = (t: string) => Number(parts.find((p) => p.type === t)!.value);
  return [get("month"), get("day")];
}

/** Posició dins la temporada (1 de desembre = 0 ... 7 de gener = 37), o null fora. */
function seasonDay([m, d]: [number, number]): number | null {
  if (m === 12) return d - 1;
  if (m === 1 && d <= 7) return 30 + d;
  return null;
}

export function isSeason(date = new Date()): boolean {
  const force = process.env.SEASON;
  if (force === "on") return true;
  if (force === "off") return false;
  return seasonDay(monthDay(date)) !== null;
}

/** Ids de les ocasions a mostrar: les que encara no han passat; si no en queda cap, totes. */
export function seasonIds(date = new Date()): string[] {
  const today = seasonDay(monthDay(date));
  if (today === null) return SEASON_ITEMS.map((i) => i.id);
  const upcoming = SEASON_ITEMS.filter((i) => (seasonDay(i.until) ?? 0) >= today);
  return (upcoming.length ? upcoming : SEASON_ITEMS).map((i) => i.id);
}
