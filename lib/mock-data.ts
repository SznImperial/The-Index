import { EntryDetail, MovementDirection, MomentumBreakdown, Category } from "@/types";

// Helper to deterministically generate a breakdown that sums to momentumScore and caps at 25 per field
function generateBreakdown(totalScore: number, seed: number): MomentumBreakdown {
  const breakdown = {
    primary: 0,
    secondary: 0,
    social: 0,
    sales: 0,
    discovery: 0,
  };
  
  const keys = Object.keys(breakdown) as (keyof MomentumBreakdown)[];
  let remaining = totalScore;
  
  let currentSeed = seed;
  const random = () => {
    const x = Math.sin(currentSeed++) * 10000;
    return x - Math.floor(x);
  };

  while (remaining > 0) {
    const key = keys[Math.floor(random() * keys.length)];
    if (breakdown[key] < 25) {
      const add = Math.min(remaining, Math.min(25 - breakdown[key], Math.floor(random() * 5) + 1));
      breakdown[key] += add;
      remaining -= add;
    }
  }

  return breakdown;
}

const mockArtists = ["Luna Eclipse", "The Frequencies", "Neon Nomad", "Echo Valley", "Solstice", "Jaxon Ray", "Velvet Sun", "Crimson Wave", "Aurora", "Midnight Sync"];
const mockTitles = ["Hollow Dreams", "Electric Soul", "Rising Tide", "Static Voices", "Golden Hour", "Neon Lights", "Lost Horizon", "Vibe Check", "Shadow Play", "Lunar Phase"];

export const musicChartData: EntryDetail[] = Array.from({ length: 20 }).map((_, i) => {
  const rank = i + 1;
  const previousRank = rank === 3 ? null : (rank === 1 ? 2 : (rank === 5 ? 3 : rank + (i % 3 === 0 ? -2 : 1)));
  
  let movement: MovementDirection = "flat";
  let movementDelta = 0;
  
  if (previousRank === null) {
    movement = "new";
  } else if (previousRank > rank) {
    movement = "up";
    movementDelta = previousRank - rank;
  } else if (previousRank < rank) {
    movement = "down";
    movementDelta = rank - previousRank;
  }

  const momentumScore = 100 - (rank * 3) - (i % 5);
  const breakdown = generateBreakdown(momentumScore, rank * 1337);
  
  const rankHistory = Array.from({ length: 30 }).map((_, j) => {
    return {
      date: new Date(Date.now() - (29 - j) * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
      rank: Math.max(1, rank + Math.floor(Math.sin(j) * 5))
    };
  });

  return {
    id: `music-track-${rank}`,
    category: "music",
    rank,
    previousRank,
    movement,
    movementDelta,
    title: mockTitles[i % mockTitles.length] + (i >= 10 ? " Pt. II" : ""),
    creator: mockArtists[(i * 3) % mockArtists.length],
    coverArtUrl: `https://picsum.photos/seed/music${rank * 10}/300/300`,
    momentumScore,
    trendReason: movement === "up" ? "Viral surge on social media platforms." : movement === "down" ? "Slowing radio airplay." : movement === "new" ? "Highly anticipated surprise drop." : "Steady streaming numbers.",
    subtype: i % 7 === 0 ? "album" : "song",
    breakdown,
    breakdownLabels: {
      primary: "Streaming",
      secondary: "Radio Airplay",
      social: "Social Buzz",
      sales: "Sales",
      discovery: "Search Interest"
    },
    rankHistory,
    whyTrending: "This track has captured the global audience with its infectious rhythm and viral dance challenges. Its momentum continues to build across all streaming platforms.",
    releaseDate: "2023-11-14",
    durationSeconds: 195,
    trendingSince: "2023-12-01"
  };
});


const mockDirectors = ["Elena Rostova", "Julian Hayes", "Siena Marks", "Marcus Thorne", "Tariq Vance", "Chloe Jian", "Arthur Penhaligon", "Nina Kova", "Dexter Cole", "Amira Zaid"];
const mockFilms = ["The Silent Orbit", "Neon Days", "Echoes of Tomorrow", "Crimson Dawn", "Midnight Express", "Solar Flare", "Deep Waters", "The Last Stand", "Shadows of the Past", "Rising Star"];

export const filmChartData: EntryDetail[] = Array.from({ length: 20 }).map((_, i) => {
  const rank = i + 1;
  const previousRank = rank === 2 ? null : (rank === 4 ? 2 : (rank === 8 ? 6 : rank + (i % 2 === 0 ? -1 : 2)));
  
  let movement: MovementDirection = "flat";
  let movementDelta = 0;
  
  if (previousRank === null) {
    movement = "new";
  } else if (previousRank > rank) {
    movement = "up";
    movementDelta = previousRank - rank;
  } else if (previousRank < rank) {
    movement = "down";
    movementDelta = rank - previousRank;
  }

  const momentumScore = 100 - (rank * 2) - (i % 4);
  const breakdown = generateBreakdown(momentumScore, rank * 7331);
  
  const rankHistory = Array.from({ length: 30 }).map((_, j) => {
    return {
      date: new Date(Date.now() - (29 - j) * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
      rank: Math.max(1, rank + Math.floor(Math.cos(j) * 4))
    };
  });

  return {
    id: `film-${rank}`,
    category: "film",
    rank,
    previousRank,
    movement,
    movementDelta,
    title: mockFilms[i % mockFilms.length] + (i >= 10 ? " II" : ""),
    creator: mockDirectors[(i * 2) % mockDirectors.length],
    coverArtUrl: `https://picsum.photos/seed/film${rank * 10}/300/450`, // Taller aspect ratio for film posters
    momentumScore,
    trendReason: movement === "up" ? "Massive weekend box office." : movement === "down" ? "Dropping out of theaters." : movement === "new" ? "Critically acclaimed premiere." : "Steady streaming views.",
    subtype: i % 5 === 0 ? "documentary" : "movie",
    breakdown,
    breakdownLabels: {
      primary: "Box Office / Streaming",
      secondary: "Search Interest",
      social: "Social Buzz",
      sales: "Ticket / Rental Sales",
      discovery: "News Coverage"
    },
    rankHistory,
    whyTrending: "This film is breaking records with its stunning visuals and gripping narrative. Word of mouth and strong reviews are pushing its momentum to the top.",
    releaseDate: "2024-02-22",
    runtimeMinutes: 145,
    genre: "Sci-Fi Thriller",
    trendingSince: "2024-02-25"
  };
});

export function getChartData(category: Category): EntryDetail[] {
  if (category === "film") return filmChartData;
  return musicChartData; // Default to music
}
