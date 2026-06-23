// Harmonix ML Music Recommendation Engine - Machine Learning Core
// Contains implementation of:
// 1. User-Based Collaborative Filtering (Pearson Correlation)
// 2. Content-Based Filtering (Feature Cosine Similarity)
// 3. Matrix Factorization (Latent Factors SVD with Stochastic Gradient Descent)
// 4. Contextual Feature Boosting

class MLEngine {
  constructor(songs, users, ratingMatrix, contextDefs) {
    this.songs = songs;
    this.users = users;
    this.ratingMatrix = ratingMatrix; // Sparsely populated { userId: { songId: rating } }
    this.contextDefs = contextDefs;

    // MF parameters
    this.numLatentFactors = 4;
    this.lr = 0.015; // Learning rate
    this.reg = 0.04; // Regularization parameter
    this.mfUserFactors = {}; // userId -> Array(k)
    this.mfSongFactors = {}; // songId -> Array(k)
    this.mfUserBiases = {};  // userId -> float
    this.mfSongBiases = {};  // songId -> float
    this.mfGlobalMean = 3.0;
    this.mfHistory = [];     // Array of { epoch, rmse }
    
    this.initMatrixFactorization();
  }

  // ==========================================
  // 1. USER-BASED COLLABORATIVE FILTERING (CF)
  // ==========================================

  // Calculate mean rating for a user
  getUserMeanRating(userId) {
    const ratings = this.ratingMatrix[userId];
    if (!ratings) return 3.0;
    const keys = Object.keys(ratings);
    if (keys.length === 0) return 3.0;
    const sum = keys.reduce((acc, songId) => acc + ratings[songId], 0);
    return sum / keys.length;
  }

  // Pearson Correlation Coefficient between User U and User V
  // Ranges from -1.0 (opposite) to +1.0 (identical tastes)
  calculatePearsonCorrelation(userU, userV) {
    const ratingsU = this.ratingMatrix[userU] || {};
    const ratingsV = this.ratingMatrix[userV] || {};

    const ratedSongsU = Object.keys(ratingsU).map(Number);
    const ratedSongsV = Object.keys(ratingsV).map(Number);

    // Find intersection of rated songs
    const commonSongs = ratedSongsU.filter(id => ratedSongsV.includes(id));
    if (commonSongs.length === 0) return 0;

    const meanU = this.getUserMeanRating(userU);
    const meanV = this.getUserMeanRating(userV);

    let num = 0;
    let denU = 0;
    let denV = 0;

    commonSongs.forEach(songId => {
      const diffU = ratingsU[songId] - meanU;
      const diffV = ratingsV[songId] - meanV;
      num += diffU * diffV;
      denU += diffU * diffU;
      denV += diffV * diffV;
    });

    if (denU === 0 || denV === 0) return 0;
    return num / (Math.sqrt(denU) * Math.sqrt(denV));
  }

  // Predicts rating for userU on songI using User-Based CF
  predictRatingUserCF(userU, songI) {
    // If user already rated, return actual rating
    if (this.ratingMatrix[userU] && this.ratingMatrix[userU][songI] !== undefined) {
      return this.ratingMatrix[userU][songI];
    }

    const meanU = this.getUserMeanRating(userU);
    let weightedSum = 0;
    let simSum = 0;

    // Find all users who rated songI
    for (let userV = 0; userV < this.users.length; userV++) {
      if (userV === userU) continue;
      
      const ratingsV = this.ratingMatrix[userV] || {};
      if (ratingsV[songI] !== undefined) {
        const sim = this.calculatePearsonCorrelation(userU, userV);
        
        // Thresholding similarity (only consider positively correlated users)
        if (sim > 0.1) {
          const meanV = this.getUserMeanRating(userV);
          weightedSum += sim * (ratingsV[songI] - meanV);
          simSum += Math.abs(sim);
        }
      }
    }

    if (simSum === 0) return meanU; // Fallback to user's average rating
    return meanU + (weightedSum / simSum);
  }

  // ==========================================
  // 2. CONTENT-BASED FILTERING (CB)
  // ==========================================

