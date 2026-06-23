// Harmonix ML Music Recommendation Engine - Dataset
// Updated with popular Telugu Songs and audio urls (royalty-free Indian tracks/flute loops as audio backings)

const SONGS = [
  {
    id: 1,
    title: "Naatu Naatu",
    artist: "Rahul Sipligunj & Kaala Bhairava",
    album: "RRR",
    genre: "Mass Dance",
    duration: "3:35",
    coverColor: "linear-gradient(135deg, #ff5e00, #ff0055)",
    audioUrl: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3", // Backing audio track
    features: { energy: 0.95, danceability: 0.92, acousticness: 0.08, valence: 0.88, tempo: 130 }
  },
  {
    id: 2,
    title: "Samajavaragamana",
    artist: "Sid Sriram",
    album: "Ala Vaikunthapurramuloo",
    genre: "Melodic Pop",
    duration: "3:40",
    coverColor: "linear-gradient(135deg, #00f2fe, #4facfe)",
    audioUrl: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3",
    features: { energy: 0.65, danceability: 0.72, acousticness: 0.35, valence: 0.78, tempo: 105 }
  },
  {
    id: 3,
    title: "Oo Antava Oo Oo Antava",
    artist: "Indravathi Chauhan",
    album: "Pushpa: The Rise",
    genre: "Mass Dance",
    duration: "3:48",
    coverColor: "linear-gradient(135deg, #f093fb, #f5576c)",
    audioUrl: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3",
    features: { energy: 0.88, danceability: 0.84, acousticness: 0.06, valence: 0.68, tempo: 122 }
  },
  {
    id: 4,
    title: "Butta Bomma",
    artist: "Armaan Malik",
    album: "Ala Vaikunthapurramuloo",
    genre: "Melodic Pop",
    duration: "3:18",
    coverColor: "linear-gradient(135deg, #43e97b, #38f9d7)",
    audioUrl: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-4.mp3",
    features: { energy: 0.78, danceability: 0.86, acousticness: 0.18, valence: 0.85, tempo: 118 }
  },
  {
    id: 5,
    title: "Inkem Inkem Inkem Kaavaale",
    artist: "Sid Sriram",
    album: "Geetha Govindam",
    genre: "Acoustic Classical",
    duration: "4:20",
    coverColor: "linear-gradient(135deg, #f6d365, #fda085)",
    audioUrl: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-5.mp3",
    features: { energy: 0.42, danceability: 0.58, acousticness: 0.78, valence: 0.62, tempo: 88 }
  },
  {
    id: 6,
    title: "Srivalli",
    artist: "Sid Sriram",
    album: "Pushpa: The Rise",
    genre: "Melodic Pop",
    duration: "3:44",
    coverColor: "linear-gradient(135deg, #a1c4fd, #c2e9fb)",
    audioUrl: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-6.mp3",
    features: { energy: 0.58, danceability: 0.64, acousticness: 0.42, valence: 0.58, tempo: 95 }
  },
  {
    id: 7,
    title: "O Rendu Prema Meghalila",
    artist: "Sreerama Chandra",
    album: "Baby",
    genre: "Melancholic Acoustic",
    duration: "4:15",
    coverColor: "linear-gradient(135deg, #cfd9df, #e2ebf0)",
    audioUrl: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-7.mp3",
    features: { energy: 0.38, danceability: 0.50, acousticness: 0.72, valence: 0.42, tempo: 84 }
  },
  {
    id: 8,
    title: "Priyathama Priyathama",
    artist: "Chinmayi Sripada",
    album: "Majili",
    genre: "Melancholic Acoustic",
    duration: "4:02",
    coverColor: "linear-gradient(135deg, #fbc2eb, #a6c1ee)",
    audioUrl: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-8.mp3",
    features: { energy: 0.32, danceability: 0.46, acousticness: 0.82, valence: 0.35, tempo: 80 }
  },
  {
    id: 9,
    title: "Adiga Adiga",
    artist: "Sid Sriram",
    album: "Ninnu Kori",
    genre: "Melancholic Pop",
    duration: "3:45",
    coverColor: "linear-gradient(135deg, #fdcbf1, #e6dee9)",
    audioUrl: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-9.mp3",
    features: { energy: 0.48, danceability: 0.54, acousticness: 0.62, valence: 0.38, tempo: 86 }
  },
  {
    id: 10,
    title: "Fear Song",
    artist: "Anirudh Ravichander",
    album: "Devara: Part 1",
    genre: "Mass Dance",
    duration: "3:15",
    coverColor: "linear-gradient(135deg, #434343, #000000)",
    audioUrl: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-10.mp3",
    features: { energy: 0.92, danceability: 0.80, acousticness: 0.04, valence: 0.52, tempo: 130 }
  },
  {
    id: 11,
    title: "Nee Chuttu Chuttu",
    artist: "Sid Sriram & Sanjana Kalmanje",
    album: "Skanda",
    genre: "Mass Dance",
    duration: "3:25",
    coverColor: "linear-gradient(135deg, #3b41c5, #a981fe)",
    audioUrl: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-11.mp3",
    features: { energy: 0.90, danceability: 0.88, acousticness: 0.05, valence: 0.76, tempo: 128 }
  },
  {
    id: 12,
    title: "Hoyna Hoyna",
    artist: "Inno Genga",
    album: "Nani's Gang Leader",
    genre: "Lo-Fi Chill",
    duration: "4:08",
    coverColor: "linear-gradient(135deg, #1e3c72, #2a5298)",
    audioUrl: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-12.mp3",
    features: { energy: 0.38, danceability: 0.74, acousticness: 0.52, valence: 0.70, tempo: 92 }
  },
  {
    id: 13,
    title: "Chitti Naa Bulbul Chitti",
    artist: "Ram Miriyala",
    album: "Jathi Ratnalu",
    genre: "Melodic Pop",
    duration: "3:10",
    coverColor: "linear-gradient(135deg, #243b55, #141e30)",
    audioUrl: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-13.mp3",
    features: { energy: 0.72, danceability: 0.82, acousticness: 0.28, valence: 0.86, tempo: 112 }
  },
  {
    id: 14,
    title: "Evare",
    artist: "Vijay Yesudas",
    album: "Premam (Telugu)",
    genre: "Melodic Pop",
    duration: "4:32",
    coverColor: "linear-gradient(135deg, #f857a6, #ff5858)",
    audioUrl: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-14.mp3",
    features: { energy: 0.52, danceability: 0.58, acousticness: 0.48, valence: 0.60, tempo: 96 }
  },
  {
    id: 15,
    title: "Dosti",
    artist: "Hemachandra",
    album: "RRR",
    genre: "Mass Dance",
    duration: "5:40",
    coverColor: "linear-gradient(135deg, #0575e6, #00f260)",
    audioUrl: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-15.mp3",
    features: { energy: 0.86, danceability: 0.56, acousticness: 0.12, valence: 0.48, tempo: 125 }
  },
  {
    id: 16,
    title: "Hukum (Telugu Version)",
    artist: "Anirudh Ravichander",
    album: "Jailer",
    genre: "Mass Dance",
    duration: "3:20",
    coverColor: "linear-gradient(135deg, #ff9a9e, #fecfef)",
    audioUrl: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-16.mp3",
    features: { energy: 0.94, danceability: 0.82, acousticness: 0.03, valence: 0.64, tempo: 126 }
  },
  {
    id: 17,
    title: "Chusa Chuthaane",
    artist: "Anurag Kulkarni",
    album: "Bheeshma",
    genre: "Melodic Pop",
    duration: "3:58",
    coverColor: "linear-gradient(135deg, #a18cd1, #fbc2eb)",
    audioUrl: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3",
    features: { energy: 0.74, danceability: 0.76, acousticness: 0.22, valence: 0.80, tempo: 115 }
  },
  {
    id: 18,
    title: "Nuvve Nuvve",
    artist: "K.S. Chithra",
    album: "Nuvve Nuvve",
    genre: "Acoustic Classical",
    duration: "4:45",
    coverColor: "linear-gradient(135deg, #fda085, #f6d365)",
    audioUrl: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3",
    features: { energy: 0.35, danceability: 0.52, acousticness: 0.75, valence: 0.50, tempo: 90 }
  },
  {
    id: 19,
    title: "Kallavaa",
    artist: "Sid Sriram",
    album: "Sita Ramam",
    genre: "Acoustic Classical",
    duration: "3:50",
    coverColor: "linear-gradient(135deg, #ee9ca7, #ffdde1)",
    audioUrl: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3",
    features: { energy: 0.40, danceability: 0.54, acousticness: 0.80, valence: 0.45, tempo: 85 }
  },
  {
    id: 20,
    title: "Mellaga Karagani",
    artist: "Narendra & Lipika",
    album: "Varsham",
    genre: "Melancholic Pop",
    duration: "4:12",
    coverColor: "linear-gradient(135deg, #d4fc79, #96e6a1)",
    audioUrl: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-4.mp3",
    features: { energy: 0.55, danceability: 0.60, acousticness: 0.55, valence: 0.48, tempo: 92 }
  },
  {
    id: 21,
    title: "Ranga Ranga Rangasthalanana",
    artist: "Rahul Sipligunj",
    album: "Rangasthalam",
    genre: "Mass Dance",
    duration: "4:05",
    coverColor: "linear-gradient(135deg, #870000, #190000)",
    audioUrl: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-5.mp3",
    features: { energy: 0.90, danceability: 0.85, acousticness: 0.15, valence: 0.82, tempo: 120 }
  },
  {
    id: 22,
    title: "Nee Kannu Neeli Samudram",
    artist: "Javed Ali",
    album: "Uppena",
    genre: "Acoustic Classical",
    duration: "5:12",
    coverColor: "linear-gradient(135deg, #e65c00, #f9d423)",
    audioUrl: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-6.mp3",
    features: { energy: 0.58, danceability: 0.62, acousticness: 0.68, valence: 0.56, tempo: 94 }
  },
  {
    id: 23,
    title: "Dharala",
    artist: "Sid Sriram",
    album: "Thimmarusu",
    genre: "Melodic Pop",
    duration: "3:30",
    coverColor: "linear-gradient(135deg, #ff0844, #ffb199)",
    audioUrl: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-7.mp3",
    features: { energy: 0.62, danceability: 0.68, acousticness: 0.38, valence: 0.70, tempo: 100 }
  },
  {
    id: 24,
    title: "Gundellonaa",
    artist: "Anirudh Ravichander",
    album: "Ori Devuda",
    genre: "Melodic Pop",
    duration: "4:02",
    coverColor: "linear-gradient(135deg, #7028e4, #e5b2ca)",
    audioUrl: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-8.mp3",
    features: { energy: 0.75, danceability: 0.78, acousticness: 0.20, valence: 0.88, tempo: 116 }
  },
  {
    id: 25,
    title: "Oye Oye",
    artist: "Siddharth",
    album: "Oye!",
    genre: "Lo-Fi Chill",
    duration: "4:20",
    coverColor: "linear-gradient(135deg, #182848, #4b6cb7)",
    audioUrl: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-9.mp3",
    features: { energy: 0.45, danceability: 0.68, acousticness: 0.58, valence: 0.65, tempo: 95 }
  }
];

