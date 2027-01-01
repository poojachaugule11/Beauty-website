import {
  heroData,
  topbarData,
  categories,
  categoryCollections,
  usps,
  editorialSections,
  editorialBanners,
  skinTypeSelector,
  products,
  testimonials,
  blogs,
  BLOGS_DATA,
  uspsSection,
  promoData,
  memberBenefits,
  siteFooterData,
  reviewsMeta,
  reviewsData,
  aboutPageData,
  termsPageData,
  legalPageData,
  videoTestimonialData,
  gloryBannerData
} from "../data/data.js";
  


const GT_PROFILE_ICON_SVG =
  typeof window.GT_PROFILE_ICON_SVG === "string"
    ? window.GT_PROFILE_ICON_SVG
    : `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"><circle cx="12" cy="7.5" r="4.5"/><path d="M4 21c0-4.4 3.6-7 8-7s8 2.6 8 7"/></svg>`;

function renderHero() {
  const heroEl = document.getElementById("hero");
  if (!heroEl || !heroData) return;

  heroEl.style.backgroundImage = `url("${heroData.image}")`;
  heroEl.setAttribute("aria-label", heroData.imageAlt || "GloryTone hero banner");

  const topFiveCategories = Array.isArray(categories) ? categories.slice(0, 5) : [];

  heroEl.innerHTML = `
    <div class="hero-overlay"></div>
    <div class="container hero-inner">
      <div class="hero-content">
        ${heroData.eyebrow ? `<p class="hero-eyebrow">${heroData.eyebrow}</p>` : ""}
        <h1 class="hero-headline">${heroData.headline}</h1>
       
       
      </div>

      ${
        topFiveCategories.length
          ? `
        <div class="hero-pills" role="list">
          ${topFiveCategories
            .map(
              (cat) => `
            <a href="#${cat.id}" class="hero-pill" role="listitem">
              <img src="${cat.image}" alt="${cat.title}" class="hero-pill-img" loading="lazy">
              <span class="hero-pill-label">${cat.title}</span>
            </a>
          `
            )
            .join("")}
        </div>
      `
          : ""
      }
    </div>
  `;

  const catSection = document.getElementById("categories");
  if (catSection) {
    catSection.style.display = "none";
  }
}

function renderTopbar() {
  const topbarEl = document.getElementById("topbar");
  if (!topbarEl || !topbarData) return;

  const currencies = topbarData.preferences?.currencies || [
    { code: "INR", label: "₹ INR" },
    { code: "USD", label: "$ USD" }
  ];
  const savedCurrency = localStorage.getItem("glorytoneCurrency") || currencies[0]?.code || "INR";

  topbarEl.style.backgroundImage = `url("${topbarData.backgroundImage}")`;
  topbarEl.innerHTML = `
    <div class="container topbar-inner">
      <div class="topbar-socials">
        ${topbarData.socialLinks
          .map(
            (s) =>
              `<a href="${s.url}" target="_blank" rel="noopener noreferrer" aria-label="${s.platform}" title="${s.description}"><i class="${s.icon}"></i></a>`
          )
          .join("")}
      </div>

      <div class="topbar-announcements">
        ${topbarData.announcements.map((msg) => `<span>${msg}</span>`).join(" • ")}
      </div>

      <div class="topbar-right">
        <span class="topbar-contact">
          ${topbarData.contactDetails.phone} | ${topbarData.contactDetails.email}
        </span>
      </div>
    </div>
  `;

  const currencySelect = document.getElementById("currencySelect");
  if (currencySelect) {
    currencySelect.value = savedCurrency;
    currencySelect.addEventListener("change", (e) => {
      localStorage.setItem("glorytoneCurrency", e.target.value);
    });
  }
}

function renderSkinTypePicker() {
  const host =
    document.getElementById("skinTypePicker") ||
    document.getElementById("categories");
  if (!host || !skinTypeSelector?.types?.length) return;

  let activeId = skinTypeSelector.types[0].id;

  const getActiveType = () =>
    skinTypeSelector.types.find((t) => t.id === activeId) || skinTypeSelector.types[0];

  const renderPicksMarkup = (typeObj) => `
    <div class="skin-picks-grid" role="region" aria-label="${typeObj.label} skin recommendations">
      ${typeObj.picks
        .map(
          (item) => `
        <a href="${item.href}" class="skin-pick-card">
          <img src="${item.image}" alt="${item.name}" class="skin-pick-img" loading="lazy">
          <div class="skin-pick-meta">
            <span class="skin-pick-step">${item.step}</span>
            <h3 class="skin-pick-name">${item.name}</h3>
            <p class="skin-pick-note">${item.note}</p>
            <span class="skin-pick-btn">View</span>
          </div>
        </a>
      `
        )
        .join("")}
    </div>
  `;

  host.innerHTML = `
    <div class="container skin-picker-box">
      <div class="skin-picker-header">
        ${skinTypeSelector.eyebrow ? `<p class="skin-picker-eyebrow">${skinTypeSelector.eyebrow}</p>` : ""}
        <h2 class="skin-picker-title">${skinTypeSelector.title}</h2>
        ${skinTypeSelector.subtext ? `<p class="skin-picker-subtext">${skinTypeSelector.subtext}</p>` : ""}
        <div class="skin-type-buttons" role="tablist" aria-label="Select skin type">
          ${skinTypeSelector.types
            .map(
              (t) => `
            <button
              type="button"
              role="tab"
              aria-selected="${t.id === activeId}"
              data-skin-id="${t.id}"
              class="skin-type-btn ${t.id === activeId ? "is-active" : ""}"
            >
              ${t.label}
            </button>
          `
            )
            .join("")}
        </div>
      </div>
      <div id="skinPicksContainer">
        ${renderPicksMarkup(getActiveType())}
      </div>
    </div>
  `;

  const buttons = host.querySelectorAll(".skin-type-btn");
  const picksContainer = host.querySelector("#skinPicksContainer");

  buttons.forEach((btn) => {
    btn.addEventListener("click", () => {
      activeId = btn.dataset.skinId;
      buttons.forEach((b) => {
        const isSelected = b.dataset.skinId === activeId;
        b.classList.toggle("is-active", isSelected);
        b.setAttribute("aria-selected", String(isSelected));
      });
      if (picksContainer) {
        picksContainer.innerHTML = renderPicksMarkup(getActiveType());
      }
    });
  });
}

