import { products, checkoutPageData } from "../data/data.js";

const CART_KEY = checkoutPageData?.cartKey || "gt-cart-items";
const CURRENCY = checkoutPageData?.currencySymbol || "₹";
const CHECKOUT_URL = checkoutPageData?.checkoutHref || "checkout.html";
const PENDING_CHECKOUT_KEY = "gt-pending-checkout";

document.head.insertAdjacentHTML(
  "beforeend",
  `<style>
    .auth-modal.open{display:flex;opacity:1;pointer-events:auto;z-index:300!important}
    .gt-b-backdrop{position:fixed;inset:0;z-index:150;background:rgba(24,18,32,.45);backdrop-filter:blur(3px);opacity:0;pointer-events:none;transition:opacity .25s ease}
    .gt-b-backdrop.open{opacity:1;pointer-events:auto}
    .gt-b-drawer{position:fixed;top:0;right:0;bottom:0;z-index:160;width:100%;max-width:410px;background:linear-gradient(180deg,#fffdf9 0%,#f7effc 100%);border-left:1px solid #e8dcf2;box-shadow:-18px 0 48px rgba(32,19,46,.2);display:flex;flex-direction:column;transform:translateX(100%);transition:transform .32s cubic-bezier(.22,1,.36,1)}
    .gt-b-drawer.open{transform:translateX(0)}
    .gt-b-head{padding:18px 20px;background:#fff;border-bottom:1px solid #ede3f5;display:flex;align-items:center;justify-content:space-between}
    .gt-b-kicker{margin:0 0 2px;font-size:.68rem;font-weight:700;letter-spacing:.14em;text-transform:uppercase;color:#9b7a2f}
    .gt-b-head h3{margin:0;font-family:Georgia,"Times New Roman",serif;font-size:1.22rem;color:#221b26}
    .gt-b-badge{margin-left:8px;padding:3px 9px;border-radius:999px;background:#f5ecfc;color:#856622;font-size:.72rem;font-weight:700}
    .gt-b-close{width:34px;height:34px;border-radius:50%;border:1px solid #e5d8ef;background:#fcf9f4;color:#221b26;font-size:.95rem;cursor:pointer}
    .gt-b-body{flex:1;overflow-y:auto;padding:16px 20px;display:flex;flex-direction:column;gap:12px}
    .gt-b-empty{padding:18px;border-radius:14px;border:1px dashed #d8c7e6;background:rgba(255,255,255,.8);text-align:center;font-size:.84rem;color:#62576c}
    .gt-b-row{display:grid;grid-template-columns:56px 1fr auto;gap:12px;align-items:center;padding:11px 12px;border-radius:15px;background:#fff;border:1px solid #ece2f4}
    .gt-b-row img{width:56px;height:56px;border-radius:11px;object-fit:cover;background:#f4ebfa}
    .gt-b-name{margin:0;font-size:.88rem;font-weight:700;color:#221b26}
    .gt-b-meta{margin:2px 0 4px;font-size:.72rem;color:#766982}
    .gt-b-price{font-size:.85rem;font-weight:700;color:#9b7a2f}
    .gt-b-qty{display:inline-flex;align-items:center;border:1px solid #dfd1eb;border-radius:999px;background:#faf6fd}
    .gt-b-qty button{width:26px;height:26px;border:0;background:transparent;color:#221b26;font-weight:700;cursor:pointer}
    .gt-b-qty span{min-width:20px;text-align:center;font-size:.8rem;font-weight:700}
    .gt-b-foot{padding:16px 20px 20px;background:#fff;border-top:1px solid #ede3f5;display:flex;flex-direction:column;gap:10px}
    .gt-b-sub{display:flex;justify-content:space-between;align-items:baseline}
    .gt-b-sub span{font-size:.85rem;color:#62576c;font-weight:600}
    .gt-b-sub strong{font-size:1.12rem;color:#221b26}
    .gt-b-buy{width:100%;padding:12px 16px;border:0;border-radius:999px;background:linear-gradient(135deg,#a48234,#856622);color:#fff;font-size:.9rem;font-weight:700;cursor:pointer}
    .gt-b-buy:disabled{opacity:.42;cursor:not-allowed}
  </style>`
);

