/* Occurrence screen designs. Shared helpers come from components.js; samples from fixtures.js. */
(() => {
  "use strict";
  const {
    getOccurrence,
    page,
    dateRail,
    badge,
    identity,
    beneficiary,
    esc,
    date,
    notice,
    timeline,
    instructions,
    assetSections,
    bill,
    rating,
    support,
    icon,
    button,
    plans,
    formatted,
    action,
    progress,
    getPlan,
    planLabel,
  } = window.JBDesign;

  const dayAfter = (iso) => {
    const d = new Date(iso + "T00:00:00Z");
    d.setUTCDate(d.getUTCDate() + 1);
    return d.toISOString().slice(0, 10);
  };

  // Explains a 4-week or 8-week mandate on the seva date page.
  function cycleNote(o) {
    const p = plans[o.parent];
    if (!p || !p.gen || !(p.cycle > 1)) return "";
    const n = p.cycle;
    const green = !p.paidFrom ? "" : notice(`${n}-week mandate`, `Your seva dates from <b>${formatted(p.paidFrom)}</b> till <b>${formatted(p.paidTo)}</b> are scheduled.`, "green", "check");
    if (p.autopayCancelled)
      return green + (o.date !== p.paidTo ? "" : notice("AutoPay cancelled", `AutoPay is cancelled from <b>${formatted(dayAfter(p.paidTo))}</b>. Your scheduled sevas till <b>${formatted(p.paidTo)}</b> will still be performed, and no further payment will be collected.`, "red", "alert"));
    if (p.status === "Active") return green;
    const mandate = notice(`${n}-week mandate`, `Your last ${n} weeks are complete.`, "green", "check");
    if (p.status === "Payment pending")
      return mandate + notice("Weekly payment pending", "Pay to continue your weekly seva. Once paid, your upcoming dates will be shown here.", "red", "alert");
    return mandate + notice("Your payment is being retried", `We could not collect your payment. We will retry until <b>${formatted(p.retryEnd)}</b>.`, "red", "alert");
  }

  function beneficiarySection(o) {
    const owner = { "retry-success": "N3", milestone: "N1" }[o.parent] || o.parent,
      editable = o.parent === "checkout",
      canRequest = editable || plans[owner];
    return `<section class="detail-section"><h2>Beneficiary details</h2><div class="card"><div class="edit-row"><div><p class="value">For ${esc(o.beneficiary)}</p></div>${editable ? icon("edit") : `<span class="lock">${icon("lock")}Locked</span>`}</div><p class="micro muted spaced">${editable ? "You can update these details before your first seva is performed." : "The first seva has been performed. Contact support to request a change for future sevas."}</p>${canRequest ? button(editable ? "Edit Beneficiary" : "Request a Change", editable ? "beneficiary/edit/checkout" : `beneficiary/locked/${owner}`, "secondary") : ""}</div></section>`;
  }

  // Retry message, shown on every date of a weekly seva whose payment is being retried.
  function retryNote(o) {
    const p = plans[o.parent];
    if (!p || p.gen || p.status !== "Payment retrying") return "";
    return notice("Your payment is being retried", `The seva on 9 November was discontinued because payment was unsuccessful. We will retry until <b>${formatted(p.retryEnd)}</b> for the next eligible seva.`, "red", "alert");
  }

  function occurrenceDetail(id) {
    const o = getOccurrence(id);
    if (o.paused)
      return page(
        "Daan Seva Details",
        `${dateRail(o)}<div class="rail-progress">${progress(getPlan(o.parent), true, { heading: false })}</div><div class="resume-row">${button("Resume Seva", `resume/package/${o.parent}`, "shimmer", "repeat")}</div>${notice("AutoPay cancelled", "AutoPay was cancelled in your UPI app. Your past seva records and evidence remain available.", "red", "alert")}${support(o.ref)}`,
        { back: "bookings/" + (window.JBDesign.state.origin || "nirantar") },
      );
    return page(
      "Daan Seva Details",
      `${dateRail(o)}${o.parent ? `<div class="rail-progress">${progress(getPlan(o.parent), true, { heading: false })}</div>` : ""}${o.parent && (["Cancelled", "Payment retrying", "Payment pending"].includes((plans[o.parent] || {}).status) || (plans[o.parent] || {}).autopayCancelled) ? `<div class="resume-row">${button("Resume Seva", `resume/package/${o.parent}`, "shimmer", "repeat")}</div>` : ""}<section class="detail-hero"><div class="type-row"><span class="type-label">${o.parent ? planLabel(plans[o.parent] || { cadence: "Weekly" }) : "One time"}</span>${badge(o.status, o.status === "Performed" ? "green" : o.status === "Discontinued" ? "red" : "")}</div>${identity(o, { large: true })}${beneficiary(o)}<p class="occurrence-date">${esc(date(o.date))}</p><p class="booking-id">Booking Id: ${esc(o.ref)}</p></section>${cycleNote(o)}${retryNote(o)}${plans[o.parent] && plans[o.parent].status === "Cancelled" ? notice("AutoPay cancelled", "AutoPay was cancelled in your UPI app. Your past seva records and evidence remain available.", "red", "alert")  : ""}${o.status === "Discontinued" ? notice("This date was not performed", "A successful payment retry will register the next eligible seva. This missed occurrence will remain discontinued.", "red", "alert") : ""}<section class="detail-section"><h2>Seva progress</h2>${timeline(o)}</section>${o.status !== "Discontinued" ? instructions(o) : ""}${(plans[o.parent] || {}).status === "Payment retrying" && o.status !== "Performed" ? "" : assetSections(o)}${rating(o)}${beneficiarySection(o)}${support(o.ref)}`,
      {
        back:
          "bookings/" +
          (window.JBDesign.state.origin ||
            (o.status === "Performed" ? "completed" : "nirantar")),
      },
    );
  }

  Object.assign(window.JBDesign, {
    occurrenceDetail,
  });
})();