  // Normalizes song features into [0, 1] vector
  getSongFeatureVector(song) {
    // tempo normalized from [60, 160] scale
    const normTempo = Math.max(0, Math.min(1, (song.features.tempo - 60) / 100));
    return [
      song.features.energy,
      song.features.danceability,
      song.features.acousticness,
      song.features.valence,
      normTempo
    ];
  }

  // Create User Preference Vector based on their highly rated songs
  createUserPreferenceVector(userId) {
    const ratings = this.ratingMatrix[userId] || {};
    let vectorSum = [0, 0, 0, 0, 0];
    let weightSum = 0;

    // Aggregate features of songs rated >= 3.5
    Object.keys(ratings).forEach(songIdStr => {
      const songId = Number(songIdStr);
      const rating = ratings[songId];
      if (rating >= 3.5) {
        const song = this.songs.find(s => s.id === songId);
        if (song) {
          const featVec = this.getSongFeatureVector(song);
          // Scale features by their rating relative to threshold
          const weight = rating - 2.5; 
          for (let i = 0; i < 5; i++) {
            vectorSum[i] += featVec[i] * weight;
          }
          weightSum += weight;
        }
      }
    });

    // Fallback if user has no high ratings: use preferences based on history
    if (weightSum === 0) {
      const user = this.users.find(u => u.id === userId);
      if (user && user.history.length > 0) {
        user.history.forEach(songId => {
          const song = this.songs.find(s => s.id === songId);
          if (song) {
            const featVec = this.getSongFeatureVector(song);
            for (let i = 0; i < 5; i++) {
              vectorSum[i] += featVec[i];
            }
            weightSum += 1;
          }
        });
      }
    }

    if (weightSum === 0) {
      // Default fallback
      return [0.5, 0.5, 0.5, 0.5, 0.5];
    }

    return vectorSum.map(val => val / weightSum);
  }

  // Cosine Similarity between two vectors
  cosineSimilarity(vecA, vecB) {
    let dotProduct = 0;
    let normA = 0;
    let normB = 0;
    for (let i = 0; i < vecA.length; i++) {
      dotProduct += vecA[i] * vecB[i];
      normA += vecA[i] * vecA[i];
      normB += vecB[i] * vecB[i];
    }
    if (normA === 0 || normB === 0) return 0;
    return dotProduct / (Math.sqrt(normA) * Math.sqrt(normB));
  }

  // Calculates Content-Based Match Score [0.0 - 5.0 scale]
  predictRatingContentCB(userId, song) {
    const userPrefVec = this.createUserPreferenceVector(userId);
    const songFeatVec = this.getSongFeatureVector(song);
    const cosineSim = this.cosineSimilarity(userPrefVec, songFeatVec);

    // Incorporate Genre Match weight
    const user = this.users.find(u => u.id === userId);
    let genreMatch = 0;
    if (user && user.preferredGenres.includes(song.genre)) {
      genreMatch = 0.15; // 15% boost for matching genre
    }

    // Map [0, 1] cosine + boost -> 1.0 to 5.0 scale
    const rawScore = cosineSim * 0.85 + genreMatch;
    return 1.0 + (rawScore * 4.0);
  }

  // ==========================================================
  // 3. MATRIX FACTORIZATION (LATENT FACTORS VIA SGD SVD)
  // ==========================================================

  // Initializes User & Song factors with small random numbers
  initMatrixFactorization() {
    this.mfUserFactors = {};
    this.mfSongFactors = {};
    this.mfUserBiases = {};
    this.mfSongBiases = {};
    this.mfHistory = [];

    // Global Average of ratings
    let ratingSum = 0;
    let ratingCount = 0;
    
    Object.keys(this.ratingMatrix).forEach(uId => {
      const u = Number(uId);
      this.mfUserBiases[u] = 0;
      this.mfUserFactors[u] = Array.from({ length: this.numLatentFactors }, () => (Math.random() - 0.5) * 0.1);
      
      Object.keys(this.ratingMatrix[uId]).forEach(sId => {
        ratingSum += this.ratingMatrix[uId][sId];
        ratingCount++;
      });
    });

    this.mfGlobalMean = ratingCount > 0 ? ratingSum / ratingCount : 3.0;

    this.songs.forEach(song => {
      const s = song.id;
      this.mfSongBiases[s] = 0;
      this.mfSongFactors[s] = Array.from({ length: this.numLatentFactors }, () => (Math.random() - 0.5) * 0.1);
    });
  }