document.body.insertAdjacentHTML(
  "beforeend",
  `<div class="gt-b-backdrop" id="gtBagBackdrop"></div>
  <aside class="gt-b-drawer" id="gtBagDrawer" role="dialog" aria-modal="true" aria-label="GloryTone Cart">
    <div class="gt-b-head">
      <div>
        <p class="gt-b-kicker">GloryTone Boutique</p>
        <h3>Your Bag <span class="gt-b-badge" id="gtBagCount">0</span></h3>
      </div>
      <button type="button" class="gt-b-close" id="gtBagClose" aria-label="Close bag">✕</button>
    </div>
    <div class="gt-b-body" id="gtBagBody"></div>
    <div class="gt-b-foot">
      <div class="gt-b-sub">
        <span>Subtotal</span>
        <strong id="gtBagSubtotal">${CURRENCY}0</strong>
      </div>
      <button type="button" class="gt-b-buy" id="gtBagBuyNow" disabled>Buy Now</button>
    </div>
  </aside>`
);

const backdrop = document.getElementById("gtBagBackdrop");
const drawer = document.getElementById("gtBagDrawer");
const closeBtn = document.getElementById("gtBagClose");
const bodyEl = document.getElementById("gtBagBody");
const countEl = document.getElementById("gtBagCount");
const subtotalEl = document.getElementById("gtBagSubtotal");
const buyNowBtn = document.getElementById("gtBagBuyNow");

const readCart = () => {
  try {
    const raw = JSON.parse(localStorage.getItem(CART_KEY) || "[]");
    return Array.isArray(raw) ? raw : [];
  } catch {
    return [];
  }
};

const writeCart = (cart) => localStorage.setItem(CART_KEY, JSON.stringify(cart));

const isLoggedIn = () =>
  Boolean(
    localStorage.getItem("gt-user-phone") ||
    localStorage.getItem("gt-user-email") ||
    localStorage.getItem("gt-user-name") ||
    localStorage.getItem("gt-logged-in") === "true" ||
    localStorage.getItem("glorytoneUser")
  );

function goToCheckout() {
  sessionStorage.removeItem(PENDING_CHECKOUT_KEY);
  window.location.href = CHECKOUT_URL;
}

function openLoginForCheckout() {
  sessionStorage.setItem(PENDING_CHECKOUT_KEY, "1");

  if (typeof window.openGloryToneLogin === "function") {
    window.openGloryToneLogin();
    return;
  }

  const modal = document.getElementById("authModal");
  const loginForm = document.getElementById("loginForm");
  const signupForm = document.getElementById("signupForm");
  const title = document.getElementById("authTitle");
  const subtitle = document.getElementById("authSubtitle");

  if (modal) {
    if (loginForm && signupForm) {
      signupForm.classList.add("hidden");
      loginForm.classList.remove("hidden");
      if (title) title.textContent = "Welcome Back";
      if (subtitle) subtitle.textContent = "Login to continue to your checkout.";
    }
    modal.classList.add("open");
    modal.setAttribute("aria-hidden", "false");
  }
}

function closeLoginModal() {
  const modal = document.getElementById("authModal");
  if (modal) {
    modal.classList.remove("open");
    modal.setAttribute("aria-hidden", "true");
  }
}

function renderBag() {
  const cart = readCart();
  let totalQty = 0;
  let totalPrice = 0;

  cart.forEach((item) => {
    const q = Number(item.qty) || 1;
    const p = Number(item.price) || 0;
    totalQty += q;
    totalPrice += q * p;
  });

  countEl.textContent = String(totalQty);
  subtotalEl.textContent = `${CURRENCY}${totalPrice.toLocaleString("en-IN")}`;
  buyNowBtn.disabled = cart.length === 0;

  bodyEl.innerHTML = !cart.length
    ? `<div class="gt-b-empty">Your bag is empty. Add a product to continue.</div>`
    : cart
        .map((item) => {
          const q = Number(item.qty) || 1;
          const p = Number(item.price) || 0;
          return `
            <div class="gt-b-row">
              <img src="${item.image}" alt="${item.name}">
              <div>
                <p class="gt-b-name">${item.name}</p>
                <p class="gt-b-meta">${item.variant || ""}</p>
                <div class="gt-b-price">${CURRENCY}${(q * p).toLocaleString("en-IN")}</div>
              </div>
              <div class="gt-b-qty">
                <button type="button" data-b-dec="${item.id}">−</button>
                <span>${q}</span>
                <button type="button" data-b-inc="${item.id}">+</button>
              </div>
            </div>
          `;
        })
        .join("");
}

