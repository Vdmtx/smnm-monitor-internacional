import { records } from "./data.js";
import { statuses, filterRecords } from "./filters.js";

const byId = (id) => document.getElementById(id);
const filterForm = byId("filters");
const filterFields = ["query", "theme", "region", "from", "to"];
const statusGroup = byId("status-filters");
const allStatus = byId("all-status");
const recordList = byId("records");
const detail = byId("detail");
const dialog = byId("record-dialog");
const mobile = matchMedia("(max-width: 780px)");
const dateFormat = new Intl.DateTimeFormat("pt-BR", {
  day: "2-digit", month: "short", year: "numeric", timeZone: "UTC"
});
const empty = byId("empty");
const reviewOnly = byId("review-only");
const storageKey = "smnm:monitor-internacional:revisao:v1:" + location.pathname.replace(/index\.html$/, "");
const review = readReview();
let activeStatus = "";
let selectedId = "";

function readReview() {
  try {
    const stored = JSON.parse(localStorage.getItem(storageKey) || "[]");
    if (Array.isArray(stored)) {
      return new Set(records.filter((record) => stored.includes(record.id)).map((record) => record.id));
    }
  } catch {
    byId("storage-note").hidden = false;
  }
  return new Set();
}

function setReview(id) {
  if (review.has(id)) review.delete(id);
  else review.add(id);
  try {
    localStorage.setItem(storageKey, JSON.stringify([...review]));
  } catch {
    byId("storage-note").hidden = false;
  }
}

function toggleReview(event) {
  const button = event.target.closest(".review-action");
  if (!button) return;

  const id = button.dataset.reviewId;
  setReview(id);
  if (reviewOnly.checked && !review.has(id)) {
    if (dialog.open) dialog.close();
    render();
    reviewOnly.focus();
    return;
  }
  byId("review-count").textContent = review.size;
  for (const action of document.querySelectorAll(".review-action")) {
    if (action.dataset.reviewId === id) action.setAttribute("aria-pressed", String(review.has(id)));
  }
  const mark = recordList.querySelector('[data-id="' + id + '"] .review-mark');
  if (mark) mark.hidden = !review.has(id);
}

function addOptions(id, values) {
  const sorted = [...new Set(values)].sort((a, b) => a.localeCompare(b, "pt-BR"));
  for (const value of sorted) byId(id).add(new Option(value, value));
}

function span(className, label) {
  const node = document.createElement("span");
  node.className = className;
  node.textContent = label;
  return node;
}

function buildStatusFilters() {
  for (const [status, text] of Object.entries(statuses)) {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "status-tile";
    button.dataset.status = status;
    const icon = span("status-icon", text.icon);
    icon.setAttribute("aria-hidden", "true");
    button.append(icon, span("status-name", text.plural), span("status-count", ""));
    statusGroup.append(button);
  }
}

function formatDate(value) {
  return dateFormat.format(new Date(value + "T00:00:00Z")).replaceAll(".", "");
}

function fillDate(node, value) {
  node.dateTime = value;
  node.textContent = formatDate(value);
}

function fillBadge(node, record) {
  node.dataset.status = record.status;
  node.textContent = record.verdict || statuses[record.status].label;
}

function buildRecord(record) {
  const item = byId("record-template").content.cloneNode(true);
  const button = item.querySelector("button");
  button.dataset.id = record.id;
  fillBadge(item.querySelector(".badge"), record);
  fillDate(item.querySelector("time"), record.date);
  item.querySelector(".record-title").textContent = record.title;
  item.querySelector(".record-summary").textContent = record.summary;
  item.querySelector(".record-context").textContent = record.theme + " · " + record.place;
  item.querySelector(".review-mark").hidden = !review.has(record.id);
  return item;
}

