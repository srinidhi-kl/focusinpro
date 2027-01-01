/**
 * FOCUSIN PRODUCTION (FOCUSINPRO) — MASTER GSAP ANIMATION ENGINE
 * High-performance, 60fps cinematic animations across the entire website.
 * Features:
 *  - Laser scroll progress indicator
 *  - Smooth ambient cursor glow spotlight
 *  - 3D word-mask split text cinema hero headline reveal
 *  - Interactive magnetic pull on buttons
 *  - 3D perspective tilt & image zoom on cards
 *  - Live broadcast switcher cut flash & tally pulse
 *  - ScrollTrigger staggered section entrances
 *  - Dynamic metric counters
 *  - Smooth portfolio filter transitions
 */

document.addEventListener('DOMContentLoaded', () => {
  'use strict';

  // Verify GSAP & ScrollTrigger availability (never trap user behind preloader if missing)
  if (typeof gsap === 'undefined' || typeof ScrollTrigger === 'undefined') {
    console.warn('[Focusin GSAP] Libraries not detected.');
    const stuckLoader = document.querySelector('#siteEntryLoader');
    if (stuckLoader && stuckLoader.parentNode) stuckLoader.parentNode.removeChild(stuckLoader);
    document.body.style.overflow = '';
    return;
  }

  gsap.registerPlugin(ScrollTrigger);

  // Refresh ScrollTrigger once fonts and images load
  window.addEventListener('load', () => {
    ScrollTrigger.refresh();
  });
  setTimeout(() => {
    ScrollTrigger.refresh();
  }, 400);

  // =========================================================================
  // 1. TOP BROADCAST LASER SCROLL PROGRESS BAR
  // =========================================================================
  let scrollProgress = document.querySelector('.gsap-scroll-progress');
  if (!scrollProgress) {
    scrollProgress = document.createElement('div');
    scrollProgress.className = 'gsap-scroll-progress';
    document.body.appendChild(scrollProgress);
  }

  gsap.to(scrollProgress, {
    scaleX: 1,
    ease: 'none',
    scrollTrigger: {
      trigger: document.documentElement,
      start: 'top top',
      end: 'bottom bottom',
      scrub: 0.15
    }
  });

  // =========================================================================
  // 2. ANIMATED SIDE SCROLLBAR ELEVATOR RAIL (RIGHT EDGE)
  // =========================================================================
  const sideScrollRail = document.querySelector('#sideScrollRail');
  const sideScrollProgress = document.querySelector('#sideScrollProgress');
  const sideScrollPercent = document.querySelector('#sideScrollPercent');

  if (sideScrollRail && sideScrollProgress) {
    let scrollTimeout;
    window.addEventListener('scroll', () => {
      sideScrollRail.classList.add('scrolling');
      clearTimeout(scrollTimeout);
      scrollTimeout = setTimeout(() => {
        sideScrollRail.classList.remove('scrolling');
      }, 1000);
    }, { passive: true });

    ScrollTrigger.create({
      trigger: document.documentElement,
      start: 'top top',
      end: 'bottom bottom',
      onUpdate: (self) => {
        const pct = Math.round(self.progress * 100);
        sideScrollProgress.style.height = `${self.progress * 100}%`;
        if (sideScrollPercent) {
          sideScrollPercent.textContent = `${pct < 10 ? '0' + pct : pct}%`;
        }
      }
    });
  }

  // =========================================================================
  // 3. AMBIENT CURSOR GLOW SPOTLIGHT
  // =========================================================================
  if (window.matchMedia('(hover: hover) and (min-width: 769px)').matches) {
    let spotlight = document.querySelector('.ambient-glow-follower');
    if (!spotlight) {
      spotlight = document.createElement('div');
      spotlight.className = 'ambient-glow-follower';
      document.body.appendChild(spotlight);
    }

    let mouseX = window.innerWidth / 2;
    let mouseY = window.innerHeight / 2;
    let isVisible = false;

    window.addEventListener('mousemove', (e) => {
      mouseX = e.clientX;
      mouseY = e.clientY;

      if (!isVisible) {
        isVisible = true;
        spotlight.style.opacity = '1';
      }

      gsap.to(spotlight, {
        x: mouseX,
        y: mouseY,
        duration: 0.5,
        ease: 'power2.out',
        overwrite: 'auto'
      });
    }, { passive: true });

    document.addEventListener('mouseleave', () => {
      spotlight.style.opacity = '0';
      isVisible = false;
    });
  }

  // =========================================================================
  // 4. HERO & HEADER REVEAL ENGINE
  // =========================================================================
  function initHeroEntrance() {
    const siteHeader = document.querySelector('.site-header');
    if (siteHeader) {
      gsap.fromTo(siteHeader,
        { y: -30, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.85, ease: 'power3.out' }
      );
    }

    // Hero Video slow cinematic scale
    const heroVideoBg = document.querySelector('.hero-video-bg');
    if (heroVideoBg) {
      gsap.fromTo(heroVideoBg,
        { scale: 1.12 },
        { scale: 1.0, duration: 2.2, ease: 'power2.out' }
      );
    }

    // Hero Live Badges
    const heroBadges = document.querySelectorAll('.hero-badge-row .rec-badge');
    if (heroBadges.length > 0) {
      gsap.fromTo(heroBadges,
        { x: -30, opacity: 0 },
        { x: 0, opacity: 1, duration: 0.7, stagger: 0.1, delay: 0.1, ease: 'power3.out' }
      );
    }

    // Cinema Hero Headline: Solid Red & White Staggered Reveal
    const heroHeadline = document.querySelector('.hero-headline-minimal');
    if (heroHeadline) {
      const heroWords = heroHeadline.querySelectorAll('.txt-white, .txt-red, .txt-gradient');
      if (heroWords.length > 0) {
        gsap.fromTo(heroWords,
          { y: 35, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.85, stagger: 0.08, delay: 0.2, ease: 'power3.out' }
        );
      } else {
        gsap.fromTo(heroHeadline,
          { y: 30, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.9, delay: 0.2, ease: 'power3.out' }
        );
      }
    }

    // Hero Subtext
    const heroSubtext = document.querySelector('.hero-subtext-readable');
    if (heroSubtext) {
      gsap.fromTo(heroSubtext,
        { y: 25, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.85, delay: 0.5, ease: 'power3.out' }
      );
    }

    // Hero Action Buttons
    const heroActions = document.querySelectorAll('.hero-actions-row > *');
    if (heroActions.length > 0) {
      gsap.fromTo(heroActions,
        { y: 22, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.8, stagger: 0.1, delay: 0.65, ease: 'back.out(1.5)' }
      );
    }

    // Subpage Hero Header Entrance
    const subpageHeaders = document.querySelectorAll('main > section:first-of-type .section-header-compact, main > section:first-of-type .container');
    if (subpageHeaders.length > 0 && !document.querySelector('.hero-compact')) {
      gsap.fromTo(subpageHeaders,
        { y: 35, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.85, delay: 0.15, ease: 'power3.out' }
      );
    }

    // Ticker / Stats Strip Entrance
    const statsStrip = document.querySelector('.stats-strip');
    if (statsStrip) {
      gsap.fromTo(statsStrip,
        { opacity: 0, y: 15 },
        { opacity: 1, y: 0, duration: 0.8, delay: 0.75, ease: 'power2.out' }
      );
    }
  }

  // =========================================================================
  // 5. BROADCAST ENTRY LOADING ANIMATION
  //    First Home Page Visit: FiP Logo -> Full Intro Video Auto-Play -> Home
  //    Repeat Home Visits & All Subpages: Quick FiP Logo Preloader Only
  // =========================================================================
  const siteEntryLoader = document.querySelector('#siteEntryLoader');
  const loaderFillBar = document.querySelector('#loaderFillBar');
  const loaderReadoutPct = document.querySelector('#loaderReadoutPct');
  const loaderContent = document.querySelector('.loader-content');

  if (siteEntryLoader) {
    document.body.style.overflow = 'hidden';

    const INTRO_STORAGE_KEY = 'fip_intro_played';
    const hasIntroVideo = siteEntryLoader.getAttribute('data-has-intro-video') === 'true';
    const introStage = document.querySelector('#introVideoStage');
    const introVideo = document.querySelector('#introPreloaderVideo');
    const introFrame = document.querySelector('.intro-video-frame');
    const introSkipBtn = document.querySelector('#introSkipBtn');
    const introSoundBtn = document.querySelector('#introSoundBtn');
    const prefersReducedMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let introAlreadyPlayed = false;
    try {
      introAlreadyPlayed = sessionStorage.getItem(INTRO_STORAGE_KEY) === '1';
    } catch (e) {}

    const shouldPlayIntro = hasIntroVideo && !!introStage && !!introVideo && !prefersReducedMotion && !introAlreadyPlayed;

    let loaderFinished = false;
    let videoStageStarted = false;
    let fallbackTimer = null;
    let maxVideoTimer = null;
    let startCheckTimer = null;

    function finishPreloader() {
      if (loaderFinished) return;
      loaderFinished = true;
      if (fallbackTimer) clearTimeout(fallbackTimer);
      if (maxVideoTimer) clearTimeout(maxVideoTimer);
      if (startCheckTimer) clearTimeout(startCheckTimer);
      if (introVideo) {
        try { introVideo.pause(); } catch (e) {}
      }
      if (siteEntryLoader.parentNode) siteEntryLoader.parentNode.removeChild(siteEntryLoader);
      document.body.style.overflow = '';
      initHeroEntrance();
      ScrollTrigger.refresh();
    }

    function exitLoaderCurtain() {
      if (loaderFinished) return;
      if (fallbackTimer) clearTimeout(fallbackTimer);
      if (maxVideoTimer) clearTimeout(maxVideoTimer);
      if (startCheckTimer) clearTimeout(startCheckTimer);
      if (introVideo) {
        try { introVideo.pause(); } catch (e) {}
      }

      const exitTl = gsap.timeline({ onComplete: finishPreloader });
      exitTl.to(siteEntryLoader, {
        yPercent: -100,
        duration: 0.65,
        ease: 'power4.inOut'
      });
    }

    function startVideoStage() {
      if (videoStageStarted || loaderFinished) return;
      videoStageStarted = true;

      // Mark intro played for this browser session so navigating back to Home / subpages never replays it
      try {
        sessionStorage.setItem(INTRO_STORAGE_KEY, '1');
      } catch (e) {}

      if (loaderContent) {
        gsap.to(loaderContent, {
          scale: 0.95,
          opacity: 0,
          y: -12,
          duration: 0.3,
          ease: 'power2.in',
          onComplete: () => {
            loaderContent.classList.add('loader-stage-hidden');
          }
        });
      }

      introStage.classList.remove('is-hidden');

      let fallbackTriggered = false;
      let videoPlaying = false;

      function triggerFallbackReel() {
        if (fallbackTriggered || loaderFinished || videoPlaying) return;
        fallbackTriggered = true;
        if (maxVideoTimer) clearTimeout(maxVideoTimer);
        if (introFrame) introFrame.classList.add('use-fallback');
        fallbackTimer = setTimeout(exitLoaderCurtain, 2600);
      }

      if (introSkipBtn) {
        introSkipBtn.addEventListener('click', exitLoaderCurtain, { once: true });
      }

      if (introSoundBtn) {
        introSoundBtn.addEventListener('click', () => {
          introVideo.muted = !introVideo.muted;
          introSoundBtn.setAttribute('aria-pressed', String(!introVideo.muted));
          introSoundBtn.setAttribute('aria-label', introVideo.muted ? 'Unmute intro video' : 'Mute intro video');
          introSoundBtn.textContent = introVideo.muted ? '🔇 Unmute' : '🔊 Sound On';
        });
      }

      // Open Home Page automatically when the full intro video finishes
      introVideo.addEventListener('ended', exitLoaderCurtain, { once: true });

      // Handle missing/unplayable video gracefully
      introVideo.addEventListener('error', triggerFallbackReel, { once: true });
      introVideo.querySelectorAll('source').forEach((src) => {
        src.addEventListener('error', triggerFallbackReel, { once: true });
      });

      introVideo.addEventListener('playing', () => {
        videoPlaying = true;
        if (startCheckTimer) clearTimeout(startCheckTimer);
        if (fallbackTriggered) {
          if (fallbackTimer) clearTimeout(fallbackTimer);
          if (introFrame) introFrame.classList.remove('use-fallback');
        }
        // Generous safety cap based on real duration (duration + 10s, minimum 65s)
        const durMs = Number.isFinite(introVideo.duration) && introVideo.duration > 0
          ? Math.ceil(introVideo.duration * 1000) + 10000
          : 65000;
        maxVideoTimer = setTimeout(exitLoaderCurtain, durMs);
      }, { once: true });

      if (introVideo.error || introVideo.networkState === 3) {
        triggerFallbackReel();
        return;
      }

      // Allow up to 4s on slower connections for real MP4 buffering before falling back
      startCheckTimer = setTimeout(() => {
        if (!loaderFinished && !videoPlaying && introVideo.readyState < 2) {
          triggerFallbackReel();
        }
      }, 4000);

      // Auto-play muted inline video
      try {
        introVideo.muted = true;
        const playPromise = introVideo.play();
        if (playPromise && typeof playPromise.catch === 'function') {
          playPromise.catch(triggerFallbackReel);
        }
      } catch (e) {
        triggerFallbackReel();
      }
    }

    // Stage 1: Always show FiP Logo Preloader first
    const logoDuration = shouldPlayIntro ? 1.1 : 0.85;
    const loadCounter = { val: 0 };
    gsap.to(loadCounter, {
      val: 100,
      duration: logoDuration,
      ease: 'power2.inOut',
      onUpdate: () => {
        const p = Math.floor(loadCounter.val);
        if (loaderFillBar) loaderFillBar.style.transform = `scaleX(${p / 100})`;
        if (loaderReadoutPct) loaderReadoutPct.textContent = `${p < 10 ? '0' + p : p}%`;
      },
      onComplete: () => {
        if (shouldPlayIntro) {
          startVideoStage();
        } else {
          const exitTl = gsap.timeline({ onComplete: finishPreloader });
          if (loaderContent) {
            exitTl.to(loaderContent, {
              scale: 0.95,
              opacity: 0,
              y: -15,
              duration: 0.3,
              ease: 'power2.in'
            });
          }
          exitTl.to(siteEntryLoader, {
            yPercent: -100,
            duration: 0.65,
            ease: 'power4.inOut'
          }, '-=0.1');
        }
      }
    });

    // Safety fallback timeout (only short when video is skipped)
    setTimeout(finishPreloader, shouldPlayIntro ? 70000 : 1400);
  } else {
    initHeroEntrance();
  }

  // =========================================================================
  // 4. SCROLLTRIGGER STAGGERED SECTION ENTRANCES
  // =========================================================================

  // Section Headers
  const sectionHeaders = document.querySelectorAll('.section-header-compact');
  sectionHeaders.forEach((header) => {
    ScrollTrigger.create({
      trigger: header,
      start: 'top 88%',
      once: true,
      onEnter: () => {
        gsap.fromTo(header,
          { y: 30, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.75, ease: 'power2.out' }
        );
      }
    });
  });

  // 6 Core Disciplines Cards (index.html)
  const serviceCards = document.querySelectorAll('.service-card-pro');
  if (serviceCards.length > 0) {
    ScrollTrigger.create({
      trigger: '.services-grid-large',
      start: 'top 85%',
      once: true,
      onEnter: () => {
        gsap.fromTo(serviceCards,
          { y: 55, opacity: 0, scale: 0.95 },
          { y: 0, opacity: 1, scale: 1, duration: 0.75, stagger: 0.1, ease: 'power3.out' }
        );
      }
    });
  }

  // Selected Works Grid Cards (index.html & work.html)
  const workCards = document.querySelectorAll('.work-item-card');
  if (workCards.length > 0) {
    const workContainer = document.querySelector('.work-grid-compact');
    if (workContainer) {
      ScrollTrigger.create({
        trigger: workContainer,
        start: 'top 88%',
        once: true,
        onEnter: () => {
          gsap.fromTo(workCards,
            { y: 40, opacity: 0, scale: 0.96 },
            { y: 0, opacity: 1, scale: 1, duration: 0.7, stagger: 0.1, ease: 'power2.out' }
          );
        }
      });
    }
  }

  // Live Multi-Cam Switcher Console Entrance (index.html)
  const switcherConsole = document.querySelector('.broadcast-console-wrap');
  if (switcherConsole) {
    ScrollTrigger.create({
      trigger: switcherConsole,
      start: 'top 85%',
      once: true,
      onEnter: () => {
        gsap.fromTo(switcherConsole,
          { y: 40, opacity: 0, scale: 0.97 },
          { y: 0, opacity: 1, scale: 1, duration: 0.9, ease: 'power3.out' }
        );
      }
    });
  }

  // Camera Armory Gear Cards (index.html & about.html)
  const gearCards = document.querySelectorAll('.gear-box-compact');
  if (gearCards.length > 0) {
    const gearGrid = document.querySelector('.gear-grid-compact');
    if (gearGrid) {
      ScrollTrigger.create({
        trigger: gearGrid,
        start: 'top 88%',
        once: true,
        onEnter: () => {
          gsap.fromTo(gearCards,
            { y: 35, opacity: 0 },
            { y: 0, opacity: 1, duration: 0.7, stagger: 0.08, ease: 'power2.out' }
          );
        }
      });
    }
  }

  // Services Pillar Sections (services.html)
  const servicePillars = document.querySelectorAll('.service-pillar-card');
  servicePillars.forEach((card, index) => {
    ScrollTrigger.create({
      trigger: card,
      start: 'top 85%',
      once: true,
      onEnter: () => {
        const media = card.querySelector('.service-pillar-media');
        const header = card.querySelector('.service-pillar-header');
        const body = card.querySelector('.service-pillar-body');
        const xOffset = index % 2 === 0 ? -30 : 30;

        if (header) {
          gsap.fromTo(header, { y: 25, opacity: 0 }, { y: 0, opacity: 1, duration: 0.6, ease: 'power2.out' });
        }
        if (media) {
          gsap.fromTo(media, { x: xOffset, opacity: 0, scale: 0.96 }, { x: 0, opacity: 1, scale: 1, duration: 0.8, delay: 0.1, ease: 'power2.out' });
        }
        if (body) {
          gsap.fromTo(body, { y: 25, opacity: 0 }, { y: 0, opacity: 1, duration: 0.65, delay: 0.2, ease: 'power2.out' });
        }
      }
    });
  });

  // About Page Ethos Cards (about.html)
  const ethosGrid = document.querySelector('.about-ethos-grid');
  if (ethosGrid) {
    ScrollTrigger.create({
      trigger: ethosGrid,
      start: 'top 85%',
      once: true,
      onEnter: () => {
        gsap.fromTo(ethosGrid.children,
          { y: 40, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.8, stagger: 0.14, ease: 'power2.out' }
        );
      }
    });
  }

  // Floating Brand Emblem Showcase (about.html)
  const brandEmblem = document.querySelector('.brand-showcase-card img');
  if (brandEmblem) {
    gsap.to(brandEmblem, {
      y: -8,
      duration: 2.6,
      repeat: -1,
      yoyo: true,
      ease: 'sine.inOut'
    });
  }

  // Contact Page Split Grid (contact.html)
  const contactGrid = document.querySelector('.contact-split-grid');
  if (contactGrid) {
    ScrollTrigger.create({
      trigger: contactGrid,
      start: 'top 85%',
      once: true,
      onEnter: () => {
        gsap.fromTo(contactGrid.children,
          { y: 35, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.85, stagger: 0.16, ease: 'power3.out' }
        );
      }
    });
  }

  // =========================================================================
  // 5. ANIMATED METRICS COUNTERS
  // =========================================================================
  const metricNums = document.querySelectorAll('.metric-num');
  metricNums.forEach((el) => {
    const targetVal = parseFloat(el.getAttribute('data-val'));
    const suffix = el.getAttribute('data-suffix') || '';
    if (!isNaN(targetVal)) {
      ScrollTrigger.create({
        trigger: el,
        start: 'top 90%',
        once: true,
        onEnter: () => {
          gsap.to({ val: 0 }, {
            val: targetVal,
            duration: 1.8,
            ease: 'power2.out',
            onUpdate: function () {
              el.innerHTML = `${Math.floor(this.targets()[0].val)}<span>${suffix}</span>`;
            }
          });
        }
      });
    }
  });

  // =========================================================================
  // 6. 3D CARD TILT & IMAGE ZOOM ON HOVER (DESKTOP)
  // =========================================================================
  if (window.matchMedia('(hover: hover) and (min-width: 1024px)').matches) {
    const tiltCards = document.querySelectorAll('.service-card-pro, .work-item-card, .gear-box-compact');
    tiltCards.forEach((card) => {
      const img = card.querySelector('img');

      card.addEventListener('mousemove', (e) => {
        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        const centerX = rect.width / 2;
        const centerY = rect.height / 2;
        const rotateX = ((y - centerY) / centerY) * -5;
        const rotateY = ((x - centerX) / centerX) * 5;

        gsap.to(card, {
          rotateX: rotateX,
          rotateY: rotateY,
          transformPerspective: 800,
          duration: 0.35,
          ease: 'power1.out',
          overwrite: 'auto'
        });

        if (img) {
          gsap.to(img, {
            scale: 1.05,
            duration: 0.4,
            ease: 'power1.out',
            overwrite: 'auto'
          });
        }
      });

      card.addEventListener('mouseleave', () => {
        gsap.to(card, {
          rotateX: 0,
          rotateY: 0,
          duration: 0.6,
          ease: 'power2.out',
          overwrite: 'auto'
        });

        if (img) {
          gsap.to(img, {
            scale: 1.0,
            duration: 0.6,
            ease: 'power2.out',
            overwrite: 'auto'
          });
        }
      });
    });
  }

  // =========================================================================
  // 7. MAGNETIC BUTTON PULL MICRO-INTERACTION (DESKTOP)
  // =========================================================================
  if (window.matchMedia('(hover: hover) and (min-width: 769px)').matches) {
    const magneticBtns = document.querySelectorAll('.btn-primary, .btn-reel-play, .btn-cta-nav, .floating-btn, .btn-tactile-cut');
    magneticBtns.forEach((btn) => {
      btn.addEventListener('mousemove', (e) => {
        const rect = btn.getBoundingClientRect();
        const x = e.clientX - rect.left - rect.width / 2;
        const y = e.clientY - rect.top - rect.height / 2;

        gsap.to(btn, {
          x: x * 0.22,
          y: y * 0.22,
          duration: 0.25,
          ease: 'power2.out',
          overwrite: 'auto'
        });
      });

      btn.addEventListener('mouseleave', () => {
        gsap.to(btn, {
          x: 0,
          y: 0,
          duration: 0.6,
          ease: 'elastic.out(1, 0.4)',
          overwrite: 'auto'
        });
      });
    });
  }

  // =========================================================================
  // 8. LIVE MULTI-CAM SWITCHER BROADCAST CUT GSAP FLASH
  // =========================================================================
  const camChannelCards = document.querySelectorAll('.cam-channel-card');
  const programFeedImg = document.querySelector('#programFeedImg');
  if (camChannelCards.length > 0 && programFeedImg) {
    camChannelCards.forEach((camBtn) => {
      camBtn.addEventListener('click', () => {
        // High-tech broadcast tally flash
        gsap.fromTo(programFeedImg,
          { filter: 'brightness(2.2) contrast(1.3) saturate(0.5)', scale: 1.02 },
          { filter: 'brightness(1) contrast(1) saturate(1)', scale: 1.0, duration: 0.35, ease: 'power2.out' }
        );

        // Flash tally pill on the clicked card
        const tally = camBtn.querySelector('.cam-tally-pill');
        if (tally) {
          gsap.fromTo(tally,
            { scale: 1.25, backgroundColor: '#ffffff', color: '#000000' },
            { scale: 1.0, backgroundColor: '#ff203c', color: '#ffffff', duration: 0.4, ease: 'power2.out' }
          );
        }
      });
    });
  }

  // =========================================================================
  // 9. WORK PORTFOLIO FILTER INTERACTIVE TRANSITIONS (work.html)
  // =========================================================================
  const filterBtns = document.querySelectorAll('.filter-tab-btn, #portfolioFilters button');
  if (filterBtns.length > 0) {
    filterBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        setTimeout(() => {
          const visibleCards = Array.from(document.querySelectorAll('.work-item-card')).filter(c => c.style.display !== 'none');
          if (visibleCards.length > 0) {
            gsap.fromTo(visibleCards,
              { opacity: 0, y: 20, scale: 0.97 },
              { opacity: 1, y: 0, scale: 1, duration: 0.45, stagger: 0.06, ease: 'power2.out' }
            );
          }
        }, 15);
      });
    });
  }

  // =========================================================================
  // 10. FLOATING ACTION BUTTONS ENTRANCE
  // =========================================================================
  const floatingLeft = document.querySelector('.floating-left-actions');
  const floatingRight = document.querySelector('.floating-top-right');
  if (floatingLeft) {
    gsap.fromTo(floatingLeft,
      { x: -50, opacity: 0 },
      { x: 0, opacity: 1, duration: 0.9, delay: 1.2, ease: 'back.out(1.5)' }
    );
  }
  if (floatingRight) {
    gsap.fromTo(floatingRight,
      { x: 50, opacity: 0 },
      { x: 0, opacity: 1, duration: 0.9, delay: 1.2, ease: 'back.out(1.5)' }
    );
  }
});
