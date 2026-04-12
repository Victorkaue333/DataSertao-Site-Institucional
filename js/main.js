
        // 1. Reveal Elements on Scroll using Intersection Observer
        const revealObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('active');
                }
            });
        }, {
            threshold: 0.1,
            rootMargin: '0px 0px -50px 0px'
        });

        document.querySelectorAll('.reveal').forEach(el => revealObserver.observe(el));

        // 2. Navbar Scroll Effect — Pill Style
        const nav = document.getElementById('main-nav');
        const navInner = document.getElementById('nav-inner');
        window.addEventListener('scroll', () => {
            if (window.scrollY > 50) {
                nav.classList.add('py-3');
                nav.classList.remove('py-8');
                navInner.classList.add('bg-white/10', 'backdrop-blur-xl', 'border', 'border-white/10', 'rounded-full', 'px-8', 'py-3', 'shadow-lg', 'shadow-black/30');
                navInner.classList.remove('px-8');
                navInner.style.maxWidth = '900px';
            } else {
                nav.classList.remove('py-3');
                nav.classList.add('py-8');
                navInner.classList.remove('bg-white/10', 'backdrop-blur-xl', 'border', 'border-white/10', 'rounded-full', 'py-3', 'shadow-lg', 'shadow-black/30');
                navInner.classList.add('px-8');
                navInner.style.maxWidth = '80rem';
            }
        });

        // 3. Simple Parallax Logic for Cards
        window.addEventListener('scroll', () => {
            const scrolled = window.scrollY;
            document.querySelectorAll('.parallax-card-up').forEach(el => {
                el.style.setProperty('--scroll-offset-up', `${scrolled * -0.06}px`);
            });
            document.querySelectorAll('.parallax-card-down').forEach(el => {
                el.style.setProperty('--scroll-offset-down', `${scrolled * 0.06}px`);
            });

            // Hero Content Parallax Fade
            const heroWrapper = document.getElementById('hero-content-wrapper');
            if (heroWrapper && scrolled < 1000) {
                heroWrapper.style.transform = `translateY(${scrolled * 0.2}px)`;
                heroWrapper.style.opacity = Math.max(0, 1 - scrolled / 800);
            }
        });

        // 4. Update Time Clock
        function updateTime() {
            const clockEl = document.getElementById('current-time');
            if (!clockEl) return;
            const now = new Date();
            let hours = now.getHours();
            const minutes = now.getMinutes().toString().padStart(2, '0');
            const ampm = hours >= 12 ? 'PM' : 'AM';
            hours = hours % 12;
            hours = hours ? hours : 12;
            clockEl.textContent = `${hours}:${minutes} ${ampm}`;
        }
        setInterval(updateTime, 60000);
        updateTime();

        // 5. Remove Spline Watermark (Fallback / Shadow DOM Override)
        let splineLogoCheckCount = 0;
        const splineLogoInterval = setInterval(() => {
            const viewer = document.querySelector('spline-viewer');
            if (viewer && viewer.shadowRoot) {
                const logo = viewer.shadowRoot.querySelector('#logo');
                if (logo) {
                    logo.style.display = 'none';
                    logo.remove();
                    clearInterval(splineLogoInterval);
                }
            }
            if (splineLogoCheckCount++ > 15) clearInterval(splineLogoInterval);
        }, 500);