// Hand-rolled SVG charts. Every helper takes plain data and returns an SVG
// string; no library, no canvas, no network. Points and bars carry a <title>
// so a browser shows the exact value on hover.

const INK = "#14324f";
const GRID = "#dbe5ee";
const TEAL = "#0e7c86";
const AMBER = "#e8a13a";
const CORAL = "#d95d4e";
const BLUE = "#2f6fb2";
const GREEN = "#4c9a6c";

export const PALETTE = [TEAL, AMBER, CORAL, BLUE, GREEN, "#7a5fb0", "#c04b7d", "#5b8c5a", "#b07d2b", "#4a6fa5", "#8a94a6"];

const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

function scale(domainMin, domainMax, rangeMin, rangeMax) {
  const d = domainMax - domainMin || 1;
  return (v) => rangeMin + ((v - domainMin) / d) * (rangeMax - rangeMin);
}

function niceTicks(min, max, count = 4) {
  if (min === max) { min -= 1; max += 1; }
  const span = max - min;
  const step0 = span / count;
  const mag = Math.pow(10, Math.floor(Math.log10(step0)));
  const step = [1, 2, 2.5, 5, 10].map((m) => m * mag).find((s) => s >= step0) || 10 * mag;
  const lo = Math.floor(min / step) * step;
  const hi = Math.ceil(max / step) * step;
  const ticks = [];
  for (let v = lo; v <= hi + 1e-9; v += step) ticks.push(Math.round(v * 1000) / 1000);
  return { lo, hi, ticks };
}

const fmtTick = (v) => {
  if (Math.abs(v) >= 1000) return v.toLocaleString("en-US");
  return Number.isInteger(v) ? String(v) : v.toFixed(1);
};

// Tiny inline trend line for the headline cards.
export function sparkline(values, { w = 120, h = 34, color = TEAL } = {}) {
  const min = Math.min(...values), max = Math.max(...values);
  const x = scale(0, values.length - 1, 2, w - 2);
  const y = scale(min, max, h - 3, 3);
  const pts = values.map((v, i) => `${x(i).toFixed(1)},${y(v).toFixed(1)}`).join(" ");
  const last = values[values.length - 1];
  return `<svg class="spark" viewBox="0 0 ${w} ${h}" role="img" aria-hidden="true">
    <polyline points="${pts}" fill="none" stroke="${color}" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"/>
    <circle cx="${x(values.length - 1).toFixed(1)}" cy="${y(last).toFixed(1)}" r="2.6" fill="${color}"/>
  </svg>`;
}

// Line (optionally area-filled) chart for [x, y] points.
export function lineChart(points, { w = 640, h = 300, color = TEAL, area = true, yLabel = "", formatY = fmtTick } = {}) {
  const pad = { l: 52, r: 14, t: 14, b: 30 };
  const xs = points.map((p) => p[0]), ys = points.map((p) => p[1]);
  const { lo, hi, ticks } = niceTicks(Math.min(...ys), Math.max(...ys));
  const x = scale(Math.min(...xs), Math.max(...xs), pad.l, w - pad.r);
  const y = scale(lo, hi, h - pad.b, pad.t);
  const line = points.map((p) => `${x(p[0]).toFixed(1)},${y(p[1]).toFixed(1)}`).join(" ");
  const areaPath = `M${x(xs[0]).toFixed(1)},${y(lo).toFixed(1)} L${line.split(" ").join(" L")} L${x(xs[xs.length - 1]).toFixed(1)},${y(lo).toFixed(1)} Z`;
  const grid = ticks.map((t) => `
    <line x1="${pad.l}" x2="${w - pad.r}" y1="${y(t)}" y2="${y(t)}" stroke="${GRID}" stroke-width="1"/>
    <text x="${pad.l - 8}" y="${y(t) + 4}" text-anchor="end" class="axis">${formatY(t)}</text>`).join("");
  const dots = points.map((p) => `<circle cx="${x(p[0]).toFixed(1)}" cy="${y(p[1]).toFixed(1)}" r="3.2" fill="${color}"><title>${p[0]}: ${formatY(p[1])}</title></circle>`).join("");
  const xLabels = points.filter((_, i) => i % Math.ceil(points.length / 8) === 0 || i === points.length - 1)
    .map((p) => `<text x="${x(p[0])}" y="${h - 8}" text-anchor="middle" class="axis">${p[0]}</text>`).join("");
  return `<svg viewBox="0 0 ${w} ${h}" class="chart" role="img" aria-label="${esc(yLabel)}">
    ${grid}
    ${area ? `<path d="${areaPath}" fill="${color}" opacity="0.12"/>` : ""}
    <polyline points="${line}" fill="none" stroke="${color}" stroke-width="2.5" stroke-linejoin="round" stroke-linecap="round"/>
    ${dots}${xLabels}
  </svg>`;
}

