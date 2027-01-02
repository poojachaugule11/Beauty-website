// GloryTone login popup: website load zalyavar 3 second nantar, fakat ekdach
(() => {
  const SEEN_KEY = "gt-login-popup-seen";
  const USER_KEY = "gt-popup-user";

  const read = (k) => { try { return localStorage.getItem(k); } catch { return null; } };
  const save = (k, v) => { try { localStorage.setItem(k, v); } catch {} };

  function openPopup() {
    if (document.querySelector(".gtlp")) return;

    const style = document.createElement("style");
    style.textContent = `
      .gtlp{position:fixed;inset:0;z-index:10000;display:flex;align-items:center;justify-content:center;padding:16px;background:rgba(30,22,18,.6);font-family:Urbanist,sans-serif}
      .gtlp *{box-sizing:border-box;font-family:Urbanist,sans-serif}
      .gtlp i.fa-brands{font-family:"Font Awesome 6 Brands"}
      .gtlp i.fa-solid{font-family:"Font Awesome 6 Free"}
      .gtlp-card{position:relative;display:grid;grid-template-columns:1fr 1.1fr;width:100%;max-width:880px;max-height:92vh;overflow:auto;background:#f1eae5;color:#222}
      .gtlp-img{width:100%;height:100%;min-height:500px;max-height:520px;object-fit:cover}
      .gtlp-body{display:flex;flex-direction:column;justify-content:center;padding:56px 48px}
      .gtlp-body h2{margin:0 0 14px;text-align:left;font-size:2.3rem;font-weight:700;line-height:1.15;text-transform:uppercase}
      .gtlp-body p{margin:0 0 24px;text-align:left;font-size:.95rem;color:#555}
      .gtlp-field{display:flex;align-items:center;gap:12px;margin-bottom:12px;padding:0 16px;background:#f5f0ec;border:1px solid #e2d8d0}
      .gtlp-field i{color:#777}
      .gtlp-field input{flex:1;min-width:0;height:48px;border:0;background:transparent;font-size:.95rem}
      .gtlp-field:focus-within{border-color:#6b8447}
      .gtlp-submit{width:100%;height:48px;margin-top:6px;border:0;border-radius:999px;background:#739a58;color:#fff;font-size:.8rem;font-weight:700;letter-spacing:.14em;text-transform:uppercase;cursor:pointer}
      .gtlp-submit:hover{background:#5d8246}
      .gtlp-social{display:flex;gap:34px;margin-top:28px;font-size:1.05rem}
      .gtlp-social a{color:#555}
      .gtlp-close{position:absolute;top:12px;right:18px;border:0;background:none;font-size:30px;line-height:1;color:#444;cursor:pointer}
      @media(max-width:700px){
        .gtlp-card{grid-template-columns:1fr;max-width:400px}
        .gtlp-img{height:180px;min-height:0}
        .gtlp-body{padding:28px 22px}
        .gtlp-body h2{font-size:1.6rem}
        .gtlp-close{background:#fff;border-radius:50%;width:34px;height:34px;font-size:24px}
      }`;

    const box = document.createElement("div");
    box.className = "gtlp";
    box.innerHTML = `
      <div class="gtlp-card" role="dialog" aria-modal="true" aria-label="Login">
        <img class="gtlp-img" src="assets/img/cream.jpg" alt="GloryTone Face Cream">
        <div class="gtlp-body">
          <h2>Glow starts here.</h2>
          <p>Login to find skincare picked for your everyday routine.</p>
          <form>
            <label class="gtlp-field"><i class="fa-solid fa-user"></i><input name="name" placeholder="Your name" required></label>
            <label class="gtlp-field"><i class="fa-solid fa-envelope"></i><input name="email" type="email" placeholder="Your email address" required></label>
            <button type="submit" class="gtlp-submit">Login</button>
          </form>
          <div class="gtlp-social">
            <a href="#" aria-label="X"><i class="fa-brands fa-x-twitter"></i></a>
            <a href="#" aria-label="Facebook"><i class="fa-brands fa-facebook-f"></i></a>
            <a href="https://www.instagram.com/glorytoneg/" target="_blank" rel="noopener" aria-label="Instagram"><i class="fa-brands fa-instagram"></i></a>
            <a href="#" aria-label="YouTube"><i class="fa-brands fa-youtube"></i></a>
          </div>
        </div>
        <button type="button" class="gtlp-close" aria-label="Close">&times;</button>
      </div>`;

    const close = () => {
      box.remove();
      style.remove();
      document.removeEventListener("keydown", onKey);
    };
    const onKey = (e) => { if (e.key === "Escape") close(); };

    box.addEventListener("click", (e) => {
      if (e.target === box || e.target.closest(".gtlp-close")) close();
    });
    box.querySelector("form").addEventListener("submit", (e) => {
      e.preventDefault();
      save(USER_KEY, JSON.stringify(Object.fromEntries(new FormData(e.target))));
      close();
    });
    document.addEventListener("keydown", onKey);

    document.head.appendChild(style);
    document.body.appendChild(box);
  }

  window.openGloryToneLogin = openPopup;

  function schedule() {
    setTimeout(() => {
      if (read(SEEN_KEY) || read(USER_KEY)) return;
      openPopup();
      save(SEEN_KEY, "true");
    }, 3000);
  }

  if (document.readyState === "complete") schedule();
  else window.addEventListener("load", schedule, { once: true });
})();
