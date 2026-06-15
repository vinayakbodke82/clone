// Spotify Clone App Logic - 100% Vanilla JS

// 1. Tracks & Playlists Data
const tracks = [
  {
    id: "t1",
    title: "Kesariya",
    artist: "Arijit Singh",
    album: "Brahmastra",
    duration: "4:28",
    durationSec: 268,
    url: "assets/kesariya.mp3",
    fallbackUrl: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3",
    cover: "assets/kesariya.png",
    color: "rgba(255, 140, 0, 0.25)", // Saffron / Orange gradient
    lyrics: [
      "Mujhko itna bataaye koi",
      "Kaise tujhse dil na lagaaye koi",
      "Rabba ne tujhko banaane mein",
      "Kardi hai husn ki khaali tijoriyan",
      "Kajal ki siyaahi se likhi",
      "Hai tune jaane kitnon ki love-storyan",
      "Kesariya tera ishq hai piya",
      "Rang jaaun jo main haath lagaaun",
      "Din beete saare teri fikr mein",
      "Rain saari teri khair manaaun"
    ]
  },
  {
    id: "t2",
    title: "Tum Hi Ho",
    artist: "Arijit Singh",
    album: "Aashiqui 2",
    duration: "4:22",
    durationSec: 262,
    url: "assets/tum_hi_ho.mp3",
    fallbackUrl: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3",
    cover: "assets/tum_hi_ho.png",
    color: "rgba(70, 130, 180, 0.25)", // Blue rain gradient
    lyrics: [
      "Hum tere bin ab reh nahi sakte",
      "Tere bina kya wajood mera",
      "Tujhse juda agar ho jaayenge",
      "Toh khud se hi ho jaayenge juda",
      "Kyunki tum hi ho, ab tum hi ho",
      "Zindagi ab tum hi ho",
      "Chain bhi, mera dard bhi",
      "Meri aashiqui ab tum hi ho"
    ]
  },
  {
    id: "t3",
    title: "Kabira",
    artist: "Rekha Bhardwaj, Tochi Raina",
    album: "Yeh Jawaani Hai Deewani",
    duration: "4:11",
    durationSec: 251,
    url: "assets/kabira.mp3",
    fallbackUrl: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3",
    cover: "https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?w=500&auto=format&fit=crop&q=60",
    color: "rgba(255, 215, 0, 0.25)", // Golden/Yellow gradient
    lyrics: [
      "Kaisi teri khudgarzi",
      "Na dhoop chune na chhaon",
      "Kaisi teri khudgarzi",
      "Kisi thor tike na paon",
      "Banre banre tu banre",
      "Re Kabira maan ja",
      "Re Kabira maan ja",
      "Aaja tujhko pukaarein teri parchhaaiyan"
    ]
  },
  {
    id: "t4",
    title: "Apna Bana Le",
    artist: "Arijit Singh, Sachin-Jigar",
    album: "Bhediya",
    duration: "4:24",
    durationSec: 264,
    url: "assets/apna_bana_le.mp3",
    fallbackUrl: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-4.mp3",
    cover: "https://images.unsplash.com/photo-1506318137071-a8e063b4bec0?w=500&auto=format&fit=crop&q=60",
    color: "rgba(0, 0, 128, 0.25)", // Midnight blue gradient
    lyrics: [
      "Tu mera koi na hoke bhi kuch laage",
      "Tu mera koi na hoke bhi kuch laage",
      "Apna bana le piya, apna bana le piya",
      "Apna bana le mujhe, apna bana le piya",
      "Dil ke nagar mein shehar tu basa le piya"
    ]
  },
  {
    id: "t5",
    title: "Raataan Lambiyan",
    artist: "Jubin Nautiyal, Asees Kaur",
    album: "Shershaah",
    duration: "3:50",
    durationSec: 230,
    url: "assets/raataan_lambiyan.mp3",
    fallbackUrl: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-5.mp3",
    cover: "https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?w=500&auto=format&fit=crop&q=60",
    color: "rgba(100, 149, 237, 0.25)", // Cornflower blue gradient
    lyrics: [
      "Teri meri gallan ho gayi mashhur",
      "Kar na kabhi tu mujhe khud se door",
      "Kithe chaliye tu kithe chaliye",
      "Kaatun kaise raataan o saanwre",
      "Jiya nahi jaata sun bawre",
      "Ke raataan lambiyan lambiyan re",
      "Katein tere sangeyan sangeyan re"
    ]
  },
  {
    id: "t6",
    title: "Channa Mereya",
    artist: "Arijit Singh",
    album: "Ae Dil Hai Mushkil",
    duration: "4:49",
    durationSec: 289,
    url: "assets/channa_mereya.mp3",
    fallbackUrl: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-6.mp3",
    cover: "https://images.unsplash.com/photo-1494232410401-ad00d5433cfa?w=500&auto=format&fit=crop&q=60",
    color: "rgba(188, 143, 143, 0.25)", // Rosy brown gradient
    lyrics: [
      "Accha chalta hoon",
      "Duaon mein yaad rakhna",
      "Mere zikr ka zubaan pe swaad rakhna",
      "Dil ke sandookon mein",
      "Mere acche kaam rakhna",
      "Channa mereya mereya",
      "Channa mereya mereya",
      "Channa mereya mereya beliya"
    ]
  },
  {
    id: "t7",
    title: "Agar Tum Saath Ho",
    artist: "Arijit Singh, Alka Yagnik",
    album: "Tamasha",
    duration: "5:41",
    durationSec: 341,
    url: "assets/agar_tum_saath_ho.mp3",
    fallbackUrl: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-7.mp3",
    cover: "https://images.unsplash.com/photo-1459749411175-04bf5292ceea?w=500&auto=format&fit=crop&q=60",
    color: "rgba(46, 139, 87, 0.25)", // Forest green gradient
    lyrics: [
      "Pal bhar thehar jaao",
      "Dil mein pukaar hai",
      "Hum thode saal jiyein",
      "Ya phir maut ka intezaar hai",
      "Tum saath ho ya na ho",
      "Kya farq hai be-dard zindagi",
      "Agar tum saath ho, agar tum saath ho"
    ]
  },
  {
    id: "t8",
    title: "Zaalima",
    artist: "Arijit Singh, Harshdeep Kaur",
    album: "Raees",
    duration: "4:59",
    durationSec: 299,
    url: "assets/zaalima.mp3",
    fallbackUrl: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-8.mp3",
    cover: "https://images.unsplash.com/photo-1518609878373-06d740f60d8b?w=500&auto=format&fit=crop&q=60",
    color: "rgba(218, 165, 32, 0.25)", // Goldenrod gradient
    lyrics: [
      "Jo teri khatir tadpe pehle se hi",
      "Kya usse tadpana o zaalima",
      "Jo tere ishq mein behka pehle se hi",
      "Kya usse behkana o zaalima"
    ]
  },
  {
    id: "t9",
    title: "Kal Ho Naa Ho",
    artist: "Sonu Nigam",
    album: "Kal Ho Naa Ho",
    duration: "5:21",
    durationSec: 321,
    url: "assets/kal_ho_naa_ho.mp3",
    fallbackUrl: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-9.mp3",
    cover: "https://images.unsplash.com/photo-1470225620780-dba8ba36b745?w=500&auto=format&fit=crop&q=60",
    color: "rgba(220, 20, 60, 0.25)", // Crimson gradient
    lyrics: [
      "Har ghadi badal raha hai roop zindagi",
      "Chaaon hai kabhi kabhi hai dhoop zindagi",
      "Har pal yahaan jee bhar jiyo",
      "Jo hai samaa kal ho naa ho",
      "Har pal yahaan jee bhar jiyo",
      "Jo hai samaa kal ho naa ho"
    ]
  },
  {
    id: "t10",
    title: "Apsara Aali",
    artist: "Bela Shende, Ajay-Atul",
    album: "Natarang",
    duration: "4:13",
    durationSec: 253,
    url: "assets/apsara_aali.mp3",
    fallbackUrl: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-10.mp3",
    cover: "https://images.unsplash.com/photo-1583089892943-e02e5b017b6a?w=500&auto=format&fit=crop&q=60",
    color: "rgba(218, 112, 214, 0.25)", // Marathi track (pinkish orchid gradient)
    lyrics: [
      "Keshava madhava... Apsara aali",
      "Indradhanu cha rang leni, apsara aali",
      "Natun thhatun banun basli",
      "Rupachya ya jhaadakhali",
      "Apsara aali, apsara aali"
    ]
  }
];

