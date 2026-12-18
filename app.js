"use strict";

let words = BASE_WORDS;

const categories = ["mobile", "crawler", "telehandler", "trailer", "truck"];
const $ = id => document.getElementById(id);
let language = "hu";
let currentPage = "home";
let activeCategory = "all";
let openMachine = null;
try {
  const saved = localStorage.getItem("babati-language");
  if (Object.hasOwn(words, saved)) language = saved;
} catch (_) {}
const t = key => words[language][key] || key;
const escapeHTML = value => String(value).replace(/[&<>"']/g, ch => ({
  "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
})[ch]);

function equipmentIcon(category) {
  const shapes = {
    mobile: '<path d="M10 48h92v10H10z M70 48l3-14h18l10 14 M23 47l8-12h25l9 12 M35 35 81 8l5 4-42 29 M52 31l23-15 M86 12v18l-3 4 M17 59h84"/><circle cx="25" cy="59" r="7"/><circle cx="43" cy="59" r="7"/><circle cx="77" cy="59" r="7"/><circle cx="94" cy="59" r="7"/>',
    crawler: '<rect x="13" y="52" width="68" height="14" rx="7"/><path d="M22 51V36h28l12 15 M30 36 66 8l5 3-32 31 M66 9l8 3 19 29 M72 15l13 25 M94 41v9 M20 58h54"/><circle cx="23" cy="59" r="4"/><circle cx="70" cy="59" r="4"/>',
    telehandler: '<path d="M13 48h72l8 8H12z M23 47l5-23h22l8 23 M47 33 88 16l4 5-40 20 M91 21l8 24h9 M29 29h17l4 14H26"/><circle cx="28" cy="57" r="9"/><circle cx="75" cy="57" r="9"/>',
    trailer: '<path d="M8 42h68v12H8z M76 48l4-19h17l11 15v10H76 M83 33h12l8 11H81z M10 39h64"/><circle cx="22" cy="57" r="7"/><circle cx="38" cy="57" r="7"/><circle cx="82" cy="57" r="7"/><circle cx="101" cy="57" r="7"/>',
    truck: '<path d="M10 46h96v10H10z M78 46l4-17h15l10 15v4 M84 33h12l7 10H82z M12 43h48v5 M55 44l-9-24 7-3 13 24 M49 20 24 11l-3 6 25 10 M22 17v12"/><circle cx="25" cy="58" r="7"/><circle cx="43" cy="58" r="7"/><circle cx="92" cy="58" r="7"/>'
  };
  return '<svg viewBox="0 0 116 76" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
    (shapes[category] || "") + '</svg>';
}

function renderStaticText() {
  document.documentElement.lang = language;
  document.querySelectorAll("[data-i18n]").forEach(el => { el.textContent = t(el.dataset.i18n); });
  $("language").value = language;
  $("language").setAttribute("aria-label", t("language"));
  $("close-dialog").setAttribute("aria-label", t("close"));
  $("search").placeholder = t("searchHint");
  renderThemeButton();
  updateTitle();
}
async function loadTranslations() {
  if (typeof fetch !== "function" || location.protocol === "file:") return;
  try {
    const response = await fetch("texts.json", { cache: "no-store" });
    if (!response.ok) return;
    const texts = await response.json();
    words = Object.fromEntries(["hu", "en", "de"].map(lang =>
      [lang, { ...BASE_WORDS[lang], ...(texts[lang] || {}) }]));
    renderLanguage();
  } catch (_) {}
}

function renderThemeButton() {
  const dark = document.documentElement.dataset.theme === "dark";
  const label = dark ? t("lightMode") : t("darkMode");
  $("theme-toggle").setAttribute("aria-label", label);
  $("theme-toggle").title = label;
  $("theme-toggle").setAttribute("aria-pressed", String(dark));
}

function renderPreview() {
  $("category-preview").innerHTML = categories.map(category => {
    const count = MACHINES.filter(m => m.category === category).length;
    return '<a class="category-card" href="#fleet/' + category + '">' +
      '<div class="category-art">' + equipmentIcon(category) + '</div>' +
      '<h3>' + escapeHTML(t(category)) + '</h3><p class="category-meta">' +
      count + ' ' + escapeHTML(t("machines")) + '</p><span class="card-arrow" aria-hidden="true">→</span></a>';
  }).join("");
}

function renderOptions() {
  $("category-filter").innerHTML = ["all", ...categories].map(c =>
    '<option value="' + c + '">' + escapeHTML(t(c)) + '</option>').join("");
  $("category-filter").value = activeCategory;
}

function normalized(value) {
  return value.toLocaleLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");
}

function specHTML(machine) {
  const capacity = machine.capacity ? machine.capacity + " t" : "—";
  const reach = machine.reach ? machine.reach + " m" : "—";
  return '<dl class="spec-list"><div><dt>' + escapeHTML(t("capacity")) + '</dt><dd>' +
    escapeHTML(capacity) + '</dd></div><div><dt>' + escapeHTML(t("reach")) + '</dt><dd>' +
    escapeHTML(reach) + '</dd></div></dl>';
}

