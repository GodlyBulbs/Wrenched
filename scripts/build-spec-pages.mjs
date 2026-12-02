// Generates public, search-engine-friendly spec pages for every model in
// Wrenched's database, straight from the data in src/App.jsx:
//
//   dist/specs/index.html                       all brands
//   dist/specs/<brand>/index.html               all models for a brand
//   dist/specs/<brand>/<model>/index.html       torque specs, maintenance
//                                               schedule, generations, mods
//   dist/sitemap.xml, dist/robots.txt
//
// Runs after `vite build` on Vercel only (see vercel.json buildCommand), so
// the iPhone/Android app bundles don't carry ~700 extra HTML files.
//
// Usage: node scripts/build-spec-pages.mjs [outDir=dist]

import fs from "node:fs";
import path from "node:path";
import vm from "node:vm";
import { GUIDES } from "./guides.mjs";

const SITE = "https://wrenched.shop";
const ADSENSE_CLIENT = "ca-pub-5823580625659011";
const APP_STORE_ID = "6803748934";
const APP_STORE_URL = `https://apps.apple.com/us/app/wrenched-shop/id${APP_STORE_ID}`;
const OUT = path.resolve(process.argv[2] || "dist");
const SRC = fs.readFileSync(path.resolve("src/App.jsx"), "utf8");
const lines = SRC.split("\n");

// ── Pull the data constants out of App.jsx ─────────────────────────────────
// Each is a top-level `const NAME = {` / `[` / `(` block that ends at the
// first column-0 `};` / `];` after it. That's how the file is formatted, and
// we fail loudly if that ever changes.
function slice(name, closer) {
  const start = lines.findIndex((l) => new RegExp(`^const ${name}\\s*=`).test(l));
  if (start < 0) throw new Error(`Couldn't find const ${name} in App.jsx`);
  if (!closer) return lines[start]; // one-line const
  const end = lines.findIndex((l, i) => i > start && l === closer);
  if (end < 0) throw new Error(`Couldn't find end of ${name}`);
  return lines.slice(start, end + 1).join("\n");
}
const code = [
  slice("VEHICLES", "};"),
  slice("TORQUE_SPECS", "};"),
  slice("CATALOG", "};"),
  slice("rotationNote", "};"),
  slice("isElectric", "};"),
  slice("MAINTENANCE_CATEGORIES", null),
  slice("MAINTENANCE_ITEMS_GAS", "];"),
  slice("MAINTENANCE_ITEMS_EV", "];"),
  "({VEHICLES,TORQUE_SPECS,CATALOG,isElectric,MAINTENANCE_CATEGORIES,MAINTENANCE_ITEMS_GAS,MAINTENANCE_ITEMS_EV})",
].join("\n");
const D = vm.runInNewContext(code, {});

// ── Helpers ────────────────────────────────────────────────────────────────
const slug = (s) =>
  s.normalize("NFKD").replace(/[̀-ͯ]/g, "").toLowerCase()
    .replace(/&/g, " and ").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
