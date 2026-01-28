// --- 1. Configuration des Particules (Coeurs) ---
particlesJS("particles-js", {
    "particles": {
      "number": { "value": 40, "density": { "enable": true, "value_area": 800 } },
      "color": { "value": "#ff4081" },
      "shape": { 
          "type": "image", 
          "image": { "src": "https://cdn-icons-png.flaticon.com/512/210/210545.png", "width": 100, "height": 100 } 
      },
      "opacity": { "value": 0.5, "random": false },
      "size": { "value": 20, "random": true },
      "move": { "enable": true, "speed": 2, "direction": "top", "random": false, "straight": false, "out_mode": "out" }
    },
    "interactivity": { "events": { "onclick": { "enable": false } } },
    "retina_detect": true
});

// --- 2. Variables Globales ---
const bgMusic = document.getElementById('bg-music');
const musicIcon = document.getElementById('music-icon');
const musicControl = document.querySelector('.music-control');
let isPlaying = false;

// --- 3. Fonction Principale : Lancer l'expérience ---
function startExperience() {
    // Active le scroll
    document.body.classList.add('active');
    
    // Transition visuelle
    document.getElementById('landing').style.display = 'none';
    const gallerySection = document.getElementById('gallery-section');
    gallerySection.classList.remove('hidden');
    
    // Lance la musique et le slider
    playMusic();
    initSwiper();

    // Scroll doux vers le bas
    setTimeout(() => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    }, 100);
}

// --- 4. Gestion de la Musique ---
function toggleMusic() {
    isPlaying ? pauseMusic() : playMusic();
}

function playMusic() {
    bgMusic.play().then(() => {
        isPlaying = true;
        musicIcon.classList.replace('fa-music', 'fa-pause');
        musicControl.classList.add('playing');
    }).catch(e => {
        console.log("Autoplay bloqué, attente clic utilisateur");
    });
}

function pauseMusic() {
    bgMusic.pause();
    isPlaying = false;
    musicIcon.classList.replace('fa-pause', 'fa-music');
    musicControl.classList.remove('playing');
}

// --- 5. Initialisation du Slider (Swiper) ---
function initSwiper() {
    new Swiper(".mySwiper", {
        effect: "cards",
        grabCursor: true,
        cardsEffect: {
            perSlideOffset: 8,
            perSlideRotate: 2,
            rotate: true,
            slideShadows: true,
        },
        pagination: {
          el: ".swiper-pagination",
          dynamicBullets: true,
        },
        autoplay: {
            delay: 3000,
            disableOnInteraction: false,
        },
        speed: 1000,
    });
}