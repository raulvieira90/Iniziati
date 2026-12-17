document.addEventListener('DOMContentLoaded', () => {
  const WHATSAPP_NUMBER = '5549999720962';

  // ================= ANO NO RODAPÉ =================
  const yearEl = document.getElementById('currentYear');
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  // ================= MENU MOBILE =================
  const menuToggle = document.getElementById('menuToggle');
  const navMenu = document.getElementById('navMenu');

  menuToggle.addEventListener('click', () => {
    navMenu.classList.toggle('open');
  });

  navMenu.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => navMenu.classList.remove('open'));
  });

  // ================= SINALIZAR MENU DA SEÇÃO ATIVA (SCROLL SPY) =================
  const navLinks = document.querySelectorAll('.nav-link');
  const sections = document.querySelectorAll('section[id], footer[id]');

  const updateActiveMenu = () => {
    const scrollPos = window.scrollY + 180;
    let currentId = 'inicio';

    sections.forEach((sec) => {
      if (scrollPos >= sec.offsetTop) {
        currentId = sec.id;
      }
    });

    // Se chegou ao final da página, marca Contato
    if (window.innerHeight + window.scrollY >= document.body.offsetHeight - 40) {
      currentId = 'contato';
    }

    navLinks.forEach((link) => {
      link.classList.toggle('active', link.getAttribute('href') === `#${currentId}`);
    });
  };

  window.addEventListener('scroll', updateActiveMenu, { passive: true });
  updateActiveMenu();

  // ================= MINI PLAYER FLUTUANTE (DAWN OF ANGELS) =================
  const audio = document.getElementById('singleAudio');
  const playPauseBtn = document.getElementById('playPauseBtn');
  const playPauseIcon = document.getElementById('playPauseIcon');
  const seekBar = document.getElementById('seekBar');
  const currentTimeEl = document.getElementById('currentTime');
  const durationEl = document.getElementById('duration');

  const formatTime = (sec) => {
    if (!Number.isFinite(sec)) return '0:00';
    const minutes = Math.floor(sec / 60);
    const seconds = Math.floor(sec % 60);
    return `${minutes}:${String(seconds).padStart(2, '0')}`;
  };

  if (audio && playPauseBtn) {
    playPauseBtn.addEventListener('click', () => {
      if (audio.paused) {
        audio.play();
      } else {
        audio.pause();
      }
    });

    audio.addEventListener('play', () => {
      playPauseIcon.className = 'fa-solid fa-pause';
    });

    audio.addEventListener('pause', () => {
      playPauseIcon.className = 'fa-solid fa-play';
    });

    audio.addEventListener('loadedmetadata', () => {
      durationEl.textContent = formatTime(audio.duration);
    });

    audio.addEventListener('timeupdate', () => {
      if (audio.duration) {
        seekBar.value = (audio.currentTime / audio.duration) * 100;
        currentTimeEl.textContent = formatTime(audio.currentTime);
      }
    });

    seekBar.addEventListener('input', () => {
      if (audio.duration) {
        audio.currentTime = (seekBar.value / 100) * audio.duration;
      }
    });

    audio.addEventListener('ended', () => {
      playPauseIcon.className = 'fa-solid fa-play';
      seekBar.value = 0;
      currentTimeEl.textContent = '0:00';
    });
  }

  // ================= ABAS DE MÍDIAS =================
  const tabBtns = document.querySelectorAll('.tab-btn');
  const tabPanels = document.querySelectorAll('.tab-panel');

  tabBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const target = btn.dataset.tab;

      tabBtns.forEach((b) => {
        b.classList.remove('active');
        b.setAttribute('aria-selected', 'false');
      });
      tabPanels.forEach((p) => p.classList.remove('active'));

      btn.classList.add('active');
      btn.setAttribute('aria-selected', 'true');
      document.getElementById(`tab-${target}`).classList.add('active');
    });
  });

  // ================= AGENDA AUTOMÁTICA =================
  const shows = [
    { date: '2025-10-12', event: 'Festival Rock na Praça', city: 'Imbituba/SC' },
    { date: '2026-09-26', event: 'Festival Canta SC', city: 'São José/SC' },
    { date: '2026-10-17', event: 'Festival Canta SC', city: 'Criciúma/SC' },
    { date: '2026-11-21', event: 'Festival Canta SC', city: 'Lages/SC' },
    { date: '2026-12-05', event: 'Le Grand Duc Pub', city: 'Florianópolis/SC' },
    { date: '2027-01-23', event: 'Festival Canta SC', city: 'Blumenau/SC' },
    { date: '2027-01-24', event: 'Festival Canta SC', city: 'Joinville/SC' },
    { date: '2027-02-13', event: 'Festival Canta SC', city: 'Chapecó/SC' }
  ];

  const agendaList = document.getElementById('agendaList');
  const today = new Date();
  today.setHours(0, 0, 0, 0);

  shows.forEach((show) => {
    const [year, month, day] = show.date.split('-').map(Number);
    const showDate = new Date(year, month - 1, day);
    const isPast = showDate < today;

    const formattedDate = `${String(day).padStart(2, '0')}/${String(month).padStart(2, '0')}/${year}`;

    const item = document.createElement('div');
    item.className = `agenda-item ${isPast ? 'past' : ''}`;
    item.innerHTML = `
      <div class="agenda-date">${formattedDate}</div>
      <div>
        <div class="agenda-event">${show.event}</div>
        <div class="agenda-city"><i class="fa-solid fa-location-dot"></i> ${show.city}</div>
      </div>
      <span class="agenda-status">${isPast ? 'Realizado' : 'Confirmado'}</span>
    `;
    agendaList.appendChild(item);
  });

  // ================= GALERIA LIGHTBOX =================
  const lightbox = document.getElementById('lightbox');
  const lightboxImg = document.getElementById('lightboxImg');
  const lightboxClose = document.getElementById('lightboxClose');

  document.querySelectorAll('.gallery-item').forEach((item) => {
    item.addEventListener('click', () => {
      lightboxImg.src = item.dataset.full;
      lightbox.classList.add('open');
      lightbox.setAttribute('aria-hidden', 'false');
    });
  });

  const closeLightbox = () => {
    lightbox.classList.remove('open');
    lightbox.setAttribute('aria-hidden', 'true');
  };

  lightboxClose.addEventListener('click', closeLightbox);
  lightbox.addEventListener('click', (e) => {
    if (e.target === lightbox) closeLightbox();
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeLightbox();
  });

  // ================= MERCH: TAMANHO + WHATSAPP =================
  document.querySelectorAll('.merch-card').forEach((card) => {
    const sizeBtns = card.querySelectorAll('.size-btn');
    const buyBtn = card.querySelector('.btn-buy');

    sizeBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        sizeBtns.forEach((b) => b.classList.remove('active'));
        btn.classList.add('active');
      });
    });

    buyBtn.addEventListener('click', () => {
      const product = card.dataset.product;
      const price = card.dataset.price;
      const activeSize = card.querySelector('.size-btn.active');

      let msg = `Olá! Tenho interesse no merch da Iniziati: ${product} (${price})`;
      if (activeSize) {
        msg += ` - Tamanho: ${activeSize.textContent}`;
      }
      msg += '. Como faço para finalizar o pedido?';

      const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(msg)}`;
      window.open(url, '_blank', 'noopener');
    });
  });

  // ================= COPIAR PIX =================
  const copyPixBtn = document.getElementById('copyPixBtn');
  const pixKey = document.getElementById('pixKey').textContent.trim();
  const toast = document.getElementById('toast');

  copyPixBtn.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(pixKey);
      toast.classList.add('show');
      setTimeout(() => toast.classList.remove('show'), 2600);
    } catch {
      alert(`Chave Pix: ${pixKey}`);
    }
  });
});