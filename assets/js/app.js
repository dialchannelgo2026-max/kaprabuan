/* ==========================================================================
   YAYASAN PEMUKA ADAT KAPRABUAN SUMEDANG LARANG
   Application Logic (YouTube Player, Artifact Filtering, Virtual Tour, E-Ticketing, Donation)
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
  // Initialize i18n and Audio
  if (window.i18n) window.i18n.init();
  if (window.sundaAudio) window.sundaAudio.init();

  initNavbar();
  initThemeToggle();
  initArtifactFilter();
  initKabuyutanTabs();
  initYouTubePlayer();
  initVirtualTour();
  initTicketing();
  initModals();
  initWirausahaModal();
  initDonation();
  initHeroSlider();
  initWartaReader();
  initSitePopup();
  initContentSubmission();
  initContentTracking();
});

/* ==========================================================================
   1. NAVBAR & NAVIGATION
   ========================================================================== */
function initNavbar() {
  const navbar = document.querySelector('.navbar');
  const mobileToggle = document.querySelector('.mobile-toggle');
  const navMenu = document.querySelector('.nav-menu');

  window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
  });

  if (mobileToggle && navMenu) {
    mobileToggle.addEventListener('click', () => {
      navMenu.classList.toggle('active');
      mobileToggle.innerHTML = navMenu.classList.contains('active') 
        ? '<i class="fas fa-times"></i>' 
        : '<i class="fas fa-bars"></i>';
    });

    document.querySelectorAll('.nav-link').forEach(link => {
      link.addEventListener('click', () => {
        navMenu.classList.remove('active');
        if (mobileToggle) mobileToggle.innerHTML = '<i class="fas fa-bars"></i>';
      });
    });
  }
}

/* ==========================================================================
   2. THEME TOGGLE (DARK / LIGHT MODE)
   ========================================================================== */
function initThemeToggle() {
  const themeBtn = document.getElementById('theme-toggle-btn');
  const currentTheme = localStorage.getItem('kadatuan_theme') || 'dark';

  document.documentElement.setAttribute('data-theme', currentTheme);

  if (themeBtn) {
    themeBtn.innerHTML = currentTheme === 'light' ? '<i class="fas fa-moon"></i>' : '<i class="fas fa-sun"></i>';
    themeBtn.addEventListener('click', () => {
      const theme = document.documentElement.getAttribute('data-theme') === 'light' ? 'dark' : 'light';
      document.documentElement.setAttribute('data-theme', theme);
      localStorage.setItem('kadatuan_theme', theme);
      themeBtn.innerHTML = theme === 'light' ? '<i class="fas fa-moon"></i>' : '<i class="fas fa-sun"></i>';
    });
  }
}

/* ==========================================================================
   3. ARTIFACT FILTERING & MODAL VIEWER
   ========================================================================== */
function initArtifactFilter() {
  const filterBtns = document.querySelectorAll('.filter-btn');
  const artifactCards = document.querySelectorAll('.artifact-card');

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      const filter = btn.dataset.filter;

      artifactCards.forEach(card => {
        if (filter === 'all' || card.dataset.category === filter) {
          card.style.display = 'flex';
          card.style.opacity = '1';
        } else {
          card.style.display = 'none';
          card.style.opacity = '0';
        }
      });
    });
  });
}

/* ==========================================================================
   4. YOUTUBE VIDEO SHOWCASE & PLAYLIST PLAYER
   ========================================================================== */
function initYouTubePlayer() {
  const mainIframe = document.getElementById('main-youtube-player');
  const playlistItems = document.querySelectorAll('.playlist-item');
  const videoTitle = document.getElementById('active-video-title');

  if (!playlistItems.length) return;

  playlistItems.forEach(item => {
    item.addEventListener('click', (e) => {
      e.preventDefault();
      playlistItems.forEach(i => i.classList.remove('active'));
      item.classList.add('active');

      const videoId = item.dataset.videoId;
      const h5El = item.querySelector('h5');

      if (mainIframe && videoId) {
        mainIframe.src = `https://www.youtube.com/embed/${videoId}?autoplay=1&enablejsapi=1&rel=0`;
      }
      if (videoTitle && h5El) {
        videoTitle.innerHTML = h5El.innerHTML;
      }
    });
  });
}

/* ==========================================================================
   5. VIRTUAL 360 TOUR EXPLORER
   ========================================================================== */
const roomData = {
  paseban: {
    title: "Paseban Srimangkutabuana",
    desc: "Bangsal utama tempat Raja dan Pemuka Adat Sumedang Larang menerima tamu kehormatan.",
    bg: "linear-gradient(rgba(0,0,0,0.4), rgba(0,0,0,0.7)), url('assets/images/hero_palace.png')",
    hotspots: [
      { top: "45%", left: "30%", label: "Singgasana Prabu Geusan Ulun", info: "Singgasana ukir kayu jati berbalut emas murni." },
      { top: "60%", left: "70%", label: "Gamelan Sari Oneng Kuno", info: "Set gamelan bersejarah peninggalan Kerajaan Sumedang Larang." }
    ]
  },
  kabuyutan: {
    title: "Gedung Kereta & Pusaka",
    desc: "Ruang penyimpanan Mahkota Binokasih, Kereta Singa Barong, dan naskah kuno Sunda.",
    bg: "linear-gradient(rgba(0,0,0,0.4), rgba(0,0,0,0.7)), url('assets/images/kujang.png')",
    hotspots: [
      { top: "50%", left: "40%", label: "Mahkota Binokasih Sanghyang Pake", info: "Mahkota emas 24 karat peninggalan Pajajaran." }
    ]
  },
  taman: {
    title: "Taman Keraton Sumedang",
    desc: "Taman asri dengan kolam air alami dan saung tempat musyawarah pemuka adat.",
    bg: "linear-gradient(rgba(0,0,0,0.4), rgba(0,0,0,0.7)), url('assets/images/hero_palace.png')",
    hotspots: [
      { top: "65%", left: "50%", label: "Bale Sitinggil", info: "Paviliun tinggi tempat pengawasan dan pertunjukan budaya." }
    ]
  }
};

function initVirtualTour() {
  const roomBtns = document.querySelectorAll('.room-btn');
  const tourBox = document.getElementById('virtual-tour-box');
  const tourTitle = document.getElementById('tour-room-title');
  const tourDesc = document.getElementById('tour-room-desc');
  const hotspotContainer = document.getElementById('hotspot-container');

  function loadRoom(roomId) {
    const data = roomData[roomId];
    if (!data || !tourBox) return;

    tourBox.style.backgroundImage = data.bg;
    if (tourTitle) tourTitle.innerText = data.title;
    if (tourDesc) tourDesc.innerText = data.desc;

    // Clear and render hotspots
    if (hotspotContainer) {
      hotspotContainer.innerHTML = '';
      data.hotspots.forEach(hs => {
        const spot = document.createElement('div');
        spot.className = 'hotspot';
        spot.style.top = hs.top;
        spot.style.left = hs.left;
        spot.innerHTML = '<i class="fas fa-plus"></i>';
        spot.title = `${hs.label}: ${hs.info}`;
        spot.addEventListener('click', () => {
          alert(`📌 ${hs.label}\n\n${hs.info}`);
        });
        hotspotContainer.appendChild(spot);
      });
    }
  }

  roomBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      roomBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      loadRoom(btn.dataset.room);
    });
  });

  // Load default room
  loadRoom('paseban');
}

/* ==========================================================================
   6. DONASI & DUKUNGAN YAYASAN SYSTEM (LIVE AJAX BACK-END & TRACKING)
   ========================================================================== */
