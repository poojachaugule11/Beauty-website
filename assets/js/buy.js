import { products, checkoutPageData } from "../data/data.js";

const CART_KEY = checkoutPageData?.cartKey || "gt-cart-items";
const CURRENCY = checkoutPageData?.currencySymbol || "₹";
const CHECKOUT_URL = checkoutPageData?.checkoutHref || "checkout.html";
const ALL = Array.isArray(products) ? products : [];

document.head.insertAdjacentHTML(
  "beforeend",
  `<style>
    .auth-modal.open{display:flex;opacity:1;pointer-events:auto;z-index:300!important}
    .gt-b-backdrop{position:fixed;inset:0;z-index:150;background:rgba(0,0,0,.45);opacity:0;pointer-events:none;transition:opacity .25s}
    .gt-b-backdrop.open{opacity:1;pointer-events:auto}
    .gt-b-drawer{position:fixed;top:0;right:0;bottom:0;z-index:160;width:100%;max-width:440px;background:#f4efe9;color:#222121;display:flex;flex-direction:column;transform:translateX(100%);transition:transform .3s ease;font-family:inherit;box-shadow:-10px 0 32px rgba(0,0,0,.14)}
    .gt-b-drawer.open{transform:translateX(0)}
    .gt-b-drawer p,.gt-b-drawer h3{margin:0;text-align:left}
    .gt-b-drawer button,.gt-b-drawer select,.gt-b-drawer input{font-family:inherit}

    /* Header */
    .gt-b-head{padding:16px 20px;background:#fff;border-bottom:1px solid #e6dbd0;display:flex;align-items:center;justify-content:space-between}
    .gt-b-head h3{font-size:1.1rem;font-weight:700;color:#222121;display:flex;align-items:baseline;gap:8px}
    .gt-b-head-sub{font-size:.82rem;font-weight:500;color:#6b6560}
    .gt-b-close{width:34px;height:34px;border:0;border-radius:50%;background:#f4efe9;font-size:1rem;cursor:pointer;color:#222121;display:flex;align-items:center;justify-content:center}
    .gt-b-close:hover{background:#e6dbd0}

    /* Body */
    .gt-b-body{flex:1;overflow-y:auto;padding:14px;display:flex;flex-direction:column;gap:12px}

    /* Free Shipping Progress Bar */
    .gt-b-ship-banner{background:#eef4ea;border:1px solid #cfe0c3;border-radius:10px;padding:10px 14px;font-size:.82rem;font-weight:600;color:#4a6b33;display:flex;align-items:center;gap:8px}

    /* Top Login Promo Card */
    .gt-b-promo{background:#fff;border:1px solid #e6dbd0;border-radius:12px;padding:14px 16px;text-align:center}
    .gt-b-promo p{text-align:center;font-size:.84rem;color:#524e4a;margin-bottom:10px;font-weight:500}
    .gt-b-promo-btn{width:100%;padding:10px 14px;border:1px solid #729855;border-radius:8px;background:#fff;color:#729855;font-size:.86rem;font-weight:700;cursor:pointer;transition:.2s}
    .gt-b-promo-btn:hover{background:#729855;color:#fff}

    /* Rich Product Card */
    .gt-b-card{background:#fff;border:1px solid #e6dbd0;border-radius:14px;overflow:hidden;box-shadow:0 2px 10px rgba(34,33,33,.04)}
    .gt-b-row{position:relative;display:grid;grid-template-columns:88px minmax(0,1fr);gap:14px;padding:14px}
    .gt-b-img-wrap{position:relative;width:88px;height:88px;border-radius:10px;overflow:hidden;background:#f7f3ef;border:1px solid #efe7df}
    .gt-b-img-wrap img{width:100%;height:100%;object-fit:cover;display:block}
    .gt-b-badge{position:absolute;top:6px;left:6px;background:rgba(34,33,33,.78);color:#fff;font-size:.62rem;font-weight:600;padding:2px 6px;border-radius:4px;letter-spacing:.3px;text-transform:uppercase}
    .gt-b-info{display:flex;flex-direction:column;gap:4px;min-width:0}
    .gt-b-name{font-size:.94rem;font-weight:700;line-height:1.3;color:#222121;padding-right:28px}
    .gt-b-desc{font-size:.76rem;color:#736c66;line-height:1.3;display:-webkit-box;-webkit-line-clamp:1;-webkit-box-orient:vertical;overflow:hidden}
    .gt-b-meta-line{display:flex;align-items:center;gap:8px;flex-wrap:wrap;margin-top:2px}
    .gt-b-stock{font-size:.7rem;font-weight:600;color:#4a6b33;background:#eef4ea;padding:2px 7px;border-radius:999px}
    .gt-b-unit{font-size:.74rem;color:#6b6560;font-weight:500}
    .gt-b-controls{display:flex;align-items:center;gap:8px;flex-wrap:wrap;margin-top:6px}
    .gt-b-size{height:30px;padding:0 10px;border:1px solid #d5c7bb;border-radius:8px;background:#faf7f4;font-size:.78rem;font-weight:600;color:#222121;cursor:pointer}
    .gt-b-qty{display:inline-flex;align-items:center;border:1px solid #d5c7bb;border-radius:8px;background:#faf7f4;height:30px}
    .gt-b-qty button{width:28px;height:28px;border:0;background:none;font-size:1rem;cursor:pointer;color:#222121;display:flex;align-items:center;justify-content:center}
    .gt-b-qty span{min-width:24px;text-align:center;font-weight:700;font-size:.82rem}
    .gt-b-del{position:absolute;top:12px;right:10px;width:30px;height:30px;border:0;border-radius:50%;background:none;cursor:pointer;color:#827a73;display:flex;align-items:center;justify-content:center}
    .gt-b-del:hover{color:#b3261e;background:#f8eceb}
    .gt-b-pay{display:flex;align-items:center;justify-content:space-between;padding:10px 14px;border-top:1px solid #f0e8e0;background:#fcfaf8;font-size:.84rem}
    .gt-b-pay-left{display:flex;align-items:center;gap:6px;color:#524e4a;font-weight:500}
    .gt-b-calc{font-size:.74rem;color:#7a736d}
    .gt-b-pay strong{color:#222121;font-weight:700;font-size:.96rem}

    /* Price Details Accordion */
    /* Price Details Card (Distinct Warm Receipt UI) */
    .gt-b-details{background:#faf7f3;border:1px solid #dfd0c3;border-left:4px solid #729855;border-radius:12px;overflow:hidden}
    .gt-b-details-head{width:100%;padding:13px 16px;border:0;background:#f4ede4;display:flex;align-items:center;justify-content:space-between;cursor:pointer;font-size:.9rem;font-weight:700;color:#222121}
    .gt-b-details-head-right{display:flex;align-items:center;gap:8px;font-weight:700}
    .gt-b-details-body{padding:12px 16px 14px;background:#faf7f3;border-top:1px solid #e7d9cc;display:flex;flex-direction:column;gap:9px}
    .gt-b-details-body[hidden]{display:none}
    .gt-b-drow{display:flex;justify-content:space-between;align-items:center;font-size:.85rem;color:#524e4a}
    .gt-b-drow strong{color:#222121;font-weight:600}
    .gt-b-discount{color:#4a6b33;font-weight:600}
    .gt-b-free-pill{background:#e4efe0;color:#4a6b33;font-size:.72rem;font-weight:700;padding:2px 8px;border-radius:999px;letter-spacing:.3px}
    .gt-b-drow.total{border-top:1px solid #dfd0c3;padding-top:10px;margin-top:2px;font-weight:700;color:#222121;font-size:.95rem;background:#f1e9df;margin-left:-16px;margin-right:-16px;margin-bottom:-14px;padding:11px 16px}

    /* Empty State */
    .gt-b-empty{padding:48px 24px;text-align:center!important;color:#626262;font-size:.95rem}

    /* Footer */
    .gt-b-foot{padding:14px 20px 18px;background:#fff;border-top:1px solid #e6dbd0;display:flex;align-items:center;justify-content:space-between;gap:14px}
    .gt-b-foot[hidden]{display:none}
    .gt-b-total-box{display:flex;flex-direction:column}
    .gt-b-total-box strong{font-size:1.18rem;font-weight:700;color:#222121;line-height:1.2}
    .gt-b-total-box span{font-size:.74rem;color:#6b6560;font-weight:500}
    .gt-b-buy{padding:13px 26px;border:0;border-radius:999px;background:#729855;color:#fff;font-size:.82rem;font-weight:600;letter-spacing:1.2px;text-transform:uppercase;cursor:pointer;display:inline-flex;align-items:center;justify-content:center;gap:6px;white-space:nowrap}
    .gt-b-buy:hover{background:#5f8245}
    .gt-b-buy.full{width:100%;padding:15px}

    /* Cart Badge */
    #cartBtn,.cart-btn,.gt-cart-btn{position:relative}
    .gt-cart-count{position:absolute;top:-6px;right:-8px;min-width:17px;height:17px;padding:0 4px;box-sizing:border-box;border-radius:999px;background:#729855;color:#fff;font-size:10px;font-weight:700;line-height:17px;text-align:center;pointer-events:none}
    .gt-cart-count[hidden]{display:none}

    /* Login & 6-Box OTP */
   .gt-b-login{background:#fff;border:1px solid #e6dbd0;border-radius:14px;padding:20px;display:flex;flex-direction:column;gap:12px;box-shadow:0 4px 16px rgba(34,33,33,.05)}
    .gt-b-login h3{font-size:1.15rem;font-weight:700;color:#222121;letter-spacing:-.01em}
    .gt-b-phone-wrap{display:flex;align-items:center;height:48px;border:1.5px solid #d5c7bb;border-radius:10px;background:#faf7f4;overflow:hidden;transition:border-color .15s,background .15s}
    .gt-b-phone-wrap:focus-within{border-color:#729855;background:#fff}
    .gt-b-prefix{padding:0 12px;height:100%;display:flex;align-items:center;gap:6px;font-size:.92rem;font-weight:700;color:#222121;background:#f1eae4;border-right:1px solid #dfd0c3;user-select:none}
    .gt-b-phone-input{flex:1;width:100%;height:100%;border:0;background:transparent;padding:0 14px;font-size:.98rem;font-weight:500;color:#222121;outline:none}
    .gt-b-trust{font-size:.76rem;color:#6b6560;display:flex;align-items:center;gap:6px;margin-top:2px}
    .gt-b-otp-grid{display:grid;grid-template-columns:repeat(6,1fr);gap:8px;margin:4px 0}
    .gt-b-otp-box{width:100%;height:50px;box-sizing:border-box;border:1.5px solid #c9bbb0;border-radius:10px;background:#faf7f4;text-align:center;font-size:1.25rem;font-weight:700;color:#222121;outline:none;transition:border-color .15s,background .15s}
    .gt-b-otp-box:focus{border-color:#729855;background:#fff}
    .gt-b-login .gt-b-link{align-self:flex-start;border:0;background:none;padding:0;color:#729855;font-size:.86rem;font-weight:600;cursor:pointer}
    .gt-b-note{font-size:.85rem;color:#626262}
    .gt-b-error{font-size:.82rem;color:#b3261e;min-height:1em}
  </style>`
);