function renderEditorialBanners() {
  const el = document.getElementById("editorial");
  if (!el || !Array.isArray(editorialBanners)) return;

  el.innerHTML = `
    <div class="editorial-grid">
      ${editorialBanners
        .map(
          (item) => `
        <article class="editorial-card" style="background-image: url('${item.image}')">
          <div class="editorial-scrim"></div>
          <div class="editorial-overlay">
            ${item.eyebrow ? `<span class="editorial-eyebrow">${item.eyebrow}</span>` : ""}
            <h2 class="editorial-title">${item.title}</h2>
            <a href="${item.href}" class="editorial-btn editorial-btn--${item.theme || "green"}">
              ${item.ctaLabel}
            </a>
          </div>
        </article>
      `
        )
        .join("")}
    </div>
  `;
}

function renderRemainingSections() {
  const uspEl = document.getElementById("usps");
  if (uspEl && Array.isArray(usps)) {
    const eyebrow = uspsSection?.eyebrow || "";
    const heading = uspsSection?.heading || "";

    uspEl.innerHTML = `
      <div class="usp-header">
        ${eyebrow ? `<p class="usp-eyebrow">${eyebrow}</p>` : ""}
        ${heading ? `<h2 class="usp-title">${heading}</h2>` : ""}
      </div>
      <div class="grid">
        ${usps
          .map(
            (u) => `
          <article class="card">
            <i class="${u.icon}" aria-hidden="true"></i>
            <h3>${u.title}</h3>
          </article>
        `
          )
          .join("")}
      </div>
    `;
  }

  const prodEl = document.getElementById("products");
  if (prodEl && Array.isArray(products)) {
    const badges = { "best-sellers": "Bestseller", "new-arrivals": "New", luxury: "Luxury" };
    const load = (key) => {
      try { return JSON.parse(localStorage.getItem(key)) || []; }
      catch { return []; }
    };
    const wishlist = load("gt-wishlist");
    const cart = load("gt-cart");

    const back = (p) => p.image2
      ? `<img class="pk-back" src="${p.image2}" alt="">`
      : `<span class="pk-back pk-info">
           <strong>Key ingredients</strong>${p.details.keyIngredients.join("<br>")}
           <strong>Good for</strong>${p.details.skinTypes.join(", ")}
         </span>`;

    prodEl.innerHTML = `
      <h2 class="pc-heading">All Products</h2>
      <p class="pc-subtitle">Gentle, barrier-first skincare and everyday makeup for your daily routine.</p>
      <div class="pc-grid">
        ${products.map((p, i) => {
          const tag = p.tags.find((t) => badges[t]);
          const saved = wishlist.includes(p.id);
          return `
          <article class="pc-card" data-aos="fade-up" data-aos-delay="${(i % 4) * 100}">
            <span class="pk-tag pk-${tag || "none"}">${badges[tag] || ""}</span>
            <div class="pk-top">
              <button type="button" class="pk-media" aria-label="More about ${p.title}">
                <img class="pk-front" src="${p.image}" alt="${p.title}" loading="lazy">
                ${back(p)}
              </button>
              <button type="button" class="pk-heart" data-id="${p.id}" aria-label="Save ${p.title}" aria-pressed="${saved}">${saved ? "♥" : "♡"}</button>
            </div>
            <p class="pk-finish">${p.details.finish}</p>
            <h3><a href="product.html?id=${p.id}">${p.title}</a></h3>
            <p class="pk-price">${p.sizes[0].price} <small>${p.sizes.length} sizes</small></p>
            <button type="button" class="pk-cart" data-id="${p.id}">${cart.includes(p.id) ? "Added ✓" : "Add to cart"}</button>
          </article>`;
        }).join("")}
      </div>
    `;

    window.AOS?.init({ duration: 700, offset: 60, once: true });

    prodEl.addEventListener("click", (e) => {
      const media = e.target.closest(".pk-media");
      if (media) { media.classList.toggle("is-flipped"); return; }

      const btn = e.target.closest(".pk-heart, .pk-cart");
      if (!btn) return;
      const id = btn.dataset.id;

      if (btn.classList.contains("pk-heart")) {
        const i = wishlist.indexOf(id);
        if (i === -1) wishlist.push(id);
        else wishlist.splice(i, 1);
        btn.textContent = i === -1 ? "♥" : "♡";
        btn.setAttribute("aria-pressed", i === -1);
        localStorage.setItem("gt-wishlist", JSON.stringify(wishlist));
      } else {
        if (!cart.includes(id)) cart.push(id);
        btn.textContent = "Added ✓";
        localStorage.setItem("gt-cart", JSON.stringify(cart));
        if (typeof window.syncCardButtons === "function") {
          window.syncCardButtons();
        }
      }
    });
  }

  const footerEl = document.getElementById("site-footer");
  if (footerEl && topbarData?.contactDetails) {
    footerEl.innerHTML = `
      <div class="container">
        <p><strong>GloryTone</strong> • ${topbarData.contactDetails.studioLocation}</p>
        <p>${topbarData.contactDetails.email} • ${topbarData.contactDetails.phone} • ${topbarData.contactDetails.supportHours}</p>
      </div>
    `;
  }
}

function setCartBadgeCount(count) {
  const num = Math.max(0, Number(count) || 0);
  const cartBtns = document.querySelectorAll("#cartBtn, .cart-btn, .add-to-cart-icon, .gt-cart-btn");
  if (!cartBtns.length) return;

  cartBtns.forEach((btn, idx) => {
    if (idx > 0) btn.remove();
  });

  const cartBtn = cartBtns[0];
  cartBtn.dataset.count = String(num);

  let badge = cartBtn.querySelector(".gt-cart-count");
  if (!badge) {
    badge = document.createElement("span");
    badge.className = "gt-cart-count";
    cartBtn.appendChild(badge);
  }

  badge.textContent = num > 99 ? "99+" : String(num);
  badge.style.display = num > 0 ? "inline-flex" : "none";
}

