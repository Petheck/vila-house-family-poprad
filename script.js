/* =====================================================================
   Vila House Family – Poprad
   ---------------------------------------------------------------------
   Ako pridať / upraviť izbu alebo apartmán:
   stačí doplniť alebo zmeniť položku v poli ROOMS nižšie.
   Karty aj detailné okná sa vygenerujú automaticky.
   ===================================================================== */

const BOOKING_URL = 'https://www.hauzi.sk/vila-house-family';
const PRICE_TEXT  = '35 € / osoba / noc';
const IMG = 'img/';

const ROOMS = [
  {
    id: 'mala-dvojlozkova-izba',
    name: 'Malá dvojlôžková izba',
    type: 'Izba',
    capacity: 2,
    beds: '1× manželská posteľ',
    bedrooms: '1 spálňa',
    size: '15 m²',
    floor: 'Podkrovie',
    minNights: 1,
    tags: ['WiFi', 'Vlastná kúpeľňa', 'Televízor + satelit', 'Chladnička', 'Gauč'],
    equipment: ['internet (WiFi)', 'rýchlovarná kanvica', 'chladnička', 'gauč', 'televízor', 'satelit'],
    rooms: [
      { title: '1× spálňa', text: '1× manželská posteľ' },
      { title: '1× kúpeľňa s toaletou', text: 'sušič na vlasy, WC, umývadlo, sprchovací kút, uteráky' }
    ],
    images: [
      'mala-dvojlozkova-izba1.jpg',
      'mala-dvojlozkova-izba2.jpg',
      '122708849.jpg',
      '122708867.jpg'
    ]
  },
  {
    id: 'dvojlozkova-izba-s-balkonom',
    name: 'Dvojlôžková izba s balkónom',
    type: 'Izba',
    capacity: 2,
    beds: '1× manželská posteľ (možnosť rozpojiť do jednolôžok)',
    bedrooms: '1 spálňa',
    size: '17 m²',
    floor: null,
    minNights: 1,
    tags: ['Balkón', 'WiFi', 'Vlastná kúpeľňa', 'Televízor + satelit', 'Chladnička'],
    equipment: ['internet (WiFi)', 'balkón', 'chladnička', 'televízor', 'satelit'],
    rooms: [
      { title: '1× spálňa', text: '1× manželská posteľ (možnosť rozpojiť do jednolôžok)' },
      { title: '1× kúpeľňa s toaletou', text: 'sušič na vlasy, WC, umývadlo, sprchovací kút, uteráky' }
    ],
    images: [
      'dvojlozkova-izba-s-balkonom1.jpg',
      'dvojlozkova-izba-s-balkonom2.jpg',
      'dvojlozkova-izba-s-balkonom3.jpg'
    ]
  },
  {
    id: 'dvojlozkova-izba-s-pristelkou',
    name: 'Dvojlôžková izba s prístelkou',
    type: 'Izba',
    capacity: 3,
    beds: '1× manželská posteľ + 1× prístelka',
    bedrooms: '1 spálňa',
    size: '17 m²',
    floor: null,
    minNights: 1,
    tags: ['Prístelka', 'WiFi', 'Vlastná kúpeľňa', 'Televízor + satelit', 'Chladnička'],
    equipment: ['internet (WiFi)', 'rýchlovarná kanvica', 'chladnička', 'televízor', 'satelit'],
    rooms: [
      { title: '1× spálňa', text: '1× manželská posteľ (možnosť rozpojiť do jednolôžok), 1× prístelka' },
      { title: '1× kúpeľňa s toaletou', text: 'sušič na vlasy, WC, umývadlo, sprchovací kút, uteráky' }
    ],
    images: [
      'dvojlozkova-izba-pristelka1.jpg',
      'dvojlozkova-izba-pristelka2.jpg',
      '174527596.jpg'
    ]
  },
  {
    id: 'rodinna-izba-s-dvoma-spalnami',
    name: 'Rodinná izba s dvoma spálňami',
    type: 'Izba',
    capacity: 4,
    beds: '2× manželská posteľ',
    bedrooms: '2 spálne',
    size: '35 m²',
    floor: null,
    minNights: 1,
    tags: ['Dve spálne', 'Vaňa', 'WiFi', 'Televízor + satelit', 'Gauč'],
    equipment: ['internet (WiFi)', 'rýchlovarná kanvica', 'chladnička', 'gauč', 'televízor', 'satelit'],
    rooms: [
      { title: '1× spálňa', text: '1× manželská posteľ' },
      { title: '1× spálňa', text: '1× manželská posteľ' },
      { title: '1× kúpeľňa s toaletou', text: 'vaňa, sušič na vlasy, WC, umývadlo, uteráky' }
    ],
    images: [
      'rodinna-izba-s-dvoma-spalnami1.jpg',
      'rodinna-izba-s-dvoma-spalnami2.jpg',
      '164915980.jpg'
    ]
  },
  {
    id: 'apartman-family-vo-vidieckom-style',
    name: 'Apartmán Family vo vidieckom štýle',
    type: 'Apartmán',
    capacity: 4,
    beds: '2× manželská posteľ',
    bedrooms: '1 spálňa + obývací priestor',
    size: '25 m²',
    floor: null,
    minNights: 1,
    tags: ['Vlastný kuchynský kút', 'Balkón', 'Terasa', 'WiFi', 'Satelit'],
    equipment: ['internet (WiFi)', 'satelit'],
    rooms: [
      { title: '1× spálňa', text: '1× manželská posteľ (možnosť rozpojiť do jednolôžok), balkón' },
      { title: '1× obývací priestor', text: '1× manželská posteľ (možnosť rozpojiť do jednolôžok), televízor, gauč, terasa' },
      { title: '1× kuchynský kút', text: 'chladnička, mikrovlnná rúra, rýchlovarná kanvica, jedálenské posedenie, keramická varná doska' },
      { title: '1× kúpeľňa s toaletou', text: 'sušič na vlasy, WC, umývadlo, sprchovací kút, uteráky' }
    ],
    images: [
      'apartman-family-vo-vidieckom-style1.jpg',
      'apartman-family-vo-vidieckom-style3.jpg',
      'apartman-family-vo-vidieckom-style4.jpg',
      'apartman-family-vo-vidieckom-style5.jpg',
      '39449851.jpg'
    ]
  },
  {
    id: 'apartman-s-vyhladom-na-hory',
    name: 'Apartmán s výhľadom na hory',
    type: 'Apartmán',
    capacity: 4,
    beds: '2× manželská posteľ',
    bedrooms: '1 spálňa + obývacia miestnosť',
    size: '25 m²',
    floor: null,
    minNights: 1,
    tags: ['Výhľad na hory', 'Balkón', 'Kuchynský kút', 'Terasa', 'WiFi'],
    equipment: ['internet (WiFi)', 'balkón', 'satelit'],
    rooms: [
      { title: '1× spálňa', text: '1× manželská posteľ (možnosť rozpojiť do jednolôžok), televízor' },
      { title: '1× obývacia miestnosť', text: '1× manželská posteľ (možnosť rozpojiť do jednolôžok), balkón, jedálenské posedenie, televízor, gauč, terasa' },
      { title: '1× kuchynský kút', text: 'chladnička, mikrovlnná rúra, rýchlovarná kanvica, keramická varná doska' },
      { title: '1× kúpeľňa s toaletou', text: 'sušič na vlasy, WC, umývadlo, sprchovací kút, uteráky' }
    ],
    images: [
      'apartman-s-vyhladom-na-hori1.jpg',
      'apartman-s-vyhladom-na-hori2.jpg',
      'apartman-s-vyhladom-na-hori6.jpg',
      'apartman-s-vyhladom-na-hori7.jpg',
      '174527960.jpg'
    ]
  },
  {
    id: 'podkrovny-mezonetovy-apartman',
    name: 'Podkrovný mezonetový apartmán',
    type: 'Apartmán',
    capacity: 4,
    beds: '2× manželská posteľ',
    bedrooms: '2 spálne',
    size: '25 m²',
    floor: 'Podkrovie – mezonet',
    minNights: 1,
    tags: ['Mezonet', 'Balkón', 'Dve spálne', 'Kuchynský kút', 'WiFi'],
    equipment: ['internet (WiFi)', 'balkón', 'satelit'],
    rooms: [
      { title: '1× spálňa', text: '1× manželská posteľ (možnosť rozpojiť do jednolôžok), televízor' },
      { title: '1× spálňa', text: '1× manželská posteľ, televízor' },
      { title: '1× obývacia miestnosť', text: 'gauč' },
      { title: '1× kuchynský kút', text: 'chladnička, mikrovlnná rúra, rýchlovarná kanvica, jedálenské posedenie, keramická varná doska' },
      { title: '1× kúpeľňa s toaletou', text: 'sušič na vlasy, WC, umývadlo, sprchovací kút, uteráky' }
    ],
    images: [
      'podkrovny-mezonetovy-apartman1.jpg',
      'podkrovny-mezonetovy-apartman2.jpg',
      '122708985.jpg',
      '122709738.jpg',
      '122709833.jpg'
    ]
  }
];