function initDonation() {
  const donationCards = document.querySelectorAll('.donation-preset-card');
  const donationInput = document.getElementById('donation-amount');
  const donationForm = document.getElementById('donation-form');
  const btnTrack = document.getElementById('btn-track-donation');
  const inputTrack = document.getElementById('track-code-input');
  const trackResultBox = document.getElementById('track-result-box');

  donationCards.forEach(card => {
    card.addEventListener('click', () => {
      donationCards.forEach(c => c.classList.remove('active'));
      card.classList.add('active');

      const amount = card.dataset.amount;
      if (donationInput) {
        donationInput.value = amount;
      }
    });
  });

  if (donationForm) {
    donationForm.addEventListener('submit', (e) => {
      e.preventDefault();

      const nameEl = document.getElementById('donor-name');
      const name = nameEl && nameEl.value.trim() ? nameEl.value.trim() : 'Dermawan';
      const contactEl = document.getElementById('donor-contact');
      const contact = contactEl && contactEl.value.trim() ? contactEl.value.trim() : '-';
      const amountEl = document.getElementById('donation-amount');
      const amount = amountEl ? (parseInt(amountEl.value) || 50000) : 50000;
      const proofFileEl = document.getElementById('proof-file');

      const formData = new FormData();
      formData.append('donor_name', name);
      formData.append('donor_contact', contact);
      formData.append('amount', amount);
      if (proofFileEl && proofFileEl.files && proofFileEl.files[0]) {
        formData.append('proof_file', proofFileEl.files[0]);
      }

      // Async submit to Back-End API
      fetch('api/submit_donation.php', {
        method: 'POST',
        body: formData
      })
      .then(res => res.json())
      .then(data => {
        if (data.status === 'success') {
          generateDonationReceipt(data.donor_name || name, data.amount || amount, data.donation_code);
          donationForm.reset();
        } else {
          alert('Gagal mengirim donasi: ' + (data.message || 'Error'));
        }
      })
      .catch(err => {
        alert('Terjadi kesalahan saat menghubungkan ke server.');
      });
    });
  }

  // Tracking function
  function doTracking() {
    if (!inputTrack || !trackResultBox) return;
    const code = inputTrack.value.trim();
    if (!code) {
      alert('Masukkan Kode Donasi Unik (contoh: DON-849201)');
      return;
    }

    trackResultBox.style.display = 'block';
    trackResultBox.innerHTML = '<div style="text-align:center; padding:1.5rem; color: var(--gold-light);"><i class="fas fa-spinner fa-spin fa-2x"></i><p style="margin-top:0.5rem;">Memeriksa data tracking donasi...</p></div>';

    fetch('api/track_donation.php?code=' + encodeURIComponent(code))
      .then(res => res.json())
      .then(data => {
        if (data.status !== 'success') {
          trackResultBox.innerHTML = `
            <div style="color: #E53E3E; text-align: center; padding: 1rem;">
              <i class="fas fa-exclamation-circle fa-2x"></i>
              <p style="margin-top: 0.5rem; font-weight: 600;">${data.message || 'Kode donasi tidak ditemukan'}</p>
            </div>`;
          return;
        }

        const d = data.data;
        const currentLang = (window.i18n && window.i18n.currentLang) ? window.i18n.currentLang : 'SU';

        let statusBadge = '';
        if (d.status === 'pending') {
          statusBadge = '<span class="badge" style="background:#D69E2E; color:#FFF; padding:0.4rem 0.9rem; border-radius:4px; font-size:0.85rem;"><i class="fas fa-clock"></i> Menunggu Verifikasi Struk</span>';
        } else if (d.status === 'verified') {
          statusBadge = '<span class="badge" style="background:#319795; color:#FFF; padding:0.4rem 0.9rem; border-radius:4px; font-size:0.85rem;"><i class="fas fa-check-circle"></i> Struk Terverifikasi</span>';
        } else if (d.status === 'allocated') {
          statusBadge = '<span class="badge" style="background:#38A169; color:#FFF; padding:0.4rem 0.9rem; border-radius:4px; font-size:0.85rem;"><i class="fas fa-shield-alt"></i> Dana Terverifikasi & Dialokasikan</span>';
        }

        let proofHtml = '';
        if (d.proof_file) {
          proofHtml = `<a href="${d.proof_file}" target="_blank" style="color: var(--gold-light); text-decoration: underline;"><i class="fas fa-paperclip"></i> Lihat Struk BRI</a>`;
        } else {
          proofHtml = `<span style="color: var(--text-muted);">(Tidak ada file)</span>`;
        }

        let allocHtml = '';
        if (d.allocation) {
          const projTitle = currentLang === 'ID' ? (d.allocation.project_title_id || d.allocation.project_title_su) : (d.allocation.project_title_su || d.allocation.project_title_id);
          const projDesc = currentLang === 'ID' ? (d.allocation.project_desc_id || d.allocation.project_desc_su) : (d.allocation.project_desc_su || d.allocation.project_desc_id);

          allocHtml = `
            <div style="margin-top: 1.5rem; padding-top: 1.5rem; border-top: 1px dashed var(--border-gold);">
              <div style="font-family: var(--font-royal); color: var(--gold-light); font-size: 0.85rem; letter-spacing: 1px; margin-bottom: 0.5rem;"><i class="fas fa-project-diagram"></i> TRANSPARANSI PENGGUNAAN DANA SAYA</div>
              <h4 style="font-family: var(--font-heading); font-size: 1.3rem; color: #FFF; margin: 0.3rem 0;">${projTitle}</h4>
              <p style="font-size: 0.9rem; color: var(--text-muted); line-height: 1.6;">${projDesc || ''}</p>
              <div style="display: flex; gap: 1.5rem; flex-wrap: wrap; margin-top: 1rem; font-size: 0.85rem; background: rgba(212,175,55,0.05); padding: 0.8rem 1rem; border-radius: var(--radius-sm);">
                <div><span style="color: var(--text-muted);">Kategori Proyek:</span> <strong style="color: var(--gold-light);">${d.allocation.project_category || '-'}</strong></div>
                <div><span style="color: var(--text-muted);">Tanggal Realisasi:</span> <strong style="color: #FFF;">${d.allocation.spent_date || '-'}</strong></div>
                <div><span style="color: var(--text-muted);">Anggaran Terpakai:</span> <strong style="color: #68D391;">Rp ${(d.allocation.amount_spent || 0).toLocaleString('id-ID')}</strong></div>
              </div>
            </div>`;
        } else {
          allocHtml = `
            <div style="margin-top: 1.5rem; padding-top: 1.5rem; border-top: 1px dashed var(--border-gold); text-align: center; color: var(--text-muted); font-size: 0.9rem;">
              <i class="fas fa-info-circle" style="color: var(--gold-light);"></i> Donasi Anda sudah tercatat dan sedang diproses pengurus Yayasan untuk dialokasikan ke proyek pelestarian budaya / wirausaha adat.
            </div>`;
        }

        trackResultBox.innerHTML = `
          <div style="display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; gap: 1rem; margin-bottom: 1rem;">
            <div>
              <span style="font-size: 0.8rem; color: var(--text-muted); letter-spacing: 1px;">KODE UNIK TRACKING:</span>
              <strong style="font-family: var(--font-royal); font-size: 1.5rem; color: var(--gold-light); display: block;">${d.donation_code}</strong>
            </div>
            <div>${statusBadge}</div>
          </div>

          <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(180px, 1fr)); gap: 1rem; font-size: 0.9rem; background: var(--bg-card); padding: 1.25rem; border-radius: var(--radius-sm); border: 1px solid var(--border-gold);">
            <div><span style="color: var(--text-muted); display: block; font-size: 0.8rem;">DONATUR:</span><strong>${d.donor_name}</strong></div>
            <div><span style="color: var(--text-muted); display: block; font-size: 0.8rem;">NOMINAL:</span><strong style="color: var(--gold-light);">Rp ${parseInt(d.amount).toLocaleString('id-ID')}</strong></div>
            <div><span style="color: var(--text-muted); display: block; font-size: 0.8rem;">TANGGAL TRANSFER:</span><strong>${d.created_at || '-'}</strong></div>
            <div><span style="color: var(--text-muted); display: block; font-size: 0.8rem;">STRUK TRANSFER:</span>${proofHtml}</div>
          </div>
          ${allocHtml}
        `;
      })
      .catch(err => {
        trackResultBox.innerHTML = `
          <div style="color: #E53E3E; text-align: center; padding: 1rem;">
            <i class="fas fa-exclamation-triangle fa-2x"></i>
            <p style="margin-top: 0.5rem;">Terjadi kesalahan sistem saat mengambil data tracking.</p>
          </div>`;
      });
  }

  if (btnTrack) {
    btnTrack.addEventListener('click', doTracking);
  }
  if (inputTrack) {
    inputTrack.addEventListener('keypress', (e) => {
      if (e.key === 'Enter') {
        e.preventDefault();
        doTracking();
      }
    });
  }
}

