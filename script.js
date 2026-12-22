// UNDERATED Lagos — The Highway Edition (Lekki-Ikoyi Link Bridge Landing Page)
const PRODUCTS = [
  {
    id: 'underated-highway-piece',
    title: 'Highway Piece Tee',
    subtitle: '240 GSM • Lekki-Ikoyi Drop',
    price_ngn: 15000,
    collection: 'tees',
    image: 'assets/underated/highway-piece.webp',
    heroImage: 'assets/underated/hero-highway-piece.webp',
    gallery: ['assets/underated/highway-piece.webp', 'assets/bridge-aerial.webp'],
    isEditorial: false,
    sizes: { XS: 5, S: 5, M: 5, L: 5, XL: 5, XXL: 0 },
    description:
      'Heavyweight boxy cotton tee featuring monumental architectural stipple artwork of the iconic Lekki-Ikoyi cable bridge with right sleeve UNDERATED signature hit.'
  },
  {
    id: 'underated-timeless-blue',
    title: 'Timeless Tee (Blue)',
    subtitle: '240 GSM • Mineral Indigo',
    price_ngn: 15000,
    collection: 'tees',
    image: 'assets/underated/timeless-blue.webp',
    heroImage: 'assets/underated/hero-timeless-blue.webp',
    gallery: ['assets/underated/timeless-blue.webp'],
    isEditorial: false,
    sizes: { XS: 5, S: 5, M: 5, L: 5, XL: 5, XXL: 0 },
    description:
      'Mineral wash indigo blue heavyweight 240 GSM cotton tee featuring signature airbrushed woman profile stipple graphic on chest and lower UNDERATED branding. Boxy streetwear drape.'
  },
  {
    id: 'underated-armed',
    title: 'Armed Camo Tee',
    subtitle: '240 GSM • Jet Black',
    price_ngn: 15000,
    collection: 'tees',
    image: 'assets/underated/armed-camo.webp',
    heroImage: 'assets/underated/hero-armed-camo.webp',
    gallery: ['assets/underated/armed-camo.webp', 'assets/underated/slide-7.webp'],
    isEditorial: false,
    sizes: { XS: 5, S: 5, M: 5, L: 5, XL: 5, XXL: 0 },
    description:
      'Heavyweight 240 GSM combed cotton tee in jet black featuring military woodland camouflage UNDERATED lettering across chest. Relaxed boxy streetwear fit as seen in the lookbook.'
  },
  {
    id: 'underated-dangerous',
    title: 'Dangerous Pink Camo Tee',
    subtitle: '240 GSM • Optic White',
    price_ngn: 15000,
    collection: 'tees',
    image: 'assets/underated/dangerous-pink-camo.webp',
    heroImage: 'assets/underated/hero-dangerous-pink-camo.webp',
    gallery: ['assets/underated/dangerous-pink-camo.webp', 'assets/underated/slide-8.webp'],
    isEditorial: false,
    sizes: { XS: 5, S: 5, M: 5, L: 5, XL: 5, XXL: 0 },
    description:
      'Optic white heavyweight combed cotton tee with razor-sharp pink camo UNDERATED chest insignia. Signature boxy silhouette with reinforced ribbed collar as seen in the lookbook.'
  },
  {
    id: 'underated-state',
    title: 'Underated State Tee',
    subtitle: '240 GSM • Essential Black',
    price_ngn: 10000,
    collection: 'tees',
    image: 'assets/underated/state-logo.webp',
    heroImage: 'assets/underated/hero-state-logo.webp',
    gallery: ['assets/underated/state-logo.webp'],
    isEditorial: false,
    sizes: { XS: 5, S: 5, M: 5, L: 5, XL: 5, XXL: 0 },
    description:
      'Jet black heavyweight 240 GSM cotton tee featuring distressed industrial block stencil UNDERATED lettering across chest. Clean essential streetwear staple.'
  },
  {
    id: 'underated-street-swag',
    title: 'Street Swag Jersey',
    subtitle: 'Technical Mesh • Lagos NG',
    price_ngn: 25000,
    collection: 'jerseys',
    image: 'assets/underated/street-swag.webp',
    heroImage: 'assets/underated/hero-street-swag.webp',
    gallery: ['assets/underated/street-swag.webp'],
    isEditorial: false,
    sizes: { XS: 5, S: 5, M: 5, L: 5, XL: 5, XXL: 0 },
    description:
      'Sublimated technical mesh football jersey with knit polo collar, V-neck insert, URD badge, Lagos NG insignia, and FLY ASF / SWAG sleeve graphics.'
  },
  {
    id: 'underated-cuffs',
    title: 'Underated Cuffs Longsleeve',
    subtitle: 'Double-Sleeve • Chrome Tribal',
    price_ngn: 20000,
    collection: 'longsleeves',
    image: 'assets/underated/cuffs-longsleeve.webp',
    heroImage: 'assets/underated/hero-cuffs-longsleeve.webp',
    gallery: ['assets/underated/cuffs-longsleeve.webp'],
    isEditorial: false,
    sizes: { XS: 5, S: 5, M: 5, L: 5, XL: 5, XXL: 0 },
    description:
      'Layered double-sleeve tee featuring heavy black tee body with gothic tribal UNDERATED chrome chest logo and contrast white long sleeves with full sleeve tribal graphics.'
  },
  {
    id: 'underated-timeless-black',
    title: 'Timeless Tee (Black)',
    subtitle: '240 GSM • Acid Charcoal',
    price_ngn: 15000,
    collection: 'tees',
    image: 'assets/underated/timeless-black.webp',
    heroImage: 'assets/underated/hero-timeless-black.webp',
    gallery: ['assets/underated/timeless-black.webp'],
    isEditorial: false,
    sizes: { XS: 5, S: 5, M: 5, L: 5, XL: 5, XXL: 0 },
    description:
      'Vintage washed charcoal black 240 GSM heavy combed cotton tee. Subtle acid wash patina with iconic airbrushed profile stipple graphics.'
  },
  {
    id: 'comic-burst-tee',
    title: 'Comic Burst Graphic Tee',
    subtitle: '250 GSM • Heavyweight Drop',
    price_ngn: 12000,
    collection: 'tees',
    image: 'assets/underated/slide-6.webp',
    gallery: ['assets/underated/slide-6.webp'],
    isEditorial: true,
    sizes: { XS: 5, S: 5, M: 5, L: 5, XL: 5, XXL: 0 },
    description:
      'Heavyweight 250 GSM premium cotton tee featuring high-density explosive comic UNDERATED graphics on chest. Drop shoulder oversized streetwear fit with reinforced ribbed collar.'
  }
];

