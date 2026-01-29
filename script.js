// Initialize GSAP
gsap.registerPlugin(ScrollTrigger);

// Navbar Scroll Effect
const navbar = document.querySelector('.navbar');
window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
});

// Custom Cursor
const cursor = document.querySelector('.cursor-follower');
if (cursor) {
    document.addEventListener('mousemove', (e) => {
        gsap.to(cursor, {
            x: e.clientX,
            y: e.clientY,
            duration: 0.1,
            ease: 'power2.out'
        });
    });

    // Hover effect for links
    const links = document.querySelectorAll('a, button');
    links.forEach(link => {
        link.addEventListener('mouseenter', () => {
            gsap.to(cursor, {
                scale: 2.5,
                duration: 0.3
            });
        });
        link.addEventListener('mouseleave', () => {
            gsap.to(cursor, {
                scale: 1,
                duration: 0.3
            });
        });
    });
}

// Animations
// Hero Text Reveal
gsap.from('.reveal-text', {
    y: 100,
    opacity: 0,
    duration: 1.2,
    stagger: 0.2,
    ease: 'power4.out',
    delay: 0.5
});

// Generic Scroll Reveal (Bottom Up)
gsap.utils.toArray('.reveal-scroll').forEach(element => {
    gsap.from(element, {
        scrollTrigger: {
            trigger: element,
            start: 'top 85%',
        },
        y: 50,
        opacity: 0,
        duration: 1,
        ease: 'power3.out'
    });
});

// Service Cards Stagger
gsap.from('.reveal-card', {
    scrollTrigger: {
        trigger: '.services-grid',
        start: 'top 80%',
    },
    y: 50,
    opacity: 0,
    duration: 0.8,
    stagger: 0.2,
    ease: 'power3.out'
});

// Process Steps Stagger
gsap.from('.reveal-step', {
    scrollTrigger: {
        trigger: '.process-steps',
        start: 'top 80%',
    },
    y: 30,
    opacity: 0,
    duration: 0.8,
    stagger: 0.3,
    ease: 'power3.out'
});

// Work Images Scale Reveal
gsap.utils.toArray('.reveal-img').forEach(element => {
    gsap.from(element, {
        scrollTrigger: {
            trigger: element,
            start: 'top 85%',
        },
        y: 50,
        opacity: 0,
        duration: 1,
        ease: 'power3.out'
    });
});

// Floating elements (Stat cards)
gsap.to('.floating', {
    y: -20,
    duration: 2,
    repeat: -1,
    yoyo: true,
    ease: 'sine.inOut',
    stagger: 0.5
});

// CTA Scale Up
gsap.from('.reveal-scale', {
    scrollTrigger: {
        trigger: '.cta-box',
        start: 'top 85%',
    },
    scale: 0.9,
    opacity: 0,
    duration: 1,
    ease: 'power3.out'
});

// Mobile Menu Toggle (Basic)
const mobileBtn = document.querySelector('.mobile-menu-btn');
const navLinks = document.querySelector('.nav-links');

if (mobileBtn) {
    mobileBtn.addEventListener('click', () => {
        const isHidden = navLinks.style.display === 'none' || !navLinks.style.display;
        if (isHidden) {
            navLinks.style.display = 'flex';
            navLinks.style.flexDirection = 'column';
            navLinks.style.position = 'absolute';
            navLinks.style.top = '100%';
            navLinks.style.left = '0';
            navLinks.style.width = '100%';
            navLinks.style.background = '#050505';
            navLinks.style.padding = '24px';
            navLinks.style.borderBottom = '1px solid #333';
        } else {
            navLinks.style.display = 'none';
        }
    });
}