/* Spoločné priestory – rovnaké pre všetky izby aj apartmány */
const SHARED = [
  { title: '1× spoločenská miestnosť', text: 'jedálenské posedenie, televízor, satelit' },
  { title: '1× kuchyňa', text: 'chladnička, elektrická rúra, kávovar, mikrovlnná rúra, rýchlovarná kanvica, mraznička, hriankovač, toastovač, jedálenské posedenie, keramická varná doska' },
  { title: '1× wellness', text: 'vírivka, sauna' }
];

/* Galéria – spoločné priestory, exteriér, záhrada, okolie */
const GALLERY = [
  ['108117237.jpg', 'Vila House Family – pohľad z ulice'],
  ['164916761.jpg', 'Záhrada s detským ihriskom a hojdačkou'],
  ['122710589.jpg', 'Spoločenská miestnosť s jedálňou'],
  ['20898318.jpg',  'Výhľad na Vysoké Tatry zo strešného okna'],
  ['122709590.jpg', 'Vila v zimnom večere'],
  ['138633883.jpg', 'Raňajkový bufet'],
  ['122712597.jpg', 'Spoločná kuchyňa'],
  ['164917180.jpg', 'Záhrada s altánkom a hojdačkou'],
  ['122712580.jpg', 'Vírivka'],
  ['174529054.jpg', 'Finská sauna'],
  ['122712657.jpg', 'Relaxačná zóna pri wellness'],
  ['20898452.jpg',  'Panoráma Vysokých Tatier z vily'],
  ['171303825.jpg', 'Parkovanie pri objekte'],
  ['164916453.jpg', 'Interiér – schodisko s červenými dverami'],
  ['122712081.jpg', 'Kúpeľňa so sprchovým kútom'],
  ['20898279.jpg',  'Záhrada s bicyklami a hracími prvkami'],
  ['138524100.jpg', 'Schodisko vily'],
  ['122710261.jpg', 'Obývacia časť s jedálenským posedením'],
  ['138633889.jpg', 'Raňajky – domáci tanier'],
  ['21950787.jpg',  'Kvety a trávnik v záhrade'],
  ['164918767.jpg', 'Vstup do vily'],
  ['174528481.jpg', 'Kuchyňa – druhý pohľad'],
  ['122709592.jpg', 'Vila House Family v zime'],
  ['122710318.jpg', 'Detail interiéru – večerná atmosféra'],
  ['502020030.jpg', 'Kniha návštev'],
  ['122712608.jpg', 'Romantické privítanie v izbe'],
  ['171304023.jpg', 'Dvor a vstupná časť vily'],
  ['20898202.jpg',  'Vila House Family s domácim miláčkom'],
  ['122710125.jpg', 'Vila v zimnej noci'],
  ['164916633.jpg', 'Vila a parkovacie miesta']
];

