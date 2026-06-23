// Harmonix ML Music Recommendation Engine - Main Controller
// Binds UI events, manages playback simulations, and updates ML computations/visualizations

document.addEventListener('DOMContentLoaded', () => {
  // 1. Initial State Definition
  const state = {
    activeUserId: 0,
    selectedSongId: 1,
    playingSong: null,
    isPlaying: false,
    playbackTime: 0, // current progress in seconds
    playbackDuration: 222, // total song duration in seconds
    playbackInterval: null,
    volume: 0.75,
    contextState: { mood: '', activity: '', time: '' },
    weights: { cf_user: 0.3, cf_mf: 0.2, cb: 0.3, context: 0.2 },
    featureX: 'energy',
    featureY: 'acousticness',
    showExplanations: false,
    autoTrainInterval: null,
    isAutoTraining: false
  };

  // Local storage cache for Spotify results to persist resolved tracks back in dataset
  let spotifyCache = {};
  try {
    const cached = localStorage.getItem('spotify_cache');
    if (cached) {
      spotifyCache = JSON.parse(cached);
    }
  } catch (e) {
    console.error("Failed to parse spotify_cache:", e);
  }

  // Instantiate ML Core & Visualizer Suite
  const engine = new window.MLEngine(window.SONGS, window.USERS, window.RATING_MATRIX, window.CONTEXT_DEFS);
  const visualizer = new window.MLVisualizer(engine);

  // Initialize elements reference
  const userSelector = document.getElementById('user-selector');
  const userProfileDesc = document.getElementById('user-profile-desc');
  
  // Tab Elements
  const navItems = document.querySelectorAll('.nav-item');
  const tabPanels = document.querySelectorAll('.tab-panel');

  // Sliders Reference
  const sliders = {
    cf_user: document.getElementById('weight-cf-user'),
    cf_mf: document.getElementById('weight-cf-mf'),
    cb: document.getElementById('weight-cb'),
    context: document.getElementById('weight-context')
  };

  // Context Toggles
  const contextMood = document.getElementById('context-mood');
  const contextActivity = document.getElementById('context-activity');
  const contextTime = document.getElementById('context-time');

  // Player Elements
  const btnPlayPause = document.getElementById('btn-play-pause');
  const playPauseIcon = document.getElementById('play-pause-icon');
  const btnPrev = document.getElementById('btn-prev');
  const btnNext = document.getElementById('btn-next-track');
  const miniTitle = document.getElementById('mini-title');
  const miniArtist = document.getElementById('mini-artist');
  const playerSongTitle = document.getElementById('player-song-title');
  const playerSongArtist = document.getElementById('player-song-artist');
  const playerSongAlbum = document.getElementById('player-song-album');
  const playerArtMini = document.getElementById('player-art-mini');
  const currentAlbumArt = document.getElementById('current-album-art');
  const visualizerBars = document.getElementById('visualizer-bars');
  const progressContainer = document.getElementById('progress-container');
  const progressBarFill = document.getElementById('progress-bar-fill');
  const currentTimeLabel = document.getElementById('current-time');
  const totalDurationLabel = document.getElementById('total-duration');
  const volumeContainer = document.getElementById('volume-container');
  const volumeFill = document.getElementById('volume-fill');

  // SVD Trainer Elements
  const btnTrainEpochs = document.getElementById('btn-train-epochs');
  const btnTrainLoop = document.getElementById('btn-train-loop');
  const btnTrainReset = document.getElementById('btn-train-reset');
  const mfLrInput = document.getElementById('mf-lr');
  const mfLrValLabel = document.getElementById('lr-val');
  const mfFactorsInput = document.getElementById('mf-factors');
  const mfFactorsLabel = document.getElementById('latent-factors-val');
  const trainerLogs = document.getElementById('trainer-logs');

  // Dimension Selectors for Feature Map
  const mapFeatureXSelect = document.getElementById('map-feature-x');
  const mapFeatureYSelect = document.getElementById('map-feature-y');

  // Genre legends population
  const genreLegendsContainer = document.getElementById('genre-legends-container');

  // 2. Initialize UI Components
  function initUI() {
    // Apply cached Spotify information to dataset songs
    engine.songs.forEach(song => {
      if (spotifyCache[song.id]) {
        const cachedData = spotifyCache[song.id];
        song.spotifyId = cachedData.id;
        song.spotifyUrl = cachedData.url;
        song.spotifyName = cachedData.name;
        song.spotifyArtist = cachedData.artist;
      }
    });

    // Populate Users selection dropdown
    engine.users.forEach(user => {
      const option = document.createElement('option');
      option.value = user.id;
      option.textContent = user.name;
      userSelector.appendChild(option);
    });

    updateUserProfileDesc();

    // Populate Genre Legends
    const uniqueGenres = [...new Set(engine.songs.map(s => s.genre))];
    genreLegendsContainer.innerHTML = '';
    uniqueGenres.forEach(genre => {
      const item = document.createElement('div');
      item.className = 'genre-legend-item';
      
      const box = document.createElement('div');
      box.className = 'genre-color-box';
      box.style.backgroundColor = visualizer.getGenreColor(genre);
      
      const span = document.createElement('span');
      span.textContent = genre;
      
      item.appendChild(box);
      item.appendChild(span);
      genreLegendsContainer.appendChild(item);
    });

    // Select first song by default
    selectSong(engine.songs[0].id);

    // Initial calculations & renders
    recalculateRecommendations();
    drawActiveTabVisuals();
  }

  // 3. Update active user summary profile description
  function updateUserProfileDesc() {
    const user = engine.users[state.activeUserId];
    if (user) {
      userProfileDesc.innerHTML = `
        <p><strong>Age:</strong> ${user.age}</p>
        <p style="margin-top: 4px;"><strong>Tastes:</strong> ${user.preferredGenres.join(', ')}</p>
        <p style="margin-top: 6px; font-style: italic;">"${user.description}"</p>
      `;
    }
  }

  // 4. Recommendation Pipeline Execution & UI Rendering
  let currentRecs = [];
  function recalculateRecommendations() {
    currentRecs = engine.getRecommendations(state.activeUserId, state.contextState, state.weights);
    renderRecommendationsTable();
  }

  function renderRecommendationsTable() {
    const tbody = document.getElementById('recommendations-tbody');
    tbody.innerHTML = '';

    currentRecs.forEach((rec, idx) => {
      const song = rec.song;
      const tr = document.createElement('tr');
      
      if (song.id === state.selectedSongId) {
        tr.className = 'playing';
      }

      // Handle explanations columns toggle
      const table = document.querySelector('.songs-table');
      if (state.showExplanations) {
        table.classList.add('show-explain');
      } else {
        table.classList.remove('show-explain');
      }

      tr.innerHTML = `
        <td>${idx + 1}</td>
        <td>
          <div style="font-weight: 600;">${song.title}</div>
          <div style="font-size: 11px; color: var(--text-muted);">${song.artist}</div>
        </td>
        <td><span style="font-size: 11px; padding: 2px 6px; border-radius: 12px; background: rgba(255,255,255,0.05);">${song.genre}</span></td>
        <td class="col-explain col-explain-val">${rec.subScores.cf_user.toFixed(2)}</td>
        <td class="col-explain col-explain-val">${rec.subScores.cf_mf.toFixed(2)}</td>
        <td class="col-explain col-explain-val">${rec.subScores.cb.toFixed(2)}</td>
        <td class="col-explain col-explain-val">${rec.subScores.context.toFixed(2)}</td>
        <td><span class="score-badge">${rec.finalScore.toFixed(2)}</span></td>
      `;

      tr.addEventListener('click', () => {
        selectSong(song.id);
        if (!state.isPlaying) {
          togglePlayback();
        } else {
          // Restart progression
          resetPlaybackProgress();
        }
      });

      tbody.appendChild(tr);
    });
  }

  // 5. YouTube Player API & Web Audio API Telugu/Carnatic Synthesizer Accompaniment
  let ytPlayer = null;
  let ytReady = false;
  let audioCtx = null;
  let synthGainNode = null;
  let synthInterval = null;
  let currentOscillators = [];
  let currentStep = 0;
  let progressInterval = null;

  // Load YouTube IFrame Player API script asynchronously
  const tag = document.createElement('script');
  tag.src = "https://www.youtube.com/iframe_api";
  const firstScriptTag = document.getElementsByTagName('script')[0];
  firstScriptTag.parentNode.insertBefore(tag, firstScriptTag);

  // Global callback required by YouTube IFrame API
  window.onYouTubeIframeAPIReady = function() {
    ytPlayer = new YT.Player('yt-player-placeholder', {
      height: '100%',
      width: '100%',
      videoId: 'RWR7G8a5l1E', // default seed
      playerVars: {
        'playsinline': 1,
        'controls': 0,      // Hide native controls
        'disablekb': 1,      // Disable keyboard shortcuts
        'rel': 0,            // Don't show related videos from other channels
        'modestbranding': 1, // Minimize YouTube logo
        'autoplay': 0
      },
      events: {
        'onReady': onPlayerReady,
        'onStateChange': onPlayerStateChange
      }
    });
  };

  function onPlayerReady(event) {
    ytReady = true;
    if (ytPlayer && typeof ytPlayer.setVolume === 'function') {
      ytPlayer.setVolume(state.volume * 100);
    }
  }

  function onPlayerStateChange(event) {
    // Sync UI play state with YouTube player state
    // event.data: 1 = playing, 2 = paused, 0 = ended
    if (event.data === 1) {
      state.isPlaying = true;
      playPauseIcon.innerHTML = '<rect x="6" y="4" width="4" height="16"/><rect x="14" y="4" width="4" height="16"/>';
      visualizerBars.classList.add('animating');
      document.getElementById('youtube-player-container').style.opacity = '1';
      startProgressPolling();
      startSynthSequencer();
    } else {
      state.isPlaying = false;
      playPauseIcon.innerHTML = '<polygon points="5 3 19 12 5 21 5 3"/>';
      visualizerBars.classList.remove('animating');
      document.getElementById('youtube-player-container').style.opacity = '0';
      stopProgressPolling();
      stopSynthSequencer();

      if (event.data === 0) { // ENDED
        playNextSong();
      }
    }
  }

  function startProgressPolling() {
    stopProgressPolling();
    progressInterval = setInterval(() => {
      if (ytPlayer && ytReady && typeof ytPlayer.getCurrentTime === 'function') {
        state.playbackTime = Math.floor(ytPlayer.getCurrentTime());
        updatePlaybackProgressUI();
      }
    }, 500);
  }

  function stopProgressPolling() {
    if (progressInterval) {
      clearInterval(progressInterval);
      progressInterval = null;
    }
  }

  // Carnatic Mohana Raga scale (equivalent to Major Pentatonic scale: C, D, E, G, A)
  // Traditional Telugu melodies frequently use this scale for an uplifting acoustic/classical feel.
  const mohanaRagaFrequencies = [261.63, 293.66, 329.63, 392.00, 440.00, 523.25, 587.33, 659.25, 783.99, 880.00];
  const deepDroneFrequencies = [130.81, 146.83, 164.81, 196.00]; // lower octaves for drone backing

  function initAudioContext() {
    if (!audioCtx) {
      audioCtx = new (window.AudioContext || window.webkitAudioContext)();
      synthGainNode = audioCtx.createGain();
      synthGainNode.gain.setValueAtTime(state.volume * 0.15, audioCtx.currentTime); // keep synth at 15% volume so it accompanies the track nicely
      synthGainNode.connect(audioCtx.destination);
    }
    if (audioCtx.state === 'suspended') {
      audioCtx.resume();
    }
  }

  function updateSpotifyUI(song) {
    const spotifyMeta = document.getElementById('spotify-meta');
    const spotifyMetaName = document.getElementById('spotify-meta-name');
    const spotifyMetaUrl = document.getElementById('spotify-meta-url');

    if (!spotifyMeta || !spotifyMetaName || !spotifyMetaUrl) return;

    if (song && song.spotifyName && song.spotifyUrl) {
      spotifyMeta.style.display = 'block';
      spotifyMetaName.textContent = `${song.spotifyName} - ${song.spotifyArtist || song.artist}`;
      spotifyMetaUrl.href = song.spotifyUrl;
      spotifyMetaUrl.textContent = song.spotifyUrl;
    } else {
      spotifyMeta.style.display = 'none';
      spotifyMetaName.textContent = '';
      spotifyMetaUrl.href = '#';
      spotifyMetaUrl.textContent = '';
    }
  }

  async function syncSpotifyTrack(song) {
    const spotifyWidget = document.getElementById('spotify-widget');
    const spotifyLink = document.getElementById('spotify-link');
    const tokenInput = document.getElementById('spotify-token');
    const token = tokenInput ? tokenInput.value.trim() : '';

    // If song already has Spotify data resolved, use it directly!
    if (song.spotifyId && song.spotifyUrl) {
      if (spotifyWidget) spotifyWidget.src = `https://open.spotify.com/embed/track/${song.spotifyId}`;
      if (spotifyLink) spotifyLink.href = song.spotifyUrl;
      updateSpotifyUI(song);
      return;
    }

    if (token) {
      try {
        const query = `track:${song.title} artist:${song.artist}`;
        const response = await fetch(`https://api.spotify.com/v1/search?q=${encodeURIComponent(query)}&type=track&limit=1`, {
          headers: {
            'Authorization': `Bearer ${token}`
          }
        });

        if (response.ok) {
          const data = await response.json();
          if (data.tracks && data.tracks.items.length > 0) {
            const track = data.tracks.items[0];
            
            // Store inside song object in dataset!
            song.spotifyId = track.id;
            song.spotifyUrl = track.external_urls.spotify;
            song.spotifyName = track.name;
            song.spotifyArtist = track.artists.map(a => a.name).join(', ');

            // Store inside persistent localStorage cache
            spotifyCache[song.id] = {
              id: track.id,
              url: track.external_urls.spotify,
              name: track.name,
              artist: track.artists.map(a => a.name).join(', ')
            };
            localStorage.setItem('spotify_cache', JSON.stringify(spotifyCache));

            if (spotifyWidget) spotifyWidget.src = `https://open.spotify.com/embed/track/${track.id}`;
            if (spotifyLink) spotifyLink.href = track.external_urls.spotify;
            updateSpotifyUI(song);
            return;
          }
        } else if (response.status === 401) {
          console.warn("Spotify token expired or unauthorized.");
        }
      } catch (e) {
        console.error("Failed to query Spotify Search API:", e);
      }
    }

    // Fallback: point to Spotify web search query and load a default track ID
    const fallbackSearch = `https://open.spotify.com/search/${encodeURIComponent(song.title + ' ' + song.artist)}`;
    if (spotifyLink) spotifyLink.href = fallbackSearch;
    if (spotifyWidget) spotifyWidget.src = `https://open.spotify.com/embed/track/2Wn9hIeCqXN73aVnLg6vVb`; // default track placeholder
    updateSpotifyUI(null);
  }

  function selectSong(songId) {
    state.selectedSongId = songId;
    const song = engine.songs.find(s => s.id === songId);
    if (!song) return;

    state.playingSong = song;

    // Parse duration (e.g. "3:42") into seconds
    const parts = song.duration.split(':');
    state.playbackDuration = parseInt(parts[0], 10) * 60 + parseInt(parts[1], 10);
    totalDurationLabel.textContent = song.duration;

    // Update player displays
    miniTitle.textContent = song.title;
    miniArtist.textContent = song.artist;
    playerSongTitle.textContent = song.title;
    playerSongArtist.textContent = song.artist;
    playerSongAlbum.textContent = song.album;

    // Update cover art backgrounds
    playerArtMini.style.background = song.coverColor;
    currentAlbumArt.style.background = song.coverColor;

    // Update selected states in table
    const rows = document.querySelectorAll('#recommendations-tbody tr');
    const recsIndex = currentRecs.findIndex(r => r.song.id === songId);
    rows.forEach((row, idx) => {
      if (idx === recsIndex) {
        row.classList.add('playing');
      } else {
        row.classList.remove('playing');
      }
    });

    resetPlaybackProgress();

    // Cue or play track in YouTube
    if (ytPlayer && ytReady && typeof ytPlayer.cueVideoById === 'function') {
      if (state.isPlaying) {
        ytPlayer.loadVideoById(song.youtubeId);
      } else {
        ytPlayer.cueVideoById(song.youtubeId);
      }
    } else {
      if (state.isPlaying) {
        startLocalProgressPolling();
        startSynthSequencer();
      }
    }
    
    // Sync Spotify widget
    syncSpotifyTrack(song);

    drawActiveTabVisuals();
  }

  function resetPlaybackProgress() {
    state.playbackTime = 0;
    progressBarFill.style.width = '0%';
    currentTimeLabel.textContent = '0:00';
    stopSynthSequencer();
    stopProgressPolling();
    if (ytPlayer && ytReady && typeof ytPlayer.seekTo === 'function') {
      ytPlayer.seekTo(0, true);
    }
  }

  function startLocalProgressPolling() {
    stopProgressPolling();
    progressInterval = setInterval(() => {
      if (state.isPlaying) {
        state.playbackTime++;
        if (state.playbackTime >= state.playbackDuration) {
          playNextSong();
        } else {
          updatePlaybackProgressUI();
        }
      }
    }, 1000);
  }

  function togglePlayback() {
    if (!state.playingSong) return;

    initAudioContext();

    if (ytPlayer && ytReady && typeof ytPlayer.playVideo === 'function') {
      if (state.isPlaying) {
        ytPlayer.pauseVideo();
      } else {
        ytPlayer.playVideo();
      }
    } else {
      // Local fallback mode when YouTube API is offline/blocked/file-sandbox restricted
      if (state.isPlaying) {
        // Pause local play
        state.isPlaying = false;
        playPauseIcon.innerHTML = '<polygon points="5 3 19 12 5 21 5 3"/>';
        visualizerBars.classList.remove('animating');
        stopProgressPolling();
        stopSynthSequencer();
      } else {
        // Play local play
        state.isPlaying = true;
        playPauseIcon.innerHTML = '<rect x="6" y="4" width="4" height="16"/><rect x="14" y="4" width="4" height="16"/>';
        visualizerBars.classList.add('animating');
        
        startLocalProgressPolling();
        startSynthSequencer();
      }
    }
  }

  function updatePlaybackProgressUI() {
    const pct = (state.playbackTime / state.playbackDuration) * 100;
    progressBarFill.style.width = `${pct}%`;
    
    const minutes = Math.floor(state.playbackTime / 60);
    const seconds = state.playbackTime % 60;
    currentTimeLabel.textContent = `${minutes}:${seconds < 10 ? '0' : ''}${seconds}`;
  }

  function playNextSong() {
    const curIndex = currentRecs.findIndex(r => r.song.id === state.selectedSongId);
    let nextIndex = curIndex + 1;
    if (nextIndex >= currentRecs.length) nextIndex = 0; // loop
    
    selectSong(currentRecs[nextIndex].song.id);
  }

  function playPrevSong() {
    const curIndex = currentRecs.findIndex(r => r.song.id === state.selectedSongId);
    let prevIndex = curIndex - 1;
    if (prevIndex < 0) prevIndex = currentRecs.length - 1;
    
    selectSong(currentRecs[prevIndex].song.id);
  }

  // ==========================================
  // WEB AUDIO SEQUENCER ENGINE (Carnatic Raga Synth)
  // ==========================================
  function startSynthSequencer() {
    stopSynthSequencer();
    if (!audioCtx) return;

    const tempo = state.playingSong ? state.playingSong.features.tempo : 100;
    // Step interval = 8th note duration in ms
    const stepIntervalMs = (60 / tempo) * 500; 

    synthInterval = setInterval(() => {
      if (!state.isPlaying || !audioCtx) return;

      const now = audioCtx.currentTime;
      const energy = state.playingSong.features.energy;
      const genre = state.playingSong.genre;

      // 1. Play Background Tambura-style drone note on first beat of every measure (4 beats = 8 steps)
      if (currentStep % 8 === 0) {
        playDronePluck(now, genre);
      }

      // 2. Play Pluck Arpeggios (Carnatic Mohana Melodies)
      // High energy tracks play note sequences on every step, lower energy play sparsely
      const shouldPlayPluck = energy > 0.8 || (energy > 0.5 && currentStep % 2 === 0) || (currentStep % 4 === 0);
      
      if (shouldPlayPluck) {
        playMelodyPluck(now, genre, energy);
      }

      currentStep = (currentStep + 1) % 16; // 16-step sequencer loop
      
      // Keep state.playbackTime updated if HTML5 Audio is blocked/offline
      if (audioEl.paused || audioEl.ended || audioEl.error) {
        state.playbackTime = Math.min(state.playbackDuration, state.playbackTime + (stepIntervalMs / 1000));
        updatePlaybackProgressUI();
        if (state.playbackTime >= state.playbackDuration) {
          playNextSong();
        }
      }
    }, stepIntervalMs);
  }

  function stopSynthSequencer() {
    if (synthInterval) {
      clearInterval(synthInterval);
      synthInterval = null;
    }
    currentStep = 0;
    currentOscillators.forEach(osc => {
      try { osc.stop(); } catch(e) {}
    });
    currentOscillators = [];
  }

  function playDronePluck(now, genre) {
    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();
    osc.connect(gain);
    gain.connect(synthGainNode);

    // Pick lower drone pitch matching Mohana scale base
    const baseFreq = deepDroneFrequencies[0]; // C3/C2 drone
    osc.frequency.setValueAtTime(baseFreq, now);
    // Add harmonic drone
    osc.frequency.setValueAtTime(baseFreq * 1.5, now); // perfect fifth

    osc.type = 'sine'; // soothing warm drone

    gain.gain.setValueAtTime(0, now);
    gain.gain.linearRampToValueAtTime(0.4, now + 0.1);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 2.0);

    osc.start(now);
    osc.stop(now + 2.1);
    currentOscillators.push(osc);
  }

  function playMelodyPluck(now, genre, energy) {
    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();
    const filter = audioCtx.createBiquadFilter();

    osc.connect(filter);
    filter.connect(gain);
    gain.connect(synthGainNode);

    // Pick a note from Mohana raga based on current step pattern
    // Telugu mass beats play faster, acoustic plays sweeping melodies
    let noteIndex = 0;
    if (genre === 'Mass Dance') {
      // Dance arpeggio pattern
      const patterns = [0, 2, 4, 3, 5, 4, 7, 6, 4, 5, 2, 3, 0, 1, 2, 0];
      noteIndex = patterns[currentStep % patterns.length];
    } else {
      // Sweeping slower pentatonic melody
      const patterns = [0, 4, 2, 5, 4, 7, 5, 8, 7, 5, 4, 2, 0, 2, 4, 0];
      noteIndex = patterns[Math.floor(currentStep / 2) % patterns.length];
    }

    const baseFreq = mohanaRagaFrequencies[noteIndex];
    osc.frequency.setValueAtTime(baseFreq, now);

    // Filter settings for warm plucky/flute sound
    filter.type = 'lowpass';
    if (genre === 'Mass Dance') {
      osc.type = 'sawtooth'; // bright electronic Tollywood beat
      filter.frequency.setValueAtTime(1500, now);
      filter.frequency.exponentialRampToValueAtTime(300, now + 0.2);
    } else if (genre === 'Acoustic Classical') {
      osc.type = 'sine'; // traditional bamboo flute tone
      filter.frequency.setValueAtTime(800, now);
    } else {
      osc.type = 'triangle'; // plucky string sitar/veena tone
      filter.frequency.setValueAtTime(1200, now);
      filter.frequency.exponentialRampToValueAtTime(200, now + 0.25);
    }

    // Sitar/veena pluck envelope
    gain.gain.setValueAtTime(0, now);
    gain.gain.linearRampToValueAtTime(0.8, now + 0.01);
    
    const decayDuration = genre === 'Acoustic Classical' ? 0.4 : 0.25;
    gain.gain.exponentialRampToValueAtTime(0.001, now + decayDuration);

    osc.start(now);
    osc.stop(now + decayDuration + 0.1);
    currentOscillators.push(osc);
  }


  // 6. Navigation Tabs Controllers
  navItems.forEach(btn => {
    btn.addEventListener('click', () => {
      navItems.forEach(n => n.classList.remove('active'));
      tabPanels.forEach(p => p.classList.remove('active'));

      btn.classList.add('active');
      const tabId = btn.getAttribute('data-tab');
      document.getElementById(`tab-${tabId}`).classList.add('active');

      drawActiveTabVisuals();
    });
  });

  // 7. Visual Redrawing Orchestration based on Active Tab
  function drawActiveTabVisuals() {
    const activeTab = document.querySelector('.nav-item.active').getAttribute('data-tab');

    // Always draw recommendations tab support visuals (Radar chart)
    visualizer.drawRadarProfile('radar-profile-canvas', state.activeUserId, currentRecs);

    if (activeTab === 'feature-map') {
      visualizer.drawFeatureSpace('feature-space-canvas', currentRecs, state.activeUserId, state.featureX, state.featureY);
    } else if (activeTab === 'matrix-heatmap') {
      visualizer.drawUserItemMatrix('matrix-heatmap-canvas', state.activeUserId, state.selectedSongId);
    } else if (activeTab === 'mf-svd') {
      visualizer.drawLossCurve('loss-curve-canvas', engine.mfHistory);
    }
  }

  // 8. Event Handlers Binding

  // Toggle ML Explanations column
  document.getElementById('btn-explain-toggle').addEventListener('click', (e) => {
    state.showExplanations = !state.showExplanations;
    e.target.textContent = state.showExplanations ? 'Hide ML Explanations' : 'Show ML Explanations';
    renderRecommendationsTable();
  });

  // Spotify OAuth Token input storage and sync
  const tokenInput = document.getElementById('spotify-token');
  const storedToken = localStorage.getItem('spotify_token');
  if (storedToken && tokenInput) {
    tokenInput.value = storedToken;
  }
  if (tokenInput) {
    tokenInput.addEventListener('input', (e) => {
      const tokenVal = e.target.value.trim();
      localStorage.setItem('spotify_token', tokenVal);
      // Re-sync currently selected song if token is updated
      if (state.playingSong) {
        syncSpotifyTrack(state.playingSong);
      }
    });
  }

  // Active User Selector changes
  userSelector.addEventListener('change', (e) => {
    state.activeUserId = parseInt(e.target.value, 10);
    updateUserProfileDesc();
    recalculateRecommendations();
    drawActiveTabVisuals();
  });

  // Weight Sliders listeners
  function getSlidersSum() {
    return parseInt(sliders.cf_user.value) + 
           parseInt(sliders.cf_mf.value) + 
           parseInt(sliders.cb.value) + 
           parseInt(sliders.context.value);
  }

  function handleSliderChange(key) {
    const rawVal = parseInt(sliders[key].value);
    
    // Normalize and assign updated weights
    const sum = getSlidersSum();
    if (sum === 0) return; // avoid zero division

    state.weights.cf_user = parseInt(sliders.cf_user.value) / sum;
    state.weights.cf_mf = parseInt(sliders.cf_mf.value) / sum;
    state.weights.cb = parseInt(sliders.cb.value) / sum;
    state.weights.context = parseInt(sliders.context.value) / sum;

    // Update labels UI
    document.getElementById('weight-cf-user-val').textContent = `${Math.round(state.weights.cf_user * 100)}%`;
    document.getElementById('weight-cf-mf-val').textContent = `${Math.round(state.weights.cf_mf * 100)}%`;
    document.getElementById('weight-cb-val').textContent = `${Math.round(state.weights.cb * 100)}%`;
    document.getElementById('weight-context-val').textContent = `${Math.round(state.weights.context * 100)}%`;

    recalculateRecommendations();
    drawActiveTabVisuals();
  }

  Object.keys(sliders).forEach(key => {
    sliders[key].addEventListener('input', () => handleSliderChange(key));
  });

  // Context Selection changes
  const handleContextChange = () => {
    state.contextState.mood = contextMood.value;
    state.contextState.activity = contextActivity.value;
    state.contextState.time = contextTime.value;

    recalculateRecommendations();
    drawActiveTabVisuals();
  };

  contextMood.addEventListener('change', handleContextChange);
  contextActivity.addEventListener('change', handleContextChange);
  contextTime.addEventListener('change', handleContextChange);

  // Player controls mapping
  btnPlayPause.addEventListener('click', togglePlayback);
  btnNext.addEventListener('click', playNextSong);
  btnPrev.addEventListener('click', playPrevSong);

  // volume progress container clicks
  volumeContainer.addEventListener('click', (e) => {
    const rect = volumeContainer.getBoundingClientRect();
    const pct = Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width));
    volumeFill.style.width = `${pct * 100}%`;
    state.volume = pct;
    if (ytPlayer && ytReady && typeof ytPlayer.setVolume === 'function') {
      ytPlayer.setVolume(pct * 100);
    }
    if (synthGainNode && audioCtx) {
      synthGainNode.gain.setValueAtTime(pct * 0.15, audioCtx.currentTime);
    }
  });

  // song progress bar clicking
  progressContainer.addEventListener('click', (e) => {
    if (!state.playingSong) return;
    const rect = progressContainer.getBoundingClientRect();
    const pct = Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width));
    state.playbackTime = Math.floor(pct * state.playbackDuration);
    if (ytPlayer && ytReady && typeof ytPlayer.seekTo === 'function') {
      ytPlayer.seekTo(state.playbackTime, true);
    }
    updatePlaybackProgressUI();
  });

  // Dimension mapping selectors (Feature Space tab)
  mapFeatureXSelect.addEventListener('change', (e) => {
    state.featureX = e.target.value;
    drawActiveTabVisuals();
  });

  mapFeatureYSelect.addEventListener('change', (e) => {
    state.featureY = e.target.value;
    drawActiveTabVisuals();
  });

  // Interactive mousehover tooltip inside Feature Space Map
  const fsCanvas = document.getElementById('feature-space-canvas');
  fsCanvas.addEventListener('mousemove', (e) => {
    const rect = fsCanvas.getBoundingClientRect();
    // Translate mouse coordinates to local Canvas coordinates
    const mx = e.clientX - rect.left;
    const my = e.clientY - rect.top;

    const hovered = visualizer.detectSongHover('feature-space-canvas', mx, my, currentRecs, state.featureX, state.featureY);
    
    // Trigger redraw only on hovered song state transition to prevent excessive redraw cycles
    visualizer.drawFeatureSpace('feature-space-canvas', currentRecs, state.activeUserId, state.featureX, state.featureY);
  });

  fsCanvas.addEventListener('mouseleave', () => {
    visualizer.hoveredSong = null;
    visualizer.drawFeatureSpace('feature-space-canvas', currentRecs, state.activeUserId, state.featureX, state.featureY);
  });

  // 9. SGD SVD Latent Matrix Factorization Trainer logic
  mfLrInput.addEventListener('input', (e) => {
    const val = parseInt(e.target.value, 10) / 1000;
    engine.lr = val;
    mfLrValLabel.textContent = val.toFixed(3);
  });

  mfFactorsInput.addEventListener('input', (e) => {
    const val = parseInt(e.target.value, 10);
    engine.numLatentFactors = val;
    mfFactorsLabel.textContent = val;
    logMessage(`Latent factor count updated to k=${val}. Click Reset to apply change.`);
  });

  btnTrainReset.addEventListener('click', () => {
    engine.initMatrixFactorization();
    logMessage("Latent factor weights re-initialized randomly. RMSE reset.");
    drawActiveTabVisuals();
    recalculateRecommendations();
  });

  btnTrainEpochs.addEventListener('click', () => {
    runTrainingEpochs(50);
  });

  btnTrainLoop.addEventListener('click', () => {
    if (state.isAutoTraining) {
      // Pause loop
      state.isAutoTraining = false;
      clearInterval(state.autoTrainInterval);
      btnTrainLoop.textContent = 'Auto-Train (Loop)';
      btnTrainLoop.classList.remove('btn-danger');
      btnTrainLoop.classList.add('btn-secondary');
      logMessage("Auto-training suspended.");
    } else {
      // Start loop
      state.isAutoTraining = true;
      btnTrainLoop.textContent = 'Pause Auto-Train';
      btnTrainLoop.classList.remove('btn-secondary');
      btnTrainLoop.classList.add('btn-danger');
      logMessage("Auto-training loop started (1 epoch/100ms).");

      state.autoTrainInterval = setInterval(() => {
        const rmse = engine.trainMFEpoch();
        const epoch = engine.mfHistory.length + 1;
        engine.mfHistory.push({ epoch, rmse });
        
        // Render logs every 10 epochs to keep buffer readable
        if (epoch % 10 === 0) {
          logMessage(`Epoch ${epoch} - RMSE: ${rmse.toFixed(5)}`);
        }

        drawActiveTabVisuals();
        recalculateRecommendations();
      }, 100);
    }
  });

  function runTrainingEpochs(count) {
    logMessage(`Training ${count} epochs via Stochastic Gradient Descent...`);
    const statusText = document.getElementById('status-text');
    const statusDot = document.querySelector('.status-dot');

    statusText.textContent = "SGD Training in progress...";
    statusDot.className = "status-dot orange";

    let i = 0;
    function step() {
      if (i < count) {
        const rmse = engine.trainMFEpoch();
        const epoch = engine.mfHistory.length + 1;
        engine.mfHistory.push({ epoch, rmse });

        if (i % 10 === 0 || i === count - 1) {
          logMessage(`Epoch ${epoch} - RMSE: ${rmse.toFixed(5)}`);
        }

        i++;
        drawActiveTabVisuals();
        recalculateRecommendations();
        requestAnimationFrame(step);
      } else {
        statusText.textContent = "Recommendation Engine Online";
        statusDot.className = "status-dot green";
        logMessage(`Training complete. Final SVD RMSE: ${engine.mfHistory[engine.mfHistory.length - 1].rmse.toFixed(6)}`);
      }
    }
    requestAnimationFrame(step);
  }

  function logMessage(text) {
    const div = document.createElement('div');
    div.textContent = `[${new Date().toLocaleTimeString()}] ${text}`;
    trainerLogs.appendChild(div);
    // Auto-scroll console logs
    trainerLogs.scrollTop = trainerLogs.scrollHeight;
  }

  // Initialize!
  initUI();
});
