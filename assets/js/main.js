/**
 * FOCUSIN PRODUCTION — MASTER INTERACTIVE JAVASCRIPT
 * Handlers: Showreel Video Popup, Quote Form Modal, Floating Quick Actions, Multi-Cam Switcher, Mobile Nav
 */

document.addEventListener('DOMContentLoaded', () => {
  'use strict';

  // =========================================================================
  // 1. SHOWREEL VIDEO POPUP MODAL
  // =========================================================================
  const videoModal = document.querySelector('.video-modal-backdrop');
  const videoModalClose = document.querySelector('.video-modal-backdrop .modal-close-btn');
  const reelPlayBtns = document.querySelectorAll('.btn-reel-play, .work-play-pill, .work-play-badge');
  const modalVideoElement = document.querySelector('#modalVideoPlayer');

  function openVideoModal() {
    if (!videoModal) return;
    videoModal.classList.add('open');
    document.body.style.overflow = 'hidden';
    if (modalVideoElement) {
      modalVideoElement.currentTime = 0;
      modalVideoElement.play().catch(() => {});
    }
  }

  function closeVideoModal() {
    if (!videoModal) return;
    videoModal.classList.remove('open');
    document.body.style.overflow = '';
    if (modalVideoElement) {
      modalVideoElement.pause();
    }
  }

  reelPlayBtns.forEach((btn) => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      openVideoModal();
    });
  });

  if (videoModalClose) videoModalClose.addEventListener('click', closeVideoModal);

  if (videoModal) {
    videoModal.addEventListener('click', (e) => {
      if (e.target === videoModal) closeVideoModal();
    });
  }

  // =========================================================================
  // 2. GET A QUOTE FORM POPUP MODAL
  // =========================================================================
  const quoteModal = document.querySelector('.quote-modal-backdrop');
  const quoteModalClose = document.querySelector('.quote-modal-backdrop .modal-close-btn');
  const quoteTriggerBtns = document.querySelectorAll('.btn-cta-nav, [data-open-quote-modal]');
  const quotePopupForm = document.querySelector('#popupQuoteForm');

  function openQuoteModal() {
    if (!quoteModal) return;
    quoteModal.classList.add('open');
    document.body.style.overflow = 'hidden';
  }

  function closeQuoteModal() {
    if (!quoteModal) return;
    quoteModal.classList.remove('open');
    document.body.style.overflow = '';
  }

  quoteTriggerBtns.forEach((btn) => {
    btn.addEventListener('click', (e) => {
      // If user is on contact.html, default link or modal can work
      e.preventDefault();
      openQuoteModal();
    });
  });

  if (quoteModalClose) quoteModalClose.addEventListener('click', closeQuoteModal);

  if (quoteModal) {
    quoteModal.addEventListener('click', (e) => {
      if (e.target === quoteModal) closeQuoteModal();
    });
  }

  // =========================================================================
  // ANIMATED THANK YOU MODAL SYSTEM (WHOLE WEBSITE)
  // =========================================================================
  let thankYouBackdrop = document.querySelector('.thankyou-modal-backdrop');
  if (!thankYouBackdrop) {
    thankYouBackdrop = document.createElement('div');
    thankYouBackdrop.className = 'thankyou-modal-backdrop';
    thankYouBackdrop.innerHTML = `
      <div class="thankyou-modal-dialog">
        <button class="thankyou-close-btn" aria-label="Close Thank You Message">✕</button>
        <div class="thankyou-icon-wrap">
          <svg class="thankyou-check-svg" viewBox="0 0 24 24" fill="none" stroke="#22c55e">
            <polyline points="20 6 9 17 4 12" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
          </svg>
        </div>
        <span class="section-tag" style="color: #22c55e;">INQUIRY RECEIVED • TRANSMISSION CONFIRMED</span>
        <h3 class="thankyou-title">THANK YOU FOR CONTACTING FOCUSIN.</h3>
        <p class="thankyou-message" id="thankYouMsg">
          Your production requirements have been logged into our broadcast dispatch queue. Our Executive Producer & Technical Director will evaluate your scope and reply within 2 hours with an engineered proposal.
        </p>
        <div class="thankyou-meta-box">
          <div class="thankyou-meta-item">
            <span class="meta-label">TRANSMISSION ID</span>
            <span class="meta-val" id="thankYouRefCode">#FP-2026-9814</span>
          </div>
          <div class="thankyou-meta-item">
            <span class="meta-label">DISPATCH STATUS</span>
            <span class="meta-val" style="color: #22c55e;">PRIORITY QUEUED</span>
          </div>
          <div class="thankyou-meta-item">
            <span class="meta-label">RESPONSE SLA</span>
            <span class="meta-val" style="color: var(--accent-gold);">&lt; 2 HOURS</span>
          </div>
        </div>
        <button class="btn-primary thankyou-dismiss-btn" style="width: 100%; justify-content: center;">
          <span>Back to Focusin Experience →</span>
        </button>
      </div>
    `;
    document.body.appendChild(thankYouBackdrop);
  }

  const thankYouDialog = thankYouBackdrop.querySelector('.thankyou-modal-dialog');
  const thankYouCloseBtn = thankYouBackdrop.querySelector('.thankyou-close-btn');
  const thankYouDismissBtn = thankYouBackdrop.querySelector('.thankyou-dismiss-btn');
  const thankYouRefCode = thankYouBackdrop.querySelector('#thankYouRefCode');
  const thankYouMsg = thankYouBackdrop.querySelector('#thankYouMsg');

  function openThankYouModal(customMsg, refCode) {
    if (!thankYouBackdrop) return;
    if (customMsg && thankYouMsg) thankYouMsg.textContent = customMsg;
    if (thankYouRefCode) {
      const randNum = Math.floor(1000 + Math.random() * 9000);
      thankYouRefCode.textContent = refCode || `#FP-2026-${randNum}`;
    }

    thankYouBackdrop.classList.add('open');
    document.body.style.overflow = 'hidden';

    if (typeof gsap !== 'undefined' && thankYouDialog) {
      gsap.fromTo(thankYouDialog, 
        { scale: 0.72, opacity: 0, y: 35 }, 
        { scale: 1, opacity: 1, y: 0, duration: 0.5, ease: 'back.out(1.7)' }
      );
      const icon = thankYouDialog.querySelector('.thankyou-icon-wrap');
      if (icon) {
        gsap.fromTo(icon, 
          { scale: 0, rotate: -45 }, 
          { scale: 1, rotate: 0, duration: 0.6, delay: 0.15, ease: 'back.out(2)' }
        );
      }
      const metaItems = thankYouDialog.querySelectorAll('.thankyou-meta-item');
      if (metaItems.length > 0) {
        gsap.fromTo(metaItems,
          { y: 15, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.4, stagger: 0.08, delay: 0.25, ease: 'power2.out' }
        );
      }
    }
  }

  function closeThankYouModal() {
    if (!thankYouBackdrop) return;
    if (typeof gsap !== 'undefined' && thankYouDialog) {
      gsap.to(thankYouDialog, {
        scale: 0.85,
        opacity: 0,
        y: -15,
        duration: 0.25,
        ease: 'power2.in',
        onComplete: () => {
          thankYouBackdrop.classList.remove('open');
          document.body.style.overflow = '';
        }
      });
    } else {
      thankYouBackdrop.classList.remove('open');
      document.body.style.overflow = '';
    }
  }

  document.querySelectorAll('.thankyou-close-btn, .thankyou-dismiss-btn').forEach((btn) => {
    btn.addEventListener('click', closeThankYouModal);
  });
  if (thankYouBackdrop) {
    thankYouBackdrop.addEventListener('click', (e) => {
      if (e.target === thankYouBackdrop) closeThankYouModal();
    });
  }

  window.showThankYouModal = openThankYouModal;

  // Lead email delivery endpoint (FormSubmit AJAX -> Keerthi@Focusinpro.com)
  const LEAD_EMAIL = 'Keerthi@Focusinpro.com';
  const LEAD_ENDPOINT = `https://formsubmit.co/ajax/${LEAD_EMAIL}`;

  function clearFormError(form) {
    const existing = form.querySelector('.form-status-error');
    if (existing) existing.remove();
  }

  function showFormError(form, message, payload) {
    clearFormError(form);
    const box = document.createElement('div');
    box.className = 'form-status-error';
    box.setAttribute('role', 'alert');

    const text = document.createElement('p');
    text.textContent = message;
    box.appendChild(text);

    const subject = encodeURIComponent(payload._subject || 'New Production Lead — Focusin Production');
    const bodyLines = [
      `Reference ID: ${payload.reference_id || ''}`,
      `Name: ${payload.name || ''}`,
      `Company: ${payload.company || ''}`,
      `Email: ${payload.email || ''}`,
      `Phone: ${payload.phone || ''}`,
      `Service: ${payload.service || ''}`,
      `Details: ${payload.details || ''}`
    ];
    const mailLink = document.createElement('a');
    mailLink.href = `mailto:${LEAD_EMAIL}?subject=${subject}&body=${encodeURIComponent(bodyLines.join('\n'))}`;
    mailLink.textContent = `Send directly to ${LEAD_EMAIL} →`;
    box.appendChild(mailLink);

    form.appendChild(box);
  }

  async function submitLeadForm(form, options) {
    clearFormError(form);
    const formData = new FormData(form);

    // Honeypot check: ignore automated spam bots silently
    if (String(formData.get('_honey') || '').trim() !== '') {
      form.reset();
      return;
    }

    const submitBtn = form.querySelector('button[type="submit"]');
    const originalBtnText = submitBtn ? submitBtn.textContent : '';
    const refCode = `#FP-2026-${Math.floor(1000 + Math.random() * 9000)}`;

    const serviceSelect = form.querySelector('select[name="service"]');
    const serviceLabel = serviceSelect && serviceSelect.selectedOptions && serviceSelect.selectedOptions[0]
      ? serviceSelect.selectedOptions[0].textContent.trim()
      : String(formData.get('service') || '');

    const nameVal = String(formData.get('name') || '').trim();
    const emailVal = String(formData.get('email') || '').trim();
    const subjectBase = options.sourceLabel === 'Popup Quote Form' ? 'New Quote Request' : 'New Production Lead';
    const payload = {
      name: nameVal,
      company: String(formData.get('company') || '').trim(),
      email: emailVal,
      phone: String(formData.get('phone') || '').trim(),
      service: serviceLabel,
      details: String(formData.get('details') || '').trim(),
      reference_id: refCode,
      source_form: options.sourceLabel,
      page_url: window.location.href,
      _subject: `${subjectBase} ${refCode}${nameVal ? ` — ${nameVal}` : ''}`,
      _template: 'table',
      _captcha: 'false',
      _honey: ''
    };
    if (emailVal) payload._replyto = emailVal;

    if (submitBtn) {
      submitBtn.disabled = true;
      submitBtn.textContent = 'Sending Inquiry...';
    }

    try {
      const response = await fetch(LEAD_ENDPOINT, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json'
        },
        body: JSON.stringify(payload)
      });

      const data = await response.json().catch(() => ({}));
      const isSuccess = response.ok && data.success !== false && data.success !== 'false';
      if (!isSuccess) {
        const serverMsg = data && data.message ? ` (${data.message})` : '';
        throw new Error(`Could not deliver your inquiry automatically${serverMsg}. Please email us directly below.`);
      }

      if (options.closeModal) closeQuoteModal();
      openThankYouModal(options.successMessage, refCode);
      form.reset();
    } catch (err) {
      const errMsg = err && err.message && err.message.startsWith('Could not deliver')
        ? err.message
        : 'Unable to send your inquiry right now. Please check your connection or email us directly below.';
      showFormError(form, errMsg, payload);
    } finally {
      if (submitBtn) {
        submitBtn.disabled = false;
        submitBtn.textContent = originalBtnText;
      }
    }
  }

  // Intercept lead forms across the website and forward to Keerthi@Focusinpro.com
  if (quotePopupForm) {
    quotePopupForm.addEventListener('submit', (e) => {
      e.preventDefault();
      submitLeadForm(quotePopupForm, {
        sourceLabel: 'Popup Quote Form',
        closeModal: true,
        successMessage: 'Your quote request has been delivered to our production desk. Our technical director will respond within 2 hours with an engineered proposal.'
      });
    });
  }

  const contactPageForm = document.querySelector('#contactPageForm');
  if (contactPageForm) {
    contactPageForm.addEventListener('submit', (e) => {
      e.preventDefault();
      submitLeadForm(contactPageForm, {
        sourceLabel: 'Contact Page Form',
        closeModal: false,
        successMessage: 'Your production inquiry has been delivered to our production desk. Our dispatch team will review your shoot dates and equipment specs and contact you within 2 hours.'
      });
    });
  }

  // Fallback for any other form on the page
  document.querySelectorAll('form').forEach((f) => {
    if (f !== quotePopupForm && f !== contactPageForm) {
      f.addEventListener('submit', (e) => {
        e.preventDefault();
        submitLeadForm(f, {
          sourceLabel: 'Website Inquiry Form',
          closeModal: true,
          successMessage: 'Your inquiry has been delivered to our production desk. Our team will respond within 2 hours.'
        });
      });
    }
  });

  // Global Esc key to close any open modal
  window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      closeVideoModal();
      closeQuoteModal();
      closeThankYouModal();
    }
  });

  // =========================================================================
  // 3. FLOATING BACK TO TOP BUTTON WITH GSAP ANIMATED SCROLL & ROCKET FX
  // =========================================================================
  const backToTopBtn = document.querySelector('.floating-top-right');
  if (backToTopBtn) {
    window.addEventListener('scroll', () => {
      if (window.scrollY > 280) {
        backToTopBtn.classList.add('visible');
      } else {
        backToTopBtn.classList.remove('visible');
      }
    }, { passive: true });

    backToTopBtn.addEventListener('click', (e) => {
      e.preventDefault();

      if (typeof gsap !== 'undefined') {
        // Thruster rocket micro-interaction on button
        gsap.to(backToTopBtn, {
          y: -24,
          scale: 0.85,
          opacity: 0.2,
          duration: 0.35,
          ease: 'power2.in',
          onComplete: () => {
            gsap.set(backToTopBtn, { y: 0, scale: 1 });
          }
        });

        // Smooth GSAP animated scroll to top
        const startY = window.pageYOffset || document.documentElement.scrollTop;
        gsap.to({ y: startY }, {
          y: 0,
          duration: 0.9,
          ease: 'power3.inOut',
          onUpdate: function () {
            window.scrollTo(0, this.targets()[0].y);
          }
        });
      } else {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    });
  }

  // =========================================================================
  // 4. MOBILE DRAWER NAVIGATION
  // =========================================================================
  const hamburger = document.querySelector('.hamburger-btn');
  const mobileDrawer = document.querySelector('.mobile-menu-drawer');
  const mobileLinks = document.querySelectorAll('.mobile-nav-link');

  if (hamburger && mobileDrawer) {
    function toggleDrawer() {
      const isOpen = mobileDrawer.classList.toggle('open');
      hamburger.classList.toggle('is-active', isOpen);
      document.body.style.overflow = isOpen ? 'hidden' : '';
    }

    hamburger.addEventListener('click', toggleDrawer);

    mobileLinks.forEach((link) => {
      link.addEventListener('click', () => {
        if (mobileDrawer.classList.contains('open')) {
          toggleDrawer();
        }
      });
    });
  }

  // =========================================================================
  // 5. LIVE MULTI-CAM BROADCAST CONSOLE (REDESIGNED)
  // =========================================================================
  const programImg = document.querySelector('#programFeedImg');
  const programTally = document.querySelector('#programTally');
  const activeCamName = document.querySelector('#activeCamName');
  const hudLensSpec = document.querySelector('#hudLensSpec');
  const hudResolution = document.querySelector('#hudResolution');
  const camCards = document.querySelectorAll('.cam-channel-card, .cam-tile');
  const toggleGridBtn = document.querySelector('#toggleGridBtn');
  const monitorCrosshairs = document.querySelector('.monitor-crosshairs');

  const camFeeds = {
    'cam1': {
      name: 'CAM 01 // STAGE 8K JIB',
      tally: 'PROGRAM // CAM 01: STAGE 8K',
      img: 'assets/images/service_events.jpg',
      lens: 'CANON CN-E 50-1000MM • 40FT JIB • OP: RAHUL',
      resolution: '8K RAW // 59.94 FPS HDR'
    },
    'cam2': {
      name: 'CAM 02 // CINE DOLLY TRACK',
      tally: 'PROGRAM // CAM 02: DOLLY 4K',
      img: 'assets/images/hero_cinema_reel.jpg',
      lens: 'COOKE ANAMORPHIC 50MM T2.3 • OP: VIKRAM',
      resolution: '4K DCI // 60 FPS'
    },
    'cam3': {
      name: 'CAM 03 // OB VAN MASTER SDI',
      tally: 'PROGRAM // CAM 03: OB TRUCK SDI',
      img: 'assets/images/service_broadcasting.jpg',
      lens: '12G-SDI MATRIX ROUTER • 40-CH BUS • ENG: ANANYA',
      resolution: '12G-SDI // LOW LATENCY'
    },
    'cam4': {
      name: 'CAM 04 // KEYNOTE PROMPTER',
      tally: 'PROGRAM // CAM 04: KEYNOTE',
      img: 'assets/images/service_corporate.jpg',
      lens: 'SONY BRC-X1000 PTZ • ROBOTIC HEAD • OP: KARTIK',
      resolution: '4K UHD // HDR10 PROMPTER'
    }
  };

  function switchCameraFeed(camKey) {
    if (!camFeeds[camKey] || !programImg) return;
    const feed = camFeeds[camKey];

    // Quick broadcast cut transition
    programImg.style.opacity = '0.2';
    setTimeout(() => {
      programImg.src = feed.img;
      programImg.style.opacity = '1';
    }, 60);

    if (programTally) programTally.textContent = feed.tally;
    if (activeCamName) activeCamName.textContent = feed.name;
    if (hudLensSpec) hudLensSpec.textContent = feed.lens;
    if (hudResolution) hudResolution.textContent = feed.resolution;

    // Update active PGM states
    camCards.forEach((card) => {
      const cardCam = card.getAttribute('data-cam');
      const tallyPill = card.querySelector('.cam-tally-pill');
      const cutLabel = card.querySelector('.cut-label');
      if (cardCam === camKey) {
        card.classList.add('active-pgm');
        if (tallyPill) tallyPill.textContent = 'ON AIR';
        if (cutLabel) cutLabel.textContent = 'LIVE ON AIR';
      } else {
        card.classList.remove('active-pgm');
        if (tallyPill) tallyPill.textContent = 'STANDBY';
        if (cutLabel) cutLabel.textContent = `CUT TO CAM ${cardCam ? cardCam.replace('cam','') : ''}`;
      }
    });
  }

  camCards.forEach((card) => {
    card.addEventListener('click', () => {
      const camKey = card.getAttribute('data-cam');
      if (camKey) switchCameraFeed(camKey);
    });
  });

  // Crosshairs Safe-Zone Grid Toggle
  if (toggleGridBtn && monitorCrosshairs) {
    toggleGridBtn.addEventListener('click', () => {
      monitorCrosshairs.classList.toggle('hidden');
      toggleGridBtn.classList.toggle('active');
    });
  }

  // =========================================================================
  // 6. SMPTE TIMECODE COUNTER
  // =========================================================================
  const timecodeElements = document.querySelectorAll('.timecode-live');
  let frame = 0, seconds = 18, minutes = 24, hours = 0;

  setInterval(() => {
    frame++;
    if (frame >= 30) {
      frame = 0;
      seconds++;
      if (seconds >= 60) {
        seconds = 0;
        minutes++;
        if (minutes >= 60) {
          minutes = 0;
          hours++;
        }
      }
    }
    const pad = (n) => String(n).padStart(2, '0');
    const tcStr = `${pad(hours)}:${pad(minutes)}:${pad(seconds)}:${pad(frame)}`;
    timecodeElements.forEach((el) => {
      el.textContent = tcStr;
    });
  }, 33.3);

});
