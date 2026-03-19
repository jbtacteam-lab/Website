/* =============================================
   MNDSET — App Logic
   ============================================= */

// ─── PRODUCT DATA ───
const PRODUCTS = [
  {
    id: 'TYPE01-BLK-RG',
    name: 'Type 01 — BLK Rashguard',
    code: 'MND-T01-RG-BLK',
    price: 59,
    category: 'rashguard',
    image: './assets/product-rg-black.png',
    badge: 'new',
    status: 'active',
    description: 'The TYPE 01 Rashguard. Our first. Constructed from 4-way stretch compression fabric that moves with you through every transition. Minimal branding. Maximum function. The MNDSET emblem sits at the chest — nothing more than what\'s needed.',
    specs: {
      materials: '80% polyester / 20% spandex. 4-way stretch compression fabric. Sublimated graphics — no peeling, no cracking, no fading.',
      construction: 'Flatlock stitching throughout for zero-irritation contact. Reinforced collar to resist stretching from grips. Athletic cut — fitted through the torso, slightly longer to stay tucked.',
      fit: 'True to size. If between sizes, size up for a relaxed training fit or stay true for competition compression.',
      care: 'Cold wash. Hang dry. Do not bleach. Do not iron graphics.'
    },
    kitWith: ['TYPE01-BLK-SH']
  },
  {
    id: 'TYPE01-BLK-SH',
    name: 'Type 01 — BLK Shorts',
    code: 'MND-T01-SH-BLK',
    price: 45,
    category: 'shorts',
    image: './assets/product-shorts-black.png',
    badge: 'new',
    status: 'active',
    description: 'The TYPE 01 Shorts. Lightweight ripstop construction with reinforced inseam gussets for unrestricted hip movement. 4-way stretch waistband. No ride-up, no adjustment. Built to disappear during training.',
    specs: {
      materials: 'Lightweight ripstop polyester. 4-way stretch elastic waistband. Interior drawcord. Sublimated graphics.',
      construction: 'Reinforced inseam gussets for full range of motion. Bar-tack reinforcement at all stress points. Side split hem for unimpeded movement.',
      fit: 'Relaxed through the thigh with a mid-rise waistband. Sits at the hip. If between sizes, size up for comfort.',
      care: 'Cold wash. Hang dry. Do not bleach. Do not iron graphics.'
    },
    kitWith: ['TYPE01-BLK-RG']
  },
  {
    id: 'TYPE01-GRN-RG',
    name: 'Type 01 — Green Rashguard',
    code: 'MND-T01-RG-GRN',
    price: 65,
    category: 'rashguard',
    image: './assets/product-rg-green.png',
    badge: null,
    status: 'active',
    description: 'The TYPE 01 Green Rashguard. Forest-toned compression with the same 4-way stretch construction. Stands out on the mat without trying too hard.',
    specs: {
      materials: '80% polyester / 20% spandex. 4-way stretch compression fabric. Sublimated graphics.',
      construction: 'Flatlock stitching throughout. Reinforced collar. Athletic cut.',
      fit: 'True to size. Size up for a relaxed training fit.',
      care: 'Cold wash. Hang dry. Do not bleach. Do not iron graphics.'
    },
    kitWith: ['TYPE01-GRN-SH']
  },
  {
    id: 'TYPE01-GRN-SH',
    name: 'Type 01 — Green Shorts',
    code: 'MND-T01-SH-GRN',
    price: 45,
    category: 'shorts',
    image: './assets/product-rg-green.png',
    badge: null,
    status: 'active',
    description: 'The TYPE 01 Green Shorts. Same ripstop construction, forest colorway. Pair with the Green Rashguard for a coordinated kit.',
    specs: {
      materials: 'Lightweight ripstop polyester. 4-way stretch elastic waistband.',
      construction: 'Reinforced inseam gussets. Bar-tack reinforcement at stress points.',
      fit: 'Relaxed through the thigh. Mid-rise waistband.',
      care: 'Cold wash. Hang dry. Do not bleach.'
    },
    kitWith: ['TYPE01-GRN-RG']
  },
  {
    id: 'TYPE01-BG-RG',
    name: 'Type 01 — BlueGold Rashguard',
    code: 'MND-T01-RG-BG',
    price: 65,
    category: 'rashguard',
    image: './assets/product-rg-bluegold.png',
    badge: null,
    status: 'active',
    description: 'The TYPE 01 BlueGold Rashguard. Navy base with gold accent. Compression fit with 4-way stretch. Designed for grapplers who want something distinctive.',
    specs: {
      materials: '80% polyester / 20% spandex. 4-way stretch compression. Sublimated graphics.',
      construction: 'Flatlock stitching. Reinforced collar. Athletic cut.',
      fit: 'True to size.',
      care: 'Cold wash. Hang dry. Do not bleach. Do not iron graphics.'
    },
    kitWith: ['TYPE01-BG-SH']
  },
  {
    id: 'TYPE01-BG-SH',
    name: 'Type 01 — BlueGold Shorts',
    code: 'MND-T01-SH-BG',
    price: 45,
    category: 'shorts',
    image: './assets/product-rg-bluegold.png',
    badge: null,
    status: 'active',
    description: 'The TYPE 01 BlueGold Shorts. Navy and gold ripstop. Pair with the BlueGold Rashguard.',
    specs: {
      materials: 'Lightweight ripstop polyester. 4-way stretch elastic waistband.',
      construction: 'Reinforced inseam gussets. Bar-tack reinforcement.',
      fit: 'Relaxed through the thigh. Mid-rise waistband.',
      care: 'Cold wash. Hang dry. Do not bleach.'
    },
    kitWith: ['TYPE01-BG-RG']
  }
];

