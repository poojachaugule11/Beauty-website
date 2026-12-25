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
  uspsSection,
  promoData,
  memberBenefits,
  siteFooterData,
  reviewsMeta,
  reviewsData

} from "../data/data.js";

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
        ${heroData.subtext ? `<p class="hero-subtext">${heroData.subtext}</p>` : ""}
        <div class="hero-actions">
          ${
            heroData.primaryCta
              ? `<a href="${heroData.primaryCta.href}" class="btn">${heroData.primaryCta.label}</a>`
              : ""
          }
          ${
            heroData.secondaryCta
              ? `<a href="${heroData.secondaryCta.href}" class="btn btn-outline">${heroData.secondaryCta.label}</a>`
              : ""
          }
        </div>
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
  const languageLabel = topbarData.preferences?.language || "English";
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

        <div class="topbar-locale">
          <span class="topbar-lang">${languageLabel}</span>
        </div>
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

// const colEl = document.getElementById("collections");
// if (colEl && Array.isArray(categoryCollections)) {
//   colEl.innerHTML = `
//     <h2>Curated Collections</h2>
    
//       ${categoryCollections
//         .map(
//           (col) => `
//         <article class="card" data-category-id="${col.categoryId || ""}">
//           <img src="${col.image || ""}" alt="${col.collectionTitle || "Collection"}" loading="lazy">
//           <h3 class="collectionT">${col.collectionTitle || ""}</h3>
//           ${col.price ? `<p class="collection-price">${col.price}</p>` : ""}
         
         
//         </article>
//       `
//         )
//         .join("")}
    
//   `;
// }

    const prodEl = document.getElementById("products");
  if (prodEl && Array.isArray(products)) {
    const badges = { "best-sellers": "Bestseller", "new-arrivals": "New", luxury: "Luxury" };

    const load = (key) => {
      try { return JSON.parse(localStorage.getItem(key)) || []; }
      catch { return []; }
    };
    const wishlist = load("gt-wishlist");
    const cart = load("gt-cart");

    prodEl.innerHTML = `
      <h2 class="pc-heading">All Products</h2>
      <p class="pc-subtitle">Gentle, barrier-first skincare and everyday makeup for your daily routine.</p>
      <div class="pc-grid">
        ${products.map((p) => `
          <div class="pc-card">
            <a class="pc-link" href="product.html?id=${p.id}">
              <div class="pc-tags">
                ${p.tags.filter((t) => badges[t]).slice(0, 2)
                  .map((t) => `<span class="pc-${t}">${badges[t]}</span>`).join("")}
              </div>
              <img src="${p.image}" alt="${p.title}" loading="lazy">
              <h3>${p.title}</h3>
              <p class="pc-price">${p.sizes[0].price}</p>
              <p class="pc-count">${p.sizes.length} sizes</p>
            </a>
            <div class="pc-actions">
              <button type="button" class="pc-heart" data-id="${p.id}" aria-label="Save ${p.title}" aria-pressed="${wishlist.includes(p.id)}">${wishlist.includes(p.id) ? "♥" : "♡"}</button>
              <button type="button" class="pc-cart" data-id="${p.id}">${cart.includes(p.id) ? "Added ✓" : "Add to cart"}</button>
            </div>
          </div>
        `).join("")}
      </div>
    `;

    prodEl.addEventListener("click", (e) => {
      const btn = e.target.closest(".pc-heart, .pc-cart");
      if (!btn) return;
      const id = btn.dataset.id;

      if (btn.classList.contains("pc-heart")) {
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

  if (!profileBtn || !authModal || !signupForm || !loginForm) return;

  function showSignupView() {
    authTitle.textContent = "Create Your Account";
    authSubtitle.textContent = "Sign up to save your favorite shades and routines.";
    signupForm.classList.remove("hidden");
    loginForm.classList.add("hidden");
    authMessage.textContent = "";
  }

  function showLoginView() {
    authTitle.textContent = "Welcome Back";
    authSubtitle.textContent = "Login to access your GloryTone account.";
    loginForm.classList.remove("hidden");
    signupForm.classList.add("hidden");
    authMessage.textContent = "";
  }

  function openModal() {
    showSignupView();
    authModal.classList.add("open");
    authModal.setAttribute("aria-hidden", "false");
  }

  function closeModal() {
    authModal.classList.remove("open");
    authModal.setAttribute("aria-hidden", "true");
    authMessage.textContent = "";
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
    if (e.key === "Escape" && authModal.classList.contains("open")) {
      closeModal();
    }
  });

  signupForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const name = document.getElementById("signupName").value.trim();
    const email = document.getElementById("signupEmail").value.trim();
    localStorage.setItem("glorytoneUser", JSON.stringify({ name, email }));
    authMessage.textContent = `Account created for ${name}! You can also click Login below anytime.`;
    signupForm.reset();
  });

  loginForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const email = document.getElementById("loginEmail").value.trim();
    const saved = JSON.parse(localStorage.getItem("glorytoneUser") || "null");
    authMessage.textContent = saved && saved.email === email
      ? `Welcome back, ${saved.name}!`
      : `Logged in as ${email}.`;
    loginForm.reset();
  });
}

