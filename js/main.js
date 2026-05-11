document.addEventListener('DOMContentLoaded', () => {
    // Initialize Lucide Icons
    lucide.createIcons();

    // Loader logic
    const loader = document.getElementById('loader');
    window.addEventListener('load', () => {
        gsap.to(loader, {
            opacity: 0,
            duration: 0.8,
            ease: "power2.inOut",
            onComplete: () => {
                loader.style.display = 'none';
                startHeroAnimations();
            }
        });
    });

    // Navbar Scroll logic
    const navbar = document.getElementById('navbar');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('glass', 'py-4', 'shadow-sm');
            navbar.classList.remove('py-6');
        } else {
            navbar.classList.remove('glass', 'py-4', 'shadow-sm');
            navbar.classList.add('py-6');
        }
    });

    // Hero Animations
    function startHeroAnimations() {
        const tl = gsap.timeline();

        tl.to('#hero-tag', { opacity: 1, y: 0, duration: 0.8, ease: "power3.out" })
          .to('#hero-title', { opacity: 1, y: 0, duration: 1, ease: "power4.out" }, "-=0.4")
          .to('#hero-desc', { opacity: 1, y: 0, duration: 0.8, ease: "power3.out" }, "-=0.6")
          .to('#hero-cta', { opacity: 1, y: 0, duration: 0.8, ease: "power3.out" }, "-=0.6");

        // Subtle Parallax on Hero Image
        window.addEventListener('mousemove', (e) => {
            const { clientX, clientY } = e;
            const xPos = (clientX / window.innerWidth - 0.5) * 20;
            const yPos = (clientY / window.innerHeight - 0.5) * 20;
            
            gsap.to('#hero-img', {
                x: xPos,
                y: yPos,
                duration: 1,
                ease: "power2.out"
            });
        });
    }

    // GSAP ScrollTrigger for sections
    gsap.registerPlugin(ScrollTrigger);

    // Initial animations for cards
    gsap.utils.toArray('.card-animate').forEach(card => {
        gsap.from(card, {
            scrollTrigger: {
                trigger: card,
                start: "top 85%",
            },
            y: 50,
            opacity: 0,
            duration: 0.8,
            ease: "power3.out"
        });
    });

    // Mobile Menu Toggle
    const menuBtn = document.querySelector('button[aria-label="Menu"]');
    const mobileMenu = document.getElementById('mobile-menu');
    const menuIcon = menuBtn ? menuBtn.querySelector('i') : null;
    
    if (menuBtn && mobileMenu && menuIcon) {
        menuBtn.addEventListener('click', () => {
            const isOpen = mobileMenu.classList.contains('opacity-100');
            
            if (isOpen) {
                // Close menu
                mobileMenu.classList.remove('opacity-100', 'pointer-events-auto');
                mobileMenu.classList.add('opacity-0', 'pointer-events-none');
                document.body.style.overflow = '';
                menuIcon.setAttribute('data-lucide', 'menu');
            } else {
                // Open menu
                mobileMenu.classList.remove('opacity-0', 'pointer-events-none');
                mobileMenu.classList.add('opacity-100', 'pointer-events-auto');
                document.body.style.overflow = 'hidden';
                menuIcon.setAttribute('data-lucide', 'x');
            }
            lucide.createIcons();
        });

        // Close menu when a link is clicked
        const mobileLinks = mobileMenu.querySelectorAll('.mobile-link');
        mobileLinks.forEach(link => {
            link.addEventListener('click', () => {
                mobileMenu.classList.remove('opacity-100', 'pointer-events-auto');
                mobileMenu.classList.add('opacity-0', 'pointer-events-none');
                document.body.style.overflow = '';
                menuIcon.setAttribute('data-lucide', 'menu');
                lucide.createIcons();
            });
        });
    }

    // News Carousel Logic
    const carousel = document.getElementById('news-carousel');
    const btnLeft = document.getElementById('carousel-left');
    const btnRight = document.getElementById('carousel-right');

    if (carousel && btnLeft && btnRight) {
        btnLeft.addEventListener('click', () => {
            carousel.scrollBy({ left: -350, behavior: 'smooth' });
        });

        btnRight.addEventListener('click', () => {
            carousel.scrollBy({ left: 350, behavior: 'smooth' });
        });
    }

    // Dark Mode Toggle Logic
    const toggleDarkModeBtn = document.querySelector('button[aria-label="Toggle Dark Mode"]');
    
    // Check for saved theme on load
    if (localStorage.getItem('theme') === 'dark') {
        document.documentElement.classList.add('dark');
    }

    if (toggleDarkModeBtn) {
        toggleDarkModeBtn.addEventListener('click', () => {
            document.documentElement.classList.toggle('dark');
            const isDark = document.documentElement.classList.contains('dark');
            localStorage.setItem('theme', isDark ? 'dark' : 'light');
        });
    }
});