const playlists = [
  {
    id: "p1",
    title: "Bollywood Romance",
    description: "The ultimate Bollywood romantic collection.",
    cover: "assets/kesariya.png",
    tracks: ["t1", "t2", "t5", "t8"],
    creator: "Spotify",
    likes: "2,453,912 likes",
    songCount: "4 songs, about 17 min",
    color: "rgba(255, 140, 0, 0.4)"
  },
  {
    id: "p2",
    title: "Hindi Classics",
    description: "Beautiful acoustic classics and soul-stirring melodies.",
    cover: "https://images.unsplash.com/photo-1494232410401-ad00d5433cfa?w=500&auto=format&fit=crop&q=60",
    tracks: ["t3", "t4", "t6", "t7", "t9"],
    creator: "Spotify",
    likes: "894,221 likes",
    songCount: "5 songs, about 24 min",
    color: "rgba(188, 143, 143, 0.4)"
  },
  {
    id: "p3",
    title: "Marathi Hits",
    description: "Sensational Marathi tracks and traditional fusion.",
    cover: "https://images.unsplash.com/photo-1583089892943-e02e5b017b6a?w=500&auto=format&fit=crop&q=60",
    tracks: ["t10"],
    creator: "Ajay-Atul",
    likes: "154,232 likes",
    songCount: "1 song, about 4 min",
    color: "rgba(218, 112, 214, 0.4)"
  },
  {
    id: "p4",
    title: "India Top 10 Hits",
    description: "Curated mix: 90% Hindi hits and 10% Marathi charts.",
    cover: "https://images.unsplash.com/photo-1470225620780-dba8ba36b745?w=500&auto=format&fit=crop&q=60",
    tracks: ["t1", "t2", "t3", "t4", "t5", "t6", "t7", "t8", "t9", "t10"],
    creator: "T-Series",
    likes: "562,391 likes",
    songCount: "10 songs, about 45 min",
    color: "rgba(220, 20, 60, 0.4)"
  }
];

// 2. Playback State
let currentPlaylist = playlists[0];
let currentTrackIndex = 0;
let isPlaying = false;
let isShuffle = false;
let isRepeat = false;
let isMuted = false;
let prevVolume = 80;
let viewHistory = ['home'];
let currentHistoryIndex = 0;

