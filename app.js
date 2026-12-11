import { ELEMENTS, MUDRAS } from './data.js';
import { getElementsHandSVG } from './illustrations.js';

const PHOTO_META = {
  gyan: {
    src: 'assets/photos/final-gyan.jpg',
    position: 'center center',
    credit: 'Wikimedia Commons (CC BY-SA)'
  },
  anjali: {
    src: 'assets/photos/final-anjali.jpg',
    position: '70% center',
    credit: 'Wikimedia Commons (CC BY-SA)'
  },
  dhyana: {
    src: 'assets/photos/final-dhyana.jpg',
    position: 'center 72%',
    credit: 'Dambulla Cave Temple · Wikimedia Commons (CC BY 4.0)'
  },
  abhaya: {
    src: 'assets/photos/final-abhaya.jpg',
    position: 'center 22%',
    credit: 'Wikimedia Commons (CC BY-SA 4.0)'
  },
  prana: {
    src: 'assets/photos/final-prana.jpg',
    position: 'center center',
    credit: 'Wikimedia Commons (CC BY-SA)'
  },
  apana: {
    src: 'assets/photos/final-apana.jpg',
    position: 'center 38%',
    credit: 'Wikimedia Commons (CC BY-SA 4.0)'
  },
  padma: {
    src: 'assets/photos/final-padma.jpg',
    position: 'center center',
    credit: 'Wikimedia Commons (CC BY-SA)'
  },
  bhumisparsha: {
    src: 'assets/photos/final-bhumisparsha.jpg',
    position: 'center 38%',
    credit: 'Government Museum, Mathura · Wikimedia Commons (CC BY 3.0)'
  }
};

let activeCategory = 'all';
let activeElement = 'all';
let selectedElementId = 'fire';
let currentDialogIndex = 0;

// DOM references
const heroArtworkEl = document.getElementById('hero-artwork');
const elementsHandEl = document.getElementById('elements-hand-container');
const elementPillsEl = document.querySelector('.element-pills');
const elementDetailEl = document.getElementById('element-detail-card');
const mudraGridEl = document.getElementById('mudra-grid');
const galleryStatusEl = document.getElementById('gallery-status');
const comparisonTbodyEl = document.getElementById('comparison-tbody');

// Dialog references
const dialog = document.getElementById('mudra-dialog');
const dialogCloseBtn = document.getElementById('dialog-close-btn');
const dialogPrevBtn = document.getElementById('dialog-prev-btn');
const dialogNextBtn = document.getElementById('dialog-next-btn');

/**
 * Renders the verified real photograph for a mudra with tuned framing.
 */
function createMudraArtworkElement(mudra, { eager = false } = {}) {
  const meta = PHOTO_META[mudra.id];
  const img = document.createElement('img');
  img.src = meta.src;
  img.alt = `${mudra.name} (${mudra.translation}): ${mudra.appearanceSummary}`;
  img.className = 'mudra-photo';
  img.style.objectPosition = meta.position;
  img.loading = eager ? 'eager' : 'lazy';
  img.decoding = 'async';
  return img;
}

/* ---------------- HERO ---------------- */
function initHero() {
  const gyan = MUDRAS.find((m) => m.id === 'gyan');
  if (gyan && heroArtworkEl) {
    heroArtworkEl.innerHTML = '';
    heroArtworkEl.appendChild(createMudraArtworkElement(gyan, { eager: true }));
  }
}