function ensureCartButtonBesideProfile(profileBtn) {
  const existing = document.querySelectorAll("#cartBtn, .cart-btn, .add-to-cart-icon, .gt-cart-btn");
  const container = profileBtn?.closest(".nav-profile, .nav-actions") || profileBtn?.parentElement;

  existing.forEach((btn, idx) => {
    if (idx > 0) btn.remove();
  });

  let cartBtn = existing[0] || null;

  if (!cartBtn && container) {
    cartBtn = document.createElement("button");
    cartBtn.type = "button";
    cartBtn.id = "cartBtn";
    container.appendChild(cartBtn);
  } else if (cartBtn && container && cartBtn.parentElement !== container) {
    container.appendChild(cartBtn);
  }

  if (cartBtn) {
    const rawCount = (cartBtn.dataset.count || cartBtn.textContent || "").trim();
    const numericCount = /^\d+$/.test(rawCount) && Number(rawCount) > 0 ? Number(rawCount) : 0;
    cartBtn.dataset.count = String(numericCount);
    cartBtn.classList.add("gt-cart-btn");
    cartBtn.setAttribute("aria-label", "Cart");
  }

  if (container) {
    container.querySelectorAll("a, span, button").forEach((el) => {
      if (el === profileBtn || el === cartBtn || el.contains(profileBtn) || el.contains(cartBtn)) return;
      const txt = (el.textContent || "").replace(/\s+/g, " ").trim().toLowerCase();
      if (txt === "login sign up" || txt === "login" || txt === "sign up" || txt === "sign in") {
        el.remove();
      }
    });
  }
}

window.setCartBadgeCount = setCartBadgeCount;

function setupAuthModal() {
  const profileBtn = document.getElementById("profileBtn");
  const authModal = document.getElementById("authModal");
  const authBackdrop = document.getElementById("authBackdrop");
  const closeAuthModal = document.getElementById("closeAuthModal");

  const authTitle = document.getElementById("authTitle");
  const authSubtitle = document.getElementById("authSubtitle");
  const signupForm = document.getElementById("signupForm");
  const loginForm = document.getElementById("loginForm");
  const switchToLoginBtn = document.getElementById("switchToLoginBtn");
  const switchToSignupBtn = document.getElementById("switchToSignupBtn");
  const authMessage = document.getElementById("authMessage");

  if (!profileBtn) return;

  ensureCartButtonBesideProfile(profileBtn);

  function renderProfileButton() {
    const savedUser = JSON.parse(localStorage.getItem("glorytoneUser") || "null");
    const savedName = (localStorage.getItem("gt-user-name") || savedUser?.name || "").trim();
    const savedPhone = (localStorage.getItem("gt-user-phone") || "").trim();

    const isLoggedIn = Boolean(savedName || savedPhone || savedUser?.email);

    profileBtn.classList.toggle("is-logged-in", isLoggedIn);
    profileBtn.setAttribute("aria-label", isLoggedIn ? "Account" : "Profile");
    profileBtn.innerHTML = GT_PROFILE_ICON_SVG;
  }
  renderProfileButton();

  function showSignupView() {
    if (!authTitle || !authSubtitle || !signupForm || !loginForm) return;
    authTitle.textContent = "Create Your Account";
    authSubtitle.textContent = "Sign up to save your favorite shades and routines.";
    signupForm.classList.remove("hidden");
    loginForm.classList.add("hidden");
    if (authMessage) authMessage.textContent = "";
  }

  function showLoginView() {
    if (!authTitle || !authSubtitle || !signupForm || !loginForm) return;
    authTitle.textContent = "Welcome Back";
    authSubtitle.textContent = "Login to access your GloryTone account.";
    loginForm.classList.remove("hidden");
    signupForm.classList.add("hidden");
    if (authMessage) authMessage.textContent = "";
  }

  function openModal() {
    if (typeof window.openGloryToneLogin === "function") {
      window.openGloryToneLogin();
      return;
    }
    if (!authModal) return;
    showSignupView();
    authModal.classList.add("open");
    authModal.setAttribute("aria-hidden", "false");
  }

  function closeModal() {
    if (!authModal) return;
    authModal.classList.remove("open");
    authModal.setAttribute("aria-hidden", "true");
    if (authMessage) authMessage.textContent = "";
  }

  profileBtn.addEventListener("click", (e) => {
    e.stopPropagation();
    openModal();
  });

  switchToLoginBtn?.addEventListener("click", showLoginView);
  switchToSignupBtn?.addEventListener("click", showSignupView);
  closeAuthModal?.addEventListener("click", closeModal);
  authBackdrop?.addEventListener("click", closeModal);

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && authModal?.classList.contains("open")) {
      closeModal();
    }
  });

  signupForm?.addEventListener("submit", (e) => {
    e.preventDefault();
    const name = document.getElementById("signupName").value.trim();
    const email = document.getElementById("signupEmail").value.trim();
    localStorage.setItem("glorytoneUser", JSON.stringify({ name, email }));
    localStorage.setItem("gt-user-name", name);
    renderProfileButton();
    if (authMessage) {
      authMessage.textContent = `Account created for ${name}! You can also click Login below anytime.`;
    }
    signupForm.reset();
  });

  loginForm?.addEventListener("submit", (e) => {
    e.preventDefault();
    const email = document.getElementById("loginEmail").value.trim();
    const saved = JSON.parse(localStorage.getItem("glorytoneUser") || "null");
    if (saved?.name) localStorage.setItem("gt-user-name", saved.name);
    renderProfileButton();
    if (authMessage) {
      authMessage.textContent =
        saved && saved.email === email
          ? `Welcome back, ${saved.name}!`
          : `Logged in as ${email}.`;
    }
    loginForm.reset();
  });

  window.refreshGloryToneProfileBtn = renderProfileButton;
  window.refreshGloryToneCartBtn = () => ensureCartButtonBesideProfile(profileBtn);
}

function renderPromo() {
  const el = document.getElementById("promo");
  if (!el || !promoData) return;

  el.innerHTML = `
    <div class="promo-bg" style="background-image: url('${promoData.image}')"></div>
    <div class="promo-content">
      <span class="promo-eyebrow">${promoData.eyebrow}</span>
      <h2>${promoData.title}</h2>
      <p>${promoData.text}</p>
      <a href="${promoData.buttonLink}" class="promo-btn">${promoData.buttonText}</a>
    </div>
  `;
}

