/* Checkout screen designs. Shared helpers come from components.js; samples from fixtures.js. */
(() => {
  "use strict";
  const {
    state,
    page,
    identity,
    checkoutIdentity,
    esc,
    icon,
    badge,
    row,
    notice,
    action,
    button,
    getPlan,
    date,
  } = window.JBDesign;

  function detailsPage(variant = "") {
    const otp = variant === "otp" || state.otpSent,
      errors = state.formErrors;
    const name = state.form.name || (variant === "otp" ? "Aarav Sharma" : ""),
      phone = state.form.phone || (variant === "otp" ? "9000000000" : "");
    const input = (id, label, value, placeholder, key) =>
      `<div class="field"><label class="form-label" for="${id}">${label}</label><input id="${id}" name="${key}" value="${esc(value)}" placeholder="${placeholder}" ${key === "name" ? 'autocomplete="name"' : ""} ${errors[key] ? `aria-invalid="true" aria-describedby="error-${key}"` : ""}>${errors[key] ? `<p class="error" id="error-${key}">${esc(errors[key])}</p>` : ""}</div>`;
    return page(
      "Your Seva Details",
      `<div class="card">${identity(checkoutIdentity())}<p class="schedule">${icon("calendar")}Fri, 13 Nov 2026 · Weekly</p></div><h2 class="subheading">Who is this seva for?</h2><p class="subtext">We’ll use this name for your seva and certificate.</p><form id="details-form" novalidate><div class="card">${input("beneficiary-name", "Beneficiary name", name, "Enter full name", "name")}<div class="field"><label class="form-label" for="phone-number">Phone number</label><div class="phone-input"><span>+91</span><input id="phone-number" name="phone" type="tel" inputmode="numeric" autocomplete="tel-national" value="${esc(phone)}" maxlength="10" placeholder="Enter 10-digit number" ${errors.phone ? 'aria-invalid="true" aria-describedby="error-phone"' : ""}></div>${errors.phone ? `<p class="error" id="error-phone">${esc(errors.phone)}</p>` : ""}<p class="help">For booking and seva updates.</p></div>${!otp ? '<button type="button" class="button secondary" data-action="send-otp">Verify Phone Number</button>' : `<div class="notice green">${icon("check")}<div><strong>Verification code requested</strong>Enter the 4 digit code to continue.</div></div><div class="field"><label class="form-label" for="verification-code">Verification code</label><input id="verification-code" name="otp" inputmode="numeric" autocomplete="one-time-code" maxlength="4" placeholder="Enter 4-digit code" ${state.otpError ? 'aria-invalid="true" aria-describedby="otp-error"' : ""}>${state.otpError ? `<p class="error" id="otp-error">${esc(state.otpError)}</p>` : ""}</div><button type="button" class="text-button" data-action="resend-otp">Resend code</button>`}</div><p class="micro muted">Review these details before confirming AutoPay. You can edit them before the first seva is performed.</p><button type="submit" class="button spaced">Review Seva and Payment ${icon("arrow")}</button><p id="details-feedback" class="feedback-inline" role="alert"></p></form>`,
      { back: "home" },
    );
  }
  function reviewPage() {
    const p = checkoutIdentity();
    return page(
      "Review Your Daan Seva",
      `<div class="type-row">${badge("Daan Seva", "brown")}${badge("Weekly")}</div><div class="card">${identity(p)}<p class="schedule">${icon("calendar")}First seva · Fri, 13 Nov 2026</p><p class="schedule">${icon("repeat")}Then every Friday</p><div class="review-beneficiary"><span>Seva for</span><strong>${esc(p.beneficiary)}</strong></div><a class="text-button" href="#details">Edit beneficiary details</a></div><div class="card"><h2 class="subheading" style="font-size:16px">Your payment</h2><div class="review-amount"><span>First Daan Seva<br>Introductory price</span><strong>₹51</strong></div><div class="data-rows">${row("Then every Friday", "₹101", "Until cancelled in your UPI app")}${row("Next regular charge", "₹101 on 19 Nov 2026", "For the seva on 20 November")}</div></div>${notice("Your booking is confirmed after payment", "We will confirm your seva once payment and registration are successful.", "", "info")}`,
      {
        back: "details",
        footer: `<div class="checkout-footer"><p class="disclosure"><strong>First Daan Seva ₹51 · Then ₹101 every Friday</strong><br>Continues until cancelled in your UPI app.</p><label class="consent"><input id="autopay-consent" type="checkbox"><span>I agree to set up UPI AutoPay for these amounts and this schedule.</span></label>${action("Pay ₹51 and Set Up AutoPay", "start-payment", "", "", "shield")}<p id="payment-consent-error" class="feedback-inline" role="alert"></p></div>`,
      },
    );
  }
  function paymentPage(status) {
    const p = checkoutIdentity();
    const config = {
      processing: [
        "Confirming your payment",
        "Please wait while we check your payment. Your seva is not confirmed yet.",
        "clock",
        "pending",
      ],
      pending: [
        "Confirmation is pending",
        "Your payment result is being checked. Please do not pay again until the status is confirmed.",
        "clock",
        "pending",
      ],
      failed: [
        "Payment wasn’t completed",
        "Your Daan Seva has not been registered. You can try again to complete the payment.",
        "close",
        "failed",
      ],
      success: [
        "Your Daan Seva is booked",
        "Payment received and your first seva is registered for Friday, 13 November 2026.",
        "check",
        "",
      ],
    };
    const [title, copy, ico, cls] = config[status] || config.pending;
    return page(
      status === "success" ? "Booking Confirmed" : "Payment Status",
      `<div class="success-mark ${cls}">${icon(ico)}</div><h2 class="result-title">${title}</h2><p class="result-copy">${copy}</p><div class="card"><div class="review-beneficiary" style="margin-top:0"><span>Seva for</span><strong>${esc(p.beneficiary)}</strong></div><p class="value" style="font-size:14px">${esc(p.name)}</p><p class="small muted spaced">${esc(p.temple)}</p><div class="data-rows">${row("Seva date", "Fri, 13 Nov 2026")}${status === "success" ? row("Amount paid", "₹51", "Introductory price") : row("Requested amount", "₹51")}${row("Ongoing amount", "₹101 every Friday", "Until cancelled in your UPI app")}</div>${status === "success" ? '<p class="ref">Booking Id: JB-N1046</p>' : ""}</div>${status === "success" ? `${button("Track Seva Details", "occurrence/checkout", "", "arrow")}${button("View Seva", "plan/checkout", "secondary spaced")}` : status === "failed" ? button("Try Payment Again", "review") : `${action("Check Status Again", "demo-feedback", "secondary", 'data-message="This design preview does not contact a payment provider. Choose a payment outcome from All screens."', "repeat")}<p class="micro muted spaced">You can return to My Bookings while confirmation is pending.</p>${button("My Bookings", "bookings/nirantar", "secondary spaced")}`}`,
      { back: "review" },
    );
  }

  /* Resume flow (sample): Package -> Payment -> Success, entered from a cancelled or failed booking. */
  const CLOCK = "2026-12-04";
  const DAYS = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
  function nextSevaDate(schedule) {
    const wd = DAYS.findIndex((d) => (schedule || "").includes(d));
    if (wd < 0) return CLOCK;
    const d = new Date(CLOCK + "T00:00:00Z");
    do d.setUTCDate(d.getUTCDate() + 1);
    while (d.getUTCDay() !== wd);
    return d.toISOString().slice(0, 10);
  }
  function resumePackages(p) {
    const r = p.regular || 101,
      mk = (key, label, weeks, factor, tag) => {
        const price = Math.round(r * factor);
        return { key, label, weeks, price, total: price * weeks, save: r * weeks - price * weeks, tag };
      };
    return [mk("1w", "Weekly", 1, 1, "Basic"), mk("4w", "4 Weeks Plan", 4, 0.8, "Most Chosen"), mk("8w", "8 Weeks Plan", 8, 0.67, "Best Value")];
  }
  const stepper = (cur) =>
    `<ol class="stepper" aria-label="Steps">${["Details", "Package", "Payment", "Success"].map((l, i) => `<li class="${i + 1 < cur ? "done" : i + 1 === cur ? "current" : ""}"><span>${i + 1 < cur ? icon("check") : i + 1}</span><small>${l}</small></li>`).join("")}</ol>`;
  const UPI = [["gpay", "G", "Google Pay", "#4a6fd0"], ["phonepe", "Pe", "PhonePe", "#5a2d91"], ["paytm", "Pt", "Paytm", "#2f5f8a"], ["bhim", "B", "BHIM", "#3f7a52"], ["other", "···", "Other UPI apps", "#85572a"]];
  function resumePage(step, planId) {
    const p = getPlan(planId),
      pk = resumePackages(p),
      own = { 1: "1w", 4: "4w", 8: "8w" }[p.cycle] || "4w",
      sel = pk.find((x) => x.key === (state.resumeFor === planId && state.resumePlan ? state.resumePlan : own)) || pk[1],
      backTo = window.JBDesign.PLAN_TARGET[planId] || "bookings/nirantar";
    if (step === "payment") {
      const upi = state.upi || "gpay";
      return page(
        "Payment",
        `${stepper(3)}<div class="card"><div class="identity"><span class="pkg-icon">${icon("temple")}</span><div class="identity-content"><h3>${esc(p.items || p.name)} (${esc(sel.label)})</h3></div></div><p class="schedule">${icon("temple")}${esc(p.temple)}</p><p class="schedule">${icon("calendar")}Next Daan Seva ${esc(date(nextSevaDate(p.schedule)))}</p><div class="review-amount"><span>Pay today</span><strong>₹${sel.total}</strong></div></div><div class="card"><h2 class="subheading" style="font-size:16px">Pay with UPI</h2><div class="upi-list" role="radiogroup">${UPI.map(([k, i, l, col]) => `<button type="button" class="upi-row ${k === upi ? "on" : ""}" role="radio" aria-checked="${k === upi}" data-action="pick-upi" data-value="${k}"><span class="upi-badge" style="background:${col}">${i}</span><strong>${l}</strong><span class="radio"></span></button>`).join("")}</div></div><p class="secure-note">${icon("shield")}<span><b>Safe &amp; Secure.</b> Cancel anytime.</span></p>`,
        { back: `resume/package/${planId}`, footer: `<div class="checkout-footer resume-footer solo">${button("Pay Dakshina", "payment/success", "shimmer", "arrow")}</div>` },
      );
    }
    return page(
      "Choose your seva",
      `${stepper(2)}${pk.map((x) => `<button type="button" class="pkg ${x.key === sel.key ? "on" : ""}" role="radio" aria-checked="${x.key === sel.key}" data-action="pick-package" data-value="${x.key}"><span class="pkg-tag">${x.tag}</span><span class="pkg-head"><span class="pkg-icon">${icon("temple")}</span><strong>${esc(p.items || p.name)} (${esc(x.label)})</strong><span class="radio"></span></span><span class="pkg-boxes"><span><small>Per seva</small><b>₹${x.price}</b></span><span><small>${x.weeks === 1 ? "Billed every week" : `Billed together for ${x.weeks} weeks`}</small><b>₹${x.total}</b></span></span>${x.save > 0 ? `<span class="pkg-save">Save ₹${x.save} over ${x.weeks} weeks</span>` : ""}</button>`).join("")}`,
      { back: backTo, footer: `<div class="checkout-footer resume-footer"><strong>₹${sel.total} today</strong>${button("Pay Dakshina", `resume/payment/${planId}`, "shimmer compact", "arrow")}</div>` },
    );
  }

  Object.assign(window.JBDesign, {
    resumePage,
    detailsPage,
    reviewPage,
    paymentPage,
  });
})();