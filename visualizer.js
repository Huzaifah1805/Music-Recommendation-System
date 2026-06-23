// Harmonix ML Music Recommendation Engine - Visualization Suite
// Handles rendering Canvas-based charts, heatmaps, and feature space maps

class MLVisualizer {
  constructor(engine) {
    this.engine = engine;
    this.hoveredSong = null;
  }

  // Helper to get sharp canvas rendering on High-DPI screens
  setupCanvas(canvas, width, height) {
    const ctx = canvas.getContext('2d');
    const dpr = window.devicePixelRatio || 1;
    canvas.width = width * dpr;
    canvas.height = height * dpr;
    canvas.style.width = `${width}px`;
    canvas.style.height = `${height}px`;
    ctx.scale(dpr, dpr);
    return ctx;
  }

  // ==========================================
  // 1. FEATURE SPACE 2D MAP (SCATTER PLOT)
  // ==========================================
  drawFeatureSpace(canvasId, recommendations, activeUserId, featureX = 'energy', featureY = 'acousticness') {
    const canvas = document.getElementById(canvasId);
    if (!canvas) return;

    const width = canvas.parentElement.clientWidth || 400;
    const height = 300;
    const ctx = this.setupCanvas(canvas, width, height);

    const padding = 45;
    const chartW = width - padding * 2;
    const chartH = height - padding * 2;

    // Draw background grid
    ctx.fillStyle = '#0f1424';
    ctx.fillRect(0, 0, width, height);

    ctx.strokeStyle = 'rgba(255,255,255,0.05)';
    ctx.lineWidth = 1;
    for (let i = 0; i <= 5; i++) {
      const x = padding + (chartW / 5) * i;
      const y = padding + (chartH / 5) * i;
      
      // Vertical grid line
      ctx.beginPath();
      ctx.moveTo(x, padding);
      ctx.lineTo(x, height - padding);
      ctx.stroke();

      // Horizontal grid line
      ctx.beginPath();
      ctx.moveTo(padding, y);
      ctx.lineTo(width - padding, y);
      ctx.stroke();
    }

    // Draw Axes Labels
    ctx.fillStyle = '#8f9cae';
    ctx.font = '10px "Inter", sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText(featureX.toUpperCase(), width / 2, height - 12);
    
    ctx.save();
    ctx.translate(15, height / 2);
    ctx.rotate(-Math.PI / 2);
    ctx.fillText(featureY.toUpperCase(), 0, 0);
    ctx.restore();

    // Map song values to X/Y chart coordinates
    const mapVal = (song, feat) => {
      let val = 0;
      if (feat === 'tempo') {
        val = (song.features.tempo - 60) / 100;
      } else {
        val = song.features[feat];
      }
      return Math.max(0, Math.min(1, val));
    };

    // Calculate User taste vector center
    const userPrefVec = this.engine.createUserPreferenceVector(activeUserId);
    const getPrefVal = (feat) => {
      const featIndices = { energy: 0, danceability: 1, acousticness: 2, valence: 3, tempo: 4 };
      return userPrefVec[featIndices[feat]];
    };

    const userX = padding + getPrefVal(featureX) * chartW;
    const userY = height - padding - getPrefVal(featureY) * chartH;

    // Highlight user's preference center area (Gaussian glow)
    const userGlow = ctx.createRadialGradient(userX, userY, 5, userX, userY, 60);
    userGlow.addColorStop(0, 'rgba(0, 242, 254, 0.15)');
    userGlow.addColorStop(1, 'rgba(0, 242, 254, 0)');
    ctx.fillStyle = userGlow;
    ctx.beginPath();
    ctx.arc(userX, userY, 60, 0, Math.PI * 2);
    ctx.fill();

    // Draw Song Points
    recommendations.forEach(rec => {
      const song = rec.song;
      const xVal = mapVal(song, featureX);
      const yVal = mapVal(song, featureY);

      const px = padding + xVal * chartW;
      const py = height - padding - yVal * chartH;

      // Color mapping: scale glow intensity with recommendation rank
      const isTopRec = recommendations.slice(0, 5).some(r => r.song.id === song.id);
      
      ctx.beginPath();
      if (isTopRec) {
        ctx.arc(px, py, 7, 0, Math.PI * 2);
        ctx.fillStyle = '#00f2fe';
        ctx.shadowColor = '#00f2fe';
        ctx.shadowBlur = 10;
      } else {
        ctx.arc(px, py, 5, 0, Math.PI * 2);
        // Base points color based on genre
        ctx.fillStyle = this.getGenreColor(song.genre);
        ctx.shadowBlur = 0;
      }
      ctx.fill();
      ctx.shadowBlur = 0; // Reset

      // Border for contrast
      ctx.strokeStyle = '#080d19';
      ctx.lineWidth = 1;
      ctx.stroke();

      // Tooltip handling
      if (this.hoveredSong && this.hoveredSong.id === song.id) {
        // Draw highlight ring
        ctx.strokeStyle = '#ffffff';
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        ctx.arc(px, py, 11, 0, Math.PI * 2);
        ctx.stroke();
      }
    });

    // Draw active user node
    ctx.beginPath();
    ctx.arc(userX, userY, 9, 0, Math.PI * 2);
    ctx.fillStyle = '#ff007f';
    ctx.strokeStyle = '#ffffff';
    ctx.lineWidth = 2;
    ctx.shadowColor = '#ff007f';
    ctx.shadowBlur = 8;
    ctx.fill();
    ctx.stroke();
    ctx.shadowBlur = 0; // Reset

    ctx.fillStyle = '#ffffff';
    ctx.font = 'bold 9px "Inter", sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText("YOU", userX, userY - 14);

    // Draw hovered song details box
    if (this.hoveredSong) {
      const rec = recommendations.find(r => r.song.id === this.hoveredSong.id);
      const xVal = mapVal(this.hoveredSong, featureX);
      const yVal = mapVal(this.hoveredSong, featureY);
      const px = padding + xVal * chartW;
      const py = height - padding - yVal * chartH;

      ctx.fillStyle = 'rgba(15, 20, 36, 0.95)';
      ctx.strokeStyle = '#00f2fe';
      ctx.lineWidth = 1;
      
      const boxW = 150;
      const boxH = 50;
      // Position dynamically to avoid clipping
      const bx = px + 15 + boxW > width ? px - 15 - boxW : px + 15;
      const by = py - 25;

      ctx.beginPath();
      ctx.roundRect(bx, by, boxW, boxH, 6);
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = '#ffffff';
      ctx.font = 'bold 10px "Inter", sans-serif';
      ctx.textAlign = 'left';
      ctx.fillText(this.hoveredSong.title, bx + 10, by + 16);
      
      ctx.fillStyle = '#8f9cae';
      ctx.font = '9px "Inter", sans-serif';
      ctx.fillText(this.hoveredSong.artist, bx + 10, by + 28);
      
      ctx.fillStyle = '#00f2fe';
      ctx.font = 'bold 9px "Inter", sans-serif';
      ctx.fillText(`Match Score: ${(rec ? rec.finalScore : 0).toFixed(2)}`, bx + 10, by + 40);
    }
  }

