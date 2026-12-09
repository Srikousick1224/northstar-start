const STORAGE_KEY = "northstar-start-v1";
const defaults = {
  scene: "coast",
  engine: "brave",
  twentyFourHour: false,
  seconds: false,
  visibility: { sites: true, privacy: true, focus: true, news: true, favorites: true },
  shortcuts: [
    { name: "Brave Search", url: "https://search.brave.com", icon: "b", tone: "warm" },
    { name: "YouTube", url: "https://youtube.com", icon: "▶", tone: "rose" },
    { name: "GitHub", url: "https://github.com", icon: "⌘", tone: "gray" },
    { name: "Reddit", url: "https://reddit.com", icon: "r", tone: "warm" },
    { name: "Notion", url: "https://notion.so", icon: "N", tone: "gray" },
    { name: "Figma", url: "https://figma.com", icon: "F", tone: "violet" }
  ],
  note: "",
  focus: { duration: 1500, remaining: 1500, endsAt: 0, running: false }
};
const engineInfo = {
  brave: { label: "Brave Search", glyph: "b", url: "https://search.brave.com/search?q=" },
  duck: { label: "DuckDuckGo", glyph: "d", url: "https://duckduckgo.com/?q=" },
  google: { label: "Google", glyph: "G", url: "https://www.google.com/search?q=" }
};
let state = loadState();
let tabs = [{ id: 1, title: "New tab", active: true }];
let nextTabId = 2;
let toastTimer;
let focusTicker;

