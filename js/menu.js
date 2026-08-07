// =========================================================
// Crumbs & Buttons — Menu & Order page
// =========================================================

const MENU_ITEMS = [
  { id: 'ck-choc-chip',  category: 'Cookies', name: 'Classic Chocolate Chip', image: 'assets/img/cookie_classic.png', price: 3.50, desc: 'Cookies generously studded with rich chocolate chips.' },
  { id: 'ck-crinkle',    category: 'Cookies', name: 'Crinkle Cookie', image: 'assets/img/cookie_crinkle.png', price: 3.50, desc: 'elicate cookies with a crisp, powdered sugar crust and a soft, fudgy center.' },
  { id: 'ck-thumbprint', category: 'Cookies', name: 'Thumbprint Cookie', image: 'assets/img/cookie_thumbprint.png', price: 3.75, desc: 'Buttery cookies filled with a luscious fruit jam at the center.' },
  { id: 'ck-crescent',   category: 'Cookies', name: 'Crescent Cookie', image: 'assets/img/cookie_crescent.png', price: 3.75, desc: 'Tender, buttery crescent-shaped cookies with a light, melt-in-your-mouth texture.' },

  { id: 'br-baguette',   category: 'Breads', name: 'Baguette', image: 'assets/img/bread_baguette.png', price: 5.00, desc: 'A freshly baked baguette with a crisp golden crust and a light, airy crumb.' },
  { id: 'br-toast',      category: 'Breads', name: 'Toast Loaf', image: 'assets/img/bread_toast.png', price: 6.00, desc: 'Golden slices of fluffy toast, built for butter and jam.' },
  { id: 'br-pretzel',    category: 'Breads', name: 'Soft Pretzel', image: 'assets/img/bread_pretzel.png', price: 4.00, desc: 'Soft, chewy pretzels with a beautifully browned crust and a delicate sprinkle of salt' },

  { id: 'mf-vanilla',    category: 'Muffins', name: 'Vanilla Muffin', image: 'assets/img/muffin_vanilla.png', price: 3.25, desc: 'A light and fluffy vanilla muffin with a delicate, buttery crumb.' },
  { id: 'mf-chocolate',  category: 'Muffins', name: 'Chocolate Muffin', image: 'assets/img/muffin_choco.png', price: 3.25, desc: 'A rich, moist chocolate muffin made with deep cocoa flavor.' },

  { id: 'ck2-swiss-vn',  category: 'Cakes', name: 'Vanilla Swiss Roll', image: 'assets/img/swiss_vanilla.png', price: 22.00, desc: 'Soft vanilla sponge rolled with silky vanilla cream and sweet diced strawberries.' },
  { id: 'ck2-swiss-ch',  category: 'Cakes', name: 'Chocolate Swiss Roll', image: 'assets/img/swiss_choco.png', price: 22.00, desc: 'Light chocolate sponge rolled with smooth, velvety chocolate cream.' },
  { id: 'ck2-cup-vn',    category: 'Cakes', name: 'Vanilla Cupcake', image: 'assets/img/cupcake_vanilla.png', price: 4.00,  desc: 'A soft vanilla cupcake with a smooth, velvety sweet frosting.' },
  { id: 'ck2-cup-ch',    category: 'Cakes', name: 'Chocolate Cupcake', image: 'assets/img/cupcake_choco.png', price: 4.00,  desc: 'A rich chocolate cupcake topped with smooth, creamy chocolate frosting.' },

  { id: 'dn-pistachio',  category: 'Donuts', name: 'Pistachio Donut', image: 'assets/img/donut_pistash.png', price: 4.50, desc: 'A pillowy donut filled and topped with rich, nutty pistachio cream.' },
  { id: 'dn-strawberry', category: 'Donuts', name: 'Strawberry Donut', image: 'assets/img/donut_strawberry.png', price: 4.50, desc: 'A soft donut filled with sweet strawberry goodness and finished with a fruity glaze.' },
  { id: 'dn-glazed',     category: 'Donuts', name: 'Classic Glazed', image: 'assets/img/donut_glazed.png', price: 3.50, desc: 'A light, fluffy donut coated in a glossy, sweet glaze.' },
  { id: 'dn-chocolate',  category: 'Donuts', name: 'Chocolate Donut', image: 'assets/img/donut_choco.png', price: 4.00, desc: ' A tender donut covered in rich, silky chocolate.' },
  { id: 'dn-blueberry',  category: 'Donuts', name: 'Blueberry Donut', image: 'assets/img/donut_blueberry.png', price: 4.50, desc: 'A fluffy donut finished with a sweet blueberry glaze bursting with berry flavor.' },
];