const HERO_GARMENTS = PRODUCTS.filter((p) => !p.isEditorial);

const SHIPPING_RATES = {
  lagos: 3000,
  other: 5000
};

const state = {
  filter: 'all',
  selectedSize: 'L',
  highwaySize: 'L',
  activeProduct: null,
  shippingRegion: 'lagos',
  bag: []
};

const siteHeader = document.getElementById('siteHeader');
const productGrid = document.getElementById('productGrid');
const bagCount = document.getElementById('bagCount');
const bagDrawer = document.getElementById('bagDrawer');
const bagItems = document.getElementById('bagItems');
const bagSubtotal = document.getElementById('bagSubtotal');
const bagShipping = document.getElementById('bagShipping');
const bagTotal = document.getElementById('bagTotal');
const shippingRegionSelect = document.getElementById('shippingRegion');
const checkoutMsg = document.getElementById('checkoutMsg');

const productModal = document.getElementById('productModal');
const modalImageBox = document.getElementById('modalImageBox');
const modalImg = document.getElementById('modalImg');
const modalThumbs = document.getElementById('modalThumbs');
const modalBadge = document.getElementById('modalBadge');
const modalTitle = document.getElementById('modalTitle');
const modalPrice = document.getElementById('modalPrice');
const modalDesc = document.getElementById('modalDesc');

const nairaFormatter = new Intl.NumberFormat('en-NG', {
  style: 'currency',
  currency: 'NGN',
  maximumFractionDigits: 0
});

function formatNaira(amount) {
  return nairaFormatter.format(amount);
}

function renderProducts() {
  const filtered =
    state.filter === 'all'
      ? PRODUCTS
      : PRODUCTS.filter((p) => p.collection === state.filter);

  productGrid.innerHTML = filtered
    .map(
      (product, idx) => `
      <article class="product-card reveal-on-scroll" style="transition-delay: ${Math.min(idx * 55, 300)}ms;" data-product-id="${product.id}">
        <div class="product-thumb ${product.isEditorial ? 'is-editorial' : ''}" role="button" tabindex="0" aria-label="Inspect ${product.title}">
          <img src="${product.image}" alt="${product.title}" loading="lazy" />
          <button type="button" class="quick-add-badge" data-quick-add="${product.id}">+ Quick Add</button>
        </div>
        <div class="product-meta">
          <h3 class="product-title">${product.title}</h3>
          <p class="product-subtitle">${product.subtitle}</p>
          <p class="product-price">${formatNaira(product.price_ngn)}</p>
        </div>
      </article>
    `
    )
    .join('');

  observeRevealElements();
}

function setFilter(filter) {
  state.filter = filter;
  document.querySelectorAll('.filter-pill').forEach((btn) => {
    const isActive = btn.dataset.filter === filter;
    btn.classList.toggle('active', isActive);
    btn.setAttribute('aria-selected', String(isActive));
  });
  document.querySelectorAll('.nav-link[data-filter]').forEach((link) => {
    link.classList.toggle('active', link.dataset.filter === filter);
  });
  renderProducts();
}

function setModalImage(src, isEditorial) {
  modalImg.src = src;
  modalImageBox.classList.toggle('is-editorial', isEditorial);
}

function openProductModal(productId) {
  const product = PRODUCTS.find((p) => p.id === productId);
  if (!product) return;
  state.activeProduct = product;
  modalBadge.textContent = `UNDERATED // ${product.collection.toUpperCase()}`;
  modalTitle.textContent = product.title;
  modalPrice.textContent = formatNaira(product.price_ngn);
  modalDesc.textContent = product.description;
  modalImg.alt = product.title;
  setModalImage(product.gallery[0], product.isEditorial);

  if (product.gallery.length > 1) {
    modalThumbs.hidden = false;
    modalThumbs.innerHTML = product.gallery
      .map(
        (src, idx) => `
        <button type="button" class="modal-thumb-btn ${idx === 0 ? 'active' : ''}" data-thumb-idx="${idx}" aria-label="View angle ${idx + 1}">
          <img src="${src}" alt="${product.title} view ${idx + 1}" />
        </button>
      `
      )
      .join('');
  } else {
    modalThumbs.hidden = true;
    modalThumbs.innerHTML = '';
  }

  document.querySelectorAll('.size-btn[data-size]').forEach((btn) => {
    const sz = btn.dataset.size;
    const inStock = (product.sizes[sz] ?? 0) > 0;
    btn.disabled = !inStock;
    btn.classList.toggle('sold-out', !inStock);
    if (!inStock && state.selectedSize === sz) {
      state.selectedSize = 'L';
    }
    btn.classList.toggle('active', btn.dataset.size === state.selectedSize && inStock);
  });

  productModal.hidden = false;
}