// Vertical bar chart for [label, value] rows; negatives drawn below the axis.
export function barChart(rows, { w = 640, h = 300, color = BLUE, negColor = CORAL, yLabel = "", formatY = fmtTick } = {}) {
  const pad = { l: 52, r: 14, t: 14, b: 30 };
  const vals = rows.map((r) => r[1]);
  const { lo, hi, ticks } = niceTicks(Math.min(0, ...vals), Math.max(0, ...vals));
  const y = scale(lo, hi, h - pad.b, pad.t);
  const slot = (w - pad.l - pad.r) / rows.length;
  const bw = Math.min(44, slot * 0.62);
  const grid = ticks.map((t) => `
    <line x1="${pad.l}" x2="${w - pad.r}" y1="${y(t)}" y2="${y(t)}" stroke="${t === 0 ? "#9db4c8" : GRID}" stroke-width="${t === 0 ? 1.4 : 1}"/>
    <text x="${pad.l - 8}" y="${y(t) + 4}" text-anchor="end" class="axis">${formatY(t)}</text>`).join("");
  const bars = rows.map((r, i) => {
    const cx = pad.l + slot * i + slot / 2;
    const top = y(Math.max(0, r[1])), bottom = y(Math.min(0, r[1]));
    return `<rect x="${(cx - bw / 2).toFixed(1)}" y="${top.toFixed(1)}" width="${bw.toFixed(1)}" height="${Math.max(1, bottom - top).toFixed(1)}" rx="3" fill="${r[1] < 0 ? negColor : color}"><title>${esc(r[0])}: ${formatY(r[1])}</title></rect>
    <text x="${cx}" y="${h - 8}" text-anchor="middle" class="axis">${esc(r[0])}</text>`;
  }).join("");
  return `<svg viewBox="0 0 ${w} ${h}" class="chart" role="img" aria-label="${esc(yLabel)}">${grid}${bars}</svg>`;
}

// Grouped bars: rows of [label, a, b] with two series colours.
export function groupedBars(rows, { w = 640, h = 300, colors = [TEAL, AMBER], names = ["A", "B"], yLabel = "", formatY = fmtTick } = {}) {
  const pad = { l: 52, r: 14, t: 26, b: 30 };
  const vals = rows.flatMap((r) => [r[1], r[2]]);
  const { lo, hi, ticks } = niceTicks(0, Math.max(...vals));
  const y = scale(lo, hi, h - pad.b, pad.t);
  const slot = (w - pad.l - pad.r) / rows.length;
  const bw = Math.min(20, slot * 0.3);
  const grid = ticks.map((t) => `
    <line x1="${pad.l}" x2="${w - pad.r}" y1="${y(t)}" y2="${y(t)}" stroke="${GRID}"/>
    <text x="${pad.l - 8}" y="${y(t) + 4}" text-anchor="end" class="axis">${formatY(t)}</text>`).join("");
  const bars = rows.map((r, i) => {
    const cx = pad.l + slot * i + slot / 2;
    return [1, 2].map((s) => {
      const bx = cx + (s === 1 ? -bw - 2 : 2);
      return `<rect x="${bx.toFixed(1)}" y="${y(r[s]).toFixed(1)}" width="${bw.toFixed(1)}" height="${(y(0) - y(r[s])).toFixed(1)}" rx="3" fill="${colors[s - 1]}"><title>${esc(r[0])} ${esc(names[s - 1])}: ${formatY(r[s])}</title></rect>`;
    }).join("") + `<text x="${cx}" y="${h - 8}" text-anchor="middle" class="axis">${esc(r[0])}</text>`;
  }).join("");
  const legend = names.map((n, i) => `<rect x="${pad.l + i * 130}" y="4" width="12" height="12" rx="2" fill="${colors[i]}"/><text x="${pad.l + i * 130 + 18}" y="14" class="axis">${esc(n)}</text>`).join("");
  return `<svg viewBox="0 0 ${w} ${h}" class="chart" role="img" aria-label="${esc(yLabel)}">${legend}${grid}${bars}</svg>`;
}

// Donut for [label, value] rows; centre label optional.
export function donut(rows, { size = 260, centre = "", centreSub = "" } = {}) {
  const total = rows.reduce((s, r) => s + r[1], 0) || 1;
  const cx = size / 2, cy = size / 2, rO = size / 2 - 6, rI = rO * 0.62;
  let a0 = -Math.PI / 2;
  const arcs = rows.map((r, i) => {
    const frac = r[1] / total;
    const a1 = a0 + frac * Math.PI * 2;
    const large = frac > 0.5 ? 1 : 0;
    const p = (a, r) => `${(cx + r * Math.cos(a)).toFixed(1)},${(cy + r * Math.sin(a)).toFixed(1)}`;
    const d = `M${p(a0, rO)} A${rO},${rO} 0 ${large} 1 ${p(a1, rO)} L${p(a1, rI)} A${rI},${rI} 0 ${large} 0 ${p(a0, rI)} Z`;
    a0 = a1;
    return `<path d="${d}" fill="${PALETTE[i % PALETTE.length]}"><title>${esc(r[0])}: ${r[1]} (${(frac * 100).toFixed(1)}%)</title></path>`;
  }).join("");
  const centreText = centre
    ? `<text x="${cx}" y="${cy - 2}" text-anchor="middle" class="donut-centre">${esc(centre)}</text>
       <text x="${cx}" y="${cy + 18}" text-anchor="middle" class="axis">${esc(centreSub)}</text>`
    : "";
  return `<svg viewBox="0 0 ${size} ${size}" class="chart donut" role="img">${arcs}${centreText}</svg>`;
}