function generateDonationReceipt(name, amount, donationCode) {
  const modal = document.getElementById('donation-modal');
  const nameEl = document.getElementById('modal-donor-name');
  const amountEl = document.getElementById('modal-donor-amount');
  const codeEl = document.getElementById('modal-donation-code');

  if (nameEl) nameEl.innerText = name;
  if (amountEl) amountEl.innerText = `Rp ${parseInt(amount).toLocaleString('id-ID')}`;
  if (codeEl) codeEl.innerText = donationCode;

  if (modal) modal.classList.add('active');
}

/* ==========================================================================
   7. E-TICKETING SYSTEM (LIVE AJAX BACK-END)
   ========================================================================== */
function initTicketing() {
  const categorySelect = document.getElementById('ticket-category');
  const quantityInput = document.getElementById('ticket-quantity');
  const subtotalEl = document.getElementById('ticket-subtotal');
  const totalEl = document.getElementById('ticket-total');
  const bookingForm = document.getElementById('ticket-form');

  const prices = {
    wni: 25000,
    wna: 75000,
    pelajar: 15000,
    vvip: 150000
  };

  function updatePrice() {
    const cat = categorySelect ? categorySelect.value : 'wni';
    const qty = quantityInput ? parseInt(quantityInput.value) || 1 : 1;
    const unitPrice = prices[cat] || 25000;
    const total = unitPrice * qty;

    if (subtotalEl) subtotalEl.innerText = `Rp ${unitPrice.toLocaleString('id-ID')}`;
    if (totalEl) totalEl.innerText = `Rp ${total.toLocaleString('id-ID')}`;
  }

  if (categorySelect) categorySelect.addEventListener('change', updatePrice);
  if (quantityInput) quantityInput.addEventListener('input', updatePrice);

  if (bookingForm) {
    bookingForm.addEventListener('submit', (e) => {
      e.preventDefault();
      
      const name = document.getElementById('visitor-name').value;
      const email = document.getElementById('visitor-email').value;
      const date = document.getElementById('visit-date').value;
      const qty = quantityInput.value;
      const cat = categorySelect.options[categorySelect.selectedIndex].text;
      const totalText = totalEl.innerText;
      const totalNum = parseFloat(totalText.replace(/[^0-9]/g, '')) || 25000;

      const formData = new FormData();
      formData.append('visitor_name', name);
      formData.append('visitor_email', email);
      formData.append('visit_date', date);
      formData.append('category', cat);
      formData.append('quantity', qty);
      formData.append('total_price', totalNum);

      // Async submit to Back-End API
      fetch('api/submit_ticket.php', {
        method: 'POST',
        body: formData
      })
      .then(res => res.json())
      .then(data => {
        const ticketCode = data.ticket_code || ('KSL-' + Math.floor(100000 + Math.random() * 900000));
        generateETicketPass(name, date, qty, cat, ticketCode);
      })
      .catch(err => {
        const fallbackCode = 'KSL-' + Math.floor(100000 + Math.random() * 900000);
        generateETicketPass(name, date, qty, cat, fallbackCode);
      });
    });
  }
}

function generateETicketPass(name, date, qty, cat, ticketCode) {
  const modal = document.getElementById('ticket-modal');
  const nameEl = document.getElementById('modal-pass-name');
  const dateEl = document.getElementById('modal-pass-date');
  const qtyEl = document.getElementById('modal-pass-qty');
  const codeEl = document.getElementById('modal-pass-code');
  const qrContainer = document.getElementById('modal-qr-container');

  if (nameEl) nameEl.innerText = name;
  if (dateEl) dateEl.innerText = date;
  if (qtyEl) qtyEl.innerText = `${qty} Tiket (${cat})`;
  if (codeEl) codeEl.innerText = ticketCode;

  if (qrContainer) {
    qrContainer.innerHTML = `
      <svg width="140" height="140" viewBox="0 0 100 100" style="background:#FFF; padding:6px; border-radius:6px;">
        <rect x="5" y="5" width="25" height="25" fill="#071712"/>
        <rect x="10" y="10" width="15" height="15" fill="#FFF"/>
        <rect x="13" y="13" width="9" height="9" fill="#071712"/>

        <rect x="70" y="5" width="25" height="25" fill="#071712"/>
        <rect x="75" y="10" width="15" height="15" fill="#FFF"/>
        <rect x="78" y="13" width="9" height="9" fill="#071712"/>

        <rect x="5" y="70" width="25" height="25" fill="#071712"/>
        <rect x="10" y="75" width="15" height="15" fill="#FFF"/>
        <rect x="13" y="78" width="9" height="9" fill="#071712"/>

        <rect x="35" y="15" width="8" height="8" fill="#071712"/>
        <rect x="48" y="25" width="12" height="12" fill="#071712"/>
        <rect x="35" y="45" width="30" height="8" fill="#071712"/>
        <rect x="70" y="40" width="10" height="20" fill="#071712"/>
        <rect x="40" y="65" width="15" height="15" fill="#071712"/>
        <rect x="65" y="75" width="20" height="15" fill="#071712"/>
      </svg>
    `;
  }

  if (modal) modal.classList.add('active');
}

/* ==========================================================================
   8. KEWIRAUSAHAAN MODAL & INQUIRY
   ========================================================================== */
function initWirausahaModal() {
  document.querySelectorAll('.btn-order-product').forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      const card = btn.closest('.wirausaha-card');
      const title = card.querySelector('.wirausaha-title').innerText;
      const price = card.querySelector('.wirausaha-price').innerText;

      const message = `Wilujeng Sumping Admin Yayasan Pemuka Adat Kaprabuan Sumedang Larang,%0ASaya berminat memesan produk / pelatihan: *${title}* (${price}).%0AMohon informasi pemesanan.`;
      
      if (confirm(`📦 Pesanan Produk Kaprabuan:\n\nProduk: ${title}\nHarga: ${price}\n\nLanjutkan pemesanan ke Layanan Pelanggan Yayasan?`)) {
        window.open(`https://wa.me/6281234567890?text=${message}`, '_blank');
      }
    });
  });
}

/* ==========================================================================
   9. GENERAL MODALS
   ========================================================================== */
