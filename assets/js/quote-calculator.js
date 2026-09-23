/**
 * FOCUSIN PRODUCTION — INTERACTIVE PRODUCTION QUOTE CALCULATOR
 */

document.addEventListener('DOMContentLoaded', () => {
  const calcContainer = document.querySelector('.calc-wrapper');
  if (!calcContainer) return;

  const servicePills = calcContainer.querySelectorAll('[data-group="service"]');
  const rigPills = calcContainer.querySelectorAll('[data-group="rig"]');
  const durationPills = calcContainer.querySelectorAll('[data-group="duration"]');
  const resolutionPills = calcContainer.querySelectorAll('[data-group="res"]');

  const tierBadge = calcContainer.querySelector('#estimateTier');
  const priceDisplay = calcContainer.querySelector('#estimatePrice');
  const selectedServiceText = calcContainer.querySelector('#summaryService');
  const selectedRigText = calcContainer.querySelector('#summaryRig');
  const selectedDurationText = calcContainer.querySelector('#summaryDuration');
  const selectedResText = calcContainer.querySelector('#summaryRes');
  const bookPackageBtn = calcContainer.querySelector('#bookCalculatedPackageBtn');
  const contactFormServiceSelect = document.querySelector('#contactServiceSelect');
  const contactFormNotes = document.querySelector('#contactMessage');

  let state = {
    service: 'broadcasting',
    serviceName: 'Broadcasting & Live Uplink',
    basePrice: 5500,
    rigMultiplier: 1.6,
    rigName: '3-Camera Multi-Rig + Live Wireless',
    durationMultiplier: 1.0,
    durationName: '1 Day Shoot / Broadcast',
    resMultiplier: 1.2,
    resName: '4K HDR 60FPS'
  };

  function recalculate() {
    const rawTotal = state.basePrice * state.rigMultiplier * state.durationMultiplier * state.resMultiplier;
    const minPrice = Math.round((rawTotal * 0.9) / 100) * 100;
    const maxPrice = Math.round((rawTotal * 1.2) / 100) * 100;

    if (priceDisplay) {
      priceDisplay.textContent = `$${minPrice.toLocaleString()} — $${maxPrice.toLocaleString()}`;
    }

    if (selectedServiceText) selectedServiceText.textContent = state.serviceName;
    if (selectedRigText) selectedRigText.textContent = state.rigName;
    if (selectedDurationText) selectedDurationText.textContent = state.durationName;
    if (selectedResText) selectedResText.textContent = state.resName;

    // Determine Tier
    let tier = 'TIER 1 // ESSENTIAL CINEMA';
    if (rawTotal > 12000) {
      tier = 'TIER 3 // HEAVY ARENA / OB SATELLITE';
    } else if (rawTotal > 6000) {
      tier = 'TIER 2 // MULTI-CAM BROADCAST PRO';
    }

    if (tierBadge) tierBadge.textContent = tier;
  }

  // Pill Selection Logic
  function setupPillGroup(pills, onSelect) {
    pills.forEach((pill) => {
      pill.addEventListener('click', () => {
        pills.forEach((p) => p.classList.remove('selected'));
        pill.classList.add('selected');
        onSelect(pill);
        recalculate();
      });
    });
  }

  setupPillGroup(servicePills, (el) => {
    state.service = el.getAttribute('data-value');
    state.serviceName = el.textContent.trim();
    state.basePrice = parseFloat(el.getAttribute('data-price') || 4000);
  });

  setupPillGroup(rigPills, (el) => {
    state.rigMultiplier = parseFloat(el.getAttribute('data-multiplier') || 1);
    state.rigName = el.textContent.trim();
  });

  setupPillGroup(durationPills, (el) => {
    state.durationMultiplier = parseFloat(el.getAttribute('data-multiplier') || 1);
    state.durationName = el.textContent.trim();
  });

  setupPillGroup(resolutionPills, (el) => {
    state.resMultiplier = parseFloat(el.getAttribute('data-multiplier') || 1);
    state.resName = el.textContent.trim();
  });

  // Booking button auto-scroll & prefill
  if (bookPackageBtn) {
    bookPackageBtn.addEventListener('click', (e) => {
      e.preventDefault();
      const form = document.querySelector('#quoteInquiryForm');
      if (form) {
        form.scrollIntoView({ behavior: 'smooth' });
        if (contactFormServiceSelect) {
          contactFormServiceSelect.value = state.service;
        }
        if (contactFormNotes) {
          contactFormNotes.value = `Selected Package Scope:\n- Service: ${state.serviceName}\n- Hardware Rig: ${state.rigName}\n- Duration: ${state.durationName}\n- Delivery Format: ${state.resName}\n\nPlease contact me with contract specs and availability.`;
        }
      }
    });
  }

  // Initial calculation
  recalculate();
});
