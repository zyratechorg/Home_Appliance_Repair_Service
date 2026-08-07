/* ==========================================================================
   FIXMASTER HOME APPLIANCE REPAIR - GSAP & SCROLLTRIGGER ANIMATIONS
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
  // Register ScrollTrigger plugin if GSAP is available
  if (typeof gsap !== 'undefined') {
    if (typeof ScrollTrigger !== 'undefined') {
      gsap.registerPlugin(ScrollTrigger);
    }

    // 1. Hero Text Split & Reveal
    const heroTitle = document.querySelector('.gsap-hero-title');
    if (heroTitle) {
      gsap.from(heroTitle, {
        duration: 1.2,
        y: 40,
        opacity: 0,
        ease: 'power3.out',
        delay: 0.2
      });
    }

    const heroSubtitle = document.querySelector('.gsap-hero-sub');
    if (heroSubtitle) {
      gsap.from(heroSubtitle, {
        duration: 1,
        y: 30,
        opacity: 0,
        ease: 'power3.out',
        delay: 0.4
      });
    }

    const heroCTA = document.querySelector('.gsap-hero-cta');
    if (heroCTA) {
      gsap.from(heroCTA, {
        duration: 1,
        y: 20,
        opacity: 0,
        ease: 'power3.out',
        delay: 0.6
      });
    }

    // 2. Hero 3D Floating Layer Parallax (Mouse movement)
    const heroContainer = document.querySelector('.hero-3d-scene');
    const floatItems = document.querySelectorAll('.gsap-float-item');

    if (heroContainer && floatItems.length > 0) {
      heroContainer.addEventListener('mousemove', (e) => {
        const { clientX, clientY } = e;
        const xPos = (clientX / window.innerWidth - 0.5) * 30;
        const yPos = (clientY / window.innerHeight - 0.5) * 30;

        floatItems.forEach((item, index) => {
          const depth = (index + 1) * 0.4;
          gsap.to(item, {
            x: xPos * depth,
            y: yPos * depth,
            duration: 0.8,
            ease: 'power1.out'
          });
        });
      });
    }

    // 3. ScrollTrigger for Step Timeline Cards
    const timelineCards = document.querySelectorAll('.timeline-step-card');
    if (timelineCards.length > 0 && typeof ScrollTrigger !== 'undefined') {
      gsap.from(timelineCards, {
        scrollTrigger: {
          trigger: '.timeline-curved-wrapper',
          start: 'top 80%',
        },
        duration: 0.8,
        y: 50,
        opacity: 0,
        stagger: 0.15,
        ease: 'back.out(1.4)'
      });
    }

    // 4. Parallax Section Images
    const parallaxImgs = document.querySelectorAll('.gsap-parallax-img');
    if (parallaxImgs.length > 0 && typeof ScrollTrigger !== 'undefined') {
      parallaxImgs.forEach(img => {
        gsap.to(img, {
          scrollTrigger: {
            trigger: img,
            start: 'top bottom',
            end: 'bottom top',
            scrub: 1
          },
          y: -50,
          ease: 'none'
        });
      });
    }
  }
});