document.body.insertAdjacentHTML(
  "beforeend",
  `<div class="gt-b-backdrop" id="gtBagBackdrop"></div>
  <aside class="gt-b-drawer" id="gtBagDrawer" role="dialog" aria-modal="true" aria-label="GloryTone Cart">
    <div class="gt-b-head">
      <div class="gt-b-head-left">
        <h3>Bag <span class="gt-b-head-sub" id="gtBagCount">0 Items</span></h3>
      </div>
      <button type="button" class="gt-b-close" id="gtBagClose" aria-label="Close bag">✕</button>
    </div>
    <div class="gt-b-body" id="gtBagBody"></div>
    <div class="gt-b-foot" id="gtBagFoot">
      <div class="gt-b-total-box">
        <strong id="gtBagSubtotal">${CURRENCY}0</strong>
        <span>Grand Total</span>
      </div>
      <button type="button" class="gt-b-buy" id="gtBagBuyNow">Proceed →</button>
    </div>
  </aside>`
);

const backdrop = document.getElementById("gtBagBackdrop");
const drawer = document.getElementById("gtBagDrawer");
const closeBtn = document.getElementById("gtBagClose");
const bodyEl = document.getElementById("gtBagBody");
const countEl = document.getElementById("gtBagCount");
const subtotalEl = document.getElementById("gtBagSubtotal");
const checkoutBtn = document.getElementById("gtBagBuyNow");
const footEl = document.getElementById("gtBagFoot");