  // ==========================================
  // 2. USER-ITEM MATRIX HEATMAP
  // ==========================================
  drawUserItemMatrix(canvasId, activeUserId, selectedSongId) {
    const canvas = document.getElementById(canvasId);
    if (!canvas) return;

    const width = canvas.parentElement.clientWidth || 400;
    const height = 240;
    const ctx = this.setupCanvas(canvas, width, height);

    const leftMargin = 100;
    const topMargin = 30;
    const gridW = width - leftMargin - 15;
    const gridH = height - topMargin - 15;

    const numUsers = this.engine.users.length;
    
    // Display a maximum of 40 songs in the heatmap to keep cells readable.
    // Ensure the currently selected song is always included.
    const displaySongs = this.engine.songs.slice(0, 40);
    const selectedIdx = displaySongs.findIndex(s => s.id === selectedSongId);
    if (selectedIdx === -1) {
      const selectedSong = this.engine.songs.find(s => s.id === selectedSongId);
      if (selectedSong) {
        displaySongs[displaySongs.length - 1] = selectedSong;
      }
    }

    const numSongs = displaySongs.length;
    const cellW = gridW / numSongs;
    const cellH = gridH / numUsers;

    // Fill background
    ctx.fillStyle = '#0b0f19';
    ctx.fillRect(0, 0, width, height);

    // Row Labels (Users)
    this.engine.users.forEach((u, idx) => {
      ctx.fillStyle = idx === activeUserId ? '#00f2fe' : '#8f9cae';
      ctx.font = idx === activeUserId ? 'bold 10px "Inter", sans-serif' : '10px "Inter", sans-serif';
      ctx.textAlign = 'right';
      ctx.fillText(u.name.split(' ')[0], leftMargin - 10, topMargin + idx * cellH + cellH / 2 + 3);
      
      // Highlights background row for current user
      if (idx === activeUserId) {
        ctx.fillStyle = 'rgba(0, 242, 254, 0.04)';
        ctx.fillRect(leftMargin, topMargin + idx * cellH, gridW, cellH);
      }
    });

    // Draw Heatmap Cells
    for (let u = 0; u < numUsers; u++) {
      for (let s = 0; s < numSongs; s++) {
        const song = displaySongs[s];
        const ratings = this.engine.ratingMatrix[u] || {};
        const rating = ratings[song.id];

        const cx = leftMargin + s * cellW;
        const cy = topMargin + u * cellH;

        if (rating !== undefined) {
          // Explicit ratings: Scale from dark purple (1.0) to brilliant teal (5.0)
          const ratio = (rating - 1.0) / 4.0; // 0 to 1
          ctx.fillStyle = this.getHeatmapColor(ratio, false);
          ctx.fillRect(cx + 1, cy + 1, cellW - 2, cellH - 2);

          // Star rating indicator inside cell
          ctx.fillStyle = 'rgba(255,255,255,0.7)';
          ctx.font = '8px sans-serif';
          ctx.textAlign = 'center';
          if (cellW > 12) {
            ctx.fillText(rating.toFixed(0), cx + cellW / 2, cy + cellH / 2 + 3);
          }
        } else {
          // Unrated items: Predict with Matrix Factorization
          const predicted = this.engine.predictRatingMF(u, song.id);
          const ratio = (predicted - 1.0) / 4.0;
          ctx.fillStyle = this.getHeatmapColor(ratio, true); // True = prediction representation
          ctx.fillRect(cx + 1, cy + 1, cellW - 2, cellH - 2);

          // Prediction indicator
          if (cellW > 12) {
            ctx.fillStyle = 'rgba(255,255,255,0.25)';
            ctx.font = '7px "Inter", sans-serif';
            ctx.textAlign = 'center';
            ctx.fillText(predicted.toFixed(0), cx + cellW / 2, cy + cellH / 2 + 3);
          }
        }

        // Draw selection frame for the playing/selected song
        if (song.id === selectedSongId) {
          ctx.strokeStyle = '#ff007f';
          ctx.lineWidth = 1.5;
          ctx.strokeRect(cx, cy, cellW, cellH);
        }
      }
    }

    // Top Header Labels (Songs IDs)
    ctx.fillStyle = '#5a6e85';
    ctx.font = '9px "Inter", sans-serif';
    ctx.textAlign = 'center';
    for (let s = 0; s < numSongs; s++) {
      const cx = leftMargin + s * cellW;
      ctx.fillText(displaySongs[s].id, cx + cellW / 2, topMargin - 8);
    }
  }