// Legend list to sit beside a donut or bars.
export function legend(rows, { unit = "%" } = {}) {
  const total = rows.reduce((s, r) => s + r[1], 0) || 1;
  const showShare = Math.abs(total - 100) > 0.5;
  return `<ul class="legend">${rows.map((r, i) => `
    <li><span class="swatch" style="background:${PALETTE[i % PALETTE.length]}"></span>
    <span class="legend-name">${esc(r[0])}</span>
    <span class="legend-val">${r[1]}${unit}${showShare ? ` <span class="muted">(${(r[1] / total * 100).toFixed(1)}%)</span>` : ""}</span></li>`).join("")}
  </ul>`;
}

// Horizontal bars for [label, value] rows.
export function hBars(rows, { w = 640, rowH = 34, color = TEAL, formatV = (v) => String(v), suffix = "" } = {}) {
  const h = rows.length * rowH + 8;
  const max = Math.max(...rows.map((r) => r[1])) || 1;
  const labelW = 190, valW = 86;
  const x = scale(0, max, labelW, w - valW);
  const body = rows.map((r, i) => {
    const y0 = 4 + i * rowH;
    return `<text x="${labelW - 10}" y="${y0 + rowH / 2 + 4}" text-anchor="end" class="axis hbar-label">${esc(r[0])}</text>
    <rect x="${labelW}" y="${y0 + 5}" width="${Math.max(2, x(r[1]) - labelW).toFixed(1)}" height="${rowH - 12}" rx="4" fill="${color}"><title>${esc(r[0])}: ${formatV(r[1])}${suffix}</title></rect>
    <text x="${x(r[1]) + 8}" y="${y0 + rowH / 2 + 4}" class="axis hbar-val">${formatV(r[1])}${suffix}</text>`;
  }).join("");
  return `<svg viewBox="0 0 ${w} ${h}" class="chart" role="img">${body}</svg>`;
}

// Population pyramid: bands of [label, male, female]; mode "pct" or "people"
// (people converts a share of `totalMillions` into millions).
export function pyramid(bands, { w = 640, rowH = 24, mode = "pct", totalMillions = 283.5 } = {}) {
  const h = bands.length * rowH + 34;
  const mid = w / 2, labelW = 46;
  const conv = (v) => (mode === "pct" ? v : (v / 100) * totalMillions);
  const max = Math.max(...bands.flatMap((b) => [conv(b[1]), conv(b[2])])) || 1;
  const half = (w / 2 - labelW - 44);
  const x = scale(0, max, 0, half);
  const fmt = (v) => (mode === "pct" ? `${v.toFixed(1)}%` : `${conv(v).toFixed(1)}M`);
  const rows = bands.map((b, i) => {
    const y0 = 6 + i * rowH;
    const mw = x(conv(b[1])), fw = x(conv(b[2]));
    return `
    <rect x="${(mid - labelW / 2 - mw).toFixed(1)}" y="${y0 + 2}" width="${mw.toFixed(1)}" height="${rowH - 5}" rx="2" fill="${BLUE}"><title>Men ${esc(b[0])}: ${fmt(b[1])}</title></rect>
    <rect x="${(mid + labelW / 2).toFixed(1)}" y="${y0 + 2}" width="${fw.toFixed(1)}" height="${rowH - 5}" rx="2" fill="${CORAL}"><title>Women ${esc(b[0])}: ${fmt(b[2])}</title></rect>
    <text x="${mid}" y="${y0 + rowH / 2 + 4}" text-anchor="middle" class="axis">${esc(b[0])}</text>
    <text x="${(mid - labelW / 2 - mw - 6).toFixed(1)}" y="${y0 + rowH / 2 + 4}" text-anchor="end" class="axis">${fmt(b[1])}</text>
    <text x="${(mid + labelW / 2 + fw + 6).toFixed(1)}" y="${y0 + rowH / 2 + 4}" class="axis">${fmt(b[2])}</text>`;
  }).join("");
  const head = `<text x="${mid - labelW / 2 - 8}" y="${h - 6}" text-anchor="end" class="axis pyramid-head">Men</text>
    <text x="${mid + labelW / 2 + 8}" y="${h - 6}" class="axis pyramid-head">Women</text>`;
  return `<svg viewBox="0 0 ${w} ${h}" class="chart" role="img" aria-label="Population pyramid">${rows}${head}</svg>`;
}