const readCart = () => {
  try {
    const raw = JSON.parse(localStorage.getItem(CART_KEY) || "[]");
    return Array.isArray(raw) ? raw : [];
  } catch {
    return [];
  }
};

const writeCart = (cart) => localStorage.setItem(CART_KEY, JSON.stringify(cart));
const toPrice = (value) => Number(String(value).replace(/[^\d]/g, "")) || 0;
const money = (value) => `${CURRENCY}${value.toLocaleString("en-IN")}`;

function addToCart(id, sizeIndex = 0) {
  const prod = ALL.find((p) => String(p.id) === String(id));
  if (!prod) return false;

  const cart = readCart();
  const existing = cart.find((i) => String(i.id) === String(id));
  const size = prod.sizes?.[sizeIndex] || { label: "", price: "0" };

  if (existing) existing.qty += 1;
  else {
    cart.push({
      id: prod.id,
      name: prod.title,
      variant: size.label,
      price: toPrice(size.price),
      image: prod.image,
      qty: 1,
    });
  }

  writeCart(cart);
  return true;
}

const isLoggedIn = () =>
  Boolean(
    localStorage.getItem("gt-user-phone") ||
    localStorage.getItem("gt-user-email") ||
    localStorage.getItem("gt-user-name") ||
    localStorage.getItem("gt-logged-in") === "true" ||
    localStorage.getItem("glorytoneUser")
  );