function closeProductModal() {
  productModal.hidden = true;
}

function addToBag(productId, size = 'L') {
  const product = PRODUCTS.find((p) => p.id === productId);
  if (!product) return;
  const existing = state.bag.find((item) => item.id === productId && item.size === size);
  if (existing) {
    existing.qty += 1;
  } else {
    state.bag.push({ ...product, size, qty: 1 });
  }
  checkoutMsg.hidden = true;
  renderBag();
}

function updateQty(index, delta) {
  const item = state.bag[index];
  if (!item) return;
  item.qty += delta;
  if (item.qty <= 0) {
    state.bag.splice(index, 1);
  }
  renderBag();
}

function renderBag() {
  const totalCount = state.bag.reduce((sum, item) => sum + item.qty, 0);
  const subtotal = state.bag.reduce((sum, item) => sum + item.price_ngn * item.qty, 0);
  const shipping = totalCount > 0 ? SHIPPING_RATES[state.shippingRegion] : 0;
  const grandTotal = subtotal + shipping;

  bagCount.textContent = String(totalCount);
  bagSubtotal.textContent = formatNaira(subtotal);
  bagShipping.textContent = formatNaira(shipping);
  bagTotal.textContent = formatNaira(grandTotal);

  if (state.bag.length === 0) {
    bagItems.innerHTML = '<p class="bag-empty">Your cart is empty.</p>';
    return;
  }

  bagItems.innerHTML = state.bag
    .map(
      (item, idx) => `
      <div class="bag-item">
        <img src="${item.image}" alt="${item.title}" />
        <div>
          <div class="bag-item-title">${item.title}</div>
          <div class="bag-item-meta">Size ${item.size} • ${formatNaira(item.price_ngn)}</div>
        </div>
        <div class="bag-item-controls">
          <button type="button" class="qty-btn" data-qty-idx="${idx}" data-delta="-1" aria-label="Decrease quantity">-</button>
          <span>${item.qty}</span>
          <button type="button" class="qty-btn" data-qty-idx="${idx}" data-delta="1" aria-label="Increase quantity">+</button>
        </div>
      </div>
    `
    )
    .join('');
}

// Exact TravelGo 3D Cylinder (perspective(500px), 6 arms @ 30deg, R = 570px, 12 inward-facing cards)
const travelgoWrapper = document.getElementById('travelgoWrapper');
const travelgoArms = document.getElementById('travelgoArms');

const ARM_ANGLES = [0, 30, 60, 90, 120, 150];
const AUTO_ROTATE_DEG_PER_SEC = 10;
const DRAG_SENSITIVITY = 0.19;

let currentAngle = 0;
let targetAngle = 0;
let autoSpinActive = true;
let isDragging = false;
let dragStartX = 0;
let dragMoved = false;
let lastFrameTime = performance.now();

function initTravelGo3DCarousel() {
  if (!travelgoArms || !travelgoWrapper) return;

  const RIGHT_SLOTS = [0, 1, 2, 3, 4, 5];
  const LEFT_SLOTS = [6, 7, 0, 2, 4, 5];

  travelgoArms.innerHTML = ARM_ANGLES.map((armDeg, armIdx) => {
    const rightProduct = HERO_GARMENTS[RIGHT_SLOTS[armIdx] % HERO_GARMENTS.length];
    const leftProduct = HERO_GARMENTS[LEFT_SLOTS[armIdx] % HERO_GARMENTS.length];
    return `
      <div class="travelgo-arm" style="transform: rotateY(${armDeg}deg);">
        <button type="button" class="travelgo-card card-left" data-product-id="${leftProduct.id}" aria-label="View ${leftProduct.title}">
          <img src="${leftProduct.heroImage || leftProduct.image}" alt="${leftProduct.title}" draggable="false" decoding="async" />
        </button>
        <button type="button" class="travelgo-card card-right" data-product-id="${rightProduct.id}" aria-label="View ${rightProduct.title}">
          <img src="${rightProduct.heroImage || rightProduct.image}" alt="${rightProduct.title}" draggable="false" decoding="async" />
        </button>
      </div>
    `;
  }).join('');

  travelgoArms.querySelectorAll('.travelgo-card').forEach((card) => {
    card.addEventListener('mouseenter', () => {
      autoSpinActive = false;
    });
    card.addEventListener('mouseleave', () => {
      if (!isDragging) autoSpinActive = true;
    });
  });

  let dragStartY = 0;

  travelgoWrapper.addEventListener('pointerdown', (e) => {
    isDragging = true;
    dragMoved = false;
    autoSpinActive = false;
    dragStartX = e.clientX;
    dragStartY = e.clientY;
    travelgoWrapper.classList.add('dragging');
  });

  window.addEventListener('pointermove', (e) => {
    if (!isDragging) return;
    const dx = e.clientX - dragStartX;
    const dy = e.clientY - dragStartY;
    if (Math.abs(dx) > 5) dragMoved = true;
    // Allow natural vertical touch scrolling on mobile without fighting the user
    if (e.pointerType === 'touch' && Math.abs(dy) > Math.abs(dx) && Math.abs(dy) > 10) {
      return;
    }
    dragStartX = e.clientX;
    dragStartY = e.clientY;
    targetAngle -= dx * DRAG_SENSITIVITY;
  });

  function endDrag() {
    if (!isDragging) return;
    isDragging = false;
    autoSpinActive = true;
    travelgoWrapper.classList.remove('dragging');
    setTimeout(() => {
      dragMoved = false;
    }, 60);
  }

  window.addEventListener('pointerup', endDrag);
  window.addEventListener('pointercancel', endDrag);
}

