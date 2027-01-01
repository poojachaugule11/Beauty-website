import { products } from "../data/data.js";

// ====== ITHE BADLA ======
const WHATSAPP_NUMBER = "919370151100";
const GUEST_WP_MESSAGE =
  "Hi GloryTone! I'd love to know more about your beauty services, offers, and appointments.";
const LOGGED_IN_WP_MESSAGE =
  "Hi GloryTone! I just logged in on your website. I'd love to know more about your beauty services, offers, and appointments.";
const POPUP_PHOTO = ""; // swatachi photo: "assets/img/popup.jpg" (rikama = random product)
const POPUP_SHOWN_KEY = "gt-popup-shown-once";

const css = `
/* Hide old #authModal so it never shows instead of GloryTone popup */
#authModal,
#authBackdrop {
  display: none !important;
}

.wa-btn{position:fixed;right:20px;bottom:20px;z-index:60;width:56px;height:56px;border-radius:50%;background:#6b8447;color:#fff;display:flex;align-items:center;justify-content:center;box-shadow:0 8px 20px rgba(28,24,22,.18);transition:transform .2s,background-color .2s}
.wa-btn i{font-size:28px}
.wa-btn:hover{transform:scale(1.08);background:#586e38}

.lp{position:fixed;inset:0;z-index:90;display:flex;align-items:center;justify-content:center;padding:16px;background:rgba(28,24,22,.48);backdrop-filter:blur(4px)}
.lp-card{position:relative;display:grid;grid-template-columns:1fr 1.05fr;width:100%;max-width:780px;min-height:430px;max-height:92vh;overflow:hidden;background:#f6efe6;border-radius:0;border:1px solid #dfd3c3;box-shadow:0 24px 60px rgba(28,24,22,.22);font-family:"Urbanist","DM Sans",sans-serif;color:#1c1816;animation:lp-in .32s cubic-bezier(.22,1,.36,1)}
@keyframes lp-in{from{opacity:0;transform:translateY(14px)}}

.lp-hero-img{position:relative;width:100%;height:100%;min-height:430px;overflow:hidden;background:#ede3d5}
.lp-hero-img img{width:100%;height:100%;object-fit:cover;object-position:center top;display:block}
.lp-hero-fade{display:none}
.lp-pill-tag{display:none}

.lp-body{padding:40px 38px;display:flex;flex-direction:column;justify-content:center;align-items:stretch;overflow-y:auto}
.lp-form{display:flex;flex-direction:column;gap:12px;width:100%}
.lp-kicker{font-size:.7rem;letter-spacing:.18em;text-transform:uppercase;font-weight:700;color:#6b8447;text-align:left;margin:0;width:100%}
.lp-form h2{margin:0;font-family:"Urbanist","DM Sans",sans-serif;font-size:1.65rem;font-weight:700;letter-spacing:-.02em;line-height:1.18;color:#1c1816;text-align:left}
.lp-sub{margin:0 0 4px;font-size:.86rem;line-height:1.5;color:#6e645c;text-align:left;width:100%}

.lp-input{width:100%;padding:.76rem 1rem;border:1px solid #d8cbb9;border-radius:6px;background:#fff;font-family:"Urbanist","DM Sans",sans-serif;font-size:.88rem;color:#1c1816;outline:none;box-sizing:border-box;transition:border-color .2s,box-shadow .2s}
.lp-input:focus{border-color:#6b8447;box-shadow:0 0 0 3px rgba(107,132,71,.14)}

.lp-phone-box{display:flex;align-items:center;border:1px solid #d8cbb9;border-radius:6px;background:#fff;overflow:hidden;transition:border-color .2s,box-shadow .2s}
.lp-phone-box:focus-within{border-color:#6b8447;box-shadow:0 0 0 3px rgba(107,132,71,.14)}
.lp-prefix{padding:.76rem .45rem .76rem 1rem;font-size:.86rem;font-weight:700;color:#586e38;user-select:none}
.lp-phone-box input{flex:1;padding:.76rem 1rem .76rem .35rem;border:0;outline:0;background:transparent;font-family:"Urbanist","DM Sans",sans-serif;font-size:.88rem;color:#1c1816;min-width:0}

.lp-check{display:flex;align-items:center;gap:8px;font-size:.8rem;color:#5c534c;cursor:pointer;padding:2px 0}
.lp-check input{accent-color:#6b8447}

.lp-go{margin-top:4px;padding:.84rem 1.4rem;border:0;border-radius:999px;background:#6b8447;color:#fff;font-family:"Urbanist","DM Sans",sans-serif;font-weight:600;font-size:.86rem;letter-spacing:.08em;text-transform:uppercase;cursor:pointer;transition:background-color .2s,transform .15s}
.lp-go:hover{background:#586e38}

.lp-note{display:none}
.lp-done{width:100%;text-align:left;display:flex;flex-direction:column;align-items:flex-start;gap:8px}
.lp-done h2{margin:2px 0;font-family:"Urbanist","DM Sans",sans-serif;font-size:1.75rem;font-weight:700;letter-spacing:-.02em;line-height:1.2;color:#1c1816;text-align:left}
.lp-actions{display:flex;gap:10px;justify-content:flex-start;align-items:center;flex-wrap:wrap;margin-top:10px;width:100%}
.lp-edit{padding:.6rem 1.3rem;border:1px solid #d8cbb9;border-radius:999px;background:#fff;color:#1c1816;font-family:"Urbanist","DM Sans",sans-serif;font-size:.8rem;font-weight:600;cursor:pointer;transition:border-color .2s,background-color .2s}
.lp-edit:hover{border-color:#6b8447;background:#ede3d5}
.lp-signout{background:#6b8447;border-color:#6b8447;color:#fff;font-weight:600}
.lp-signout:hover{background:#586e38;border-color:#586e38}

.lp-close{position:absolute;top:14px;right:14px;width:34px;height:34px;border:1px solid #dfd3c3;border-radius:50%;background:#f6efe6;color:#1c1816;cursor:pointer;font-size:.95rem;display:flex;align-items:center;justify-content:center;z-index:2;transition:background-color .2s}
.lp-close:hover{background:#ede3d5}

@media(max-width:720px){
  .lp-card{grid-template-columns:1fr;max-width:440px;min-height:auto}
  .lp-hero-img{min-height:200px;max-height:220px}
  .lp-body{padding:24px 22px}
  .lp-form h2{font-size:1.38rem}
}
@media(prefers-reduced-motion:reduce){.lp-card,.wa-btn,.lp-go{animation:none;transition:none}}
`;
document.head.insertAdjacentHTML("beforeend", `<style>${css}</style>`);

