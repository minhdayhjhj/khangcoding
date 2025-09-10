// Configuration Object
const CONFIG = {
    USER: {
        username: 'TIENDEV',
        currentTime: '2025-06-08 07:47:42'
    },
    PARTICLES: {
        count: 50,
        colors: ['#00ff88', '#00ffea', '#00f0ff'],
        minSize: 3,
        maxSize: 8,
        minSpeed: 1,
        maxSpeed: 3,
    },
    TYPING: {
        texts: [
            'Full Stack Developer',
            'UI/UX Designer',
            'Creative Coder',
            'Digital Artist',
            'Mỗi tội thiếu người yêu nữa'
        ],
        typeSpeed: 100,
        eraseSpeed: 50,
        delayBetweenTexts: 2000
    },
    SKILLS: {
        creativity: 95,
        development: 88,
        design: 92
    },
    MUSIC: {
        videoId: 'pOoJ1eQbxug',
        player: null,
        isPlaying: false
    },
    QUOTES: [
        "Life is what happens when you're busy making other plans.",
        "The only way to do great work is to love what you do.",
        "Believe you can and you're halfway there.",
        "The future belongs to those who believe in the beauty of their dreams.",
        "You miss 100% of the shots you don't take.",
        "The best way to predict the future is to create it.",
        "Don't watch the clock; do what it does. Keep going.",
        "The only limit to our realization of tomorrow will be our doubts of today.",
        "Your time is limited, so don't waste it living someone else's life.",
        "The way to get started is to quit talking and begin doing."
    ]
};

// YouTube Player Manager
class MusicPlayer {
    constructor() {
        this.player = null;
        this.isPlaying = false;
        this.btn = document.getElementById('musicBtn');
        this.init();
    }

    init() {
        // Load YouTube API if not loaded
        if (!window.YT) {
            window.onYouTubeIframeAPIReady = () => this.createPlayer();
        } else {
            this.createPlayer();
        }

        this.btn.addEventListener('click', () => this.togglePlay());
    }

    createPlayer() {
        this.player = new YT.Player('youtube-player', {
            height: '0',
            width: '0',
            videoId: CONFIG.MUSIC.videoId,
            playerVars: {
                autoplay: 0,
                controls: 0,
                disablekb: 1,
                fs: 0,
                iv_load_policy: 3,
                modestbranding: 1,
                playsinline: 1,
                rel: 0
            },
            events: {
                onReady: () => console.log('YouTube player ready'),
                onStateChange: (event) => this.onPlayerStateChange(event)
            }
        });
    }

    togglePlay() {
        if (!this.player) return;

        if (this.isPlaying) {
            this.player.pauseVideo();
            this.isPlaying = false;
            this.btn.classList.remove('playing');
            this.btn.innerHTML = '<i class="fas fa-play"></i>';
        } else {
            this.player.playVideo();
            this.isPlaying = true;
            this.btn.classList.add('playing');
            this.btn.innerHTML = '<i class="fas fa-pause"></i>';
        }
    }

    onPlayerStateChange(event) {
        if (event.data === YT.PlayerState.PLAYING) {
            this.isPlaying = true;
            this.btn.classList.add('playing');
            this.btn.innerHTML = '<i class="fas fa-pause"></i>';
        } else if (event.data === YT.PlayerState.PAUSED || event.data === YT.PlayerState.ENDED) {
            this.isPlaying = false;
            this.btn.classList.remove('playing');
            this.btn.innerHTML = '<i class="fas fa-play"></i>';
        }
    }
}

// Random Quote System
class QuoteSystem {
    constructor() {
        this.quoteElement = document.getElementById('dailyQuote');
        this.init();
    }

    init() {
        this.displayRandomQuote();
    }

    displayRandomQuote() {
        const randomIndex = Math.floor(Math.random() * CONFIG.QUOTES.length);
        this.quoteElement.textContent = CONFIG.QUOTES[randomIndex];
    }
}

// Theme Switcher
class ThemeSwitcher {
    constructor() {
        this.btn = document.getElementById('themeBtn');
        this.isDark = true;
        this.init();
    }

    init() {
        this.btn.addEventListener('click', () => this.toggleTheme());
        this.updateButton();
    }

    toggleTheme() {
        this.isDark = !this.isDark;
        document.documentElement.setAttribute('data-theme', this.isDark ? 'dark' : 'light');
        this.updateButton();
    }

    updateButton() {
        if (this.isDark) {
            this.btn.innerHTML = '<i class="fas fa-moon"></i>';
            this.btn.classList.remove('light');
        } else {
            this.btn.innerHTML = '<i class="fas fa-sun"></i>';
            this.btn.classList.add('light');
        }
    }
}

// Loading Screen Manager
class LoadingScreen {
    constructor() {
        this.loadingScreen = document.querySelector('.loading-screen');
        this.isLoading = true;
        this.init();
    }