document.addEventListener("DOMContentLoaded", () => {
  renderTopbar();
  renderHero();
  renderSkinTypePicker();
  renderEditorialBanners();
  renderRemainingSections();
  setupAuthModal();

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
});

// offer
function renderPromo() {
  const el = document.getElementById("promo");
  if (!el) return;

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
renderPromo();



// member
function renderMembers() {
  const el = document.getElementById("members");
  if (!el) return;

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
  document.getElementById("memberJoin").onclick = () => {
    document.getElementById("switchToSignupBtn").click();
    modal.classList.add("open");
  };

}
renderMembers();

// footer
function renderSiteFooter() {
  const el = document.getElementById("gt-footer");
  if (!el) return;
  const d = siteFooterData;
  const icon = (name) => `<i class="fa-brands fa-${name}"></i>`;

  el.innerHTML = `
    <div class="ft-wrap">
      <p class="ft-small">Follow us @</p>
      <h2 class="ft-title">Instagram</h2>
      <div class="ft-gallery">
        ${d.photos.map((p) => `
          <a href="#" class="ft-photo" aria-label="Instagram">
            <img src="assets/img/${p}" alt="${d.brand} product">
            <i class="fa-brands fa-instagram"></i>
          </a>`).join("")}
      </div>
      <div class="ft-cols">
        <div>
          <h3>${d.brand}</h3>
          <p>${d.about}</p>
          <div class="ft-icons">${d.socials.map((s) => `<a href="#" aria-label="${s}">${icon(s)}</a>`).join("")}</div>
        </div>
        ${d.columns.map((c) => `
          <div><h4>${c.title}</h4>${c.links.map((l) => `<a href="#">${l}</a>`).join("")}</div>`).join("")}
        <div>
          <h4>Contact</h4>
          <p><i class="fa-solid fa-house"></i> ${d.contact.address}</p>
          <p><i class="fa-solid fa-envelope"></i> ${d.contact.email}</p>
          <p><i class="fa-solid fa-phone"></i> ${d.contact.phone}</p>
        </div>
      </div>
      <div class="ft-bottom">
        <span>© ${new Date().getFullYear()} ${d.brand}</span>
        <div class="ft-icons">${d.payments.map(icon).join("")}</div>
      </div>
    </div>`;

        

          // ===== ANIMATION =====
  if (!window.gsap) return;

  const items = el.querySelectorAll(".ft-small, .ft-title, .ft-photo, .ft-cols > div, .ft-bottom");
  gsap.set(items, { autoAlpha: 0, y: 30 });

  const observer = new IntersectionObserver(async (entries) => {
    const visible = entries.filter((e) => e.isIntersecting).map((e) => e.target);
    if (!visible.length) return;
    visible.forEach((item) => observer.unobserve(item));

    // images tayar honyachi vaat bagha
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
  }                      // ✅ function ithe band
renderSiteFooter();




  // ratings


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

  if (!summaryEl || !gridEl || !ctaEl) return;

  summaryEl.textContent = `Real reviews from real skin journeys • Over ${reviewsMeta.averageRating} average rating based on ${reviewsMeta.totalReviewsText}`;
  ctaEl.textContent = reviewsMeta.ctaText;
  ctaEl.href = reviewsMeta.ctaUrl;

  gridEl.innerHTML = reviewsData
    .map((item) => {
      const starsHtml = Array.from({ length: item.rating || 5 })
        .map(() => createStarSvg())
        .join("");

      return `
        <article class="review-card" id="${item.id}">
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

  // Cards render zhalyavar GSAP refresh kara
  if (typeof ScrollTrigger !== "undefined") {
    ScrollTrigger.refresh();
  }
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", renderTestimonials);
} else {
  renderTestimonials();
}