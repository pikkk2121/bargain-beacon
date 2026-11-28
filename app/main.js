// Bargain Beacon boot: wires the controls, the board and the hash routes together.
// Routes: "#/" is the board, "#/deal/<id>" is one deal's detail view.

import { deals, CATEGORIES, STORES } from "./data.js";
import { applyFilters, totalSaving } from "./filters.js";
import { renderBoard, renderDetail, money } from "./render.js";

const board = document.getElementById("board");
const detail = document.getElementById("detail");
const empty = document.getElementById("empty");
const count = document.getElementById("count");
const searchInput = document.getElementById("search");
const categoryChips = document.getElementById("category-chips");
const storeFilter = document.getElementById("store-filter");
const discountFilter = document.getElementById("discount-filter");
const sortSelect = document.getElementById("sort");
const controls = document.querySelector(".controls");

const state = { query: "", category: "All", store: "All", minDiscount: 0, sort: "discount" };

// Category chips, one per category plus "All".
for (const name of ["All", ...CATEGORIES]) {
  const chip = document.createElement("button");
  chip.type = "button";
  chip.className = "chip";
  chip.textContent = name;
  chip.setAttribute("aria-pressed", name === "All" ? "true" : "false");
  chip.addEventListener("click", () => {
    state.category = name;
    for (const c of categoryChips.querySelectorAll(".chip")) {
      c.setAttribute("aria-pressed", c === chip ? "true" : "false");
    }
    showBoard();
  });
  categoryChips.appendChild(chip);
}

// Store select, one option per store plus "All stores".
for (const name of ["All", ...STORES]) {
  const opt = document.createElement("option");
  opt.value = name;
  opt.textContent = name === "All" ? "All stores" : name;
  storeFilter.appendChild(opt);
}

function showBoard() {
  const list = applyFilters(state);
  renderBoard(list, board);
  board.hidden = false;
  detail.hidden = true;
  empty.hidden = list.length !== 0;
  document.title = "Bargain Beacon — Black Friday & Cyber Monday deals, checked by hand";
  const saving = totalSaving(list);
  count.textContent =
    list.length === deals.length
      ? `${deals.length} deals on the board · ${money(saving)} total saving if you bought them all`
      : `${list.length} of ${deals.length} deals match · ${money(saving)} total saving`;
}

function showDetail(id) {
  const found = renderDetail(id, detail);
  if (!found) {
    location.hash = "#/";
    return;
  }
  const deal = deals.find((x) => x.id === id);
  document.title = `${deal.title} — Bargain Beacon`;
  board.hidden = true;
  detail.hidden = false;
  empty.hidden = true;
  count.textContent = "";
  window.scrollTo(0, 0);
}

function route() {
  const m = location.hash.match(/^#\/deal\/([a-z0-9-]+)$/);
  if (m) {
    controls.style.display = "none";
    showDetail(m[1]);
  } else {
    controls.style.display = "";
    showBoard();
  }
}

searchInput.addEventListener("input", () => {
  state.query = searchInput.value;
  showBoard();
});
storeFilter.addEventListener("change", () => {
  state.store = storeFilter.value;
  showBoard();
});
discountFilter.addEventListener("change", () => {
  state.minDiscount = Number(discountFilter.value);
  showBoard();
});
sortSelect.addEventListener("change", () => {
  state.sort = sortSelect.value;
  showBoard();
});

window.addEventListener("hashchange", route);
route();