// Archive products (sold out)
const ARCHIVE_PRODUCTS = [
  {
    id: 'ARCHIVE-GRN-RG',
    name: 'Type 01 — Green Rashguard (Archive)',
    code: 'MND-T01-RG-GRN-A',
    price: 65,
    category: 'rashguard',
    image: './assets/product-rg-green.png',
    status: 'sold-out',
    droppedDate: 'Feb 2026'
  },
  {
    id: 'ARCHIVE-BG-RG',
    name: 'Type 01 — BlueGold Rashguard (Archive)',
    code: 'MND-T01-RG-BG-A',
    price: 65,
    category: 'rashguard',
    image: './assets/product-rg-bluegold.png',
    status: 'sold-out',
    droppedDate: 'Jan 2026'
  }
];

// ─── CART STATE ───
let cart = [];
let currentProduct = null;
let selectedSize = 'M';
let quantity = 1;

// ─── INITIALIZATION ───
document.addEventListener('DOMContentLoaded', () => {
  initRouter();
  initNav();
  initCart();
  renderHomeProducts();
  renderArchive();
  initHeroAnimation();
  initScrollObserver();
  initFilterTabs();
  initQuantitySelector();
  initSizeSelector();
  initAccordions();
});

// ─── ROUTER ───
function initRouter() {
  window.addEventListener('hashchange', handleRoute);
  handleRoute();
}

function handleRoute() {
  const hash = window.location.hash || '#home';
  const pages = document.querySelectorAll('.page');
  const footer = document.getElementById('site-footer');

  // Show loading bar
  const bar = document.getElementById('loadingBar');
  bar.classList.add('active');

  setTimeout(() => {
    pages.forEach(p => p.classList.remove('active'));

    let targetPage;

    if (hash.startsWith('#product-')) {
      targetPage = document.getElementById('page-product');
      const productId = hash.replace('#product-', '');
      loadProduct(productId);
    } else if (hash === '#shop') {
      targetPage = document.getElementById('page-shop');
      renderShopProducts();
    } else if (hash === '#about') {
      targetPage = document.getElementById('page-about');
    } else if (hash === '#the-drop') {
      targetPage = document.getElementById('page-the-drop');
    } else if (hash === '#sizing') {
      targetPage = document.getElementById('page-sizing');
    } else {
      targetPage = document.getElementById('page-home');
    }

    if (targetPage) {
      targetPage.classList.add('active');
      // Re-observe elements on the new page
      setTimeout(() => initScrollObserver(), 50);
    }

    // Scroll to top for non-home pages
    if (hash !== '#home' && hash !== '' && !hash.startsWith('#product-')) {
      window.scrollTo({ top: 0, behavior: 'instant' });
    } else if (hash.startsWith('#product-')) {
      window.scrollTo({ top: 0, behavior: 'instant' });
    }

    // Loading bar done
    bar.classList.remove('active');
    bar.classList.add('done');
    setTimeout(() => bar.classList.remove('done'), 600);

    // Close mobile menu if open
    closeMobileMenu();

  }, 50);
}

