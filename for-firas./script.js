// التنقل بين الشاشات
function showScreen(id) {
  document.querySelectorAll('.screen').forEach(s => s.classList.remove('active'));
  document.getElementById(id).classList.add('active');
  window.scrollTo(0, 0);
}

// بدء الرحلة
function startJourney() {
  showScreen('apology');
}



];

const grid = document.getElementById('reasonsGrid');
reasons.forEach(r => {
  const card = document.createElement('div');
  card.className = 'reason-card';
  card.innerHTML = `<h3>${r.title}</h3><p>${r.text}</p>`;
  grid.appendChild(card);
});

// ==========================================
// معرض الصور
// ==========================================
const photos = [
  'assets/memories/photo1.jpg',
  'assets/memories/photo2.jpg',
  'assets/memories/photo3.jpg',
  'assets/memories/photo4.jpg',
  'assets/memories/photo5.jpg',
  'assets/memories/photo6.jpg',
  'assets/memories/photo7.jpg',
  'assets/memories/photo8.jpg'
];

const gallery = document.getElementById('gallery');
photos.forEach(src => {
  const img = document.createElement('img');
  img.src = src;
  img.alt = 'ذكرى';
  img.onerror = () => img.style.display = 'none'; // إخفاء الصورة إذا لم توجد
  gallery.appendChild(img);
});

// تكبير الصورة عند الضغط عليها
document.addEventListener('click', function(e) {
  if (e.target.tagName === 'IMG' && e.target.closest('.gallery')) {
    const overlay = document.createElement('div');
    overlay.style.cssText = 'position:fixed;inset:0;background:rgba(0,0,0,0.9);display:flex;align-items:center;justify-content:center;z-index:999;padding:20px;';
    const bigImg = document.createElement('img');
    bigImg.src = e.target.src;
    bigImg.style.cssText = 'max-width:100%;max-height:90vh;border-radius:15px;border:2px solid #b96cff;box-shadow:0 0 40px rgba(185,108,255,0.8);';
    overlay.appendChild(bigImg);
    overlay.onclick = () => overlay.remove();
    document.body.appendChild(overlay);
  }
});

// ==========================================
// مشغل الأغاني (الآيبود)
// ==========================================
const playlistData = [
  { title: "Here With Me - d4vd", src: "assets/songs/here_with_me.mp3" },
  { title: "My Kind of Woman - Mac DeMarco", src: "assets/songs/my_kind_of_woman.mp3" },
  { title: "Pretty Boy - The Neighbourhood", src: "assets/songs/pretty_boy.mp3" },
  { title: "Apocalypse - Cigarettes After Sex", src: "assets/songs/apocalypse.mp3" }
];

let currentSongIndex = 0;
let isPlaying = false;

const audioPlayer = new Audio();
const playlistContainer = document.getElementById('playlist');
const playBtn = document.getElementById('playBtn');
const currentSongTitle = document.getElementById('currentSongTitle');
const progressBar = document.getElementById('progressBar');

function buildPlaylist() {
  playlistContainer.innerHTML = '';
  playlistData.forEach((song, index) => {
    const li = document.createElement('li');
    li.textContent = song.title;
    li.onclick = () => {
      loadSong(index);
      if(!isPlaying) togglePlay(); // تشغيل تلقائي عند اختيار أغنية
    };
    if (index === currentSongIndex) li.classList.add('active');
    playlistContainer.appendChild(li);
  });
}

function loadSong(index) {
  currentSongIndex = index;
  audioPlayer.src = playlistData[index].src;
  currentSongTitle.textContent = playlistData[index].title;
  
  document.querySelectorAll('#playlist li').forEach((li, i) => {
    if (i === index) li.classList.add('active');
    else li.classList.remove('active');
  });

  if (isPlaying) {
    audioPlayer.play().catch(e => console.log("خطأ في التشغيل", e));
  }
}

function togglePlay() {
  if (!audioPlayer.src) {
    loadSong(0);
  }
  
  if (isPlaying) {
    audioPlayer.pause();
    playBtn.textContent = '▶';
  } else {
    audioPlayer.play().catch(e => console.log("يجب التفاعل أولاً"));
    playBtn.textContent = '⏸';
  }
  isPlaying = !isPlaying;
}

function nextSong() {
  currentSongIndex = (currentSongIndex + 1) % playlistData.length;
  loadSong(currentSongIndex);
  if (isPlaying) audioPlayer.play();
}

function prevSong() {
  currentSongIndex = (currentSongIndex - 1 + playlistData.length) % playlistData.length;
  loadSong(currentSongIndex);
  if (isPlaying) audioPlayer.play();
}

audioPlayer.addEventListener('timeupdate', () => {
  if (audioPlayer.duration) {
    const percent = (audioPlayer.currentTime / audioPlayer.duration) * 100;
    progressBar.style.width = percent + '%';
  }
});

audioPlayer.addEventListener('ended', nextSong);

buildPlaylist();

// ==========================================
// حركة زر "لا" (يصغر ويختفي) وزر "أيوه" (يكبر)
// ==========================================
let noClicks = 0;

function shrinkNo() {
  const noBtn = document.getElementById('noBtn');
  const yesBtn = document.getElementById('yesBtn');
  noClicks++;

  const currentScale = Math.max(0, 1 - (noClicks * 0.25));
  noBtn.style.transform = `scale(${currentScale})`;
  noBtn.style.opacity = currentScale;

  const yesScale = 1 + (noClicks * 0.3);
  yesBtn.style.transform = `scale(${yesScale})`;

  if (noClicks >= 4) {
    noBtn.style.display = 'none';
    yesBtn.style.transform = `scale(1.8)`;
    yesBtn.style.width = '100%'; 
    yesBtn.style.maxWidth = '350px';
    yesBtn.style.position = 'absolute'; 
  }
}

function yesAnswer() {
  showScreen('accepted');
  createHeartsRain();
}

function createHeartsRain() {
  const container = document.getElementById('heartsRain');
  const heartEmojis = ['🌟', '🩷', '💗 '💖', '💞'];
  setInterval(() => {
    const heart = document.createElement('div');
    heart.className = 'heart';
    heart.textContent = heartEmojis[Math.floor(Math.random() * heartEmojis.length)];
    heart.style.left = Math.random() * 100 + '%';
    heart.style.animationDuration = (Math.random() * 3 + 3) + 's';
    container.appendChild(heart);
    setTimeout(() => heart.remove(), 6000);
  }, 200);
}