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
  } = window.JBDesign;

  function beneficiarySection(o) {
    const owner = { "retry-success": "N3", milestone: "N1" }[o.parent] || o.parent,
      editable = o.parent === "checkout",
      canRequest = editable || plans[owner];
    return `<section class="detail-section"><h2>Beneficiary details</h2><div class="card"><div class="edit-row"><div><p class="value">For ${esc(o.beneficiary)}</p><p class="small muted">${esc(o.gotra)} gotra</p></div>${editable ? icon("edit") : `<span class="lock">${icon("lock")}Locked</span>`}</div><p class="micro muted spaced">${editable ? "You can update these details before your first seva is performed." : "The first seva has been performed. Contact support to request a change for future sevas."}</p>${canRequest ? button(editable ? "Edit Beneficiary" : "Request a Change", editable ? "beneficiary/edit/checkout" : `beneficiary/locked/${owner}`, "secondary") : ""}</div></section>`;
  }

  function occurrenceDetail(id) {
    const o = getOccurrence(id);
    return page(
      "Daan Seva Details",
      `${dateRail(o)}${o.parent ? `<div class="rail-progress">${progress(getPlan(o.parent), true)}</div>` : ""}<section class="detail-hero"><div class="type-row"><span class="type-label">${o.parent ? (plans[o.parent] || {}).cadence || "Weekly" : "One time"}</span>${badge(o.status, o.status === "Performed" ? "green" : o.status === "Discontinued" ? "red" : "")}</div>${identity(o, { large: true })}${beneficiary(o)}<p class="occurrence-date">${esc(date(o.date))}</p><p class="booking-id">Booking Id: ${esc(o.ref)}</p></section>${plans[o.parent] && plans[o.parent].status === "Cancelled" ? notice("AutoPay cancelled", "AutoPay was cancelled in your UPI app. Your past seva records and evidence remain available.", "red", "alert") + button("Resume Seva", "details", "", "repeat") : ""}${o.status === "Discontinued" ? notice("This date was not performed", "A successful payment retry will register the next eligible seva. This missed occurrence will remain discontinued.", "red", "alert") : ""}<section class="detail-section"><h2>Seva progress</h2>${timeline(o)}</section>${o.id === "U4" ? notice("Your payment is being retried", `The seva on 9 November was discontinued because payment was unsuccessful. We will retry until <b>${formatted(plans.N3.retryEnd)}</b> for the next eligible seva.`, "red", "alert") + notice("Check your UPI app", "Approve the pending AutoPay request in your UPI app to continue this seva.", "red", "alert") + action("Resume Seva", "demo-feedback", "", 'data-message="Open your UPI app and approve the AutoPay request to resume this seva."', "repeat") : ""}${o.status !== "Discontinued" ? instructions(o) : ""}${assetSections(o)}${rating(o)}${beneficiarySection(o)}${support(o.ref)}`,
      {
        back:
          o.status === "Performed"
            ? "bookings/completed"
            : o.status === "Discontinued"
              ? "history/N3"
              : "bookings/nirantar",
      },
    );
  }

  Object.assign(window.JBDesign, {
    occurrenceDetail,
  });
})();