function goToCheckout() {
  window.location.href = CHECKOUT_URL;
}

let step = "bag"; // bag | phone | otp
let phone = "";
let demoOtp = "";
let detailsOpen = false;

function showLogin(next, error = "") {
  step = next;
  footEl.hidden = true;
  if (next === "phone") {
    bodyEl.innerHTML = `
      <form class="gt-b-login" id="gtPhoneForm" novalidate>
        <button type="button" class="gt-b-link" data-b-back="bag">← Back to bag</button>
        <div>
          <h3>Login to continue</h3>
          <p class="gt-b-note" style="margin-top:4px">Enter your mobile number to receive a 6-digit OTP.</p>
        </div>
        <div class="gt-b-phone-wrap">
          <span class="gt-b-prefix">🇮🇳 +91</span>
          <input class="gt-b-phone-input" name="phone" type="tel" inputmode="numeric" maxlength="10" autocomplete="tel-national" placeholder="98765 43210" aria-label="Mobile number" value="${phone}">
        </div>
        <p class="gt-b-error" role="alert">${error}</p>
        <button type="submit" class="gt-b-buy full">Send OTP →</button>
        <p class="gt-b-trust">🔒 100% secure • No spam calls or messages</p>
      </form>`;
    bodyEl.querySelector("input")?.focus();
  }
  else {
    bodyEl.innerHTML = `
      <form class="gt-b-login" id="gtOtpForm" novalidate>
        <button type="button" class="gt-b-link" data-b-back="phone">← Change number</button>
        <h3>Enter OTP</h3>
        <p class="gt-b-note">OTP sent to +91 ${phone}</p>
        <p class="gt-b-note">Demo OTP (testing only): <b>${demoOtp}</b></p>
        <div class="gt-b-otp-grid" id="gtOtpGrid">
          ${Array.from({ length: 6 })
        .map(
          (_, i) =>
            `<input class="gt-b-otp-box" type="text" inputmode="numeric" maxlength="1" aria-label="OTP digit ${i + 1}" data-otp-idx="${i}">`
        )
        .join("")}
        </div>
        <p class="gt-b-error" role="alert">${error}</p>
        <button type="submit" class="gt-b-buy full">Verify &amp; Continue</button>
        <button type="button" class="gt-b-link" data-b-resend>Resend OTP</button>
      </form>`;
    bodyEl.querySelector(".gt-b-otp-box")?.focus();
  }
}

