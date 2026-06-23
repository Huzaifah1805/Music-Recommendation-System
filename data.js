// Harmonix ML Music Recommendation Engine - Dataset
// Contains: Track database, user profiles, and the sparse rating matrix (User-Item Interactions)

const SONGS = [
  {
    id: 1,
    title: "Midnight City Lights",
    artist: "Neon Horizon",
    album: "Retro Future",
    genre: "Synthwave",
    duration: "3:42",
    coverColor: "linear-gradient(135deg, #ff007f, #7f00ff)",
    features: { energy: 0.85, danceability: 0.78, acousticness: 0.05, valence: 0.72, tempo: 120 }
  },
  {
    id: 2,
    title: "Neon Rain",
    artist: "Synthwave Arcane",
    album: "Grid Runners",
    genre: "Synthwave",
    duration: "4:05",
    coverColor: "linear-gradient(135deg, #00f2fe, #4facfe)",
    features: { energy: 0.75, danceability: 0.68, acousticness: 0.12, valence: 0.58, tempo: 115 }
  },
  {
    id: 3,
    title: "Cyber Highway",
    artist: "Neon Horizon",
    album: "Retro Future",
    genre: "Synthwave",
    duration: "3:18",
    coverColor: "linear-gradient(135deg, #f093fb, #f5576c)",
    features: { energy: 0.90, danceability: 0.82, acousticness: 0.02, valence: 0.80, tempo: 128 }
  },
  {
    id: 4,
    title: "Starlight Drive",
    artist: "Stellar Wind",
    album: "Solar Flare",
    genre: "Synthwave",
    duration: "4:30",
    coverColor: "linear-gradient(135deg, #43e97b, #38f9d7)",
    features: { energy: 0.65, danceability: 0.70, acousticness: 0.18, valence: 0.64, tempo: 110 }
  },
  {
    id: 5,
    title: "Echoes of Autumn",
    artist: "Acoustic Whispers",
    album: "Fading Leaves",
    genre: "Indie Acoustic",
    duration: "3:12",
    coverColor: "linear-gradient(135deg, #f6d365, #fda085)",
    features: { energy: 0.25, danceability: 0.45, acousticness: 0.85, valence: 0.35, tempo: 85 }
  },
  {
    id: 6,
    title: "Rustic Cabin",
    artist: "Folk & Feather",
    album: "Woodland Tales",
    genre: "Indie Acoustic",
    duration: "3:34",
    coverColor: "linear-gradient(135deg, #a1c4fd, #c2e9fb)",
    features: { energy: 0.30, danceability: 0.50, acousticness: 0.78, valence: 0.48, tempo: 92 }
  },
  {
    id: 7,
    title: "Coffee Shop Rain",
    artist: "Lofi Beats Collective",
    album: "Warm Brews",
    genre: "Lo-Fi",
    duration: "2:45",
    coverColor: "linear-gradient(135deg, #cfd9df, #e2ebf0)",
    features: { energy: 0.18, danceability: 0.55, acousticness: 0.88, valence: 0.42, tempo: 75 }
  },
  {
    id: 8,
    title: "Midnight Chillout",
    artist: "Lofi Beats Collective",
    album: "Sleepy City",
    genre: "Lo-Fi",
    duration: "2:50",
    coverColor: "linear-gradient(135deg, #fbc2eb, #a6c1ee)",
    features: { energy: 0.22, danceability: 0.60, acousticness: 0.80, valence: 0.50, tempo: 80 }
  },
  {
    id: 9,
    title: "Cozy Fireside",
    artist: "Lofi Dreamer",
    album: "Blanket Season",
    genre: "Lo-Fi",
    duration: "2:30",
    coverColor: "linear-gradient(135deg, #fdcbf1, #e6dee9)",
    features: { energy: 0.15, danceability: 0.48, acousticness: 0.92, valence: 0.38, tempo: 72 }
  },
  {
    id: 10,
    title: "Berlin Underground",
    artist: "Sub-Zero",
    album: "Concrete Beats",
    genre: "Techno",
    duration: "6:15",
    coverColor: "linear-gradient(135deg, #434343, #000000)",
    features: { energy: 0.95, danceability: 0.88, acousticness: 0.01, valence: 0.28, tempo: 132 }
  },
  {
    id: 11,
    title: "Acid Pulse",
    artist: "Vortex Loop",
    album: "Analog Modulars",
    genre: "Techno",
    duration: "5:45",
    coverColor: "linear-gradient(135deg, #3b41c5, #a981fe)",
    features: { energy: 0.92, danceability: 0.84, acousticness: 0.03, valence: 0.35, tempo: 130 }
  },
  {
    id: 12,
    title: "Dark Matter",
    artist: "Sub-Zero",
    album: "Concrete Beats",
    genre: "Techno",
    duration: "6:30",
    coverColor: "linear-gradient(135deg, #1e3c72, #2a5298)",
    features: { energy: 0.88, danceability: 0.80, acousticness: 0.04, valence: 0.22, tempo: 128 }
  },
  {
    id: 13,
    title: "Smooth Flight",
    artist: "The Jazz Quintet",
    album: "Blue Note Sessions",
    genre: "Jazz",
    duration: "5:12",
    coverColor: "linear-gradient(135deg, #243b55, #141e30)",
    features: { energy: 0.35, danceability: 0.62, acousticness: 0.68, valence: 0.65, tempo: 96 }
  },
  {
    id: 14,
    title: "Manhattan Sunset",
    artist: "Miles Away Duo",
    album: "Rooftop Jams",
    genre: "Jazz",
    duration: "4:40",
    coverColor: "linear-gradient(135deg, #f857a6, #ff5858)",
    features: { energy: 0.28, danceability: 0.58, acousticness: 0.72, valence: 0.55, tempo: 88 }
  },
  {
    id: 15,
    title: "Blue Velvet",
    artist: "The Jazz Quintet",
    album: "Blue Note Sessions",
    genre: "Jazz",
    duration: "5:50",
    coverColor: "linear-gradient(135deg, #0575e6, #00f260)",
    features: { energy: 0.26, danceability: 0.55, acousticness: 0.75, valence: 0.49, tempo: 84 }
  },
  {
    id: 16,
    title: "Summer Anthem",
    artist: "Nova Pop",
    album: "Solar Radio",
    genre: "Pop",
    duration: "3:05",
    coverColor: "linear-gradient(135deg, #ff9a9e, #fecfef)",
    features: { energy: 0.82, danceability: 0.85, acousticness: 0.08, valence: 0.85, tempo: 118 }
  },
  {
    id: 17,
    title: "Heartbreak Radio",
    artist: "Nova Pop",
    album: "Neon Tears",
    genre: "Pop",
    duration: "3:20",
    coverColor: "linear-gradient(135deg, #a18cd1, #fbc2eb)",
    features: { energy: 0.70, danceability: 0.75, acousticness: 0.15, valence: 0.45, tempo: 112 }
  },
  {
    id: 18,
    title: "Disco Glow",
    artist: "Chic Groove",
    album: "Studio 54 Reborn",
    genre: "Pop",
    duration: "3:35",
    coverColor: "linear-gradient(135deg, #fda085, #f6d365)",
    features: { energy: 0.78, danceability: 0.90, acousticness: 0.06, valence: 0.92, tempo: 122 }
  },
  {
    id: 19,
    title: "Electric Youth",
    artist: "Beat Syndicate",
    album: "Velocity",
    genre: "Pop",
    duration: "2:58",
    coverColor: "linear-gradient(135deg, #ee9ca7, #ffdde1)",
    features: { energy: 0.84, danceability: 0.81, acousticness: 0.10, valence: 0.78, tempo: 124 }
  },
  {
    id: 20,
    title: "Echoes of Silence",
    artist: "Acoustic Whispers",
    album: "Fading Leaves",
    genre: "Indie Acoustic",
    duration: "3:50",
    coverColor: "linear-gradient(135deg, #d4fc79, #96e6a1)",
    features: { energy: 0.20, danceability: 0.40, acousticness: 0.90, valence: 0.30, tempo: 80 }
  },
  {
    id: 21,
    title: "Heavy Grit",
    artist: "The Thunderheads",
    album: "Revolt",
    genre: "Rock",
    duration: "4:10",
    coverColor: "linear-gradient(135deg, #870000, #190000)",
    features: { energy: 0.88, danceability: 0.52, acousticness: 0.02, valence: 0.50, tempo: 140 }
  },
  {
    id: 22,
    title: "Desert Mirage",
    artist: "Dust & Bones",
    album: "Dry Lands",
    genre: "Rock",
    duration: "3:55",
    coverColor: "linear-gradient(135deg, #e65c00, #f9d423)",
    features: { energy: 0.76, danceability: 0.58, acousticness: 0.10, valence: 0.55, tempo: 125 }
  },
  {
    id: 23,
    title: "Electric Highway",
    artist: "The Thunderheads",
    album: "Revolt",
    genre: "Rock",
    duration: "3:30",
    coverColor: "linear-gradient(135deg, #ff0844, #ffb199)",
    features: { energy: 0.92, danceability: 0.55, acousticness: 0.01, valence: 0.62, tempo: 145 }
  },
  {
    id: 24,
    title: "Silent Valley",
    artist: "Folk & Feather",
    album: "Woodland Tales",
    genre: "Indie Acoustic",
    duration: "4:02",
    coverColor: "linear-gradient(135deg, #7028e4, #e5b2ca)",
    features: { energy: 0.28, danceability: 0.42, acousticness: 0.80, valence: 0.40, tempo: 88 }
  },
  {
    id: 25,
    title: "Deep Space Ambient",
    artist: "Vortex Loop",
    album: "Infinite Voids",
    genre: "Techno",
    duration: "7:00",
    coverColor: "linear-gradient(135deg, #182848, #4b6cb7)",
    features: { energy: 0.45, danceability: 0.50, acousticness: 0.35, valence: 0.20, tempo: 110 }
  }
];

