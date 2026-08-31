/* ==========================================================================
   FIXMASTER HOME APPLIANCE REPAIR - MAIN JAVASCRIPT
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
  // 1. Navbar Glass & Scroll Handler
  const navbar = document.querySelector('.navbar-fixmaster');
  
  const handleScroll = () => {
    if (window.scrollY > 40) {
      navbar?.classList.add('scrolled');
    } else {
      navbar?.classList.remove('scrolled');
    }
  };
  
  window.addEventListener('scroll', handleScroll);
  handleScroll();

  // 2. Mobile Drawer Navigation Toggle
  const hamburgerBtn = document.getElementById('hamburgerToggle');
  const drawerOverlay = document.getElementById('mobileDrawerOverlay');
  const drawerCloseBtn = document.getElementById('drawerCloseBtn');
  const drawerLinks = document.querySelectorAll('.mobile-drawer-link');

  const openDrawer = () => {
    drawerOverlay?.classList.add('active');
    document.body.style.overflow = 'hidden';
  };

  const closeDrawer = () => {
    drawerOverlay?.classList.remove('active');
    document.body.style.overflow = '';
  };

  hamburgerBtn?.addEventListener('click', openDrawer);
  drawerCloseBtn?.addEventListener('click', closeDrawer);

  // Close drawer on clicking outside content
  drawerOverlay?.addEventListener('click', (e) => {
    if (e.target === drawerOverlay) {
      closeDrawer();
    }
  });

  drawerLinks.forEach(link => {
    link.addEventListener('click', closeDrawer);
  });

  // 3. Initialize Swiper Sliders
  if (typeof Swiper !== 'undefined') {
    // Services Carousel
    new Swiper('.services-swiper', {
      slidesPerView: 1,
      spaceBetween: 24,
      loop: true,
      autoplay: {
        delay: 3500,
        disableOnInteraction: false,
      },
      pagination: {
        el: '.swiper-pagination-services',
        clickable: true,
      },
      breakpoints: {
        640: { slidesPerView: 2 },
        1024: { slidesPerView: 3 },
        1280: { slidesPerView: 4 }
      }
    });

    // Testimonials Carousel
    new Swiper('.testimonial-swiper', {
      slidesPerView: 1,
      spaceBetween: 24,
      loop: true,
      centeredSlides: false,
      centerInsufficientSlides: true,
      autoplay: {
        delay: 4500,
        disableOnInteraction: false,
      },
      pagination: {
        el: '.swiper-pagination-testimonials',
        clickable: true,
      },
      breakpoints: {
        576: { slidesPerView: 1, centeredSlides: false },
        768: { slidesPerView: 1, centeredSlides: false },
        992: { slidesPerView: 2, centeredSlides: false },
        1200: { slidesPerView: 3, centeredSlides: false }
      }
    });
  }

  // 4. Initialize AOS (Animate On Scroll)
  if (typeof AOS !== 'undefined') {
    AOS.init({
      duration: 800,
      easing: 'ease-out-cubic',
      once: true,
      offset: 50
    });
  }

  // 5. Initialize Vanilla Tilt on `.tilt-card`
  if (typeof VanillaTilt !== 'undefined') {
    VanillaTilt.init(document.querySelectorAll('.tilt-card'), {
      max: 12,
      speed: 400,
      glare: true,
      'max-glare': 0.25,
      scale: 1.02
    });
  }

  // 6. Number Counter Animations
  const counters = document.querySelectorAll('.counter-value');
  if (counters.length > 0) {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const target = +entry.target.getAttribute('data-target');
          let count = 0;
          const speed = target / 50;
          const updateCount = () => {
            count += speed;
            if (count < target) {
              entry.target.innerText = Math.ceil(count).toLocaleString();
              setTimeout(updateCount, 25);
            } else {
              entry.target.innerText = target.toLocaleString();
            }
          };
          updateCount();
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.5 });

    counters.forEach(counter => observer.observe(counter));
  }

  // 7. Interactive Price Calculator / Form Handling Demos
  const calcForm = document.getElementById('instantCalcForm');
  if (calcForm) {
    calcForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const applianceSelect = document.getElementById('calcAppliance')?.value;
      const issueSelect = document.getElementById('calcIssue')?.value;
      const resultBox = document.getElementById('calcResult');
      
      let baseEstimate = 49;
      if (applianceSelect === 'ac') baseEstimate = 79;
      if (applianceSelect === 'fridge') baseEstimate = 89;
      if (applianceSelect === 'washing') baseEstimate = 69;

      if (resultBox) {
        resultBox.style.display = 'block';
        resultBox.innerHTML = `
          <div class="p-3 bg-light rounded-3 text-center border border-success">
            <h6 class="text-success fw-bold mb-1 font-heading"><i class="fas fa-check-circle me-1"></i> Estimated Repair Range</h6>
            <div class="display-6 fw-bold text-dark font-heading">$${baseEstimate} - $${baseEstimate + 40}</div>
            <p class="small text-muted mb-0 font-body">Includes free multi-point diagnostic & 90-day parts warranty.</p>
          </div>
        `;
      }
    });
  }

  // 8. RTL & Dark/Light Theme Toggle Handlers
  const rtlBtns = document.querySelectorAll('#rtlToggleBtn, #rtlToggleBtnMobile, [id^="rtlToggleBtn"]');
  const getThemeBtns = () => document.querySelectorAll('#themeToggleBtn, #themeToggleBtnMobile, #themeToggleBtnSidebar, #themeToggleBtnDesktop, [id*="themeToggle"], .theme-toggle-btn');

  const applyRTL = (isRTL) => {
    if (isRTL) {
      document.documentElement.setAttribute('dir', 'rtl');
      localStorage.setItem('fixmaster_rtl', 'true');
      rtlBtns.forEach(btn => btn.classList.add('active'));
    } else {
      document.documentElement.removeAttribute('dir');
      localStorage.setItem('fixmaster_rtl', 'false');
      rtlBtns.forEach(btn => btn.classList.remove('active'));
    }
  };

  const applyTheme = (isDark) => {
    if (isDark) {
      document.documentElement.classList.add('dark-theme');
      document.body.classList.add('dark-theme');
      localStorage.setItem('fixmaster_theme', 'dark');
      getThemeBtns().forEach(btn => {
        btn.innerHTML = '<i class="fas fa-sun"></i>';
        btn.title = 'Switch to Light Mode';
        btn.setAttribute('aria-label', 'Switch to Light Mode');
        btn.classList.add('active');
      });
    } else {
      document.documentElement.classList.remove('dark-theme');
      document.body.classList.remove('dark-theme');
      localStorage.setItem('fixmaster_theme', 'light');
      getThemeBtns().forEach(btn => {
        btn.innerHTML = '<i class="fas fa-moon"></i>';
        btn.title = 'Switch to Dark Mode';
        btn.setAttribute('aria-label', 'Switch to Dark Mode');
        btn.classList.remove('active');
      });
    }
  };

  // Restore saved states on page load
  if (localStorage.getItem('fixmaster_rtl') === 'true') {
    applyRTL(true);
  }

  const savedTheme = localStorage.getItem('fixmaster_theme');
  if (savedTheme === 'dark' || document.documentElement.classList.contains('dark-theme')) {
    applyTheme(true);
  } else {
    applyTheme(false);
  }

  // RTL Toggle Event Listeners
  rtlBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const isRTL = document.documentElement.getAttribute('dir') === 'rtl';
      applyRTL(!isRTL);
    });
  });

  // Theme Toggle Event Listeners
  document.addEventListener('click', (e) => {
    const btn = e.target.closest('#themeToggleBtn, #themeToggleBtnMobile, #themeToggleBtnSidebar, #themeToggleBtnDesktop, [id*="themeToggle"], .theme-toggle-btn');
    if (btn) {
      e.preventDefault();
      const isDark = document.body.classList.contains('dark-theme') || document.documentElement.classList.contains('dark-theme');
      applyTheme(!isDark);
    }
  });

  // 9. Back to Top Floating Button Initialization & Scroll Handler
  let backToTopBtn = document.getElementById('backToTopBtn');
  if (!backToTopBtn) {
    backToTopBtn = document.createElement('button');
    backToTopBtn.id = 'backToTopBtn';
    backToTopBtn.className = 'back-to-top-btn';
    backToTopBtn.setAttribute('aria-label', 'Scroll Back to Top');
    backToTopBtn.innerHTML = '<i class="fas fa-arrow-up"></i>';
    document.body.appendChild(backToTopBtn);
  }

  window.addEventListener('scroll', () => {
    if (window.scrollY > 300) {
      backToTopBtn.classList.add('visible');
    } else {
      backToTopBtn.classList.remove('visible');
    }
  });

  backToTopBtn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });

  // 10. Map Layer Toggle Handlers
  const mapLayerBtns = document.querySelectorAll('.map-layer-btn-group .btn');
  mapLayerBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      mapLayerBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
    });
  });
});


