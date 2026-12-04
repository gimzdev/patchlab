// Types for lib/tft.mjs (plain JavaScript, so scripts/tft.mjs can run it with Node alone)

/** A set as JSON, before lib/sets.ts reads it: rules and anything missing get their defaults there */
export interface TftSetJson {
  format?: number
  id: string
  name: string
  source: string
  /** The patch by its TFT name (18.6), when it can be named */
  version?: string
  /** The game's own version (16.22), and the whole version of the data, which a mid-patch update changes too */
  game?: string
  build?: string
  /** True when the game data stopped following the game after this patch */
  final?: boolean
  iconBase: string
  units: unknown[]
  traits: unknown[]
  items: unknown[]
  sample?: unknown
  kit?: string
  /** The patch the kit's ability and item numbers are from, and the day they were last checked against Riot's notes */
  kitPatch?: string
  kitChecked?: string
  summons?: Record<string, string>
  rules?: unknown
  meta?: unknown
  /** When it was downloaded (ms since 1970) */
  fetched?: number
  /** When the site last looked at its sources to make this answer (ms since 1970) */
  checked?: number
}

/** sets/tft18-kit.json: a set's numbers, by unit key, item key and trait name */
export interface Kit {
  set: number
  source?: string
  /** The patch its ability and item numbers are from (like "18.5b"), and that patch's game version (like "16.21") */
  patch?: string
  client?: string
  /** Set when the game data stopped following the game: the last game version whose TFT data changed (like "16.23").
   *  Its numbers are `patch`'s; the set is read from that version's lasting copy and keeps that patch's name. */
  final?: string
  /** The day its numbers were last checked against Riot's patch notes */
  checked?: string
  units: Record<string, unknown>
  items: Record<string, unknown>
  traits: Record<string, unknown>
  roles?: Record<string, number>
  summons?: Record<string, string>
}

export function convert(raw: unknown, version?: string, kit?: Kit | null): TftSetJson
export function finalVersion(kit?: Kit | null): string | null
export function fetchCurrent(base?: string, kit?: Kit | null, ms?: number): Promise<TftSetJson & { fetched: number }>