  // ==========================================
  // 3. MATRIX FACTORIZATION LOSS CURVE
  // ==========================================
  drawLossCurve(canvasId, mfHistory) {
    const canvas = document.getElementById(canvasId);
    if (!canvas) return;

    const width = canvas.parentElement.clientWidth || 400;
    const height = 150;
    const ctx = this.setupCanvas(canvas, width, height);

    ctx.fillStyle = '#0f1424';
    ctx.fillRect(0, 0, width, height);

    if (mfHistory.length === 0) {
      ctx.fillStyle = '#8f9cae';
      ctx.font = '11px "Inter", sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText("Matrix Factorization not started yet.", width / 2, height / 2);
      return;
    }

    const padding = 25;
    const chartW = width - padding * 2;
    const chartH = height - padding * 2;

    const maxEpochs = Math.max(50, mfHistory.length);
    const minLoss = 0.0;
    
    // Find max loss to scale
    const losses = mfHistory.map(h => h.rmse);
    const maxLoss = Math.max(1.5, ...losses) * 1.1;

    // Draw grid axes
    ctx.strokeStyle = 'rgba(255,255,255,0.05)';
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(padding, padding);
    ctx.lineTo(padding, height - padding);
    ctx.lineTo(width - padding, height - padding);
    ctx.stroke();

    // Plot RMSE curve line
    ctx.beginPath();
    mfHistory.forEach((pt, index) => {
      const x = padding + (index / maxEpochs) * chartW;
      const y = height - padding - ((pt.rmse - minLoss) / (maxLoss - minLoss)) * chartH;
      if (index === 0) {
        ctx.moveTo(x, y);
      } else {
        ctx.lineTo(x, y);
      }
    });

    ctx.strokeStyle = '#ff007f';
    ctx.lineWidth = 2;
    ctx.stroke();

    // Area under loss curve
    if (mfHistory.length > 0) {
      ctx.lineTo(padding + ((mfHistory.length - 1) / maxEpochs) * chartW, height - padding);
      ctx.lineTo(padding, height - padding);
      const gradient = ctx.createLinearGradient(0, padding, 0, height - padding);
      gradient.addColorStop(0, 'rgba(255, 0, 127, 0.15)');
      gradient.addColorStop(1, 'rgba(255, 0, 127, 0)');
      ctx.fillStyle = gradient;
      ctx.fill();
    }

    // Print current RMSE info
    const currentRMSE = mfHistory[mfHistory.length - 1].rmse.toFixed(4);
    ctx.fillStyle = '#ffffff';
    ctx.font = 'bold 10px "Inter", sans-serif';
    ctx.textAlign = 'right';
    ctx.fillText(`RMSE: ${currentRMSE}`, width - padding - 5, padding + 12);
    ctx.fillStyle = '#8f9cae';
    ctx.fillText(`Epoch: ${mfHistory[mfHistory.length - 1].epoch}`, width - padding - 5, padding + 26);
  }

