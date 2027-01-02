document.addEventListener("DOMContentLoaded", () => {
  if (!window.gsap) return;

  const CLEAR = "transform,opacity,visibility,transition";

  // header ani hero
  gsap.from("#topbar, header", { y: -60, autoAlpha: 0, duration: 1, stagger: 0.2, ease: "power3.out" });
  gsap.from("#hero .hero-content > *", { y: 60, autoAlpha: 0, duration: 1.2, stagger: 0.25, delay: 0.5, ease: "power3.out", clearProps: CLEAR });
  gsap.from(".hero-pill", { y: 70, scale: 0.8, autoAlpha: 0, duration: 0.9, stagger: 0.18, delay: 1.3, ease: "back.out(1.7)", clearProps: CLEAR });

  // screen var aala ki ekdach animation
  function reveal(selector, from, options = {}) {
    const items = document.querySelectorAll(selector);
    if (!items.length) return;
    gsap.killTweensOf(items);
    gsap.set(items, { autoAlpha: 0, transition: "none" });

    const watcher = new IntersectionObserver((entries) => {
      const visible = entries.filter((e) => e.isIntersecting).map((e) => e.target);
      if (!visible.length) return;
      visible.forEach((item) => watcher.unobserve(item));
      gsap.fromTo(visible,
        { autoAlpha: 0, ...from },
        {
          autoAlpha: 1, x: 0, y: 0, scale: 1, rotation: 0, rotationY: 0,
          duration: 1.2, stagger: 0.18, ease: "power3.out", clearProps: CLEAR,
          ...options
        });
    }, { rootMargin: "0px 0px -15% 0px" });

    items.forEach((item) => watcher.observe(item));
  }

  // skin type: madhun mothe hot yetat
  reveal(".skin-picker-header > *", { y: 40 });
  reveal("#skinTypePicker .skin-pick-card", { y: 100, scale: 0.8 });
  document.querySelector("#skinTypePicker")?.addEventListener("click", (e) => {
    if (!e.target.closest(".skin-type-btn")) return;
    setTimeout(() => {
      gsap.from("#skinTypePicker .skin-pick-card", { y: 60, opacity: 0, duration: 0.8, stagger: 0.15, clearProps: CLEAR });
    }, 50);
  });

  reveal("#promo .promo-content > *", { scale: 0.6 }, { ease: "back.out(1.7)" });

  // gol: pahilya commit madhla original code
  const usps = document.querySelector("#usps");
  if (usps) {
    const uspWatcher = new IntersectionObserver((entries) => {
      if (!entries[0].isIntersecting) return;
      uspWatcher.disconnect();
      gsap.from(usps.querySelectorAll(".usp-header > *, .card"), {
        y: 50, opacity: 0, duration: 1.4, stagger: 0.2, ease: "power2.out", clearProps: "all"
      });
    }, { threshold: 0.1 });
    uspWatcher.observe(usps);
  }

  reveal("#collections h2, #collections .card, #collections article", { y: 70 });
  reveal("#editorial .editorial-card", { scale: 0.85, y: 60 });

  // products: 3D flip
{
  const cards = document.querySelectorAll(
    "#products .pc-heading, #products .pc-subtitle, #products .pc-card, " +
    "#testimonials .reviews-header > *, #testimonials .review-card, " +
    "#blogs h2, #blogs .card, #blogs article, .member-head > *"
  );

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add("show");
      observer.unobserve(entry.target);
    });
  }, { threshold: 0.1 });

  cards.forEach((card) => {
    card.classList.add("fade-up");
    observer.observe(card);
  });
}
  // hover
  document.querySelectorAll(".hero-pill, #usps .card i").forEach((el) => {
    const grow = (size) => gsap.to(el, { scale: size, duration: 0.4, overwrite: "auto" });
    el.addEventListener("mouseenter", () => grow(1.08));
    el.addEventListener("mouseleave", () => grow(1));
  });
});
