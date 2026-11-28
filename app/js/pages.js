// Page renderers. Each function takes the shared UI state and returns the
// HTML for one hash route; app.js wires the controls and re-renders.

import {
  META, HEADLINES, POPULATION_CENSUS, GDP_GROWTH, GDP_USD, GDP_PER_CAPITA,
  INFLATION, LIFE_EXPECTANCY, URBAN_SHARE, POVERTY, UNEMPLOYMENT, HDI,
  INTERNET, TRADE, TOURISM, SECTORS, PYRAMID, AGE_BANDS, ISLAND_GROUPS,
  AT_A_GLANCE, PROVINCES, PROVINCE_SOURCE, WELLBEING_STATS, EXPORT_GROUPS,
  TRADE_FACTS, POPULATION_FACTS, ECONOMY_FACTS,
} from "./data.js";
import { sparkline, lineChart, barChart, groupedBars, donut, legend, hBars, pyramid, PALETTE } from "./charts.js";

export const fmtInt = (n) => Math.round(n).toLocaleString("en-US");
export const fmtPop = (n) => (n >= 1e6 ? `${(n / 1e6).toFixed(1)}M` : fmtInt(n));
export const slugify = (name) => name.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

const TOTAL_POP = PROVINCES.reduce((s, p) => s + p[4], 0);
const TOTAL_AREA = PROVINCES.reduce((s, p) => s + p[3], 0);
const density = (p) => p[4] / p[3];

const src = (text) => `<p class="source">Source: ${text}</p>`;
const factList = (rows) => `<dl class="facts">${rows.map(([k, v]) => `<div><dt>${k}</dt><dd>${v}</dd></div>`).join("")}</dl>`;

function pageHead(title, intro) {
  return `<div class="page-head"><h1>${title}</h1><p>${intro}</p></div>`;
}

// ----------------------------------------------------------------- overview
export function overviewPage() {
  const cards = HEADLINES.map((h, i) => `
    <article class="stat-card">
      <p class="stat-label">${h.label}</p>
      <p class="stat-value">${h.value}</p>
      <p class="stat-detail">${h.detail}</p>
      ${sparkline(h.spark, { color: PALETTE[i % PALETTE.length] })}
      <p class="stat-spark-label">${h.sparkLabel}</p>
      <p class="source">${h.source}</p>
    </article>`).join("");

  const top5 = [...PROVINCES].sort((a, b) => b[4] - a[4]).slice(0, 5);

  return `
  <section class="hero">
    <h1>${META.siteName}</h1>
    <p class="hero-tag">${META.tagline}</p>
    <p class="hero-strip"><strong>283.5 million</strong> people · <strong>38</strong> provinces ·
      <strong>17,000+</strong> islands · <strong>US$1.40 trillion</strong> economy</p>
  </section>

  <section class="grid cards-3">${cards}</section>

  <section class="grid cols-2">
    <article class="panel">
      <h2>Population since 1961</h2>
      ${lineChart(POPULATION_CENSUS.points, { yLabel: "Population in millions", formatY: (v) => `${v}M` })}
      ${src(POPULATION_CENSUS.source)}
    </article>
    <article class="panel">
      <h2>Economic growth since 2015</h2>
      ${barChart(GDP_GROWTH.points.map(([y, v]) => [String(y), v]), { yLabel: "Real GDP growth, percent a year", formatY: (v) => `${v}%` })}
      ${src(GDP_GROWTH.source)}
    </article>
  </section>

  <section class="grid cols-2">
    <article class="panel">
      <h2>Where Indonesians live</h2>
      ${hBars(ISLAND_GROUPS.rows, { formatV: (v) => v.toFixed(1), suffix: "M" })}
      ${src(ISLAND_GROUPS.source)}
    </article>
    <article class="panel">
      <h2>Indonesia at a glance</h2>
      ${factList(AT_A_GLANCE)}
    </article>
  </section>

  <section class="panel">
    <h2>Most populous provinces</h2>
    <ol class="rank-list">
      ${top5.map((p, i) => `<li><span class="rank">${i + 1}</span>
        <a href="#/regions/${slugify(p[0])}">${p[0]}</a>
        <span class="rank-val">${fmtPop(p[4])} people · capital ${p[1]}</span></li>`).join("")}
    </ol>
    <p><a class="button-link" href="#/regions">Explore all 38 provinces →</a></p>
    ${src(PROVINCE_SOURCE)}
  </section>`;
}