// Smooth Multi-Plane Scroll Choreography:
// Opening (p = 0): Pure Clear Blue Sky + UNDERATED + 3D Spinning Clothes ONLY.
// On Scroll (p = 0 -> 1): Clothes lift away while the Lekki-Ikoyi Bridge Top rises from below,
// Left & Right Cloud Banks glide in from the sides, and Soaring Birds sweep in from both flanks!
const heroScrollTrack = document.getElementById('heroScrollTrack');
const heroBgLayer = document.getElementById('heroBgLayer');
const cloudsAmbientLayer = document.getElementById('cloudsAmbientLayer');
const cloudsLeftLayer = document.getElementById('cloudsLeftLayer');
const cloudsRightLayer = document.getElementById('cloudsRightLayer');
const birdsLeftLayer = document.getElementById('birdsLeftLayer');
const birdsRightLayer = document.getElementById('birdsRightLayer');
const oceanBackLayer = document.getElementById('oceanBackLayer');
const oceanLeftLayer = document.getElementById('oceanLeftLayer');
const oceanRightLayer = document.getElementById('oceanRightLayer');
const pylonLayer = document.getElementById('pylonLayer');
const pylonSharpImg = document.getElementById('pylonSharpImg');
const pylonBlurImg = document.getElementById('pylonBlurImg');
const heroBottomMist = document.getElementById('heroBottomMist');
const heroTop = document.getElementById('heroTop');
const heroTeesStage = document.getElementById('heroTeesStage');
const originalsWordmark = document.getElementById('originalsWordmark');
const bridgeCoords = document.getElementById('bridgeCoords');
const scrollCue = document.getElementById('scrollCue');

const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

let targetScrollProgress = 0;
let smoothScrollProgress = 0;
let lastRawScrollY = window.scrollY;
let heroInView = true;
const pointer = { tx: 0, ty: 0, x: 0, y: 0 };

function computeTargetScrollProgress() {
  const y = window.scrollY;
  siteHeader.classList.toggle('scrolled', y > 32);

  if (!heroScrollTrack) return;
  const trackH = heroScrollTrack.offsetHeight;
  heroInView = y < trackH + 140;
  const maxTrackScroll = Math.max(1, trackH - window.innerHeight);
  targetScrollProgress = Math.max(0, Math.min(1, y / maxTrackScroll));

  const deltaY = y - lastRawScrollY;
  lastRawScrollY = y;
  if (!isDragging && Math.abs(deltaY) < 260 && y < trackH) {
    targetAngle += deltaY * 0.045;
  }
}

window.addEventListener('scroll', computeTargetScrollProgress, { passive: true });
window.addEventListener('resize', computeTargetScrollProgress, { passive: true });

if (heroScrollTrack) {
  heroScrollTrack.addEventListener('pointermove', (e) => {
    if (isDragging) return;
    pointer.tx = (e.clientX / window.innerWidth - 0.5) * 2;
    pointer.ty = (e.clientY / window.innerHeight - 0.5) * 2;
  });
  heroScrollTrack.addEventListener('pointerleave', () => {
    pointer.tx = 0;
    pointer.ty = 0;
  });
}

function clamp01(v) {
  return Math.max(0, Math.min(1, v));
}

function easeOutCubic(t) {
  return 1 - Math.pow(1 - t, 3);
}

function easeOutQuad(t) {
  return 1 - (1 - t) * (1 - t);
}

function easeInOutSine(t) {
  return -(Math.cos(Math.PI * t) - 1) / 2;
}