const USERS = [
  {
    id: 0,
    name: "Sarah (Indie & Lofi)",
    age: 24,
    description: "Loves relaxing with acoustic melodies, study beats, and soft jazz.",
    history: [5, 7, 14], // Seed listened history
    preferredGenres: ["Indie Acoustic", "Lo-Fi", "Jazz"],
  },
  {
    id: 1,
    name: "Alex (Techno & Workout)",
    age: 28,
    description: "Wants high-tempo, heavy-energy tracks for gym and underground dance sessions.",
    history: [10, 11, 23],
    preferredGenres: ["Techno", "Rock", "Synthwave"],
  },
  {
    id: 2,
    name: "Mia (Synthwave & Pop)",
    age: 22,
    description: "Vibes to 80s futuristic synths, dance beats, and retro pop grooves.",
    history: [1, 3, 16],
    preferredGenres: ["Synthwave", "Pop"],
  },
  {
    id: 3,
    name: "John (Eclectic / Rock)",
    age: 35,
    description: "Classic rock fan but enjoys deep techno beats and electronic tracks.",
    history: [21, 22, 10],
    preferredGenres: ["Rock", "Techno"],
  },
  {
    id: 4,
    name: "Chloe (Jazz Chill)",
    age: 41,
    description: "Enjoys smooth saxophones, warm acoustics, and coffee shop backdrops.",
    history: [13, 14, 15, 6],
    preferredGenres: ["Jazz", "Indie Acoustic"],
  },
  {
    id: 5,
    name: "Marcus (Club DJ)",
    age: 26,
    description: "Constantly looking for danceable pop, synth hooks, and underground techno.",
    history: [18, 19, 11],
    preferredGenres: ["Pop", "Techno", "Synthwave"],
  },
  {
    id: 6,
    name: "Lily (Dream Lofi)",
    age: 19,
    description: "Usually listens on headphones while coding or sketching. Prefers soft, low-energy vibes.",
    history: [8, 9, 20],
    preferredGenres: ["Lo-Fi", "Indie Acoustic"],
  }
];

