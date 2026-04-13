/* ═══════════════════════════════════════════════════════════════
   AEGUA NEW CLUB — Main Script
   GSAP butterfly, scroll animations, modal, WhatsApp form
═══════════════════════════════════════════════════════════════ */

/* ── Dati serate ────────────────────────────────────────────── */
const SERATE = [
  {
    id: 'trap-night',
    tag: 'Trap / Urban',
    nome: 'TRAP NIGHT',
    data: 'Sabato 18 Gennaio 2025',
    ora: '23:00 – 05:00',
    dresscode: 'Urban Dark · All Black',
    artisti: 'DJ KXNG · SYKE MC · ZERO BASS',
    prezzo: '€15 lista / €20 porta',
    desc_breve: 'Le barre pesano, il basso spacca il petto. Trap pura senza filtri.',
    desc_estesa: `Lasciati travolgere dal sound più urban del momento. TRAP NIGHT non è solo una serata – è uno stato mentale.

DJ KXNG costruisce tensione lentamente, mattone su mattone. SYKE MC porta le rime che tagliano l'aria. ZERO BASS chiude con sub-frequenze che senti nelle ossa.

Dress code All Black, nessun compromesso. Chi entra ad Aegua quella sera appartiene a una tribù silenziosa, consapevole, potente. Ingresso limitato.`,
    whatsapp: '393331234567',
  },
  {
    id: 'pop-invasion',
    tag: 'Pop / House',
    nome: 'POP INVASION',
    data: 'Sabato 1 Febbraio 2025',
    ora: '22:30 – 04:30',
    dresscode: 'Neon & Glam',
    artisti: 'DJ LUNA · MARCO BEAT · VERA VOICE',
    prezzo: '€10 lista / €18 porta',
    desc_breve: 'I tuoi brani preferiti remixati finché non li riconosci più – ma non riesci a smettere.',
    desc_estesa: `La musica pop che ami, riscritta dai migliori DJ del circuito. POP INVASION è la serata che stavi aspettando senza saperlo.

DJ LUNA trasforma hit mainstream in bombe da dancefloor. MARCO BEAT mantiene alta la tensione con house vocals. VERA VOICE chiude con medley live che fanno alzare le braccia a tutta la sala.

Dress code glam e colori neon. Cocktail speciali della serata disponibili al bancone. Prenota: i posti in lista si esauriscono in 48 ore.`,
    whatsapp: '393331234567',
  },
  {
    id: 'buraka',
    tag: 'Afrobeats / Kuduro',
    nome: 'BURAKA',
    data: 'Venerdì 14 Febbraio 2025',
    ora: '23:00 – 05:00',
    dresscode: 'Afro · Colorato · Libero',
    artisti: 'AFROBEAT COLLECTIVE · DJ YEMI · KOJO LIVE',
    prezzo: '€12 lista / €20 porta',
    desc_breve: 'Ritmi afrobeats, kuduro e afrohouse. Ti portano in un altro continente.',
    desc_estesa: `BURAKA nasce da un'idea semplice: portare l'energia inarrestabile dell'Africa contemporanea in sala.

AFROBEAT COLLECTIVE apre con selezione da Lagos, Accra e Johannesburg. DJ YEMI porta afrohouse moderno, duro, fisico. KOJO LIVE chiude con percussioni live integrate nella set – un'esperienza unica.

Dress code libero: colori e voglia di ballare. San Valentino non si festeggia in coppia. Si festeggia in tribù.`,
    whatsapp: '393331234567',
  },
  {
    id: 'supremo',
    tag: 'Techno / Melodic',
    nome: 'SUPREMO',
    data: 'Sabato 22 Febbraio 2025',
    ora: '23:30 – 06:00',
    dresscode: 'Elegante · Smart Black',
    artisti: 'DJ FAUSTO NERI · OSPITE: ALESSIO D.',
    prezzo: '€20 lista / €30 porta',
    desc_breve: 'La serata flagship di Aegua. Techno melodica, visuals immersivi, crowd selezionata.',
    desc_estesa: `SUPREMO è la nostra bandiera. La serata che definisce chi siamo.

DJ FAUSTO NERI è il resident di Aegua: techno melodica, profonda, emotiva. Non senti la musica – la vivi dall'interno. Ospite speciale ALESSIO D., produttore con release su etichette europee top.

Visuals curati da motion designer locali, sincronizzati al BPM in tempo reale. Dress code: elegante. Non negoziabile. Aegua è un tempio, Supremo è la cerimonia.`,
    whatsapp: '393331234567',
  },
  {
    id: 'latino-special',
    tag: 'Reggaeton / Latin',
    nome: 'LATINO SPECIAL',
    data: 'Sabato 8 Marzo 2025',
    ora: '22:00 – 04:00',
    dresscode: 'Casual · Colori caldi',
    artisti: 'DJ CALIENTE · MARIA FUEGO · LOS TRES LIVE',
    prezzo: '€10 lista / €15 porta',
    desc_breve: 'Reggaeton, salsa, bachata. Il dancefloor di Aegua diventa una piazza caraibica.',
    desc_estesa: `La notte più calda dell'anno. LATINO SPECIAL porta ritmi che non ti lasciano seduto.

DJ CALIENTE apre con reggaeton attuale – Karol G, Bad Bunny, Rosalía rielaborati per il dancefloor europeo. MARIA FUEGO porta bachata sensuale. LOS TRES chiudono con set live trombe + percussioni.

Drink speciali: Mojito, Aperol Caribe, Passion Sour. Bancone aperto fino alle 3:30. L'8 marzo si celebra anche così.`,
    whatsapp: '393331234567',
  },
  {
    id: 'dark-matter',
    tag: 'Industrial / EBM',
    nome: 'DARK MATTER',
    data: 'Sabato 29 Marzo 2025',
    ora: '00:00 – 06:00',
    dresscode: 'All Black · Industrial',
    artisti: 'VOID SYSTEM · KARIN BAUER · NEGATIVE SPACE',
    prezzo: '€18 lista / €25 porta',
    desc_breve: 'Industrial, EBM, dark electro. Per chi cerca qualcosa di più profondo del normale.',
    desc_estesa: `DARK MATTER è per chi è stanco del superfluo.

VOID SYSTEM apre con industrial puro – ritmi meccanici, nessuna pietà. KARIN BAUER porta EBM europeo, algido e ipnotico. NEGATIVE SPACE chiude esplorando i confini tra dark ambient e techno estremo.

Sala con luci ridotte al minimo. Visuals monocromatici. Un'esperienza sensoriale per chi sa ascoltare oltre il rumore.`,
    whatsapp: '393331234567',
  },
];