function loadState() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || "null");
    if (!saved || typeof saved !== "object") return structuredClone(defaults);
    return {
      ...structuredClone(defaults), ...saved,
      visibility: { ...defaults.visibility, ...(saved.visibility || {}) },
      focus: { ...defaults.focus, ...(saved.focus || {}) },
      shortcuts: Array.isArray(saved.shortcuts) ? saved.shortcuts : structuredClone(defaults.shortcuts)
    };
  } catch {
    return structuredClone(defaults);
  }
}
function persist() { localStorage.setItem(STORAGE_KEY, JSON.stringify(state)); }
function safeUrl(value) {
  const trimmed = value.trim();
  if (!trimmed) return null;
  try {
    const candidate = /^[a-z][a-z\d+.-]*:\/\//i.test(trimmed) ? trimmed : `https://${trimmed}`;
    const url = new URL(candidate);
    return ["http:", "https:"].includes(url.protocol) ? url.href : null;
  } catch { return null; }
}
function faviconLetter(name) {
  const compact = name.replace(/[^a-z\d]/gi, "");
  return (compact[0] || "•").toUpperCase();
}
function displayHost(url) {
  try { return new URL(url).hostname.replace(/^www\./, ""); } catch { return url; }
}
function renderTabs() {
  const holder = document.querySelector("#tabs");
  holder.innerHTML = "";
  tabs.forEach((tab) => {
    const button = document.createElement("div");
    button.className = `browser-tab${tab.active ? " is-active" : ""}`;
    button.setAttribute("role", "tab");
    button.setAttribute("aria-selected", String(tab.active));
    button.tabIndex = tab.active ? 0 : -1;
    const favicon = document.createElement("span"); favicon.className = "tab-favicon"; favicon.innerHTML = '<svg viewBox="0 0 40 40" aria-hidden="true"><path d="M20 3 24.7 15.3 37 20l-12.3 4.7L20 37l-4.7-12.3L3 20l12.3-4.7L20 3Z"/></svg>';
    const title = document.createElement("span"); title.className = "tab-title"; title.textContent = tab.title;
    const close = document.createElement("button"); close.className = "tab-close"; close.type = "button"; close.textContent = "×"; close.setAttribute("aria-label", `Close ${tab.title}`);
    close.addEventListener("click", (event) => { event.stopPropagation(); closeTab(tab.id); });
    button.append(favicon, title, close);
    button.addEventListener("click", () => activateTab(tab.id));
    holder.append(button);
  });
}
function createTab() {
  tabs.forEach((tab) => { tab.active = false; });
  tabs.push({ id: nextTabId++, title: "New tab", active: true });
  renderTabs();
  document.querySelector("#searchInput").focus();
}
function activateTab(id) {
  tabs.forEach((tab) => { tab.active = tab.id === id; });
  renderTabs();
}
function closeTab(id) {
  if (tabs.length === 1) { tabs[0].title = "New tab"; renderTabs(); return; }
  const index = tabs.findIndex((tab) => tab.id === id);
  const wasActive = tabs[index]?.active;
  tabs = tabs.filter((tab) => tab.id !== id);
  if (wasActive) tabs[Math.max(0, index - 1)].active = true;
  renderTabs();
}
function setActiveTitle(title) {
  const active = tabs.find((tab) => tab.active);
  if (active) { active.title = title; renderTabs(); }
}
function updateClock() {
  const now = new Date();
  const options = { hour: "2-digit", minute: "2-digit", hour12: !state.twentyFourHour };
  if (state.seconds) options.second = "2-digit";
  let time = new Intl.DateTimeFormat(undefined, options).format(now);
  let period = "";
  if (!state.twentyFourHour) {
    const parts = new Intl.DateTimeFormat(undefined, { hour: "numeric", hour12: true }).formatToParts(now);
    period = parts.find((part) => part.type === "dayPeriod")?.value || "";
    time = time.replace(/\s?(AM|PM|am|pm|a\.m\.|p\.m\.)/i, "").trim();
  }
  document.querySelector("#clock").textContent = time;
  document.querySelector("#period").textContent = state.twentyFourHour ? "" : period.toUpperCase();
  document.querySelector("#dateLine").textContent = new Intl.DateTimeFormat(undefined, { weekday: "long", month: "long", day: "numeric" }).format(now);
  const hour = now.getHours();
  document.querySelector("#greeting").textContent = hour < 12 ? "A calmer start to your day" : hour < 18 ? "A calmer corner of the internet" : "A softer landing for the evening";
}
function renderShortcuts() {
  const grid = document.querySelector("#siteGrid"); grid.innerHTML = "";
  state.shortcuts.forEach((shortcut, index) => {
    const link = document.createElement("a");
    link.className = "site-tile";
    link.href = shortcut.url; link.target = "_blank"; link.rel = "noreferrer";
    link.setAttribute("aria-label", `Open ${shortcut.name}`);
    const icon = document.createElement("span"); icon.className = `site-tile__icon site-tile__icon--${shortcut.tone || "warm"}`; icon.textContent = shortcut.icon || faviconLetter(shortcut.name);
    const meta = document.createElement("span"); meta.className = "site-tile__meta";
    const name = document.createElement("span"); name.className = "site-tile__name"; name.textContent = shortcut.name;
    const host = document.createElement("span"); host.className = "site-tile__url"; host.textContent = displayHost(shortcut.url);
    meta.append(name, host); link.append(icon, meta);
    const remove = document.createElement("button"); remove.type = "button"; remove.className = "site-tile__more"; remove.textContent = "×"; remove.title = `Remove ${shortcut.name}`; remove.setAttribute("aria-label", `Remove ${shortcut.name}`);
    remove.addEventListener("click", (event) => { event.preventDefault(); event.stopPropagation(); state.shortcuts.splice(index, 1); persist(); renderShortcuts(); showToast(`${shortcut.name} removed`); });
    link.append(remove); grid.append(link);
  });
  const add = document.createElement("button"); add.type = "button"; add.className = "site-tile site-add"; add.innerHTML = '<span class="site-add__plus">+</span><span>Add shortcut</span>'; add.addEventListener("click", () => openShortcutDialog()); grid.append(add);
}
function setEngine(engine) {
  if (!engineInfo[engine]) return;
  state.engine = engine; persist();
  const info = engineInfo[engine];
  const glyph = document.querySelector("#searchEngine .engine-glyph"); glyph.textContent = info.glyph;
  glyph.className = `engine-glyph${engine === "duck" ? " engine-glyph--duck" : engine === "google" ? " engine-glyph--google" : ""}`;
  document.querySelectorAll(".engine-menu button").forEach((button) => button.classList.toggle("is-selected", button.dataset.engine === engine));
  document.querySelector("#engineSelect").value = engine;
}
function runSearch(query) {
  const value = query.trim(); if (!value) return;
  const direct = safeUrl(value);
  const looksLikeUrl = /^(https?:\/\/|localhost(?::\d+)?(?:\/|$)|[\w-]+\.[a-z]{2,}(?:\/|$))/i.test(value);
  const target = direct && looksLikeUrl ? direct : engineInfo[state.engine].url + encodeURIComponent(value);
  setActiveTitle(looksLikeUrl && direct ? displayHost(target) : value.slice(0, 22));
  window.open(target, "_blank", "noopener,noreferrer");
}
function showToast(message) {
  const toast = document.querySelector("#toast"); toast.textContent = message; toast.classList.add("is-visible");
  clearTimeout(toastTimer); toastTimer = setTimeout(() => toast.classList.remove("is-visible"), 2200);
}
function applyVisibility() {
  const map = { sites: ".sites-section", privacy: "#privacyCard", focus: "#focusCard", notes: "#notesCard", news: "#newsSection", favorites: "#bookmarksRow" };
  Object.entries(map).forEach(([key, selector]) => {
    const visible = state.visibility[key] ?? (key === "notes" ? state.visibility.focus : true);
    document.querySelector(selector).dataset.hidden = String(!visible);
  });
  const focusVisible = state.visibility.focus ?? true;
  document.querySelector("#focusCard").dataset.hidden = String(!focusVisible);
  document.querySelector("#notesCard").dataset.hidden = String(!focusVisible);
  document.querySelectorAll("[data-toggle]").forEach((input) => { input.checked = state.visibility[input.dataset.toggle] ?? true; });
}
function openCustomize() {
  document.querySelector("#customizePanel").classList.add("is-open");
  document.querySelector("#customizePanel").setAttribute("aria-hidden", "false");
  document.querySelector("#panelScrim").classList.add("is-visible");
  document.querySelector("#closePanel").focus();
}
function closeCustomize() {
  document.querySelector("#customizePanel").classList.remove("is-open");
  document.querySelector("#customizePanel").setAttribute("aria-hidden", "true");
  document.querySelector("#panelScrim").classList.remove("is-visible");
  document.querySelector("#customizeButton").focus();
}
function openShortcutDialog(shortcut = null, index = null) {
  const dialog = document.querySelector("#shortcutDialog");
  document.querySelector("#shortcutDialogTitle").textContent = shortcut ? "Edit shortcut" : "Add a shortcut";
  document.querySelector("#shortcutSubmit").innerHTML = shortcut ? 'Save shortcut <span>↗</span>' : 'Add shortcut <span>↗</span>';
  document.querySelector("#shortcutName").value = shortcut?.name || "";
  document.querySelector("#shortcutUrl").value = shortcut?.url || "";
  document.querySelector("#shortcutError").textContent = "";
  dialog.dataset.editIndex = index === null ? "" : String(index);
  dialog.showModal();
  document.querySelector("#shortcutName").focus();
}
function init() {
  document.body.classList.toggle("extension-mode", location.protocol === "chrome-extension:");
  document.body.dataset.scene = state.scene;
  renderTabs(); renderShortcuts(); updateClock(); setEngine(state.engine); applyVisibility();
  document.querySelector("#clockFormat").checked = state.twentyFourHour;
  document.querySelector("#showSeconds").checked = state.seconds;
  document.querySelector("#quickNote").value = state.note;
  updateNoteCount();
  renderFocusTimer();
  if (state.focus.running) startFocusTicker();
  setInterval(updateClock, 1000);

  document.querySelector("#searchForm").addEventListener("submit", (event) => { event.preventDefault(); runSearch(document.querySelector("#searchInput").value); });
  document.querySelector("#addressForm").addEventListener("submit", (event) => { event.preventDefault(); runSearch(document.querySelector("#addressInput").value); });
  document.querySelector("#searchEngine").addEventListener("click", () => { const menu = document.querySelector("#engineMenu"); menu.hidden = !menu.hidden; });
  document.querySelectorAll(".engine-menu button").forEach((button) => button.addEventListener("click", () => { setEngine(button.dataset.engine); document.querySelector("#engineMenu").hidden = true; }));
  document.addEventListener("click", (event) => { if (!event.target.closest("#engineMenu") && !event.target.closest("#searchEngine")) document.querySelector("#engineMenu").hidden = true; });
  document.querySelector("#engineSelect").addEventListener("change", (event) => setEngine(event.target.value));
  document.querySelector("#newTab").addEventListener("click", createTab);
  document.querySelector("#backButton").addEventListener("click", () => { try { history.back(); } catch {} });
  document.querySelector("#forwardButton").addEventListener("click", () => { try { history.forward(); } catch {} });
  document.querySelector("#reloadButton").addEventListener("click", () => location.reload());
  document.querySelector("#bookmarkButton").addEventListener("click", () => showToast("This sample page is ready to bookmark"));
  document.querySelector("#shieldButton").addEventListener("click", () => showToast("Privacy stats shown here are illustrative"));
  document.querySelector("#privacyDetails").addEventListener("click", () => showToast("Shields status is a visual sample"));
  document.querySelector("#profileButton").addEventListener("click", () => showToast("Profile controls are not connected in this demo"));
  document.querySelector(".window-menu").addEventListener("click", () => showToast("Browser window controls are a visual preview"));
  ["#customizeButton", "#footerCustomize"].forEach((selector) => document.querySelector(selector).addEventListener("click", openCustomize));
  document.querySelector("#closePanel").addEventListener("click", closeCustomize);
  document.querySelector("#panelScrim").addEventListener("click", closeCustomize);
  document.querySelector("#themeToggle").addEventListener("click", () => {
    const scenes = ["coast", "aurora", "dune", "ink"]; const next = scenes[(scenes.indexOf(state.scene) + 1) % scenes.length];
    setScene(next); showToast(`${next[0].toUpperCase()}${next.slice(1)} background`);
  });
  document.querySelectorAll(".wallpaper-choice").forEach((button) => button.addEventListener("click", () => setScene(button.dataset.scene)));
  document.querySelectorAll("[data-toggle]").forEach((input) => input.addEventListener("change", () => {
    state.visibility[input.dataset.toggle] = input.checked; persist(); applyVisibility();
  }));
  document.querySelector("#clockFormat").addEventListener("change", (event) => { state.twentyFourHour = event.target.checked; persist(); updateClock(); });
  document.querySelector("#showSeconds").addEventListener("change", (event) => { state.seconds = event.target.checked; persist(); updateClock(); });
  document.querySelector("#resetSettings").addEventListener("click", () => { state = structuredClone(defaults); persist(); location.reload(); });
  document.querySelector("#shortcutForm").addEventListener("submit", (event) => {
    event.preventDefault();
    const name = document.querySelector("#shortcutName").value.trim();
    const url = safeUrl(document.querySelector("#shortcutUrl").value);
    const error = document.querySelector("#shortcutError");
    if (!name || !url) { error.textContent = "Enter a name and a valid http(s) website address."; return; }
    const editIndex = document.querySelector("#shortcutDialog").dataset.editIndex;
    const next = { name, url, icon: faviconLetter(name), tone: ["warm", "blue", "mint", "gold", "rose", "violet", "gray"][Math.floor(Math.random() * 7)] };
    if (editIndex !== "") state.shortcuts[Number(editIndex)] = next; else state.shortcuts.push(next);
    persist(); renderShortcuts(); document.querySelector("#shortcutDialog").close(); showToast(editIndex !== "" ? "Shortcut updated" : "Shortcut added");
  });
  ["#addBookmark", "#editSites", "#newsPrefs"].forEach((selector) => document.querySelector(selector).addEventListener("click", () => selector === "#newsPrefs" ? showToast("Sample stories are static in this concept") : openShortcutDialog()));
  document.querySelector("#saveNote").addEventListener("click", () => { persist(); document.querySelector("#saveNote").textContent = "Saved"; showToast("Note saved on this device"); });
  document.querySelector("#quickNote").addEventListener("input", (event) => { state.note = event.target.value.slice(0, 180); event.target.value = state.note; persist(); updateNoteCount(); });
  document.querySelector("#focusTimerToggle").addEventListener("click", toggleFocusTimer);
  document.querySelector("#focusTimerReset").addEventListener("click", resetFocusTimer);
  document.querySelectorAll(".card-menu").forEach((button) => button.addEventListener("click", () => showToast("Card options are in Customize")));
  document.addEventListener("keydown", (event) => {
    if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === "k") { event.preventDefault(); document.querySelector("#searchInput").focus(); }
    if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === "l") { event.preventDefault(); document.querySelector("#addressInput").focus(); document.querySelector("#addressInput").select(); }
    if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === "t") { event.preventDefault(); createTab(); }
    if (event.ctrlKey && event.shiftKey && event.key.toLowerCase() === "f") { event.preventDefault(); toggleFocusTimer(); }
    if (event.key === "Escape" && document.querySelector("#customizePanel").classList.contains("is-open")) closeCustomize();
  });
}
function setScene(scene) {
  if (!["coast", "aurora", "dune", "ink"].includes(scene)) return;
  state.scene = scene; document.body.dataset.scene = scene; persist();
  document.querySelectorAll(".wallpaper-choice").forEach((button) => button.classList.toggle("is-selected", button.dataset.scene === scene));
}
function updateNoteCount() { document.querySelector("#noteCount").textContent = `${state.note.length} / 180`; }
function focusRemainingSeconds() {
  return state.focus.running && state.focus.endsAt
    ? Math.max(0, Math.ceil((state.focus.endsAt - Date.now()) / 1000))
    : Math.max(0, state.focus.remaining);
}
function renderFocusTimer() {
  const remaining = focusRemainingSeconds();
  const minutes = String(Math.floor(remaining / 60)).padStart(2, "0");
  const seconds = String(remaining % 60).padStart(2, "0");
  document.querySelector("#focusTimerClock").textContent = `${minutes}:${seconds}`;
  const button = document.querySelector("#focusTimerToggle");
  button.innerHTML = state.focus.running ? 'Pause session <span aria-hidden="true">Ⅱ</span>' : remaining === 0 ? 'Start again <span aria-hidden="true">↗</span>' : remaining === state.focus.duration ? 'Start focus <span aria-hidden="true">↗</span>' : 'Resume focus <span aria-hidden="true">↗</span>';
  document.querySelector("#focusTimerStatus").textContent = state.focus.running
    ? "Stay with one thing. You’re doing fine."
    : remaining === 0
      ? "Session complete. Take a short break."
      : remaining === state.focus.duration
        ? "One task. A little breathing room."
        : "Paused, ready when you are.";
}
function focusTick() {
  state.focus.remaining = focusRemainingSeconds();
  if (state.focus.remaining === 0) {
    state.focus.running = false;
    state.focus.endsAt = 0;
    clearInterval(focusTicker);
    persist();
    renderFocusTimer();
    showToast("Focus session complete. Take a break.");
    return;
  }
  renderFocusTimer();
}
function startFocusTicker() {
  clearInterval(focusTicker);
  if (!state.focus.running) return;
  if (focusRemainingSeconds() === 0) {
    state.focus.running = false;
    state.focus.remaining = 0;
    state.focus.endsAt = 0;
    persist();
    renderFocusTimer();
    return;
  }
  focusTicker = setInterval(focusTick, 1000);
  renderFocusTimer();
}
function toggleFocusTimer() {
  if (state.focus.running) {
    state.focus.remaining = focusRemainingSeconds();
    state.focus.running = false;
    state.focus.endsAt = 0;
    clearInterval(focusTicker);
  } else {
    if (state.focus.remaining <= 0) state.focus.remaining = state.focus.duration;
    state.focus.running = true;
    state.focus.endsAt = Date.now() + state.focus.remaining * 1000;
    startFocusTicker();
  }
  persist();
  renderFocusTimer();
}
function resetFocusTimer() {
  clearInterval(focusTicker);
  state.focus.running = false;
  state.focus.remaining = state.focus.duration;
  state.focus.endsAt = 0;
  persist();
  renderFocusTimer();
}
init();