// SVG Icons Cache
const PLAY_ICON = `<path d="M3 1.713a.7.7 0 0 1 1.05-.607l10.89 6.288a.7.7 0 0 1 0 1.212L4.05 14.894A.7.7 0 0 1 3 14.288V1.713z"></path>`;
const PAUSE_ICON = `<path d="M2.7 1a.7.7 0 0 0-.7.7v12.6a.7.7 0 0 0 .7.7h2.6a.7.7 0 0 0 .7-.7V1.7a.7.7 0 0 0-.7-.7H2.7zm8 0a.7.7 0 0 0-.7.7v12.6a.7.7 0 0 0 .7.7h2.6a.7.7 0 0 0 .7-.7V1.7a.7.7 0 0 0-.7-.7h-2.6z"></path>`;

// 3. DOM Elements
const audio = document.getElementById('audio-player');
const playPauseBtn = document.getElementById('btn-play-pause');
const playPauseSvg = document.getElementById('play-pause-svg');
const prevBtn = document.getElementById('btn-prev');
const nextBtn = document.getElementById('btn-next');
const shuffleBtn = document.getElementById('btn-shuffle');
const repeatBtn = document.getElementById('btn-repeat');
const muteBtn = document.getElementById('btn-mute');
const volumeIcon = document.getElementById('volume-icon');

const trackTitle = document.getElementById('track-title');
const trackArtist = document.getElementById('track-artist');
const trackArt = document.getElementById('track-art');
const trackLikeBtn = document.getElementById('btn-like');

const progressCurrent = document.getElementById('progress-current');
const progressDuration = document.getElementById('progress-duration');
const progressInput = document.getElementById('progress-input');
const progressFill = document.getElementById('progress-slider-fill');

const volumeInput = document.getElementById('volume-input');
const volumeFill = document.getElementById('volume-slider-fill');

const homeView = document.getElementById('home-view');
const searchView = document.getElementById('search-view');
const playlistDetailView = document.getElementById('playlist-detail-view');
const scrollContainer = document.getElementById('scroll-container');

const navHome = document.getElementById('nav-home');
const navSearch = document.getElementById('nav-search');
const searchInputContainer = document.getElementById('search-input-container');
const searchInput = document.getElementById('search-input');
const searchGrid = document.getElementById('search-grid');
const sidebarToggleBtn = document.getElementById('sidebar-toggle-btn');
const appContainer = document.getElementById('app-container');

const btnBack = document.getElementById('btn-back');
const btnForward = document.getElementById('btn-forward');

// 4. Initial Setup
window.addEventListener('DOMContentLoaded', () => {
  setupUI();
  setupSliders();
  setupEventListeners();
  loadTrack(tracks[0]);
  updateHistoryButtons();
});

// Setup Initial UI Items
function setupUI() {
  // Render Left Library Panel list
  const libraryList = document.getElementById('library-list');
  libraryList.innerHTML = '';
  playlists.forEach(pl => {
    const item = document.createElement('div');
    item.className = 'library-item';
    item.setAttribute('data-id', pl.id);
    item.innerHTML = `
      <img src="${pl.cover}" alt="${pl.title}" class="library-item-img">
      <div class="library-item-info">
        <div class="library-item-title">${pl.title}</div>
        <div class="library-item-subtitle">Playlist • ${pl.creator}</div>
      </div>
    `;
    item.addEventListener('click', () => openPlaylist(pl.id));
    libraryList.appendChild(item);
  });

  // Render Home view shelves
  renderShelf('shelf-recent', [playlists[3], playlists[0]]);
  renderShelf('shelf-foryou', [playlists[1], playlists[2]]);
  renderShelf('shelf-bollywood', [playlists[0], playlists[1], playlists[2], playlists[3]]);
}

function renderShelf(containerId, playlistList) {
  const container = document.getElementById(containerId);
  container.innerHTML = '';
  playlistList.forEach(pl => {
    const card = document.createElement('div');
    card.className = 'music-card';
    card.setAttribute('data-id', pl.id);
    card.innerHTML = `
      <div class="card-img-wrapper">
        <img src="${pl.cover}" alt="${pl.title}" class="card-img">
        <button class="card-play-btn" aria-label="Play ${pl.title}">
          <svg viewBox="0 0 16 16" aria-hidden="true">${PLAY_ICON}</svg>
        </button>
      </div>
      <div class="card-title">${pl.title}</div>
      <div class="card-description">${pl.description}</div>
    `;
    
    // Play button on card click
    const cardPlayBtn = card.querySelector('.card-play-btn');
    cardPlayBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      playPlaylist(pl.id);
    });

    // Whole card click opens detail view
    card.addEventListener('click', () => openPlaylist(pl.id));
    
    // Hover gradient logic
    card.addEventListener('mouseenter', () => {
      scrollContainer.style.background = `linear-gradient(to bottom, ${pl.color} 0%, rgba(18, 18, 18, 1) 340px)`;
    });

    container.appendChild(card);
  });
}

