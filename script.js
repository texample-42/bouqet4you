const CORRECT_PIN = "0000"; // Schimbă codul de acces de aici
let currentInput = "";

function pressKey(number) {
    if (currentInput.length < 4) {
        currentInput += number;
        updateDots();
    }
    
    if (currentInput.length === 4) {
        // Un mic timeout ca utilizatorul să vadă ultimul punct aprins
        setTimeout(checkPin, 150);
    }
}

function clearPin() {
    currentInput = currentInput.slice(0, -1);
    updateDots();
}

function updateDots() {
    const dots = document.querySelectorAll('.dot');
    dots.forEach((dot, index) => {
        if (index < currentInput.length) {
            dot.classList.add('active');
        } else {
            dot.classList.remove('active');
        }
    });
}

function checkPin() {
    if (currentInput === CORRECT_PIN) {
        const lockScreen = document.getElementById('lock-screen');
        const flowerTransition = document.getElementById('flower-transition');
        const mainContent = document.getElementById('main-content');

       // 1. Începe animația cu flori
        flowerTransition.classList.remove('hidden');

        // 2. Schimbă ecranele pe fundal când florile s-au unit în centru (acum la 2 secunde)
        setTimeout(() => {
            lockScreen.classList.add('hidden');
            mainContent.classList.remove('hidden');
        }, 3500); 

        // 3. Ascunde definitiv containerul după ce florile au căzut complet (acum la 6 secunde)
        setTimeout(() => {
            flowerTransition.classList.add('hidden');
        }, 10000);

    } else {
        alert("Cod incorect! Încearcă din nou.");
        currentInput = "";
        updateDots();
    }
}

// Logica pentru deschiderea scrisorii
function openLetter() {
    const envelope = document.querySelector('.envelope-wrapper');
    envelope.classList.toggle('open'); 
}
function generateFlowers() {
    const leftGroup = document.getElementById('left-flower-group');
    const rightGroup = document.getElementById('right-flower-group');
    
    const flowersPerSide = 100; 
    
    // 1. AICI ADAUGI IMAGINILE TALE (Scrie exact numele fișierelor tale din folder)
    const flowerImages = [
        'imagini/floare1.png', 
        'imagini/floare2.png', 
        
    ];

    for (let i = 0; i < flowersPerSide; i++) {
        // Alege o imagine aleatorie din listă
        const randomImage = flowerImages[Math.floor(Math.random() * flowerImages.length)];

        // --- Floare Stânga ---
        const leftFlower = document.createElement('div');
        leftFlower.className = 'flower';
        
        const size = Math.floor(Math.random() * (280 - 160 + 1)) + 160; 
        leftFlower.style.width = `${size}px`;
        leftFlower.style.height = `${size}px`;
        
        // Setați imaginea ca fundal în loc de emoji
        leftFlower.style.backgroundImage = `url('${randomImage}')`;
        leftFlower.style.borderRadius = '50%'; // Opțional: le face rotunde dacă pozele sunt pătrate
        
        leftFlower.style.top = `${Math.random() * 110 - 10}%`;
        leftFlower.style.left = `${Math.random() * 110 - 10}%`;
        leftFlower.style.zIndex = Math.floor(Math.random() * 20);
        leftFlower.style.animationDelay = `${Math.random() * 0.3}s`;
        
        leftGroup.appendChild(leftFlower);

        // --- Floare Dreapta ---
        const rightFlower = document.createElement('div');
        rightFlower.className = 'flower';
        rightFlower.style.width = `${size}px`;
        rightFlower.style.height = `${size}px`;
        
        // Setați imaginea ca fundal și pe dreapta
        rightFlower.style.backgroundImage = `url('${randomImage}')`;
        rightFlower.style.borderRadius = '50%'; // Opțional
        
        rightFlower.style.top = `${Math.random() * 110 - 10}%`;
        rightFlower.style.right = `${Math.random() * 110 - 10}%`;
        rightFlower.style.zIndex = Math.floor(Math.random() * 20);
        rightFlower.style.animationDelay = `${Math.random() * 0.3}s`;
        
        rightGroup.appendChild(rightFlower);
    }
}

window.addEventListener('DOMContentLoaded', generateFlowers);


