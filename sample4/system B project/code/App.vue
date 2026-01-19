<template>
  <div class="app-container">
    <header class="app-header">
      <div class="header-left">
        <span class="brand">Music House</span>
        <div class="nav-arrows">
          <button class="nav-arrow">&lt;</button>
          <button class="nav-arrow">&gt;</button>
        </div>
      </div>
      <div class="search-bar">
        <input type="text" placeholder="try music for vlogger!" />
      </div>
      <div class="theme-toggle">
        <button>☀️</button>
      </div>
    </header>

    <aside class="sidebar">
      <nav>
        <ul>
          <li class="active">
            <span class="icon">✨</span>
            <span>Discover Music</span>
          </li>
          <li>
            <span class="icon">🎵</span>
            <span>Newest Trend</span>
          </li>
        </ul>
      </nav>
    </aside>

    <main class="main-content">
      <div class="hero-section">
        <div class="hero-image red"></div>
        <div class="hero-image blue"></div>
        <div class="hero-image red"></div>
      </div>

      <section class="recommend-playlists">
        <h2>Recommend Playlists</h2>
        <div class="playlist-carousel">
          <button class="carousel-control left" @click="scrollLeft">
            &lt;
          </button>
          <div class="carousel-wrapper" ref="carouselWrapper">
            <div class="playlist-card" v-for="(playlist, index) in playlists" :key="index">
              <div class="playlist-image">
                <img :src="`https://dummyimage.com/200x200/0606fc/0606fc&text=1`" alt="Playlist" />
                <span class="play-count">{{ playlist.playCount }}</span>
              </div>
              <div class="playlist-title">{{ playlist.title }}</div>
            </div>
          </div>
          <button class="carousel-control right" @click="scrollRight">
            &gt;
          </button>
        </div>
      </section>

      <section class="recommend-songs">
        <h2>Recommend Songs</h2>
        <div class="song-grid">
          <div class="song-item" v-for="(song, index) in songs" :key="index">
            <div class="song-thumbnail">
              <img src="https://dummyimage.com/50x50/0606fc/0606fc&text=1" alt="Song" />
              <span class="play-icon">▶</span>
            </div>
            <div class="song-info">
              <div class="song-title">{{ song.title }}</div>
              <div class="song-artist">{{ song.artist }}</div>
            </div>
          </div>
        </div>
      </section>
    </main>

    <footer class="player-footer">
      <div class="current-song">
        <div class="song-artwork">
          <img src="https://dummyimage.com/40x40/0606fc/0606fc&text=1" alt="Current Song" />
        </div>
        <div class="song-details">
          <div class="song-name">Road Trip</div>
          <div class="artist-name">Patrick Lite</div>
        </div>
        <div class="like-button">♡</div>
      </div>
      <div class="player-controls">
        <div class="progress-bar">
          <div class="progress-time">00:00</div>
          <div class="progress-slider">
            <input type="range" min="0" max="100" value="0" />
          </div>
          <div class="progress-time">03:55</div>
        </div>
        <div class="control-buttons">
          <button class="control-btn">←</button>
          <button class="control-btn">⏮</button>
          <button class="control-btn play-pause">▶</button>
          <button class="control-btn">⏭</button>
          <button class="control-btn">→</button>
        </div>
      </div>
      <div class="volume-controls">
        <button class="volume-btn">🔊</button>
        <button class="menu-btn">≡</button>
      </div>
    </footer>
  </div>
</template>