/* ── Util ───────────────────────────────────────────────────── */
function $(s, ctx = document) { return ctx.querySelector(s); }
function $$(s, ctx = document) { return [...ctx.querySelectorAll(s)]; }

/* ═══════════════════════════════════════════════════════════════
   CUSTOM CURSOR
═══════════════════════════════════════════════════════════════ */
function initCursor() {
  const cursor = $('#cursor');
  if (!cursor) return;

  let mx = window.innerWidth / 2, my = window.innerHeight / 2;
  let cx = mx, cy = my;

  document.addEventListener('mousemove', e => { mx = e.clientX; my = e.clientY; });

  // Smooth lerp
  function moveCursor() {
    cx += (mx - cx) * 0.14;
    cy += (my - cy) * 0.14;
    cursor.style.left = cx + 'px';
    cursor.style.top  = cy + 'px';
    requestAnimationFrame(moveCursor);
  }
  moveCursor();

  // Expand on interactive elements
  const interactives = 'a, button, .card-serata, input, select, textarea';
  document.addEventListener('mouseover', e => {
    if (e.target.closest(interactives)) cursor.classList.add('expand');
  });
  document.addEventListener('mouseout', e => {
    if (e.target.closest(interactives)) cursor.classList.remove('expand');
  });
}

/* ═══════════════════════════════════════════════════════════════
   NAVBAR SCROLL EFFECT
═══════════════════════════════════════════════════════════════ */
function initNavbar() {
  const nav = $('#navbar');
  const toggle = $('#nav-toggle');
  const links = $('#nav-links');

  window.addEventListener('scroll', () => {
    nav.classList.toggle('scrolled', window.scrollY > 60);
  }, { passive: true });

  toggle?.addEventListener('click', () => {
    links.classList.toggle('open');
  });
}

