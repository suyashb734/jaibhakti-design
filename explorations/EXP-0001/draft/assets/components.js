/* Shared design primitives and cards. Changes can affect multiple screen families. */
(() => {
  "use strict";
  const {
    historyItems,
    state,
  } = window.JBDesign;

  const esc = (value) =>
    String(value ?? "").replace(
      /[&<>"']/g,
      (c) =>
        ({
          "&": "&amp;",
          "<": "&lt;",
          ">": "&gt;",
          '"': "&quot;",
          "'": "&#39;",
        })[c],
    );
  const paths = {
    back: '<path d="m15 5-7 7 7 7"/>',
    arrow: '<path d="m9 5 7 7-7 7"/>',
    down: '<path d="m5 9 7 7 7-7"/>',
    menu: '<path d="M5 7h14M5 12h14M5 17h14"/>',
    check: '<path d="m5 12 4 4L19 6"/>',
    close: '<path d="m6 6 12 12M18 6 6 18"/>',
    temple:
      '<path d="M4 21h16M5 18h14M6 8h12L12 3 6 8ZM8 11v7m4-7v7m4-7v7M12 3V1m0 0h4"/>',
    passbook: '<path d="M6 4h11a1 1 0 0 1 1 1v14a1 1 0 0 1-1 1H6zM6 4v16M10 9h5M10 13h5"/>',
    receipt: '<path d="M6 3h12v18l-3-2-3 2-3-2-3 2V3ZM9 7h6M9 11h6M9 15h3"/>',
    repeat:
      '<path d="m17 2 4 4-4 4M3 10V8a2 2 0 0 1 2-2h16M7 22l-4-4 4-4m14 0v2a2 2 0 0 1-2 2H3"/>',
    calendar:
      '<rect x="3" y="5" width="18" height="16" rx="3"/><path d="M7 2v6M17 2v6M3 11h18M7 15h3m4 0h3"/>',
    clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
    info: '<circle cx="12" cy="12" r="9"/><path d="M12 11v6M12 7h.01"/>',
    alert: '<path d="m12 3 10 18H2L12 3Z"/><path d="M12 9v5m0 3h.01"/>',
    lock: '<rect x="5" y="10" width="14" height="11" rx="2"/><path d="M8 10V7a4 4 0 0 1 8 0v3m-4 5v2"/>',
    mail: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 6 9 7 9-7"/>',
    chat: '<path d="M21 11.5a9 9 0 0 1-13.5 7.8L3 21l1.7-4.5A9 9 0 1 1 21 11.5Z"/><path d="M8 8c1 4 2 5 6 6"/>',
    phone:
      '<path d="m8 3 3 5-2 2c1 3 2 4 5 5l2-2 5 3c-1 5-4 5-9 2S3 10 3 6c0-2 2-3 5-3Z"/>',
    video:
      '<rect x="3" y="5" width="13" height="14" rx="2"/><path d="m16 10 5-3v10l-5-3"/>',
    play: '<path d="m9 5 10 7-10 7V5Z" fill="currentColor" stroke="none"/>',
    certificate:
      '<path d="M14 21H5V3h14v10M8 7h8M8 11h6"/><circle cx="17" cy="16" r="3"/><path d="m15 19-1 3 3-1 3 1-1-3"/>',
    download: '<path d="M12 3v12m-5-5 5 5 5-5M4 16v5h16v-5"/>',
    share:
      '<circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><path d="m9 10 6-3M9 14l6 3"/>',
    star: '<path d="m12 2 3.1 6.3 6.9 1-5 4.9 1.2 6.9L12 18l-6.2 3.1L7 14.2l-5-4.9 6.9-1L12 2Z"/>',
    user: '<circle cx="12" cy="8" r="4"/><path d="M4 21v-2a8 8 0 0 1 16 0v2"/>',
    pin: '<path d="M19 10c0 5-7 12-7 12S5 15 5 10a7 7 0 1 1 14 0Z"/><circle cx="12" cy="10" r="2.5"/>',
    globe:
      '<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c5 5 5 13 0 18-5-5-5-13 0-18Z"/>',
    shield:
      '<path d="m12 2 8 4v7c0 5-8 9-8 9s-8-4-8-9V6l8-4Z"/><path d="m8 12 3 3 5-6"/>',
    edit: '<path d="m15 4 5 5M4 20l5-1L21 7l-4-4L5 15l-1 5Z"/>',
    spark:
      '<path d="m12 2 2.5 7.5L22 12l-7.5 2.5L12 22l-2.5-7.5L2 12l7.5-2.5L12 2Z"/>',
  };
  const icon = (name, cls = "") =>
    `<svg class="${cls}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${paths[name] || paths.info}</svg>`;
  const temple = () => `<div class="temple-icon">${icon("temple")}</div>`;
  const button = (label, href, cls = "", ico = "") =>
    `<a class="button ${cls}" href="#${href}">${ico ? icon(ico) : ""}${esc(label)}</a>`;
  const action = (label, name, cls = "", attributes = "", ico = "") =>
    `<button class="button ${cls}" type="button" data-action="${name}" ${attributes}>${ico ? icon(ico) : ""}${esc(label)}</button>`;
  const badge = (label, cls = "", ico = "") =>
    `<span class="badge ${cls}">${ico ? icon(ico) : ""}${esc(label)}</span>`;
  const notice = (title, copy, cls = "", ico = "info") =>
    `<div class="notice ${cls}">${icon(ico)}<div>${title ? `<strong>${esc(title)}</strong>` : ""}${copy}</div></div>`;
  const date = (iso, full = true) =>
    new Intl.DateTimeFormat("en-IN", {
      weekday: "short",
      day: "numeric",
      month: "short",
      ...(full ? { year: "numeric" } : {}),
    }).format(new Date(iso + "T06:00:00+05:30"));
  const shortDate = (iso) =>
    new Intl.DateTimeFormat("en-IN", { day: "numeric", month: "short" }).format(
      new Date(iso + "T06:00:00+05:30"),
    );
  const formatted = (iso) =>
    new Intl.DateTimeFormat("en-IN", {
      day: "numeric",
      month: "long",
      year: "numeric",
    }).format(new Date(iso + "T06:00:00+05:30"));
  const row = (label, value, sub = "") =>
    `<div class="data-row"><span>${esc(label)}</span><strong>${esc(value)}${sub ? `<small>${esc(sub)}</small>` : ""}</strong></div>`;
  function page(
    title,
    content,
    { back = "bookings/nirantar", footer = "", end = "" } = {},
  ) {
    return `<div class="screen"><header><a href="#${back}" class="circle-button" aria-label="Back">${icon("back")}</a><h1 tabindex="-1">${esc(title)}</h1>${end ? `<div class="header-end">${end}</div>` : ""}</header><div class="body fill">${content}</div>${footer}</div>`;
  }
  function identity(p, { large = false, schedule = "" } = {}) {
    return `<div class="identity">${temple()}<div class="identity-content"><h${large ? "2" : "3"}>${esc(p.items || p.offering || p.name)}</h${large ? "2" : "3"}><p class="temple-name">${esc(p.temple)}</p>${schedule ? `<p class="temple-name">${esc(schedule)}</p>` : ""}</div></div>`;
  }
  function beneficiary(p) {
    return `<div class="beneficiary"><strong>For ${esc(p.beneficiary)}</strong></div>`;
  }
  const PLAN_TARGET = { N1: "occurrence/U3", N2: "occurrence/U1", N3: "occurrence/U4", N4: "occurrence/N4-X", N5: "occurrence/U5", N6: "occurrence/N6-F0", N7: "occurrence/N7-F0", N8: "occurrence/N8-F0", N9: "occurrence/N9-F0", N12: "occurrence/N12-F0", N14: "occurrence/N14-F0", N13: "occurrence/N13-F0" };
  const NEEDS_ACTION = ["Cancelled", "Inactive", "Payment retrying", "Payment pending"];
  // Tag on cards and pages: always the plain cadence ("Weekly" / "Monthly"). 4-week / 8-week is explained only inside the green box.
  const planLabel = (p) => p.cadence;
  const daanItems = (p) => (p.items ? `<p class="offering">${esc(p.items)}</p>` : "");
  function progress(p, animate = false, { heading = true, red = false } = {}) {
    // Never reaches 100%: 30% after the 1st seva, 40% after the 2nd, 50% after the 3rd, then slower and slower.
    const n = p.completed || 0;
    // One-time bookings have a fixed end, so the bar fills evenly to 100% (1 week: 100%, 4 weeks: 25% each, 8 weeks: 12.5% each).
    const pct = p.oneTime
      ? Math.min(100, (n / (p.cycle || 1)) * 100)
      : n <= 0 ? 0 : n === 1 ? 30 : n === 2 ? 40 : n === 3 ? 50 : 95 - 45 * Math.pow(0.8, n - 3);
    const r = Math.round(pct),
      w = pct.toFixed(1),
      alertPlan = animate && NEEDS_ACTION.includes(p.status),
      tone = alertPlan || red ? "red" : pct < 35 ? "g1" : pct < 45 ? "g2" : pct < 55 ? "g3" : "g4",
      aria = `role="progressbar" aria-label="Daan Seva progress" aria-valuemin="0" aria-valuemax="100" aria-valuenow="${r}"`;
    return `<div class="progress-wrap${animate ? " run" : ""}${alertPlan ? " attention" : ""} tone-${tone} style-striped">${heading ? `<div class="progress-heading"><strong>Your Daan Seva progress</strong></div>` : ""}<div class="bar-row"><div class="progress-track striped" ${aria}><div class="progress-fill" style="--w:${w}%;--p:${Math.max(Number(w), 1)}"></div></div><span class="bar-pct"><span data-count="${r}">${r}%</span></span></div></div>`;
  }
  function paymentBadge(p) {
    return badge(
      p.status,
      p.status === "Active"
        ? "green"
        : p.status === "Payment retrying"
          ? "red"
          : "gray",
      p.status === "Active"
        ? "check"
        : p.status === "Payment retrying"
          ? "clock"
          : "info",
    );
  }
  // Top-right line on every card: "Next seva: 13 Nov 2026" (no weekday).
  const nextDate = (label, iso) => `<p class="next-date"><span>${label}:</span> <strong>${esc(date(iso).replace(/^[A-Za-z]{3}, /, ""))}</strong></p>`;
  function planCard(p) {
    const active = p.status === "Active",
      live = active || ["Payment retrying", "Payment pending", "Cancelled"].includes(p.status),
      nextLabel = p.next ? date(p.next) : "None registered",
      n = p.cycle > 1 ? p.cycle : 0,
      alert =
        p.status === "Payment retrying"
          ? notice("Payment retrying", "", "red", "alert")
          : p.status === "Payment pending"
            ? notice("Weekly payment pending", "", "red", "alert")
            : "";
    return `<article class="card" data-plan="${esc(p.id)}"><div class="card-top"><div class="type-row">${badge(p.oneTime ? weeksTag(p.cycle) : p.schedule, "brown")}${p.status === "Cancelled" ? badge("AutoPay cancelled", "red", "alert") : ""}</div>${p.next ? nextDate("Next seva", p.next) : ""}</div>${identity(p)}${beneficiary(p)}<p class="booking-id">Booking Id: ${esc(p.ref)}</p>${progress(p, false, { red: NEEDS_ACTION.includes(p.status) })}${alert}${button(live ? "View Details" : "Restart Seva", live ? PLAN_TARGET[p.id] || `plan/${p.id}` : "details", "", active || p.status === "Cancelled" ? "arrow" : "")}</article>`;
  }
  // Tag for one-time bookings: the length of the booking ("1 week", "4 weeks", "8 weeks").
  const weeksTag = (weeks) => `${weeks} ${weeks === 1 ? "week" : "weeks"}`;
  function evidenceSummary(o) {
    return `<div class="asset-status"><div>Certificate<strong class="${o.certificate === "Ready" ? "ready" : ""}">${icon(o.certificate === "Ready" ? "check" : "clock")}${esc(o.certificate)}</strong></div><div>Seva videos<strong class="${o.videos ? "ready" : ""}">${icon(o.videos ? "check" : "clock")}${o.videos ? `${o.videos} ${o.videos === 1 ? "video" : "videos"} ready` : "Preparing"}</strong></div></div>`;
  }
  function occurrenceCard(o) {
    const done = o.status === "Performed";
    const plan = (window.JBDesign.getPlan && o.parent && window.JBDesign.getPlan(o.parent)) || {};
    const schedule = plan.oneTime ? weeksTag(plan.cycle) : plan.schedule || "Weekly";
    return `<article class="card" data-occurrence="${esc(o.id)}"><div class="card-top"><div class="type-row">${o.parent ? badge(schedule, "brown") : badge(weeksTag(1), "brown")}</div>${nextDate(done ? "Performed" : "Next seva", o.date)}</div>${identity(o)}${beneficiary(o)}${!o.parent && !done ? progress({ oneTime: true, cycle: 1, completed: 0 }) : ""}${done ? `${evidenceSummary(o)}${!o.videos && o.certificate === "Preparing" ? `<p class="micro muted spaced">Your certificate and videos will be available within 48 hours of completion.</p>` : ""}${button("View Seva Details", `occurrence/${o.id}`, "", "arrow")}` : button("Track Seva Details", `occurrence/${o.id}`, "", "arrow")}</article>`;
  }
  function tabs(selected) {
    return `<nav class="tabs" role="tablist" aria-label="Booking categories">${[
      ["nirantar", "Upcoming Sevas"],
      ["completed", "Completed"],
    ]
      .map(
        ([id, label]) =>
          `<button class="tab" role="tab" id="tab-${id}" aria-selected="${selected === id}" aria-controls="booking-panel" tabindex="${selected === id ? "0" : "-1"}" data-tab="${id}">${label}</button>`,
      )
      .join("")}</nav>`;
  }
  function historyRow(o) {
    const iso = o.date.split("-");
    const mon = new Intl.DateTimeFormat("en", { month: "short" }).format(
      new Date(o.date + "T06:00:00+05:30"),
    );
    return `<a class="history-item" href="#occurrence/${esc(o.id)}" aria-label="${esc(date(o.date))}, ${esc(o.status)}, for ${esc(o.beneficiary)}"><span class="history-date"><strong>${Number(iso[2])}</strong>${mon}</span><span class="history-content"><strong>${esc(date(o.date))}</strong><span>For ${esc(o.beneficiary)}</span>${o.status === "Performed" ? `<span>Certificate ${o.certificate === "Ready" ? "ready" : "preparing"} · ${o.videos ? `${o.videos} videos` : "Videos preparing"}</span>` : o.status === "Discontinued" ? "<span>Payment unsuccessful</span>" : ""}</span>${badge(o.status, o.status === "Performed" ? "green" : o.status === "Discontinued" ? "red" : "")}${icon("arrow", "arrow")}</a>`;
  }
  function support() {
    return `<footer class="support-foot"><p>Need help with this booking?</p><a class="support-link" href="https://jaibhakti.com/customer-support" target="_blank" rel="noopener">Contact Customer Support</a></footer>`;
  }
  function dateRail(o) {
    if (!o.parent) return "";
    const pl = window.JBDesign.getPlan(o.parent);
    let items = historyItems(o.parent).slice().reverse();
    items = items.filter((i) => i.date !== o.date);
    // While payment is being retried, the missed date is not shown: only the Retrying date follows the performed ones.
    if (pl.status === "Payment retrying") items = items.filter((i) => i.status !== "Discontinued");
    items.push(o);
    // A cancelled weekly seva keeps its next date as a "Paused" box that opens the continue page.
    if (pl.status === "Cancelled" && !pl.gen && pl.cancelNext && o.date !== pl.cancelNext) items.push(window.JBDesign.getOccurrence(`${pl.id}-X`));
    // Keep the retrying date in the strip when a performed date is opened.
    const target = (PLAN_TARGET[pl.id] || "").split("/")[1];
    if (pl.status === "Payment retrying" && !pl.gen && target && !items.some((i) => i.id === target)) items.push(window.JBDesign.getOccurrence(target));
    items.sort((a, b) => a.date.localeCompare(b.date));
    const retrying = pl.status === "Payment retrying",
      endPill = pl.autopayCancelled && pl.gen && pl.cancelNext ? `<span class="date-pill end missed">${esc(shortDate(pl.cancelNext))}<small>${icon("clock")}Paused</small></span>` : "",
      cls = (i) => (i.status === "Performed" ? "done" : ["Discontinued", "Paused"].includes(i.status) ? "missed" : i.status === "Payment pending" ? "alert" : ""),
      label = (i) => (i.status === "Discontinued" ? "Missed" : i.status === "Awaiting payment" && retrying ? "Retrying" : i.status),
      ico = (i) => (i.status === "Performed" ? "check" : i.status === "Paused" ? "clock" : ["Discontinued", "Payment pending"].includes(i.status) ? "close" : i.status === "Awaiting payment" && retrying ? "repeat" : "calendar");
    return `<h2 class="rail-heading">Your progress</h2><nav class="date-rail" aria-label="Seva dates">${items.map((i) => { const tag = i.status === "Discontinued" ? "span" : "a"; /* a missed date is not opened */ return `<${tag} ${tag === "a" ? `href="#occurrence/${esc(i.id)}"` : ""} class="date-pill ${cls(i)}" ${i.date === o.date ? 'aria-current="date"' : ""} aria-label="${esc(date(i.date))}, ${esc(label(i))}${i.date === o.date ? ", selected" : ""}">${esc(shortDate(i.date))}<small>${icon(ico(i))}${esc(label(i))}</small></${tag}>`; }).join("")}${endPill}</nav><p class="rail-history"><a href="#history/${esc(o.parent)}">View seva history</a></p>`;
  }
  function certificateSvg(o, standalone = false) {
    const land = o.orient === "landscape";
    const [w, h] = land ? [1100, 800] : [900, 1100];
    const wrap = (t, max) => {
      const lines = [];
      let cur = "";
      String(t).split(" ").forEach((w) => {
        if ((cur + " " + w).trim().length > max) { lines.push(cur); cur = w; } else cur = (cur + " " + w).trim();
      });
      lines.push(cur);
      return lines;
    };
    const rows = land
      ? [["Jai Bhakti", 120, 28], ["Certificate of Daan Seva", 205, 46], ["This seva was performed for", 270, 22], [o.beneficiary, 345, 40], [o.name, 440, 20], [o.temple, 535, 18], [formatted(o.date), 580, 24], [`Booking Id: ${o.ref}`, 650, 16], ["SAMPLE CERTIFICATE", 725, 20, "#a78a67"]]
      : [["Jai Bhakti", 160, 30], ["Certificate of Daan Seva", 260, 52], ["This seva was performed for", 345, 24], [o.beneficiary, 430, 44], [o.name, 570, 22], [o.temple, 675, 20], [formatted(o.date), 740, 28], [`Booking Id: ${o.ref}`, 850, 18], ["SAMPLE CERTIFICATE", 970, 24, "#a78a67"]];
    const text = rows
      .map(([t, y, s, f], i) => (i === 4 ? wrap(t, land ? 60 : 48) : [t]).map((line, k) => `<text x="${w / 2}" y="${y + k * (s + 8)}" font-size="${s}"${f ? ` fill="${f}"` : ""}>${esc(line)}</text>`).join(""))
      .join("");
    const attrs = standalone
      ? `xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}"`
      : `class="asset-art" role="img" aria-label="${esc("Certificate for " + o.beneficiary + ", " + formatted(o.date))}"`;
    return `<svg ${attrs} viewBox="0 0 ${w} ${h}"><rect width="${w}" height="${h}" fill="#fffaf0"/><rect x="35" y="35" width="${w - 70}" height="${h - 70}" fill="none" stroke="#ac8250"/><rect x="50" y="50" width="${w - 100}" height="${h - 100}" fill="none" stroke="#d3ba95"/><g text-anchor="middle" fill="#3a1604" font-family="Poppins,sans-serif">${text}</g></svg>`;
  }
  function posterSvg(land, standalone = false) {
    const [w, h] = land ? [640, 400] : [360, 640];
    const move = land ? "translate(260 105)" : "translate(120 260)";
    const id = land ? "poster-land" : "poster-port";
    const attrs = standalone
      ? `xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}"`
      : 'aria-hidden="true"';
    return `<svg ${attrs} viewBox="0 0 ${w} ${h}"><defs><radialGradient id="${id}"><stop stop-color="#835328"/><stop offset="1" stop-color="#38200f"/></radialGradient></defs><rect width="${w}" height="${h}" fill="url(#${id})"/><rect x="15" y="15" width="${w - 30}" height="${h - 30}" rx="18" fill="none" stroke="#a77c43" opacity=".6"/><g transform="${move} scale(5)" fill="none" stroke="#efc877" stroke-width=".65" stroke-linecap="round" stroke-linejoin="round">${paths.temple}</g></svg>`;
  }
  const orientClass = (o) => (o.orient === "landscape" ? "landscape" : "portrait");
  const certificatePreview = (o, link = true) =>
    link
      ? `<a class="asset-preview ${orientClass(o)}" href="#certificate/${esc(o.id)}" aria-label="Open certificate for ${esc(date(o.date))}">${certificateSvg(o)}</a>`
      : `<div class="asset-preview large ${orientClass(o)}">${certificateSvg(o)}</div>`;
  const videoThumb = (o, n = 1, total = 1) =>
    `<a class="video-thumb ${orientClass(o)}" href="#videos/${esc(o.id)}" aria-label="Play seva video ${n} of ${total}, ${esc(date(o.date))}">${posterSvg(o.orient === "landscape")}<span class="play-control">${icon("play")}</span></a>`;
  function assetButtons(o, kind, n = 1) {
    const download =
      kind === "certificate"
        ? action("Download", "certificate-download", "", `data-id="${esc(o.id)}"`, "download")
        : `<a class="button" href="assets/sample-seva-preview.webm" download="sample-seva-video-${n}.webm">${icon("download")}Download</a>`;
    return `<div class="button-row">${download}${action("Share", "asset-share", "secondary", `data-id="${esc(o.id)}" data-kind="${kind}"`, "share")}</div>`;
  }
  const videoBlocks = (o) =>
    Array.from(
      { length: o.videos },
      (_, i) =>
        `<div class="video-item">${o.videos > 1 ? `<p class="micro muted spaced">Video ${i + 1} of ${o.videos}</p>` : ""}${videoThumb(o, i + 1, o.videos)}${assetButtons(o, "video", i + 1)}</div>`,
    ).join("");
  const sampleSwitch = (kind, o) => {
    const route = kind === "certificate" ? "certificate" : "videos";
    return `<p class="sample-switch">Sample layout: ${o.orient === "landscape" ? `<a href="#${route}/C1">Portrait</a> · <strong>Landscape</strong>` : `<strong>Portrait</strong> · <a href="#${route}/landscape">Landscape</a>`}</p>`;
  };
  function timeline(o) {
    if (o.status === "Discontinued")
      return `<ol class="timeline"><li class="failed"><span class="timeline-dot">${icon("close")}</span><div><strong>Seva discontinued</strong><p>Payment was unsuccessful for the seva on ${esc(date(o.date))}. This seva was not performed.</p></div></li></ol>`;
    const done = o.status === "Performed";
    return `<ol class="timeline"><li class="${done ? "done" : o.status === "Scheduled" ? "current" : ""}"><span class="timeline-dot">${icon(done ? "check" : "calendar")}</span><div><strong>${o.status === "Registered" ? "Schedule confirmation pending" : ["Awaiting payment", "Payment pending"].includes(o.status) ? o.status : "Seva scheduled"}</strong><p>${esc(date(o.date))}</p></div></li><li class="${done ? "done" : ""}"><span class="timeline-dot">${icon(done ? "check" : "temple")}</span><div><strong>${done ? "Seva performed" : "Seva to be performed"}</strong><p>${done ? esc(date(o.date)) + " · Completed at " + esc(o.completedAt || "10:30 AM") : "Planned for " + esc(date(o.date)) + ". Updates will appear here after the seva."}</p></div></li></ol>`;
  }
  function instructions(o) {
    return `<details class="details-block"><summary>${icon("info")}Seva instructions${icon("down", "chevron")}</summary><div class="details-content">Instructions will appear here once confirmed by the temple.</div></details>`;
  }
  function assetSections(o) {
    const performed = o.status === "Performed";
    if (o.status === "Discontinued") return "";
    if (!performed)
      return `<section class="detail-section"><h2>Certificate and videos</h2><div class="card"><div class="asset-card"><span class="asset-icon">${icon("certificate")}</span><div><h3>Seva certificate</h3>${badge("After the seva", "", "clock")}<p class="spaced">You’ll get your certificate once the seva is completed.</p></div></div></div><div class="card"><div class="asset-card"><span class="asset-icon">${icon("video")}</span><div><h3>Seva videos</h3>${badge("After the seva", "", "clock")}<p class="spaced">You’ll get your seva videos once the seva is completed.</p></div></div></div></section>`;
    return `<section class="detail-section"><h2>Certificate and videos</h2>${o.certificate === "Preparing" && !o.videos ? notice("Your seva has been performed", "Your certificate and seva videos are being prepared. They will be available within 48 hours of completion.", "", "clock") : ""}<div class="card"><div class="asset-card"><span class="asset-icon">${icon("certificate")}</span><div><h3>Seva certificate</h3>${badge(o.certificate === "Ready" ? "Certificate ready" : "Preparing", o.certificate === "Ready" ? "green" : "", o.certificate === "Ready" ? "check" : "clock")}<p class="spaced">${o.certificate === "Ready" ? "Your certificate for this performed date." : "Available within 48 hours of completion."}</p></div></div>${o.certificate === "Ready" ? certificatePreview(o) + assetButtons(o, "certificate") : ""}</div><div class="card"><div class="asset-card"><span class="asset-icon">${icon("video")}</span><div><h3>Seva videos</h3>${badge(o.videos ? `${o.videos} videos ready` : o.overdue ? "Taking longer than expected" : "Preparing", o.videos ? "green" : o.overdue ? "red" : "", o.videos ? "check" : "clock")}<p class="spaced">${o.videos ? "Watch, download and share each video." : o.overdue ? "More than 48 hours have passed since completion. Contact support for an update." : "Available within 48 hours of completion."}</p></div></div>${o.videos ? videoBlocks(o) : o.overdue ? button("Contact Support", `support/${o.ref}`, "secondary", "chat") : ""}</div></section>`;
  }
  function bill(o) {
    if (o.status === "Discontinued")
      return `<div class="card"><p class="small muted">No payment was collected for this discontinued occurrence.</p></div>`;
    return `<details class="details-block"><summary>${icon("receipt")}Bill details · ₹${o.amount}${icon("down", "chevron")}</summary><div class="details-content"><div class="data-rows">${row("Offering", o.offering)}${row("For", o.beneficiary)}${row("Seva date", date(o.date))}${row("Amount paid", `₹${o.amount}`, o.intro ? "Introductory price" : "")}${row("Reference", o.ref)}</div></div></details>`;
  }
  function rating(o) {
    if (o.status !== "Performed") return "";
    const current = state.rating[o.id] || 0;
    return `<section class="detail-section"><h2>How was your seva experience?</h2><p class="small muted">Share your experience with us.</p><div class="rating" role="group" aria-label="Rate this performed seva">${[1, 2, 3, 4, 5].map((n) => `<button type="button" data-action="rate" data-id="${esc(o.id)}" data-value="${n}" aria-label="${n} ${n === 1 ? "star" : "stars"}" aria-pressed="${current === n}" class="${n <= current ? "selected" : ""}">${icon("star")}</button>`).join("")}</div>${current ? '<p class="micro muted">Thank you for sharing your experience.</p>' : ""}</section>`;
  }

  Object.assign(window.JBDesign, {
    esc,
    icon,
    temple,
    button,
    action,
    badge,
    notice,
    date,
    shortDate,
    formatted,
    row,
    page,
    identity,
    beneficiary,
    daanItems,
    progress,
    PLAN_TARGET,
    weeksTag,
    NEEDS_ACTION,
    planLabel,
    paymentBadge,
    planCard,
    evidenceSummary,
    occurrenceCard,
    tabs,
    historyRow,
    support,
    dateRail,
    timeline,
    instructions,
    assetSections,
    certificateSvg,
    posterSvg,
    certificatePreview,
    videoThumb,
    assetButtons,
    videoBlocks,
    sampleSwitch,
    bill,
    rating,
  });
})();