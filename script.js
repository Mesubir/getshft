// Register GSAP Plugins
gsap.registerPlugin(ScrollTrigger);

// Custom Cursor
const cursorDot = document.querySelector('.cursor-dot');
const cursorOutline = document.querySelector('.cursor-outline');

window.addEventListener('mousemove', (e) => {
    const posX = e.clientX;
    const posY = e.clientY;

    // Dot follows immediately
    cursorDot.style.left = `${posX}px`;
    cursorDot.style.top = `${posY}px`;

    // Outline follows with delay (handled by GSAP for smoothness)
    gsap.to(cursorOutline, {
        x: posX,
        y: posY,
        duration: 0.15,
        ease: "power2.out"
    });
});

// Cursor Hover Effects
const hoverElements = document.querySelectorAll('a, button, .service-card, .stat-card');
hoverElements.forEach(el => {
    el.addEventListener('mouseenter', () => {
        gsap.to(cursorOutline, { scale: 1.5, borderColor: "rgba(255, 255, 255, 0.5)", duration: 0.2 });
        gsap.to(cursorDot, { scale: 0.5, backgroundColor: "#fff", duration: 0.2 });
    });
    el.addEventListener('mouseleave', () => {
        gsap.to(cursorOutline, { scale: 1, borderColor: "var(--accent-color)", duration: 0.2 });
        gsap.to(cursorDot, { scale: 1, backgroundColor: "var(--accent-color)", duration: 0.2 });
    });
});


// Mobile Menu Toggle
const hamburger = document.querySelector('.hamburger');
const mobileMenu = document.querySelector('.mobile-menu');
const mobileLinks = document.querySelectorAll('.mobile-menu a');

hamburger.addEventListener('click', () => {
    mobileMenu.classList.toggle('active');
    hamburger.classList.toggle('active');
});

// Close menu when link is clicked
mobileLinks.forEach(link => {
    link.addEventListener('click', () => {
        mobileMenu.classList.remove('active');
        hamburger.classList.remove('active');
    });
});

// Navigation Bar Scroll Effect
const navbar = document.querySelector('.navbar');
window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
        navbar.style.background = 'rgba(5, 5, 5, 0.95)';
        navbar.style.boxShadow = '0 10px 30px -10px rgba(0,0,0,0.5)';
    } else {
        navbar.style.background = 'rgba(5, 5, 5, 0.8)';
        navbar.style.boxShadow = 'none';
    }
});


// ============================================
// GSAP ANIMATIONS
// ============================================

// Hero Animations
if (document.querySelector('.hero-title')) {
    const heroTl = gsap.timeline();
    heroTl.from('.navbar', {
        y: -100,
        opacity: 0,
        duration: 1,
        ease: "power3.out"
    })
        .from('.hero-title', {
            y: 50,
            opacity: 0,
            duration: 1,
            ease: "power3.out"
        }, "-=0.5")
        .from('.hero-subtitle', {
            y: 30,
            opacity: 0,
            duration: 1,
            ease: "power3.out"
        }, "-=0.7");

    if (document.querySelector('.hero-btns a')) {
        heroTl.from('.hero-btns a', {
            y: 20,
            opacity: 0,
            stagger: 0.1,
            duration: 0.8,
            ease: "power3.out",
            clearProps: "all"
        }, "-=0.5");
    }
}

// Section Headers Animation (Fade Up)
gsap.utils.toArray('.section-header').forEach(header => {
    gsap.from(header, {
        scrollTrigger: {
            trigger: header,
            start: "top 85%",
            toggleActions: "play none none none"
        },
        y: 50,
        opacity: 0,
        duration: 1,
        ease: "power3.out",
        clearProps: "all"
    });
});


// Stats Counter Animation
const stats = document.querySelectorAll('.stat-number');
if (stats.length > 0) {
    stats.forEach(stat => {
        const target = +stat.getAttribute('data-target');

        ScrollTrigger.create({
            trigger: stat,
            start: "top 85%",
            once: true,
            onEnter: () => {
                gsap.to(stat, {
                    innerHTML: target,
                    duration: 2,
                    snap: { innerHTML: 5 }, // Snap to integer values
                    ease: "power1.out"
                });
            }
        });
    });
}


// Service Cards Stagger Animation
if (document.querySelector('.services-grid')) {
    gsap.utils.toArray('.services-grid').forEach(grid => {
        gsap.from(grid.children, {
            scrollTrigger: {
                trigger: grid,
                start: "top 85%",
                toggleActions: "play none none none"
            },
            y: 50,
            opacity: 0,
            stagger: 0.1, // Stagger effect for cards
            duration: 0.8,
            ease: "power3.out",
            clearProps: "all"
        });
    });
}


// Process Steps Stagger Animation
if (document.querySelector('.process-steps')) {
    gsap.from('.step', {
        scrollTrigger: {
            trigger: '.process-steps',
            start: "top 85%",
            toggleActions: "play none none none"
        },
        x: -50,
        opacity: 0,
        stagger: 0.2, // Sequential reveal
        duration: 0.8,
        ease: "power3.out",
        clearProps: "all"
    });
}

// Portfolio Grid Animation
if (document.querySelector('.portfolio-grid')) {
    gsap.utils.toArray('.portfolio-grid').forEach(grid => {
        gsap.from(grid.children, {
            scrollTrigger: {
                trigger: grid,
                start: "top 85%",
                toggleActions: "play none none none"
            },
            y: 50,
            opacity: 0,
            stagger: 0.1,
            duration: 0.8,
            ease: "power3.out",
            clearProps: "all"
        });
    });
}

// Why Us Features Animation
if (document.querySelector('.features-grid')) {
    gsap.from('.feature-item', {
        scrollTrigger: {
            trigger: '.features-grid',
            start: "top 85%",
            toggleActions: "play none none none"
        },
        y: 30,
        opacity: 0,
        stagger: 0.1,
        duration: 0.8,
        ease: "power3.out",
        clearProps: "all"
    });
}

// Testimonials Animation
if (document.querySelector('.testimonials-slider')) {
    gsap.from('.testimonial-card', {
        scrollTrigger: {
            trigger: '.testimonials-slider',
            start: "top 85%",
            toggleActions: "play none none none"
        },
        scale: 0.9,
        opacity: 0,
        stagger: 0.2,
        duration: 0.8,
        ease: "back.out(1.7)",
        clearProps: "all"
    });
}

// Contact Form Animation
if (document.querySelector('.contact-wrapper')) {
    gsap.from('.contact-wrapper', {
        scrollTrigger: {
            trigger: '.contact',
            start: "top 75%",
            toggleActions: "play none none none"
        },
        y: 50,
        opacity: 0,
        duration: 1,
        ease: "power3.out",
        clearProps: "all"
    });
}