function renderMembers() {
  const el = document.getElementById("members");
  if (!el || !Array.isArray(memberBenefits)) return;

  const cards = memberBenefits.map((b) => `
    <div class="member-card">
      <span class="member-icon"><i class="fa-solid ${b.icon}"></i></span>
      <p>${b.text}${b.soon ? " <small>(Coming soon)</small>" : ""}</p>
    </div>`).join("");

  el.innerHTML = `
    <div class="member-head">
      <h2>The Many Benefits of Being a Member.</h2>
    </div>
    <button type="button" class="member-btn" id="memberJoin">Create My Account</button>
    <div class="member-window"><div class="member-track">${cards.repeat(4)}</div></div>
  `;

  const modal = document.getElementById("authModal");
  const joinBtn = document.getElementById("memberJoin");
  if (joinBtn && modal) {
    joinBtn.onclick = () => {
      document.getElementById("switchToSignupBtn")?.click();
      modal.classList.add("open");
    };
  }
}

function renderSiteFooter() {
  const el = document.getElementById("gt-footer");
  if (!el || !siteFooterData) return;
  const d = siteFooterData;
  const icon = (name) => `<i class="fa-brands fa-${name}"></i>`;

  const footerLinkMap = {
    "faq": "faq.html",
    "blog": "#blogs",
    "privacy policy": "privacy-policy.html",
    "terms & conditions": "privacy-policy.html#terms",
    "terms and conditions": "privacy-policy.html#terms"
  };

  const getFooterHref = (link) => {
    const key = String(link).trim().toLowerCase();
    return footerLinkMap[key] || "#";
  };

  const hiddenInColumns = new Set(["privacy policy", "terms & conditions", "terms and conditions"]);

  el.innerHTML = `
    <div class="ft-wrap">
    <p class="ft-small">Follow us <a href="${d.instagram}" target="_blank" rel="noopener" aria-label="Instagram"><img src="assets/img/instagram.png" alt="Instagram" class="ft-insta"></a></p>
      <h2 class="ft-title">Instagram</h2>
      <div class="ft-gallery">
        ${(d.photos || []).map((p) => `
         <a href="${d.instagram}" target="_blank" rel="noopener" class="ft-photo" aria-label="Instagram">
            <img src="assets/img/${p}" alt="${d.brand} product">
            <i class="fa-brands fa-instagram"></i>
          </a>`).join("")}
      </div>
      <div class="ft-cols">
        <div>
          <h3>${d.brand}</h3>
          <p>${d.about}</p>
         <div class="ft-icons">${(d.socials || []).map((s) => `<a href="${s === "instagram" ? d.instagram : "#"}" aria-label="${s}" ${s === "instagram" ? 'target="_blank" rel="noopener"' : ""}>${icon(s)}</a>`).join("")}</div>
        </div>
        ${(d.columns || []).map((c) => `
          <div>
            <h4>${c.title}</h4>
            ${(c.links || [])
             
              .map((l) => `<a href="${getFooterHref(l)}">${l}</a>`)
              .join("")}
          </div>`).join("")}
        <div>
          <h4>Contact</h4>
          <p><i class="fa-solid fa-house"></i> ${d.contact?.address || ""}</p>
          <p><i class="fa-solid fa-envelope"></i> ${d.contact?.email || ""}</p>
          <p><i class="fa-solid fa-phone"></i> ${d.contact?.phone || ""}</p>
        </div>
      </div>
     <div class="ft-bottom">
  <div class="ft-left">
    <span>© ${new Date().getFullYear()} ${d.brand}</span>
  </div>
  <div class="ft-pay">${d.payments.map((p) => `<img src="assets/img/${p}" alt="${p.replace(".png", "")}">`).join("")}</div>
</div>
    </div>`;

  if (!window.gsap) return;

  const items = el.querySelectorAll(".ft-small, .ft-title, .ft-photo, .ft-cols > div, .ft-bottom");
  gsap.set(items, { autoAlpha: 0, y: 30 });

  const observer = new IntersectionObserver(async (entries) => {
    const visible = entries.filter((e) => e.isIntersecting).map((e) => e.target);
    if (!visible.length) return;
    visible.forEach((item) => observer.unobserve(item));

    const imgs = visible.flatMap((item) => [...item.querySelectorAll("img")]);
    await Promise.all(imgs.map((img) => img.decode().catch(() => {})));

    gsap.to(visible, {
      autoAlpha: 1,
      y: 0,
      duration: 6,
      ease: "power2.out",
      stagger: 0.3,
      force3D: true
    });
  }, { threshold: 0.15 });

  items.forEach((item) => observer.observe(item));
}

function createStarSvg() {
  return `
    <svg class="star-icon" viewBox="0 0 20 20" aria-hidden="true">
      <path d="M10 1.8l2.47 5.01 5.53.8-4 3.9.94 5.5L10 14.32l-4.94 2.59.94-5.5-4-3.9 5.53-.8L10 1.8z" />
    </svg>
  `;
}

function createVerifiedBadge() {
  return `
    <span class="verified-badge">
      <svg width="11" height="11" viewBox="0 0 16 16" fill="none" aria-hidden="true">
        <circle cx="8" cy="8" r="7" fill="currentColor" opacity="0.16" />
        <path d="M5 8.2L7 10.2L11.2 6" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" />
      </svg>
      Verified Buyer
    </span>
  `;
}

export function renderTestimonials() {
  const summaryEl = document.getElementById("reviews-summary");
  const gridEl = document.getElementById("reviews-grid");
  const ctaEl = document.getElementById("reviews-cta");

  if (!summaryEl || !gridEl || !ctaEl || !reviewsMeta || !Array.isArray(reviewsData)) return;

  summaryEl.textContent = `Real reviews from real skin journeys • Over ${reviewsMeta.averageRating} average rating based on ${reviewsMeta.totalReviewsText}`;
  ctaEl.textContent = reviewsMeta.ctaText;
  ctaEl.href = reviewsMeta.ctaUrl;

  gridEl.innerHTML = reviewsData
    .map((item) => {
      const starsHtml = Array.from({ length: item.rating || 5 })
        .map(() => createStarSvg())
        .join("");

      return `
        <article class="review-card" id="${item.id}" >
          <div>
            <div class="reviewer-row">
              <img
                src="${item.avatar}"
                alt="${item.name}"
                class="reviewer-avatar"
                loading="lazy"
              />
              <div class="reviewer-meta">
                <div class="reviewer-top-line">
                  <h3 class="reviewer-name">${item.name}</h3>
                  ${item.verified ? createVerifiedBadge() : ""}
                </div>
                <p class="reviewer-sub">${item.verified ? "Verified Buyer • " : ""}${item.role}</p>
              </div>
            </div>

            <div class="review-stars" aria-label="${item.rating} out of 5 stars">
              ${starsHtml}
            </div>

            <h4 class="review-headline">"${item.headline}"</h4>
            <p class="review-body">"${item.body}"</p>
          </div>

          <a href="${item.product.url}" class="product-chip">
            <img
              src="${item.product.image}"
              alt="${item.product.name}"
              class="product-thumb"
              loading="lazy"
            />
            <div class="product-info">
              <div class="product-title">${item.product.name} • ${item.product.variant}</div>
              <div class="product-rating-line">${item.product.rating} ${item.product.reviewsCount}</div>
            </div>
          </a>
        </article>
      `;
    })
    .join("");

  if (typeof ScrollTrigger !== "undefined") {
    ScrollTrigger.refresh();
  }
}

function syncButtonsWithBag() {
  let items = [];
  try { items = JSON.parse(localStorage.getItem("gt-cart-items")) || []; }
  catch {}
  const ids = items.map((item) => item.id);

  localStorage.setItem("gt-cart", JSON.stringify(ids));

  document.querySelectorAll(".pk-cart").forEach((btn) => {
    btn.textContent = ids.includes(btn.dataset.id) ? "Added ✓" : "Add to cart";
  });
}

document.addEventListener("click", () => setTimeout(syncButtonsWithBag, 0), true);
window.addEventListener("pageshow", syncButtonsWithBag);

const BANNER_META = {
  "#about": { title: "About", breadcrumb: "HOME &gt; ABOUT" },
  "#faq": { title: "FAQ", breadcrumb: "HOME &gt; FAQ" },
  "#contact": { title: "Contact", breadcrumb: "HOME &gt; CONTACT" }
};

function updatePageBanner(hash) {
  const titleEl = document.getElementById("gt-banner-title");
  const crumbEl = document.getElementById("gt-banner-breadcrumb");
  const bannerEl = document.getElementById("gt-page-banner");
  const meta = BANNER_META[hash] || BANNER_META["#about"];

  if (titleEl) titleEl.textContent = meta.title;
  if (crumbEl) crumbEl.innerHTML = meta.breadcrumb;
  if (bannerEl && aboutPageData?.banner?.image) {
    bannerEl.style.setProperty("--gt-banner-bg", `url("${aboutPageData.banner.image}")`);
  }
}

function renderAboutGlorytoneSection() {
  if (!aboutPageData) return;

  const { about, faq, videos } = aboutPageData;
  const aboutEl = document.getElementById("gt-about-content");
  const faqEl = document.getElementById("gt-faq-content");
  const reviewsHeadEl = document.getElementById("gt-reviews-head");
  const videoGridEl = document.getElementById("gt-video-grid");

  const aboutImg = document.getElementById("gt-about-img");
  if (aboutImg && about?.image) {
    aboutImg.src = about.image;
    aboutImg.alt = about.imageAlt || about.title || "GloryTone skincare";
    aboutImg.onerror = () => {
      aboutImg.style.display = "none";
    };
  }

  if (aboutEl && about) {
    aboutEl.innerHTML = `
      <span class="gt-eyebrow">${about.eyebrow}</span>
      <h2>${about.title}</h2>
      <p class="gt-split-desc">${about.description}</p>
      <ul class="gt-check-list">
        ${(about.highlights || []).map((item) => `<li>${item}</li>`).join("")}
      </ul>
      <a href="#products" class="gt-about-btn">View All</a>
    `;
  }

  const faqImg = document.getElementById("gt-faq-img");
  if (faqImg && faq?.image) {
    faqImg.src = faq.image;
    faqImg.alt = faq.imageAlt || faq.title || "GloryTone FAQ";
    faqImg.onerror = () => {
      faqImg.style.display = "none";
    };
  }

  if (faqEl && faq) {
    faqEl.innerHTML = `
      <span class="gt-eyebrow">${faq.eyebrow}</span>
      <h2>${faq.title}</h2>
      <div class="gt-faq-list">
        ${(faq.items || [])
          .map(
            (item) => `
          <details class="gt-faq-item" ${item.open ? "open" : ""}>
            <summary>${item.question}</summary>
            <p>${item.answer}</p>
          </details>
        `
          )
          .join("")}
      </div>
    `;
  }

  if (reviewsHeadEl && videos) {
    reviewsHeadEl.innerHTML = `
      <span class="gt-eyebrow">${videos.eyebrow}</span>
      <h2>${videos.title}</h2>
    `;
  }

  if (videoGridEl && videos?.items) {
    videoGridEl.innerHTML = videos.items
      .slice(0, 3)
      .map((item, idx) => {
        const hasVideo = Boolean(item.videoUrl && item.videoUrl.trim());
        const posterAttr = item.poster ? ` poster="${item.poster}"` : "";

        if (hasVideo) {
          return `
            <div class="gt-video-slot">
              <video controls preload="metadata"${posterAttr}>
                <source src="${item.videoUrl}" type="video/mp4">
                Your browser does not support the video tag.
              </video>
            </div>
          `;
        }

        return `
          <div class="gt-video-slot" data-author="${item.author || ""}" data-quote="${item.quote || ""}">
            <div class="gt-video-empty">
              <span class="gt-play-circle"><i class="fa-solid fa-play"></i></span>
              <p>Customer Video ${idx + 1}</p>
            </div>
          </div>
        `;
      })
      .join("");
  }
}

const FALLBACK_TERMS_DATA = {
  eyebrow: "LEGAL & STORE POLICIES",
  title: "Terms & Conditions",
  breadcrumb: "HOME > TERMS & CONDITIONS",
  intro: "Please read these Terms & Conditions carefully before browsing or placing an order on GloryTone.",
  sections: [
    {
      heading: "1. Acceptance of Terms",
      body: "By accessing and using the GloryTone storefront, you agree to comply with these Terms & Conditions and all applicable laws."
    },
    {
      heading: "2. Skincare Products & Patch Testing",
      body: "GloryTone products are formulated for cosmetic skincare routines. Always perform a patch test prior to regular use and discontinue if irritation occurs."
    },
    {
      heading: "3. Orders, Pricing & Availability",
      body: "All product listings, prices, and promotional offers are subject to availability and may change without prior notice."
    },
    {
      heading: "4. Shipping, Returns & Refunds",
      body: "Shipping timelines and return eligibility follow store policy. Opened or unsealed skincare products are not eligible for return unless received damaged or incorrect."
    },
    {
      heading: "5. Contact Support",
      body: "For questions regarding these terms or your order, reach out through our Contact section."
    }
  ]
};

function renderTermsPage() {
  const section = document.getElementById("terms");
  if (!section) return;
  const data = typeof termsPageData !== "undefined" && termsPageData ? termsPageData : FALLBACK_TERMS_DATA;

  const titleEl = document.getElementById("gt-terms-title");
  const breadcrumbEl = document.getElementById("gt-terms-breadcrumb");
  const eyebrowEl = document.getElementById("gt-terms-eyebrow");
  const headingEl = document.getElementById("gt-terms-heading");
  const introEl = document.getElementById("gt-terms-intro");
  const listEl = document.getElementById("gt-terms-list");

  if (titleEl) titleEl.textContent = data.title;
  if (breadcrumbEl) breadcrumbEl.textContent = data.breadcrumb;
  if (eyebrowEl) eyebrowEl.textContent = data.eyebrow;
  if (headingEl) headingEl.textContent = data.title;
  if (introEl) introEl.textContent = data.intro;

  if (listEl && Array.isArray(data.sections)) {
    listEl.innerHTML = data.sections
      .map(
        (item) => `
        <div class="gt-routine-box">
          <h3>${item.heading}</h3>
          <p class="gt-split-desc" style="margin: 0;">${item.body}</p>
        </div>`
      )
      .join("");
  }
}
function renderLegalPage() {
  const el = document.getElementById("legalPage");
  if (!el || !Array.isArray(legalPageData)) return;

  const targetId = el.dataset.legalId;
  const pageItem = legalPageData.find((item) => item.id === targetId);
  if (!pageItem) return;

  document.title = `${pageItem.title} | GloryTone`;

  const block = ([heading, body]) =>
    `<h3>${heading}</h3>` +
    (Array.isArray(body)
      ? `<ul>${body.map((t) => `<li>${t}</li>`).join("")}</ul>`
      : `<p>${body}</p>`);

  el.innerHTML = `
    <div class="lg-head"><h1>Glorytone – ${pageItem.title}</h1></div>
    <nav class="lg-nav">
      <a href="privacy-policy.html">Privacy Policy</a>
      <a href="terms-of-use.html">Terms of Use</a>
    </nav>
    <div class="lg-card" id="legal-${pageItem.id}">
      <h2>${pageItem.title}</h2>
      <p>${pageItem.intro}</p>
      ${pageItem.blocks.map(block).join("")}
    </div>
    <div class="lg-foot">
      <p>© ${new Date().getFullYear()} <strong>Glorytone Bodycare</strong>. All rights reserved. | <a href="index.html">Home</a></p>
    </div>`;
}

// =========================================
// Blogs View + Filters + Pagination + Modal
// =========================================
const APP_PAGE_HASHES = new Set(["#about", "#faq", "#contact"]);
let activeBlogCategory = "All Posts";
let currentBlogPage = 1;
const BLOGS_PER_PAGE = 4;

function getBlogDataSource() {
  if (typeof BLOGS_DATA !== "undefined" && BLOGS_DATA?.posts?.length) {
    return BLOGS_DATA;
  }
  if (window.BLOGS_DATA?.posts?.length) {
    return window.BLOGS_DATA;
  }
  if (typeof blogs !== "undefined" && Array.isArray(blogs) && blogs.length) {
    return {
      banner: {
        title: "News & Blogs",
        breadcrumb: "HOME > BLOGS",
        image: "assets/img/about-banner.jpg"
      },
      categories: ["All Posts", "Natural Ingredients", "Natural Glow", "Hydration & Protection"],
      tags: [],
      posts: blogs
    };
  }
  return {
    banner: {
      title: "News & Blogs",
      breadcrumb: "HOME > BLOGS",
      image: "assets/img/about-banner.jpg"
    },
    categories: ["All Posts"],
    tags: [],
    posts: []
  };
}

export function renderBlogsSection() {
  const blogsContainer = document.getElementById("blogs");
  if (!blogsContainer) return;

  const { banner, categories: blogCategories, tags: blogTags = [], posts: allPosts } = getBlogDataSource();
  const filteredPosts =
    !activeBlogCategory || activeBlogCategory === "All Posts"
      ? allPosts
      : allPosts.filter((post) => post.category === activeBlogCategory);

  const totalPages = Math.max(1, Math.ceil(filteredPosts.length / BLOGS_PER_PAGE));
  if (currentBlogPage > totalPages) currentBlogPage = 1;

  const startIdx = (currentBlogPage - 1) * BLOGS_PER_PAGE;
  const visiblePosts = filteredPosts.slice(startIdx, startIdx + BLOGS_PER_PAGE);

  blogsContainer.innerHTML = `
    <div class="gt-blog-hero" style="background-image: url('${banner.image}')">
      <div class="gt-blog-hero-overlay">
        <h1 class="gt-blog-hero-title">${banner.title}</h1>
        <p class="gt-blog-breadcrumb">${banner.breadcrumb}</p>
      </div>
    </div>

    <div class="gt-blog-layout">
      <aside class="gt-blog-sidebar" aria-label="Blog filters and recent posts">
        <div class="gt-sidebar-block">
          <h3 class="gt-sidebar-heading">Categories</h3>
          <ul class="gt-category-list">
            ${blogCategories
              .map(
                (cat) => `
              <li>
                <button type="button" class="gt-category-btn ${activeBlogCategory === cat ? "is-active" : ""}" data-category="${cat}">
                  <span>${cat}</span><span>+</span>
                </button>
              </li>`
              )
              .join("")}
          </ul>
        </div>

        ${
          blogTags.length
            ? `<div class="gt-sidebar-block">
                <h3 class="gt-sidebar-heading">Tags</h3>
                <div class="gt-tags-wrap">
                  ${blogTags
                    .map(
                      (tag) => `
                    <button type="button" class="gt-tag-pill ${activeBlogCategory === tag.category ? "is-active" : ""}" data-tag-category="${tag.category}">
                      ${tag.label}
                    </button>`
                    )
                    .join("")}
                </div>
              </div>`
            : ""
        }

        <div class="gt-sidebar-block">
          <h3 class="gt-sidebar-heading">Recent Posts</h3>
          <div class="gt-recent-list">
            ${allPosts
              .slice(0, 3)
              .map(
                (post) => `
              <button type="button" class="gt-recent-item" data-post-id="${post.id}">
                <img src="${post.image}" alt="${post.title}" class="gt-recent-thumb" loading="lazy">
                <div class="gt-recent-meta">
                  <span class="gt-recent-date">${post.shortDate || post.date || ""}</span>
                  <h4 class="gt-recent-title">${post.title}</h4>
                </div>
              </button>`
              )
              .join("")}
          </div>
        </div>
      </aside>

      <div class="gt-blog-main">
        ${
          activeBlogCategory !== "All Posts"
            ? `<div class="gt-active-filter-bar">
                <span>Showing: <strong>${activeBlogCategory}</strong> (${filteredPosts.length})</span>
                <button type="button" id="resetBlogFilterBtn" class="gt-reset-filter-btn">Reset</button>
              </div>`
            : ""
        }

        <div class="gt-blog-grid">
          ${visiblePosts
            .map(
              (post) => `
            <article class="gt-blog-card">
              <div class="gt-blog-thumb-wrap" data-post-id="${post.id}">
                <img src="${post.image}" alt="${post.title}" class="gt-blog-thumb" loading="lazy">
              </div>
              <div class="gt-blog-meta">${post.date || ""} &nbsp;|&nbsp; ${(post.category || "").toUpperCase()}</div>
              <h2 class="gt-blog-title" data-post-id="${post.id}">${post.title}</h2>
              <p class="gt-blog-excerpt">${post.excerpt || ""}</p>
              <button type="button" class="gt-blog-readmore" data-post-id="${post.id}">Read more</button>
            </article>`
            )
            .join("")}
        </div>

<nav class="gt-blog-pagination" aria-label="Blog pagination">
          ${Array.from({ length: totalPages }, (_, idx) => idx + 1)
            .map(
              (pageNum) => `
            <button type="button" class="gt-page-btn ${currentBlogPage === pageNum ? "is-active" : ""}" data-page="${pageNum}">
              ${pageNum}
            </button>`
            )
            .join("")}
          <button
            type="button"
            class="gt-page-arrow"
            id="nextBlogPageBtn"
            aria-label="Next page"
            ${currentBlogPage >= totalPages ? "disabled" : ""}
          >
            &rarr;
          </button>
        </nav>
      </div>
    </div>
  `;

  blogsContainer.querySelectorAll("[data-category]").forEach((btn) => {
    btn.addEventListener("click", () => {
      activeBlogCategory = btn.getAttribute("data-category");
      currentBlogPage = 1;
      renderBlogsSection();
    });
  });

  blogsContainer.querySelectorAll("[data-page]").forEach((btn) => {
    btn.addEventListener("click", () => {
      currentBlogPage = Number(btn.getAttribute("data-page"));
      renderBlogsSection();
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  });

  blogsContainer.querySelector("#nextBlogPageBtn")?.addEventListener("click", () => {
    if (currentBlogPage < totalPages) {
      currentBlogPage += 1;
      renderBlogsSection();
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  });

  blogsContainer.querySelectorAll("[data-tag-category]").forEach((btn) => {
    btn.addEventListener("click", () => {
      activeBlogCategory = btn.getAttribute("data-tag-category");
      currentBlogPage = 1;
      renderBlogsSection();
    });
  });

  blogsContainer.querySelector("#resetBlogFilterBtn")?.addEventListener("click", () => {
    activeBlogCategory = "All Posts";
    currentBlogPage = 1;
    renderBlogsSection();
  });

  blogsContainer.querySelectorAll("[data-post-id]").forEach((el) => {
    el.addEventListener("click", () => {
      const id = el.getAttribute("data-post-id");
      const post = allPosts.find((item) => String(item.id) === String(id));
      const modal = document.getElementById("blogReaderModal");
      const modalContent = document.getElementById("blogModalContent");
      if (!post || !modal || !modalContent) return;

      const paras = Array.isArray(post.content) ? post.content : post.excerpt ? [post.excerpt] : [];
      modalContent.innerHTML = `
        <img src="${post.image}" alt="${post.title}" class="gt-blog-modal-img">
        <div class="gt-blog-meta">${post.date || ""} &nbsp;|&nbsp; ${(post.category || "").toUpperCase()}</div>
        <h2 class="gt-blog-modal-title">${post.title}</h2>
        <div class="gt-blog-modal-body">${paras.map((p) => `<p>${p}</p>`).join("")}</div>
      `;
      modal.classList.add("is-open");
      modal.setAttribute("aria-hidden", "false");
      document.body.style.overflow = "hidden";
    });
  });

  blogsContainer.querySelectorAll("[data-page]").forEach((btn) => {
    btn.addEventListener("click", () => {
      currentBlogPage = Number(btn.getAttribute("data-page")) || 1;
      renderBlogsSection();
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  });
}

function closeBlogModal() {
  const modal = document.getElementById("blogReaderModal");
  if (!modal) return;
  modal.classList.remove("is-open");
  modal.setAttribute("aria-hidden", "true");
  document.body.style.overflow = "";
}

function setActiveView(viewName, scrollTarget = null, smooth = true) {
  const homeView = document.getElementById("homeView");
  const pagesView = document.getElementById("pagesView");
  const blogPageView = document.getElementById("blogPageView");
  const membersSection = document.getElementById("members");
  const termsSection = document.getElementById("terms");

  if (homeView) homeView.style.display = viewName === "home" ? "block" : "none";
  if (pagesView) pagesView.style.display = viewName === "pages" ? "block" : "none";
  if (blogPageView) blogPageView.style.display = viewName === "blog" ? "block" : "none";
  if (membersSection) membersSection.style.display = viewName === "home" ? "" : "none";
  if (termsSection && viewName !== "terms") termsSection.style.display = "none";

  if (viewName === "pages") {
    document.body.classList.add("show-pages-only");
    updatePageBanner(scrollTarget || "#about");
  } else if (viewName === "blog") {
    document.body.classList.remove("show-pages-only");
    renderBlogsSection();
  } else {
    document.body.classList.remove("show-pages-only");
  }

  const behavior = smooth ? "smooth" : "auto";
  if (scrollTarget && scrollTarget !== "#top") {
    const targetEl = document.querySelector(scrollTarget);
    if (targetEl) {
      targetEl.scrollIntoView({ behavior, block: "start" });
      return;
    }
  }
  window.scrollTo({ top: 0, behavior });
}

function syncRouteFromHash() {
  const hash = window.location.hash;
  if (hash === "#blogs") {
    setActiveView("blog", null, false);
  } else if (APP_PAGE_HASHES.has(hash)) {
    setActiveView("pages", hash === "#about" ? null : hash, false);
  } else {
    setActiveView("home", hash && hash !== "#top" ? hash : null, false);
  }
}

document.addEventListener("DOMContentLoaded", () => {
  renderTopbar();
  renderHero();
  renderSkinTypePicker();
  renderEditorialBanners();
  renderRemainingSections();
  renderPromo();
  renderMembers();
  renderSiteFooter();
  renderTestimonials();
  renderAboutGlorytoneSection();
  renderTermsPage();
  renderLegalPage();
  syncButtonsWithBag();
  setupAuthModal();
  syncRouteFromHash();

  if (typeof gsap !== "undefined" && typeof ScrollTrigger !== "undefined") {
    gsap.registerPlugin(ScrollTrigger);
    gsap.from("#editorial .editorial-card", {
      opacity: 0,
      y: 28,
      duration: 0.75,
      stagger: 0.14,
      ease: "power2.out",
      clearProps: "transform",
      scrollTrigger: {
        trigger: "#editorial",
        start: "top 82%",
        once: true
      }
    });
  }

  document.querySelectorAll('a[href^="#"]').forEach((link) => {
    link.addEventListener("click", (e) => {
      const href = (link.getAttribute("href") || "").trim();
      if (!href || href === "#") return;

      if (href === "#blogs") {
        e.preventDefault();
        window.history.pushState(null, "", "#blogs");
        setActiveView("blog", null, true);
      } else if (APP_PAGE_HASHES.has(href)) {
        e.preventDefault();
        window.history.pushState(null, "", href);
        setActiveView("pages", href === "#about" ? null : href, true);
      } else if (href === "#top" || link.textContent.trim().toLowerCase() === "home") {
        e.preventDefault();
        window.history.pushState(null, "", "#top");
        setActiveView("home", null, true);
      } else {
        setActiveView("home", href, true);
      }
    });
  });

  window.addEventListener("hashchange", syncRouteFromHash);
  window.addEventListener("popstate", syncRouteFromHash);

  document.getElementById("closeBlogModalBtn")?.addEventListener("click", closeBlogModal);
  document.getElementById("closeBlogModalBackdrop")?.addEventListener("click", closeBlogModal);
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") closeBlogModal();
  });
});



// contact
import { contactPageData } from "../data/data.js";

function renderContactPage() {
  const el = document.getElementById("contactPage");
  if (!el || !contactPageData) return;

  const d = contactPageData;
  const box = (icon, text) =>
    `<div><i class="fa-solid ${icon}" aria-hidden="true"></i><p>${text}</p></div>`;

  el.innerHTML = `
    <div class="gt-page-banner" style="background-image:url('${d.banner}')">
      <div class="gt-page-banner-inner">
        <h1>Contact</h1>
        <p class="gt-breadcrumb">HOME &gt; CONTACT</p>
      </div>
    </div>
    <div class="cp-wrap cp-split">
      <div>
        <h2>Let's Talk</h2>
        <p>${d.intro}</p>
        <form class="cp-form" id="cpForm">
          <input name="name" placeholder="Name *" required>
          <input name="email" type="email" placeholder="Email *" required>
          <textarea name="comment" rows="4" placeholder="Comment *" required></textarea>
          <button type="submit">SEND</button>
        </form>
      </div>
      <img src="${d.photo}" alt="Skincare application">
    </div>
    <div class="cp-wrap cp-map">
      <iframe src="${d.map}" loading="lazy" title="Map"></iframe>
    </div>
    <div class="cp-wrap cp-info">
      ${box("fa-house", d.address)}
      ${box("fa-envelope", d.email)}
      ${box("fa-phone", d.phone)}
    </div>`;

  document.getElementById("cpForm")?.addEventListener("submit", (e) => {
    e.preventDefault();
    const f = new FormData(e.target);
    const body = `${f.get("comment")}\n\n${f.get("name")} (${f.get("email")})`;
    location.href = `mailto:${d.email}?subject=Website enquiry&body=${encodeURIComponent(body)}`;
  });
}

function initContactPage() {
  if (!document.getElementById("contactPage")) return;
  if (typeof renderTopbar === "function") renderTopbar();
  renderContactPage();
  if (typeof renderSiteFooter === "function") renderSiteFooter();
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", initContactPage);
} else {
  initContactPage();
}




// videoTestimonialData top chya data.js import madhe add kara.

function renderVideoTestimonials() {
  const el = document.getElementById("videoTestimonials");
  if (!el) return;

  const { title, reels } = videoTestimonialData;

  el.innerHTML = `
    <h2>${title}</h2>
    <div class="vt-track">
      ${reels.map((url) => `
        <div class="vt-card">
          <blockquote class="instagram-media" data-instgrm-permalink="${url}" data-instgrm-version="14">
            <a href="${url}" target="_blank" rel="noopener">View this video on Instagram</a>
          </blockquote>
        </div>`).join("")}
    </div>
    <div class="vt-nav">
      <button type="button" data-dir="-1" aria-label="Previous videos">&#8249;</button>
      <button type="button" data-dir="1" aria-label="Next videos">&#8250;</button>
    </div>`;

  const track = el.querySelector(".vt-track");
  el.querySelectorAll(".vt-nav button").forEach((button) => {
    button.addEventListener("click", () => {
      track.scrollBy({ left: Number(button.dataset.dir) * 272, behavior: "smooth" });
    });
  });

  const script = document.createElement("script");
  script.src = "https://www.instagram.com/embed.js";
  script.async = true;
  document.body.appendChild(script);
}

renderVideoTestimonials();



// 2) script.js madhla juna renderGloryBanner kadhun ha taka
function renderGloryBanner() {
  const el = document.getElementById("gloryBanner");
  if (!el) return;
  const d = gloryBannerData;

  el.style.backgroundImage = `url("${d.image}")`;
  el.innerHTML = `
    <div class="gb-text">
      <span>${d.eyebrow}</span>
      <h2>${d.title}</h2>
      <p>${d.text}</p>
            <ul>${d.stats.map((s) => `<li><strong>${s.value}</strong>${s.label}</li>`).join("")}</ul>
      <a href="${d.buttonLink}">${d.buttonText}</a>
    </div>`;
}

renderGloryBanner();