const USERS = [
  {
    id: 0,
    name: "Sarah (Melodic & Classical)",
    age: 24,
    description: "Loves relaxing with acoustic melodies, classical strings, and soft vocals.",
    history: [5, 18, 19],
    preferredGenres: ["Acoustic Classical", "Melancholic Acoustic"],
  },
  {
    id: 1,
    name: "Alex (Mass Dance Beats)",
    age: 28,
    description: "Wants high-tempo, heavy-energy tracks for workout and energetic dance sessions.",
    history: [1, 3, 10, 11],
    preferredGenres: ["Mass Dance", "Melodic Pop"],
  },
  {
    id: 2,
    name: "Mia (Melodic Pop)",
    age: 22,
    description: "Vibes to modern pop tracks, catchy chorus hooks, and cheerful beats.",
    history: [2, 4, 13, 24],
    preferredGenres: ["Melodic Pop", "Lo-Fi Chill"],
  },
  {
    id: 3,
    name: "John (Heavy Beats / Mass)",
    age: 35,
    description: "Enjoys powerful soundtracks, massive orchestral scores, and high energy.",
    history: [15, 16, 21],
    preferredGenres: ["Mass Dance"],
  },
  {
    id: 4,
    name: "Chloe (Classic Instrumental)",
    age: 41,
    description: "Enjoys acoustic flutes, violins, and relaxing classical arrangements.",
    history: [5, 18, 22],
    preferredGenres: ["Acoustic Classical", "Lo-Fi Chill"],
  },
  {
    id: 5,
    name: "Marcus (Club DJ)",
    age: 26,
    description: "Constantly looking for danceable pop, heavy mass hooks, and modern remixes.",
    history: [3, 10, 11, 21],
    preferredGenres: ["Mass Dance", "Melodic Pop"],
  },
  {
    id: 6,
    name: "Lily (Dream Chill)",
    age: 19,
    description: "Usually listens on headphones while coding or sketching. Prefers soft, low-energy Telugu melodies.",
    history: [8, 9, 25],
    preferredGenres: ["Lo-Fi Chill", "Melancholic Acoustic"],
  }
];