/* ═══════════════════════════════════════════════════════════════
   BUTTERFLY HERO — GSAP ANIMATION
═══════════════════════════════════════════════════════════════ */
function initButterfly() {
  const gsap = window.gsap;
  if (!gsap) return;

  const wingLeft  = $('#wing-left');
  const wingRight = $('#wing-right');
  const bfWrap    = $('#butterfly-wrap');
  if (!wingLeft || !wingRight || !bfWrap) return;

  /* ── Idle flap loop ── */
  // Wings beat around their inner edge (origin set in SVG transform-box)
  const flapTl = gsap.timeline({ repeat: -1, yoyo: false });

  flapTl
    .to(wingLeft,  { scaleX: 0.12, duration: 0.18, ease: 'power2.in' })
    .to(wingLeft,  { scaleX: 1,    duration: 0.28, ease: 'power2.out' })
    .to(wingRight, { scaleX: 0.12, duration: 0.18, ease: 'power2.in' }, '<')
    .to(wingRight, { scaleX: 1,    duration: 0.28, ease: 'power2.out' }, '<0.28')
    // short pause between flaps
    .to({}, { duration: 0.7 });

  /* ── Subtle idle drift ── */
  gsap.to(bfWrap, {
    y: '-=10',
    x: '+=6',
    duration: 3.2,
    ease: 'sine.inOut',
    repeat: -1,
    yoyo: true,
  });

  /* ── Scroll-driven trajectory ── */
  // On scroll: butterfly flies up-right in zigzag, fades out
  const hero = $('#hero');
  if (!hero) return;

  // Create particles pool
  const particles = [];
  const heroEl = document.getElementById('hero');
  for (let i = 0; i < 14; i++) {
    const p = document.createElement('div');
    p.className = 'particle';
    const size = Math.random() * 4 + 1.5;
    p.style.cssText = `width:${size}px;height:${size}px;position:absolute;border-radius:50%;background:white;pointer-events:none;opacity:0;`;
    heroEl.appendChild(p);
    particles.push(p);
  }

  let scrollTicking = false;
  let lastScroll = 0;

  window.addEventListener('scroll', () => {
    if (scrollTicking) return;
    scrollTicking = true;
    requestAnimationFrame(() => {
      const scrollY = window.scrollY;
      const heroH   = hero.offsetHeight;
      const progress = Math.min(scrollY / heroH, 1); // 0 → 1

      if (progress > 0.05) {
        // Zigzag X trajectory: sin wave as it rises
        const zigzag = Math.sin(progress * Math.PI * 2.5) * 120 * progress;
        const moveX  = zigzag + progress * 180;   // net rightward drift
        const moveY  = -progress * 320;            // rise up
        const scale  = 1 - progress * 0.35;        // shrink slightly
        const opacity = progress > 0.72 ? 1 - (progress - 0.72) / 0.28 : 1;

        gsap.set(bfWrap, {
          x: moveX,
          y: moveY,
          scale: scale,
          opacity: opacity,
        });

        // Wing flap speed increases with scroll
        if (progress < 0.85) {
          const speed = 1 - progress * 0.7;
          flapTl.timeScale(1 + (1 / speed) * 0.5);
        }

        // Spawn trail particles
        if (progress > 0.15 && progress < 0.82 && Math.random() > 0.55) {
          const rect = bfWrap.getBoundingClientRect();
          const heroRect = heroEl.getBoundingClientRect();
          const px = rect.left - heroRect.left + rect.width / 2 + (Math.random() - 0.5) * 50;
          const py = rect.top  - heroRect.top  + rect.height / 2 + (Math.random() - 0.5) * 30;
          const p = particles[Math.floor(Math.random() * particles.length)];
          gsap.killTweensOf(p);
          gsap.set(p, { x: px, y: py, opacity: 0.55 });
          gsap.to(p, {
            y: py - 40 - Math.random() * 30,
            x: px + (Math.random() - 0.5) * 60,
            opacity: 0,
            duration: 0.9 + Math.random() * 0.5,
            ease: 'power2.out',
          });
        }
      } else {
        // Reset at top
        gsap.to(bfWrap, { x: 0, y: 0, scale: 1, opacity: 1, duration: 0.4, ease: 'power2.out' });
        flapTl.timeScale(1);
      }

      lastScroll = scrollY;
      scrollTicking = false;
    });
  }, { passive: true });
}

