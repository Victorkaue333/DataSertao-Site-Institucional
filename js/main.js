        // Registrar plugin do GSAP
        gsap.registerPlugin(ScrollTrigger);

        // 1. Reveal Elements with GSAP ScrollTrigger
        const revealElements = document.querySelectorAll('.reveal');
        
        revealElements.forEach((el) => {
            gsap.fromTo(el, 
                { 
                    y: 50, 
                    opacity: 0 
                },
                {
                    y: 0,
                    opacity: 1,
                    duration: 1,
                    ease: "power3.out",
                    scrollTrigger: {
                        trigger: el,
                        start: "top 85%", // Anima quando o topo do elemento chega a 85% da tela
                        toggleActions: "play none none reverse" // Anima ao descer e reverte ao subir (opcional, pode ser 'play none none none' para apenas uma vez)
                    }
                }
            );
        });

        // 2. Navbar Scroll Effect — Pill Style
        const nav = document.getElementById('main-nav');
        const navInner = document.getElementById('nav-inner');
        
        // GSAP ScrollTrigger para a navegação
        ScrollTrigger.create({
            start: "top -50",
            onUpdate: (self) => {
                if (self.direction === 1 || window.scrollY > 50) {
                    nav.classList.add('py-3');
                    nav.classList.remove('py-8');
                    navInner.classList.add('bg-white/10', 'backdrop-blur-xl', 'border', 'border-white/10', 'rounded-full', 'px-8', 'py-3', 'shadow-lg', 'shadow-black/30');
                    navInner.classList.remove('px-8');
                    navInner.style.maxWidth = '900px';
                } else if (window.scrollY <= 50) {
                    nav.classList.remove('py-3');
                    nav.classList.add('py-8');
                    navInner.classList.remove('bg-white/10', 'backdrop-blur-xl', 'border', 'border-white/10', 'rounded-full', 'py-3', 'shadow-lg', 'shadow-black/30');
                    navInner.classList.add('px-8');
                    navInner.style.maxWidth = '80rem';
                }
            }
        });

        // 3. Parallax Effects using GSAP
        gsap.utils.toArray('.parallax-card-up').forEach((el) => {
            gsap.to(el, {
                yPercent: -20,
                ease: "none",
                scrollTrigger: {
                    trigger: el,
                    start: "top bottom",
                    end: "bottom top",
                    scrub: 1 // Suavidade no scroll
                }
            });
        });

        gsap.utils.toArray('.parallax-card-down').forEach((el) => {
            gsap.to(el, {
                yPercent: 20,
                ease: "none",
                scrollTrigger: {
                    trigger: el,
                    start: "top bottom",
                    end: "bottom top",
                    scrub: 1
                }
            });
        });

        // Hero Content Parallax Fade
        const heroWrapper = document.getElementById('hero-content-wrapper');
        if (heroWrapper) {
            gsap.to(heroWrapper, {
                y: 150,
                opacity: 0,
                ease: "none",
                scrollTrigger: {
                    trigger: "section", // primeira seção
                    start: "top top",
                    end: "bottom top",
                    scrub: true
                }
            });
        }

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