// 5. Navigation View Handler
function navigateTo(viewName, params = {}) {
  // Save history
  if (viewHistory[currentHistoryIndex] !== viewName) {
    viewHistory = viewHistory.slice(0, currentHistoryIndex + 1);
    viewHistory.push(viewName);
    currentHistoryIndex = viewHistory.length - 1;
  }

  updateHistoryButtons();

  // Hide all
  homeView.style.display = 'none';
  searchView.classList.remove('active');
  playlistDetailView.style.display = 'none';
  searchInputContainer.classList.remove('active');
  
  navHome.classList.remove('active');
  navSearch.classList.remove('active');

  const mobileNavHome = document.getElementById('mobile-nav-home-btn');
  const mobileNavSearch = document.getElementById('mobile-nav-search-btn');
  if (mobileNavHome && mobileNavSearch) {
    mobileNavHome.classList.remove('active');
    mobileNavSearch.classList.remove('active');
  }

  if (viewName === 'home') {
    homeView.style.display = 'block';
    navHome.classList.add('active');
    if (mobileNavHome) mobileNavHome.classList.add('active');
    scrollContainer.style.background = `linear-gradient(to bottom, rgba(30, 215, 96, 0.15) 0%, rgba(18, 18, 18, 1) 300px)`;
  } else if (viewName === 'search') {
    searchView.classList.add('active');
    navSearch.classList.add('active');
    if (mobileNavSearch) mobileNavSearch.classList.add('active');
    searchInputContainer.classList.add('active');
    searchInput.focus();
    scrollContainer.style.background = `linear-gradient(to bottom, rgba(80, 80, 80, 0.15) 0%, rgba(18, 18, 18, 1) 300px)`;
    renderSearchGrid();
  } else if (viewName === 'playlist') {
    playlistDetailView.style.display = 'block';
    renderPlaylistDetail(params.id);
  }
}

function updateHistoryButtons() {
  btnBack.style.opacity = currentHistoryIndex > 0 ? "1" : "0.5";
  btnForward.style.opacity = currentHistoryIndex < viewHistory.length - 1 ? "1" : "0.5";
}

// Render Search Category Grid
function renderSearchGrid() {
  searchGrid.innerHTML = '';
  // Check if search has keyword
  const query = searchInput.value.toLowerCase().trim();
  if (query) {
    // Search both tracks and playlists
    const filteredTracks = tracks.filter(t => t.title.toLowerCase().includes(query) || t.artist.toLowerCase().includes(query));
    if (filteredTracks.length === 0) {
      searchGrid.innerHTML = `<div style="grid-column: 1/-1; text-align: center; color: var(--text-sub); padding: 40px;">No tracks found matching "${query}"</div>`;
      return;
    }
    
    filteredTracks.forEach(t => {
      const card = document.createElement('div');
      card.className = 'music-card';
      card.innerHTML = `
        <div class="card-img-wrapper">
          <img src="${t.cover}" alt="${t.title}" class="card-img">
          <button class="card-play-btn" aria-label="Play ${t.title}">
            <svg viewBox="0 0 16 16" aria-hidden="true">${PLAY_ICON}</svg>
          </button>
        </div>
        <div class="card-title">${t.title}</div>
        <div class="card-description">${t.artist} • ${t.album}</div>
      `;
      card.querySelector('.card-play-btn').addEventListener('click', (e) => {
        e.stopPropagation();
        // Play single track directly
        const trackPl = {
          id: 'search_pl',
          title: t.title,
          tracks: [t.id]
        };
        currentPlaylist = trackPl;
        currentTrackIndex = 0;
        loadTrack(t);
        playSong();
      });
      searchGrid.appendChild(card);
    });
  } else {
    // Show playlists as browse categories
    playlists.forEach(pl => {
      const card = document.createElement('div');
      card.className = 'music-card';
      card.innerHTML = `
        <div class="card-img-wrapper">
          <img src="${pl.cover}" alt="${pl.title}" class="card-img">
          <button class="card-play-btn" aria-label="Play">
            <svg viewBox="0 0 16 16" aria-hidden="true">${PLAY_ICON}</svg>
          </button>
        </div>
        <div class="card-title">${pl.title}</div>
        <div class="card-description">Browse Playlist</div>
      `;
      card.querySelector('.card-play-btn').addEventListener('click', (e) => {
        e.stopPropagation();
        playPlaylist(pl.id);
      });
      card.addEventListener('click', () => openPlaylist(pl.id));
      searchGrid.appendChild(card);
    });
  }
}

// 6. Playlist Detail View
function openPlaylist(playlistId) {
  navigateTo('playlist', { id: playlistId });
}