function openBag() {
  renderBag();
  backdrop.classList.add("open");
  drawer.classList.add("open");
}

function closeBag() {
  backdrop.classList.remove("open");
  drawer.classList.remove("open");
}

closeBtn.addEventListener("click", closeBag);
backdrop.addEventListener("click", closeBag);

bodyEl.addEventListener("click", (e) => {
  const inc = e.target.closest("[data-b-inc]");
  const dec = e.target.closest("[data-b-dec]");
  const id = inc?.dataset.bInc || dec?.dataset.bDec;
  if (!id) return;

  const delta = inc ? 1 : -1;
  const cart = readCart();
  const idx = cart.findIndex((i) => i.id === id);
  if (idx === -1) return;

  const next = (Number(cart[idx].qty) || 1) + delta;
  if (next <= 0) cart.splice(idx, 1);
  else cart[idx].qty = next;

  writeCart(cart);
  renderBag();
});

// Login किंवा Sign Up form submit झाल्यावर pending checkout असेल तर checkout.html वर जा
document.addEventListener("submit", (e) => {
  const form = e.target;
  if (!(form instanceof HTMLFormElement)) return;
  if (form.id !== "loginForm" && form.id !== "signupForm") return;

  const emailVal = form.querySelector('input[type="email"]')?.value?.trim() || "";
  const nameVal = form.querySelector('input[name="name"]')?.value?.trim() || "";

  if (emailVal) localStorage.setItem("gt-user-email", emailVal);
  if (nameVal) localStorage.setItem("gt-user-name", nameVal);
  localStorage.setItem("gt-logged-in", "true");

  if (sessionStorage.getItem(PENDING_CHECKOUT_KEY) === "1") {
    e.preventDefault();
    closeLoginModal();
    closeBag();
    goToCheckout();
  }
});

// जर popup.js मधून custom login success event dispatch केला असेल तर
window.addEventListener("gt:login-success", () => {
  if (sessionStorage.getItem(PENDING_CHECKOUT_KEY) === "1") {
    closeLoginModal();
    closeBag();
    goToCheckout();
  }
});

document.addEventListener(
  "click",
  (e) => {
    const target = e.target;
    if (!(target instanceof Element)) return;

    if (target.closest("#cartBtn, .cart-btn, .gt-cart-btn")) {
      e.preventDefault();
      openBag();
      return;
    }

    if (target.closest("#gtBagBuyNow, #gtLeftBuyNow")) {
      e.preventDefault();
      e.stopImmediatePropagation();
      if (!readCart().length) return;

      if (isLoggedIn()) {
        goToCheckout();
      } else {
        openLoginForCheckout();
      }
      return;
    }

    const addBtn = target.closest(".pk-cart");
    if (!addBtn) return;

    e.stopImmediatePropagation();
    const prod = Array.isArray(products) && products.find((p) => p.id === addBtn.dataset.id);
    if (!prod) return;

    const cart = readCart();
    const existing = cart.find((i) => i.id === prod.id);
    const firstSize = prod.sizes?.[0] || { label: "", price: "0" };
    const priceNum = Number(String(firstSize.price).replace(/[^\d]/g, "")) || 0;

    if (existing) {
      existing.qty += 1;
    } else {
      cart.push({
        id: prod.id,
        name: prod.title,
        variant: firstSize.label,
        price: priceNum,
        image: prod.image,
        qty: 1,
      });
    }

    writeCart(cart);
    addBtn.textContent = "Added ✓";
    openBag();
  },
  true
);

window.openGloryToneLeftBag = openBag;
window.completeGloryToneCheckoutAfterLogin = () => {
  if (sessionStorage.getItem(PENDING_CHECKOUT_KEY) === "1" && isLoggedIn()) {
    closeLoginModal();
    closeBag();
    goToCheckout();
  }
};
renderBag();