// --------------------------------------------------------------- population
export function populationPage(state) {
  const ranges = { all: 1961, "1990": 1990, "2010": 2010 };
  const census = POPULATION_CENSUS.points.filter(([y]) => y >= ranges[state.censusRange]);
  const toggle = (val, label, current, action) =>
    `<button class="chip${current === val ? " active" : ""}" data-action="${action}" data-value="${val}">${label}</button>`;

  return `
  ${pageHead("Population", "283.5 million people make Indonesia the world's fourth most populous country — young, increasingly urban, and still growing at about 0.8% a year.")}

  <section class="panel">
    <div class="panel-head">
      <h2>Population pyramid, 2024</h2>
      <div class="chips">
        ${toggle("pct", "Share (%)", state.pyramidMode, "pyramid-mode")}
        ${toggle("people", "People (millions)", state.pyramidMode, "pyramid-mode")}
      </div>
    </div>
    ${pyramid(PYRAMID.bands, { mode: state.pyramidMode, rowH: 17 })}
    <p class="note">A wide base and a bulge in the working ages: 68% of Indonesians are 15–64, the "demographic bonus" window that stays open into the 2030s.</p>
    ${src(PYRAMID.source)}
  </section>

  <section class="grid cols-2">
    <article class="panel">
      <div class="panel-head">
        <h2>Population at each census</h2>
        <div class="chips">
          ${toggle("all", "1961–2024", state.censusRange, "census-range")}
          ${toggle("1990", "1990–2024", state.censusRange, "census-range")}
          ${toggle("2010", "2010–2024", state.censusRange, "census-range")}
        </div>
      </div>
      ${lineChart(census, { yLabel: "Population in millions", formatY: (v) => `${v}M` })}
      ${src(POPULATION_CENSUS.source)}
    </article>
    <article class="panel">
      <h2>Age structure</h2>
      <div class="donut-wrap">
        ${donut(AGE_BANDS.rows, { centre: "283.5M", centreSub: "people, 2024" })}
        ${legend(AGE_BANDS.rows)}
      </div>
      ${src(AGE_BANDS.source)}
    </article>
  </section>

  <section class="grid cols-2">
    <article class="panel">
      <h2>Share living in cities</h2>
      ${lineChart(URBAN_SHARE.points, { yLabel: "Urban population share", formatY: (v) => `${v}%`, color: "#2f6fb2" })}
      ${src(URBAN_SHARE.source)}
    </article>
    <article class="panel">
      <h2>Population facts</h2>
      ${factList(POPULATION_FACTS)}
    </article>
  </section>`;
}

