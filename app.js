// SAVVY Publications — SSLCommerz DEMO checkout (client-side only, no real payment)
// PAYMENT DEMO REBUILD 2026-12-02 — visuals only, demo flow unchanged,
// except the receipt: it now has ONE "Start reading" link to the free
// reader demo instead of the old "Pay Again" / "Back to Book" buttons,
// so those two listeners are removed with the buttons.
(function () {
  var cartAdded = false;
  var method = "card";

  // ---- Step indicator (1 Book → 2 Checkout → 3 Gateway) ------------
  // One shared nav in index.html; the current step gets .is-current +
  // aria-current="step", earlier steps get .is-done (number becomes a
  // check). On the success view all three steps are done.
  var STEP_FOR_VIEW = {
    "view-book": "book",
    "view-checkout": "checkout",
    "view-gateway": "gateway",
    "view-success": null // all done
  };
  function updateSteps(viewId) {
    var items = document.querySelectorAll(".steps li");
    var current = STEP_FOR_VIEW[viewId];
    var order = ["book", "checkout", "gateway"];
    items.forEach(function (li, i) {
      var num = li.querySelector(".step-num");
      var isDone = current === null || order.indexOf(li.getAttribute("data-step")) < order.indexOf(current);
      var isCurrent = li.getAttribute("data-step") === current;
      li.classList.toggle("is-done", isDone);
      li.classList.toggle("is-current", isCurrent);
      if (isCurrent) li.setAttribute("aria-current", "step");
      else li.removeAttribute("aria-current");
      if (num) num.textContent = isDone ? "✓" : String(i + 1);
    });
  }

  function show(viewId) {
    document.querySelectorAll(".view").forEach(function (v) { v.hidden = true; });
    var view = document.getElementById(viewId);
    view.hidden = false;
    updateSteps(viewId);
    window.scrollTo(0, 0);
    // FOCUS (2026-12-02 audit fix): a view change must not strand
    // keyboard / screen-reader users at the top with focus left on a
    // now-hidden control. Move focus to the new view's heading
    // (tabindex="-1" in index.html, so it is focusable but not in the
    // Tab order). preventScroll keeps the scroll position set above.
    var heading = view.querySelector("h1, h2");
    if (heading && heading.focus) heading.focus({ preventScroll: true });
  }

  function renderCart() {
    document.getElementById("cart-empty").hidden = cartAdded;
    document.getElementById("cart-items").hidden = !cartAdded;
  }

  // ---- Toast (micro-interactions, 2026-12-02) -------------------------
  // Small confirmation for a real action ("Added to cart — demo only").
  // One toast at a time, fixed bottom-centre, role="status" so screen
  // readers announce it. Slides up + fades in (transform/opacity only,
  // 250ms); auto-dismisses after ~3.2s with a 200ms exit. All motion is
  // off under prefers-reduced-motion via the kill-switch in styles.css.
  var toastEl = null, toastHide = null, toastClear = null;
  function showToast(msg, kind) {
    if (!msg) return;
    if (!toastEl) {
      toastEl = document.createElement("div");
      toastEl.setAttribute("role", "status");
      toastEl.setAttribute("aria-live", "polite");
      document.body.appendChild(toastEl);
    }
    clearTimeout(toastHide); clearTimeout(toastClear);
    toastEl.className = "toast" + (kind === "success" ? " toast--success" : "");
    toastEl.innerHTML = "";
    if (kind === "success") {
      var check = document.createElement("span");
      check.className = "toast-check"; check.setAttribute("aria-hidden", "true");
      toastEl.appendChild(check);
    }
    toastEl.appendChild(document.createTextNode(msg));
    toastHide = setTimeout(function () {
      toastEl.classList.add("toast--leaving");
      toastClear = setTimeout(function () { toastEl.className = ""; toastEl.innerHTML = ""; }, 220);
    }, 3200);
  }

  document.getElementById("btn-add-cart").addEventListener("click", function () {
    cartAdded = true;
    renderCart();
    showToast("Added to cart — demo only, no real order.", "success");
    document.getElementById("cart-box").scrollIntoView({ behavior: "smooth" });
  });

  document.getElementById("btn-buy-now").addEventListener("click", function () {
    cartAdded = true;
    renderCart();
    show("view-checkout");
  });

  document.getElementById("btn-checkout").addEventListener("click", function () {
    show("view-checkout");
  });

  document.getElementById("btn-back-book").addEventListener("click", function () {
    show("view-book");
  });

  // ---- Checkout form: name + valid email required before Pay enables
  // The typed name/email are read here and used only for this demo's
  // on-screen display — the gateway "Paying as" line and the demo
  // receipt rows. They are never sent anywhere (no network call in
  // this demo at all). The receipt "For — <name>" row itself is added
  // by amazing-pay.js from the same typed name.
  var buyerName = "";
  var buyerEmail = "";
  var nameInput = document.getElementById("buyer-name");
  var emailInput = document.getElementById("buyer-email");
  var payBtn = document.getElementById("btn-pay-gateway");
  var EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  function setFieldError(input, errorEl, bad) {
    input.setAttribute("aria-invalid", bad ? "true" : "false");
    if (errorEl) errorEl.hidden = !bad;
  }
  // showErrors=false while typing (no red errors on first keystroke);
  // true on blur/submit. Returns true only when both fields are valid.
  function validateCheckout(showErrors) {
    var nameOk = (nameInput.value || "").trim().length > 0;
    var emailOk = EMAIL_RE.test((emailInput.value || "").trim());
    if (showErrors) {
      setFieldError(nameInput, document.getElementById("buyer-name-error"), !nameOk);
      setFieldError(emailInput, document.getElementById("buyer-email-error"), !emailOk);
    } else {
      // Clear a shown error as soon as the field becomes valid.
      if (nameOk) setFieldError(nameInput, document.getElementById("buyer-name-error"), false);
      if (emailOk) setFieldError(emailInput, document.getElementById("buyer-email-error"), false);
    }
    payBtn.disabled = !(nameOk && emailOk);
    return nameOk && emailOk;
  }
  [nameInput, emailInput].forEach(function (input) {
    input.addEventListener("input", function () { validateCheckout(false); });
    input.addEventListener("blur", function () { validateCheckout(true); });
  });
  validateCheckout(false); // enable at once if the browser autofilled

  document.getElementById("checkout-form").addEventListener("submit", function (e) {
    e.preventDefault();
    if (!validateCheckout(true)) {
      var firstBad = nameInput.getAttribute("aria-invalid") === "true" ? nameInput : emailInput;
      firstBad.focus();
      return;
    }
    buyerName = nameInput.value.trim();
    buyerEmail = emailInput.value.trim();
    document.getElementById("gateway-buyer-name").textContent = buyerName;
    document.getElementById("gateway-buyer-email").textContent = buyerEmail;
    show("view-gateway");
  });

  document.getElementById("btn-cancel-pay").addEventListener("click", function () {
    show("view-checkout");
  });

  document.querySelectorAll(".tab").forEach(function (tab) {
    tab.addEventListener("click", function () {
      document.querySelectorAll(".tab").forEach(function (t) { t.classList.remove("active"); });
      tab.classList.add("active");
      method = tab.getAttribute("data-method");
      document.getElementById("method-card").hidden = method !== "card";
      document.getElementById("method-bkash").hidden = method !== "bkash";
      document.getElementById("btn-pay-demo").textContent =
        method === "bkash" ? "Pay ৳250 via bKash (DEMO)" : "Pay ৳250 (DEMO)";
    });
  });

  // ---- Unique demo transaction id, one per checkout ------------------
  // DEMO-<timestamp>-<random>: never the old shared DEMO-000000.
  function generateTxnId() {
    var rand = "";
    var chars = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
    for (var i = 0; i < 4; i++) rand += chars[Math.floor(Math.random() * chars.length)];
    return "DEMO-" + Date.now() + "-" + rand;
  }
  // Email row on the demo receipt (display only, never sent anywhere).
  // Mirrors the amazing-pay.js "For — name" row pattern.
  function setReceiptEmail(email) {
    if (!email) return;
    var rows = document.querySelector("#view-success .receipt-rows");
    if (!rows) return;
    var row = document.getElementById("receiptEmailRow");
    if (!row) {
      row = document.createElement("div");
      row.className = "cart-row";
      row.id = "receiptEmailRow";
      var label = document.createElement("span");
      label.textContent = "Email / ইমেইল";
      var value = document.createElement("span");
      value.id = "receiptEmail";
      row.appendChild(label);
      row.appendChild(value);
      var methodRow = document.getElementById("receipt-method");
      var anchor = methodRow ? methodRow.parentNode : null;
      if (anchor) rows.insertBefore(row, anchor);
      else rows.appendChild(row);
    }
    var valueEl = document.getElementById("receiptEmail");
    if (valueEl) valueEl.textContent = email;
  }

  document.getElementById("btn-pay-demo").addEventListener("click", function () {
    // Demo "processing": the button shows its loading state (spinner +
    // "Processing…" label, disabled) for ~900ms so the tap feels
    // answered, then the success view appears. Still a demo — no real
    // money, no order is marked PAID, no book is unlocked.
    var btn = document.getElementById("btn-pay-demo");
    var label = btn.textContent;
    btn.disabled = true;
    btn.classList.add("btn-loading");
    btn.setAttribute("aria-busy", "true");
    btn.textContent = "Processing demo payment…";
    setTimeout(function () {
      btn.disabled = false;
      btn.classList.remove("btn-loading");
      btn.removeAttribute("aria-busy");
      btn.textContent = label;
      document.getElementById("receipt-method").textContent =
        method === "bkash" ? "bKash Test (DEMO)" : "Test Card (DEMO)";
      document.getElementById("receipt-txn").textContent = generateTxnId();
      setReceiptEmail(buyerEmail);
      show("view-success");
    }, 900);
  });

  // Receipt (2026-12-02 rebuild): one "Start reading" link to the free
  // reader demo's sample shelf (#library) — no button listeners here
  // anymore. A direct link into the book is impossible in this static
  // demo (the reader saves the sample under a per-browser id), so the
  // link lands on the sample shelf and the note under it says so.
})();
