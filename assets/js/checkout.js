import { products } from "../data/data.js";

const CART_KEY = "gt-cart-items";
const LEGACY_CART_KEY = "gt-cart";
const ORDERS_KEY = "gt-orders";
const TAX_RATE = 0.18;

const DEFAULT_ITEMS = [
  {
    id: "face-cream",
    name: "Face Cream - Skin Serum",
    variant: "50 g • Vitamin C & E",
    price: 449,
    image: "assets/img/face-cream.jpg",
    qty: 1,
  },
  {
    id: "green-apple-face-wash",
    name: "Green Apple Face Wash",
    variant: "100 ml • Vitamin C & A",
    price: 279,
    image: "assets/img/green-apple-face-wash.jpg",
    qty: 1,
  },
];

const root = document.getElementById("gt-checkout-root");

const parsePrice = (raw) => {
  if (typeof raw === "number") return Number.isFinite(raw) ? raw : 0;
  const cleaned = String(raw || "").replace(/[^0-9.]/g, "");
  const num = parseFloat(cleaned);
  return Number.isFinite(num) ? num : 0;
};

const readCart = () => {
  try {
    const primary = JSON.parse(localStorage.getItem(CART_KEY) || "null");
    if (Array.isArray(primary) && primary.length) {
      return primary.map((item) => ({
        ...item,
        price: parsePrice(item.price),
        qty: Math.max(1, Number(item.qty) || 1),
      }));
    }

    const legacy = JSON.parse(localStorage.getItem(LEGACY_CART_KEY) || "null");
    if (Array.isArray(legacy) && legacy.length && Array.isArray(products)) {
      const mapped = legacy
        .map((entry) => {
          const id = typeof entry === "string" ? entry : entry?.id;
          const found = products.find((p) => p.id === id);
          if (!found) return null;
          const firstSize = found.sizes?.[0] || {};
          return {
            id: found.id,
            name: found.title,
            variant: firstSize.label || found.details?.finish || "Standard",
            price: parsePrice(firstSize.price ?? found.price),
            image: found.image,
            qty: Math.max(1, Number(entry?.qty) || 1),
          };
        })
        .filter(Boolean);
      if (mapped.length) return mapped;
    }
  } catch {}

  return DEFAULT_ITEMS;
};

const formatINR = (num) =>
  `₹${Number(num || 0).toLocaleString("en-IN", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })}`;

function getSavedCustomer() {
  try {
    const userObj = JSON.parse(localStorage.getItem("glorytoneUser") || "null");
    return {
      name: (localStorage.getItem("gt-user-name") || userObj?.name || "").trim(),
      email: (userObj?.email || "").trim(),
      phone: (localStorage.getItem("gt-user-phone") || "").trim(),
    };
  } catch {
    return { name: "", email: "", phone: "" };
  }
}