function renderPlaylistDetail(playlistId) {
  const pl = playlists.find(p => p.id === playlistId);
  if (!pl) return;

  scrollContainer.style.background = `linear-gradient(to bottom, ${pl.color} 0%, rgba(18, 18, 18, 1) 360px)`;

  let tracksHTML = '';
  pl.tracks.forEach((trackId, index) => {
    const t = tracks.find(item => item.id === trackId);
    if (!t) return;
    
    // Check if this track is currently active
    const isCurrentTrack = audio.src === t.url;
    const activeClass = isCurrentTrack ? 'active' : '';

    tracksHTML += `
      <div class="track-row ${activeClass}" data-track-id="${t.id}" data-index="${index}">
        <div class="track-index">
          <span>${index + 1}</span>
          <svg viewBox="0 0 16 16" aria-hidden="true">${PLAY_ICON}</svg>
        </div>
        <div class="track-info">
          <img src="${t.cover}" alt="${t.title}" class="track-row-img">
          <div class="track-details">
            <div class="track-title">${t.title}</div>
            <div class="track-artist">${t.artist}</div>
          </div>
        </div>
        <div class="track-album">${t.album}</div>
        <div class="track-duration">${t.duration}</div>
      </div>
    `;
  });

  playlistDetailView.innerHTML = `
    <div class="playlist-detail-hero">
      <img src="${pl.cover}" alt="${pl.title}" class="hero-img">
      <div class="hero-info">
        <span class="hero-tag">Playlist</span>
        <h1 class="hero-title">${pl.title}</h1>
        <div class="hero-meta">
          <strong>${pl.creator}</strong> • ${pl.likes} • <strong>${pl.songCount}</strong>
        </div>
      </div>
    </div>
    <div style="display:flex; align-items:center; gap:24px; padding: 0 0 24px 0;">
      <button class="card-play-btn" id="playlist-play-hero-btn" style="position:static; opacity:1; transform:none; width:56px; height:56px;">
        <svg id="hero-play-icon" viewBox="0 0 16 16" aria-hidden="true">${PLAY_ICON}</svg>
      </button>
      <span style="font-size: 32px; color: var(--text-sub); cursor: pointer;">...</span>
    </div>
    <div class="tracklist-container">
      <div class="track-row" style="cursor:default; border-bottom:1px solid rgba(255,255,255,0.1); border-radius:0; color:var(--text-muted); font-size:12px; font-weight:700; text-transform:uppercase;">
        <div class="track-index">#</div>
        <div class="track-info">Title</div>
        <div class="track-album">Album</div>
        <div class="track-duration">Duration</div>
      </div>
      <div style="height:12px;"></div>
      ${tracksHTML}
    </div>
  `;

  // Attach Event listeners to rows
  const rows = playlistDetailView.querySelectorAll('.track-row[data-track-id]');
  rows.forEach(row => {
    row.addEventListener('click', () => {
      const idx = parseInt(row.getAttribute('data-index'));
      currentPlaylist = pl;
      currentTrackIndex = idx;
      const t = tracks.find(item => item.id === pl.tracks[idx]);
      loadTrack(t);
      playSong();
    });
  });

  // Attach Play Playlist Hero Button click
  const heroPlayBtn = playlistDetailView.querySelector('#playlist-play-hero-btn');
  const heroPlayIcon = playlistDetailView.querySelector('#hero-play-icon');
  
  // Update hero button state on load
  if (currentPlaylist.id === pl.id && isPlaying) {
    heroPlayIcon.innerHTML = PAUSE_ICON;
  }

  heroPlayBtn.addEventListener('click', () => {
    if (currentPlaylist.id === pl.id) {
      togglePlay();
    } else {
      playPlaylist(pl.id);
    }
  });
}

// Play a full playlist
function playPlaylist(playlistId) {
  const pl = playlists.find(p => p.id === playlistId);
  if (!pl) return;
  currentPlaylist = pl;
  currentTrackIndex = 0;
  
  const firstTrack = tracks.find(t => t.id === pl.tracks[0]);
  if (firstTrack) {
    loadTrack(firstTrack);
    playSong();
    
    // Refresh detail view if it's currently open
    if (playlistDetailView.style.display === 'block') {
      renderPlaylistDetail(playlistId);
    }
  }
}

// 7. Core Playback Controls
function loadTrack(track) {
  audio.src = track.url;
  trackTitle.innerText = track.title;
  trackArtist.innerText = track.artist;
  trackArt.src = track.cover;
  
  // Highlight active playlist item in sidebar / details
  document.querySelectorAll('.library-item').forEach(el => {
    el.classList.remove('active');
    if (el.getAttribute('data-id') === currentPlaylist.id) {
      el.classList.add('active');
    }
  });

  // Update detail view active states if matching track is loaded
  document.querySelectorAll('.track-row[data-track-id]').forEach(row => {
    row.classList.remove('active');
    if (row.getAttribute('data-track-id') === track.id) {
      row.classList.add('active');
    }
  });

  // Highlight card play icons
  document.querySelectorAll('.music-card').forEach(card => {
    card.classList.remove('playing');
    const playBtnSvg = card.querySelector('.card-play-btn svg');
    if (playBtnSvg) playBtnSvg.innerHTML = PLAY_ICON;
  });

  progressInput.value = 0;
  progressFill.style.width = '0%';
  progressCurrent.innerText = '0:00';
  progressDuration.innerText = track.duration;

  // Sync lyrics if lyrics panel is currently active
  const lyricsOverlay = document.getElementById('lyrics-overlay');
  if (lyricsOverlay && lyricsOverlay.classList.contains('active')) {
    updateLyricsUI();
  }
}

function playSong() {
  audio.play()
    .then(() => {
      isPlaying = true;
      playPauseSvg.innerHTML = PAUSE_ICON;
      
      // Update Card play button state
      const activeCard = document.querySelector(`.music-card[data-id="${currentPlaylist.id}"]`);
      if (activeCard) {
        activeCard.classList.add('playing');
        const cardPlayBtnSvg = activeCard.querySelector('.card-play-btn svg');
        if (cardPlayBtnSvg) cardPlayBtnSvg.innerHTML = PAUSE_ICON;
      }

      // Update Playlist Detail Hero Play Button
      const heroPlayIcon = document.getElementById('hero-play-icon');
      if (heroPlayIcon) {
        heroPlayIcon.innerHTML = PAUSE_ICON;
      }
    })
    .catch(err => {
      console.log("Audio play error: ", err);
    });
}