// WhatsApp button
document.body.insertAdjacentHTML(
  "beforeend",
  `<a class="wa-btn" href="https://wa.me/${WHATSAPP_NUMBER}" target="_blank" rel="noopener" aria-label="Chat on WhatsApp"><i class="fa-brands fa-whatsapp"></i></a>`
);

const waBtn = document.querySelector(".wa-btn");

function getSavedUser() {
  try {
    return {
      phone: localStorage.getItem("gt-user-phone") || "",
      name: localStorage.getItem("gt-user-name") || "",
    };
  } catch {
    return { phone: "", name: "" };
  }
}

function isUserLoggedIn() {
  return Boolean(getSavedUser().phone);
}

function setSavedUser(phone, name) {
  try {
    if (phone) localStorage.setItem("gt-user-phone", phone);
    else localStorage.removeItem("gt-user-phone");
    if (name) localStorage.setItem("gt-user-name", name);
    else localStorage.removeItem("gt-user-name");
  } catch {}
}

function signOutUser() {
  try {
    localStorage.removeItem("gt-user-phone");
    localStorage.removeItem("gt-user-name");
    localStorage.removeItem("glorytoneUser");
    sessionStorage.removeItem(POPUP_SHOWN_KEY);
  } catch {}
  updateWaLink();
  if (typeof window.refreshGloryToneProfileBtn === "function") {
    window.refreshGloryToneProfileBtn();
  }
}