// 6-box OTP auto-move & paste logic
bodyEl.addEventListener("input", (e) => {
  if (!e.target.matches(".gt-b-otp-box")) return;
  const box = e.target;
  box.value = box.value.replace(/\D/g, "").slice(0, 1);
  if (box.value && box.nextElementSibling) {
    box.nextElementSibling.focus();
  }
});

bodyEl.addEventListener("keydown", (e) => {
  if (!e.target.matches(".gt-b-otp-box")) return;
  const box = e.target;
  if (e.key === "Backspace" && !box.value && box.previousElementSibling) {
    box.previousElementSibling.focus();
  }
});

bodyEl.addEventListener("paste", (e) => {
  if (!e.target.matches(".gt-b-otp-box")) return;
  e.preventDefault();
  const digits = (e.clipboardData || window.clipboardData)
    .getData("text")
    .replace(/\D/g, "")
    .slice(0, 6);
  const boxes = [...bodyEl.querySelectorAll(".gt-b-otp-box")];
  digits.split("").forEach((d, idx) => {
    if (boxes[idx]) boxes[idx].value = d;
  });
  boxes[Math.min(digits.length, 5)]?.focus();
});

// DEMO ONLY: real SMS sathi backend API la jodaycha
async function sendOtp() {
  demoOtp = String(Math.floor(100000 + Math.random() * 900000));
}

async function verifyOtp(code) {
  return code === demoOtp;
}

// Fix for double count: manage ONLY ONE badge per cart button
function updateBadge(total) {
  document.querySelectorAll("#cartBtn, .cart-btn, .gt-cart-btn").forEach((btn) => {
    // आधीपासून असलेले इतर count elements लपव (डबल count टाळण्यासाठी)
    btn.querySelectorAll("span, small, em").forEach((el) => {
      if (!el.classList.contains("gt-cart-count")) {
        el.style.display = "none";
      }
    });

    // एकाच button वर multiple .gt-cart-count असतील तर अतिरिक्त काढून टाक
    btn.querySelectorAll(".gt-cart-count").forEach((b, idx) => {
      if (idx > 0) b.remove();
    });

    let badge = btn.querySelector(".gt-cart-count");
    if (!badge) {
      badge = document.createElement("span");
      badge.className = "gt-cart-count";
      btn.appendChild(badge);
    }

    badge.textContent = total > 99 ? "99+" : String(total);
    badge.hidden = total === 0;
  });
}


function syncCardButtons() {
  const cartIds = new Set(readCart().map((i) => String(i.id)));
  document.querySelectorAll(".pk-cart").forEach((btn) => {
    if (!btn.dataset.origText) {
      btn.dataset.origText = btn.textContent.trim() || "Add to Cart";
    }
    btn.textContent = cartIds.has(String(btn.dataset.id))
      ? "Added ✓"
      : btn.dataset.origText;
  });
}