/* ===================== POMOCNÉ FUNKCIE ===================== */

const $  = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const esc = (s) => String(s).replace(/[&<>"']/g, c => (
  { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]
));

const ICO_GUEST = '<svg viewBox="0 0 24 24"><circle cx="12" cy="8" r="3.4"/><path d="M5 20c0-3.6 3.1-5.6 7-5.6s7 2 7 5.6"/></svg>';
const ICO_BED   = '<svg viewBox="0 0 24 24"><path d="M3 18v-7h18v7M3 18h18M6 11V8h5v3"/></svg>';
const ICO_SIZE  = '<svg viewBox="0 0 24 24"><path d="M4 4h16v16H4zM4 9h5M15 20v-5"/></svg>';
const ICO_MOON  = '<svg viewBox="0 0 24 24"><path d="M20 14.5A8 8 0 1 1 9.5 4a6.5 6.5 0 0 0 10.5 10.5Z"/></svg>';

/* ===================== KARTY IZIEB ===================== */

function roomCard(room, index) {
  const meta = [
    `<span>${ICO_GUEST} max. ${room.capacity} ${room.capacity === 1 ? 'osoba' : room.capacity < 5 ? 'osoby' : 'osôb'}</span>`,
    `<span>${ICO_BED} ${esc(room.bedrooms)}</span>`,
    `<span>${ICO_SIZE} ${esc(room.size)}</span>`,
    `<span>${ICO_MOON} min. ${room.minNights} noc</span>`
  ].join('');

  return `
  <button class="room-card reveal" data-room="${room.id}" aria-haspopup="dialog"
          style="transition-delay:${Math.min(index, 6) * 60}ms">
    <div class="room-thumb">
      <img src="${IMG}${room.images[0]}" alt="${esc(room.name)}" loading="lazy">
      <span class="room-badge">${esc(room.type)}</span>
      <span class="room-count">${room.images.length} fotiek</span>
    </div>
    <div class="room-body">
      <h3>${esc(room.name)}</h3>
      <div class="room-meta">${meta}</div>
      <ul class="room-tags">${room.tags.map(t => `<li>${esc(t)}</li>`).join('')}</ul>
      <div class="room-foot">
        <span class="room-price">35 €<small>osoba / noc</small></span>
        <span class="room-more">Zobraziť detail</span>
      </div>
    </div>
  </button>`;
}