// User-Item sparse matrix representing rating behaviors (1 to 5 stars).
// Columns map to song IDs 1 to 25. Rows map to user IDs 0 to 6.
// null represents missing data (unrated) that the recommendation engine needs to predict.
const RATING_MATRIX = {
  // User 0: Sarah (Indie & Lofi)
  0: { 5: 5.0, 6: 4.5, 7: 5.0, 8: 4.8, 9: 4.5, 13: 4.0, 14: 4.2, 15: 3.8, 20: 4.5, 24: 4.0, 1: 2.0, 10: 1.0, 21: 1.5 },
  // User 1: Alex (Techno & Workout)
  1: { 10: 5.0, 11: 4.8, 12: 5.0, 21: 4.5, 22: 4.0, 23: 4.8, 1: 4.0, 3: 4.5, 5: 1.0, 7: 1.2, 8: 1.0, 14: 1.5, 15: 2.0 },
  // User 2: Mia (Synthwave & Pop)
  2: { 1: 5.0, 2: 4.2, 3: 5.0, 4: 4.5, 16: 4.8, 17: 4.0, 18: 4.6, 19: 4.5, 7: 3.0, 10: 3.5, 21: 2.0, 5: 2.5 },
  // User 3: John (Rock & Techno)
  3: { 21: 5.0, 22: 4.8, 23: 4.5, 10: 4.5, 11: 4.2, 12: 4.0, 1: 3.5, 3: 3.8, 16: 2.0, 7: 1.5, 13: 2.5 },
  // User 4: Chloe (Jazz Chill)
  4: { 13: 5.0, 14: 4.8, 15: 5.0, 5: 4.2, 6: 4.0, 7: 3.8, 8: 3.5, 20: 4.0, 10: 1.2, 11: 1.0, 23: 1.5 },
  // User 5: Marcus (Club DJ)
  5: { 18: 5.0, 19: 4.8, 16: 4.5, 1: 4.2, 3: 4.0, 10: 4.6, 11: 4.5, 12: 4.0, 5: 1.5, 8: 2.0, 14: 2.0 },
  // User 6: Lily (Dream Lofi)
  6: { 7: 5.0, 8: 5.0, 9: 4.8, 5: 4.5, 6: 4.2, 20: 4.6, 24: 4.5, 13: 3.5, 1: 1.5, 10: 1.0, 21: 1.0, 16: 2.0 }
};