  // Train one epoch using SGD
  trainMFEpoch() {
    let squaredErrorSum = 0;
    let ratingCount = 0;

    // Shuffle interaction data points
    const dataPoints = [];
    Object.keys(this.ratingMatrix).forEach(uIdStr => {
      const uId = Number(uIdStr);
      Object.keys(this.ratingMatrix[uIdStr]).forEach(sIdStr => {
        const sId = Number(sIdStr);
        dataPoints.push({ u: uId, i: sId, rating: this.ratingMatrix[uIdStr][sIdStr] });
      });
    });

    // Shuffle array (Fisher-Yates)
    for (let i = dataPoints.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [dataPoints[i], dataPoints[j]] = [dataPoints[j], dataPoints[i]];
    }

    // Perform SGD updates
    dataPoints.forEach(({ u, i, rating }) => {
      const prediction = this.predictRatingMF(u, i);
      const err = rating - prediction;
      squaredErrorSum += err * err;
      ratingCount++;

      // Update biases
      this.mfUserBiases[u] += this.lr * (err - this.reg * this.mfUserBiases[u]);
      this.mfSongBiases[i] += this.lr * (err - this.reg * this.mfSongBiases[i]);

      // Update latent factors
      const p_u = [...this.mfUserFactors[u]];
      const q_i = [...this.mfSongFactors[i]];

      for (let f = 0; f < this.numLatentFactors; f++) {
        this.mfUserFactors[u][f] += this.lr * (err * q_i[f] - this.reg * p_u[f]);
        this.mfSongFactors[i][f] += this.lr * (err * p_u[f] - this.reg * q_i[f]);
      }
    });

    const rmse = ratingCount > 0 ? Math.sqrt(squaredErrorSum / ratingCount) : 0;
    return rmse;
  }

  // Predicts rating using user/item biases and dot product of latent factors
  predictRatingMF(userId, songId) {
    // If not initialized, fallback
    if (!this.mfUserFactors[userId] || !this.mfSongFactors[songId]) {
      return this.mfGlobalMean;
    }

    let dot = 0;
    for (let f = 0; f < this.numLatentFactors; f++) {
      dot += this.mfUserFactors[userId][f] * this.mfSongFactors[songId][f];
    }

    const prediction = this.mfGlobalMean + (this.mfUserBiases[userId] || 0) + (this.mfSongBiases[songId] || 0) + dot;
    // Bound prediction between 1.0 and 5.0
    return Math.max(1.0, Math.min(5.0, prediction));
  }

  // ==========================================
  // 4. CONTEXT-AWARE RANKING
  // ==========================================