// ==========================================
// LOGICĂ PLAYER MUZICĂ
// ==========================================

// 1. Lista de melodii (Schimbă cu fișierele tale locale sau link-uri)
const trackList = [
    { title: "Melodia Noastră 1", artist: "Artist 1", src: "muzica/piesa1.mp3" },
    { title: "Melodia Noastră 2", artist: "Artist 2", src: "muzica/piesa2.mp3" },
    { title: "Melodia Noastră 3", artist: "Artist 3", src: "muzica/piesa3.mp3" }
];

let currentTrackIndex = 0;
let isPlaying = false;

const audio = document.getElementById('audio-element');
const playBtn = document.getElementById('play-btn');
const prevBtn = document.getElementById('prev-btn');
const nextBtn = document.getElementById('next-btn');
const title = document.getElementById('track-title');
const artist = document.getElementById('track-artist');
const progressBar = document.getElementById('progress-bar');
const progressContainer = document.getElementById('progress-container');
const playlistContainer = document.getElementById('playlist-container');

// Încarcă melodia curentă
function loadTrack(track) {
    title.innerText = track.title;
    artist.innerText = track.artist;
    audio.src = track.src;
    updatePlaylistVisual();
}
// Adaugă această variabilă la începutul zonei de player din script.js
const vinylDisk = document.getElementById('vinyl-disk');
// Play / Pause
function togglePlay() {
   if (isPlaying) {
        audio.pause();
        playBtn.innerHTML = "<div class='play-icon'></div>";
        if (vinylDisk) vinylDisk.classList.remove('playing'); // Oprește rotația
    } else {
        audio.play().catch(e => console.log("Redarea are nevoie de interacțiune prealabilă"));
        playBtn.innerHTML = "<div class='pause-icon'></div>";
        if (vinylDisk) vinylDisk.classList.add('playing'); // Pornește rotația
    }
    isPlaying = !isPlaying;
}

// Schimbă melodia (Înainte / Înapoi)
function nextTrack() {
    currentTrackIndex = (currentTrackIndex + 1) % trackList.length;
    loadTrack(trackList[currentTrackIndex]);
    if (isPlaying) audio.play();
}

function prevTrack() {
    currentTrackIndex = (currentTrackIndex - 1 + trackList.length) % trackList.length;
    loadTrack(trackList[currentTrackIndex]);
    if (isPlaying) audio.play();
}

// Actualizează bara de progres în timp real
function updateProgress(e) {
    const { duration, currentTime } = e.srcElement;
    if (duration) {
        const progressPercent = (currentTime / duration) * 100;
        progressBar.style.width = `${progressPercent}%`;
    }
}

// Click pe bara de progres pentru a schimba secunda
function setProgress(e) {
    const width = this.clientWidth;
    const clickX = e.offsetX;
    const duration = audio.duration;
    if (duration) {
        audio.currentTime = (clickX / width) * duration;
    }
}

// Generează playlist-ul vizual în HTML
function buildPlaylist() {
    playlistContainer.innerHTML = "";
    trackList.forEach((track, index) => {
        const li = document.createElement('li');
        li.innerText = `${index + 1}. ${track.title} - ${track.artist}`;
        li.addEventListener('click', () => {
            currentTrackIndex = index;
            loadTrack(trackList[currentTrackIndex]);
            if (!isPlaying) togglePlay();
            else audio.play();
        });
        playlistContainer.appendChild(li);
    });
}

function updatePlaylistVisual() {
    const items = playlistContainer.querySelectorAll('li');
    items.forEach((item, index) => {
        if (index === currentTrackIndex) {
            item.className = "active-track";
        } else {
            item.className = "";
        }
    });
}

// Evenimente
playBtn.addEventListener('click', togglePlay);
nextBtn.addEventListener('click', nextTrack);
prevBtn.addEventListener('click', prevTrack);
audio.addEventListener('timeupdate', updateProgress);
audio.addEventListener('ended', nextTrack); // Trece singur la următoarea piesă
progressContainer.addEventListener('click', setProgress);

// Pornire inițială la încărcarea paginii
document.addEventListener('DOMContentLoaded', () => {
    buildPlaylist();
    loadTrack(trackList[currentTrackIndex]);
});