// ------------------------------------------------------------------ economy
export function economyPage(state) {
  const growthRows = GDP_GROWTH.points.map(([y, v]) => [String(y), v]);
  const growthChart = state.growthChart === "line"
    ? lineChart(GDP_GROWTH.points, { yLabel: "Real GDP growth", formatY: (v) => `${v}%`, color: "#2f6fb2" })
    : barChart(growthRows, { yLabel: "Real GDP growth", formatY: (v) => `${v}%` });
  const chip = (val, label) =>
    `<button class="chip${state.growthChart === val ? " active" : ""}" data-action="growth-chart" data-value="${val}">${label}</button>`;

  const years = [2019, 2020, 2021, 2022, 2023, 2024];
  const at = (series, y) => series.points.find((p) => p[0] === y)?.[1];
  const y = state.tableYear;
  const tableRows = [
    ["GDP", `US$${fmtInt(at(GDP_USD, y))} billion`, GDP_USD.source],
    ["GDP per capita", `US$${fmtInt(at(GDP_PER_CAPITA, y))}`, GDP_PER_CAPITA.source],
    ["Real GDP growth", `${at(GDP_GROWTH, y).toFixed(2)}%`, GDP_GROWTH.source],
    ["Inflation (Dec, year-on-year)", `${at(INFLATION, y).toFixed(2)}%`, INFLATION.source],
    ["Poverty rate (March)", `${at(POVERTY, y).toFixed(2)}%`, POVERTY.source],
    ["Open unemployment (August)", `${at(UNEMPLOYMENT, y).toFixed(2)}%`, UNEMPLOYMENT.source],
  ];

  return `
  ${pageHead("Economy", "A US$1.40 trillion economy growing at about 5% a year — the largest in Southeast Asia and the world's 16th largest, with inflation back near 1.6%.")}

  <section class="grid cols-2">
    <article class="panel">
      <div class="panel-head">
        <h2>Real GDP growth</h2>
        <div class="chips">${chip("bar", "Bars")}${chip("line", "Line")}</div>
      </div>
      ${growthChart}
      <p class="note">The 2020 dip (−2.07%) is the COVID-19 contraction; growth has held near 5% since 2022.</p>
      ${src(GDP_GROWTH.source)}
    </article>
    <article class="panel">
      <h2>GDP in US dollars</h2>
      ${barChart(GDP_USD.points.map(([yr, v]) => [String(yr), v]), { yLabel: "GDP, US$ billion", formatY: (v) => `$${fmtInt(v)}`, color: "#0e7c86" })}
      ${src(GDP_USD.source)}
    </article>
  </section>

  <section class="grid cols-2">
    <article class="panel">
      <h2>Inflation</h2>
      ${lineChart(INFLATION.points, { yLabel: "Inflation, percent a year", formatY: (v) => `${v}%`, color: "#d95d4e" })}
      ${src(INFLATION.source)}
    </article>
    <article class="panel">
      <h2>What the economy is made of (2024)</h2>
      <div class="donut-wrap">
        ${donut(SECTORS.rows, { centre: "GDP", centreSub: "by industry" })}
        ${legend(SECTORS.rows)}
      </div>
      ${src(SECTORS.source)}
    </article>
  </section>

  <section class="panel">
    <div class="panel-head">
      <h2>Key indicators by year</h2>
      <label class="select-label">Year
        <select data-action="table-year">
          ${years.map((yr) => `<option value="${yr}"${yr === y ? " selected" : ""}>${yr}</option>`).join("")}
        </select>
      </label>
    </div>
    <table class="data-table">
      <thead><tr><th>Indicator</th><th>${y}</th><th>Source</th></tr></thead>
      <tbody>${tableRows.map(([k, v, s]) => `<tr><td>${k}</td><td class="num">${v}</td><td class="muted">${s}</td></tr>`).join("")}</tbody>
    </table>
  </section>

  <section class="panel">
    <h2>Economy facts</h2>
    ${factList(ECONOMY_FACTS)}
  </section>`;
}

// ------------------------------------------------------------------ regions
const GROUPS = ["All island groups", ...new Set(PROVINCES.map((p) => p[2]))];

function provinceRows(state) {
  const q = state.query.trim().toLowerCase();
  let rows = PROVINCES.filter((p) =>
    (state.group === "All island groups" || p[2] === state.group) &&
    (q === "" || p[0].toLowerCase().includes(q) || p[1].toLowerCase().includes(q)));
  const key = {
    name: (p) => p[0], capital: (p) => p[1], group: (p) => p[2],
    pop: (p) => p[4], area: (p) => p[3], density: (p) => density(p),
    share: (p) => p[4] / TOTAL_POP,
  }[state.sortKey] || ((p) => p[4]);
  rows = [...rows].sort((a, b) => {
    const ka = key(a), kb = key(b);
    const cmp = typeof ka === "string" ? ka.localeCompare(kb) : ka - kb;
    return state.sortDir === "asc" ? cmp : -cmp;
  });
  return rows;
}

function compareOptions(selected) {
  return [...PROVINCES].sort((a, b) => a[0].localeCompare(b[0]))
    .map((p) => `<option value="${slugify(p[0])}"${slugify(p[0]) === selected ? " selected" : ""}>${p[0]}</option>`)
    .join("");
}

