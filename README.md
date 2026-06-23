# Harmonix ML - Music Recommendation Engine & Interactive Dashboard

Harmonix ML is an interactive, browser-based sandbox application showcasing a hybrid Machine Learning Music Recommendation Engine. The system implements industry-standard recommendation models—similar to Spotify's Discover Weekly and context-aware systems—entirely client-side, allowing users to tune algorithm weights and inspect mathematical results in real-time.

---

## 🌟 Key Features

1. **Hybrid Recommendation Architecture**:
   - **User-Based Collaborative Filtering (CF)** using Pearson Correlation Coefficients to identify user similarities.
   - **Content-Based Filtering (CB)** using multi-feature vector Cosine Similarity combined with genre preference matching.
   - **Latent Factor Collaborative Filtering (SVD)** trained live in the browser using Stochastic Gradient Descent (SGD).
   - **Context-Aware Boosting** using Euclidean distance metrics to adjust recommended profiles based on Mood, Activity, and Time of Day.
2. **Real-Time Visualizations (HTML5 Canvas)**:
   - **t-SNE Style Feature Map**: A 2D projection showing song distribution (e.g. Energy vs. Acousticness), glowing top recommendations, and the user taste centroid.
   - **User-Item Matrix Heatmap**: Displays user ratings and dynamically updates missing values with SVD predicted ratings during training.
   - **SVD Loss Curve**: Renders SVD training RMSE convergence live as the SGD loop runs.
   - **Tastes Radar Chart**: Compares the user profile features against the averaged features of the top recommendations.
3. **Interactive Audio Player Simulation**:
   - Spotify-style playback controls, simulated timeline tracker, volume control, and an active visualizer bar animation synced with playback.
4. **ML Explanations Console**:
   - Provides full transparency into predictions by showing individual model sub-scores (CF, SVD, CB, Context) for each recommended track.

---

## 📂 File Structure

- **`index.html`**: Layout skeleton including the player controller deck, weights sidebar, navigation panels, and visualizer canvases.
- **`styles.css`**: CSS styling utilizing custom glassmorphic panels, CSS variable themes, responsive grid containers, and smooth keyframe animations.
- **`data.js`**: Curated library of 25 tracks with metadata and explicit audio feature measurements (danceability, acousticness, energy, valence, tempo), database of users, and the sparse rating feedback matrix.
- **`ml-engine.js`**: Core ML algorithm computations (Pearson, Cosine, SVD SGD solver, and context weights).
- **`visualizer.js`**: Custom Canvas graphing controls.
- **`app.js`**: State manager binding DOM elements, simulated timers, visual ticks, and SGD epoch runners.

---

## 🧠 Recommendation Math

### 1. User-Based Collaborative Filtering (CF)
Calculates Pearson Correlation between users $u$ and $v$:
$$r_{u,v} = \frac{\sum (R_{u,i} - \bar{R}_u)(R_{v,i} - \bar{R}_v)}{\sqrt{\sum (R_{u,i} - \bar{R}_u)^2} \sqrt{\sum (R_{v,i} - \bar{R}_v)^2}}$$

### 2. Content-Based Cosine Similarity
Calculates vector cosine similarity between User Taste Centroid $\vec{U}$ and Song vector $\vec{S}$:
$$Sim(U, S) = \frac{\vec{U} \cdot \vec{S}}{\|\vec{U}\| \|\vec{S}\|}$$

### 3. SVD Matrix Factorization (SGD)
Decomposes sparse user-item interaction matrix $R$ into latent factors $P_u$ and $Q_i$:
$$\hat{R}_{u,i} = \mu + b_u + b_i + P_u \cdot Q_i^T$$
Stochastic Gradient Descent (SGD) minimizes squared reconstruction error:
$$e_{u,i} = R_{u,i} - \hat{R}_{u,i}$$
$$\text{Update: } P_u \leftarrow P_u + \gamma (e_{u,i} Q_i - \lambda P_u)$$
$$\text{Update: } Q_i \leftarrow Q_i + \gamma (e_{u,i} P_u - \lambda Q_i)$$

---

## 🚀 How to Run

### Method 1: Direct Browser Launch (Local Development)
1. Double-click **`index.html`** or serve it using any simple local HTTP server:
   ```bash
   python -m http.server 8000
   ```
2. Open your browser to `http://localhost:8000`.

### Method 2: Streamlit Application (Local & Cloud)
1. Install Streamlit dependencies:
   ```bash
   pip install -r requirements.txt
   ```
2. Run the Streamlit app:
   ```bash
   streamlit run streamlit_app.py
   ```
3. Open your browser to the URL displayed in the terminal (usually `http://localhost:8501`).

---

## ☁️ Deployment to Streamlit Cloud

To host this application for free on Streamlit Community Cloud:
1. Push all files (including `streamlit_app.py` and `requirements.txt`) to a public GitHub repository.
2. Sign in to [Streamlit Community Cloud](https://share.streamlit.io/).
3. Click **New app** and select your repository, branch, and set the entrypoint file to `streamlit_app.py`.
4. Click **Deploy!** Your music recommendation sandbox will be live and shareable.