// Context weights maps, showing how different contexts boost audio features
const CONTEXT_DEFS = {
  mood: {
    Energetic:   { energy: 0.4, danceability: 0.3, acousticness: -0.4, valence: 0.3, tempo: 20 },
    Focused:     { energy: -0.2, danceability: -0.3, acousticness: 0.3, valence: 0.1, tempo: -10 },
    Relaxed:     { energy: -0.4, danceability: -0.2, acousticness: 0.4, valence: 0.2, tempo: -20 },
    Melancholic: { energy: -0.3, danceability: -0.3, acousticness: 0.2, valence: -0.5, tempo: -15 }
  },
  activity: {
    Workout: { energy: 0.5, danceability: 0.4, acousticness: -0.5, valence: 0.2, tempo: 25 },
    Study:   { energy: -0.3, danceability: -0.4, acousticness: 0.5, valence: 0.1, tempo: -15 },
    Party:   { energy: 0.4, danceability: 0.5, acousticness: -0.4, valence: 0.4, tempo: 15 },
    Sleep:   { energy: -0.6, danceability: -0.5, acousticness: 0.6, valence: 0.0, tempo: -30 }
  },
  time: {
    Morning:   { energy: 0.2, danceability: 0.1, acousticness: 0.1, valence: 0.3, tempo: 5 },
    Afternoon: { energy: 0.3, danceability: 0.2, acousticness: -0.1, valence: 0.2, tempo: 10 },
    Evening:   { energy: 0.0, danceability: 0.1, acousticness: 0.1, valence: 0.1, tempo: 0 },
    Night:     { energy: -0.3, danceability: -0.1, acousticness: 0.3, valence: -0.1, tempo: -15 }
  }
};

// Export to window object for browser import
window.SONGS = SONGS;
window.USERS = USERS;
window.RATING_MATRIX = RATING_MATRIX;
window.CONTEXT_DEFS = CONTEXT_DEFS;