// User-Item sparse matrix representing rating behaviors (1 to 5 stars).
// Columns map to song IDs 1 to 25. Rows map to user IDs 0 to 6.
const RATING_MATRIX = {
  0: { 5: 5.0, 18: 4.8, 19: 5.0, 7: 4.5, 8: 4.2, 9: 4.0, 22: 4.5, 25: 3.8, 1: 2.0, 10: 1.0, 21: 1.5 },
  1: { 1: 5.0, 3: 4.8, 10: 5.0, 11: 4.8, 16: 4.5, 21: 4.8, 4: 4.0, 13: 4.5, 5: 1.0, 7: 1.2, 8: 1.0, 19: 1.5 },
  2: { 2: 5.0, 4: 4.8, 13: 5.0, 24: 4.5, 14: 4.8, 17: 4.6, 6: 4.2, 12: 4.5, 7: 3.0, 10: 3.5, 21: 2.0, 5: 2.5 },
  3: { 15: 5.0, 16: 4.8, 21: 4.5, 1: 4.5, 3: 4.2, 10: 4.0, 11: 3.8, 4: 3.5, 17: 2.0, 7: 1.5, 18: 2.5 },
  4: { 5: 5.0, 18: 4.8, 22: 5.0, 19: 4.2, 7: 4.0, 8: 3.8, 25: 3.5, 12: 4.0, 10: 1.2, 11: 1.0, 21: 1.5 },
  5: { 3: 5.0, 10: 4.8, 11: 4.5, 21: 4.6, 1: 4.2, 16: 4.0, 4: 4.6, 13: 4.5, 5: 1.5, 8: 2.0, 19: 2.0 },
  6: { 8: 5.0, 9: 5.0, 25: 4.8, 7: 4.5, 12: 4.2, 18: 4.6, 22: 4.5, 19: 3.5, 1: 1.5, 10: 1.0, 21: 1.0, 4: 2.0 }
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

// ==========================================
// DYNAMIC 1000+ SONG DATA GENERATOR
// ==========================================
const teluguPrefixes = [
  "Nee", "Chinni", "Ranga", "Chitti", "Kallu", "Manasu", "Prema", "Raja", "Siri", "Bangaru",
  "Pilla", "Adiga", "Srivalli", "Nuvve", "Kala", "Gunde", "Pranam", "Vellipoke", "Ooru", "Dosti",
  "Katha", "Mellaga", "Chusa", "Skanda", "Skanda Mass", "DJ", "Tillu", "Baby", "Garam", "Dhamaka"
];
const teluguSuffixes = [
  "Chuttu", "Bulbul", "Ranga", "Naa Bulbul", "Chusi", "Kavale", "Meghalila", "Priyathama", "Samudram", "Vesta",
  "Raja", "Mava", "Kallaloo", "Pranama", "Ninnu", "Kori", "Geetha", "Glow", "Bhomma", "Antava",
  "Chinnadana", "Dheera", "Kallavaa", "Karagani", "Aagalamu", "Bulreddy", "Mass Beat", "Theme", "Sanchari", "Yedalo"
];
const teluguArtists = [
  "Sid Sriram", "Rahul Sipligunj", "Kaala Bhairava", "Anurag Kulkarni", "Armaan Malik", "Ram Miriyala", 
  "Vijay Yesudas", "Chinmayi Sripada", "Anirudh Ravichander", "K.S. Chithra", "Sreerama Chandra", 
  "S.P. Balasubrahmanyam", "Karthik", "Haricharan", "Shreya Ghoshal", "Inno Genga", "Sunitha", "Geetha Madhuri"
];
const teluguAlbums = [
  "Ala Vaikunthapurramuloo", "RRR", "Pushpa: The Rise", "Geetha Govindam", "Baby", "Majili", 
  "Ninnu Kori", "Devara: Part 1", "Skanda", "Jathi Ratnalu", "Sita Ramam", "Jailer", "Bheeshma", 
  "Gang Leader", "Oye!", "Varsham", "Uppena", "Arya", "Arya 2", "Magadheera", "Baahubali", "Baahubali 2"
];
const genresList = ["Mass Dance", "Melodic Pop", "Acoustic Classical", "Melancholic Acoustic", "Lo-Fi Chill"];

// Generate 1000 additional songs programmatically
for (let i = 26; i <= 1025; i++) {
  const genre = genresList[Math.floor(Math.random() * genresList.length)];
  
  const prefix = teluguPrefixes[Math.floor(Math.random() * teluguPrefixes.length)];
  const suffix = teluguSuffixes[Math.floor(Math.random() * teluguSuffixes.length)];
  let title = `${prefix} ${suffix}`;
  if (i % 3 === 0) title += ` (Part ${Math.floor(i / 100) + 1})`;

  const artist = teluguArtists[Math.floor(Math.random() * teluguArtists.length)];
  const album = teluguAlbums[Math.floor(Math.random() * teluguAlbums.length)];
  
  // Format duration (3:00 to 5:30)
  const min = Math.floor(Math.random() * 3) + 3;
  const sec = Math.floor(Math.random() * 60);
  const duration = `${min}:${sec < 10 ? '0' : ''}${sec}`;

  // Cover gradient color
  const color1 = '#' + Math.floor(Math.random()*16777215).toString(16).padStart(6, '0');
  const color2 = '#' + Math.floor(Math.random()*16777215).toString(16).padStart(6, '0');
  const coverColor = `linear-gradient(135deg, ${color1}, ${color2})`;

  // Realistic audio features mapping
  let features = {};
  if (genre === "Mass Dance") {
    features = {
      energy: Math.round((0.8 + Math.random() * 0.18) * 100) / 100,
      danceability: Math.round((0.78 + Math.random() * 0.18) * 100) / 100,
      acousticness: Math.round((0.01 + Math.random() * 0.15) * 100) / 100,
      valence: Math.round((0.6 + Math.random() * 0.35) * 100) / 100,
      tempo: Math.floor(115 + Math.random() * 25)
    };
  } else if (genre === "Melodic Pop") {
    features = {
      energy: Math.round((0.6 + Math.random() * 0.22) * 100) / 100,
      danceability: Math.round((0.65 + Math.random() * 0.22) * 100) / 100,
      acousticness: Math.round((0.15 + Math.random() * 0.3) * 100) / 100,
      valence: Math.round((0.55 + Math.random() * 0.33) * 100) / 100,
      tempo: Math.floor(95 + Math.random() * 25)
    };
  } else if (genre === "Acoustic Classical") {
    features = {
      energy: Math.round((0.3 + Math.random() * 0.25) * 100) / 100,
      danceability: Math.round((0.45 + Math.random() * 0.2) * 100) / 100,
      acousticness: Math.round((0.6 + Math.random() * 0.3) * 100) / 100,
      valence: Math.round((0.45 + Math.random() * 0.3) * 100) / 100,
      tempo: Math.floor(80 + Math.random() * 20)
    };
  } else if (genre === "Melancholic Acoustic") {
    features = {
      energy: Math.round((0.2 + Math.random() * 0.25) * 100) / 100,
      danceability: Math.round((0.35 + Math.random() * 0.2) * 100) / 100,
      acousticness: Math.round((0.65 + Math.random() * 0.25) * 100) / 100,
      valence: Math.round((0.2 + Math.random() * 0.3) * 100) / 100,
      tempo: Math.floor(70 + Math.random() * 20)
    };
  } else { // Lo-Fi Chill
    features = {
      energy: Math.round((0.3 + Math.random() * 0.2) * 100) / 100,
      danceability: Math.round((0.6 + Math.random() * 0.2) * 100) / 100,
      acousticness: Math.round((0.4 + Math.random() * 0.3) * 100) / 100,
      valence: Math.round((0.5 + Math.random() * 0.3) * 100) / 100,
      tempo: Math.floor(80 + Math.random() * 20)
    };
  }

  const audioUrl = `https://www.soundhelix.com/examples/mp3/SoundHelix-Song-${(i % 16) + 1}.mp3`;

  SONGS.push({
    id: i,
    title,
    artist,
    album,
    genre,
    duration,
    coverColor,
    audioUrl,
    features
  });
}

// Export to window object for browser import
window.SONGS = SONGS;
window.USERS = USERS;
window.RATING_MATRIX = RATING_MATRIX;
window.CONTEXT_DEFS = CONTEXT_DEFS;