const esc = (s) =>
  String(s ?? "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
const fmtMiles = (n) => (n ? n.toLocaleString("en-US") + " mi" : "—");
const fmtMonths = (n) => (!n ? "—" : n % 12 === 0 ? `${n / 12} yr${n === 12 ? "" : "s"}` : `${n} mo`);

// Normalize a model entry into a list of generations (some models have one
// flat set of years/trims, others are split into generations).
function generationsOf(model) {
  if (model.generations) {
    return Object.entries(model.generations).map(([name, g]) => ({ name, ...g }));
  }
  return [{ name: null, years: model.years, trims: model.trims }];
}
function yearRange(gens) {
  const ys = gens.flatMap((g) => g.years || []).map(Number).filter(Boolean);
  if (!ys.length) return "";
  const a = Math.min(...ys), b = Math.max(...ys);
  return a === b ? `${a}` : `${a}–${b}`;
}
function representativeCar(gens) {
  // Latest generation's first trim — used to tailor the maintenance notes.
  const g = gens[gens.length - 1];
  const [, t] = Object.entries(g.trims || {})[0] || [];
  return t ? { engine: t.engine, drivetrain: t.drivetrain, transmission: (t.transmissions || [t.transmission])[0] } : {};
}
function maintenanceFor(car) {
  const ev = D.isElectric(car);
  const base = ev ? D.MAINTENANCE_ITEMS_EV : D.MAINTENANCE_ITEMS_GAS;
  const items = car.drivetrain === "FWD" && !ev ? base.filter((i) => i.key !== "difffluid") : base;
  return items.map((i) => ({ ...i, noteText: typeof i.notes === "function" ? i.notes(car) : i.notes }));
}

// ── Page shell ─────────────────────────────────────────────────────────────
const CSS = `
*,*::before,*::after{box-sizing:border-box}
html,body{margin:0;background:#0D0D0D;color:#C8C4BC;font-family:Inter,system-ui,-apple-system,Segoe UI,Roboto,sans-serif;line-height:1.6}
a{color:#FF6B2B}
.wrap{max-width:860px;margin:0 auto;padding:0 20px}
header.top{border-bottom:1px solid #222;padding:16px 0}
header.top .wrap{display:flex;justify-content:space-between;align-items:center;gap:12px}
.logo{font-family:'Bebas Neue',Impact,sans-serif;font-size:28px;letter-spacing:1px;color:#E8E4DC;text-decoration:none}
.logo span{color:#FF6B2B}
.nav{display:flex;align-items:center;gap:16px}.nav a:not(.btn){color:#A8A49C;text-decoration:none;font-size:14px}
.article p,.article li{font-size:16px}.article ol,.article ul{padding-left:22px}.article li{margin:6px 0}
.faq dt{color:#E8E4DC;font-weight:600;margin-top:16px}.faq dd{margin:4px 0 0}
@media(max-width:600px){.nav{gap:10px}.nav a:not(.btn){font-size:13px}.nav .btn{display:none}}
.btn{display:inline-block;background:#FF6B2B;color:#0D0D0D;font-family:'Bebas Neue',Impact,sans-serif;letter-spacing:1.5px;font-size:16px;padding:10px 18px;border-radius:4px;text-decoration:none}
.crumbs{font-size:13px;color:#777;margin:22px 0 6px}
.crumbs a{color:#999;text-decoration:none}
h1,h2{font-family:'Bebas Neue',Impact,sans-serif;color:#E8E4DC;letter-spacing:1px;font-weight:400;line-height:1.1}
h1{font-size:44px;margin:4px 0 10px}
h2{font-size:28px;margin:40px 0 12px;color:#FF6B2B}
h3{color:#E8E4DC;font-size:17px;margin:22px 0 8px}
.lede{font-size:17px;color:#A8A49C}
table{width:100%;border-collapse:collapse;margin:8px 0 4px;font-size:15px}
th,td{text-align:left;padding:10px 12px;border-bottom:1px solid #222;vertical-align:top}
th{color:#888;font-weight:600;font-size:12px;letter-spacing:1px;text-transform:uppercase}
td.spec{color:#FF6B2B;font-weight:700;white-space:nowrap}
td.nc{color:#888;white-space:nowrap}
.note{font-size:13px;color:#888;margin-top:4px}
.size{font-size:13px;color:#A8A49C;margin-top:4px}
.card{background:#141414;border:1px solid #222;border-radius:8px;padding:18px 20px;margin:28px 0}
.cta{background:#151210;border:1px solid #3A2A20;border-radius:8px;padding:22px;margin:36px 0;text-align:center}
.cta p{margin:0 0 14px;color:#C8C4BC}
.grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(200px,1fr));gap:8px;padding:0;list-style:none}
.grid a{display:block;background:#141414;border:1px solid #222;border-radius:6px;padding:10px 12px;text-decoration:none;color:#E8E4DC}
.grid a small{display:block;color:#777}
.mods li{margin:4px 0}
.ad{margin:32px 0;min-height:1px}
footer{border-top:1px solid #222;margin-top:48px;padding:24px 0;font-size:13px;color:#666}
footer a{color:#888;margin-right:14px}
@media(max-width:600px){h1{font-size:34px}th,td{padding:8px 6px;font-size:14px}}
`;

function page({ title, description, canonical, body, jsonld = [], noindex = false }) {
  return `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="google-adsense-account" content="${ADSENSE_CLIENT}">
<meta name="apple-itunes-app" content="app-id=${APP_STORE_ID}">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(title)}</title>
<meta name="description" content="${esc(description)}">
<link rel="canonical" href="${canonical}">${noindex ? '\n<meta name="robots" content="noindex,follow">' : ""}
<meta property="og:title" content="${esc(title)}">
<meta property="og:description" content="${esc(description)}">
<meta property="og:url" content="${canonical}">
<meta property="og:type" content="website">
<meta property="og:site_name" content="Wrenched">
<link rel="icon" href="/favicon.svg" type="image/svg+xml">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link href="https://fonts.googleapis.com/css2?family=Bebas+Neue&family=Inter:wght@400;600;700&display=swap" rel="stylesheet">
${noindex ? "" : `<script async src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${ADSENSE_CLIENT}" crossorigin="anonymous"></script>`}
${jsonld.map((j) => `<script type="application/ld+json">${JSON.stringify(j)}</script>`).join("\n")}
<style>${CSS}</style>
</head>
<body>
<header class="top"><div class="wrap">
  <a class="logo" href="/">WRENCH<span>ED</span></a>
  <nav class="nav"><a href="/specs/">Specs</a><a href="/guides/">Guides</a><a href="/about/">About</a><a class="btn" href="${APP_STORE_URL}">Get the app</a></nav>
</div></header>
<main class="wrap">
${body}
</main>
<footer><div class="wrap">
  <a href="/specs/">All car specs</a><a href="/guides/">DIY guides</a><a href="/about/">About</a><a href="/contact/">Contact</a><a href="/privacy.html">Privacy</a><a href="/terms.html">Terms</a><a href="/support.html">Support</a>
  <p>Specs marked "Not confirmed" are ones we haven't been able to verify from a solid source — always double-check against your owner's manual. © ${new Date().getFullYear()} Wrenched</p>
</div></footer>
</body>
</html>
`;
}
const crumbsLd = (items) => ({
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: items.map(([name, url], i) => ({ "@type": "ListItem", position: i + 1, name, item: url })),
});
const cta = (carName) => `
<div class="cta">
  <p>Track ${carName ? `your ${esc(carName)}'s` : "your car's"} mileage, service history, and mods — and get reminded before anything's overdue.</p>
  <a class="btn" href="${APP_STORE_URL}">Get the iPhone app</a>
  <p style="margin:12px 0 0;font-size:13px"><a href="/">or use it on the web</a></p>
</div>`;

function write(rel, html) {
  const file = path.join(OUT, rel);
  fs.mkdirSync(path.dirname(file), { recursive: true });
  fs.writeFileSync(file, html);
}

// ── Build ──────────────────────────────────────────────────────────────────
const urls = [`${SITE}/`, `${SITE}/specs/`];
const brands = Object.keys(D.VEHICLES).sort((a, b) => a.localeCompare(b));
let modelCount = 0;
let indexedModels = 0;

for (const brand of brands) {
  const bSlug = slug(brand);
  const models = Object.keys(D.VEHICLES[brand]).sort((a, b) => a.localeCompare(b));
  const modelLinks = [];

  for (const model of models) {
    const mSlug = slug(model);
    const entry = D.VEHICLES[brand][model];
    const gens = generationsOf(entry);
    const years = yearRange(gens);
    const full = `${brand} ${model}`;
    const url = `${SITE}/specs/${bSlug}/${mSlug}/`;
    const torque = D.TORQUE_SPECS?.[brand]?.[model] || [];
    const mods = D.CATALOG?.[brand]?.[model] || [];
    const car = representativeCar(gens);
    const maint = maintenanceFor(car);
    const lug = torque.find((t) => /lug/i.test(t.partName) && t.spec && !/not confirmed/i.test(t.spec));
    const confirmed = torque.filter((t) => t.spec && !/not confirmed/i.test(t.spec));
    // Pages without real data are kept for visitors but hidden from search and ads.
    const indexable = confirmed.length >= 1 || mods.length > 0;
    if (indexable) indexedModels++;
    const allTrims = gens.flatMap((g) => Object.values(g.trims || {}).map((t) => ({ ...t, years: g.years || [] })));
    const engines = [...new Set(allTrims.map((t) => t.engine).filter(Boolean))];
    const hp = (e) => +((e || "").match(/(\d+)\s*hp/i)?.[1] || 0);
    const byHp = engines.filter(hp).sort((a, b) => hp(a) - hp(b));
    const drives = [...new Set(allTrims.map((t) => t.drivetrain).filter(Boolean))];
    const transOf = (t) => t.transmissions || (t.transmission ? [t.transmission] : []);
    const manualYears = allTrims.filter((t) => transOf(t).some((x) => /manual/i.test(x))).flatMap((t) => t.years).map(Number).filter(Boolean);
    const anyAuto = allTrims.some((t) => transOf(t).some((x) => !/manual/i.test(x)));
    const ev = D.isElectric(car);
    const genNames = gens.map((g) => g.name).filter(Boolean);
    const overview = [
      `The ${full} is covered in Wrenched${years ? ` for model years ${years}` : ""}${genNames.length > 1 ? `, across ${genNames.length} generations from the ${genNames[0].replace(/\s*\(.*\)$/, "")} to the ${genNames[genNames.length - 1].replace(/\s*\(.*\)$/, "")}` : ""}.`,
      byHp.length > 1 && hp(byHp[0]) !== hp(byHp[byHp.length - 1])
        ? `Power has ranged from the ${byHp[0]} to the ${byHp[byHp.length - 1]}, with ${engines.length} engine options listed in total.`
        : engines.length ? `It's listed with the ${engines.slice(0, 3).join(", ")}${engines.length > 3 ? ` and ${engines.length - 3} more` : ""}.` : "",
      drives.length ? `It's been offered in ${drives.join(drives.length > 2 ? ", " : " and ")}${ev ? " with electric power" : ""}.` : "",
      manualYears.length ? (anyAuto ? `A manual transmission was available${Math.max(...manualYears) < new Date().getFullYear() - 1 ? ` through ${Math.max(...manualYears)}` : ""} alongside automatic options.` : "Every version listed uses a manual transmission.") : "",
      confirmed.length ? `Below are ${confirmed.length} torque spec${confirmed.length === 1 ? "" : "s"} with values${torque.length > confirmed.length ? `, plus ${torque.length - confirmed.length} we've marked "not confirmed" rather than guess` : ""} — read the note under each one for how solid the source is.` : "",
    ].filter(Boolean).join(" ");
    const oilItem = maint.find((m) => m.key === "oil");
    const faqs = [
      lug && [`What is the lug nut torque for the ${full}?`, `${lug.spec} ${lug.unit}. Tighten in a star pattern in two passes and re-check after 50–100 miles.${lug.notes ? " " + lug.notes : ""}`],
      oilItem && !ev && [`How often should I change the oil in a ${full}?`, `A typical interval is every ${fmtMiles(oilItem.mileInterval)} or ${fmtMonths(oilItem.monthInterval)}, whichever comes first. ${oilItem.noteText || ""} Follow the severe schedule in your owner's manual if you mostly drive short trips, tow, or drive hard.`],
      engines.length && [`What engines does the ${full} have?`, `${engines.join("; ")}.`],
      drives.length && [`Does the ${full} come with ${drives.includes("AWD") || drives.includes("4WD") ? "AWD" : "all-wheel drive"}?`, drives.some((d) => /AWD|4WD/.test(d)) ? `Yes — it's been offered in ${drives.join(", ")}.` : `Not in the versions we list — it's ${drives.join(" / ")}.`],
    ].filter(Boolean);
    modelLinks.push({ model, mSlug, years });
    modelCount++;

    const title = `${full}${years ? ` (${years})` : ""} Torque Specs & Maintenance Schedule | Wrenched`;
    const description = `${full} torque specs${lug ? ` (lug nuts: ${lug.spec} ${lug.unit})` : ""}, maintenance intervals, engines and trims${years ? ` for ${years}` : ""}. Honest data — unconfirmed specs are clearly marked.`;

    const torqueHtml = torque.length
      ? `<table><thead><tr><th>Part</th><th>Torque</th></tr></thead><tbody>
${torque.map((t) => {
  const nc = !t.spec || /not confirmed/i.test(t.spec);
  return `<tr><td>${esc(t.partName)}${t.size ? `<div class="size">Socket / thread: ${esc(t.size)}</div>` : ""}${t.notes ? `<div class="note">${esc(t.notes)}</div>` : ""}</td><td class="${nc ? "nc" : "spec"}">${nc ? "Not confirmed" : `${esc(t.spec)} ${esc(t.unit)}`}</td></tr>`;
}).join("\n")}
</tbody></table>`
      : `<p>We don't have verified torque specs for the ${esc(full)} yet. Check your owner's manual, and if you have a solid source, <a href="/support.html">send it over</a>.</p>`;

    const faqHtml = faqs.length ? `<h2>${esc(full)} FAQ</h2><dl class="faq">${faqs.map(([q, a]) => `<dt>${esc(q)}</dt><dd>${esc(a)}</dd>`).join("")}</dl>` : "";
    const gensHtml = gens.map((g) => {
      const trims = Object.entries(g.trims || {});
      return `${g.name ? `<h3>${esc(g.name)}</h3>` : ""}
<p class="note">Model years: ${esc((g.years || []).join(", ") || "—")}</p>
<table><thead><tr><th>Trim</th><th>Engine</th><th>Drive</th><th>Transmission</th></tr></thead><tbody>
${trims.map(([tn, t]) => `<tr><td>${esc(tn)}${t.note ? `<div class="note">${esc(t.note)}</div>` : ""}</td><td>${esc(t.engine)}</td><td>${esc(t.drivetrain)}</td><td>${esc((t.transmissions || (t.transmission ? [t.transmission] : [])).join(" / "))}</td></tr>`).join("\n")}
</tbody></table>`;
    }).join("\n");

    const maintHtml = D.MAINTENANCE_CATEGORIES.map((cat) => {
      const rows = maint.filter((m) => m.category === cat);
      if (!rows.length) return "";
      return `<h3>${esc(cat)}</h3><table><thead><tr><th>Service</th><th>Every</th><th>Or every</th></tr></thead><tbody>
${rows.map((m) => `<tr><td>${esc(m.name)}</td><td>${fmtMiles(m.mileInterval)}</td><td>${fmtMonths(m.monthInterval)}</td></tr>`).join("\n")}
</tbody></table>`;
    }).join("\n");

    const modsByCat = {};
    for (const m of mods) (modsByCat[m.category] ||= []).push(m);
    const modsHtml = mods.length
      ? `<h2>Popular ${esc(model)} mods</h2>
<p>Parts owners commonly run on the ${esc(full)}, grouped by type. Always confirm fitment for your exact year and trim.</p>
${Object.entries(modsByCat).map(([cat, list]) => `<h3>${esc(cat)}</h3><ul class="mods">${list.map((m) => `<li><strong>${esc(m.brand)}</strong> — ${esc(m.part)}${m.note ? ` <span class="note">(${esc(m.note)})</span>` : ""}</li>`).join("")}</ul>`).join("\n")}`
      : "";

    const siblings = models.filter((m) => m !== model).slice(0, 12)
      .map((m) => `<li><a href="/specs/${bSlug}/${slug(m)}/">${esc(m)}</a></li>`).join("");

    const body = `
<div class="crumbs"><a href="/specs/">Specs</a> › <a href="/specs/${bSlug}/">${esc(brand)}</a> › ${esc(model)}</div>
<h1>${esc(full)} Specs${years ? ` <span style="color:#777">${esc(years)}</span>` : ""}</h1>
<p class="lede">${esc(overview)}</p>

<h2>Torque specs</h2>
${torqueHtml}
<p class="note">Torquing wheels? See <a href="/guides/how-to-torque-lug-nuts/">how to torque lug nuts</a> and <a href="/guides/torque-units-explained/">converting ft-lbs, in-lbs and N·m</a>.</p>


<h2>Maintenance schedule</h2>
<p>Typical intervals for the ${esc(full)}${car.engine ? ` (${esc(car.engine)}, ${esc(car.drivetrain || "")})` : ""}. Whichever comes first — miles or time. Your owner's manual has the final word, especially under severe driving conditions. New to this? Read <a href="/guides/reading-a-maintenance-schedule/">how to read a maintenance schedule</a>.</p>
${maintHtml}
${cta(full)}
<h2>Engines, trims & generations</h2>
${gensHtml}
${modsHtml}
${faqHtml}
${siblings ? `<h2>More ${esc(brand)} specs</h2><ul class="grid">${siblings}</ul><p><a href="/specs/${bSlug}/">All ${esc(brand)} models →</a></p>` : ""}
`;
    write(`specs/${bSlug}/${mSlug}/index.html`, page({
      title, description, canonical: url, body, noindex: !indexable,
      jsonld: [crumbsLd([["Specs", `${SITE}/specs/`], [brand, `${SITE}/specs/${bSlug}/`], [model, url]]),
        ...(faqs.length ? [{ "@context": "https://schema.org", "@type": "FAQPage", mainEntity: faqs.map(([q, a]) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })) }] : [])],
    }));
    if (indexable) urls.push(url);
  }

  // Brand page
  const bUrl = `${SITE}/specs/${bSlug}/`;
  write(`specs/${bSlug}/index.html`, page({
    title: `${brand} Torque Specs & Maintenance Schedules — All Models | Wrenched`,
    description: `Torque specs, maintenance intervals, engines and trims for every ${brand} model in Wrenched — ${models.length} models covered.`,
    canonical: bUrl,
    jsonld: [crumbsLd([["Specs", `${SITE}/specs/`], [brand, bUrl]])],
    body: `
<div class="crumbs"><a href="/specs/">Specs</a> › ${esc(brand)}</div>
<h1>${esc(brand)} specs</h1>
<p class="lede">Pick your ${esc(brand)} for its torque specs, maintenance schedule, and every engine and trim.</p>
<ul class="grid">${modelLinks.map((m) => `<li><a href="/specs/${bSlug}/${m.mSlug}/">${esc(m.model)}${m.years ? `<small>${esc(m.years)}</small>` : ""}</a></li>`).join("")}</ul>
${cta()}`,
  }));
  urls.push(bUrl);
}