function animateLoop(now) {
  const dt = Math.min(0.05, (now - lastFrameTime) / 1000);
  lastFrameTime = now;

  // Pause hero/3D GPU updates completely when scrolled past the hero or tab is hidden!
  if (document.hidden || !heroInView) {
    requestAnimationFrame(animateLoop);
    return;
  }

  if (autoSpinActive && !isDragging) {
    targetAngle += dt * AUTO_ROTATE_DEG_PER_SEC;
  }

  currentAngle += (targetAngle - currentAngle) * Math.min(1, dt * 8.5);
  const isMobileViewport = window.innerWidth <= 768;
  // Skip spinning the 3D cylinder once the garments have completely faded out (zero wasted 3D GPU compositing!)
  const teesVisible = smoothScrollProgress < 0.68 || prefersReducedMotion;
  if (travelgoWrapper && teesVisible) {
    const persp = isMobileViewport ? 825 : 812;
    travelgoWrapper.style.transform = `perspective(${persp}px) rotateY(${currentAngle.toFixed(3)}deg)`;
  }

  const lerpK = Math.min(1, dt * 10);
  smoothScrollProgress += (targetScrollProgress - smoothScrollProgress) * lerpK;
  pointer.x += (pointer.tx - pointer.x) * Math.min(1, dt * 5);
  pointer.y += (pointer.ty - pointer.y) * Math.min(1, dt * 5);

  if (!prefersReducedMotion) {
    const p = smoothScrollProgress;
    const tSec = now * 0.001;
    const isMobile = window.innerWidth <= 768;

    // Smooth, proportional scroll choreography:
    // p = 0.00: Clear blue sky + airy ambient clouds + 3D spinning clothes + softly blurred bridge tips peeking at bottom
    // p = 0.05..0.36: Clouds glide in from sides & bridge rises halfway up while shirts STAY crisp & visible!
    // p = 0.36..0.66: Once bridge is halfway up & clouds are up, shirts smoothly drift upward and fade out to 0
    // p = 0.68..0.92: Full monumental lock-in (sharp bridge in blurry base mist, clouds, 3 birds, WELCOME TO LAGOS, coords)
    const topExit = easeOutCubic(clamp01((p - 0.06) / 0.34));
    const teesDrift = easeOutQuad(clamp01(p / 0.38));
    const teesFade = easeInOutSine(clamp01((p - 0.36) / 0.30));

    const bridgeIn = easeInOutSine(clamp01((p - 0.04) / 0.58));
    const cloudsIn = easeInOutSine(clamp01((p - 0.04) / 0.56));
    const oceanMerge = easeInOutSine(clamp01((p - 0.10) / 0.56));
    const oceanBackIn = easeOutCubic(clamp01((p - 0.20) / 0.48));
    const birdsLeftIn = easeInOutSine(clamp01((p - 0.12) / 0.56));
    const birdsRightIn = easeInOutSine(clamp01((p - 0.14) / 0.56));
    const wordmarkIn = easeOutCubic(clamp01((p - 0.34) / 0.34));
    const coordsIn = easeOutCubic(clamp01((p - 0.50) / 0.24));
    const horizonFade = easeOutCubic(clamp01((p - 0.88) / 0.12));

    // Gentle ambient sky + living Lagos Lagoon water motion
    const cloudDriftL = Math.sin(tSec * 0.65) * 6 * cloudsIn;
    const cloudDriftR = Math.cos(tSec * 0.58) * 6 * cloudsIn;
    const birdBobL = Math.sin(tSec * 1.35) * 5 * birdsLeftIn;
    const birdBobR = Math.cos(tSec * 1.15 + 0.8) * 5 * birdsRightIn;

    // Fluid ocean surge pulse as left & right waves collide/merge in the middle + continuous living swell
    const mergeCollision = Math.sin(clamp01((oceanMerge - 0.45) / 0.55) * Math.PI);
    const waveSwayBack = Math.sin(tSec * 0.72) * (isMobile ? 9 : 14) * oceanBackIn;
    const waveHeaveBack = Math.cos(tSec * 0.92) * 3.5 * oceanBackIn;
    const waveSwayL = Math.sin(tSec * 1.12) * (isMobile ? 7 : 11) * oceanMerge;
    const waveBobL = Math.sin(tSec * 1.42 + 0.5) * 4.5 * oceanMerge;
    const waveStretchL = 1 + Math.sin(tSec * 1.25) * 0.025 * oceanMerge;
    const waveSwayR = Math.cos(tSec * 1.04 + 0.9) * (isMobile ? 7 : 11) * oceanMerge;
    const waveBobR = Math.cos(tSec * 1.34 + 1.1) * 4.5 * oceanMerge;
    const waveStretchR = 1 + Math.cos(tSec * 1.20) * 0.025 * oceanMerge;

    // 1. Plane 1: Pure Clear Blue Sky (subtle cinema dolly + gentle mouse shift)
    if (heroBgLayer) {
      const bgScale = 1 + bridgeIn * 0.07;
      const bgY = -bridgeIn * 14 + pointer.y * -5;
      const bgX = pointer.x * -6;
      heroBgLayer.style.transform = `translate3d(${bgX.toFixed(1)}px, ${bgY.toFixed(1)}px, 0) scale(${bgScale.toFixed(3)})`;
    }

    // 1b. Airy Ambient Starter Clouds on the opening sky (gentle calm breeze; fades out smoothly as big clouds enter)
    if (cloudsAmbientLayer) {
      const breezeX = Math.sin(tSec * 0.36) * (isMobile ? 9 : 14);
      const breezeY = Math.cos(tSec * 0.28) * 4;
      const ambFade = easeOutCubic(clamp01((p - 0.08) / 0.44));
      const ambOpacity = 0.88 * (1 - ambFade);
      const ambScale = 1 + ambFade * 0.07;
      const ambY = -ambFade * 28 + breezeY + pointer.y * 3;
      const ambX = breezeX + pointer.x * 6;
      cloudsAmbientLayer.style.transform = `translate3d(${ambX.toFixed(1)}px, ${ambY.toFixed(1)}px, 0) scale(${ambScale.toFixed(3)})`;
      cloudsAmbientLayer.style.opacity = ambOpacity.toFixed(3);
    }

    // 2. Left Cloud Bank: glides smoothly IN from the LEFT side
    if (cloudsLeftLayer) {
      const startX = isMobile ? -72 : -58;
      const xVw = startX * (1 - cloudsIn);
      const yPx = 28 * (1 - cloudsIn) + cloudDriftL + pointer.y * 4;
      const pxShift = pointer.x * 10;
      const scale = 1.04 - 0.04 * cloudsIn;
      const opacity = clamp01(cloudsIn * 1.5);
      cloudsLeftLayer.style.transform = `translate3d(calc(${xVw.toFixed(2)}vw + ${pxShift.toFixed(1)}px), ${yPx.toFixed(1)}px, 0) scale(${scale.toFixed(3)})`;
      cloudsLeftLayer.style.opacity = opacity.toFixed(3);
    }

    // 3. Right Cloud Bank: glides smoothly IN from the RIGHT side
    if (cloudsRightLayer) {
      const startX = isMobile ? 72 : 58;
      const xVw = startX * (1 - cloudsIn);
      const yPx = 32 * (1 - cloudsIn) + cloudDriftR + pointer.y * 5;
      const pxShift = pointer.x * 12;
      const scale = 1.04 - 0.04 * cloudsIn;
      const opacity = clamp01(cloudsIn * 1.5);
      cloudsRightLayer.style.transform = `translate3d(calc(${xVw.toFixed(2)}vw + ${pxShift.toFixed(1)}px), ${yPx.toFixed(1)}px, 0) scale(${scale.toFixed(3)})`;
      cloudsRightLayer.style.opacity = opacity.toFixed(3);
    }

    // 4. WELCOME TO LAGOS: rises cleanly behind the bridge top & between the clouds (full vibrant red!)
    if (originalsWordmark) {
      const origY = 74 * (1 - wordmarkIn) - wordmarkIn * (isMobile ? 8 : 14) + pointer.y * 7;
      const origX = pointer.x * (isMobile ? 4 : 14);
      const origScale = isMobile ? (0.90 + wordmarkIn * 0.10) : (0.86 + wordmarkIn * 0.18);
      const origOpacity = wordmarkIn * (1 - horizonFade * 0.25);
      originalsWordmark.style.transform = `translate3d(calc(-50% + ${origX.toFixed(1)}px), ${origY.toFixed(1)}px, 0) scale(${origScale.toFixed(3)})`;
      originalsWordmark.style.opacity = origOpacity.toFixed(3);
    }

    // 5. Bridge Top / Lekki-Ikoyi Twin Pylon (ZERO live GPU filter: blur()! Pure pre-baked opacity crossfade!)
    if (pylonLayer) {
      const pyStartPct = isMobile ? 38 : 64;
      const pyYPct = pyStartPct * (1 - bridgeIn);
      const pyX = pointer.x * (isMobile ? 6 : 16);
      const pyYMouse = Math.max(0, pointer.y * 6);
      const pyScale = (isMobile ? 0.92 : 0.90) + bridgeIn * (isMobile ? 0.10 : 0.14);
      const pyOpacity = 0.92 + bridgeIn * 0.08;
      pylonLayer.style.transform = `translate3d(${pyX.toFixed(1)}px, calc(${pyYPct.toFixed(2)}% + ${pyYMouse.toFixed(1)}px), 0) scale(${pyScale.toFixed(3)})`;
      pylonLayer.style.opacity = pyOpacity.toFixed(3);

      const blurMix = Math.pow(1 - bridgeIn, 1.25);
      if (pylonBlurImg) {
        pylonBlurImg.style.opacity = blurMix.toFixed(3);
        pylonBlurImg.style.visibility = blurMix <= 0.008 ? 'hidden' : 'visible';
      }
      if (pylonSharpImg) {
        const sharpMix = clamp01(1 - blurMix * 0.92);
        pylonSharpImg.style.opacity = sharpMix.toFixed(3);
      }
    }

    // 6. Left Soaring Birds: swoop IN from LEFT, positioned cleanly below the fixed header bar
    if (birdsLeftLayer) {
      const startX = isMobile ? -80 : -66;
      const restY = isMobile ? 0 : 38;
      const xVw = startX * (1 - birdsLeftIn);
      const yPx = restY - 28 * (1 - birdsLeftIn) + birdBobL + pointer.y * 12;
      const rot = -7 * (1 - birdsLeftIn);
      const pxShift = pointer.x * (isMobile ? 10 : 24);
      const opacity = clamp01(birdsLeftIn * 1.7);
      birdsLeftLayer.style.transform = `translate3d(calc(${xVw.toFixed(2)}vw + ${pxShift.toFixed(1)}px), ${yPx.toFixed(1)}px, 0) rotate(${rot.toFixed(2)}deg)`;
      birdsLeftLayer.style.opacity = opacity.toFixed(3);
    }

    // 7. Right Soaring Bird: swoops IN from RIGHT, resting cleanly below the navbar!
    if (birdsRightLayer) {
      const startX = isMobile ? 80 : 62;
      const restY = isMobile ? 0 : 76;
      const xVw = startX * (1 - birdsRightIn);
      const yPx = restY - 32 * (1 - birdsRightIn) + birdBobR + pointer.y * 14;
      const rot = 7 * (1 - birdsRightIn);
      const pxShift = pointer.x * (isMobile ? 10 : 26);
      const opacity = clamp01(birdsRightIn * 1.7);
      birdsRightLayer.style.transform = `translate3d(calc(${xVw.toFixed(2)}vw + ${pxShift.toFixed(1)}px), ${yPx.toFixed(1)}px, 0) rotate(${rot.toFixed(2)}deg)`;
      birdsRightLayer.style.opacity = opacity.toFixed(3);
    }

    // 7b. Distant Lagos Lagoon Back Swell (rises smoothly BEHIND the concrete bridge legs)
    if (oceanBackLayer) {
      const backYPct = 102 * (1 - oceanBackIn);
      const backX = waveSwayBack + pointer.x * (isMobile ? 4 : 9);
      const backY = waveHeaveBack - mergeCollision * 5;
      const backScaleY = 0.94 + oceanBackIn * 0.06 + mergeCollision * 0.05;
      const backOpacity = clamp01(oceanBackIn * 1.35) * 0.94;
      oceanBackLayer.style.transform = `translate3d(${backX.toFixed(1)}px, calc(${backYPct.toFixed(2)}% + ${backY.toFixed(1)}px), 0) scale(1.04, ${backScaleY.toFixed(3)})`;
      oceanBackLayer.style.opacity = backOpacity.toFixed(3);
    }

    // 7c. Fluid Left Ocean Wave: rushes IN from LEFT and merges seamlessly in the center around the bridge legs!
    if (oceanLeftLayer) {
      const startX = isMobile ? -76 : -66;
      const xVw = startX * (1 - oceanMerge);
      const yPx = 44 * (1 - oceanMerge) + waveBobL - mergeCollision * 7;
      const rot = -2.2 * (1 - oceanMerge) + Math.sin(tSec * 0.95) * 0.45 * oceanMerge;
      const scaleX = 1.10 - 0.06 * oceanMerge;
      const scaleY = (0.86 + 0.14 * oceanMerge + mergeCollision * 0.07) * waveStretchL;
      const pxShift = waveSwayL + pointer.x * (isMobile ? 6 : 14);
      const opacity = clamp01(oceanMerge * 1.85);
      oceanLeftLayer.style.transform = `translate3d(calc(${xVw.toFixed(2)}vw + ${pxShift.toFixed(1)}px), ${yPx.toFixed(1)}px, 0) rotate(${rot.toFixed(2)}deg) scale(${scaleX.toFixed(3)}, ${scaleY.toFixed(3)})`;
      oceanLeftLayer.style.opacity = opacity.toFixed(3);
    }

    // 7d. Fluid Right Ocean Wave: rushes IN from RIGHT and merges seamlessly into the Left Wave at the center!
    if (oceanRightLayer) {
      const startX = isMobile ? 76 : 66;
      const xVw = startX * (1 - oceanMerge);
      const yPx = 48 * (1 - oceanMerge) + waveBobR - mergeCollision * 8;
      const rot = 2.2 * (1 - oceanMerge) - Math.cos(tSec * 0.90) * 0.45 * oceanMerge;
      const scaleX = 1.10 - 0.06 * oceanMerge;
      const scaleY = (0.86 + 0.14 * oceanMerge + mergeCollision * 0.08) * waveStretchR;
      const pxShift = waveSwayR + pointer.x * (isMobile ? 6 : 16);
      const opacity = clamp01(oceanMerge * 1.85);
      oceanRightLayer.style.transform = `translate3d(calc(${xVw.toFixed(2)}vw + ${pxShift.toFixed(1)}px), ${yPx.toFixed(1)}px, 0) rotate(${rot.toFixed(2)}deg) scale(${scaleX.toFixed(3)}, ${scaleY.toFixed(3)})`;
      oceanRightLayer.style.opacity = opacity.toFixed(3);
    }

    // 8. Soft Opening Base Mist: grounds the peeking blurred tip at y=0, then gently softens out of the way
    // as the bright sunlit Lagos Lagoon waves roll in and take over the base (waves fade to #000000 naturally!)
    if (heroBottomMist) {
      const mistBase = isMobile ? 0.44 : 0.54;
      const mistYield = easeOutCubic(clamp01((p - 0.14) / 0.40));
      const mistOpacity = mistBase * (1 - mistYield * 0.82);
      const mistScaleY = (isMobile ? 0.84 : 0.82) * (1 - mistYield * 0.18);
      heroBottomMist.style.opacity = mistOpacity.toFixed(3);
      heroBottomMist.style.transform = `scaleY(${mistScaleY.toFixed(3)})`;
      heroBottomMist.style.transformOrigin = 'center bottom';
    }

    // 9. Opening Headline + CTA glide upward and completely clear
    if (heroTop) {
      const topY = -topExit * 145;
      const topScale = 1 - topExit * 0.08;
      const topOpacity = Math.max(0, 1 - topExit * 1.15);
      heroTop.style.transform = `translate3d(0, ${topY.toFixed(1)}px, 0) scale(${topScale.toFixed(3)})`;
      heroTop.style.opacity = topOpacity.toFixed(3);
      heroTop.style.visibility = topOpacity <= 0.005 ? 'hidden' : 'visible';
      heroTop.style.pointerEvents = topOpacity < 0.25 ? 'none' : 'auto';
    }

    // 10. TravelGo 3D Spinning Clothes: pure GPU transform + opacity ONLY (ZERO filter: blur() texture flattening!)
    if (heroTeesStage) {
      const teesY = -teesDrift * 54 - teesFade * 140;
      const teesScale = 1 - teesDrift * 0.04 - teesFade * 0.14;
      const teesOpacity = Math.max(0, 1 - teesFade);
      heroTeesStage.style.transform = `translate3d(0, ${teesY.toFixed(1)}px, 0) scale(${teesScale.toFixed(3)})`;
      heroTeesStage.style.opacity = teesOpacity.toFixed(3);
      heroTeesStage.style.visibility = teesOpacity <= 0.005 ? 'hidden' : 'visible';
      heroTeesStage.style.pointerEvents = teesOpacity < 0.35 ? 'none' : 'auto';
    }

    // 11. Coordinate Stamp fades in cleanly once the bridge locks into view
    if (bridgeCoords) {
      const coordOpacity = coordsIn * (1 - horizonFade * 0.85);
      bridgeCoords.style.opacity = coordOpacity.toFixed(3);
      bridgeCoords.style.transform = `translate3d(0, ${(12 * (1 - coordsIn)).toFixed(1)}px, 0)`;
    }

    // 12. Scroll Cue fades away immediately on scroll
    if (scrollCue) {
      const cueOpacity = 1 - clamp01(p / 0.10);
      scrollCue.style.opacity = cueOpacity.toFixed(3);
      scrollCue.style.transform = `translate3d(0, ${(p * 40).toFixed(1)}px, 0)`;
    }
  }

  requestAnimationFrame(animateLoop);
}