// ─── NAVIGATION ───
function initNav() {
  const toggle = document.getElementById('menuToggle');
  const menu = document.getElementById('mobileMenu');

  toggle.addEventListener('click', () => {
    const isOpen = toggle.classList.contains('active');
    if (isOpen) {
      closeMobileMenu();
    } else {
      toggle.classList.add('active');
      toggle.setAttribute('aria-expanded', 'true');
      menu.classList.add('active');
      menu.setAttribute('aria-hidden', 'false');
      document.body.style.overflow = 'hidden';
    }
  });

  // Close menu on link click
  menu.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', closeMobileMenu);
  });
}

function closeMobileMenu() {
  const toggle = document.getElementById('menuToggle');
  const menu = document.getElementById('mobileMenu');
  toggle.classList.remove('active');
  toggle.setAttribute('aria-expanded', 'false');
  menu.classList.remove('active');
  menu.setAttribute('aria-hidden', 'true');
  document.body.style.overflow = '';
}

// ─── CART ───
function initCart() {
  document.getElementById('cartToggle').addEventListener('click', openCart);
  document.getElementById('cartClose').addEventListener('click', closeCart);
  document.getElementById('cartOverlay').addEventListener('click', closeCart);
}

function openCart() {
  document.getElementById('cartDrawer').classList.add('active');
  document.getElementById('cartOverlay').classList.add('active');
  document.body.style.overflow = 'hidden';
}

function closeCart() {
  document.getElementById('cartDrawer').classList.remove('active');
  document.getElementById('cartOverlay').classList.remove('active');
  document.body.style.overflow = '';
}

function addToCart(product, size, qty) {
  const existing = cart.find(item => item.product.id === product.id && item.size === size);
  if (existing) {
    existing.qty += qty;
  } else {
    cart.push({ product, size, qty });
  }
  updateCartUI();
  openCart();
}

function removeFromCart(index) {
  cart.splice(index, 1);
  updateCartUI();
}

function updateCartUI() {
  const countEl = document.getElementById('cartCount');
  const itemsEl = document.getElementById('cartItems');
  const emptyEl = document.getElementById('cartEmpty');
  const footerEl = document.getElementById('cartFooter');
  const totalEl = document.getElementById('cartTotal');

  const totalItems = cart.reduce((sum, item) => sum + item.qty, 0);
  const totalPrice = cart.reduce((sum, item) => sum + (item.product.price * item.qty), 0);

  // Update count badge
  countEl.textContent = totalItems;
  if (totalItems > 0) {
    countEl.classList.add('visible');
  } else {
    countEl.classList.remove('visible');
  }

  if (cart.length === 0) {
    emptyEl.style.display = 'flex';
    footerEl.style.display = 'none';
    // Clear any existing cart items HTML (except the empty state)
    const existingItems = itemsEl.querySelectorAll('.cart-item');
    existingItems.forEach(el => el.remove());
    return;
  }

  emptyEl.style.display = 'none';
  footerEl.style.display = 'block';

  // Clear and rebuild cart items
  const existingItems = itemsEl.querySelectorAll('.cart-item');
  existingItems.forEach(el => el.remove());

  cart.forEach((item, index) => {
    const el = document.createElement('div');
    el.className = 'cart-item';
    el.innerHTML = `
      <div class="cart-item-image">
        <img src="${item.product.image}" alt="${item.product.name}" loading="lazy">
      </div>
      <div>
        <div class="cart-item-name">${item.product.name}</div>
        <div class="cart-item-details">Size: ${item.size} / Qty: ${item.qty}</div>
        <div class="cart-item-price">$${item.product.price * item.qty}</div>
        <div class="cart-item-remove" onclick="removeFromCart(${index})">Remove</div>
      </div>
    `;
    itemsEl.insertBefore(el, emptyEl);
  });

  totalEl.textContent = `$${totalPrice}`;
}

function handleAddToCart() {
  if (!currentProduct) return;
  const btn = document.getElementById('addToCartBtn');

  addToCart(currentProduct, selectedSize, quantity);

  // Button feedback
  btn.textContent = 'ADDED ✓';
  btn.style.background = 'var(--color-success)';

  setTimeout(() => {
    btn.textContent = 'ADD TO CART';
    btn.style.background = '';
  }, 1500);
}

