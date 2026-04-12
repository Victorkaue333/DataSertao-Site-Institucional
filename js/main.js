        // Registrar plugins do GSAP
        gsap.registerPlugin(ScrollTrigger, TextPlugin);

        // 0. Preloader & Typewriter Effect
        window.addEventListener('load', () => {
            const tl = gsap.timeline();
            
            // Animação da barra de progresso (2.5s)
            tl.to('#preloader-progress', {
                width: '100%',
                duration: 2.5,
                ease: 'power2.inOut',
                onUpdate: function() {
                    const progress = Math.round(this.progress() * 100);
                    const percentageEl = document.getElementById('preloader-percentage');
                    if (percentageEl) percentageEl.innerText = progress + '%';
                }
            })
            // Fade out do preloader
            .to('#preloader', {
                opacity: 0,
                duration: 0.8,
                ease: 'power2.inOut',
                onComplete: () => {
                    document.getElementById('preloader').style.display = 'none';
                }
            })
            // Typewriter no hero section
            .to("#typewriter-text", {
                text: "IA vinda do coração do <span class='text-[#E07B1C] font-normal'>sertão</span>.",
                duration: 2.5,
                ease: "none",
            }, "-=0.2"); // Começa um pouco antes de terminar o fadeout
        });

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
                        toggleActions: "play none none none" // Anima apenas uma vez e se mantém fixo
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
                    navInner.classList.add('bg-white/10', 'backdrop-blur-xl', 'border', 'border-white/10', 'rounded-full', 'py-3', 'shadow-lg', 'shadow-black/30', 'px-10', 'md:px-16');
                    navInner.classList.remove('px-6', 'md:px-12');
                    navInner.style.maxWidth = '1150px';
                } else if (window.scrollY <= 50) {
                    nav.classList.remove('py-3');
                    nav.classList.add('py-8');
                    navInner.classList.remove('bg-white/10', 'backdrop-blur-xl', 'border', 'border-white/10', 'rounded-full', 'py-3', 'shadow-lg', 'shadow-black/30', 'px-10', 'md:px-16');
                    navInner.classList.add('px-6', 'md:px-12');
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
                y: 100, // Move levemente para manter um parallax sutil, apenas visualmente agradável
                // opacity: 0 removido para garantir que não desapareçam conforme o usuário dá scroll
                ease: "none",
                scrollTrigger: {
                    trigger: "section", // primeira seção
                    start: "top top",
                    end: "bottom top",
                    scrub: true
                }
            });
        }

        // 4. Efeito 3D Tilt Hover nos Cartões
        document.querySelectorAll('.tilt-card').forEach(card => {
            card.addEventListener('mousemove', (e) => {
                const rect = card.getBoundingClientRect();
                const x = e.clientX - rect.left;
                const y = e.clientY - rect.top;
                const centerX = rect.width / 2;
                const centerY = rect.height / 2;
                
                // Cálculo da rotação (multiplicador regula a inclinação máxima)
                const rotateX = ((y - centerY) / centerY) * -12; 
                const rotateY = ((x - centerX) / centerX) * 12;
                
                gsap.to(card, {
                    rotateX: rotateX,
                    rotateY: rotateY,
                    transformPerspective: 1000,
                    ease: "power1.out",
                    duration: 0.3
                });
            });
            
            card.addEventListener('mouseleave', () => {
                gsap.to(card, {
                    rotateX: 0,
                    rotateY: 0,
                    ease: "power3.out",
                    duration: 0.8
                });
            });
        });

        // 5. Update Time Clock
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