// Smooth IntersectionObserver reveals
let revealObserver = null;
function observeRevealElements() {
  const nodes = document.querySelectorAll('.reveal-on-scroll, .lookbook-card, .info-card');
  if (prefersReducedMotion || !('IntersectionObserver' in window)) {
    nodes.forEach((n) => n.classList.add('in-view'));
    return;
  }
  if (!revealObserver) {
    revealObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('in-view');
            revealObserver.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -30px 0px' }
    );
  }
  nodes.forEach((n) => {
    n.classList.add('reveal-on-scroll');
    revealObserver.observe(n);
  });
}

// Event Delegation
document.addEventListener('click', (e) => {
  const filterTarget = e.target.closest('[data-filter]');
  if (filterTarget && filterTarget.dataset.filter) {
    setFilter(filterTarget.dataset.filter);
  }

  const quickAdd = e.target.closest('[data-quick-add]');
  if (quickAdd) {
    e.stopPropagation();
    addToBag(quickAdd.dataset.quickAdd, 'L');
    bagDrawer.hidden = false;
    return;
  }

  const hwSizeBtn = e.target.closest('[data-hw-size]');
  if (hwSizeBtn) {
    state.highwaySize = hwSizeBtn.dataset.hwSize;
    document.querySelectorAll('[data-hw-size]').forEach((b) => b.classList.toggle('active', b === hwSizeBtn));
    return;
  }

  const thumbBtn = e.target.closest('[data-thumb-idx]');
  if (thumbBtn && state.activeProduct) {
    const idx = Number(thumbBtn.dataset.thumbIdx);
    const src = state.activeProduct.gallery[idx];
    const isEditorial = idx > 0 || state.activeProduct.isEditorial;
    setModalImage(src, isEditorial);
    document.querySelectorAll('.modal-thumb-btn').forEach((b) => b.classList.toggle('active', b === thumbBtn));
    return;
  }

  const card = e.target.closest('[data-product-id]');
  if (card) {
    if (card.classList.contains('travelgo-card') && dragMoved) return;
    openProductModal(card.dataset.productId);
    return;
  }

  const sizeBtn = e.target.closest('.size-btn[data-size]');
  if (sizeBtn && !sizeBtn.disabled) {
    state.selectedSize = sizeBtn.dataset.size;
    document.querySelectorAll('.size-btn[data-size]').forEach((b) => b.classList.toggle('active', b === sizeBtn));
  }

  const qtyBtn = e.target.closest('[data-qty-idx]');
  if (qtyBtn) {
    updateQty(Number(qtyBtn.dataset.qtyIdx), Number(qtyBtn.dataset.delta));
  }
});