function pauseSong() {
  audio.pause();
  isPlaying = false;
  playPauseSvg.innerHTML = PLAY_ICON;

  // Update Card play button state
  document.querySelectorAll('.music-card').forEach(card => {
    card.classList.remove('playing');
    const playBtnSvg = card.querySelector('.card-play-btn svg');
    if (playBtnSvg) playBtnSvg.innerHTML = PLAY_ICON;
  });

  // Update Playlist Detail Hero Play Button
  const heroPlayIcon = document.getElementById('hero-play-icon');
  if (heroPlayIcon) {
    heroPlayIcon.innerHTML = PLAY_ICON;
  }
}

function togglePlay() {
  if (isPlaying) {
    pauseSong();
  } else {
    playSong();
  }
}

function nextSong() {
  if (isShuffle) {
    currentTrackIndex = Math.floor(Math.random() * currentPlaylist.tracks.length);
  } else {
    currentTrackIndex = (currentTrackIndex + 1) % currentPlaylist.tracks.length;
  }
  const nextTrackId = currentPlaylist.tracks[currentTrackIndex];
  const t = tracks.find(item => item.id === nextTrackId);
  if (t) {
    loadTrack(t);
    playSong();
    if (playlistDetailView.style.display === 'block') {
      renderPlaylistDetail(currentPlaylist.id);
    }
  }
}

function prevSong() {
  currentTrackIndex = (currentTrackIndex - 1 + currentPlaylist.tracks.length) % currentPlaylist.tracks.length;
  const prevTrackId = currentPlaylist.tracks[currentTrackIndex];
  const t = tracks.find(item => item.id === prevTrackId);
  if (t) {
    loadTrack(t);
    playSong();
    if (playlistDetailView.style.display === 'block') {
      renderPlaylistDetail(currentPlaylist.id);
    }
  }
}

// 8. Custom Range Slider Handlers
function setupSliders() {
  // Volume Slider fill sync
  volumeInput.addEventListener('input', () => {
    const val = volumeInput.value;
    volumeFill.style.width = `${val}%`;
    audio.volume = val / 100;
    
    if (val == 0) {
      isMuted = true;
      updateVolumeIcon(0);
    } else {
      isMuted = false;
      prevVolume = val;
      updateVolumeIcon(val);
    }
  });

  // Progress Seek fill sync
  progressInput.addEventListener('input', () => {
    const percent = progressInput.value;
    progressFill.style.width = `${percent}%`;
    if (audio.duration) {
      const currentSec = (percent / 100) * audio.duration;
      progressCurrent.innerText = formatTime(currentSec);
    }
  });

  // Audio seek trigger on progress slider release/click
  progressInput.addEventListener('change', () => {
    const percent = progressInput.value;
    if (audio.duration) {
      audio.currentTime = (percent / 100) * audio.duration;
    }
  });

  // Set initial slider fills
  volumeFill.style.width = `${volumeInput.value}%`;
  progressFill.style.width = '0%';
}

function updateVolumeIcon(vol) {
  if (vol == 0) {
    volumeIcon.innerHTML = `<path d="M7.941.85a.75.75 0 0 1 .461.689v13.041a.75.75 0 0 1-1.21.589L2.25 11.125H.5a.5.5 0 0 1-.5-.5V5.625a.5.5 0 0 1 .5-.5h1.75l4.941-4.015a.75.75 0 0 1 .75-.26zm-1.44 3.73v7.35l-3.32-2.7a.75.75 0 0 1-.48-.18h-1.2v-2.5h1.2a.75.75 0 0 1 .48-.18l3.32-2.7zM12.53 4.47a.75.75 0 0 1 1.06 0l1.72 1.72a.75.75 0 0 1 0 1.06L13.59 9l1.72 1.72a.75.75 0 1 1-1.06 1.06l-1.72-1.72-1.72 1.72a.75.75 0 1 1-1.06-1.06L11.47 9l-1.72-1.72a.75.75 0 0 1 1.06-1.06l1.72 1.72 1.72-1.72a.75.75 0 0 1 .8-.18z"></path>`;
  } else if (vol < 30) {
    volumeIcon.innerHTML = `<path d="M9.741.85a.75.75 0 0 1 .461.689v13.041a.75.75 0 0 1-1.21.589L4.05 11.125H1.69a.75.75 0 0 1-.69-.75V5.625a.75.75 0 0 1 .69-.75H4.05L8.992.26a.75.75 0 0 1 .749.59zM9 2.21l-4.258 3.48a.75.75 0 0 1-.482.175H2.5v4.25H4.26a.75.75 0 0 1 .482.175L9 13.77V2.21zm2.34 3.7A2.737 2.737 0 0 1 12 8.5c0 .762-.31 1.45-.81 1.946l-.99-.99a1.34 1.34 0 0 0 .3-.956c0-.363-.146-.693-.38-.934l.86-.976z"></path>`;
  } else {
    volumeIcon.innerHTML = `<path d="M9.741.85a.75.75 0 0 1 .461.689v13.041a.75.75 0 0 1-1.21.589L4.05 11.125H1.69a.75.75 0 0 1-.69-.75V5.625a.75.75 0 0 1 .69-.75H4.05L8.992.26a.75.75 0 0 1 .749.59zM9 2.21l-4.258 3.48a.75.75 0 0 1-.482.175H2.5v4.25H4.26a.75.75 0 0 1 .482.175L9 13.77V2.21zm4.4 2.593A5.474 5.474 0 0 1 15 8.5c0 1.488-.593 2.839-1.55 3.827l-.98-.98a4.086 4.086 0 0 0 1.03-2.847c0-1.096-.43-2.093-1.12-2.847l1.02-.85zm-2.02 1.7A2.737 2.737 0 0 1 12 8.5c0 .762-.31 1.45-.81 1.946l-.99-.99a1.34 1.34 0 0 0 .3-.956c0-.363-.146-.693-.38-.934l.86-.976z"></path>`;
  }
}