function renderMachines() {
  const query = normalized($("search").value.trim());
  const matches = MACHINES.filter(m =>
    (activeCategory === "all" || m.category === activeCategory) &&
    normalized(m.name + " " + t(m.category)).includes(query));
  $("result-count").textContent = matches.length + " " + t("results");
  $("machine-grid").innerHTML = matches.length ? matches.map(m => {
    const index = MACHINES.indexOf(m);
    return '<article class="machine-card"><div class="machine-heading"><p class="machine-meta">' +
      escapeHTML(t(m.category)) + '</p><h3>' + escapeHTML(m.name) + '</h3></div>' + specHTML(m) +
      '<button type="button" data-machine="' + index + '">' + escapeHTML(t("detailsButton")) + ' →</button></article>';
  }).join("") : '<p>' + escapeHTML(t("noResults")) + '</p>';
}

function showMachine(index) {
  const machine = MACHINES[index];
  if (!machine) return;
  openMachine = index;
  $("dialog-category").textContent = t(machine.category);
  $("dialog-title").textContent = machine.name;
  $("dialog-specs").innerHTML = specHTML(machine);
  const documents = $("dialog-documents");
  if (machine.document) {
    const pdf = escapeHTML(machine.document);
    const filename = machine.document.match(/(?:^|\/)(\d+\.pdf)$/i);
    const original = filename
      ? 'https://babatidaru.hu/download2.php?file=..//images/gepek/' + filename[1]
      : '';
    documents.innerHTML =
      '<h3>' + escapeHTML(t("document")) + '</h3>' +
      '<div class="pdf-actions"><a class="button primary" href="' + pdf +
      '" target="_blank" rel="noopener noreferrer">' + escapeHTML(t("openPdf")) + ' ↗</a>' +
      (original ? '<a class="text-link" href="' + escapeHTML(original) +
        '" target="_blank" rel="noopener noreferrer">' + escapeHTML(t("originalPdf")) + ' ↗</a>' : '') +
      '</div><details class="pdf-preview"><summary>' + escapeHTML(t("pdfPreview")) +
      '</summary><iframe loading="lazy" src="' + pdf + '" title="' +
      escapeHTML(machine.name + " PDF") + '"></iframe></details>';
  } else {
    documents.innerHTML = '<p class="machine-meta">' + escapeHTML(t("noDocument")) + '</p>';
  }
  const links = [];
  if (machine.photo) links.push('<a class="button secondary" href="' + escapeHTML(machine.photo) +
    '" target="_blank" rel="noopener noreferrer">' + escapeHTML(t("photo")) + ' ↗</a>');
  $("dialog-links").innerHTML = links.join("");
  if (!$("machine-dialog").open) $("machine-dialog").showModal();
}

function updateTitle() {
  document.title = "Babati Daru | " + t(currentPage);
}

function route() {
  const parts = location.hash.slice(1).split("/");
  const page = ["home", "fleet", "request"].includes(parts[0]) ? parts[0] : "home";
  const nextCategory = page === "fleet" && categories.includes(parts[1]) ? parts[1] : "all";
  const changed = page !== currentPage;
  if (changed || nextCategory !== activeCategory) $("search").value = "";
  currentPage = page;
  activeCategory = nextCategory;
  ["home", "fleet", "request"].forEach(p => { $(p + "-page").hidden = p !== page; });
  document.querySelectorAll("[data-page]").forEach(link => {
    if (link.dataset.page === page) link.setAttribute("aria-current", "page");
    else link.removeAttribute("aria-current");
  });
  $("category-filter").value = activeCategory;
  renderMachines();
  $("navigation").classList.remove("open");
  document.querySelector(".menu-toggle").setAttribute("aria-expanded", "false");
  updateTitle();
  if (changed) window.scrollTo(0, 0);
}

function renderLanguage() {
  renderStaticText();
  renderPreview();
  renderOptions();
  renderMachines();
  if ($("machine-dialog").open && openMachine !== null) showMachine(openMachine);
}

$("language").addEventListener("change", event => {
  if (!Object.hasOwn(words, event.target.value)) return;
  language = event.target.value;
  try { localStorage.setItem("babati-language", language); } catch (_) {}
  renderLanguage();
});
$("theme-toggle").addEventListener("click", () => {
  const dark = document.documentElement.dataset.theme !== "dark";
  document.documentElement.dataset.theme = dark ? "dark" : "light";
  try { localStorage.setItem("babati-theme", dark ? "dark" : "light"); } catch (_) {}
  renderThemeButton();
});
document.querySelector(".skip").addEventListener("click", event => {
  event.preventDefault();
  $("main").focus();
});
$("category-filter").addEventListener("change", event => {
  const category = event.target.value;
  location.hash = category === "all" ? "fleet" : "fleet/" + category;
});
$("search").addEventListener("input", renderMachines);
$("machine-grid").addEventListener("click", event => {
  const button = event.target.closest("[data-machine]");
  if (button) showMachine(Number(button.dataset.machine));
});
$("close-dialog").addEventListener("click", () => $("machine-dialog").close());
$("machine-dialog").addEventListener("click", event => {
  if (event.target === $("machine-dialog")) $("machine-dialog").close();
});
document.querySelector(".menu-toggle").addEventListener("click", event => {
  const open = $("navigation").classList.toggle("open");
  event.currentTarget.setAttribute("aria-expanded", String(open));
});
window.addEventListener("hashchange", route);
$("year").textContent = new Date().getFullYear();
renderLanguage();
route();
loadTranslations();
