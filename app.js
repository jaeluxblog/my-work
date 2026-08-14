document.addEventListener('DOMContentLoaded', () => {
    
    // 1. Hero Name Animation
    gsap.fromTo("#hero-name", 
        { opacity: 0, y: 50 }, 
        { opacity: 1, y: 0, duration: 1.2, ease: "power4.out", delay: 0.5 }
    );

    // 2. Tagline Fade In
    gsap.from(".tagline", {
        opacity: 0,
        duration: 1,
        delay: 1.2
    });

    // 3. Scroll Reveal Logic
    const revealOnScroll = () => {
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('active');
                    // Small GSAP pop for the element
                    gsap.to(entry.target, { 
                        opacity: 1, 
                        y: 0, 
                        duration: 0.8, 
                        ease: "power2.out" 
                    });
                }
            });
        }, { threshold: 0.15 });

        document.querySelectorAll('.service-box, .project-card, .card').forEach(el => {
            el.style.opacity = "0";
            el.style.transform = "translateY(40px)";
            observer.observe(el);
        });
    };

    revealOnScroll();

    // 4. Navbar Background Change on Scroll
    window.addEventListener('scroll', () => {
        const nav = document.querySelector('nav');
        if (window.scrollY > 50) {
            nav.style.padding = "15px 8%";
            nav.style.background = "rgba(5, 5, 5, 0.95)";
        } else {
            nav.style.padding = "20px 8%";
            nav.style.background = "rgba(5, 5, 5, 0.8)";
        }
    });
});