    init() {
        // Hide loading screen after minimum duration
        setTimeout(() => this.hideLoading(), 5000);

        // Fallback if resources take too long
        setTimeout(() => {
            if (this.isLoading) this.hideLoading();
        }, 5000);
    }

    hideLoading() {
        if (!this.isLoading) return;
        this.isLoading = false;
        this.loadingScreen.style.opacity = '0';
        
        setTimeout(() => {
            this.loadingScreen.style.display = 'none';
            document.body.style.overflow = 'visible';
            // Initialize other components after loading
            this.initializeComponents();
        }, 5000);
    }

    initializeComponents() {
        new ParticleSystem();
        new MouseTrail();
        new CustomCursor();
        new TypingEffect();
        new StatsAnimation();
        new ProjectCards();
        new FormAnimations();
        new MusicPlayer();
        new QuoteSystem();
        new ThemeSwitcher();
    }
}

// Particle System
class ParticleSystem {
    constructor() {
        this.container = document.querySelector('.particle-container');
        this.particles = [];
        this.init();
    }

    init() {
        this.createParticles();
        this.animate();
        window.addEventListener('resize', () => {
            this.particles = [];
            this.createParticles();
        });
    }

    createParticles() {
        for (let i = 0; i < CONFIG.PARTICLES.count; i++) {
            const particle = {
                element: document.createElement('div'),
                x: Math.random() * window.innerWidth,
                y: Math.random() * window.innerHeight,
                size: Math.random() * (CONFIG.PARTICLES.maxSize - CONFIG.PARTICLES.minSize) + CONFIG.PARTICLES.minSize,
                speedY: Math.random() * (CONFIG.PARTICLES.maxSpeed - CONFIG.PARTICLES.minSpeed) + CONFIG.PARTICLES.minSpeed,
                speedX: Math.random() * 1 - 0.5,
                rotation: Math.random() * 360,
                color: CONFIG.PARTICLES.colors[Math.floor(Math.random() * CONFIG.PARTICLES.colors.length)]
            };

            particle.element.className = 'particle';
            particle.element.style.width = `${particle.size}px`;
            particle.element.style.height = `${particle.size}px`;
            particle.element.style.background = particle.color;
            this.container.appendChild(particle.element);
            this.particles.push(particle);
        }
    }

    animate() {
        this.particles.forEach(particle => {
            particle.y += particle.speedY;
            particle.x += particle.speedX;
            particle.rotation += 1;

            if (particle.y > window.innerHeight) {
                particle.y = -particle.size;
                particle.x = Math.random() * window.innerWidth;
            }

            particle.element.style.transform = 
                `translate(${particle.x}px, ${particle.y}px) rotate(${particle.rotation}deg)`;
        });

        requestAnimationFrame(() => this.animate());
    }
}

// Mouse Trail Effect
class MouseTrail {
    constructor() {
        this.canvas = document.getElementById('mouseTrail');
        this.ctx = this.canvas.getContext('2d');
        this.points = [];
        this.mouse = { x: 0, y: 0 };
        this.init();
    }

    init() {
        this.resizeCanvas();
        this.addEventListeners();
        this.animate();
    }

    resizeCanvas() {
        this.canvas.width = window.innerWidth;
        this.canvas.height = window.innerHeight;
    }

    addEventListeners() {
        window.addEventListener('resize', () => this.resizeCanvas());
        document.addEventListener('mousemove', (e) => {
            this.mouse = {
                x: e.clientX,
                y: e.clientY
            };
            this.points.push({ ...this.mouse, age: 0 });
        });
    }

    animate() {
        this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);
        
        for (let i = 0; i < this.points.length; i++) {
            const point = this.points[i];
            point.age++;

            if (point.age > 20) {
                this.points.splice(i, 1);
                i--;
                continue;
            }

            const opacity = 1 - point.age / 20;
            this.ctx.beginPath();
            this.ctx.arc(point.x, point.y, 2, 0, Math.PI * 2);
            this.ctx.fillStyle = `rgba(0, 255, 136, ${opacity})`;
            this.ctx.fill();
        }

        requestAnimationFrame(() => this.animate());
    }
}

// Custom Cursor
class CustomCursor {
    constructor() {
        this.cursor = document.querySelector('.custom-cursor');
        this.cursorOuter = document.querySelector('.custom-cursor-outer');
        this.init();
    }

    init() {
        document.addEventListener('mousemove', (e) => {
            this.cursor.style.transform = `translate(${e.clientX}px, ${e.clientY}px)`;
            this.cursorOuter.style.transform = `translate(${e.clientX}px, ${e.clientY}px)`;
        });

        document.addEventListener('mousedown', () => {
            this.cursor.style.transform = 'scale(0.8)';
            this.cursorOuter.style.transform = 'scale(1.2)';
        });

        document.addEventListener('mouseup', () => {
            this.cursor.style.transform = 'scale(1)';
            this.cursorOuter.style.transform = 'scale(1)';
        });
    }
}

