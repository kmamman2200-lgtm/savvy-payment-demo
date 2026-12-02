// SAVVY Publications — SSLCommerz DEMO checkout (client-side only, no real payment)
// NATURE-WALLPAPER-REDESIGN 2026-12-02 — visuals only, demo flow unchanged.
(function () {
  var cartAdded = false;
  var method = "card";

  // ---- First-visit onboarding (2026-12-02): dismissible welcome ----
  // In-flow banner only — never a modal/overlay, never blocks the page.
  // Dismissal is remembered in localStorage; "Show the welcome message
  // again" (in the first-steps strip) clears it.
  var welcome = document.getElementById("welcomeBanner");
  try { if (welcome && localStorage.getItem("savvyPaymentWelcomeDismissed")) welcome.hidden = true; } catch (e) {}
  var welcomeDismiss = document.getElementById("welcomeDismissBtn");
  if (welcomeDismiss) welcomeDismiss.addEventListener("click", function () {
    try { localStorage.setItem("savvyPaymentWelcomeDismissed", "1"); } catch (e) {}
    if (welcome) welcome.hidden = true;
  });
  var welcomeAgain = document.getElementById("welcomeAgainBtn");
  if (welcomeAgain) welcomeAgain.addEventListener("click", function () {
    try { localStorage.removeItem("savvyPaymentWelcomeDismissed"); } catch (e) {}
    if (welcome) { welcome.hidden = false; welcome.scrollIntoView({ behavior: "smooth", block: "start" }); }
  });
  var welcomeTry = document.getElementById("welcomeTryBtn");
  if (welcomeTry) welcomeTry.addEventListener("click", function () {
    // Same real action as "Boi Kinun": add the sample book to the cart
    // and open the demo checkout. No real money at any point.
    document.getElementById("btn-buy-now").click();
  });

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

  document.getElementById("btn-pay-again").addEventListener("click", function () {
    show("view-gateway");
  });

  document.getElementById("btn-back-book-2").addEventListener("click", function () {
    show("view-book");
  });
})();