// All-brands index
write("specs/index.html", page({
  title: "Car Torque Specs & Maintenance Schedules by Make and Model | Wrenched",
  description: `Torque specs, maintenance intervals, engines and trims for ${modelCount} models across ${brands.length} brands — with unconfirmed specs clearly marked.`,
  canonical: `${SITE}/specs/`,
  body: `
<h1>Car specs by make</h1>
<p class="lede">${modelCount} models across ${brands.length} brands. Real torque specs, maintenance intervals, and honest "not confirmed" labels instead of forum guesswork.</p>
<ul class="grid">${brands.map((b) => `<li><a href="/specs/${slug(b)}/">${esc(b)}<small>${Object.keys(D.VEHICLES[b]).length} models</small></a></li>`).join("")}</ul>
${cta()}`,
}));

// Guides
const guideCard = (g) => `<li><a href="/guides/${g.slug}/">${esc(g.title)}<small>${g.minutes} min read</small></a></li>`;
for (const g of GUIDES) {
  const url = `${SITE}/guides/${g.slug}/`;
  const others = GUIDES.filter((x) => x !== g).slice(0, 4);
  write(`guides/${g.slug}/index.html`, page({
    title: `${g.title} | Wrenched`, description: g.description, canonical: url,
    jsonld: [crumbsLd([["Guides", `${SITE}/guides/`], [g.title, url]]),
      { "@context": "https://schema.org", "@type": "Article", headline: g.title, description: g.description, author: { "@type": "Organization", name: "Wrenched" }, publisher: { "@type": "Organization", name: "Wrenched" }, mainEntityOfPage: url }],
    body: `
<div class="crumbs"><a href="/guides/">Guides</a> › ${esc(g.title)}</div>
<article class="article">
<h1>${esc(g.title)}</h1>
<p class="note">${g.minutes} min read · By the Wrenched team</p>
${g.body}
<p class="note">This guide is general information. Your owner's manual or a factory service manual has the final word for your specific car.</p>
</article>
<p>Need the numbers for your car? <a href="/specs/">Find its spec page</a>.</p>
${cta()}
<h2>More guides</h2><ul class="grid">${others.map(guideCard).join("")}</ul>`,
  }));
  urls.push(url);
}
write("guides/index.html", page({
  title: "DIY Car Maintenance Guides | Wrenched",
  description: "Plain-English guides to torque specs, torque wrenches, oil changes, tire rotation, brake fluid, coolant and maintenance schedules.",
  canonical: `${SITE}/guides/`,
  body: `
<h1>DIY guides</h1>
<p class="lede">Plain-English how-tos for the jobs you'll actually do in your driveway. Pair them with your car's numbers on its <a href="/specs/">spec page</a>.</p>
<ul class="grid">${GUIDES.map(guideCard).join("")}</ul>
${cta()}`,
}));
urls.push(`${SITE}/guides/`);

