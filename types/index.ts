export type Category = "music" | "film"; // add "tv" | "games" later

export type MovementDirection = "up" | "down" | "flat" | "new";

export interface ChartEntry {
  id: string;
  category: Category;
  rank: number;
  previousRank: number | null; // null if new entry
  movement: MovementDirection;
  movementDelta: number; // e.g. 3 for ↑3
  title: string;          // track/album title OR film title
  creator: string;        // artist name OR director name
  coverArtUrl: string;
  momentumScore: number; // 0-100
  trendReason: string;
  subtype: string;        // "song" | "album" for music; "movie" | "documentary" for film
}

export interface MomentumBreakdown {
  primary: number;    // music: streaming | film: box office / streaming
  secondary: number;  // music: radioAirplay | film: search interest
  social: number;     // shared across categories: social buzz
  sales: number;      // music: sales | film: ticket sales / rental sales
  discovery: number;  // music: search interest | film: news coverage
}

export interface EntryDetail extends ChartEntry {
  rankHistory: { date: string; rank: number }[];
  breakdown: MomentumBreakdown;
  breakdownLabels: { primary: string; secondary: string; social: string; sales: string; discovery: string };
  whyTrending: string;
  releaseDate: string;
  trendingSince: string;
  // music-only, optional:
  durationSeconds?: number;
  // film-only, optional:
  runtimeMinutes?: number;
  genre?: string;
}
