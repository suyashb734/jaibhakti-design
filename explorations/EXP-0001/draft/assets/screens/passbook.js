/* Passbook (sample): every Daan Seva payment in one list. Built from the sample bookings in fixtures.js. */
(() => {
  "use strict";
  const { icon, esc, badge, button, page, date, plans, occurrences, historyItems, PLAN_TARGET } = window.JBDesign;

  const day = (iso, delta) => {
    const d = new Date(iso + "T00:00:00Z");
    d.setUTCDate(d.getUTCDate() + delta);
    return d.toISOString().slice(0, 10);
  };
  const shown = (iso) => date(iso).replace(/^[A-Za-z]{3}, /, "");
  const rupees = (n) => `₹${n}`;

  // Sample payments, newest first. Weekly: one payment per seva. 4 / 8-week plans: one payment per cycle.
  function ledger() {
    const rows = [];
    Object.values(plans).forEach((p) => {
      const items = historyItems(p.id).slice().sort((a, b) => a.date.localeCompare(b.date)),
        r = p.regular || 101,
        base = { plan: p, who: p.beneficiary, title: p.items || p.name, ref: p.ref, view: PLAN_TARGET[p.id] || `plan/${p.id}` };
      if (!(p.cycle > 1)) {
        items.forEach((o) => {
          if (o.status === "Performed") rows.push({ ...base, date: day(o.date, -1), amount: o.amount || r, status: "Paid", note: "Weekly AutoPay" });
          if (o.status === "Discontinued") rows.push({ ...base, date: day(o.date, -1), amount: o.amount || r, status: "Failed", note: "Weekly AutoPay" });
        });
        return;
      }
      const price = Math.round(r * (p.cycle === 4 ? 0.8 : p.cycle === 8 ? 0.67 : 1)),
        total = price * p.cycle,
        paidDates = items.filter((o) => ["Performed", "Scheduled"].includes(o.status)),
        note = p.oneTime ? `One-time payment · ${p.cycle} weeks` : `${p.cycle}-week plan · AutoPay`;
      for (let i = 0; i < paidDates.length; i += p.cycle) rows.push({ ...base, date: day(paidDates[i].date, -1), amount: total, status: "Paid", note });
      if (p.status === "Payment retrying") {
        const next = items.find((o) => o.status === "Awaiting payment");
        if (next) rows.push({ ...base, date: day(next.date, -1), amount: total, status: "Failed", note });
      }
    });
    Object.values(occurrences)
      .filter((o) => !o.parent && o.amount && ["Performed", "Scheduled"].includes(o.status))
      .forEach((o) => rows.push({ plan: null, who: o.beneficiary, title: o.offering || o.name, ref: o.ref, date: o.booked || o.date, amount: o.amount, status: "Paid", note: "One-time seva", view: `occurrence/${o.id}` }));
    return rows.sort((a, b) => b.date.localeCompare(a.date));
  }

  function passbookPage(filter = "all") {
    const all = ledger(),
      paid = all.filter((x) => x.status === "Paid"),
      list = filter === "paid" ? paid : filter === "failed" ? all.filter((x) => x.status === "Failed") : all,
      total = paid.reduce((s, x) => s + x.amount, 0);
    const tab = (k, label) => `<a href="#passbook/${k}" class="${filter === k ? "on" : ""}" role="tab" aria-selected="${filter === k}">${label}</a>`;
    const card = (x) =>
      `<article class="card pass-card"><div class="pass-row"><div><h3>${esc(x.title)}</h3><p class="pass-date">${esc(shown(x.date))}</p></div><strong class="pass-amt ${x.status === "Failed" ? "bad" : ""}">${rupees(x.amount)}</strong></div><p class="pass-meta">For ${esc(x.who)} · ${esc(x.note)}</p><p class="pass-meta">Booking Id: ${esc(x.ref)}</p><div class="pass-foot">${x.status === "Paid" ? badge("Paid", "green", "check") : badge("Failed", "red", "alert")}<span class="pass-actions">${x.status === "Failed" && x.plan ? button("Resume Seva", `resume/package/${x.plan.id}`, "compact", "") : ""}${button("View Seva", x.view, "secondary compact", "")}</span></div></article>`;
    return page(
      "Passbook",
      `<section class="pass-summary"><p>Total dakshina paid</p><strong>${rupees(total)}</strong><span>${paid.length} payments · sample data</span></section><nav class="pass-filter" role="tablist" aria-label="Passbook filter">${tab("all", "All")}${tab("paid", "Paid")}${tab("failed", "Failed")}</nav>${list.length ? list.map(card).join("") : `<p class="pass-empty">No payments here yet.</p>`}`,
      { back: "profile" },
    );
  }

  Object.assign(window.JBDesign, { passbookPage });
})();