function renderCheckout() {
  if (!root) return;

  const items = readCart();
  const customer = getSavedCustomer();
  const defaultContact = customer.email || (customer.phone ? `+91 ${customer.phone}` : "");
  const nameParts = customer.name ? customer.name.split(/\s+/) : [];
  const defaultFirst = nameParts[0] || "";
  const defaultLast = nameParts.slice(1).join(" ") || "";

  let subtotal = 0;
  let totalQty = 0;

  items.forEach((item) => {
    const qty = Number(item.qty) || 1;
    const price = parsePrice(item.price);
    subtotal += qty * price;
    totalQty += qty;
  });

  const tax = Math.round(subtotal * TAX_RATE * 100) / 100;
  const total = Math.round((subtotal + tax) * 100) / 100;

  root.innerHTML = `
    <header class="gt-co-header">
      <div class="gt-co-header-inner">
        <a href="index.html" class="gt-co-brand">GloryTone</a>
        <div class="gt-co-header-meta">
          <span class="gt-co-secure-pill"><i class="fa-solid fa-lock"></i> 100% Secure Checkout</span>
          <a href="index.html" class="gt-co-bag-link">← Back to Shop</a>
        </div>
      </div>
    </header>

    <div class="gt-co-grid">
      <form class="gt-co-left" id="gtCheckoutForm">
        <div class="gt-co-sec-head">
          <h2 class="gt-co-sec-title">Contact</h2>
          <a href="index.html" class="gt-co-signin">Home</a>
        </div>

        <input
          class="gt-co-input"
          type="text"
          name="contact"
          value="${defaultContact}"
          placeholder="Email or mobile phone number"
          required
        />
        <label class="gt-co-check">
          <input type="checkbox" name="offers" checked />
          <span>Email me with news, skincare tips and offers</span>
        </label>

        <h2 class="gt-co-sec-title">Delivery</h2>
        <select class="gt-co-select" name="country" aria-label="Country or Region">
          <option value="India" selected>India</option>
        </select>

        <div class="gt-co-two">
          <input class="gt-co-input" type="text" name="firstName" value="${defaultFirst}" placeholder="First name (optional)" />
          <input class="gt-co-input" type="text" name="lastName" value="${defaultLast}" placeholder="Last name" required />
        </div>

        <input class="gt-co-input" type="text" name="address" id="gtAddress" placeholder="Address (house no., street, area)" required />
        <input class="gt-co-input" type="text" name="apartment" placeholder="Apartment, suite, landmark (optional)" />

        <div class="gt-co-three">
          <input class="gt-co-input" type="text" name="city" id="gtCity" placeholder="City" required />
          <select class="gt-co-select" name="state" aria-label="State">
            <option value="Maharashtra" selected>Maharashtra</option>
            <option value="Karnataka">Karnataka</option>
            <option value="Gujarat">Gujarat</option>
            <option value="Delhi">Delhi</option>
            <option value="Telangana">Telangana</option>
            <option value="Tamil Nadu">Tamil Nadu</option>
          </select>
          <input
            class="gt-co-input"
            type="text"
            name="pincode"
            id="gtPincode"
            placeholder="PIN code"
            pattern="[1-9][0-9]{5}"
            maxlength="6"
            inputmode="numeric"
            required
          />
        </div>

        <label class="gt-co-check">
          <input type="checkbox" name="saveInfo" checked />
          <span>Save this information for next time</span>
        </label>

        <h2 class="gt-co-sec-title">Shipping method</h2>
        <div class="gt-co-shipping-box" id="gtShippingBox">
          <span>Enter a valid 6-digit PIN code to view delivery speed.</span>
          <strong>Free</strong>
        </div>

        <div class="gt-co-pay-head">
          <h2 class="gt-co-sec-title">Payment</h2>
          <span class="gt-co-calc-muted">Card • UPI • COD</span>
        </div>
        <p class="gt-co-pay-sub">All transactions are secure and encrypted.</p>

        <div class="gt-co-methods" role="radiogroup" aria-label="Payment method">
          <label class="gt-co-method-card is-selected" data-method-card="card">
            <input type="radio" name="paymentMethod" value="card" checked />
            <span>Credit / Debit Card</span>
          </label>
          <label class="gt-co-method-card" data-method-card="upi">
            <input type="radio" name="paymentMethod" value="upi" />
            <span>UPI</span>
          </label>
          <label class="gt-co-method-card" data-method-card="cod">
            <input type="radio" name="paymentMethod" value="cod" />
            <span>Cash on Delivery</span>
          </label>
        </div>

        <div id="gtCardFields">
          <div class="gt-co-test-box">
            <strong>Testing instruction</strong>
            <div>Use these values to test your checkout:</div>
            <ul>
              <li>1 to simulate an approved transaction</li>
              <li>2 to simulate a declined transaction</li>
              <li>3 to simulate a gateway failure</li>
            </ul>
            <div>Use any future expiration date and any 3-digit security code.</div>
          </div>

          <input class="gt-co-input" type="text" name="cardNumber" id="gtCardNumber" placeholder="Card number" required />
          <div class="gt-co-two">
            <input class="gt-co-input" type="text" name="expiry" id="gtExpiry" placeholder="Expiration date (MM / YY)" required />
            <input class="gt-co-input" type="text" name="cvv" id="gtCvv" placeholder="Security code" maxlength="4" required />
          </div>
        </div>

        <div id="gtUpiFields" style="display: none;">
          <p class="gt-co-pay-sub">Choose your UPI app — amount will be pre-filled for UPI PIN approval:</p>
          <div class="gt-co-upi-grid" role="group" aria-label="Choose UPI app">
            <button type="button" class="gt-co-upi-app-btn is-active" data-upi-app="GPay" data-upi-suffix="@okaxis">
              <span class="gt-co-upi-icon-wrap" aria-hidden="true">
                <svg viewBox="0 0 24 24" width="22" height="22">
                  <path fill="#4285F4" d="M21.35 11.1h-9.17v2.73h6.51c-.33 3.81-3.5 5.44-6.5 5.44C8.36 19.27 5 16.25 5 12c0-4.1 3.2-7.27 7.2-7.27 3.09 0 4.9 1.97 4.9 1.97L19 4.72S16.56 2 12.1 2C6.42 2 2.03 6.8 2.03 12c0 5.05 4.13 10 10.22 10 5.35 0 9.25-3.67 9.25-9.09 0-1.15-.15-1.81-.15-1.81z"/>
                </svg>
              </span>
              <span class="gt-co-upi-app-name">GPay</span>
              <small>@okaxis</small>
            </button>

            <button type="button" class="gt-co-upi-app-btn" data-upi-app="PhonePe" data-upi-suffix="@ybl">
              <span class="gt-co-upi-icon-wrap gt-co-upi-icon-wrap--phonepe" aria-hidden="true">
                <svg viewBox="0 0 24 24" width="20" height="20">
                  <path fill="#ffffff" d="M12 2a10 10 0 1 0 10 10A10 10 0 0 0 12 2zm4.3 14.4a1.2 1.2 0 0 1-1.1.7h-1.4v-4.2h-2.5v4.2H9.6a1.4 1.4 0 0 1-1.4-1.4V9.8a1.4 1.4 0 0 1 1.4-1.4h1.1l2.8-2.4c.5-.4 1.3 0 1.3.7v1.7h1.4a1.4 1.4 0 0 1 1.4 1.4v5.2c0 .5-.2 1-.7 1.4z"/>
                </svg>
              </span>
              <span class="gt-co-upi-app-name">PhonePe</span>
              <small>@ybl</small>
            </button>

            <button type="button" class="gt-co-upi-app-btn" data-upi-app="Paytm" data-upi-suffix="@paytm">
              <span class="gt-co-upi-icon-wrap gt-co-upi-icon-wrap--paytm" aria-hidden="true">
                <svg viewBox="0 0 24 24" width="22" height="22">
                  <rect x="2" y="5" width="20" height="14" rx="3" fill="none" stroke="#002970" stroke-width="2"/>
                  <path d="M6 12h4m-2-2v4" stroke="#00BAF2" stroke-width="2" stroke-linecap="round"/>
                  <circle cx="15.5" cy="12" r="2" fill="#002970"/>
                </svg>
              </span>
              <span class="gt-co-upi-app-name">Paytm</span>
              <small>@paytm</small>
            </button>

            <button type="button" class="gt-co-upi-app-btn" data-upi-app="BHIM" data-upi-suffix="@upi">
              <span class="gt-co-upi-icon-wrap gt-co-upi-icon-wrap--bhim" aria-hidden="true">
                <svg viewBox="0 0 24 24" width="22" height="22">
                  <path d="M6 19L11.5 5h2.2L8.2 19H6zm6.5 0L18 5h2.2l-5.5 14h-2.2z" fill="#FF7722"/>
                  <path d="M9.8 19L15.3 5h2.1l-5.5 14H9.8z" fill="#138808"/>
                </svg>
              </span>
              <span class="gt-co-upi-app-name">BHIM</span>
              <small>@upi</small>
            </button>
          </div>

          <div class="gt-co-upi-request-box" id="gtUpiRequestBox">
            <div class="gt-co-upi-request-row">
              <span>Payee: <strong>GloryTone</strong></span>
              <span>Amount: <strong>${formatINR(total)}</strong></span>
            </div>
            <div class="gt-co-upi-request-sub" id="gtSelectedUpiAppText">
              <strong>GPay</strong> selected — amount <strong>${formatINR(total)}</strong> auto-added; enter UPI PIN below or open app.
            </div>
            <a
              id="gtUpiIntentLink"
              class="gt-co-upi-open-link"
              href="upi://pay?pa=glorytone@okaxis&pn=GloryTone&am=${encodeURIComponent(total.toFixed(2))}&cu=INR"
            >
              Open GPay App (${formatINR(total)})
            </a>
          </div>

          <input
            class="gt-co-input"
            type="text"
            name="upiId"
            id="gtUpiId"
            placeholder="Enter UPI ID (e.g. yourname@okaxis) or UPI PIN"
          />
          <p class="gt-co-pay-sub">Test codes: <strong>2</strong> (declined) or <strong>3</strong> (gateway failure); any other UPI ID/PIN approves.</p>
        </div>

        <div id="gtCodFields" style="display: none;">
          <div class="gt-co-cod-note">
            Pay <strong>${formatINR(total)}</strong> in cash or scan UPI at your doorstep upon delivery. No extra COD fee on this order.
          </div>
        </div>

        <button type="submit" class="gt-co-pay-btn" id="gtPayBtn">Pay now • ${formatINR(total)}</button>
        <div id="gtCheckoutFeedback"></div>
      </form>

      <aside class="gt-co-right">
        <div class="gt-co-items">
          ${items
            .map((item) => {
              const qty = Number(item.qty) || 1;
              const price = parsePrice(item.price);
              return `
                <div class="gt-co-item">
                  <div class="gt-co-thumb-box">
                    <img src="${item.image}" alt="${item.name}" />
                    <span class="gt-co-qty-badge">${qty}</span>
                  </div>
                  <div>
                    <p class="gt-co-item-name">${item.name}</p>
                    <p class="gt-co-item-var">${item.variant || ""}</p>
                  </div>
                  <div class="gt-co-item-price">${formatINR(qty * price)}</div>
                </div>
              `;
            })
            .join("")}
        </div>

        <div class="gt-co-calc">
          <div class="gt-co-calc-row">
            <span>Subtotal • ${totalQty} ${totalQty === 1 ? "item" : "items"}</span>
            <strong>${formatINR(subtotal)}</strong>
          </div>
          <div class="gt-co-calc-row">
            <span>Shipping</span>
            <span class="gt-co-calc-muted" id="gtSummaryShipping">Free</span>
          </div>
          <div class="gt-co-calc-row">
            <span>Estimated taxes (18% GST)</span>
            <span>${formatINR(tax)}</span>
          </div>
        </div>

        <div class="gt-co-total-row">
          <span class="gt-co-total-label">Total</span>
          <span class="gt-co-total-val"><small>INR</small>${formatINR(total)}</span>
        </div>
      </aside>
    </div>
  `;

  const form = document.getElementById("gtCheckoutForm");
  const cardFields = document.getElementById("gtCardFields");
  const upiFields = document.getElementById("gtUpiFields");
  const codFields = document.getElementById("gtCodFields");
  const cardInput = document.getElementById("gtCardNumber");
  const expiryInput = document.getElementById("gtExpiry");
  const cvvInput = document.getElementById("gtCvv");
  const upiInput = document.getElementById("gtUpiId");
  const payBtn = document.getElementById("gtPayBtn");
  const pinInput = document.getElementById("gtPincode");
  const shippingBox = document.getElementById("gtShippingBox");
  const summaryShipping = document.getElementById("gtSummaryShipping");

  function updateShippingEstimate() {
    const pin = String(pinInput?.value || "").trim();
    const validPin = /^[1-9][0-9]{5}$/.test(pin);
    if (!shippingBox || !summaryShipping) return;
    if (validPin) {
      shippingBox.innerHTML = `<span>Standard Insured Delivery to <strong>${pin}</strong> (3–5 business days)</span><strong>Free</strong>`;
      summaryShipping.textContent = `Free (${pin})`;
    } else {
      shippingBox.innerHTML = `<span>Enter a valid 6-digit PIN code to view delivery speed.</span><strong>Free</strong>`;
      summaryShipping.textContent = "Free";
    }
  }

  pinInput?.addEventListener("input", updateShippingEstimate);

  function syncPaymentMethod() {
    const selected = form?.querySelector('input[name="paymentMethod"]:checked')?.value || "card";

    form?.querySelectorAll("[data-method-card]").forEach((lbl) => {
      lbl.classList.toggle("is-selected", lbl.dataset.methodCard === selected);
    });

    if (cardFields) cardFields.style.display = selected === "card" ? "block" : "none";
    if (upiFields) upiFields.style.display = selected === "upi" ? "block" : "none";
    if (codFields) codFields.style.display = selected === "cod" ? "block" : "none";

    if (cardInput) cardInput.required = selected === "card";
    if (expiryInput) expiryInput.required = selected === "card";
    if (cvvInput) cvvInput.required = selected === "card";
    if (upiInput) upiInput.required = selected === "upi";

    if (payBtn) {
      payBtn.textContent =
        selected === "cod"
          ? `Place COD order • ${formatINR(total)}`
          : `Pay now • ${formatINR(total)}`;
    }
  }

  form?.querySelectorAll('input[name="paymentMethod"]').forEach((radio) => {
    radio.addEventListener("change", syncPaymentMethod);
  });
  syncPaymentMethod();

  let selectedUpiApp = "GPay";
  const selectedUpiAppText = document.getElementById("gtSelectedUpiAppText");
  const upiIntentLink = document.getElementById("gtUpiIntentLink");

  function syncUpiAppUI(suffix = "@okaxis") {
    if (selectedUpiAppText) {
      selectedUpiAppText.innerHTML = `<strong>${selectedUpiApp}</strong> selected — amount <strong>${formatINR(total)}</strong> auto-added; enter UPI PIN below or open app.`;
    }
    if (upiIntentLink) {
      upiIntentLink.textContent = `Open ${selectedUpiApp} App (${formatINR(total)})`;
      upiIntentLink.href = `upi://pay?pa=glorytone${encodeURIComponent(suffix)}&pn=GloryTone&am=${encodeURIComponent(total.toFixed(2))}&cu=INR`;
    }
  }

  form?.querySelectorAll("[data-upi-app]").forEach((btn) => {
    btn.addEventListener("click", () => {
      selectedUpiApp = btn.dataset.upiApp || "UPI";
      const suffix = btn.dataset.upiSuffix || "@upi";

      form.querySelectorAll("[data-upi-app]").forEach((b) => {
        b.classList.toggle("is-active", b === btn);
      });

      if (upiInput) {
        const current = upiInput.value.trim();
        if (current === "2" || current === "3") {
          upiInput.value = "";
        } else {
          const handle = current.includes("@") ? current.split("@")[0] : current;
          upiInput.value = `${handle || "yourname"}${suffix}`;
        }
        upiInput.focus();
      }
      syncUpiAppUI(suffix);
    });
  });

  form?.addEventListener("submit", (e) => {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    const feedback = document.getElementById("gtCheckoutFeedback");
    const method = String(fd.get("paymentMethod") || "card");

    const testCode =
      method === "upi"
        ? String(fd.get("upiId") || "").trim()
        : method === "card"
        ? String(fd.get("cardNumber") || "").trim()
        : "";

    if (testCode === "2") {
      feedback.innerHTML = `<div class="gt-co-alert gt-co-alert--error"><strong>Payment declined (test code 2).</strong> Please check your details or try another method.</div>`;
      return;
    }
    if (testCode === "3") {
      feedback.innerHTML = `<div class="gt-co-alert gt-co-alert--warn"><strong>Payment gateway timeout (test code 3).</strong> Please retry in a moment.</div>`;
      return;
    }

    const order = {
      id: "GT-" + Date.now().toString().slice(-6),
      contact: String(fd.get("contact") || "").trim(),
      customerName: `${String(fd.get("firstName") || "").trim()} ${String(fd.get("lastName") || "").trim()}`.trim(),
      address: `${String(fd.get("address") || "").trim()}, ${String(fd.get("city") || "").trim()} - ${String(fd.get("pincode") || "").trim()}`,
      paymentMethod: method.toUpperCase(),
      upiApp: method === "upi" ? selectedUpiApp : undefined,
      upiId: method === "upi" ? testCode : undefined,
      items,
      subtotal,
      tax,
      total,
      createdAt: new Date().toISOString(),
    };

    try {
      const orders = JSON.parse(localStorage.getItem(ORDERS_KEY) || "[]");
      orders.unshift(order);
      localStorage.setItem(ORDERS_KEY, JSON.stringify(orders));
      localStorage.setItem(CART_KEY, "[]");
      localStorage.setItem(LEGACY_CART_KEY, "[]");
    } catch {}

    feedback.innerHTML = `
      <div class="gt-co-receipt">
        <div class="gt-co-receipt-top">
          <strong>Order ${order.id} Confirmed</strong>
          <span class="gt-co-receipt-badge">${order.paymentMethod}${order.upiApp ? ` • ${order.upiApp}` : ""} Paid / Booked</span>
        </div>
        <div class="gt-co-receipt-meta">
          <div><strong>Customer:</strong> ${order.customerName || order.contact}</div>
          <div><strong>Deliver to:</strong> ${order.address}</div>
          <div><strong>Amount:</strong> ${formatINR(order.total)}</div>
        </div>
        <a href="index.html" class="gt-co-continue-btn">Continue Shopping</a>
      </div>
    `;
  });
}

renderCheckout();