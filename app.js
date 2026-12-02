// SAVVY Publications — SSLCommerz DEMO checkout (client-side only, no real payment)
// PAYMENT DEMO REBUILD 2026-12-02 — visuals only, demo flow unchanged,
// except the receipt: it now has ONE "Start reading" link to the free
// reader demo instead of the old "Pay Again" / "Back to Book" buttons,
// so those two listeners are removed with the buttons.
(function () {
  var cartAdded = false;
  var method = "card";

  function show(viewId) {
    document.querySelectorAll(".view").forEach(function (v) { v.hidden = true; });
    document.getElementById(viewId).hidden = false;
    window.scrollTo(0, 0);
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

  document.getElementById("btn-pay-gateway").addEventListener("click", function () {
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
      show("view-success");
    }, 900);
  });

  // Receipt (2026-12-02 rebuild): one "Start reading" link to the free
  // reader demo — no button listeners here anymore.
})();