function initModals() {
  document.querySelectorAll('.modal-close').forEach(btn => {
    btn.addEventListener('click', () => {
      btn.closest('.modal-backdrop').classList.remove('active');
    });
  });

  // Artifact detail viewer (Card / Image / Title / Button click)
  document.querySelectorAll('.artifact-card').forEach(card => {
    const imgWrap = card.querySelector('.artifact-img-wrap');
    const titleElem = card.querySelector('.artifact-title');
    const detailBtn = card.querySelector('.btn-artifact-detail');
    
    if (imgWrap) imgWrap.style.cursor = 'pointer';
    if (titleElem) titleElem.style.cursor = 'pointer';

    const openArtifactModal = (e) => {
      // If user clicked an external article link inside the card, allow default navigation
      if (e.target.closest('a') && !e.target.closest('.btn-artifact-detail')) {
        return;
      }
      e.preventDefault();

      const title = card.querySelector('.artifact-title').innerText;
      
      // Determine active language full description
      const descSu = card.getAttribute('data-desc-su');
      const descId = card.getAttribute('data-desc-id');
      const isId = document.body.classList.contains('lang-id');
      
      let desc = '';
      if (isId && descId) {
        desc = descId;
      } else if (descSu) {
        desc = descSu;
      } else {
        desc = card.querySelector('.artifact-desc').innerText;
      }

      const btn = card.querySelector('.btn-artifact-detail');
      const imgSrc = card.querySelector('img') ? card.querySelector('img').src : '';
      const imageSource = btn ? (btn.dataset.imageSource || 'Museum Prabu Geusan Ulun') : 'Museum Prabu Geusan Ulun';
      const articleSource = btn ? (btn.dataset.articleSource || '') : '';

      const modal = document.getElementById('artifact-modal');
      if (modal) {
        document.getElementById('art-modal-title').innerText = title;
        document.getElementById('art-modal-desc').innerText = desc;
        document.getElementById('art-modal-img').src = imgSrc;
        
        const imgSourceElem = document.getElementById('art-modal-img-source');
        if (imgSourceElem) imgSourceElem.innerText = imageSource;

        const articleWrapElem = document.getElementById('art-modal-article-wrap');
        const articleLinkElem = document.getElementById('art-modal-article-link');
        if (articleLinkElem) {
          if (articleSource && articleSource.trim() !== '') {
            articleLinkElem.href = articleSource;
            if (articleWrapElem) articleWrapElem.style.display = 'block';
          } else {
            if (articleWrapElem) articleWrapElem.style.display = 'none';
          }
        }

        modal.classList.add('active');
      }
    };

    if (detailBtn) detailBtn.addEventListener('click', openArtifactModal);
    if (imgWrap) imgWrap.addEventListener('click', openArtifactModal);
    if (titleElem) titleElem.addEventListener('click', openArtifactModal);
  });
}

/* ==========================================================================
   10. HERO BACKGROUND SLIDER
   ========================================================================== */
function initHeroSlider() {
  const bgSlides = document.querySelectorAll('.hero-bg-slide');
  const textSlides = document.querySelectorAll('.hero-text-slide');
  const dots = document.querySelectorAll('.hero-dot');
  const prevBtn = document.getElementById('hero-prev-btn');
  const nextBtn = document.getElementById('hero-next-btn');

  if (bgSlides.length <= 1) return;

  let currentIndex = 0;
  let sliderInterval = null;

  function showSlide(index) {
    if (index < 0) index = bgSlides.length - 1;
    if (index >= bgSlides.length) index = 0;

    currentIndex = index;

    bgSlides.forEach((slide, idx) => {
      slide.classList.toggle('active', idx === currentIndex);
    });

    textSlides.forEach((slide, idx) => {
      slide.classList.toggle('active', idx === currentIndex);
    });

    dots.forEach((dot, idx) => {
      dot.classList.toggle('active', idx === currentIndex);
    });
  }

  function startAutoSlide() {
    stopAutoSlide();
    sliderInterval = setInterval(() => {
      showSlide(currentIndex + 1);
    }, 5000);
  }

  function stopAutoSlide() {
    if (sliderInterval) clearInterval(sliderInterval);
  }

  if (prevBtn) {
    prevBtn.addEventListener('click', () => {
      showSlide(currentIndex - 1);
      startAutoSlide();
    });
  }

  if (nextBtn) {
    nextBtn.addEventListener('click', () => {
      showSlide(currentIndex + 1);
      startAutoSlide();
    });
  }

  dots.forEach(dot => {
    dot.addEventListener('click', () => {
      const targetSlide = parseInt(dot.dataset.slide, 10);
      showSlide(targetSlide);
      startAutoSlide();
    });
  });

  startAutoSlide();
}

/* ==========================================================================
   11. WARTA SUNDA & BERITA INTERACTIVE READER & FILTER
   ========================================================================== */
function initWartaReader() {
  const filterBtns = document.querySelectorAll('.warta-filter-btn');
  const wartaCards = document.querySelectorAll('.warta-card');
  const readBtns = document.querySelectorAll('.btn-read-warta');
  const modal = document.getElementById('warta-modal');
  const closeBtn = document.getElementById('close-warta-modal');
  const closeBtnBottom = document.getElementById('btn-close-warta');

  // 1. Category Filtering
  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      filterBtns.forEach(b => {
        b.classList.remove('active');
        b.style.background = 'rgba(255,255,255,0.05)';
        b.style.color = 'var(--text-main)';
        b.style.fontWeight = '500';
      });

      btn.classList.add('active');
      btn.style.background = 'var(--gold-primary)';
      btn.style.color = '#071712';
      btn.style.fontWeight = '600';

      const filter = btn.dataset.filter;

      wartaCards.forEach(card => {
        if (filter === 'all' || card.dataset.category === filter) {
          card.style.display = 'flex';
          card.style.opacity = '1';
        } else {
          card.style.display = 'none';
          card.style.opacity = '0';
        }
      });
    });
  });

  // 2. Reading Modal Handling
  if (modal) {
    const modalImg = document.getElementById('modal-warta-img');
    const modalCat = document.getElementById('modal-warta-category');
    const modalDate = document.getElementById('modal-warta-date');
    const modalAuthor = document.getElementById('modal-warta-author');
    const modalSource = document.getElementById('modal-warta-source');
    const modalTitle = document.getElementById('modal-warta-title');
    const modalBody = document.getElementById('modal-warta-body');
    const shareWa = document.getElementById('share-wa');
    const shareFb = document.getElementById('share-fb');

    wartaCards.forEach(card => {
      const btn = card.querySelector('.btn-read-warta');
      const imgWrap = card.querySelector('.warta-img-wrap');
      const titleEl = card.querySelector('.warta-title');

      const openWarta = (e) => {
        if (e) e.preventDefault();
        if (!btn) return;

        const lang = (localStorage.getItem('kadatuan_lang') || 'SU').toUpperCase();
        const isSu = lang === 'SU';

        const title = isSu ? (btn.dataset.titleSu || btn.dataset.titleId) : (btn.dataset.titleId || btn.dataset.titleSu);
        const category = isSu ? (btn.dataset.categorySu || btn.dataset.categoryId) : (btn.dataset.categoryId || btn.dataset.categorySu);
        
        // Retrieve formatted content from hidden container if present, else fallback to dataset
        const suDiv = card.querySelector('.warta-full-content-su');
        const idDiv = card.querySelector('.warta-full-content-id');
        let content = '';
        if (isSu && suDiv && suDiv.innerHTML.trim() !== '') {
          content = suDiv.innerHTML;
        } else if (!isSu && idDiv && idDiv.innerHTML.trim() !== '') {
          content = idDiv.innerHTML;
        } else if (isSu) {
          content = btn.dataset.contentSu || btn.dataset.contentId || '';
        } else {
          content = btn.dataset.contentId || btn.dataset.contentSu || '';
        }

        const date = btn.dataset.date || '';
        const author = btn.dataset.author || '';
        const source = btn.dataset.source || '';
        const image = btn.dataset.image || 'assets/images/hero_palace.png';

        if (modalImg) modalImg.src = image;
        if (modalCat) modalCat.innerText = category;
        if (modalDate) modalDate.innerText = date;
        if (modalAuthor) modalAuthor.innerText = author;
        if (modalSource) modalSource.innerText = source;
        if (modalTitle) modalTitle.innerText = title;
        if (modalBody) modalBody.innerHTML = content;

        // Video Handling
        const videoUrl = (btn.dataset.video || '').trim();
        const videoWrap = document.getElementById('modal-warta-video-wrap');
        const videoBox = document.getElementById('modal-warta-video-box');

        if (videoBox) videoBox.innerHTML = '';
        if (videoUrl && videoWrap && videoBox) {
          if (videoUrl.includes('youtube.com') || videoUrl.includes('youtu.be')) {
            const regExp = /(?:youtu\.be\/|youtube\.com\/(?:embed\/|v\/|watch\?v=|watch\?.+&v=))([\w-]{11})/;
            const match = videoUrl.match(regExp);
            if (match && match[1]) {
              videoBox.innerHTML = `<div style="position: relative; padding-bottom: 56.25%; height: 0;"><iframe src="https://www.youtube.com/embed/${match[1]}?autoplay=0&rel=0" style="position: absolute; top:0; left:0; width:100%; height:100%; border:none;" allowfullscreen></iframe></div>`;
            } else {
              videoBox.innerHTML = `<div style="position: relative; padding-bottom: 56.25%; height: 0;"><iframe src="${videoUrl}" style="position: absolute; top:0; left:0; width:100%; height:100%; border:none;" allowfullscreen></iframe></div>`;
            }
          } else {
            videoBox.innerHTML = `<video controls src="${videoUrl}" style="width: 100%; max-height: 420px; border-radius: 6px;"></video>`;
          }
          videoWrap.style.display = 'block';
        } else if (videoWrap) {
          videoWrap.style.display = 'none';
        }

        // Multi-Photo Gallery Handling
        const galleryWrap = document.getElementById('modal-warta-gallery-wrap');
        const galleryGrid = document.getElementById('modal-warta-gallery-grid');
        const galleryCount = document.getElementById('modal-warta-gallery-count');
        let galleryData = [];
        try {
          galleryData = JSON.parse(btn.dataset.gallery || '[]');
        } catch (err) {
          galleryData = [];
        }

        if (galleryGrid) galleryGrid.innerHTML = '';
        if (Array.isArray(galleryData) && galleryData.length > 0 && galleryWrap && galleryGrid) {
          const allPhotos = [image, ...galleryData.filter(x => x !== image)];
          if (galleryCount) galleryCount.innerText = `(${allPhotos.length} Foto)`;

          allPhotos.forEach(photoSrc => {
            const thumb = document.createElement('div');
            thumb.style.cssText = 'position: relative; height: 80px; border-radius: 6px; overflow: hidden; border: 2px solid ' + (photoSrc === image ? 'var(--gold-primary)' : 'rgba(212,175,55,0.3)') + '; cursor: pointer; transition: transform 0.2s;';
            thumb.innerHTML = `<img src="${photoSrc}" style="width: 100%; height: 100%; object-fit: cover;" onerror="this.src='assets/images/hero_palace.png';">`;
            
            thumb.addEventListener('mouseenter', () => { thumb.style.transform = 'scale(1.05)'; });
            thumb.addEventListener('mouseleave', () => { thumb.style.transform = 'scale(1)'; });
            thumb.addEventListener('click', () => {
              if (modalImg) {
                modalImg.style.opacity = '0.3';
                setTimeout(() => {
                  modalImg.src = photoSrc;
                  modalImg.style.opacity = '1';
                }, 150);
              }
              Array.from(galleryGrid.children).forEach(c => {
                c.style.borderColor = 'rgba(212,175,55,0.3)';
              });
              thumb.style.borderColor = 'var(--gold-primary)';
            });

            galleryGrid.appendChild(thumb);
          });
          galleryWrap.style.display = 'block';
        } else if (galleryWrap) {
          galleryWrap.style.display = 'none';
        }

        // Share URLs
        const currentUrl = window.location.href.split('#')[0] + '#warta';
        if (shareWa) {
          shareWa.href = `https://api.whatsapp.com/send?text=${encodeURIComponent(title + ' - ' + currentUrl)}`;
        }
        if (shareFb) {
          shareFb.href = `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(currentUrl)}`;
        }

        modal.classList.add('active');
        modal.style.display = 'block';
        modal.style.opacity = '1';
        modal.style.pointerEvents = 'auto';
        document.body.style.overflow = 'hidden';
      };

      if (btn) btn.addEventListener('click', openWarta);
      if (imgWrap) imgWrap.addEventListener('click', openWarta);
      if (titleEl) titleEl.addEventListener('click', openWarta);
    });

    const closeModal = () => {
      modal.classList.remove('active');
      modal.style.display = 'none';
      modal.style.opacity = '0';
      modal.style.pointerEvents = 'none';
      document.body.style.overflow = 'auto';
      // Stop any playing video
      const videoBox = document.getElementById('modal-warta-video-box');
      if (videoBox) videoBox.innerHTML = '';
    };

    if (closeBtn) closeBtn.addEventListener('click', closeModal);
    if (closeBtnBottom) closeBtnBottom.addEventListener('click', closeModal);

    modal.addEventListener('click', (e) => {
      if (e.target === modal) {
        closeModal();
      }
    });

    // Close on Escape key
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && (modal.classList.contains('active') || modal.style.display === 'block')) {
        closeModal();
      }
    });
  }
}

