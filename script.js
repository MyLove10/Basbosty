// ===== GLOBAL VARIABLES =====
let currentSlide = 0;
let flippedCards = 0;
let openedEnvelopes = 0;
const totalSlides = 5;
const PROPOSAL_DATE = new Date('2026-05-10T00:00:00');

// ===== LOADING SCREEN =====
window.addEventListener('DOMContentLoaded', () => {
    setTimeout(() => {
        document.getElementById('loading-screen').classList.remove('active');
        document.getElementById('password-screen').classList.add('active');
    }, 3500);

    initGalleryDots();
    startTimer();
    spawnHearts();
});

// ===== SECTION NAVIGATION =====
function goToSection(sectionId) {
    document.querySelectorAll('.screen').forEach(s => s.classList.remove('active'));
    document.getElementById(sectionId).classList.add('active');
    if (sectionId === 'gallery-screen') showSlide(0);
}

// ===== PASSWORD =====
function checkPassword() {
    const input = document.getElementById('password-input');
    const error = document.getElementById('password-error');
    if (input.value.toLowerCase().trim() === 'love') {
        goToSection('welcome-screen');
        startMusic();
    } else {
        error.textContent = 'كلمة السر غلط، حاولي تاني 💔';
        input.classList.add('shake');
        setTimeout(() => input.classList.remove('shake'), 500);
        input.value = '';
    }
}

// ===== AUTO MUSIC ON ENTRY =====
function startMusic() {
    const audio = document.getElementById('bg-music');
    const btn = document.getElementById('floating-music-btn');
    btn.style.display = 'flex';
    audio.play().then(() => {
        document.getElementById('music-icon').textContent = '🎵';
        btn.classList.add('playing');
    }).catch(() => {
        document.getElementById('music-icon').textContent = '▶️';
        btn.classList.remove('playing');
    });
}

document.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' && document.getElementById('password-screen').classList.contains('active')) {
        checkPassword();
    }
});

// ===== FLIP CARDS =====
function flipCard(card) {
    if (!card.classList.contains('flipped')) {
        card.classList.add('flipped');
        flippedCards++;
        if (flippedCards >= 3) {
            setTimeout(() => {
                const btn = document.getElementById('cards-next-btn');
                btn.style.display = 'inline-block';
                btn.style.animation = 'bounceIn 0.5s ease';
            }, 500);
        }
    }
}

// ===== TIMER =====
function startTimer() {
    function update() {
        const now = new Date();
        const diff = now - PROPOSAL_DATE;
        if (diff < 0) {
            document.getElementById('timer-days').textContent = '0';
            document.getElementById('timer-hours').textContent = '0';
            document.getElementById('timer-minutes').textContent = '0';
            document.getElementById('timer-seconds').textContent = '0';
            return;
        }
        const days = Math.floor(diff / (1000 * 60 * 60 * 24));
        const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
        const seconds = Math.floor((diff % (1000 * 60)) / 1000);
        document.getElementById('timer-days').textContent = days;
        document.getElementById('timer-hours').textContent = hours;
        document.getElementById('timer-minutes').textContent = minutes;
        document.getElementById('timer-seconds').textContent = seconds;
    }
    update();
    setInterval(update, 1000);
}

// ===== GALLERY =====
function initGalleryDots() {
    const dotsContainer = document.getElementById('gallery-dots');
    for (let i = 0; i < totalSlides; i++) {
        const dot = document.createElement('button');
        dot.className = 'gallery-dot' + (i === 0 ? ' active' : '');
        dot.onclick = () => showSlide(i);
        dotsContainer.appendChild(dot);
    }
}

function showSlide(index) {
    const slides = document.querySelectorAll('.gallery-slide');
    const dots = document.querySelectorAll('.gallery-dot');
    currentSlide = ((index % totalSlides) + totalSlides) % totalSlides;
    slides.forEach(s => s.classList.remove('active'));
    dots.forEach(d => d.classList.remove('active'));
    slides[currentSlide].classList.add('active');
    dots[currentSlide].classList.add('active');
}

function nextSlide() { showSlide(currentSlide + 1); }
function prevSlide() { showSlide(currentSlide - 1); }

// Touch swipe for gallery
let touchStartX = 0;
document.addEventListener('touchstart', (e) => {
    if (document.getElementById('gallery-screen').classList.contains('active')) {
        touchStartX = e.touches[0].clientX;
    }
});
document.addEventListener('touchend', (e) => {
    if (document.getElementById('gallery-screen').classList.contains('active')) {
        const diff = touchStartX - e.changedTouches[0].clientX;
        if (Math.abs(diff) > 50) {
            if (diff > 0) nextSlide(); // RTL: swipe left = next
            else prevSlide();
        }
    }
});

// ===== SECRET ENVELOPES =====
function openEnvelope(el, index) {
    if (el.classList.contains('locked') || el.classList.contains('opened')) return;
    el.classList.add('opened');
    openedEnvelopes++;

    // Unlock next envelope
    const envelopes = document.querySelectorAll('.secret-envelope');
    if (index + 1 < envelopes.length) {
        setTimeout(() => {
            envelopes[index + 1].classList.remove('locked');
            envelopes[index + 1].querySelector('.envelope-icon').textContent = '💌';
        }, 600);
    }

    if (openedEnvelopes >= 4) {
        setTimeout(() => {
            const btn = document.getElementById('secrets-next-btn');
            btn.style.display = 'inline-block';
            btn.style.animation = 'bounceIn 0.5s ease';
        }, 800);
    }
}

// ===== MUSIC TOGGLE =====
function toggleMusic() {
    const audio = document.getElementById('bg-music');
    const btn = document.getElementById('floating-music-btn');
    const icon = document.getElementById('music-icon');
    if (audio.paused) {
        audio.play().then(() => {
            icon.textContent = '🎵';
            btn.classList.add('playing');
        }).catch(() => {});
    } else {
        audio.pause();
        icon.textContent = '▶️';
        btn.classList.remove('playing');
    }
}

// ===== FLOATING HEARTS =====
function spawnHearts() {
    const container = document.getElementById('hearts-container');
    const heartEmojis = ['💕', '💗', '💖', '❤️', '💘', '🤍', '💝'];
    setInterval(() => {
        const heart = document.createElement('span');
        heart.className = 'floating-heart';
        heart.textContent = heartEmojis[Math.floor(Math.random() * heartEmojis.length)];
        heart.style.left = Math.random() * 100 + '%';
        heart.style.fontSize = (12 + Math.random() * 18) + 'px';
        heart.style.animationDuration = (4 + Math.random() * 4) + 's';
        container.appendChild(heart);
        setTimeout(() => heart.remove(), 8000);
    }, 2000);
}

// ===== RESTART =====
function restartPage() {
    flippedCards = 0;
    openedEnvelopes = 0;
    currentSlide = 0;
    document.querySelectorAll('.flip-card').forEach(c => c.classList.remove('flipped'));
    document.querySelectorAll('.secret-envelope').forEach((e, i) => {
        e.classList.remove('opened');
        if (i > 0) { e.classList.add('locked'); e.querySelector('.envelope-icon').textContent = '🔒'; }
    });
    document.getElementById('cards-next-btn').style.display = 'none';
    document.getElementById('secrets-next-btn').style.display = 'none';
    document.getElementById('password-input').value = '';
    goToSection('loading-screen');
    setTimeout(() => goToSection('password-screen'), 3500);
}