// ─── PRODUCT RENDERING ───
function createProductCard(product, index) {
  const card = document.createElement('div');
  card.className = `product-card fade-in observe${product.status === 'sold-out' ? ' sold-out' : ''}`;
  card.style.setProperty('--stagger-index', index);

  const badgeHTML = product.badge === 'new'
    ? '<span class="product-card-badge badge-new">New</span>'
    : product.status === 'sold-out'
    ? '<span class="product-card-badge badge-sold-out">Sold Out</span>'
    : '';

  card.innerHTML = `
    <div class="product-card-image">
      ${badgeHTML}
      <img src="${product.image}" alt="${product.name}" loading="lazy">
    </div>
    <div class="product-card-name">${product.name}</div>
    <div class="product-card-code">${product.code}</div>
    <div class="product-card-price">$${product.price}</div>
  `;

  if (product.status !== 'sold-out') {
    card.addEventListener('click', () => {
      window.location.hash = `#product-${product.id}`;
    });
  }

  return card;
}

function renderHomeProducts() {
  const grid = document.getElementById('homeProductGrid');
  grid.innerHTML = '';
  PRODUCTS.forEach((product, i) => {
    grid.appendChild(createProductCard(product, i));
  });
}

function renderShopProducts(filter = 'all') {
  const grid = document.getElementById('shopProductGrid');
  grid.innerHTML = '';
  const filtered = filter === 'all'
    ? PRODUCTS
    : PRODUCTS.filter(p => p.category === filter);

  filtered.forEach((product, i) => {
    grid.appendChild(createProductCard(product, i));
  });

  // Re-observe new elements
  setTimeout(() => initScrollObserver(), 50);
}

function renderArchive() {
  const scroll = document.getElementById('archiveScroll');
  scroll.innerHTML = '';
  ARCHIVE_PRODUCTS.forEach((product, i) => {
    const card = createProductCard(product, i);
    card.classList.add('archive-card');
    scroll.appendChild(card);
  });
}

// ─── PRODUCT DETAIL ───
function loadProduct(productId) {
  const product = PRODUCTS.find(p => p.id.toLowerCase() === productId.toLowerCase());
  if (!product) return;

  currentProduct = product;
  selectedSize = 'M';
  quantity = 1;

  document.getElementById('pdpImg').src = product.image;
  document.getElementById('pdpImg').alt = product.name;
  document.getElementById('pdpName').textContent = product.name;
  document.getElementById('pdpCode').textContent = product.code;
  document.getElementById('pdpPrice').textContent = `$${product.price}`;
  document.getElementById('pdpInstallments').textContent = `4 interest-free payments of $${(product.price / 4).toFixed(2)} with Shop Pay`;

  // Description
  document.getElementById('pdpDescription').innerHTML = `<p>${product.description}</p>`;

  // Specs accordion
  const specsContainer = document.getElementById('pdpSpecs');
  specsContainer.innerHTML = '';

  const specItems = [
    { title: 'Materials', content: product.specs.materials },
    { title: 'Construction', content: product.specs.construction },
    { title: 'Fit', content: product.specs.fit },
    { title: 'Care', content: product.specs.care }
  ];

  specItems.forEach(spec => {
    const item = document.createElement('div');
    item.className = 'accordion-item';
    item.innerHTML = `
      <button class="accordion-trigger" aria-expanded="false">
        ${spec.title}
        <svg viewBox="0 0 24 24" fill="none" stroke-width="2" stroke-linecap="round">
          <polyline points="6 9 12 15 18 9"/>
        </svg>
      </button>
      <div class="accordion-content">
        <div class="accordion-content-inner">${spec.content}</div>
      </div>
    `;
    specsContainer.appendChild(item);
  });

  initAccordions();

  // Reset size selector
  document.querySelectorAll('.size-btn').forEach(btn => {
    btn.classList.toggle('active', btn.dataset.size === 'M');
  });

  // Reset quantity
  document.getElementById('qtyValue').textContent = '1';
  quantity = 1;

  // Reset add to cart button
  const btn = document.getElementById('addToCartBtn');
  btn.textContent = 'ADD TO CART';
  btn.style.background = '';

  // Complete the kit
  renderKit(product);
}