const CATEGORIES = ['All', 'Cookies', 'Breads', 'Muffins', 'Cakes', 'Donuts'];

let activeCategory = 'All';
let modalItem = null;
let modalQty = 1;

document.addEventListener('DOMContentLoaded', () => {
  renderTabs();
  renderGrid();
  wireModal();
});

function renderTabs() {
  const wrap = document.getElementById('category-tabs');
  wrap.innerHTML = CATEGORIES.map(cat => `
    <button
      class="tab-btn"
      type="button"
      role="tab"
      aria-pressed="${cat === activeCategory}"
      data-cat="${cat}"
    >${cat}</button>
  `).join('');

  wrap.querySelectorAll('.tab-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      activeCategory = btn.dataset.cat;
      renderTabs();
      renderGrid();
    });
  });
}

function renderGrid() {
  const grid = document.getElementById('menu-grid');
  const items = activeCategory === 'All'
    ? MENU_ITEMS
    : MENU_ITEMS.filter(i => i.category === activeCategory);

  grid.innerHTML = items.map(item => `
    <article class="menu-item-card">
      <button class="item-media" data-id="${item.id}" aria-label="View details for ${item.name}" style="background-image:url('${item.image}')"></button>
      <div class="item-body">
        <span class="item-cat">${item.category}</span>
        <button class="item-title-btn" data-id="${item.id}" style="all:unset; cursor:pointer;">
          <h3>${item.name}</h3>
        </button>
        <div class="item-price">$${item.price.toFixed(2)}</div>
        <div class="item-footer">
          <button class="add-btn" data-id="${item.id}">Add to cart</button>
        </div>
      </div>
    </article>
  `).join('');

  // open detail modal
  grid.querySelectorAll('.item-media, .item-title-btn').forEach(el => {
    el.addEventListener('click', () => openModal(el.dataset.id));
  });

  // quick add (no modal)
  grid.querySelectorAll('.add-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const item = MENU_ITEMS.find(i => i.id === btn.dataset.id);
      CNB.addToCart(item, 1);
      CNB.showToast(`Added ${item.name} to your cart`);
      btn.textContent = 'Added ✓';
      btn.classList.add('added');
      setTimeout(() => {
        btn.textContent = 'Add to cart';
        btn.classList.remove('added');
      }, 1200);
    });
  });
}

function openModal(id) {
  modalItem = MENU_ITEMS.find(i => i.id === id);
  modalQty = 1;
  if (!modalItem) return;

  document.getElementById('modal-media').style.backgroundImage = `url('${modalItem.image}')`;
  document.getElementById('modal-cat').textContent = modalItem.category;
  document.getElementById('modal-title').textContent = modalItem.name;
  document.getElementById('modal-desc').textContent = modalItem.desc;
  document.getElementById('modal-price').textContent = `$${modalItem.price.toFixed(2)}`;
  document.getElementById('qty-value').textContent = modalQty;

  document.getElementById('item-modal-overlay').classList.add('open');
}

function closeModal() {
  document.getElementById('item-modal-overlay').classList.remove('open');
  modalItem = null;
}

function wireModal() {
  const overlay = document.getElementById('item-modal-overlay');
  document.getElementById('modal-close').addEventListener('click', closeModal);
  overlay.addEventListener('click', (e) => {
    if (e.target === overlay) closeModal();
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeModal();
  });

  document.getElementById('qty-minus').addEventListener('click', () => {
    modalQty = Math.max(1, modalQty - 1);
    document.getElementById('qty-value').textContent = modalQty;
  });
  document.getElementById('qty-plus').addEventListener('click', () => {
    modalQty = Math.min(20, modalQty + 1);
    document.getElementById('qty-value').textContent = modalQty;
  });

  document.getElementById('modal-add-btn').addEventListener('click', () => {
    if (!modalItem) return;
    CNB.addToCart(modalItem, modalQty);
    CNB.showToast(`Added ${modalQty} × ${modalItem.name} to your cart`);
    closeModal();
  });
}