function compareTable(state) {
  const find = (slug) => PROVINCES.find((p) => slugify(p[0]) === slug) || PROVINCES[0];
  const a = find(state.compareA), b = find(state.compareB);
  const row = (label, va, vb) => `<tr><td>${label}</td><td class="num">${va}</td><td class="num">${vb}</td></tr>`;
  const ratio = a[4] >= b[4]
    ? `${a[0]} has ${(a[4] / b[4]).toFixed(1)}× the population of ${b[0]}.`
    : `${b[0]} has ${(b[4] / a[4]).toFixed(1)}× the population of ${a[0]}.`;
  return `
    <table class="data-table">
      <thead><tr><th></th><th class="num"><a href="#/regions/${slugify(a[0])}">${a[0]}</a></th><th class="num"><a href="#/regions/${slugify(b[0])}">${b[0]}</a></th></tr></thead>
      <tbody>
        ${row("Capital", a[1], b[1])}
        ${row("Island group", a[2], b[2])}
        ${row("Population", fmtInt(a[4]), fmtInt(b[4]))}
        ${row("Land area (km²)", fmtInt(a[3]), fmtInt(b[3]))}
        ${row("People per km²", fmtInt(density(a)), fmtInt(density(b)))}
        ${row("Share of Indonesia", `${(a[4] / TOTAL_POP * 100).toFixed(2)}%`, `${(b[4] / TOTAL_POP * 100).toFixed(2)}%`)}
      </tbody>
    </table>
    <p class="note">${ratio}</p>`;
}

export function regionsPage(state) {
  const rows = provinceRows(state);
  const arrow = (k) => (state.sortKey === k ? (state.sortDir === "asc" ? " ▲" : " ▼") : "");
  const th = (k, label, cls = "") =>
    `<th class="${cls}"><button class="th-sort" data-action="sort" data-value="${k}">${label}${arrow(k)}</button></th>`;

  const body = rows.map((p) => `
    <tr class="clickable" data-action="open-province" data-value="${slugify(p[0])}" tabindex="0">
      <td><a href="#/regions/${slugify(p[0])}">${p[0]}</a></td>
      <td>${p[1]}</td>
      <td>${p[2]}</td>
      <td class="num">${fmtInt(p[4])}</td>
      <td class="num">${fmtInt(p[3])}</td>
      <td class="num">${fmtInt(density(p))}</td>
      <td class="num">${(p[4] / TOTAL_POP * 100).toFixed(2)}%</td>
    </tr>`).join("");

  const densest = [...PROVINCES].sort((a, b) => density(b) - density(a))[0];
  const emptiest = [...PROVINCES].sort((a, b) => density(a) - density(b))[0];
  const largest = [...PROVINCES].sort((a, b) => b[3] - a[3])[0];

  return `
  ${pageHead("Provinces & regions", "Indonesia's 38 provinces stretch from Aceh in the west to Papua in the east. Search, filter by island group, sort the table — then open any province for its profile.")}

  <section class="panel">
    <div class="controls">
      <label class="control-grow">Search province or capital
        <input type="search" data-action="query" value="${state.query.replace(/"/g, "&quot;")}" placeholder="e.g. Java, Makassar, Bali…">
      </label>
      <label>Island group
        <select data-action="group">
          ${GROUPS.map((g) => `<option${g === state.group ? " selected" : ""}>${g}</option>`).join("")}
        </select>
      </label>
      <p class="result-count">${rows.length} of 38 provinces</p>
    </div>
    <div class="table-scroll">
    <table class="data-table">
      <thead><tr>
        ${th("name", "Province")}${th("capital", "Capital")}${th("group", "Island group")}
        ${th("pop", "Population", "num")}${th("area", "Area (km²)", "num")}
        ${th("density", "People / km²", "num")}${th("share", "Share of Indonesia", "num")}
      </tr></thead>
      <tbody>${body || `<tr><td colspan="7" class="empty">No province matches that search. <button class="linklike" data-action="reset-filters">Clear filters</button></td></tr>`}</tbody>
    </table>
    </div>
    ${src(PROVINCE_SOURCE + "; density and shares computed from those figures")}
  </section>

  <section class="panel">
    <h2>Compare two provinces</h2>
    <div class="controls">
      <label>First province
        <select data-action="compare-a">${compareOptions(state.compareA)}</select>
      </label>
      <label>Second province
        <select data-action="compare-b">${compareOptions(state.compareB)}</select>
      </label>
    </div>
    ${compareTable(state)}
  </section>

  <section class="grid cards-3">
    <article class="stat-card">
      <p class="stat-label">Most densely populated</p>
      <p class="stat-value small">${densest[0]}</p>
      <p class="stat-detail">${fmtInt(density(densest))} people per km² in just ${fmtInt(densest[3])} km²</p>
    </article>
    <article class="stat-card">
      <p class="stat-label">Least densely populated</p>
      <p class="stat-value small">${emptiest[0]}</p>
      <p class="stat-detail">${density(emptiest).toFixed(1)} people per km² across ${fmtInt(emptiest[3])} km²</p>
    </article>
    <article class="stat-card">
      <p class="stat-label">Largest by land area</p>
      <p class="stat-value small">${largest[0]}</p>
      <p class="stat-detail">${fmtInt(largest[3])} km² — ${(largest[3] / TOTAL_AREA * 100).toFixed(1)}% of Indonesia's land</p>
    </article>
  </section>`;
}