/* ═══════════════════════════════════════════════════════════════
   SCROLL REVEAL
═══════════════════════════════════════════════════════════════ */
function initScrollReveal() {
  const elements = $$('.reveal');
  if (!elements.length) return;

  const observer = new IntersectionObserver(
    entries => {
      entries.forEach((entry, i) => {
        if (entry.isIntersecting) {
          // Stagger based on sibling index
          const siblings = [...entry.target.parentElement.querySelectorAll('.reveal')];
          const idx = siblings.indexOf(entry.target);
          const delay = idx * 80;
          setTimeout(() => entry.target.classList.add('visible'), delay);
          observer.unobserve(entry.target);
        }
      });
    },
    { rootMargin: '-60px 0px', threshold: 0.05 }
  );

  elements.forEach(el => observer.observe(el));
}

/* ═══════════════════════════════════════════════════════════════
   SERATE GRID — render & click
═══════════════════════════════════════════════════════════════ */
function renderSerate() {
  const grid = $('#serate-grid');
  if (!grid) return;

  grid.innerHTML = SERATE.map(s => `
    <article class="card-serata reveal" data-id="${s.id}" role="button" tabindex="0" aria-label="Apri dettagli ${s.nome}">
      <div class="card-tag">${s.tag}</div>
      <h3 class="card-title">${s.nome}</h3>
      <p class="card-desc">${s.desc_breve}</p>
      <div class="card-meta">
        <div class="card-meta-item">
          <span class="card-meta-dot"></span>
          ${s.data}
        </div>
        <div class="card-meta-item">
          <span class="card-meta-dot"></span>
          ${s.ora}
        </div>
        <div class="card-meta-item">
          <span class="card-meta-dot"></span>
          ${s.dresscode}
        </div>
        <div class="card-meta-item">
          <span class="card-meta-dot"></span>
          ${s.artisti}
        </div>
      </div>
      <div class="card-footer">
        <span class="card-price">${s.prezzo}</span>
        <span class="card-cta">Scopri <span class="card-arrow">→</span></span>
      </div>
    </article>
  `).join('');

  // Click / keyboard open modal
  $$('.card-serata').forEach(card => {
    const open = () => openModal(card.dataset.id);
    card.addEventListener('click', open);
    card.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') open(); });
  });
}