function updateWaLink() {
  const finalMessage = isUserLoggedIn() ? LOGGED_IN_WP_MESSAGE : GUEST_WP_MESSAGE;
  waBtn.href = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(finalMessage)}`;
}
updateWaLink();

function getPopupPhoto() {
  if (POPUP_PHOTO) return POPUP_PHOTO;
  if (Array.isArray(products) && products.length > 0) {
    const picked = products[Math.floor(Math.random() * products.length)];
    if (picked && picked.image) return picked.image;
  }
  return "";
}

function renderLoginForm(existing = { phone: "", name: "" }) {
  return `
    <form class="lp-form" data-gt-login-form>
      <p class="lp-kicker">GloryTone</p>
      <h2>Sign In</h2>
      <p class="lp-sub">Enter your details to access member offers &amp; appointments.</p>
      <input class="lp-input" type="text" name="name" value="${existing.name}" placeholder="Your name (optional)" aria-label="Your name">
      <div class="lp-phone-box">
        <span class="lp-prefix">+91</span>
        <input type="tel" name="phone" inputmode="numeric" value="${existing.phone}" placeholder="Enter 10-digit mobile number" aria-label="Mobile number" pattern="[6-9][0-9]{9}" maxlength="10" title="10 anki mobile number taka" required>
      </div>
      <label class="lp-check"><input type="checkbox" checked> Send me offers &amp; updates</label>
      <button type="submit" class="lp-go">Continue</button>
    </form>
  `;
}

function renderLoggedInView(saved) {
  return `
    <div class="lp-done">
      <p class="lp-kicker">GloryTone</p>
      <h2>Welcome${saved.name ? `, ${saved.name}` : ""}</h2>
      <p class="lp-sub">Signed in as <strong>+91 ${saved.phone}</strong>.</p>
      <div class="lp-actions">
        <button type="button" class="lp-edit" data-edit-user>Update number</button>
        <button type="button" class="lp-edit lp-signout" data-sign-out>Sign out</button>
      </div>
    </div>
  `;
}

let activeKeyDownHandler = null;

function openLoginPopup({ forceForm = false } = {}) {
  if (document.querySelector(".lp")) return;

  const photo = getPopupPhoto();
  const saved = getSavedUser();
  const heroHtml = photo
    ? `
      <div class="lp-hero-img">
        <img src="${photo}" alt="GloryTone skincare">
      </div>
    `
    : `<div class="lp-hero-img"></div>`;

  const bodyContent =
    !forceForm && saved.phone ? renderLoggedInView(saved) : renderLoginForm({ phone: "", name: "" });

  document.body.insertAdjacentHTML(
    "beforeend",
    `
    <div class="lp" role="dialog" aria-modal="true" aria-label="GloryTone Login">
      <div class="lp-card">
        <button type="button" class="lp-close" aria-label="Close">✕</button>
        ${heroHtml}
        <div class="lp-body">
          ${bodyContent}
        </div>
      </div>
    </div>
    `
  );

  const popup = document.querySelector(".lp");
  const bodyEl = popup.querySelector(".lp-body");

  if (activeKeyDownHandler) {
    document.removeEventListener("keydown", activeKeyDownHandler);
  }
  activeKeyDownHandler = (e) => {
    if (e.key === "Escape") close();
  };

  function close() {
    popup.remove();
    if (activeKeyDownHandler) {
      document.removeEventListener("keydown", activeKeyDownHandler);
      activeKeyDownHandler = null;
    }
  }

  function bindFormEvents() {
    const form = bodyEl.querySelector("[data-gt-login-form]");
    if (!form) return;
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const phone = (form.querySelector('input[name="phone"]')?.value || "").trim();
      const name = (form.querySelector('input[name="name"]')?.value || "").trim();
      setSavedUser(phone, name);
      updateWaLink();
      if (typeof window.refreshGloryToneProfileBtn === "function") {
        window.refreshGloryToneProfileBtn();
      }
      bodyEl.innerHTML = `
        <div class="lp-done">
          <p class="lp-kicker">GloryTone</p>
          <h2>Signed In</h2>
          <p class="lp-sub">Active session: <strong>+91 ${phone}</strong>.</p>
        </div>
      `;
      setTimeout(close, 1200);
    });
  }

  popup.addEventListener("click", (e) => {
    if (e.target === popup || e.target.closest(".lp-close")) {
      close();
      return;
    }
    if (e.target.closest("[data-edit-user]")) {
      bodyEl.innerHTML = renderLoginForm(getSavedUser());
      bindFormEvents();
      return;
    }
    if (e.target.closest("[data-sign-out]")) {
      signOutUser();
      bodyEl.innerHTML = renderLoginForm({ phone: "", name: "" });
      bindFormEvents();
    }
  });

  bindFormEvents();
  document.addEventListener("keydown", activeKeyDownHandler);
}

window.openGloryToneLogin = () => openLoginPopup();

// Header profile button click -> opens the same login popup/form
document.addEventListener(
  "click",
  (e) => {
    const trigger = e.target.closest(
      '#profileBtn, [data-gt-login], .profile-icon, .user-icon, .fa-user, .fa-circle-user, a[href*="login"], a[href*="profile"], a[href*="account"], button[aria-label*="profile" i], button[aria-label*="login" i], button[aria-label*="account" i]'
    );
    if (!trigger) return;
    e.preventDefault();
    e.stopImmediatePropagation();
    openLoginPopup();
  },
  true
);

// Show login popup on website load ONLY if user is not logged in (after 3 minutes, max 2 times)
const FIRST_POPUP_DELAY_MS = 60 * 1000;      // 1 minute (test sathi 3000 karu shakata)
const SECOND_POPUP_GAP_MS = 3 * 60 * 1000;   // 1st nantar 3 minutes
const MAX_AUTO_POPUPS = 2;
const AUTO_POPUP_COUNT_KEY = "gt-auto-popup-count";
let autoPopupTimers = [];

function getAutoPopupCount() {
  try {
    return Number(sessionStorage.getItem(AUTO_POPUP_COUNT_KEY) || "0");
  } catch {
    return 0;
  }
}

function incrementAutoPopupCount() {
  const nextCount = getAutoPopupCount() + 1;
  try {
    sessionStorage.setItem(AUTO_POPUP_COUNT_KEY, String(nextCount));
  } catch {}
  return nextCount;
}

function clearAutoPopupTimers() {
  autoPopupTimers.forEach((id) => clearTimeout(id));
  autoPopupTimers = [];
}

function triggerScheduledPopup() {
  if (isUserLoggedIn()) {
    clearAutoPopupTimers();
    return;
  }
  if (getAutoPopupCount() >= MAX_AUTO_POPUPS) return;
  if (document.querySelector(".lp")) return;

  incrementAutoPopupCount();
  openLoginPopup({ forceForm: true });
}

function scheduleAutoLoginPopups() {
  clearAutoPopupTimers();
  if (isUserLoggedIn()) return;

  const alreadyShown = getAutoPopupCount();
  if (alreadyShown >= MAX_AUTO_POPUPS) return;

  // 1st popup (1 min nantar)
  if (alreadyShown === 0) {
    const t1 = setTimeout(() => {
      triggerScheduledPopup();

      // 2nd popup (1st nantar 3 min nantar)
      const t2 = setTimeout(() => {
        triggerScheduledPopup();
      }, SECOND_POPUP_GAP_MS);

      autoPopupTimers.push(t2);
    }, FIRST_POPUP_DELAY_MS);

    autoPopupTimers.push(t1);
  } else if (alreadyShown === 1) {
    // Jar page reload zala ani 1 vela adhi dakhavla asel, tar 2nd sathi 3 min timer
    const t2 = setTimeout(() => {
      triggerScheduledPopup();
    }, SECOND_POPUP_GAP_MS);

    autoPopupTimers.push(t2);
  }
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", scheduleAutoLoginPopups, { once: true });
} else {
  scheduleAutoLoginPopups();
}