// Typing Effect
class TypingEffect {
    constructor() {
        this.textElement = document.querySelector('.typed-text');
        this.texts = CONFIG.TYPING.texts;
        this.textIndex = 0;
        this.charIndex = 0;
        this.isDeleting = false;
        this.init();
    }

    init() {
        this.type();
    }

    type() {
        const currentText = this.texts[this.textIndex];
        const speed = this.isDeleting ? CONFIG.TYPING.eraseSpeed : CONFIG.TYPING.typeSpeed;

        if (this.isDeleting) {
            this.charIndex--;
        } else {
            this.charIndex++;
        }

        this.textElement.textContent = currentText.substring(0, this.charIndex);

        if (!this.isDeleting && this.charIndex === currentText.length) {
            setTimeout(() => {
                this.isDeleting = true;
                this.type();
            }, CONFIG.TYPING.delayBetweenTexts);
        } else if (this.isDeleting && this.charIndex === 0) {
            this.isDeleting = false;
            this.textIndex = (this.textIndex + 1) % this.texts.length;
            setTimeout(() => this.type(), CONFIG.TYPING.typeSpeed);
        } else {
            setTimeout(() => this.type(), speed);
        }
    }
}

// Stats Animation
class StatsAnimation {
    constructor() {
        this.stats = document.querySelectorAll('.stat-number');
        this.circles = document.querySelectorAll('.progress-ring-circle');
        this.init();
    }

    init() {
        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        this.animateStats();
                        observer.disconnect();
                    }
                });
            },
            { threshold: 0.5 }
        );

        this.stats.forEach(stat => observer.observe(stat));
    }

    animateStats() {
        this.stats.forEach((stat, index) => {
            const target = parseInt(stat.getAttribute('data-target'));
            let current = 0;
            const increment = target / 100;

            const updateCounter = () => {
                if (current < target) {
                    current += increment;
                    stat.textContent = Math.round(current);
                    this.circles[index].style.strokeDashoffset = 
                        339.292 * (1 - current / 100);
                    requestAnimationFrame(updateCounter);
                } else {
                    stat.textContent = target;
                }
            };

            updateCounter();
        });
    }
}

// Project Cards
class ProjectCards {
    constructor() {
        this.cards = document.querySelectorAll('.project-card');
        this.init();
    }

    init() {
        this.cards.forEach(card => {
            card.addEventListener('mousemove', (e) => this.handleMouseMove(e, card));
            card.addEventListener('mouseleave', () => this.handleMouseLeave(card));
        });
    }

    handleMouseMove(e, card) {
        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        
        const centerX = rect.width / 2;
        const centerY = rect.height / 2;
        
        const rotateX = (y - centerY) / 10;
        const rotateY = (centerX - x) / 10;

        card.style.transform = 
            `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.05, 1.05, 1.05)`;
    }

    handleMouseLeave(card) {
        card.style.transform = 
            'perspective(1000px) rotateX(0) rotateY(0) scale3d(1, 1, 1)';
    }
}

// Form Animations
class FormAnimations {
    constructor() {
        this.form = document.querySelector('.contact-form');
        this.init();
    }

    init() {
        if (this.form) {
            this.form.addEventListener('submit', (e) => {
                e.preventDefault();
                const button = this.form.querySelector('.submit-btn');
                button.classList.add('loading');

                setTimeout(() => {
                    button.classList.remove('loading');
                    button.classList.add('success');
                    this.createConfetti();
                    setTimeout(() => {
                        button.classList.remove('success');
                        this.form.reset();
                    }, 2000);
                }, 2000);
            });
        }
    }

    createConfetti() {
        const colors = ['#00ff88', '#00ffea', '#ff0088', '#ffea00', '#8800ff'];
        for (let i = 0; i < 50; i++) {
            const confetti = document.createElement('div');
            confetti.style.position = 'fixed';
            confetti.style.width = '10px';
            confetti.style.height = '10px';
            confetti.style.background = colors[Math.floor(Math.random() * colors.length)];
            confetti.style.left = Math.random() * window.innerWidth + 'px';
            confetti.style.top = '-10px';
            confetti.style.zIndex = '9999';
            confetti.style.borderRadius = '50%';
            confetti.style.pointerEvents = 'none';
            document.body.appendChild(confetti);

            const animation = confetti.animate([
                { transform: 'translateY(0) rotate(0deg)', opacity: 1 },
                { transform: `translateY(${window.innerHeight}px) rotate(${Math.random() * 360}deg)`, opacity: 0 }
            ], {
                duration: Math.random() * 3000 + 2000,
                easing: 'ease-out'
            });

            animation.onfinish = () => confetti.remove();
        }
    }
}

// Initialize Application
document.addEventListener('DOMContentLoaded', () => {
    new LoadingScreen();
});