function renderRooms() {
  // Karty vkladáme PRED rezervačný panel (.rooms-cta), ktorý je už v HTML
  // ako posledná položka mriežky – tak stojí vpravo od poslednej karty.
  $('#rooms').insertAdjacentHTML('afterbegin', ROOMS.map(roomCard).join(''));
}

/* ===================== DETAIL IZBY (MODÁL) ===================== */

let modalGallery = [];   // aktuálne fotky v modále
let modalIndex = 0;
let lastFocused = null;

function roomDetailHTML(room) {
  const subParts = [room.floor, `Rozloha: ${room.size}`].filter(Boolean);

  return `
  <div class="rd">
    <div class="rd-info">
      <p class="rd-title">${esc(room.name)}</p>
      <p class="rd-cap">1 ${room.type === 'Apartmán' ? 'apartmán' : 'izba'} pre max. ${room.capacity} ${room.capacity < 5 ? 'osoby' : 'osôb'}</p>
      <p class="rd-sub">${subParts.map(esc).join(' · ')}</p>

      <div class="rd-priceline">
        <b>35 €</b><span>/ osoba / noc &nbsp;·&nbsp; celoročne &nbsp;·&nbsp; min. ${room.minNights} noc</span>
      </div>

      <div class="rd-block">
        <h4>Vybavenie</h4>
        <p>${room.equipment.map(esc).join(', ')}</p>
      </div>

      <div class="rd-block">
        <h4>Miestnosti / izby</h4>
        <ul>${room.rooms.map(r => `<li><strong>${esc(r.title)}</strong>: ${esc(r.text)}</li>`).join('')}</ul>
      </div>

      <div class="rd-block">
        <h4>Spoločné priestory</h4>
        <ul>${SHARED.map(r => `<li><strong>${esc(r.title)}</strong>: ${esc(r.text)}</li>`).join('')}</ul>
      </div>

      <p class="note">Ceny stanovuje majiteľ ubytovania. Presnú cenu podľa termínu a rezerváciu
        vykonáte na portáli Hauzi.sk.</p>

      <div class="rd-cta">
        <a class="btn btn-primary" href="${BOOKING_URL}" target="_blank" rel="noopener">Rezervovať ubytovanie</a>
        <a class="btn btn-outline" href="#kontakt" data-close>Kontakt</a>
      </div>
    </div>

    <div class="rd-gallery">
      <div class="rd-main" id="rdMain">
        <img src="${IMG}${room.images[0]}" alt="${esc(room.name)}">
        ${room.images.length > 1 ? `
          <button class="rd-arrow prev" data-rd-prev aria-label="Predchádzajúca fotka">&#10094;</button>
          <button class="rd-arrow next" data-rd-next aria-label="Ďalšia fotka">&#10095;</button>` : ''}
      </div>
      ${room.images.length > 1 ? `
      <div class="rd-thumbs">
        ${room.images.map((src, i) => `
          <button data-rd-thumb="${i}" class="${i === 0 ? 'active' : ''}" aria-label="Fotka ${i + 1}">
            <img src="${IMG}${src}" alt="" loading="lazy">
          </button>`).join('')}
      </div>` : ''}
    </div>
  </div>`;
}

function openRoom(id) {
  const room = ROOMS.find(r => r.id === id);
  if (!room) return;

  lastFocused = document.activeElement;
  modalGallery = room.images.map(src => ({ src: IMG + src, alt: room.name }));
  modalIndex = 0;

  $('#modalTitle').textContent = room.name;
  $('#modalBody').innerHTML = roomDetailHTML(room);
  $('#modalBody').scrollTop = 0;

  const modal = $('#roomModal');
  modal.hidden = false;
  document.body.classList.add('locked');
  $('.modal-close', modal).focus();
}

function closeRoom() {
  $('#roomModal').hidden = true;
  if ($('#lightbox').hidden) document.body.classList.remove('locked');
  if (lastFocused) lastFocused.focus();
}

function setModalImage(i) {
  if (!modalGallery.length) return;
  modalIndex = (i + modalGallery.length) % modalGallery.length;
  const img = $('#rdMain img');
  if (img) {
    img.src = modalGallery[modalIndex].src;
    img.alt = modalGallery[modalIndex].alt;
  }
  $$('[data-rd-thumb]').forEach(b =>
    b.classList.toggle('active', Number(b.dataset.rdThumb) === modalIndex)
  );
}

/* ===================== GALÉRIA + LIGHTBOX ===================== */

let lbSet = [];
let lbIndex = 0;

function renderGallery() {
  $('#gallery').innerHTML = GALLERY.map(([src, alt], i) => `
    <button data-gal="${i}" aria-label="Zväčšiť: ${esc(alt)}">
      <img src="${IMG}${src}" alt="${esc(alt)}" loading="lazy">
    </button>`).join('');
}

/* Zbalená galéria na mobile – tlačidlo odomkne zvyšok fotiek.
   Počet viditeľných fotiek riadi CSS (:nth-child), tu len prepíname triedu. */
function initGalleryToggle() {
  const gallery = $('#gallery');
  const btn = $('#galleryMore');
  if (!gallery || !btn) return;

  const hiddenCount = () =>
    $$('#gallery button').filter(b => b.offsetParent === null).length;

  const paint = () => {
    const collapsed = gallery.classList.contains('is-collapsed');
    btn.textContent = collapsed
      ? `Zobraziť celú galériu (${GALLERY.length} fotiek)`
      : 'Zobraziť menej';
    btn.setAttribute('aria-expanded', String(!collapsed));
  };

  btn.addEventListener('click', () => {
    const collapsing = !gallery.classList.contains('is-collapsed');
    gallery.classList.toggle('is-collapsed');
    paint();
    // pri zbalení sa vrátime na začiatok galérie, aby stránka „neodskočila“
    if (collapsing) {
      $('#galeria').scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  });

  paint();
  // ak sa okno zväčší nad mobil, CSS zobrazí všetko a tlačidlo sa skryje;
  // po zmenšení späť musí text tlačidla stále zodpovedať stavu
  window.addEventListener('resize', paint, { passive: true });

  // bezpečnostná poistka: keby CSS nič neskrylo, tlačidlo nemá zmysel
  if (hiddenCount() === 0 && getComputedStyle(btn.parentElement).display === 'none') {
    btn.parentElement.setAttribute('aria-hidden', 'true');
  }
}

function openLightbox(set, index) {
  lbSet = set;
  lbIndex = index;
  const lb = $('#lightbox');
  lb.hidden = false;
  document.body.classList.add('locked');
  paintLightbox();
  $('.lb-close', lb).focus();
}

function paintLightbox() {
  const item = lbSet[lbIndex];
  $('#lbImg').src = item.src;
  $('#lbImg').alt = item.alt || '';
  $('#lbCounter').textContent = `${lbIndex + 1} / ${lbSet.length}`;
  const multi = lbSet.length > 1;
  $('.lb-prev').style.display = multi ? '' : 'none';
  $('.lb-next').style.display = multi ? '' : 'none';
}

function stepLightbox(dir) {
  lbIndex = (lbIndex + dir + lbSet.length) % lbSet.length;
  paintLightbox();
}

function closeLightbox() {
  $('#lightbox').hidden = true;
  if ($('#roomModal').hidden) document.body.classList.remove('locked');
}

/* ===================== EVENTY ===================== */

document.addEventListener('click', (e) => {
  // karta izby
  const card = e.target.closest('[data-room]');
  if (card) { openRoom(card.dataset.room); return; }

  // zatvorenie modálu
  if (e.target.closest('[data-close]')) { closeRoom(); return; }

  // navigácia v modálnej galérii
  if (e.target.closest('[data-rd-prev]')) { setModalImage(modalIndex - 1); return; }
  if (e.target.closest('[data-rd-next]')) { setModalImage(modalIndex + 1); return; }

  const thumb = e.target.closest('[data-rd-thumb]');
  if (thumb) { setModalImage(Number(thumb.dataset.rdThumb)); return; }

  // klik na hlavnú fotku v modále -> lightbox
  if (e.target.closest('#rdMain img')) { openLightbox(modalGallery, modalIndex); return; }

  // galéria stránky
  const gal = e.target.closest('[data-gal]');
  if (gal) {
    openLightbox(GALLERY.map(([src, alt]) => ({ src: IMG + src, alt })), Number(gal.dataset.gal));
    return;
  }

  // lightbox ovládanie
  if (e.target.closest('[data-lb-close]')) { closeLightbox(); return; }
  if (e.target.closest('[data-lb-prev]')) { stepLightbox(-1); return; }
  if (e.target.closest('[data-lb-next]')) { stepLightbox(1); return; }
  if (e.target.id === 'lightbox') { closeLightbox(); return; }
});

document.addEventListener('keydown', (e) => {
  if (!$('#lightbox').hidden) {
    if (e.key === 'Escape') closeLightbox();
    if (e.key === 'ArrowLeft') stepLightbox(-1);
    if (e.key === 'ArrowRight') stepLightbox(1);
    return;
  }
  if (!$('#roomModal').hidden) {
    if (e.key === 'Escape') closeRoom();
    if (e.key === 'ArrowLeft') setModalImage(modalIndex - 1);
    if (e.key === 'ArrowRight') setModalImage(modalIndex + 1);
  }
});

/* ---- swipe v lightboxe (mobil) ---- */
(() => {
  let x0 = null;
  const lb = () => $('#lightbox');
  document.addEventListener('touchstart', (e) => {
    if (lb().hidden) return;
    x0 = e.touches[0].clientX;
  }, { passive: true });
  document.addEventListener('touchend', (e) => {
    if (lb().hidden || x0 === null) return;
    const dx = e.changedTouches[0].clientX - x0;
    if (Math.abs(dx) > 50) stepLightbox(dx < 0 ? 1 : -1);
    x0 = null;
  });
})();

/* ---- hlavička + mobilné menu ---- */
const header = $('#siteHeader');
const onScroll = () => header.classList.toggle('scrolled', window.scrollY > 40);
onScroll();
window.addEventListener('scroll', onScroll, { passive: true });

const navToggle = $('#navToggle');
navToggle.addEventListener('click', () => {
  const open = document.body.classList.toggle('nav-open');
  header.classList.toggle('nav-open', open);
  navToggle.setAttribute('aria-expanded', String(open));
});
$$('#nav a').forEach(a => a.addEventListener('click', () => {
  document.body.classList.remove('nav-open');
  header.classList.remove('nav-open');
  navToggle.setAttribute('aria-expanded', 'false');
}));

/* ---- reveal on scroll ---- */
function initReveal() {
  const targets = $$('.section-head, .about-text, .about-media, .feature, .room-card, .map-card, .cta-card, .dist');
  targets.forEach(t => t.classList.add('reveal'));

  if (!('IntersectionObserver' in window)) {
    targets.forEach(t => t.classList.add('in'));
    return;
  }
  const io = new IntersectionObserver((entries) => {
    entries.forEach(en => {
      if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -60px' });
  targets.forEach(t => io.observe(t));
}

/* ---- init ---- */
renderRooms();
renderGallery();
initGalleryToggle();
initReveal();
$('#year').textContent = new Date().getFullYear();