function renderBag() {
  const cart = readCart();
  const totalQty = cart.reduce((sum, i) => sum + (Number(i.qty) || 1), 0);
  const totalPrice = cart.reduce(
    (sum, i) => sum + (Number(i.qty) || 1) * (Number(i.price) || 0),
    0
  );

  countEl.textContent = `${totalQty} ${totalQty === 1 ? "Item" : "Items"}`;
  subtotalEl.textContent = money(totalPrice);
  updateBadge(totalQty);

  if (step !== "bag") return;

  if (!cart.length) {
    footEl.hidden = true;
    bodyEl.innerHTML = `<p class="gt-b-empty">Your bag is empty. Add your favorite skincare products to get started!</p>`;
    return;
  }

  footEl.hidden = false;

  const shipBanner = `<div class="gt-b-ship-banner">✓ Free shipping unlocked on your order!</div>`;

  const loginPromo = isLoggedIn()
    ? ""
    : `<div class="gt-b-promo">
        <p>Get Started &amp; grab best offers!</p>
        <button type="button" class="gt-b-promo-btn" data-b-open-login>Login / Register</button>
      </div>`;

  const itemsHtml = cart
    .map((item) => {
      const prod = ALL.find((p) => String(p.id) === String(item.id)) || {};
      const qty = Number(item.qty) || 1;
      const unitPrice = Number(item.price) || 0;
      const itemTotal = unitPrice * qty;
      const sizes = prod.sizes || [];
      const subtitle = prod.subtitle || prod.tagline || prod.desc || prod.category || "";
      const badge = prod.badge || prod.tag || "";

      const sizeSelect =
        sizes.length > 1
          ? `<select class="gt-b-size" data-b-size="${item.id}" aria-label="Size">${sizes
            .map(
              (s, n) =>
                `<option value="${n}" ${s.label === item.variant ? "selected" : ""}>${s.label}</option>`
            )
            .join("")}</select>`
          : "";

      return `
      <div class="gt-b-card">
        <div class="gt-b-row">
          <div class="gt-b-img-wrap">
            <img src="${item.image}" alt="${item.name}">
            ${badge ? `<span class="gt-b-badge">${badge}</span>` : ""}
          </div>
          <button type="button" class="gt-b-del" data-b-del="${item.id}" aria-label="Remove ${item.name}">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" style="pointer-events:none">
              <path d="M3 6h18M8 6V4h8v2M19 6l-1 14H6L5 6M10 11v5M14 11v5"/>
            </svg>
          </button>
          <div class="gt-b-info">
            <p class="gt-b-name">${item.name}</p>
            ${subtitle ? `<p class="gt-b-desc">${subtitle}</p>` : ""}
            <div class="gt-b-meta-line">
              <span class="gt-b-stock">In Stock</span>
              <span class="gt-b-unit">${money(unitPrice)} each</span>
            </div>
            <div class="gt-b-controls">
              ${sizeSelect}
              <div class="gt-b-qty">
                <button type="button" data-b-dec="${item.id}" aria-label="Decrease">−</button>
                <span>${qty}</span>
                <button type="button" data-b-inc="${item.id}" aria-label="Increase">+</button>
              </div>
            </div>
          </div>
        </div>
        <div class="gt-b-pay">
          <div class="gt-b-pay-left">
            <span>You Pay</span>
            ${qty > 1 ? `<span class="gt-b-calc">(${qty} × ${money(unitPrice)})</span>` : ""}
          </div>
          <strong>${money(itemTotal)}</strong>
        </div>
      </div>`;
    })
    .join("");

  const priceDetailsHtml = `
    <div class="gt-b-details">
      <button type="button" class="gt-b-details-head" data-b-toggle-details>
        <span>Price details</span>
        <span>${money(totalPrice)} ${detailsOpen ? "▲" : "▼"}</span>
      </button>
      <div class="gt-b-details-body" ${detailsOpen ? "" : "hidden"}>
        <div class="gt-b-drow"><span>Bag MRP (${totalQty} ${totalQty === 1 ? "item" : "items"})</span><strong>${money(totalPrice)}</strong></div>
        <div class="gt-b-drow"><span>Shipping</span><span class="gt-b-free-pill">Free</span></div>
         <div class="gt-b-drow"><span>You Pay</span><strong> ${money(totalPrice)}</strong></div>
        <div class="gt-b-drow total"><span>Grand Total</span><span>${money(totalPrice)}</span></div>
      </div>
    </div>`;

  bodyEl.innerHTML = shipBanner + loginPromo + itemsHtml + priceDetailsHtml;
}

function openBag() {
  step = "bag";
  renderBag();
  backdrop.classList.add("open");
  drawer.classList.add("open");
}

function closeBag() {
  backdrop.classList.remove("open");
  drawer.classList.remove("open");
  step = "bag";
}

closeBtn.addEventListener("click", closeBag);
backdrop.addEventListener("click", closeBag);