function renderKit(product) {
  const kitGrid = document.getElementById('kitGrid');
  kitGrid.innerHTML = '';

  if (!product.kitWith || product.kitWith.length === 0) {
    document.getElementById('completeKit').style.display = 'none';
    return;
  }

  document.getElementById('completeKit').style.display = 'block';

  product.kitWith.forEach((kitId, i) => {
    const kitProduct = PRODUCTS.find(p => p.id === kitId);
    if (kitProduct) {
      kitGrid.appendChild(createProductCard(kitProduct, i));
    }
  });
}

// ─── FILTER TABS ───
function initFilterTabs() {
  const tabs = document.getElementById('filterTabs');
  if (!tabs) return;

  tabs.addEventListener('click', (e) => {
    const tab = e.target.closest('.filter-tab');
    if (!tab) return;

    tabs.querySelectorAll('.filter-tab').forEach(t => t.classList.remove('active'));
    tab.classList.add('active');

    const filter = tab.dataset.filter;
    renderShopProducts(filter);
  });
}

// ─── QUANTITY SELECTOR ───
function initQuantitySelector() {
  document.getElementById('qtyMinus').addEventListener('click', () => {
    if (quantity > 1) {
      quantity--;
      document.getElementById('qtyValue').textContent = quantity;
    }
  });

  document.getElementById('qtyPlus').addEventListener('click', () => {
    if (quantity < 10) {
      quantity++;
      document.getElementById('qtyValue').textContent = quantity;
    }
  });
}

// ─── SIZE SELECTOR ───
function initSizeSelector() {
  document.getElementById('sizeSelector').addEventListener('click', (e) => {
    const btn = e.target.closest('.size-btn');
    if (!btn) return;

    document.querySelectorAll('.size-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    selectedSize = btn.dataset.size;
  });
}

// ─── ACCORDIONS ───
function initAccordions() {
  document.querySelectorAll('.accordion-trigger').forEach(trigger => {
    // Remove old listeners by cloning
    const newTrigger = trigger.cloneNode(true);
    trigger.parentNode.replaceChild(newTrigger, trigger);

    newTrigger.addEventListener('click', () => {
      const item = newTrigger.closest('.accordion-item');
      const isOpen = item.classList.contains('open');

      // Close all siblings
      item.parentElement.querySelectorAll('.accordion-item').forEach(sibling => {
        sibling.classList.remove('open');
        sibling.querySelector('.accordion-trigger').setAttribute('aria-expanded', 'false');
      });

      if (!isOpen) {
        item.classList.add('open');
        newTrigger.setAttribute('aria-expanded', 'true');
      }
    });
  });
}

// ─── HERO ANIMATION ───
function initHeroAnimation() {
  const words = document.querySelectorAll('#heroTitle .word');
  words.forEach((word, i) => {
    setTimeout(() => {
      word.style.transition = 'opacity 500ms ease-out';
      word.style.opacity = '1';
    }, 300 + (i * 120));
  });
}

// ─── SCROLL OBSERVER (Fade In) ───
function initScrollObserver() {
  const elements = document.querySelectorAll('.fade-in.observe:not(.visible)');

  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        }
      });
    }, {
      threshold: 0.1,
      rootMargin: '0px 0px -50px 0px'
    });

    elements.forEach(el => observer.observe(el));
  } else {
    // Fallback: just show everything
    elements.forEach(el => el.classList.add('visible'));
  }
}

// ─── FORM HANDLERS ───
function handleNewsletterSubmit(e) {
  e.preventDefault();
  const input = e.target.querySelector('input[type="email"]');
  const btn = e.target.querySelector('button');
  const originalText = btn.textContent;

  btn.textContent = 'JOINED ✓';
  btn.style.background = 'var(--color-success)';
  input.value = '';

  setTimeout(() => {
    btn.textContent = originalText;
    btn.style.background = '';
  }, 2000);
}

function handleNotifySubmit(e) {
  e.preventDefault();
  const input = e.target.querySelector('input[type="email"]');
  const btn = e.target.querySelector('button');
  const originalText = btn.textContent;

  btn.textContent = 'DONE ✓';
  btn.style.background = 'var(--color-success)';
  input.value = '';

  setTimeout(() => {
    btn.textContent = originalText;
    btn.style.background = '';
  }, 2000);
}