// 9. Event Listeners Config
function setupEventListeners() {
  // Playback Events
  playPauseBtn.addEventListener('click', togglePlay);
  nextBtn.addEventListener('click', nextSong);
  prevBtn.addEventListener('click', prevSong);
  
  shuffleBtn.addEventListener('click', () => {
    isShuffle = !isShuffle;
    shuffleBtn.classList.toggle('active', isShuffle);
  });
  
  repeatBtn.addEventListener('click', () => {
    isRepeat = !isRepeat;
    repeatBtn.classList.toggle('active', isRepeat);
  });

  muteBtn.addEventListener('click', () => {
    isMuted = !isMuted;
    if (isMuted) {
      audio.volume = 0;
      volumeInput.value = 0;
      volumeFill.style.width = '0%';
      updateVolumeIcon(0);
    } else {
      audio.volume = prevVolume / 100;
      volumeInput.value = prevVolume;
      volumeFill.style.width = `${prevVolume}%`;
      updateVolumeIcon(prevVolume);
    }
  });

  // Audio Player Listeners
  audio.addEventListener('timeupdate', () => {
    if (audio.duration) {
      const current = audio.currentTime;
      const total = audio.duration;
      const percentage = (current / total) * 100;
      
      progressInput.value = percentage;
      progressFill.style.width = `${percentage}%`;
      progressCurrent.innerText = formatTime(current);
      progressDuration.innerText = formatTime(total);
    }
  });

  audio.addEventListener('ended', () => {
    if (isRepeat) {
      audio.currentTime = 0;
      playSong();
    } else {
      nextSong();
    }
  });

  // Navigation Links
  navHome.addEventListener('click', () => navigateTo('home'));
  navSearch.addEventListener('click', () => navigateTo('search'));

  // Mobile Bottom Navigation Links
  const mobileNavHome = document.getElementById('mobile-nav-home-btn');
  const mobileNavSearch = document.getElementById('mobile-nav-search-btn');
  if (mobileNavHome) {
    mobileNavHome.addEventListener('click', () => navigateTo('home'));
  }
  if (mobileNavSearch) {
    mobileNavSearch.addEventListener('click', () => navigateTo('search'));
  }

  // Search Input Handler
  searchInput.addEventListener('input', () => {
    renderSearchGrid();
  });

  // Back/Forward Buttons click
  btnBack.addEventListener('click', () => {
    if (currentHistoryIndex > 0) {
      currentHistoryIndex--;
      navigateToHistoryIndex();
    }
  });

  btnForward.addEventListener('click', () => {
    if (currentHistoryIndex < viewHistory.length - 1) {
      currentHistoryIndex++;
      navigateToHistoryIndex();
    }
  });

  // Collapsing Left Sidebar Click
  sidebarToggleBtn.addEventListener('click', () => {
    appContainer.classList.toggle('sidebar-collapsed');
  });

  // Main scroll dynamic header color change
  scrollContainer.addEventListener('scroll', () => {
    const mainHeader = document.getElementById('main-header');
    if (scrollContainer.scrollTop > 30) {
      mainHeader.classList.add('scrolled');
    } else {
      mainHeader.classList.remove('scrolled');
    }
  });

  // Horizontal Carousel Scrolling Arrows
  document.querySelectorAll('.carousel-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const targetId = btn.getAttribute('data-target');
      const container = document.getElementById(targetId);
      if (!container) return;

      const cardWidth = 190 + 24; // Width of card + gap
      const visibleWidth = container.clientWidth;
      const scrollStep = Math.floor(visibleWidth / cardWidth) * cardWidth;

      if (btn.classList.contains('btn-prev')) {
        container.scrollLeft -= scrollStep;
      } else {
        container.scrollLeft += scrollStep;
      }
    });
  });

  // Like track button toggle
  trackLikeBtn.addEventListener('click', () => {
    const isActive = trackLikeBtn.classList.toggle('active');
    const svg = trackLikeBtn.querySelector('svg');
    if (isActive) {
      // Solid heart SVG
      svg.innerHTML = `<path d="M8 14.25l-.1-.08C4.312 11.053 2.012 8.953 2.012 6.136c0-1.895 1.488-3.386 3.383-3.386 1.31 0 2.215.753 2.605 1.258.39-.505 1.295-1.258 2.605-1.258 1.895 0 3.383 1.491 3.383 3.386 0 2.817-2.3 4.917-5.888 8.034l-.1.08z"></path>`;
    } else {
      // Hollow heart SVG
      svg.innerHTML = `<path d="M1.69 2A4.582 4.582 0 0 1 8 2.023 4.583 4.583 0 0 1 14.31 2c1.908 0 3.19 1.612 3.19 3.655 0 2.898-2.616 5.568-6.938 9.58a.75.75 0 0 1-1.124 0C5.126 11.223 2.51 8.553 2.51 5.655 2.51 3.612 3.792 2 5.69 2c1.02 0 1.944.394 2.656 1.055A2.327 2.327 0 0 0 8 3.5a2.327 2.327 0 0 0-.346-.445A3.498 3.498 0 0 0 5.69.5C2.79.5.5 2.855.5 5.655c0 3.55 3.02 6.55 7.038 10.288a.75.75 0 0 0 1.06 0c4.017-3.737 7.038-6.737 7.038-10.288C15.5 2.855 13.21.5 10.31.5c-1.393 0-2.673.714-3.5 1.874A4.57 4.57 0 0 0 8 1.5 4.582 4.582 0 0 0 1.69.5C1.06.5 0 1.06 0 1.69v12.62c0 .63 1.06 1.19 1.69 1.19h12.62c.63 0 1.19-.56 1.19-1.19V1.69c0-.63-.56-1.19-1.19-1.19H1.69z"></path>`;
    }
  });

  // Fullscreen support
  const fullscreenBtn = document.getElementById('btn-fullscreen');
  fullscreenBtn.addEventListener('click', () => {
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen().catch(err => {
        console.log(`Error enabling fullscreen: ${err.message}`);
      });
    } else {
      document.exitFullscreen();
    }
  });
}

