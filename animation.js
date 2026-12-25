window.addEventListener("load", () => {
  gsap.registerPlugin(ScrollTrigger);

  const TIME = 2.4;
  const GAP = 0.45;
  const EASE = "power2.out";

  // header
  gsap.from("#topbar, header", { xPercent: -100, autoAlpha: 0, duration: TIME, stagger: GAP, ease: EASE });

  // hero text ani 5 cards
  gsap.from("#hero .hero-content > *", { x: 120, autoAlpha: 0, duration: TIME, stagger: GAP, delay: 1.1, ease: EASE });
  gsap.from(".hero-pill", { y: 70, autoAlpha: 0, duration: TIME, stagger: 0.32, delay: 2.6, ease: EASE });

  // hover
  document.querySelectorAll(".hero-pill, #usps .card i").forEach((el) => {
    const grow = (size) => gsap.to(el, { scale: size, duration: 0.7, overwrite: "auto" });
    el.addEventListener("mouseenter", () => grow(1.08));
    el.addEventListener("mouseleave", () => grow(1));
  });

  // section screen var aala ki ekdach animation
  function onView(selector, run) {
    const box = document.querySelector(selector);
    if (!box) return;
    const watcher = new IntersectionObserver((entries) => {
      if (!entries[0].isIntersecting) return;
      watcher.disconnect();
      run(box);
    }, { threshold: 0.1 });
    watcher.observe(box);
  }

  // USP
  onView("#usps", (box) => {
    gsap.from(box.querySelectorAll(".usp-header > *, .card"), {
      y: 50, opacity: 0, duration: 1.4, stagger: 0.2, ease: EASE, clearProps: "all"
    });
  });

  // skin type cards
  function animateCards() {
    const cards = document.querySelectorAll("#skinTypePicker .skin-pick-card");
    if (cards.length < 3) return;
    gsap.set(cards, { transition: "none" });
    gsap.timeline({ defaults: { duration: 1.3, ease: "power3.out" } })
      .from(cards[0], { x: -250, opacity: 0 }, 0)
      .from(cards[2], { x: 250, opacity: 0 }, 0)
      .from(cards[1], { y: 200, opacity: 0 }, 0.4)
      .set(cards, { clearProps: "all" });
  }
  onView("#skinTypePicker", (box) => {
    animateCards();
    box.addEventListener("click", (e) => {
      if (e.target.closest(".skin-type-btn")) setTimeout(animateCards, 50);
    });
  });

  // promo
  onView("#promo", (box) => {
    gsap.from(box.querySelectorAll(".promo-content > *"), {
      y: 50, opacity: 0, duration: 1.2, stagger: 0.25, clearProps: "all"
    });
  });

  // editorial: 4 images 4 kopryatun
 onView("#editorial", (box) => {
    const corners = [[-300, -200], [300, -200], [-300, 200], [300, 200]];
    box.querySelectorAll(".editorial-card").forEach((card, i) => {
      const [x, y] = corners[i % 4];
      gsap.killTweensOf(card);
      gsap.fromTo(card,
        { x, y, opacity: 0 },
        { x: 0, y: 0, opacity: 1, duration: 1.8, ease: "power3.out", overwrite: true }
      );
    });
  });
});


// ratings
(function initTestimonialsGsap() {
  if (typeof gsap === "undefined") return;

  if (typeof ScrollTrigger !== "undefined") {
    gsap.registerPlugin(ScrollTrigger);
  }

  function runAnimations() {
    const section = document.querySelector("#testimonials");
    if (!section) return;

    const mm = gsap.matchMedia();

    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const triggerConfig =
        typeof ScrollTrigger !== "undefined"
          ? {
              trigger: "#testimonials",
              start: "top 82%",
              once: true
            }
          : undefined;

      gsap.from("#testimonials .reviews-header > *", {
        y: 20,
        opacity: 0,
        duration: 0.65,
        stagger: 0.1,
        ease: "power3.out",
        clearProps: "transform,opacity",
        ...(triggerConfig ? { scrollTrigger: triggerConfig } : {})
      });

      gsap.from("#testimonials .review-card", {
        y: 30,
        opacity: 0,
        scale: 0.98,
        duration: 0.7,
        stagger: 0.14,
        delay: 0.12,
        ease: "power3.out",
        clearProps: "transform,opacity",
        ...(triggerConfig ? { scrollTrigger: triggerConfig } : {})
      });

      gsap.from("#testimonials .reviews-footer", {
        y: 16,
        opacity: 0,
        duration: 0.55,
        delay: 0.38,
        ease: "power2.out",
        clearProps: "transform,opacity",
        ...(triggerConfig ? { scrollTrigger: triggerConfig } : {})
      });
    });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", runAnimations);
  } else {
    runAnimations();
  }
})();