export function provincePage(slug) {
  const p = PROVINCES.find((x) => slugify(x[0]) === slug);
  if (!p) {
    return `${pageHead("Province not found", "That province is not in the list of 38.")}
      <p><a class="button-link" href="#/regions">← Back to all provinces</a></p>`;
  }
  const byPop = [...PROVINCES].sort((a, b) => b[4] - a[4]);
  const byArea = [...PROVINCES].sort((a, b) => b[3] - a[3]);
  const byDensity = [...PROVINCES].sort((a, b) => density(b) - density(a));
  const rankOf = (arr) => arr.indexOf(p) + 1;
  const share = p[4] / TOTAL_POP * 100;
  const nationalDensity = TOTAL_POP / TOTAL_AREA;
  const groupMates = PROVINCES.filter((x) => x[2] === p[2] && x !== p)
    .sort((a, b) => b[4] - a[4]).slice(0, 4);

  return `
  <p class="crumb"><a href="#/regions">← All provinces</a></p>
  ${pageHead(p[0], `A province in the ${p[2]} island group, governed from ${p[1]}.`)}

  <section class="grid cards-3">
    <article class="stat-card">
      <p class="stat-label">Population</p>
      <p class="stat-value">${fmtPop(p[4])}</p>
      <p class="stat-detail">${fmtInt(p[4])} people — #${rankOf(byPop)} of 38 provinces</p>
      ${src(PROVINCE_SOURCE)}
    </article>
    <article class="stat-card">
      <p class="stat-label">Land area</p>
      <p class="stat-value">${fmtInt(p[3])} km²</p>
      <p class="stat-detail">#${rankOf(byArea)} largest of 38 provinces</p>
      ${src(PROVINCE_SOURCE)}
    </article>
    <article class="stat-card">
      <p class="stat-label">Density</p>
      <p class="stat-value">${fmtInt(density(p))} /km²</p>
      <p class="stat-detail">#${rankOf(byDensity)} densest — national average is ${fmtInt(nationalDensity)} /km²</p>
      ${src("Computed from BPS population and area")}
    </article>
  </section>

  <section class="panel">
    <h2>Share of Indonesia's population</h2>
    <div class="share-bar" role="img" aria-label="${p[0]} holds ${share.toFixed(2)} percent of Indonesia's population">
      <div class="share-fill" style="width:${Math.max(share, 0.6).toFixed(2)}%"></div>
    </div>
    <p class="note">${p[0]} is home to <strong>${share.toFixed(2)}%</strong> of all Indonesians
      (${fmtInt(p[4])} of ${fmtInt(TOTAL_POP)}). Its capital is <strong>${p[1]}</strong>.</p>
  </section>

  <section class="panel">
    <h2>Other provinces in the ${p[2]} group</h2>
    <ol class="rank-list">
      ${groupMates.map((m) => `<li><a href="#/regions/${slugify(m[0])}">${m[0]}</a>
        <span class="rank-val">${fmtPop(m[4])} people · capital ${m[1]}</span></li>`).join("")}
    </ol>
  </section>`;
}