/* ---------------- FIVE ELEMENTS INTERACTIVE DIAGRAM ---------------- */
function initElementsExplorer() {
  elementsHandEl.innerHTML = getElementsHandSVG();

  // Build element pills
  elementPillsEl.innerHTML = '';
  ELEMENTS.forEach((el) => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'element-pill';
    btn.dataset.element = el.id;
    btn.setAttribute('aria-pressed', el.id === selectedElementId ? 'true' : 'false');
    btn.innerHTML = `<span class="swatch" style="background:${el.color}" aria-hidden="true"></span>${el.finger} · ${el.name}`;
    btn.addEventListener('click', () => selectElement(el.id));
    elementPillsEl.appendChild(btn);
  });

  // Wire interactive SVG finger nodes
  const fingerNodes = elementsHandEl.querySelectorAll('.finger-node');
  fingerNodes.forEach((node) => {
    const elId = node.dataset.element;
    node.addEventListener('click', () => selectElement(elId));
    node.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') selectElement(elId);
      if (e.key === ' ') e.preventDefault();
    });
    node.addEventListener('keyup', (e) => {
      if (e.key === ' ') selectElement(elId);
    });
  });

  selectElement(selectedElementId);
}

function selectElement(elementId) {
  selectedElementId = elementId;
  const el = ELEMENTS.find((item) => item.id === elementId) || ELEMENTS[0];

  // Update active pill state
  elementPillsEl.querySelectorAll('.element-pill').forEach((btn) => {
    const active = btn.dataset.element === el.id;
    btn.classList.toggle('is-active', active);
    btn.setAttribute('aria-pressed', String(active));
  });

  // Update active SVG finger state
  elementsHandEl.querySelectorAll('.finger-node').forEach((node) => {
    node.classList.toggle('is-active', node.dataset.element === el.id);
  });

  // Find mudras associated with this element
  const matchingMudras = MUDRAS.filter((m) => m.elements.includes(el.id));

  elementDetailEl.innerHTML = `
    <div class="element-badge-row">
      <span class="element-tag" style="background:${el.softBg}; color:${el.color};">
        ${el.finger} · ${el.name}
      </span>
      <span class="element-sanskrit" lang="sa">${el.sanskrit} (${el.devanagari})</span>
    </div>
    <h3>${el.name} Element — ${el.finger}</h3>
    <p class="element-qualities">${el.qualities}</p>
    <p class="element-desc">${el.description}</p>
    <p class="element-related-label">Main mudras activating ${el.name} (${matchingMudras.length})</p>
    <div class="element-mudra-links"></div>
  `;

  const linksWrap = elementDetailEl.querySelector('.element-mudra-links');
  matchingMudras.forEach((m) => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'element-mudra-btn';
    btn.textContent = m.name;
    btn.addEventListener('click', () => openMudraDialogById(m.id));
    linksWrap.appendChild(btn);
  });
}

/* ---------------- GALLERY & FILTERS ---------------- */
function initFilters() {
  document.querySelectorAll('[data-filter-category]').forEach((btn) => {
    btn.addEventListener('click', () => {
      activeCategory = btn.dataset.filterCategory;
      document.querySelectorAll('[data-filter-category]').forEach((b) => {
        const isActive = b === btn;
        b.classList.toggle('is-active', isActive);
        b.setAttribute('aria-pressed', String(isActive));
      });
      renderGallery();
    });
  });

  document.querySelectorAll('[data-filter-element]').forEach((btn) => {
    btn.addEventListener('click', () => {
      activeElement = btn.dataset.filterElement;
      document.querySelectorAll('[data-filter-element]').forEach((b) => {
        const isActive = b === btn;
        b.classList.toggle('is-active', isActive);
        b.setAttribute('aria-pressed', String(isActive));
      });
      renderGallery();
    });
  });
}

