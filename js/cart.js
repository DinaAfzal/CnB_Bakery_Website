// =========================================================
// Crumbs & Buttons — Cart & Checkout page
// =========================================================

const DELIVERY_FEE = 3.00;

document.addEventListener('DOMContentLoaded', () => {
  renderCart();

  const form = document.getElementById('checkout-form');
  form.addEventListener('submit', handleCheckout);
});

function renderCart() {
  const cart = CNB.getCart();
  const container = document.getElementById('cart-items');
  const placeOrderBtn = document.getElementById('place-order-btn');

  if (cart.length === 0) {
    container.innerHTML = `
      <div class="empty-cart">
        <div class="glyph">🍪</div>
        <p>Your tin is empty right now.</p>
        <a class="btn btn-primary" href="menu.html">Browse the menu</a>
      </div>
    `;
    placeOrderBtn.disabled = true;
    placeOrderBtn.style.opacity = '0.5';
    placeOrderBtn.style.cursor = 'not-allowed';
    updateSummary(0);
    return;
  }

  placeOrderBtn.disabled = false;
  placeOrderBtn.style.opacity = '1';
  placeOrderBtn.style.cursor = 'pointer';

  container.innerHTML = cart.map(item => `
    <div class="cart-row">
      <div class="glyph" style="background-image:url('${item.image}')"></div>
      <div class="info">
        <h3>${item.name}</h3>
        <div class="unit-price">$${item.price.toFixed(2)} each</div>
        <button class="remove-link" data-id="${item.id}">Remove</button>
      </div>
      <div class="qty-stepper">
        <button type="button" class="qty-dec" data-id="${item.id}" aria-label="Decrease quantity">&minus;</button>
        <span>${item.qty}</span>
        <button type="button" class="qty-inc" data-id="${item.id}" aria-label="Increase quantity">+</button>
      </div>
      <div class="line-total">$${(item.price * item.qty).toFixed(2)}</div>
    </div>
  `).join('');

  container.querySelectorAll('.qty-inc').forEach(btn => {
    btn.addEventListener('click', () => changeQty(btn.dataset.id, 1));
  });
  container.querySelectorAll('.qty-dec').forEach(btn => {
    btn.addEventListener('click', () => changeQty(btn.dataset.id, -1));
  });
  container.querySelectorAll('.remove-link').forEach(btn => {
    btn.addEventListener('click', () => {
      CNB.removeFromCart(btn.dataset.id);
      renderCart();
    });
  });

  const subtotal = cart.reduce((sum, item) => sum + item.price * item.qty, 0);
  updateSummary(subtotal);
}

function changeQty(id, delta) {
  const cart = CNB.getCart();
  const item = cart.find(i => i.id === id);
  if (!item) return;
  item.qty += delta;
  if (item.qty <= 0) {
    CNB.removeFromCart(id);
  } else {
    CNB.saveCart(cart);
  }
  renderCart();
}

function updateSummary(subtotal) {
  const delivery = subtotal > 0 ? DELIVERY_FEE : 0;
  const total = subtotal + delivery;
  document.getElementById('sum-subtotal').textContent = `$${subtotal.toFixed(2)}`;
  document.getElementById('sum-delivery').textContent = `$${delivery.toFixed(2)}`;
  document.getElementById('sum-total').textContent = `$${total.toFixed(2)}`;
}

/* ---------- Checkout / order processing ---------- */

function handleCheckout(e) {
  e.preventDefault();
  const cart = CNB.getCart();
  if (cart.length === 0) return;

  showProcessLoading();

  // Simulate a payment/order round trip. In a real build this
  // is where a fetch() call to the order API would go.
  setTimeout(() => {
    const succeeded = Math.random() > 0.12; // occasional simulated failure
    if (succeeded) {
      showProcessSuccess();
      localStorage.removeItem('cnb_cart');
      CNB.updateCartBadge();
    } else {
      showProcessFail();
    }
  }, 1600);
}

function openProcessModal() {
  document.getElementById('process-overlay').classList.add('open');
}
function closeProcessModal() {
  document.getElementById('process-overlay').classList.remove('open');
}

function showProcessLoading() {
  document.getElementById('process-content').innerHTML = `
    <div class="spinner" aria-hidden="true"></div>
    <h2>Placing your order</h2>
    <p>Processing your order and payment&nbsp;— just a moment.</p>
  `;
  openProcessModal();
}

function showProcessSuccess() {
  document.getElementById('process-content').innerHTML = `
    <div class="result-glyph" aria-hidden="true">🎉</div>
    <h2>Successfully purchased!</h2>
    <p>Enjoy your freshly baked goodies. A confirmation has been sent to your email.</p>
    <a class="btn btn-primary" href="menu.html" style="width:100%; justify-content:center; margin-top:10px;">Continue shopping</a>
  `;
  renderCart();
}

function showProcessFail() {
  document.getElementById('process-content').innerHTML = `
    <div class="result-glyph" aria-hidden="true">😕</div>
    <h2>Something went wrong</h2>
    <p>Your payment couldn't be processed. Nothing was charged — please try again.</p>
    <button class="btn btn-primary" id="process-close-btn" style="width:100%; justify-content:center; margin-top:10px;">Close window</button>
  `;
  document.getElementById('process-close-btn').addEventListener('click', closeProcessModal);
}
