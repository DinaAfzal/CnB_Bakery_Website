// =========================================================
// Crumbs & Buttons — shared site behavior
// =========================================================

// ---------- Shared cart helpers (used across pages) ----------
window.CNB = window.CNB || {};

CNB.getCart = function () {
  try {
    return JSON.parse(localStorage.getItem('cnb_cart')) || [];
  } catch (e) {
    return [];
  }
};

CNB.saveCart = function (cart) {
  localStorage.setItem('cnb_cart', JSON.stringify(cart));
  CNB.updateCartBadge();
};

CNB.addToCart = function (item, qty) {
  qty = qty || 1;
  const cart = CNB.getCart();
  const existing = cart.find(i => i.id === item.id);
  if (existing) {
    existing.qty += qty;
  } else {
    cart.push({ id: item.id, name: item.name, price: item.price, glyph: item.glyph, qty: qty });
  }
  CNB.saveCart(cart);
};

CNB.removeFromCart = function (id) {
  const cart = CNB.getCart().filter(i => i.id !== id);
  CNB.saveCart(cart);
};

CNB.updateCartBadge = function () {
  const el = document.getElementById('cart-count');
  if (!el) return;
  const total = CNB.getCart().reduce((sum, item) => sum + (item.qty || 1), 0);
  el.textContent = total;
};

CNB.showToast = function (message) {
  let toast = document.getElementById('cnb-toast');
  if (!toast) {
    toast = document.createElement('div');
    toast.id = 'cnb-toast';
    toast.className = 'toast';
    document.body.appendChild(toast);
  }
  toast.textContent = message;
  toast.classList.add('show');
  clearTimeout(toast._hideTimer);
  toast._hideTimer = setTimeout(() => toast.classList.remove('show'), 2200);
};

document.addEventListener('DOMContentLoaded', () => {

  /* ---------- Mobile nav toggle ---------- */
  const navToggle = document.getElementById('nav-toggle');
  const mainNav = document.getElementById('main-nav');

  if (navToggle && mainNav) {
    navToggle.addEventListener('click', () => {
      const isOpen = mainNav.classList.toggle('open');
      navToggle.setAttribute('aria-expanded', String(isOpen));
    });

    // Close the menu after a link is chosen (mobile)
    mainNav.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => {
        mainNav.classList.remove('open');
        navToggle.setAttribute('aria-expanded', 'false');
      });
    });
  }

  /* ---------- Cart count badge ----------
     Reads a simple cart array from localStorage so the
     badge stays accurate across pages. The Menu & Order
     page (built in a later step) will push items into
     this same "cnb_cart" key. */
  CNB.updateCartBadge();

  const cartBtn = document.getElementById('cart-btn');
  if (cartBtn) {
    cartBtn.addEventListener('click', () => {
      window.location.href = 'cart.html';
    });
  }

});