// ---------------------------------------------------------------- wellbeing
export function wellbeingPage() {
  const cards = WELLBEING_STATS.map((s) => `
    <article class="stat-card">
      <p class="stat-label">${s.label}</p>
      <p class="stat-value">${s.value}</p>
      <p class="stat-detail">${s.detail}</p>
      ${src(s.source)}
    </article>`).join("");

  return `
  ${pageHead("Health & education", "Indonesians live about 19 years longer than in 1960, nearly everyone can read, and four in five people are online — while child stunting remains the stubborn challenge.")}

  <section class="grid cols-2">
    <article class="panel">
      <h2>Life expectancy at birth</h2>
      ${lineChart(LIFE_EXPECTANCY.points, { yLabel: "Life expectancy in years", formatY: (v) => `${v}`, color: "#4c9a6c" })}
      <p class="note">Women live to 73.4 years on average, men to 69.2 (World Bank 2024).</p>
      ${src(LIFE_EXPECTANCY.source)}
    </article>
    <article class="panel">
      <h2>Human Development Index</h2>
      ${barChart(HDI.points.map(([y, v]) => [String(y), v]), { yLabel: "Human Development Index", formatY: (v) => `${v}`, color: "#7a5fb0" })}
      ${src(HDI.source)}
    </article>
  </section>

  <section class="grid cards-2">${cards}</section>

  <section class="panel">
    <h2>Internet penetration</h2>
    ${lineChart(INTERNET.points, { yLabel: "Internet users, percent of population", formatY: (v) => `${v}%`, color: "#2f6fb2" })}
    ${src(INTERNET.source)}
  </section>`;
}

// -------------------------------------------------------------------- trade
export function tradePage() {
  const surplus = TRADE.points.map(([y, x, m]) => [y, Math.round((x - m) * 10) / 10]);
  return `
  ${pageHead("Trade & tourism", "Indonesia exports more than it imports — coal, palm oil and steel lead — and foreign visitor numbers have nearly recovered to their pre-pandemic peak.")}

  <section class="grid cols-2">
    <article class="panel">
      <h2>Exports vs imports of goods</h2>
      ${groupedBars(TRADE.points, { names: ["Exports", "Imports"], yLabel: "Exports and imports, US$ billion", formatY: (v) => `$${fmtInt(v)}` })}
      ${src(TRADE.source)}
    </article>
    <article class="panel">
      <h2>Trade balance</h2>
      ${barChart(surplus.map(([y, v]) => [String(y), v]), { yLabel: "Trade balance, US$ billion", formatY: (v) => `$${v}bn`, color: "#4c9a6c" })}
      <p class="note">Positive = surplus. Indonesia has run a goods surplus every year since 2020.</p>
      ${src(TRADE.source)}
    </article>
  </section>

  <section class="grid cols-2">
    <article class="panel">
      <h2>Leading export commodity groups</h2>
      <ol class="rank-list">
        ${EXPORT_GROUPS.rows.map((r, i) => `<li><span class="rank">${i + 1}</span>${r}</li>`).join("")}
      </ol>
      ${src(EXPORT_GROUPS.source)}
    </article>
    <article class="panel">
      <h2>Trade facts</h2>
      ${factList(TRADE_FACTS)}
    </article>
  </section>

  <section class="panel">
    <h2>Foreign tourist arrivals</h2>
    ${barChart(TOURISM.points.map(([y, v]) => [String(y), v]), { yLabel: "Foreign tourist arrivals in millions", formatY: (v) => `${v}M`, color: "#e8a13a" })}
    <p class="note">Arrivals collapsed to 1.6 million in 2021, then recovered to 13.9 million in 2024 — Bali remains the top gateway.</p>
    ${src(TOURISM.source)}
  </section>`;
}
