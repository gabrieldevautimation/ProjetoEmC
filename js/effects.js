/* ============================================================
 * Vai tomar no C — Visual Effects Engine
 * 
 * Efeitos visuais premium:
 * 1. Partículas animadas no hero (canvas constellation)
 * 2. IntersectionObserver para animar code blocks na scroll
 * 3. Scroll-to-top button
 * 4. Typing effect para títulos
 * ============================================================ */

const Effects = (() => {
    let canvas, ctx, particles, animationId;
    let mouseX = 0, mouseY = 0;

    /* ─────────────────────────────────────────────
     * 1. PARTICLE CONSTELLATION (Hero Background)
     * ───────────────────────────────────────────── */

    class Particle {
        constructor(canvasW, canvasH) {
            this.reset(canvasW, canvasH);
        }

        reset(w, h) {
            this.x = Math.random() * w;
            this.y = Math.random() * h;
            this.size = Math.random() * 2 + 0.5;
            this.speedX = (Math.random() - 0.5) * 0.4;
            this.speedY = (Math.random() - 0.5) * 0.4;
            this.opacity = Math.random() * 0.5 + 0.1;
            this.pulseSpeed = Math.random() * 0.02 + 0.005;
            this.pulseOffset = Math.random() * Math.PI * 2;
        }

        update(w, h, time) {
            this.x += this.speedX;
            this.y += this.speedY;

            // Pulse opacity
            this.currentOpacity = this.opacity + 
                Math.sin(time * this.pulseSpeed + this.pulseOffset) * 0.15;

            // Wrap around edges
            if (this.x < 0) this.x = w;
            if (this.x > w) this.x = 0;
            if (this.y < 0) this.y = h;
            if (this.y > h) this.y = 0;
        }

        draw(ctx) {
            ctx.beginPath();
            ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
            ctx.fillStyle = `rgba(99, 102, 241, ${this.currentOpacity})`;
            ctx.fill();
        }
    }

    function initParticles() {
        // Check if hero exists on the page
        const hero = document.querySelector('.hero');
        if (!hero) return;

        // Create canvas
        canvas = document.createElement('canvas');
        canvas.id = 'hero-particles';
        canvas.style.cssText = `
            position: absolute;
            top: 0; left: 0;
            width: 100%; height: 100%;
            pointer-events: none;
            z-index: 0;
        `;

        // Make hero relative for canvas positioning
        hero.style.position = 'relative';
        hero.style.overflow = 'hidden';
        hero.insertBefore(canvas, hero.firstChild);

        // Ensure hero content is above canvas
        Array.from(hero.children).forEach(child => {
            if (child !== canvas) {
                child.style.position = 'relative';
                child.style.zIndex = '1';
            }
        });

        ctx = canvas.getContext('2d');
        resizeCanvas();

        // Create particles
        const count = Math.min(80, Math.floor(canvas.width * canvas.height / 15000));
        particles = Array.from({ length: count }, 
            () => new Particle(canvas.width, canvas.height));

        // Mouse tracking for interactivity
        hero.addEventListener('mousemove', (e) => {
            const rect = canvas.getBoundingClientRect();
            mouseX = e.clientX - rect.left;
            mouseY = e.clientY - rect.top;
        });

        window.addEventListener('resize', resizeCanvas);
        animateParticles(0);
    }

    function resizeCanvas() {
        if (!canvas) return;
        const rect = canvas.parentElement.getBoundingClientRect();
        canvas.width = rect.width;
        canvas.height = rect.height;
    }

    function animateParticles(time) {
        if (!ctx || !canvas) return;

        ctx.clearRect(0, 0, canvas.width, canvas.height);

        // Update and draw particles
        particles.forEach(p => {
            p.update(canvas.width, canvas.height, time);
            p.draw(ctx);
        });

        // Draw connections between nearby particles
        for (let i = 0; i < particles.length; i++) {
            for (let j = i + 1; j < particles.length; j++) {
                const dx = particles[i].x - particles[j].x;
                const dy = particles[i].y - particles[j].y;
                const dist = Math.sqrt(dx * dx + dy * dy);

                if (dist < 120) {
                    const opacity = (1 - dist / 120) * 0.15;
                    ctx.beginPath();
                    ctx.moveTo(particles[i].x, particles[i].y);
                    ctx.lineTo(particles[j].x, particles[j].y);
                    ctx.strokeStyle = `rgba(99, 102, 241, ${opacity})`;
                    ctx.lineWidth = 0.5;
                    ctx.stroke();
                }
            }

            // Draw connection to mouse if nearby
            const dxM = particles[i].x - mouseX;
            const dyM = particles[i].y - mouseY;
            const distM = Math.sqrt(dxM * dxM + dyM * dyM);

            if (distM < 150 && mouseX > 0 && mouseY > 0) {
                const opacity = (1 - distM / 150) * 0.3;
                ctx.beginPath();
                ctx.moveTo(particles[i].x, particles[i].y);
                ctx.lineTo(mouseX, mouseY);
                ctx.strokeStyle = `rgba(139, 92, 246, ${opacity})`;
                ctx.lineWidth = 0.8;
                ctx.stroke();
            }
        }

        // Subtle gradient overlay at bottom
        const gradient = ctx.createLinearGradient(0, canvas.height - 80, 0, canvas.height);
        gradient.addColorStop(0, 'rgba(10, 14, 23, 0)');
        gradient.addColorStop(1, 'rgba(10, 14, 23, 1)');
        ctx.fillStyle = gradient;
        ctx.fillRect(0, canvas.height - 80, canvas.width, 80);

        animationId = requestAnimationFrame(animateParticles);
    }

    function destroyParticles() {
        if (animationId) cancelAnimationFrame(animationId);
        if (canvas && canvas.parentElement) {
            canvas.parentElement.removeChild(canvas);
        }
        canvas = null;
        ctx = null;
        particles = null;
    }

    /* ─────────────────────────────────────────────
     * 2. SCROLL-TRIGGERED ANIMATIONS
     * ───────────────────────────────────────────── */

    function initScrollAnimations() {
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('animate-visible');
                    observer.unobserve(entry.target);
                }
            });
        }, {
            threshold: 0.1,
            rootMargin: '0px 0px -50px 0px'
        });

        // Observe code blocks, callouts, objectives, c-files, tables, quizzes
        const selectors = [
            '.code-block',
            '.callout',
            '.objectives',
            '.c-files',
            '.quiz',
            '.module-section',
            '.module-nav',
            'table'
        ];

        document.querySelectorAll(selectors.join(', ')).forEach(el => {
            el.classList.add('animate-on-scroll');
            observer.observe(el);
        });
    }

    /* ─────────────────────────────────────────────
     * 3. SCROLL-TO-TOP BUTTON
     * ───────────────────────────────────────────── */

    function initScrollToTop() {
        // Create button if it doesn't exist
        if (document.getElementById('scroll-to-top')) return;

        const btn = document.createElement('button');
        btn.id = 'scroll-to-top';
        btn.innerHTML = '↑';
        btn.setAttribute('aria-label', 'Voltar ao topo');
        btn.className = 'scroll-to-top';
        document.body.appendChild(btn);

        const mainContent = document.getElementById('main-content');

        // Show/hide based on scroll position
        (mainContent || window).addEventListener('scroll', () => {
            const scrollY = mainContent ? mainContent.scrollTop : window.scrollY;
            btn.classList.toggle('scroll-to-top--visible', scrollY > 400);
        });

        btn.addEventListener('click', () => {
            if (mainContent) {
                mainContent.scrollTo({ top: 0, behavior: 'smooth' });
            } else {
                window.scrollTo({ top: 0, behavior: 'smooth' });
            }
        });
    }

    /* ─────────────────────────────────────────────
     * 4. READING PROGRESS BAR
     * ───────────────────────────────────────────── */

    function initReadingProgress() {
        if (document.getElementById('reading-progress')) return;

        const bar = document.createElement('div');
        bar.id = 'reading-progress';
        bar.className = 'reading-progress';
        bar.innerHTML = '<div class="reading-progress__fill" id="reading-progress-fill"></div>';
        document.body.appendChild(bar);

        const mainContent = document.getElementById('main-content');
        const fill = document.getElementById('reading-progress-fill');

        (mainContent || window).addEventListener('scroll', () => {
            const el = mainContent || document.documentElement;
            const scrollTop = mainContent ? el.scrollTop : window.scrollY;
            const scrollHeight = el.scrollHeight - el.clientHeight;
            const progress = scrollHeight > 0 ? (scrollTop / scrollHeight) * 100 : 0;
            fill.style.width = `${Math.min(progress, 100)}%`;
        });
    }

    /* ─────────────────────────────────────────────
     * 5. PUBLIC INIT (called after each route change)
     * ───────────────────────────────────────────── */

    function init() {
        // Destroy previous particles if any
        destroyParticles();

        // Small delay to let the DOM render
        requestAnimationFrame(() => {
            initParticles();
            initScrollAnimations();
            initScrollToTop();
            initReadingProgress();
        });
    }

    return { init, destroyParticles };
})();
