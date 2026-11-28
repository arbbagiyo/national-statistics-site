// App shell: hash router, shared UI state, and one delegated listener for
// every control on every page. Pages are pure render functions in pages.js.

import { overviewPage, populationPage, economyPage, regionsPage, provincePage, wellbeingPage, tradePage } from "./pages.js";

const state = {
  pyramidMode: "pct",
  censusRange: "all",
  growthChart: "bar",
  tableYear: 2024,
  query: "",
  group: "All island groups",
  sortKey: "pop",
  sortDir: "desc",
  compareA: "west-java",
  compareB: "jakarta",
};

const ROUTES = [
  { pattern: /^#?\/?$/, title: "Overview", render: () => overviewPage() },
  { pattern: /^#\/population$/, title: "Population", render: () => populationPage(state) },
  { pattern: /^#\/economy$/, title: "Economy", render: () => economyPage(state) },
  { pattern: /^#\/regions$/, title: "Provinces & regions", render: () => regionsPage(state) },
  { pattern: /^#\/regions\/([a-z0-9-]+)$/, title: "Province profile", render: (m) => provincePage(m[1]) },
  { pattern: /^#\/wellbeing$/, title: "Health & education", render: () => wellbeingPage() },
  { pattern: /^#\/trade$/, title: "Trade & tourism", render: () => tradePage() },
];

const main = document.getElementById("app");

function render() {
  const hash = location.hash || "#/";
  const route = ROUTES.find((r) => r.pattern.test(hash)) || ROUTES[0];
  const match = hash.match(route.pattern);
  main.innerHTML = route.render(match);
  document.title = `${route.title} · Archipelago in Numbers`;
  document.querySelectorAll(".nav a").forEach((a) => {
    const href = a.getAttribute("href");
    const active = href === hash || (href === "#/regions" && hash.startsWith("#/regions/")) || (href === "#/" && hash === "");
    a.classList.toggle("active", active);
    if (active) a.setAttribute("aria-current", "page"); else a.removeAttribute("aria-current");
  });
  // Keep the search box focused with the caret at the end while typing.
  const search = main.querySelector('input[data-action="query"]');
  if (search && document.activeElement?.dataset?.action === "query") {
    search.focus();
    search.setSelectionRange(search.value.length, search.value.length);
  }
}

function onControl(event) {
  const el = event.target.closest("[data-action]");
  if (!el) return;
  const action = el.dataset.action;
  const value = el.value ?? el.dataset.value;
  switch (action) {
    case "pyramid-mode": state.pyramidMode = value; break;
    case "census-range": state.censusRange = value; break;
    case "growth-chart": state.growthChart = value; break;
    case "table-year": state.tableYear = Number(value); break;
    case "query": state.query = el.value; break;
    case "group": state.group = el.value; break;
    case "compare-a": state.compareA = el.value; break;
    case "compare-b": state.compareB = el.value; break;
    case "sort":
      if (state.sortKey === value) state.sortDir = state.sortDir === "asc" ? "desc" : "asc";
      else { state.sortKey = value; state.sortDir = value === "name" || value === "capital" || value === "group" ? "asc" : "desc"; }
      break;
    case "reset-filters":
      state.query = ""; state.group = "All island groups";
      break;
    case "open-province":
      if (event.type === "click" && event.target.closest("a")) return; // let the link work
      location.hash = `#/regions/${value}`;
      return;
    default: return;
  }
  render();
}

main.addEventListener("click", onControl);
main.addEventListener("input", onControl);
main.addEventListener("change", onControl);
main.addEventListener("keydown", (event) => {
  if (event.key === "Enter" && event.target.matches?.("tr.clickable")) {
    location.hash = `#/regions/${event.target.dataset.value}`;
  }
});
window.addEventListener("hashchange", () => {
  render();
  window.scrollTo({ top: 0 });
});

render();
