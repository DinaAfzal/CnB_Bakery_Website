// =========================================================
// Crumbs & Buttons — Contact page
// =========================================================

document.addEventListener('DOMContentLoaded', () => {
  const form = document.getElementById('contact-form');
  const success = document.getElementById('form-success');

  form.addEventListener('submit', (e) => {
    e.preventDefault();

    // Placeholder behavior: no backend wired up yet, so this
    // just confirms locally. Swap for a real fetch() to an
    // email/service endpoint (e.g. Formspree, a serverless
    // function, etc.) when one is ready.
    success.classList.add('show');
    form.reset();
    success.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  });
});