document.getElementById('highwayAddBtn').addEventListener('click', () => {
  addToBag('underated-highway-piece', state.highwaySize);
  bagDrawer.hidden = false;
});

if (shippingRegionSelect) {
  shippingRegionSelect.addEventListener('change', (e) => {
    state.shippingRegion = e.target.value;
    renderBag();
  });
}

document.getElementById('modalClose').addEventListener('click', closeProductModal);
productModal.addEventListener('click', (e) => {
  if (e.target === productModal) closeProductModal();
});

document.getElementById('modalAddToBag').addEventListener('click', () => {
  if (!state.activeProduct) return;
  addToBag(state.activeProduct.id, state.selectedSize);
  closeProductModal();
  bagDrawer.hidden = false;
});

document.getElementById('bagTrigger').addEventListener('click', () => {
  bagDrawer.hidden = false;
});
document.getElementById('bagClose').addEventListener('click', () => {
  bagDrawer.hidden = true;
});
bagDrawer.addEventListener('click', (e) => {
  if (e.target === bagDrawer) bagDrawer.hidden = true;
});

document.getElementById('checkoutBtn').addEventListener('click', () => {
  if (state.bag.length === 0) return;
  state.bag = [];
  renderBag();
  checkoutMsg.hidden = false;
});

renderProducts();
renderBag();
initTravelGo3DCarousel();
computeTargetScrollProgress();
observeRevealElements();
requestAnimationFrame(animateLoop);