function buildDetail(record) {
  const view = byId("detail-template").content.cloneNode(true);
  fillBadge(view.querySelector(".badge"), record);
  fillDate(view.querySelector("time"), record.date);
  for (const [className, value] of Object.entries({
    "detail-title": record.title,
    "detail-context": record.theme + " · " + record.place,
    claim: record.claim,
    "confidence-value": record.confidence === null ? "Não estimável" : record.confidence + "%",
    "confidence-reason": record.confidenceReason,
    support: record.support,
    counter: record.counter,
    unknown: record.unknown
  })) {
    view.querySelector("." + className).textContent = value;
  }
  const action = view.querySelector(".review-action");
  action.dataset.reviewId = record.id;
  action.setAttribute("aria-pressed", String(review.has(record.id)));

  const meter = view.querySelector("meter");
  meter.hidden = record.confidence === null;
  if (!meter.hidden) meter.value = record.confidence;

  for (const source of record.sources) {
    const item = document.createElement("li");
    const link = document.createElement("a");
    link.href = source.url;
    link.target = "_blank";
    link.rel = "noopener noreferrer";
    link.textContent = source.publisher + " · " + source.title;
    item.append(link, span("source-note", formatDate(source.date) + " · " + source.note));
    view.querySelector("ol").append(item);
  }
  return view;
}

function selectRecord(record, showMobile) {
  selectedId = record?.id || "";
  for (const button of recordList.querySelectorAll("button")) {
    button.setAttribute("aria-pressed", String(button.dataset.id === selectedId));
  }
  detail.hidden = !record;
  detail.replaceChildren();
  if (!record) return;
  detail.replaceChildren(buildDetail(record));
  if (showMobile && mobile.matches) {
    const view = buildDetail(record);
    view.querySelector(".detail-title").id = "dialog-title";
    byId("dialog-content").replaceChildren(view);
    dialog.showModal();
    dialog.scrollTop = 0;
  }
}

function render() {
  const filters = Object.fromEntries(filterFields.map((id) => [id, byId(id).value]));
  const eligible = reviewOnly.checked ? records.filter((record) => review.has(record.id)) : records;
  const result = filterRecords(eligible, { ...filters, status: activeStatus });
  byId("review-count").textContent = review.size;
  const visible = result.visible;
  byId("date-error").hidden = !result.invalidDates;
  byId("to").setAttribute("aria-invalid", String(result.invalidDates));

  for (const button of statusGroup.querySelectorAll("button")) {
    const status = button.dataset.status;
    button.setAttribute("aria-pressed", String(activeStatus === status));
    button.querySelector(".status-count").textContent = String(result.counts[status]);
  }
  allStatus.setAttribute("aria-pressed", String(!activeStatus));

  recordList.replaceChildren(...visible.map(buildRecord));
  empty.hidden = visible.length > 0;
  let emptyMessage = "Ajuste os filtros para ampliar os resultados.";
  if (reviewOnly.checked && !review.size) emptyMessage = "Abra uma ficha e escolha “Revisar depois” para começar sua lista.";
  if (result.invalidDates) emptyMessage = "Corrija o intervalo de datas para ver os registros.";
  byId("empty-message").textContent = emptyMessage;
  byId("result-count").textContent = visible.length === 1 ? "1 registro" : visible.length + " registros";
  selectRecord(visible.find((record) => record.id === selectedId) || visible[0]);
}

addOptions("theme", records.map((record) => record.theme));
addOptions("region", records.map((record) => record.region));
buildStatusFilters();

statusGroup.addEventListener("click", (event) => {
  const button = event.target.closest("button");
  if (!button) return;
  activeStatus = activeStatus === button.dataset.status ? "" : button.dataset.status;
  render();
});
allStatus.addEventListener("click", () => {
  activeStatus = "";
  render();
});
filterForm.addEventListener("input", render);
filterForm.addEventListener("submit", (event) => event.preventDefault());
filterForm.addEventListener("reset", (event) => {
  event.preventDefault();
  for (const id of filterFields) byId(id).value = "";
  reviewOnly.checked = false;
  activeStatus = "";
  render();
});
byId("empty-reset").addEventListener("click", () => {
  filterForm.reset();
  byId("query").focus();
});
recordList.addEventListener("click", (event) => {
  const button = event.target.closest("button");
  if (button) selectRecord(records.find((record) => record.id === button.dataset.id), true);
});
reviewOnly.addEventListener("change", render);
detail.addEventListener("click", toggleReview);
dialog.addEventListener("click", toggleReview);
mobile.addEventListener("change", () => {
  if (!mobile.matches && dialog.open) dialog.close();
});
render();
