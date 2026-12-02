// SAVVY Publications — SSLCommerz DEMO checkout (client-side only, no real payment)
// NATURE-WALLPAPER-REDESIGN 2026-12-02 — visuals only, demo flow unchanged.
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

  document.getElementById("btn-add-cart").addEventListener("click", function () {
    cartAdded = true;
    renderCart();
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
    document.getElementById("receipt-method").textContent =
      method === "bkash" ? "bKash Test (DEMO)" : "Test Card (DEMO)";
    show("view-success");
  });

  document.getElementById("btn-pay-again").addEventListener("click", function () {
    show("view-gateway");
  });

  document.getElementById("btn-back-book-2").addEventListener("click", function () {
    show("view-book");
  });
})();