function navigateToHistoryIndex() {
  const viewName = viewHistory[currentHistoryIndex];
  
  // Hide all
  homeView.style.display = 'none';
  searchView.classList.remove('active');
  playlistDetailView.style.display = 'none';
  searchInputContainer.classList.remove('active');
  navHome.classList.remove('active');
  navSearch.classList.remove('active');

  const mobileNavHome = document.getElementById('mobile-nav-home-btn');
  const mobileNavSearch = document.getElementById('mobile-nav-search-btn');
  if (mobileNavHome && mobileNavSearch) {
    mobileNavHome.classList.remove('active');
    mobileNavSearch.classList.remove('active');
  }

  if (viewName === 'home') {
    homeView.style.display = 'block';
    navHome.classList.add('active');
    if (mobileNavHome) mobileNavHome.classList.add('active');
    scrollContainer.style.background = `linear-gradient(to bottom, rgba(30, 215, 96, 0.15) 0%, rgba(18, 18, 18, 1) 300px)`;
  } else if (viewName === 'search') {
    searchView.classList.add('active');
    navSearch.classList.add('active');
    if (mobileNavSearch) mobileNavSearch.classList.add('active');
    searchInputContainer.classList.add('active');
    renderSearchGrid();
  } else if (viewName === 'playlist') {
    playlistDetailView.style.display = 'block';
    // Load last playlist that was active
    renderPlaylistDetail(currentPlaylist.id);
  }
  
  updateHistoryButtons();
}

// 10. Helper Functions
function formatTime(seconds) {
  if (isNaN(seconds)) return "0:00";
  const mins = Math.floor(seconds / 60);
  const secs = Math.floor(seconds % 60);
  return `${mins}:${secs < 10 ? '0' : ''}${secs}`;
}

// 11. Lyrics Overlay & Local Playback Fallback System
function updateLyricsUI() {
  const currentTrack = tracks.find(t => audio.src.endsWith(t.url) || audio.src === t.fallbackUrl) || tracks[currentTrackIndex];
  const lyricsOverlay = document.getElementById('lyrics-overlay');
  const lyricsBodyContent = document.getElementById('lyrics-body-content');
  
  if (!lyricsOverlay || !lyricsBodyContent || !currentTrack) return;
  
  // Dynamic color background based on track theme
  lyricsOverlay.style.background = `linear-gradient(to bottom, ${currentTrack.color.replace('0.25', '0.85')} 0%, #121212 100%)`;
  
  if (currentTrack.lyrics && currentTrack.lyrics.length > 0) {
    lyricsBodyContent.innerHTML = currentTrack.lyrics.map(line => `
      <div class="lyrics-line">${line}</div>
    `).join('');
  } else {
    lyricsBodyContent.innerHTML = `<div style="color: var(--text-sub); text-align: center; padding-top: 50px;">Lyrics not available for this song.</div>`;
  }
}

// Setup local audio fallback event
audio.addEventListener('error', () => {
  const activeTrack = tracks.find(t => audio.src.endsWith(t.url)) || tracks[currentTrackIndex];
  if (activeTrack && activeTrack.fallbackUrl && !audio.src.startsWith('http')) {
    console.log("Local audio file not found, falling back to public stream: ", activeTrack.fallbackUrl);
    audio.src = activeTrack.fallbackUrl;
    if (isPlaying) {
      audio.play().catch(err => console.log(err));
    }
  }
});

// Setup Lyrics toggle event listeners
document.addEventListener('DOMContentLoaded', () => {
  const lyricsOverlay = document.getElementById('lyrics-overlay');
  const btnLyricsToggle = document.getElementById('btn-lyrics-toggle');
  const btnCloseLyrics = document.getElementById('btn-close-lyrics');

  if (btnLyricsToggle && lyricsOverlay) {
    btnLyricsToggle.addEventListener('click', () => {
      const isOverlayActive = lyricsOverlay.classList.toggle('active');
      btnLyricsToggle.classList.toggle('active', isOverlayActive);
      if (isOverlayActive) {
        updateLyricsUI();
      }
    });
  }

  if (btnCloseLyrics && lyricsOverlay && btnLyricsToggle) {
    btnCloseLyrics.addEventListener('click', () => {
      lyricsOverlay.classList.remove('active');
      btnLyricsToggle.classList.remove('active');
    });
  }
});