// Size change
bodyEl.addEventListener("change", (e) => {
  if (!e.target.matches("[data-b-size]")) return;
  const id = e.target.dataset.bSize;
  const size = ALL.find((p) => String(p.id) === id).sizes[e.target.value];
  const cart = readCart();
  const item = cart.find((i) => String(i.id) === id);
  if (!item) return;
  item.variant = size.label;
  item.price = toPrice(size.price);
  writeCart(cart);
  renderBag();
});

// Login & OTP form submit
bodyEl.addEventListener("submit", async (e) => {
  e.preventDefault();
  const form = e.target;

  if (form.id === "gtPhoneForm") {
    phone = form.elements.phone.value.replace(/\D/g, "");
    if (!/^[6-9]\d{9}$/.test(phone)) {
      return showLogin("phone", "Enter a valid 10-digit mobile number.");
    }
    await sendOtp();
    showLogin("otp");
    return;
  }

  if (form.id === "gtOtpForm") {
    const code = [...form.querySelectorAll(".gt-b-otp-box")]
      .map((box) => box.value.trim())
      .join("");
    if (code.length !== 6) {
      return showLogin("otp", "Enter all 6 digits of the OTP.");
    }
    if (!(await verifyOtp(code))) {
      return showLogin("otp", "Wrong OTP. Try again.");
    }
    localStorage.setItem("gt-user-phone", phone);
    localStorage.setItem("gt-logged-in", "true");
    goToCheckout();
  }
});

// Click actions inside drawer
bodyEl.addEventListener("click", async (e) => {
  if (e.target.closest("[data-b-open-login]")) {
    showLogin("phone");
    return;
  }

  if (e.target.closest("[data-b-toggle-details]")) {
    detailsOpen = !detailsOpen;
    renderBag();
    return;
  }

  const back = e.target.closest("[data-b-back]");
  if (back) {
    if (back.dataset.bBack === "phone") return showLogin("phone");
    step = "bag";
    renderBag();
    return;
  }

  if (e.target.closest("[data-b-resend]")) {
    await sendOtp();
    showLogin("otp");
    return;
  }

  const del = e.target.closest("[data-b-del]");
  if (del) {
    writeCart(readCart().filter((i) => String(i.id) !== del.dataset.bDel));
    renderBag();
    return;
  }

  const inc = e.target.closest("[data-b-inc]");
  const dec = e.target.closest("[data-b-dec]");
  const id = inc?.dataset.bInc || dec?.dataset.bDec;
  if (!id) return;

  const cart = readCart();
  const idx = cart.findIndex((i) => String(i.id) === id);
  if (idx === -1) return;

  const next = (Number(cart[idx].qty) || 1) + (inc ? 1 : -1);
  if (next <= 0) cart.splice(idx, 1);
  else cart[idx].qty = next;

  writeCart(cart);
  renderBag();
});

// Header Login / Sign Up form sync
document.addEventListener("submit", (e) => {
  const form = e.target;
  if (!(form instanceof HTMLFormElement)) return;
  if (form.id !== "loginForm" && form.id !== "signupForm") return;

  const emailVal = form.querySelector('input[type="email"]')?.value?.trim() || "";
  const nameVal = form.querySelector('input[name="name"]')?.value?.trim() || "";

  if (emailVal) localStorage.setItem("gt-user-email", emailVal);
  if (nameVal) localStorage.setItem("gt-user-name", nameVal);
  localStorage.setItem("gt-logged-in", "true");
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

      if (isLoggedIn()) goToCheckout();
      else showLogin("phone");
      return;
    }

    const addBtn = target.closest(".pk-cart");
    if (!addBtn) return;

    e.stopImmediatePropagation();
    if (!addToCart(addBtn.dataset.id)) return;
    addBtn.textContent = "Added ✓";
    openBag();
  },
  true
);

window.openGloryToneLeftBag = openBag;

// Initial sync
renderBag();
window.addEventListener("load", renderBag);
window.addEventListener("pageshow", renderBag);
window.addEventListener("storage", renderBag);