  // Returns contextual score matching song features with target changes [0.0 - 5.0]
  getContextualMatchingScore(userId, song, contextState) {
    // Get User preferences average vector
    const userPrefVec = this.createUserPreferenceVector(userId);
    const userPrefs = {
      energy: userPrefVec[0],
      danceability: userPrefVec[1],
      acousticness: userPrefVec[2],
      valence: userPrefVec[3],
      tempo: 60 + userPrefVec[4] * 100
    };
    
    // Aggregate context changes
    let targetDeltas = { energy: 0, danceability: 0, acousticness: 0, valence: 0, tempo: 0 };
    let activeFactors = 0;

    Object.keys(contextState).forEach(category => {
      const value = contextState[category];
      if (value && this.contextDefs[category] && this.contextDefs[category][value]) {
        const delta = this.contextDefs[category][value];
        Object.keys(delta).forEach(feat => {
          targetDeltas[feat] += delta[feat];
        });
        activeFactors++;
      }
    });

    // If no context applied, matching is neutral
    if (activeFactors === 0) return 3.5;

    // Calculate dynamic target features based on user baseline + mood shifts
    const targetEnergy = Math.max(0.01, Math.min(0.99, userPrefs.energy + targetDeltas.energy));
    const targetDance  = Math.max(0.01, Math.min(0.99, userPrefs.danceability + targetDeltas.danceability));
    const targetAcous  = Math.max(0.01, Math.min(0.99, userPrefs.acousticness + targetDeltas.acousticness));
    const targetVal    = Math.max(0.01, Math.min(0.99, userPrefs.valence + targetDeltas.valence));
    const targetTempo  = Math.max(60, Math.min(160, userPrefs.tempo + targetDeltas.tempo));

    // Calculate distance (Euclidean metric) in normalized space
    const normTargetTempo = (targetTempo - 60) / 100;
    const normSongTempo = (song.features.tempo - 60) / 100;

    const diffSq = 
      Math.pow(song.features.energy - targetEnergy, 2) * 1.5 + // give energy higher priority
      Math.pow(song.features.danceability - targetDance, 2) * 1.2 +
      Math.pow(song.features.acousticness - targetAcous, 2) * 1.2 +
      Math.pow(song.features.valence - targetVal, 2) * 0.8 +
      Math.pow(normSongTempo - normTargetTempo, 2) * 1.0;

    const distance = Math.sqrt(diffSq);
    // Convert distance to standard score [1.0 to 5.0]. Smaller distance = higher score.
    const score = 5.0 - (distance / 2.38) * 4.0;
    return Math.max(1.0, score);
  }

  // ==========================================
  // HYBRID ENGINE INTEGRATOR
  // ==========================================

  // Returns all songs ranked with metadata and sub-scores breakdowns
  getRecommendations(userId, contextState, weights = { cf_user: 0.3, cf_mf: 0.2, cb: 0.3, context: 0.2 }) {
    // Check if any context is active
    const hasActiveContext = Object.values(contextState).some(val => val !== "");

    const list = this.songs.map(song => {
      const cfUserScore = this.predictRatingUserCF(userId, song.id);
      const cfMFScore = this.predictRatingMF(userId, song.id);
      const cbScore = this.predictRatingContentCB(userId, song);
      const contextScore = this.getContextualMatchingScore(userId, song, contextState);

      // Normalize weights
      const totalWeight = weights.cf_user + weights.cf_mf + weights.cb + weights.context;
      const wCFUser = weights.cf_user / totalWeight;
      const wCFMF = weights.cf_mf / totalWeight;
      const wCB = weights.cb / totalWeight;
      const wContext = weights.context / totalWeight;

      const finalScore = (cfUserScore * wCFUser) + (cfMFScore * wCFMF) + (cbScore * wCB) + (contextScore * wContext);

      // Flag if user already rated this song
      const userRatings = this.ratingMatrix[userId] || {};
      const alreadyRated = userRatings[song.id] !== undefined;

      return {
        song,
        finalScore: Math.round(finalScore * 100) / 100, // round to 2 decimals
        subScores: {
          cf_user: Math.round(cfUserScore * 100) / 100,
          cf_mf: Math.round(cfMFScore * 100) / 100,
          cb: Math.round(cbScore * 100) / 100,
          context: Math.round(contextScore * 100) / 100
        },
        alreadyRated
      };
    });

    // If a mood/context is selected, strictly filter out songs that do not match the context criteria (threshold 3.4)
    let filteredList = list;
    if (hasActiveContext) {
      filteredList = list.filter(item => item.subScores.context >= 3.4);
      
      // Fallback: If threshold is too strict and leaves no songs, return top 10 matches sorted by context
      if (filteredList.length === 0) {
        filteredList = [...list].sort((a, b) => b.subScores.context - a.subScores.context).slice(0, 10);
      }
    }

    // Sort descending by final score
    return filteredList.sort((a, b) => b.finalScore - a.finalScore);
  }
}

// Export for usage in window
window.MLEngine = MLEngine;
