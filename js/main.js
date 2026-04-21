        document.addEventListener('DOMContentLoaded', () => {
            
            // 1. Navbar Scroll Blur Effect & Active Links
            const navbar = document.getElementById('navbar');
            const sections = document.querySelectorAll('section');
            const navLinks = document.querySelectorAll('.nav-links a');

            window.addEventListener('scroll', () => {
                // Blur effect
                if (window.scrollY > 60) {
                    navbar.classList.add('scrolled');
                } else {
                    navbar.classList.remove('scrolled');
                }

                // Active links
                let current = '';
                sections.forEach(section => {
                    const sectionTop = section.offsetTop;
                    const sectionHeight = section.clientHeight;
                    if (scrollY >= (sectionTop - 150)) {
                        current = section.getAttribute('id');
                    }
                });

                navLinks.forEach(link => {
                    link.classList.remove('active');
                    if (link.getAttribute('href').includes(current)) {
                        link.classList.add('active');
                    }
                });
            });

            // 2. GSAP ScrollTrigger for Fade-Up Animations & Progress Bar
            gsap.registerPlugin(ScrollTrigger);

            gsap.utils.toArray('.fade-up').forEach(el => {
                gsap.fromTo(el, 
                    { opacity: 0, y: 30 },
                    {
                        opacity: 1, 
                        y: 0,
                        duration: 0.8,
                        ease: "power2.out",
                        scrollTrigger: {
                            trigger: el,
                            start: "top 85%",
                            toggleActions: "play none none none"
                        }
                    }
                );
            });

            ScrollTrigger.create({
                trigger: ".progress-container",
                start: "top 85%",
                once: true,
                onEnter: () => {
                    gsap.to("#progress-bar", {
                        width: "20%",
                        duration: 1.5,
                        ease: "power2.inOut",
                        delay: 0.3
                    });
                    
                    let countObj = { val: 0 };
                    gsap.to(countObj, {
                        val: 20,
                        duration: 1.5,
                        ease: "power2.inOut",
                        delay: 0.3,
                        onUpdate: function() {
                            document.getElementById('progress-text').textContent = Math.round(countObj.val) + '%';
                        }
                    });
                }
            });

            // 3. Hero Stars Twinkle Generator
            const starsContainer = document.getElementById('stars-container');
            const numStars = 30;

            for (let i = 0; i < numStars; i++) {
                const star = document.createElement('div');
                star.classList.add('star');
                
                // Random position
                const x = Math.random() * 100;
                const y = Math.random() * 60; // Keep stars in top 60% of hero
                
                // Random animation delay
                const delay = Math.random() * 3;
                
                star.style.left = `${x}%`;
                star.style.top = `${y}%`;
                star.style.animationDelay = `${delay}s`;
                
                starsContainer.appendChild(star);
            }
        });