// About + contact
write("about/index.html", page({
  title: "About Wrenched", description: "Who builds Wrenched, where our specs come from, and why we mark unconfirmed numbers instead of guessing.",
  canonical: `${SITE}/about/`,
  body: `
<article class="article">
<h1>About Wrenched</h1>
<p class="lede">Wrenched is built by Matthew Justice, a Portland, Oregon car enthusiast who does building maintenance for a living and works on his own cars on the weekends.</p>
<p>It started from a simple frustration: finding a torque spec or service interval for a specific car usually means digging through forum threads where three people give four different numbers. Wrenched puts the specs, maintenance schedule, and parts for your exact year, make, model, and trim in one place, and keeps your service history alongside it.</p>
<h2>Where the numbers come from</h2>
<p>Specs are compiled from owner's manuals, factory service information, and well-established references. When we can't confirm a number from a solid source, we label it <strong>"Not confirmed"</strong> instead of filling in a guess. A wrong torque spec can strip a thread or let a wheel come loose, so an honest blank beats a confident mistake.</p>
<p>Spot something wrong, or have a reliable source for a missing spec? <a href="/contact/">Tell us</a> and we'll fix it.</p>
<h2>What's here</h2>
<ul>
<li><a href="/specs/">Spec pages</a> for ${modelCount} models across ${brands.length} brands</li>
<li><a href="/guides/">DIY guides</a> on torque, fluids, tires and maintenance schedules</li>
<li>The Wrenched app for <a href="${APP_STORE_URL}">iPhone</a> and the <a href="/">web</a>, to track your own cars, log service, and find shops</li>
</ul>
<p>Wrenched is free and supported by ads. A one-time purchase in the app removes them.</p>
</article>`,
}));
write("contact/index.html", page({
  title: "Contact Wrenched", description: "Get in touch with Wrenched about spec corrections, app support, account deletion, or partnerships.",
  canonical: `${SITE}/contact/`,
  body: `
<article class="article">
<h1>Contact</h1>
<p class="lede">Email <a href="mailto:MattJustice1999@gmail.com">MattJustice1999@gmail.com</a>. We usually reply within a couple of days.</p>
<ul>
<li><strong>Spec corrections:</strong> include the year, make, model and trim, the part, and where your number comes from.</li>
<li><strong>App help:</strong> see <a href="/support.html">Support</a> for common questions.</li>
<li><strong>Delete your account:</strong> see <a href="/delete-account.html">how to delete your account</a>.</li>
<li><strong>Privacy:</strong> read our <a href="/privacy.html">privacy policy</a>.</li>
</ul>
</article>`,
}));
urls.push(`${SITE}/about/`, `${SITE}/contact/`);

// Sitemap + robots
const today = new Date().toISOString().slice(0, 10);
fs.writeFileSync(path.join(OUT, "sitemap.xml"),
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.map((u) => `  <url><loc>${u}</loc><lastmod>${today}</lastmod></url>`).join("\n")}\n</urlset>\n`);
fs.writeFileSync(path.join(OUT, "robots.txt"),
  `User-agent: *\nAllow: /\nDisallow: /api/\n\nSitemap: ${SITE}/sitemap.xml\n`);

console.log(`Spec pages: ${brands.length} brands, ${modelCount} models (${indexedModels} indexable), ${GUIDES.length} guides, ${urls.length} URLs in sitemap → ${OUT}`);
