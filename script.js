/* ==========================================================================
   Vida Plus Chemist — Interactive Website Behavior
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
  // Set current year in footer
  const yearEl = document.getElementById('yearNow');
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  // Sticky header shadow on scroll
  const siteHeader = document.getElementById('siteHeader');
  window.addEventListener('scroll', () => {
    if (!siteHeader) return;
    siteHeader.classList.toggle('scrolled', window.scrollY > 12);
  });

  // Mobile navigation drawer
  const navToggle = document.getElementById('navToggle');
  const navLinks = document.getElementById('navLinks');
  if (navToggle && navLinks) {
    navToggle.addEventListener('click', () => {
      const isOpen = navLinks.classList.toggle('open');
      navToggle.setAttribute('aria-expanded', String(isOpen));
    });

    navLinks.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => {
        navLinks.classList.remove('open');
        navToggle.setAttribute('aria-expanded', 'false');
      });
    });
  }

  // ========================================================================
  // Pharmacy Stock & Care Categories Explorer (16 Detailed Departments)
  // ========================================================================
  const catalogItems = [
    {
      category: 'otc',
      badge: 'Everyday OTC',
      isRx: false,
      title: 'Adult Pain, Headache & Inflammation Relief',
      description: 'Paracetamol, ibuprofen, diclofenac gels, muscle rubs, and period pain relief with clear stomach-safety advice.',
      availability: 'Walk-in Advice Included'
    },
    {
      category: 'otc',
      badge: 'Everyday OTC',
      isRx: false,
      title: 'Cold, Flu, Cough & Sinus Care',
      description: 'Dry and chesty cough syrups, throat lozenges, non-drowsy antihistamines, saline nasal sprays, and steam rubs.',
      availability: 'Adult & Pediatric Formulas'
    },
    {
      category: 'otc',
      badge: 'Digestive Care',
      isRx: false,
      title: 'Acidity, Bloating & Oral Rehydration',
      description: 'Antacid suspensions, proton pump support, probiotics, oral rehydration salts (ORS), and zinc sachets for hydration.',
      availability: 'Walk-in Ready'
    },
    {
      category: 'otc',
      badge: 'Eye, Ear & Allergy',
      isRx: false,
      title: 'Eye Drops, Ear Care & Allergy Relief',
      description: 'Lubricating artificial tears for dry or dusty eyes, soothing ear drops, and fast-acting seasonal allergy tablets.',
      availability: 'Pharmacist Guided'
    },
    {
      category: 'rx',
      badge: 'Rx Consultation',
      isRx: true,
      title: 'Antibiotics & Acute Infection Treatments',
      description: 'Authentic oral antibiotics, topical antibiotic creams, and eye/ear anti-infectives dispensed with full-course dosing guidance.',
      availability: 'Valid Prescription Required'
    },
    {
      category: 'rx',
      badge: 'Rx Consultation',
      isRx: true,
      title: 'Blood Pressure & Heart Care Refills',
      description: 'Consistent antihypertensive and cholesterol regimens kept in reliable stock for uninterrupted monthly family refills.',
      availability: 'Fast Monthly Refills'
    },
    {
      category: 'rx',
      badge: 'Rx Consultation',
      isRx: true,
      title: 'Diabetes Care, Insulin & Glucose Strips',
      description: 'Oral diabetes medications, blood glucose test strips, lancets, and storage guidance for temperature-sensitive items.',
      availability: 'Valid Prescription Required'
    },
    {
      category: 'rx',
      badge: 'Rx Consultation',
      isRx: true,
      title: 'Asthma Inhalers & Respiratory Support',
      description: 'Reliever and preventer inhalers, spacer chambers for children and adults, and inhaler-technique demonstrations.',
      availability: 'Valid Prescription Required'
    },
    {
      category: 'wellness',
      badge: 'Vitamins & Immunity',
      isRx: false,
      title: 'Daily Multivitamins, Vitamin C & Zinc',
      description: 'Complete daily multivitamins for adults, teens, and seniors alongside Vitamin D3, Vitamin C, and immune blends.',
      availability: 'In-Store Selection'
    },
    {
      category: 'wellness',
      badge: 'Blood & Energy',
      isRx: false,
      title: 'Iron Tonics, Folic Acid & B-Complex',
      description: 'Gentle iron supplements, B-complex capsules, and vitality tonics to support energy levels and nutritional recovery.',
      availability: 'Walk-in Ready'
    },
    {
      category: 'wellness',
      badge: 'Bone & Joint',
      isRx: false,
      title: 'Calcium, Magnesium & Joint Mobility',
      description: 'Calcium + Vitamin D3 tablets, omega-3 fish oils, glucosamine complexes, and topical joint relief gels.',
      availability: 'In-Store Selection'
    },
    {
      category: 'wellness',
      badge: 'Skin & Scalp',
      isRx: false,
      title: 'Dermatology, Antifungals & Sun Care',
      description: 'Gentle cleansers, eczema moisturizers, antifungal creams, acne washes, and daily SPF protection for healthy skin.',
      availability: 'Pharmacist Guided'
    },
    {
      category: 'family',
      badge: 'Mother & Baby',
      isRx: false,
      title: 'Pediatric Fever, Teething & Colic Relief',
      description: 'Weight-accurate children’s fever syrups, dosing syringes, soothing teething gels, and gentle infant colic drops.',
      availability: 'Weight-Based Dosing Check'
    },
    {
      category: 'family',
      badge: 'Mother & Baby',
      isRx: false,
      title: 'Prenatal Vitamins & Baby Care Essentials',
      description: 'Pregnancy folic acid/iron formulations, nursing support, diaper rash barrier creams, and gentle baby wash.',
      availability: 'Family Favorite'
    },
    {
      category: 'family',
      badge: 'First Aid',
      isRx: false,
      title: 'Wound Dressings, Antiseptics & Burn Care',
      description: 'Sterile gauze pads, elastic bandages, povidone-iodine/antiseptic washes, plasters, and soothing burn creams.',
      availability: 'Home & School Kits'
    },
    {
      category: 'family',
      badge: 'Home Diagnostics',
      isRx: false,
      title: 'Thermometers, BP Monitors & Glucometers',
      description: 'Digital clinical thermometers, automatic upper-arm blood pressure cuffs, pulse oximeters, and testing accessories.',
      availability: 'Setup Guidance Included'
    }
  ];

  const catalogGrid = document.getElementById('catalogGrid');
  const filterBtns = document.querySelectorAll('.filter-btn');
  const catalogSearch = document.getElementById('catalogSearch');
  const urlParams = new URLSearchParams(window.location.search);
  let activeFilter = urlParams.get('category') || 'all';
  if (!['all', 'otc', 'rx', 'wellness', 'family'].includes(activeFilter)) {
    activeFilter = 'all';
  }

  function renderCatalog() {
    if (!catalogGrid) return;
    const query = (catalogSearch?.value || '').trim().toLowerCase();

    const filtered = catalogItems.filter((item) => {
      const matchesTab = activeFilter === 'all' || item.category === activeFilter;
      const matchesQuery =
        !query ||
        item.title.toLowerCase().includes(query) ||
        item.description.toLowerCase().includes(query) ||
        item.badge.toLowerCase().includes(query);
      return matchesTab && matchesQuery;
    });

    if (filtered.length === 0) {
      catalogGrid.innerHTML = `
        <div class="catalog-card" style="grid-column: 1 / -1; text-align: center; padding: 36px;">
          <h3>No matching category found</h3>
          <p>Looking for a specific medication or wellness item? Call us on <strong>0794 964973</strong> or ask via the <a href="refill.html" style="color:var(--brand-teal-dark); font-weight:600;">Prescription Refill &amp; Inquiry Desk</a>.</p>
        </div>
      `;
      return;
    }

    catalogGrid.innerHTML = filtered
      .map((item) => {
        const waText = encodeURIComponent(
          `Hello Vida Plus Chemist, I would like to inquire about: ${item.title}.`
        );
        return `
          <article class="catalog-card">
            <span class="catalog-badge ${item.isRx ? 'rx' : ''}">${item.badge}</span>
            <h3>${item.title}</h3>
            <p>${item.description}</p>
            <div class="catalog-footer">
              <span>${item.availability}</span>
              <a class="catalog-inquire" href="https://wa.me/254794964973?text=${waText}" target="_blank" rel="noopener">
                Inquire &rarr;
              </a>
            </div>
          </article>
        `;
      })
      .join('');
  }

  filterBtns.forEach((btn) => {
    const isInitial = (btn.dataset.filter || 'all') === activeFilter;
    btn.classList.toggle('active', isInitial);
    btn.setAttribute('aria-selected', String(isInitial));

    btn.addEventListener('click', () => {
      filterBtns.forEach((b) => {
        b.classList.remove('active');
        b.setAttribute('aria-selected', 'false');
      });
      btn.classList.add('active');
      btn.setAttribute('aria-selected', 'true');
      activeFilter = btn.dataset.filter || 'all';
      renderCatalog();
    });
  });

  catalogSearch?.addEventListener('input', renderCatalog);
  renderCatalog();

  // ========================================================================
  // Prescription Refill & Inquiry Desk (with Preset Chips & Patient Context)
  // ========================================================================
  const refillForm = document.getElementById('refillForm');
  const reqTypeSelect = document.getElementById('reqType');
  const initialType = urlParams.get('type');
  if (reqTypeSelect && initialType) {
    const match = Array.from(reqTypeSelect.options).find(
      (opt) => opt.value.toLowerCase() === initialType.toLowerCase()
    );
    if (match) reqTypeSelect.value = match.value;
  }

  document.querySelectorAll('.preset-chip').forEach((chip) => {
    chip.addEventListener('click', () => {
      const type = chip.dataset.presetType;
      const text = chip.dataset.presetText;
      const detailsEl = document.getElementById('reqDetails');
      if (reqTypeSelect && type) reqTypeSelect.value = type;
      if (detailsEl && text) {
        detailsEl.value = text;
        detailsEl.focus();
      }
    });
  });

  const formResult = document.getElementById('formResult');
  const formattedPreview = document.getElementById('formattedPreview');
  const sendWhatsAppLink = document.getElementById('sendWhatsAppLink');
  const sendEmailLink = document.getElementById('sendEmailLink');
  const copyMsgBtn = document.getElementById('copyMsgBtn');

  refillForm?.addEventListener('submit', (e) => {
    e.preventDefault();
    const reqType = document.getElementById('reqType').value.trim();
    const name = document.getElementById('customerName').value.trim();
    const phone = document.getElementById('customerPhone').value.trim();
    const replyMethod = document.getElementById('preferredReply').value.trim();
    const patientGroup = document.getElementById('patientGroup')?.value.trim() || 'Adult';
    const pickupTime = document.getElementById('pickupTime')?.value.trim() || 'Today';
    const allergies = document.getElementById('allergies')?.value.trim() || 'None reported';
    const details = document.getElementById('reqDetails').value.trim();

    const message = [
      `Hello Vida Plus Chemist,`,
      ``,
      `Request Type: ${reqType}`,
      `Name: ${name}`,
      `Phone: ${phone}`,
      `Preferred Reply: ${replyMethod}`,
      `Patient Group: ${patientGroup}`,
      `Expected Pickup / Timing: ${pickupTime}`,
      `Known Allergies: ${allergies}`,
      `Details: ${details}`
    ].join('\n');

    formattedPreview.textContent = message;

    const encodedMsg = encodeURIComponent(message);
    const encodedSubject = encodeURIComponent(`${reqType} — ${name}`);

    sendWhatsAppLink.href = `https://wa.me/254794964973?text=${encodedMsg}`;
    sendEmailLink.href = `mailto:vidapluschemist@outlook.com?subject=${encodedSubject}&body=${encodedMsg}`;

    formResult.classList.add('visible');
    formResult.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  });

  copyMsgBtn?.addEventListener('click', async () => {
    const text = formattedPreview?.textContent || '';
    if (!text) return;
    try {
      await navigator.clipboard.writeText(text);
      const prev = copyMsgBtn.textContent;
      copyMsgBtn.textContent = 'Copied!';
      setTimeout(() => {
        copyMsgBtn.textContent = prev;
      }, 2000);
    } catch {
      copyMsgBtn.textContent = 'Select & Copy Above';
    }
  });

  // ========================================================================
  // Copy Address Helper on Visit Us Page
  // ========================================================================
  const copyAddressBtn = document.getElementById('copyAddressBtn');
  copyAddressBtn?.addEventListener('click', async () => {
    const address = 'Vida Plus Chemist, Mwihoko, Near Galana Petrol Station, Ruiru, Kenya';
    try {
      await navigator.clipboard.writeText(address);
      const prev = copyAddressBtn.textContent;
      copyAddressBtn.textContent = 'Address Copied!';
      setTimeout(() => {
        copyAddressBtn.textContent = prev;
      }, 2200);
    } catch {
      copyAddressBtn.textContent = 'Mwihoko, Near Galana Petrol Station';
    }
  });

  // ========================================================================
  // Community Reviews (Persisted in localStorage)
  // ========================================================================
  const STORAGE_KEY = 'vida_plus_chemist_reviews_v1';
  const reviewForm = document.getElementById('reviewForm');
  const reviewList = document.getElementById('reviewList');
  const reviewCountEl = document.getElementById('reviewCount');

  function escapeHtml(str) {
    return str
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function loadReviews() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      return raw ? JSON.parse(raw) : [];
    } catch {
      return [];
    }
  }

  function renderReviews() {
    if (!reviewList || !reviewCountEl) return;
    const reviews = loadReviews();
    reviewCountEl.textContent = String(reviews.length);

    if (reviews.length === 0) {
      reviewList.innerHTML = `
        <div class="review-item">
          <p style="color: var(--text-secondary); font-size: 0.94rem;">
            <strong>No reviews posted yet — be the first!</strong><br>
            Your honest feedback helps families across Mwihoko and Ruiru find dependable neighborhood pharmacy care.
          </p>
        </div>
      `;
      return;
    }

    reviewList.innerHTML = reviews
      .map((rev) => {
        const stars = '&#9733;'.repeat(Number(rev.rating) || 5);
        return `
          <article class="review-item">
            <div class="review-meta">
              <strong>${escapeHtml(rev.name)}</strong>
              <span style="color:#d97706; font-size:0.95rem;" aria-label="${rev.rating} out of 5 stars">${stars}</span>
            </div>
            <p style="color: var(--text-secondary); font-size: 0.93rem;">${escapeHtml(rev.text)}</p>
            <small style="display:block; margin-top:8px; color: var(--text-muted); font-size: 0.78rem;">Posted ${escapeHtml(rev.date)}</small>
          </article>
        `;
      })
      .join('');
  }

  reviewForm?.addEventListener('submit', (e) => {
    e.preventDefault();
    const nameInput = document.getElementById('reviewerName');
    const ratingInput = document.getElementById('reviewRating');
    const textInput = document.getElementById('reviewText');

    const name = nameInput.value.trim();
    const rating = ratingInput.value;
    const text = textInput.value.trim();
    if (!name || !text) return;

    const reviews = loadReviews();
    reviews.unshift({
      name,
      rating,
      text,
      date: new Date().toLocaleDateString('en-KE', {
        year: 'numeric',
        month: 'short',
        day: 'numeric'
      })
    });

    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(reviews));
    } catch {
      // Ignore storage quota issues
    }

    reviewForm.reset();
    renderReviews();
  });

  renderReviews();

  // ========================================================================
  // FAQ Accordion
  // ========================================================================
  document.querySelectorAll('.faq-trigger').forEach((trigger) => {
    trigger.addEventListener('click', () => {
      const item = trigger.closest('.faq-item');
      if (!item) return;
      const isOpen = item.classList.toggle('open');
      trigger.setAttribute('aria-expanded', String(isOpen));
    });
  });
});
