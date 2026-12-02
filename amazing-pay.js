// SAVVY Publications — AMAZING FEATURES, payment demo (2026-12-02).
// Additive wow layer: a confetti burst when the DEMO success view
// appears, and the buyer's own name (typed by them at checkout) on
// the demo receipt. Demo honesty is untouched: the DEMO wording,
// the test amounts and "no real order / no book unlock" all stay
// exactly as app.js renders them. No new data is invented — the
// name comes only from the checkout form the buyer just filled in.
(function () {
  'use strict';
  var DOC = document;

  function reducedMotion() {
    return !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  }
  function confetti() {
    if (reducedMotion()) return;
    var box = DOC.createElement('div');
    box.className = 'amazing-pay-confetti';
    box.setAttribute('aria-hidden', 'true');
    var colors = ['#d9a441', '#174c3a', '#7fa08f', '#b49a68', '#f3d98b'];
    for (var i = 0; i < 30; i++) {
      var p = DOC.createElement('i');
      p.style.left = (Math.random() * 100) + '%';
      p.style.background = colors[i % colors.length];
      p.style.animationDelay = (Math.random() * 0.5) + 's';
      p.style.animationDuration = (2 + Math.random() * 1.2) + 's';
      box.appendChild(p);
    }
    DOC.body.appendChild(box);
    setTimeout(function () { if (box.parentNode) box.parentNode.removeChild(box); }, 3600);
  }
  // The receipt shows who it is for — but only from the name the
  // buyer typed at checkout. No name typed, no row: never invented.
  function personaliseReceipt() {
    var rows = DOC.querySelector('#view-success .receipt-rows');
    if (!rows) return;
    var nameInput = DOC.getElementById('buyer-name');
    var name = nameInput ? (nameInput.value || '').trim() : '';
    var row = DOC.getElementById('amazingReceiptFor');
    if (!name) { if (row && row.parentNode) row.parentNode.removeChild(row); return; }
    if (!row) {
      row = DOC.createElement('div');
      row.className = 'cart-row';
      row.id = 'amazingReceiptFor';
      var label = DOC.createElement('span');
      label.textContent = 'For / জন্য';
      var value = DOC.createElement('span');
      value.id = 'amazingReceiptName';
      row.appendChild(label);
      row.appendChild(value);
      rows.insertBefore(row, rows.firstChild);
    }
    var valueEl = DOC.getElementById('amazingReceiptName');
    if (valueEl) valueEl.textContent = name;
  }
  function onSuccessShown() {
    personaliseReceipt();
    confetti();
  }
  function init() {
    var success = DOC.getElementById('view-success');
    if (!success) return;
    if (window.MutationObserver) {
      new MutationObserver(function () {
        if (!success.hidden) onSuccessShown();
      }).observe(success, { attributes: true, attributeFilter: ['hidden'] });
    }
    // If the success view is already visible (e.g. script ran late).
    if (!success.hidden) onSuccessShown();
  }
  if (DOC.readyState === 'loading') DOC.addEventListener('DOMContentLoaded', init);
  else init();
})();