/* ═══════════════════════════════════════════════════════════════
   MODAL
═══════════════════════════════════════════════════════════════ */
function openModal(id) {
  const s = SERATE.find(x => x.id === id);
  if (!s) return;

  const overlay = $('#modal-overlay');
  const modal   = $('#modal');

  modal.innerHTML = `
    <button class="modal-close" id="modal-close-btn" aria-label="Chiudi">✕</button>

    <div class="modal-header">
      <div class="modal-tag">${s.tag}</div>
      <h2 class="modal-title">${s.nome}</h2>
      <div class="modal-date">${s.data} · ${s.ora}</div>
    </div>

    <div class="modal-body">
      <div class="modal-info-row">
        <div class="modal-info-item">
          <label>Dress code</label>
          <p>${s.dresscode}</p>
        </div>
        <div class="modal-info-item">
          <label>Line-up</label>
          <p>${s.artisti}</p>
        </div>
        <div class="modal-info-item">
          <label>Ingresso</label>
          <p>${s.prezzo}</p>
        </div>
      </div>

      <div class="modal-info-row">
        <div class="modal-info-item" style="grid-column:1/-1">
          <label>La serata</label>
          <p style="white-space:pre-line;color:rgba(255,255,255,0.52);font-size:12px;line-height:1.85">${s.desc_estesa}</p>
        </div>
      </div>

      <div class="modal-form-section">
        <div class="modal-form-title">— Prenota il tuo posto</div>

        <div class="form-row">
          <div class="form-group">
            <label for="f-nome">Nome e cognome *</label>
            <input type="text" id="f-nome" placeholder="Il tuo nome" required>
          </div>
          <div class="form-group">
            <label for="f-persone">Numero persone *</label>
            <select id="f-persone">
              ${[1,2,3,4,5,6,7,8,9,10].map(n => `<option value="${n}">${n} ${n===1?'persona':'persone'}</option>`).join('')}
              <option value="10+">10+ (gruppo)</option>
            </select>
          </div>
        </div>
        <div class="form-group">
          <label for="f-note">Note / Richieste speciali</label>
          <textarea id="f-note" placeholder="Tavolo VIP, compleanno, richieste particolari..."></textarea>
        </div>

        <p class="form-note">
          Cliccando il pulsante verrai reindirizzato su WhatsApp con il messaggio già precompilato.<br>
          Riceverai conferma entro 24 ore.
        </p>

        <button class="btn-wa" id="btn-wa">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
            <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
          </svg>
          Prenota su WhatsApp
        </button>
      </div>
    </div>
  `;

  // WhatsApp button logic
  $('#btn-wa').addEventListener('click', () => {
    const nome    = $('#f-nome').value.trim();
    const persone = $('#f-persone').value;
    const note    = $('#f-note').value.trim();

    if (!nome) {
      $('#f-nome').style.borderColor = 'rgba(255,80,80,0.6)';
      $('#f-nome').focus();
      return;
    }

    const msg = [
      `Ciao AEGUA! Voglio prenotare per *${s.nome}* (${s.data}).`,
      ``,
      `👤 Nome: ${nome}`,
      `👥 Persone: ${persone}`,
      note ? `📝 Note: ${note}` : '',
    ].filter(Boolean).join('\n');

    window.open(`https://wa.me/${s.whatsapp}?text=${encodeURIComponent(msg)}`, '_blank');
  });

  // Close
  const close = () => {
    overlay.classList.remove('open');
    document.body.style.overflow = '';
  };
  $('#modal-close-btn').addEventListener('click', close);
  overlay.addEventListener('click', e => { if (e.target === overlay) close(); });
  document.addEventListener('keydown', function escHandler(e) {
    if (e.key === 'Escape') { close(); document.removeEventListener('keydown', escHandler); }
  });

  // Open
  overlay.classList.add('open');
  document.body.style.overflow = 'hidden';

  // Re-observe reveal inside modal
  overlay.querySelectorAll('.form-group').forEach((el, i) => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(10px)';
    el.style.transition = 'opacity 0.4s, transform 0.4s';
    setTimeout(() => {
      el.style.opacity = '1';
      el.style.transform = 'translateY(0)';
    }, 200 + i * 60);
  });
}

/* ═══════════════════════════════════════════════════════════════
   SMOOTH NAV SCROLL
═══════════════════════════════════════════════════════════════ */
function initSmoothScroll() {
  $$('a[href^="#"]').forEach(a => {
    a.addEventListener('click', e => {
      const target = $(a.getAttribute('href'));
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth' });
        // Close mobile nav
        $('#nav-links')?.classList.remove('open');
      }
    });
  });
}

/* ═══════════════════════════════════════════════════════════════
   INIT
═══════════════════════════════════════════════════════════════ */
document.addEventListener('DOMContentLoaded', () => {
  initCursor();
  initNavbar();
  renderSerate();
  initScrollReveal();
  initSmoothScroll();

  // GSAP butterfly runs after GSAP loads (script defer)
  if (window.gsap) {
    initButterfly();
  } else {
    window.addEventListener('gsap-ready', initButterfly);
  }
});

// Signal GSAP ready (called from onload in script tag)
window._onGSAPReady = function() {
  window.dispatchEvent(new Event('gsap-ready'));
  initButterfly();
};