/* ==========================================================================
   12. GALERI KABUYUTAN & WARTA UNIFIED SUB-TABS CONTROLLER
   ========================================================================== */
function initKabuyutanTabs() {
  const tabs = document.querySelectorAll('.kabuyutan-tab-btn');
  const artefakBlock = document.getElementById('kabuyutan-artefak-block');
  const wartaBlock = document.getElementById('kabuyutan-warta-block');
  const divider = document.getElementById('kabuyutan-divider');

  if (!tabs.length || !artefakBlock || !wartaBlock) return;

  function switchTab(target) {
    tabs.forEach(t => {
      if (t.dataset.target === target) {
        t.classList.add('active');
        t.style.background = 'var(--gold-primary)';
        t.style.color = '#071712';
        t.style.fontWeight = '700';
        t.style.boxShadow = '0 4px 14px rgba(212,175,55,0.3)';
      } else {
        t.classList.remove('active');
        t.style.background = 'rgba(255,255,255,0.06)';
        t.style.color = 'var(--text-main)';
        t.style.fontWeight = '600';
        t.style.boxShadow = 'none';
      }
    });

    if (target === 'all') {
      artefakBlock.style.display = 'block';
      wartaBlock.style.display = 'block';
      if (divider) divider.style.display = 'block';
    } else if (target === 'artefak') {
      artefakBlock.style.display = 'block';
      wartaBlock.style.display = 'none';
      if (divider) divider.style.display = 'none';
    } else if (target === 'warta') {
      artefakBlock.style.display = 'none';
      wartaBlock.style.display = 'block';
      if (divider) divider.style.display = 'none';
    }
  }

  tabs.forEach(tab => {
    tab.addEventListener('click', () => {
      switchTab(tab.dataset.target);
    });
  });

  // Handle URL hash navigation (e.g. from navbar or footer)
  function handleHash() {
    const hash = window.location.hash;
    if (hash === '#warta') {
      switchTab('warta');
      const elem = document.getElementById('kabuyutan-warta-block');
      if (elem) elem.scrollIntoView({ behavior: 'smooth' });
    } else if (hash === '#artefak' || hash === '#kabuyutan') {
      switchTab('artefak');
      const elem = document.getElementById('artefak');
      if (elem) elem.scrollIntoView({ behavior: 'smooth' });
    }
  }

  window.addEventListener('hashchange', handleHash);

  // Check hash on page load
  if (window.location.hash === '#warta') {
    switchTab('warta');
  } else if (window.location.hash === '#artefak' || window.location.hash === '#kabuyutan') {
    switchTab('all');
  }
}

/* ==========================================================================
   13. SITE ADVERTISEMENT / EVENT POPUP MODAL
   ========================================================================== */
function initSitePopup() {
  const popup = document.getElementById('site-event-popup');
  if (!popup) return;

  const closeBtn = document.getElementById('btn-close-site-popup');
  const dismissBtn = document.getElementById('btn-dismiss-site-popup');
  const popupId = popup.dataset.popupId || '1';
  const showOnce = popup.dataset.showOnce === '1';

  // Check sessionStorage if set to show once per session
  const storageKey = 'kaprabuan_popup_dismissed_' + popupId;
  if (showOnce && sessionStorage.getItem(storageKey)) {
    return;
  }

  // Smooth entrance (500ms after load)
  setTimeout(() => {
    popup.style.display = 'flex';
    void popup.offsetWidth; // Force CSS reflow
    popup.classList.add('active');
    document.body.style.overflow = 'hidden';
  }, 500);

  const closePopup = () => {
    popup.classList.remove('active');
    document.body.style.overflow = 'auto';
    setTimeout(() => {
      popup.style.display = 'none';
    }, 350);

    if (showOnce) {
      sessionStorage.setItem(storageKey, 'true');
    }
  };

  if (closeBtn) closeBtn.addEventListener('click', closePopup);
  if (dismissBtn) dismissBtn.addEventListener('click', closePopup);

  popup.addEventListener('click', (e) => {
    if (e.target === popup) {
      closePopup();
    }
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && popup.classList.contains('active')) {
      closePopup();
    }
  });
}