function renderGallery() {
  const filtered = MUDRAS.filter((m) => {
    const matchesCat = activeCategory === 'all' || m.category === activeCategory;
    const matchesEl = activeElement === 'all' || m.elements.includes(activeElement);
    return matchesCat && matchesEl;
  });

  galleryStatusEl.textContent =
    filtered.length === MUDRAS.length
      ? `Showing all ${MUDRAS.length} main mudras.`
      : `Showing ${filtered.length} of ${MUDRAS.length} main mudras.`;

  mudraGridEl.innerHTML = '';

  if (filtered.length === 0) {
    const empty = document.createElement('p');
    empty.textContent = 'No mudras match both filters. Try selecting “All” for one of the filters.';
    empty.style.color = 'var(--ink-muted)';
    mudraGridEl.appendChild(empty);
    return;
  }

  filtered.forEach((mudra) => {
    const card = document.createElement('article');
    card.className = 'mudra-card';

    const artBox = document.createElement('div');
    artBox.className = 'mudra-card-art';
    artBox.appendChild(createMudraArtworkElement(mudra));

    const body = document.createElement('div');
    body.className = 'mudra-card-body';
    body.innerHTML = `
      <div class="mudra-card-meta">
        <span class="mudra-category-badge">${mudra.categoryLabel}</span>
        <span class="mudra-devanagari" lang="sa">${mudra.devanagari}</span>
      </div>
      <h3>${mudra.name}</h3>
      <p class="mudra-translation">${mudra.translation}</p>
      <p class="mudra-summary">${mudra.appearanceSummary}</p>
      <div class="mudra-tags">
        <span class="mudra-tag">${mudra.elementLabel}</span>
        <span class="mudra-tag">${mudra.traditions.join(' · ')}</span>
      </div>
    `;

    const openBtn = document.createElement('button');
    openBtn.type = 'button';
    openBtn.className = 'btn mudra-card-btn';
    openBtn.setAttribute('aria-label', `Explore ${mudra.name} meaning and posture`);
    openBtn.innerHTML = `<span>Meaning &amp; Posture</span><span aria-hidden="true">→</span>`;
    openBtn.addEventListener('click', () => openMudraDialogById(mudra.id));

    body.appendChild(openBtn);
    card.appendChild(artBox);
    card.appendChild(body);
    mudraGridEl.appendChild(card);
  });
}

/* ---------------- COMPARISON TABLE ---------------- */
function renderComparisonTable() {
  comparisonTbodyEl.innerHTML = '';
  MUDRAS.forEach((mudra) => {
    const tr = document.createElement('tr');
    tr.innerHTML = `
      <th scope="row">
        <button type="button" class="table-open-btn" data-open-mudra="${mudra.id}">${mudra.name}</button>
      </th>
      <td>${mudra.translation}</td>
      <td>${mudra.appearanceSummary}</td>
      <td>${mudra.elementLabel}</td>
      <td>${mudra.chakra}</td>
      <td>${mudra.traditions.join(', ')}</td>
    `;
    comparisonTbodyEl.appendChild(tr);
  });

  comparisonTbodyEl.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-open-mudra]');
    if (btn) openMudraDialogById(btn.dataset.openMudra);
  });
}

/* ---------------- ACCESSIBLE MODAL DIALOG & FALLBACKS ---------------- */
let supportsDisplayTransition;
function canTransitionDisplay() {
  if (supportsDisplayTransition !== undefined) return supportsDisplayTransition;
  if (!window.CSS?.supports?.('transition-behavior', 'allow-discrete') || !document.body) {
    return false;
  }
  const probe = document.createElement('div');
  probe.style.cssText = 'transition: display 1s allow-discrete !important; display: block;';
  document.body.appendChild(probe);
  getComputedStyle(probe).display;
  probe.style.display = 'none';
  supportsDisplayTransition = getComputedStyle(probe).display === 'block';
  probe.remove();
  return supportsDisplayTransition;
}

function supportsTopLayerExit() {
  return window.CSS?.supports?.('overlay', 'auto') && canTransitionDisplay();
}

async function closeDialogSmoothly() {
  if (!dialog.open) return;
  if (!supportsTopLayerExit()) {
    dialog.setAttribute('data-closing', '');
    const animations = dialog.getAnimations({ subtree: true });
    if (animations.length > 0) {
      await Promise.race([
        Promise.allSettled(animations.map((a) => a.finished)),
        new Promise((r) => setTimeout(r, 1500))
      ]);
    }
    if (!dialog.hasAttribute('data-closing')) return;
    dialog.removeAttribute('data-closing');
  }
  dialog.close();
}