  // ==========================================
  // 4. RADAR PROFILE CHART
  // ==========================================
  drawRadarProfile(canvasId, activeUserId, recommendations) {
    const canvas = document.getElementById(canvasId);
    if (!canvas) return;

    const width = canvas.parentElement.clientWidth || 400;
    const height = 220;
    const ctx = this.setupCanvas(canvas, width, height);

    ctx.fillStyle = '#0f1424';
    ctx.fillRect(0, 0, width, height);

    const cx = width / 2;
    const cy = height / 2 + 10;
    const maxRadius = Math.min(width, height) / 2 - 30;

    const features = ['energy', 'danceability', 'acousticness', 'valence', 'tempo'];
    const featureLabels = ['Energy', 'Danceability', 'Acousticness', 'Valence', 'Tempo'];

    // Get User preferences average vector
    const userPrefVec = this.engine.createUserPreferenceVector(activeUserId);

    // Get average of top 5 recommendations
    const topRecs = recommendations.slice(0, 5);
    const recAvgVec = [0, 0, 0, 0, 0];
    
    topRecs.forEach(r => {
      const vec = this.engine.getSongFeatureVector(r.song);
      for (let i = 0; i < 5; i++) {
        recAvgVec[i] += vec[i];
      }
    });
    if (topRecs.length > 0) {
      for (let i = 0; i < 5; i++) recAvgVec[i] /= topRecs.length;
    }

    // Draw Concentric Radar Grid
    ctx.strokeStyle = 'rgba(255,255,255,0.06)';
    ctx.lineWidth = 1;
    for (let r = 1; r <= 4; r++) {
      const radius = (maxRadius / 4) * r;
      ctx.beginPath();
      for (let i = 0; i < 5; i++) {
        const angle = (Math.PI * 2 / 5) * i - Math.PI / 2;
        const x = cx + Math.cos(angle) * radius;
        const y = cy + Math.sin(angle) * radius;
        if (i === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.closePath();
      ctx.stroke();
    }

    // Draw Spokes & Labels
    ctx.fillStyle = '#8f9cae';
    ctx.font = '10px "Inter", sans-serif';
    ctx.textAlign = 'center';
    
    for (let i = 0; i < 5; i++) {
      const angle = (Math.PI * 2 / 5) * i - Math.PI / 2;
      const rx = Math.cos(angle);
      const ry = Math.sin(angle);

      // Spoke line
      ctx.beginPath();
      ctx.moveTo(cx, cy);
      ctx.lineTo(cx + rx * maxRadius, cy + ry * maxRadius);
      ctx.stroke();

      // Labels placement
      const lx = cx + rx * (maxRadius + 18);
      const ly = cy + ry * (maxRadius + 10) + 3;
      ctx.fillText(featureLabels[i], lx, ly);
    }

    // Draw User Taste Polygon (Purple)
    this.drawRadarPolygon(ctx, cx, cy, maxRadius, userPrefVec, 'rgba(255, 0, 127, 0.4)', '#ff007f');

    // Draw Recommendation Profile Polygon (Teal)
    this.drawRadarPolygon(ctx, cx, cy, maxRadius, recAvgVec, 'rgba(0, 242, 254, 0.35)', '#00f2fe');

    // Draw Legend
    ctx.font = '9px "Inter", sans-serif';
    ctx.textAlign = 'left';

    ctx.fillStyle = '#ff007f';
    ctx.fillRect(15, 15, 10, 10);
    ctx.fillStyle = '#ffffff';
    ctx.fillText("Your Preferences", 30, 23);

    ctx.fillStyle = '#00f2fe';
    ctx.fillRect(130, 15, 10, 10);
    ctx.fillStyle = '#ffffff';
    ctx.fillText("Recommendations (Avg)", 145, 23);
  }

  drawRadarPolygon(ctx, cx, cy, maxRadius, vec, fillColor, strokeColor) {
    ctx.beginPath();
    for (let i = 0; i < 5; i++) {
      const angle = (Math.PI * 2 / 5) * i - Math.PI / 2;
      const radius = vec[i] * maxRadius;
      const x = cx + Math.cos(angle) * radius;
      const y = cy + Math.sin(angle) * radius;
      if (i === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    }
    ctx.closePath();
    ctx.fillStyle = fillColor;
    ctx.fill();
    ctx.strokeStyle = strokeColor;
    ctx.lineWidth = 2;
    ctx.stroke();
  }

  // ==========================================
  // HELPERS
  // ==========================================
  getGenreColor(genre) {
    switch (genre) {
      case "Synthwave": return '#ff007f';
      case "Lo-Fi": return '#a6c1ee';
      case "Indie Acoustic": return '#fda085';
      case "Techno": return '#7f00ff';
      case "Jazz": return '#4facfe';
      case "Pop": return '#ffd1ff';
      case "Rock": return '#ff0844';
      default: return '#ffffff';
    }
  }

  getHeatmapColor(ratio, isPrediction) {
    // Ground truth ratings: purple/blue (low) -> green/teal (high)
    // Predictions: same colors but with 50% opacity/lighter patterns
    const r = Math.round(25 - ratio * 25);
    const g = Math.round(15 + ratio * 220);
    const b = Math.round(40 + ratio * 200);
    const alpha = isPrediction ? 0.35 : 0.95;
    return `rgba(${r}, ${g}, ${b}, ${alpha})`;
  }

  // Hover detection inside scatter plot canvas
  detectSongHover(canvasId, mouseX, mouseY, recommendations, featureX, featureY) {
    const canvas = document.getElementById(canvasId);
    if (!canvas) return null;

    const width = canvas.clientWidth;
    const height = 300;
    const padding = 45;
    const chartW = width - padding * 2;
    const chartH = height - padding * 2;

    const mapVal = (song, feat) => {
      let val = 0;
      if (feat === 'tempo') {
        val = (song.features.tempo - 60) / 100;
      } else {
        val = song.features[feat];
      }
      return Math.max(0, Math.min(1, val));
    };

    let foundSong = null;
    recommendations.forEach(rec => {
      const song = rec.song;
      const xVal = mapVal(song, featureX);
      const yVal = mapVal(song, featureY);

      const px = padding + xVal * chartW;
      const py = height - padding - yVal * chartH;

      const dist = Math.sqrt(Math.pow(mouseX - px, 2) + Math.pow(mouseY - py, 2));
      if (dist < 10) {
        foundSong = song;
      }
    });

    this.hoveredSong = foundSong;
    return foundSong;
  }
}

// Export for usage in window
window.MLVisualizer = MLVisualizer;