/* ==========================================================================
   14. VISITOR CONTENT SUBMISSION & MODAL
   ========================================================================== */
function initContentSubmission() {
  const modal = document.getElementById('modal-submit-content');
  if (!modal) return;

  const openBtns = [
    document.getElementById('btn-open-submit-modal'),
    document.getElementById('btn-cta-submit-banner')
  ].filter(Boolean);

  const closeBtn = document.getElementById('btn-close-submit-modal');
  const form = document.getElementById('form-visitor-submit');
  const formView = document.getElementById('submit-form-view');
  const successView = document.getElementById('submit-success-view');
  const errorBanner = document.getElementById('submit-error-banner');
  const categorySelect = document.getElementById('submit-target-category');
  const subCategoryInput = document.getElementById('submit-sub-category');
  const fileInput = document.getElementById('submit-image-file');
  const dropzone = document.getElementById('dropzone-visitor-submit');
  const previewWrap = document.getElementById('submit-image-preview-wrap');
  const previewImg = document.getElementById('submit-image-preview');
  const removePreviewBtn = document.getElementById('btn-remove-preview');
  const dropzoneText = document.getElementById('dropzone-text');
  const copyBtn = document.getElementById('btn-copy-tracking-code');
  const trackNowBtn = document.getElementById('btn-track-now');
  const submitBtn = document.getElementById('btn-submit-action');

  // SLIDE PUZZLE CAPTCHA ELEMENTS
  const bgCanvas = document.getElementById('visitorCaptchaBg');
  const pieceCanvas = document.getElementById('visitorCaptchaPiece');
  const sliderTrack = document.getElementById('visitorSliderTrack');
  const sliderBtn = document.getElementById('visitorSliderBtn');
  const sliderBar = document.getElementById('visitorSliderBar');
  const sliderText = document.getElementById('visitorSliderText');
  const sliderIcon = document.getElementById('visitorSliderIcon');
  const captchaVerified = document.getElementById('visitorCaptchaVerified');
  const refreshBtn = document.getElementById('visitorCaptchaRefresh');

  let bgCtx = bgCanvas ? bgCanvas.getContext('2d') : null;
  let pieceCtx = pieceCanvas ? pieceCanvas.getContext('2d') : null;
  const width = 320;
  const height = 140;
  const pieceSize = 42;
  const maxSlider = width - 44; // 276px

  let targetX = 130;
  let targetY = 40;
  let isVerified = false;
  let isDragging = false;
  let startMouseX = 0;
  let startSliderPos = 0;

  const bgImages = [
    'assets/images/hero_palace.png',
    'assets/images/kujang.png',
    'assets/images/logo_kaprabuan.png'
  ];

  let captchaImg = new Image();

  function drawPuzzlePath(ctx, x, y) {
    const r = 6;
    ctx.beginPath();
    ctx.moveTo(x, y);
    // Top edge with circular puzzle tab
    ctx.lineTo(x + pieceSize / 2 - r, y);
    ctx.arc(x + pieceSize / 2, y - r, r, 0.7 * Math.PI, 2.3 * Math.PI, false);
    ctx.lineTo(x + pieceSize, y);
    // Right edge
    ctx.lineTo(x + pieceSize, y + pieceSize);
    // Bottom edge
    ctx.lineTo(x, y + pieceSize);
    // Left edge
    ctx.closePath();
  }

  function setSliderPos(x) {
    x = Math.max(0, Math.min(x, maxSlider));
    if (sliderBtn) sliderBtn.style.left = x + 'px';
    if (sliderBar) sliderBar.style.width = (x + 22) + 'px';
    if (pieceCanvas && !isVerified) {
      pieceCanvas.style.transform = `translateX(${x}px)`;
    }
  }

  function renderCaptcha() {
    if (!bgCtx || !pieceCtx) return;
    bgCtx.clearRect(0, 0, width, height);
    pieceCtx.clearRect(0, 0, width, height);

    // Draw background image
    try {
      bgCtx.drawImage(captchaImg, 0, 0, width, height);
    } catch (e) {
      bgCtx.fillStyle = '#0E261E';
      bgCtx.fillRect(0, 0, width, height);
    }

    // Cutout hole
    bgCtx.save();
    drawPuzzlePath(bgCtx, targetX, targetY);
    bgCtx.fillStyle = 'rgba(0, 0, 0, 0.75)';
    bgCtx.fill();
    bgCtx.strokeStyle = 'rgba(245, 215, 127, 0.85)';
    bgCtx.lineWidth = 2;
    bgCtx.stroke();
    bgCtx.restore();

    // Puzzle piece slice
    pieceCtx.save();
    drawPuzzlePath(pieceCtx, 10, targetY);
    pieceCtx.clip();
    try {
      pieceCtx.drawImage(captchaImg, 0, 0, width, height);
    } catch (e) {
      pieceCtx.fillStyle = '#D4AF37';
      pieceCtx.fillRect(0, 0, width, height);
    }
    pieceCtx.restore();

    // Puzzle piece outline
    pieceCtx.save();
    drawPuzzlePath(pieceCtx, 10, targetY);
    pieceCtx.strokeStyle = '#F5D77F';
    pieceCtx.lineWidth = 2.5;
    pieceCtx.shadowColor = 'rgba(0,0,0,0.8)';
    pieceCtx.shadowBlur = 6;
    pieceCtx.stroke();
    pieceCtx.restore();
  }

  function initVisitorCaptcha() {
    if (!bgCanvas || !pieceCanvas || !sliderTrack) return;
    isVerified = false;
    if (captchaVerified) captchaVerified.value = "0";
    if (submitBtn) submitBtn.disabled = true;

    sliderTrack.classList.remove('success');
    const isId = document.body.classList.contains('lang-id');
    if (sliderText) {
      sliderText.textContent = isId ? "Geser untuk mencocokkan gambar ➔" : "Geser pikeun nyocogkeun gambar ➔";
    }
    if (sliderIcon) sliderIcon.className = "fas fa-arrow-right";
    setSliderPos(0);

    targetX = Math.floor(Math.random() * (220 - 90 + 1)) + 90;
    targetY = Math.floor(Math.random() * (65 - 20 + 1)) + 20;

    const randomImg = bgImages[Math.floor(Math.random() * bgImages.length)];
    captchaImg = new Image();
    captchaImg.crossOrigin = "anonymous";
    captchaImg.onload = () => {
      renderCaptcha();
    };
    captchaImg.onerror = () => {
      renderCaptcha();
    };
    captchaImg.src = randomImg;
  }

  function onCaptchaStart(e) {
    if (isVerified) return;
    isDragging = true;
    startMouseX = e.type.includes('touch') ? e.touches[0].clientX : e.clientX;
    startSliderPos = parseFloat(sliderBtn.style.left) || 0;
    if (sliderBtn) sliderBtn.style.transition = 'none';
    if (sliderBar) sliderBar.style.transition = 'none';
    if (pieceCanvas) pieceCanvas.style.transition = 'none';
  }

  function onCaptchaMove(e) {
    if (!isDragging || isVerified) return;
    if (e.cancelable && e.type.includes('touch')) e.preventDefault();
    const currentMouseX = e.type.includes('touch') ? e.touches[0].clientX : e.clientX;
    const deltaX = currentMouseX - startMouseX;
    setSliderPos(startSliderPos + deltaX);
  }

  function onCaptchaEnd() {
    if (!isDragging || isVerified) return;
    isDragging = false;
    if (sliderBtn) sliderBtn.style.transition = 'left 0.2s ease';
    if (sliderBar) sliderBar.style.transition = 'width 0.2s ease';
    if (pieceCanvas) pieceCanvas.style.transition = 'transform 0.2s ease';

    const currentPos = parseFloat(sliderBtn.style.left) || 0;
    const pieceActualX = 10 + currentPos;
    const diff = Math.abs(pieceActualX - targetX);
    const isId = document.body.classList.contains('lang-id');

    if (diff <= 7) {
      // MATCH SUCCESS
      isVerified = true;
      if (captchaVerified) captchaVerified.value = "1";
      if (submitBtn) submitBtn.disabled = false;

      sliderTrack.classList.add('success');
      if (sliderText) sliderText.textContent = isId ? "Verifikasi Berhasil! ✓" : "Verifikasi Hasil! ✓";
      if (sliderIcon) sliderIcon.className = "fas fa-check";
      setSliderPos(targetX - 10);
    } else {
      // FAIL MATCH - RESET
      setSliderPos(0);
      if (sliderText) sliderText.textContent = isId ? "Verifikasi Gagal, coba lagi ➔" : "Verifikasi Teu Cocog, cobian deui ➔";
      setTimeout(() => {
        if (!isVerified && sliderText) {
          sliderText.textContent = isId ? "Geser untuk mencocokkan gambar ➔" : "Geser pikeun nyocogkeun gambar ➔";
        }
      }, 1200);
    }
  }

  if (sliderBtn) {
    sliderBtn.addEventListener('mousedown', onCaptchaStart);
    sliderBtn.addEventListener('touchstart', onCaptchaStart, { passive: true });
  }
  window.addEventListener('mousemove', onCaptchaMove);
  window.addEventListener('touchmove', onCaptchaMove, { passive: false });
  window.addEventListener('mouseup', onCaptchaEnd);
  window.addEventListener('touchend', onCaptchaEnd);

  if (refreshBtn) {
    refreshBtn.addEventListener('click', initVisitorCaptcha);
  }

  const openModal = () => {
    formView.style.display = 'block';
    successView.style.display = 'none';
    if (errorBanner) errorBanner.style.display = 'none';
    modal.classList.add('active');
    document.body.style.overflow = 'hidden';
    initVisitorCaptcha();
  };

  const closeModal = () => {
    modal.classList.remove('active');
    document.body.style.overflow = '';
  };

  openBtns.forEach(btn => btn.addEventListener('click', openModal));
  if (closeBtn) closeBtn.addEventListener('click', closeModal);
  modal.addEventListener('click', (e) => {
    if (e.target === modal) closeModal();
  });

  // Dynamic Category Placeholder / Hint
  if (categorySelect && subCategoryInput) {
    categorySelect.addEventListener('change', () => {
      const val = categorySelect.value;
      if (val === 'warta') {
        subCategoryInput.placeholder = 'Contoh: Upacara Adat, Pagelaran Budaya, Kagiatan Pangurus';
      } else if (val === 'artefak') {
        subCategoryInput.placeholder = 'Contoh: Keris, Tombak, Busana Adat, Naskah Kuno Lontar';
      } else if (val === 'video') {
        subCategoryInput.placeholder = 'Contoh: Kasenian Tari, Wayang Golek, Sejarah Karaton';
      } else if (val === 'wirausaha') {
        subCategoryInput.placeholder = 'Contoh: Kuliner Tradisional, Batik Sumedang, Karajinan Tangan';
      }
    });
  }

  // File Dropzone Handling
  if (dropzone && fileInput) {
    dropzone.addEventListener('click', () => fileInput.click());

    ['dragenter', 'dragover'].forEach(eventName => {
      dropzone.addEventListener(eventName, (e) => {
        e.preventDefault();
        dropzone.classList.add('dragover');
      });
    });

    ['dragleave', 'drop'].forEach(eventName => {
      dropzone.addEventListener(eventName, (e) => {
        e.preventDefault();
        dropzone.classList.remove('dragover');
      });
    });

    dropzone.addEventListener('drop', (e) => {
      if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
        fileInput.files = e.dataTransfer.files;
        handleFilePreview(e.dataTransfer.files[0]);
      }
    });

    fileInput.addEventListener('change', () => {
      if (fileInput.files && fileInput.files.length > 0) {
        handleFilePreview(fileInput.files[0]);
      }
    });
  }

  function handleFilePreview(file) {
    if (!file) return;
    if (!file.type.match('image.*')) {
      alert('Punten pilih berkas gambar (JPG, PNG, WEBP)');
      return;
    }
    const reader = new FileReader();
    reader.onload = (e) => {
      if (previewImg) previewImg.src = e.target.result;
      if (previewWrap) previewWrap.style.display = 'inline-block';
      if (dropzoneText) dropzoneText.innerHTML = '<strong style=\"color: var(--gold-light);\">' + file.name + '</strong>';
    };
    reader.readAsDataURL(file);
  }

  if (removePreviewBtn && fileInput) {
    removePreviewBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      fileInput.value = '';
      if (previewWrap) previewWrap.style.display = 'none';
      if (previewImg) previewImg.src = '';
      if (dropzoneText) dropzoneText.innerText = 'Pencét atanapi gusur poto ka dieu pikeun unggah';
    });
  }

  // Form Submit Execution
  if (form) {
    form.addEventListener('submit', async (e) => {
      e.preventDefault();
      const originalText = submitBtn ? submitBtn.innerHTML : '';

      if (!isVerified || (captchaVerified && captchaVerified.value !== '1')) {
        if (errorBanner) {
          const isId = document.body.classList.contains('lang-id');
          errorBanner.innerText = isId ? 'Harap selesaikan verifikasi geser gambar (CAPTCHA) terlebih dahulu.' : 'Punten lereskeun verifikasi kaamanan (geser gambar) heula sateuacan ngintunkeun kontén.';
          errorBanner.style.display = 'block';
        }
        return;
      }

      if (errorBanner) errorBanner.style.display = 'none';
      if (submitBtn) {
        submitBtn.disabled = true;
        submitBtn.innerHTML = '<i class=\"fas fa-spinner fa-spin\"></i> Nuju ngunggah & ngintun...';
      }

      try {
        const formData = new FormData(form);
        const res = await fetch('api/submit_content.php', {
          method: 'POST',
          body: formData
        });
        const data = await res.json();

        if (data.status === 'success') {
          form.reset();
          if (previewWrap) previewWrap.style.display = 'none';
          if (dropzoneText) dropzoneText.innerText = 'Pencét atanapi gusur poto ka dieu pikeun unggah';
          initVisitorCaptcha(); // reset captcha for next usage

          formView.style.display = 'none';
          successView.style.display = 'block';

          const codeDisplay = document.getElementById('submit-tracking-code-display');
          if (codeDisplay) codeDisplay.innerText = data.submission_code;

          const msgDisplay = document.getElementById('submit-success-msg');
          if (msgDisplay) {
            msgDisplay.innerText = document.body.classList.contains('lang-id') ? data.message_id : data.message_su;
          }

          // Handle Copy Code
          if (copyBtn) {
            copyBtn.onclick = () => {
              navigator.clipboard.writeText(data.submission_code);
              copyBtn.innerHTML = '<i class=\"fas fa-check\"></i> Parantos Disalin!';
              setTimeout(() => {
                copyBtn.innerHTML = '<i class=\"fas fa-copy\"></i> Salin Kode';
              }, 2500);
            };
          }

          // Handle Track Now
          if (trackNowBtn) {
            trackNowBtn.onclick = () => {
              closeModal();
              const trackModal = document.getElementById('modal-track-content');
              const trackInput = document.getElementById('track-query-input');
              const trackForm = document.getElementById('form-visitor-track');
              if (trackModal && trackInput) {
                trackInput.value = data.submission_code;
                trackModal.classList.add('active');
                document.body.style.overflow = 'hidden';
                if (trackForm) {
                  trackForm.dispatchEvent(new Event('submit'));
                }
              }
            };
          }
        } else {
          if (errorBanner) {
            errorBanner.innerText = data.message || 'Gagal ngintunkeun kontén. Punten parios deui data anjeun.';
            errorBanner.style.display = 'block';
          }
        }
      } catch (err) {
        if (errorBanner) {
          errorBanner.innerText = 'Aya kasalahan jaringan atanapi server. Punten cobian deui.';
          errorBanner.style.display = 'block';
        }
      } finally {
        if (submitBtn) {
          submitBtn.disabled = !isVerified;
          submitBtn.innerHTML = originalText;
        }
      }
    });
  }

  // Wire close buttons inside success view
  document.querySelectorAll('#modal-submit-content .modal-close-btn').forEach(b => {
    b.addEventListener('click', closeModal);
  });
}