function openMudraDialogById(id) {
  const idx = MUDRAS.findIndex((m) => m.id === id);
  if (idx === -1) return;
  currentDialogIndex = idx;
  populateDialog(MUDRAS[currentDialogIndex]);
  if (!dialog.open) {
    dialog.removeAttribute('data-closing');
    dialog.showModal();
  }
}

function populateDialog(mudra) {
  document.getElementById('dialog-category').textContent = mudra.categoryLabel;
  document.getElementById('dialog-title').textContent = mudra.name;
  document.getElementById('dialog-sanskrit').innerHTML =
    `<span lang="sa">${mudra.sanskrit} (${mudra.devanagari})</span> · ${mudra.altName}`;
  document.getElementById('dialog-translation').textContent = `“${mudra.translation}”`;
  document.getElementById('dialog-meaning').textContent = mudra.meaning;
  document.getElementById('dialog-practice').textContent = mudra.practice;
  document.getElementById('dialog-counter').textContent = `${currentDialogIndex + 1} / ${MUDRAS.length}`;

  const artContainer = document.getElementById('dialog-art');
  artContainer.innerHTML = '';
  artContainer.appendChild(createMudraArtworkElement(mudra, { eager: true }));

  const assocEl = document.getElementById('dialog-associations');
  assocEl.innerHTML = `
    <div>
      <dt>Element(s)</dt>
      <dd>${mudra.elementLabel}</dd>
    </div>
    <div>
      <dt>Chakra</dt>
      <dd>${mudra.chakra}</dd>
    </div>
    <div>
      <dt>Traditions</dt>
      <dd>${mudra.traditions.join(', ')}</dd>
    </div>
    <div>
      <dt>Associated With</dt>
      <dd>${mudra.associatedWith}</dd>
    </div>
  `;

  const stepsEl = document.getElementById('dialog-steps');
  stepsEl.innerHTML = '';
  mudra.howToForm.forEach((step) => {
    const li = document.createElement('li');
    li.textContent = step;
    stepsEl.appendChild(li);
  });

  const benefitsEl = document.getElementById('dialog-benefits');
  benefitsEl.innerHTML = '';
  mudra.benefits.forEach((item) => {
    const li = document.createElement('li');
    li.textContent = item;
    benefitsEl.appendChild(li);
  });
}

function initDialogControls() {
  dialogCloseBtn.addEventListener('click', closeDialogSmoothly);

  dialogPrevBtn.addEventListener('click', () => {
    currentDialogIndex = (currentDialogIndex - 1 + MUDRAS.length) % MUDRAS.length;
    populateDialog(MUDRAS[currentDialogIndex]);
  });

  dialogNextBtn.addEventListener('click', () => {
    currentDialogIndex = (currentDialogIndex + 1) % MUDRAS.length;
    populateDialog(MUDRAS[currentDialogIndex]);
  });

  // Smooth exit for Esc / native close requests
  dialog.addEventListener('cancel', (event) => {
    if (!supportsTopLayerExit()) {
      event.preventDefault();
      closeDialogSmoothly();
    }
  });

  // Fallback light-dismiss for browsers without closedby="any" support (e.g., Safari)
  if (!('closedBy' in HTMLDialogElement.prototype)) {
    dialog.addEventListener('click', (event) => {
      if (event.target !== dialog) return;
      const rect = dialog.getBoundingClientRect();
      const isDialogContent =
        rect.top <= event.clientY &&
        event.clientY <= rect.top + rect.height &&
        rect.left <= event.clientX &&
        event.clientX <= rect.left + rect.width;
      if (isDialogContent) return;
      closeDialogSmoothly();
    });
  }
}

/* ---------------- BOOTSTRAP ---------------- */
initHero();
initElementsExplorer();
initFilters();
renderGallery();
renderComparisonTable();
initDialogControls();
