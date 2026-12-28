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

.wa-btn{position:fixed;right:20px;bottom:20px;z-index:60;width:56px;height:56px;border-radius:50%;background:#25d366;color:#fff;display:flex;align-items:center;justify-content:center;box-shadow:0 6px 16px #0003;transition:transform .2s}
.wa-btn i{font-size:30px}
.wa-btn:hover{transform:scale(1.1)}

.lp{position:fixed;inset:0;z-index:90;display:flex;align-items:center;justify-content:center;padding:16px;background:rgba(29,22,36,.52);backdrop-filter:blur(5px)}
.lp-card{position:relative;width:100%;max-width:460px;max-height:92vh;overflow:auto;background:linear-gradient(180deg,#fffaf4 0%,#f7effc 100%);border-radius:26px;border:1px solid #eadcf2;box-shadow:0 26px 65px rgba(34,20,48,.28);animation:lp-in .42s cubic-bezier(.22,1,.36,1)}
@keyframes lp-in{from{opacity:0;transform:translateY(22px) scale(.97)}}

.lp-hero-img{position:relative;width:100%;aspect-ratio:16/9;overflow:hidden;background:#efe6f5}
.lp-hero-img img{width:100%;height:100%;object-fit:cover;display:block}
.lp-hero-fade{position:absolute;inset:0;background:linear-gradient(to top,rgba(255,250,244,.95) 0%,rgba(255,250,244,.15) 55%,transparent 100%)}
.lp-pill-tag{position:absolute;top:14px;left:14px;background:rgba(255,253,249,.92);color:#8c6823;border:1px solid rgba(155,122,47,.25);font-size:.68rem;font-weight:700;letter-spacing:.1em;text-transform:uppercase;padding:5px 11px;border-radius:999px}

.lp-body{padding:14px 28px 28px}
.lp-form{display:flex;flex-direction:column;gap:12px}
.lp-kicker{font-size:.72rem;letter-spacing:.12em;text-transform:uppercase;font-weight:700;color:#9b7a2f;text-align:center;margin:0}
.lp-form h2{margin:0;font-family:Georgia,"Times New Roman",serif;font-size:1.55rem;line-height:1.2;color:#221b26;text-align:center}
.lp-sub{margin:0 0 2px;font-size:.84rem;line-height:1.45;color:#5d5366;text-align:center}

.lp-input{width:100%;padding:.74rem 1rem;border:1px solid #dccce6;border-radius:999px;background:#fff;font-size:.88rem;color:#221b26;outline:none;box-sizing:border-box;transition:border-color .2s,box-shadow .2s}
.lp-input:focus{border-color:#9b7a2f;box-shadow:0 0 0 3px rgba(155,122,47,.16)}

.lp-phone-box{display:flex;align-items:center;border:1px solid #dccce6;border-radius:999px;background:#fff;overflow:hidden;transition:border-color .2s,box-shadow .2s}
.lp-phone-box:focus-within{border-color:#9b7a2f;box-shadow:0 0 0 3px rgba(155,122,47,.16)}
.lp-prefix{padding:.74rem .45rem .74rem 1rem;font-size:.86rem;font-weight:700;color:#7d6020;user-select:none}
.lp-phone-box input{flex:1;padding:.74rem 1rem .74rem .35rem;border:0;outline:0;background:transparent;font-size:.88rem;color:#221b26;min-width:0}

.lp-check{display:flex;align-items:center;gap:8px;font-size:.79rem;color:#4c4354;cursor:pointer;padding:0 4px}
.lp-check input{accent-color:#9b7a2f}

.lp-go{margin-top:2px;padding:.82rem 1.2rem;border:0;border-radius:999px;background:linear-gradient(135deg,#a48234,#856622);color:#fff;font-weight:700;font-size:.9rem;letter-spacing:.02em;cursor:pointer;box-shadow:0 10px 22px rgba(133,102,34,.26);transition:transform .15s,opacity .2s}
.lp-go:hover{transform:translateY(-1px);opacity:.97}

.lp-note{margin:2px 0 0;font-size:.72rem;color:#766c80;text-align:center;line-height:1.4}
.lp-done{text-align:center;display:flex;flex-direction:column;gap:10px;padding:12px 0}
.lp-actions{display:flex;gap:10px;justify-content:center;align-items:center;flex-wrap:wrap;margin-top:4px}
.lp-edit{padding:.5rem 1.1rem;border:1px solid #dccce6;border-radius:999px;background:#fff;color:#383042;font-size:.78rem;font-weight:600;cursor:pointer}
.lp-signout{background:#fdf2f4;border-color:#e5b8c2;color:#8a1c34;font-weight:700}

.lp-close{position:absolute;top:12px;right:12px;width:34px;height:34px;border:1px solid #ece2f2;border-radius:50%;background:rgba(255,255,255,.92);color:#221b26;box-shadow:0 4px 12px rgba(0,0,0,.1);cursor:pointer;font-size:1rem;display:flex;align-items:center;justify-content:center;z-index:2}

@media(max-width:480px){
  .lp-body{padding:12px 20px 22px}
  .lp-form h2{font-size:1.35rem}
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
      <h2>Glow starts here ✨</h2>
      <p class="lp-sub">Sign in for member offers, skincare picks &amp; parlour appointments.</p>
      <input class="lp-input" type="text" name="name" value="${existing.name}" placeholder="Your name (optional)" aria-label="Your name">
      <div class="lp-phone-box">
        <span class="lp-prefix">+91</span>
        <input type="tel" name="phone" inputmode="numeric" value="${existing.phone}" placeholder="Enter 10-digit mobile number" aria-label="Mobile number" pattern="[6-9][0-9]{9}" maxlength="10" title="10 anki mobile number taka" required>
      </div>
      <label class="lp-check"><input type="checkbox" checked> Send me offers &amp; beauty updates</label>
      <button type="submit" class="lp-go">Continue</button>
      <p class="lp-note">Saved in your browser for quick access &amp; WhatsApp support.</p>
    </form>
  `;
}

function renderLoggedInView(saved) {
  return `
    <div class="lp-done">
      <p class="lp-kicker">GloryTone</p>
      <h2>Welcome back${saved.name ? `, ${saved.name}` : ""} ✨</h2>
      <p class="lp-sub">Logged in with <strong>+91 ${saved.phone}</strong>.</p>
      <p class="lp-note">Use the WhatsApp icon anytime to chat with us.</p>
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
        <img src="${photo}" alt="GloryTone glow care">
        <div class="lp-hero-fade"></div>
        <span class="lp-pill-tag">Skin &amp; Parlour</span>
      </div>
    `
    : "";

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
          <h2>Thank you! 💚</h2>
          <p class="lp-sub">You're in${name ? `, ${name}` : ""} with <strong>+91 ${phone}</strong>.</p>
          <p class="lp-note">Happy glowing with GloryTone.</p>
        </div>
      `;
      setTimeout(close, 1400);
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

// Show login popup every time the website loads
// Show login popup on website load ONLY if user is not logged in
function autoLoginPopupOnLoad() {
  if (isUserLoggedIn() || document.querySelector(".lp")) return;
  openLoginPopup({ forceForm: true });
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", autoLoginPopupOnLoad, { once: true });
} else {
  autoLoginPopupOnLoad();
}