/* ==========================================================================
   15. VISITOR CONTENT TRACKING & STATUS
   ========================================================================== */
function initContentTracking() {
  const modal = document.getElementById('modal-track-content');
  if (!modal) return;

  const openBtns = [
    document.getElementById('btn-open-track-modal'),
    document.getElementById('btn-cta-track-banner')
  ].filter(Boolean);

  const closeBtn = document.getElementById('btn-close-track-modal');
  const form = document.getElementById('form-visitor-track');
  const input = document.getElementById('track-query-input');
  const resultBox = document.getElementById('track-result-box');
  const submitBtn = document.getElementById('btn-track-submit');

  const openModal = () => {
    modal.classList.add('active');
    document.body.style.overflow = 'hidden';
    if (input) input.focus();
  };

  const closeModal = () => {
    modal.classList.remove('active');
    document.body.style.overflow = '';
  };

  openBtns.forEach(btn => btn.addEventListener('click', openModal));
  if (closeBtn) closeBtn.addEventListener('click', closeModal);
  modal.addEventListener('click', (e) => {
    if (e.target === modal) closeModal();
  });

  if (form && input && resultBox) {
    form.addEventListener('submit', async (e) => {
      e.preventDefault();
      const q = input.value.trim();
      if (!q) return;

      const originalBtnText = submitBtn ? submitBtn.innerHTML : '';
      if (submitBtn) {
        submitBtn.disabled = true;
        submitBtn.innerHTML = '<i class=\"fas fa-spinner fa-spin\"></i>';
      }

      resultBox.style.display = 'block';
      resultBox.innerHTML = '<div style=\"text-align: center; padding: 1.5rem; color: var(--text-muted);\"><i class=\"fas fa-spinner fa-spin\"></i> Nuju milari data status...</div>';

      try {
        const isPhone = /^[0-9+ -]{6,20}$/.test(q) && !q.toUpperCase().startsWith('KTR-');
        const param = isPhone ? ('phone=' + encodeURIComponent(q)) : ('code=' + encodeURIComponent(q));
        const res = await fetch('api/track_content.php?' + param);
        const data = await res.json();

        if (data.status === 'success' && data.data) {
          const d = data.data;
          let badgeHtml = '';
          let statusTextExplain = '';

          if (d.verification_status === 'approved') {
            badgeHtml = '<span class=\"track-badge approved\"><i class=\"fas fa-check-circle\"></i> Layak Tayang & Diterbitkan</span>';
            statusTextExplain = 'Kontén anjeun parantos disatujuan ku Kurator Kaprabuan Sumedang Larang sarta parantos resmi tayang dina ramatloka.';
          } else if (d.verification_status === 'rejected') {
            badgeHtml = '<span class=\"track-badge rejected\"><i class=\"fas fa-times-circle\"></i> Henteu Layak Tayang</span>';
            statusTextExplain = 'Hapunten, kiriman kontén ieu henteu tiasa diterbitkeun kusabab henteu nyumponan kriteria atanapi sarat kabuyutan.';
          } else {
            badgeHtml = '<span class=\"track-badge pending\"><i class=\"fas fa-clock\"></i> Dina Prosés Verifikasi</span>';
            statusTextExplain = 'Kiriman kontén nuju dina antrean panalungtikan ku Tim Kurator Kaprabuan. Punten antosan prosés verifikasi 1-2 dinten damel.';
          }

          let notesHtml = '';
          if (d.admin_notes) {
            notesHtml = `
              <div style=\"margin-top: 1rem; padding: 0.85rem; background: rgba(0,0,0,0.3); border-left: 3px solid var(--gold-primary); border-radius: 6px; font-size: 0.84rem;\">
                <strong style=\"color: var(--gold-light); display: block; margin-bottom: 0.25rem;\"><i class=\"fas fa-clipboard-check\"></i> Catetan Kurator / Pangurus:</strong>
                <span style=\"color: var(--text-main);\">${escapeHtml(d.admin_notes)}</span>
              </div>
            `;
          }

          resultBox.innerHTML = `
            <div style=\"background: var(--bg-card); border: 1px solid var(--border-gold); border-radius: 10px; padding: 1.25rem;\">
              <div style=\"display: flex; justify-content: space-between; align-items: flex-start; margin-bottom: 0.85rem; gap: 0.5rem; flex-wrap: wrap;\">
                <div>
                  <span style=\"font-size: 0.72rem; color: var(--text-muted); text-transform: uppercase; letter-spacing: 1px;\">Kode Registrasi:</span>
                  <div style=\"font-family: monospace; font-size: 1.15rem; font-weight: 700; color: var(--gold-light);\">${escapeHtml(d.submission_code)}</div>
                </div>
                <div>${badgeHtml}</div>
              </div>

              <div style=\"display: flex; gap: 1rem; align-items: center; margin-bottom: 1rem;\">
                ${d.image_url ? `<img src=\"${escapeHtml(d.image_url)}\" alt=\"Preview\" style=\"width: 65px; height: 65px; object-fit: cover; border-radius: 6px; border: 1px solid var(--border-gold); flex-shrink: 0;\" onerror=\"this.style.display='none'\">` : ''}
                <div>
                  <h4 style=\"font-family: var(--font-heading); color: #FFF; font-size: 1.05rem; margin-bottom: 0.25rem;\">${escapeHtml(d.title)}</h4>
                  <div style=\"font-size: 0.78rem; color: var(--text-muted);\">
                    <span><i class=\"fas fa-user\"></i> ${escapeHtml(d.author_name)}</span> • 
                    <span><i class=\"fas fa-tag\"></i> ${escapeHtml(d.category_label)}</span>
                  </div>
                </div>
              </div>

              <p style=\"font-size: 0.83rem; color: var(--text-muted); line-height: 1.5; margin: 0;\">${statusTextExplain}</p>
              ${notesHtml}

              <div style=\"margin-top: 1rem; padding-top: 0.75rem; border-top: 1px solid rgba(212,175,55,0.15); display: flex; justify-content: space-between; font-size: 0.75rem; color: var(--text-muted);\">
                <span>Kaping Kintun: ${escapeHtml(d.submitted_at)}</span>
                ${d.reviewed_at ? `<span>Diverifikasi: ${escapeHtml(d.reviewed_at)}</span>` : ''}
              </div>
            </div>
          `;
        } else {
          resultBox.innerHTML = `
            <div style=\"text-align: center; padding: 1.5rem; background: rgba(0,0,0,0.25); border: 1px dashed rgba(212,175,55,0.3); border-radius: 10px;\">
              <i class=\"fas fa-search-minus\" style=\"font-size: 2rem; color: var(--gold-light); margin-bottom: 0.6rem; display: block;\"></i>
              <strong style=\"color: #FFF; display: block; margin-bottom: 0.35rem;\">Henteu Kapendak</strong>
              <span style=\"font-size: 0.82rem; color: var(--text-muted); line-height: 1.4;\">${escapeHtml(data.message || 'Data kiriman kontén henteu kapendak. Punten parios deui nomer atanapi kode registrasi anjeun.')}</span>
            </div>
          `;
        }
      } catch (err) {
        resultBox.innerHTML = '<div style=\"color: #FEB2B2; font-size: 0.85rem; text-align: center; padding: 1rem;\">Aya kasalahan sistem nalika mariksa status. Punten cobian deui.</div>';
      } finally {
        if (submitBtn) {
          submitBtn.disabled = false;
          submitBtn.innerHTML = originalBtnText;
        }
      }
    });
  }

  function escapeHtml(str) {
    if (!str) return '';
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/\"/g, '&quot;')
      .replace(/'/g, '&#039;');
  }
}
