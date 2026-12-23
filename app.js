"use strict";
/* NG7 NOTES v1 — write, draw, everything stays on the device. */

/* ---------------- i18n ---------------- */
const I18N = {
  ar: {
    tabNotes: "ملاحظاتي", tabPinned: "المثبتة", tabSettings: "الإعدادات",
    search: "ابحث في ملاحظاتك…", all: "الكل",
    count: "{n} ملاحظة", countOne: "ملاحظة واحدة", countZero: "لا ملاحظات بعد",
    emptyTitle: "سماء هادئة… حتى الآن",
    emptyBody: "اضغط + واكتب أول ملاحظة، أو ارسمها بإصبعك.",
    emptyPinnedTitle: "لا شيء مثبّت بعد",
    emptyPinnedBody: "ثبّت ملاحظة بالنجمة وستسكن هنا دائمًا.",
    noResultsTitle: "لا نتائج",
    noResultsBody: "جرّب كلمة أخرى أو امسح البحث.",
    untitled: "بدون عنوان", drawingOnly: "رسمة",
    settings: "الإعدادات", language: "اللغة",
    backup: "النسخة الاحتياطية",
    backupHint: "صدّر ملاحظاتك ورسوماتك في ملف واحد، واستورده على أي جهاز. الاستيراد يدمج ولا يمسح ملاحظاتك الحالية.",
    exportBtn: "تصدير", importBtn: "استيراد",
    storage: "أين تعيش ملاحظاتك؟",
    storageHint: "على هاتفك فقط، داخل التطبيق. تعمل بدون نت بعد أول فتح، ولا تُرسل لأي مكان.",
    titlePh: "العنوان", bodyPh: "اكتب هنا…", tagsPh: "وسوم، مفصولة بفاصلة",
    saved: "تم الحفظ ✓", edited: "آخر تعديل", created: "أُنشئت",
    deleteConfirm: "حذف هذه الملاحظة نهائيًا؟", deleteBtn: "حذف", cancelBtn: "إلغاء",
    deleted: "حُذفت الملاحظة", exported: "تم تصدير النسخة الاحتياطية",
    imported: "تم استيراد {n} ملاحظة", importError: "هذا الملف ليس نسخة احتياطية صالحة",
    draw: "رسم", eraser: "ممحاة", undo: "تراجع", clearDraw: "مسح الرسمة",
    pin: "تثبيت", back: "رجوع", newNote: "ملاحظة جديدة",
    version: "NG7 NOTES · v1"
  },
  fr: {
    tabNotes: "Notes", tabPinned: "Épinglées", tabSettings: "Réglages",
    search: "Rechercher dans vos notes…", all: "Tout",
    count: "{n} notes", countOne: "1 note", countZero: "Aucune note",
    emptyTitle: "Un ciel calme… pour l'instant",
    emptyBody: "Touchez + et écrivez votre première note, ou dessinez-la du doigt.",
    emptyPinnedTitle: "Rien d'épinglé",
    emptyPinnedBody: "Épinglez une note avec l'étoile, elle vivra ici.",
    noResultsTitle: "Aucun résultat",
    noResultsBody: "Essayez un autre mot ou effacez la recherche.",
    untitled: "Sans titre", drawingOnly: "Dessin",
    settings: "Réglages", language: "Langue",
    backup: "Sauvegarde",
    backupHint: "Exportez vos notes et dessins dans un seul fichier, importez-le sur n'importe quel appareil. L'import fusionne sans effacer vos notes actuelles.",
    exportBtn: "Exporter", importBtn: "Importer",
    storage: "Où vivent vos notes ?",
    storageHint: "Sur votre téléphone uniquement, dans l'app. Elles fonctionnent sans connexion après la première ouverture et ne sont envoyées nulle part.",
    titlePh: "Titre", bodyPh: "Écrivez ici…", tagsPh: "Étiquettes, séparées par des virgules",
    saved: "Enregistré ✓", edited: "Modifiée", created: "Créée",
    deleteConfirm: "Supprimer définitivement cette note ?", deleteBtn: "Supprimer", cancelBtn: "Annuler",
    deleted: "Note supprimée", exported: "Sauvegarde exportée",
    imported: "{n} notes importées", importError: "Ce fichier n'est pas une sauvegarde valide",
    draw: "Dessiner", eraser: "Gomme", undo: "Annuler", clearDraw: "Effacer le dessin",
    pin: "Épingler", back: "Retour", newNote: "Nouvelle note",
    version: "NG7 NOTES · v1"
  },
  en: {
    tabNotes: "Notes", tabPinned: "Pinned", tabSettings: "Settings",
    search: "Search your notes…", all: "All",
    count: "{n} notes", countOne: "1 note", countZero: "No notes yet",
    emptyTitle: "A quiet sky… for now",
    emptyBody: "Tap + and write your first note, or draw it with your finger.",
    emptyPinnedTitle: "Nothing pinned yet",
    emptyPinnedBody: "Pin a note with the star and it will live here.",
    noResultsTitle: "No results",
    noResultsBody: "Try another word or clear the search.",
    untitled: "Untitled", drawingOnly: "Drawing",
    settings: "Settings", language: "Language",
    backup: "Backup",
    backupHint: "Export your notes and drawings to one file, import it on any device. Import merges — it never erases your current notes.",
    exportBtn: "Export", importBtn: "Import",
    storage: "Where do your notes live?",
    storageHint: "On your phone only, inside the app. They work offline after the first open and are never sent anywhere.",
    titlePh: "Title", bodyPh: "Write here…", tagsPh: "Tags, separated by commas",
    saved: "Saved ✓", edited: "Edited", created: "Created",
    deleteConfirm: "Delete this note permanently?", deleteBtn: "Delete", cancelBtn: "Cancel",
    deleted: "Note deleted", exported: "Backup exported",
    imported: "Imported {n} notes", importError: "That file is not a valid backup",
    draw: "Draw", eraser: "Eraser", undo: "Undo", clearDraw: "Clear drawing",
    pin: "Pin", back: "Back", newNote: "New note",
    version: "NG7 NOTES · v1"
  }
};
const LOCALES = { ar: "ar", fr: "fr-FR", en: "en-GB" };
const STORE_KEY = "ng7-notes-v1";
const COLORS = ["#f2f5f9", "#e8c97a", "#8fc7ff", "#c4a6ff", "#ff9db1", "#ff9d7a", "#9aa6b5"];
const SIZES = [2.5, 5, 9];

/* ---------------- state ---------------- */
let state = { notes: [], lang: null };
const ui = { view: "notes", query: "", tag: null, editingId: null, drawOpen: false };
const brush = { color: COLORS[0], size: SIZES[1], eraser: false };
let drawHistory = [];

const $ = (s) => document.querySelector(s);
const t = (k) => (I18N[state.lang] && I18N[state.lang][k]) || I18N.en[k] || k;
const uid = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 9);
const clamp = (v, a, b) => Math.min(b, Math.max(a, v));

function sanitizeStroke(s) {
  if (!s || typeof s !== "object" || !Array.isArray(s.pts)) return null;
  const pts = [];
  for (const p of s.pts.slice(0, 4000)) {
    if (Array.isArray(p) && isFinite(p[0]) && isFinite(p[1]))
      pts.push([clamp(+p[0], -0.05, 1.05), clamp(+p[1], -0.05, 1.05)]);
  }
  if (!pts.length) return null;
  return {
    c: /^#[0-9a-f]{6}$/i.test(s.c || "") ? s.c : COLORS[0],
    w: clamp(isFinite(s.w) ? +s.w : 5, 1, 40),
    e: !!s.e,
    pts
  };
}
function sanitizeNote(n) {
  if (!n || typeof n !== "object") return null;
  const now = Date.now();
  const tags = Array.isArray(n.tags)
    ? [...new Set(n.tags.filter((x) => typeof x === "string")
        .map((x) => x.trim().slice(0, 30)).filter(Boolean))].slice(0, 12)
    : [];
  return {
    id: typeof n.id === "string" && n.id ? n.id.slice(0, 64) : uid(),
    title: typeof n.title === "string" ? n.title.slice(0, 200) : "",
    body: typeof n.body === "string" ? n.body.slice(0, 50000) : "",
    tags,
    pinned: !!n.pinned,
    created: isFinite(n.created) ? +n.created : now,
    updated: isFinite(n.updated) ? +n.updated : now,
    strokes: Array.isArray(n.strokes)
      ? n.strokes.slice(0, 600).map(sanitizeStroke).filter(Boolean) : []
  };
}
function loadState() {
  try {
    const raw = localStorage.getItem(STORE_KEY);
    if (!raw) return;
    const data = JSON.parse(raw);
    if (!data || typeof data !== "object") return;
    if (Array.isArray(data.notes))
      state.notes = data.notes.map(sanitizeNote).filter(Boolean);
    if (I18N[data.lang]) state.lang = data.lang;
  } catch (e) { /* malformed storage -> start clean, never crash */ }
}
let saveTimer = 0;
function saveNow() {
  clearTimeout(saveTimer); saveTimer = 0;
  try { localStorage.setItem(STORE_KEY, JSON.stringify(state)); } catch (e) {}
}
function scheduleSave() {
  clearTimeout(saveTimer);
  saveTimer = setTimeout(() => { saveNow(); showSaved(); }, 250);
}
function showSaved() {
  const el = $("#savedHint");
  el.textContent = t("saved");
  el.classList.add("show");
  clearTimeout(showSaved._t);
  showSaved._t = setTimeout(() => el.classList.remove("show"), 1600);
}
const noteById = (id) => state.notes.find((n) => n.id === id) || null;
const isEmptyNote = (n) =>
  !n.title.trim() && !n.body.trim() && !n.tags.length && !n.strokes.length;

function fmtDate(ts) {
  try {
    return new Intl.DateTimeFormat(LOCALES[state.lang] || "en-GB",
      { day: "numeric", month: "short", hour: "2-digit", minute: "2-digit" }).format(ts);
  } catch (e) { return new Date(ts).toLocaleString(); }
}

/* ---------------- stars background ---------------- */
const reducedMotion = () =>
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;
let starField = [];
function sizeStars() {
  const c = $("#stars"), dpr = Math.min(2, window.devicePixelRatio || 1);
  c.width = innerWidth * dpr; c.height = innerHeight * dpr;
  const count = Math.round(clamp(innerWidth * innerHeight / 11000, 60, 170));
  starField = Array.from({ length: count }, () => ({
    x: Math.random() * c.width, y: Math.random() * c.height,
    r: (Math.random() * 1.15 + 0.35) * dpr,
    a: Math.random() * 0.55 + 0.2, ph: Math.random() * Math.PI * 2,
    sp: Math.random() * 0.5 + 0.15
  }));
  drawStars(0);
}
function drawStars(now) {
  const c = $("#stars"), ctx = c.getContext("2d");
  ctx.clearRect(0, 0, c.width, c.height);
  for (const s of starField) {
    const tw = reducedMotion() ? 1 : 0.72 + 0.28 * Math.sin(now / 1000 * s.sp + s.ph);
    ctx.globalAlpha = s.a * tw;
    ctx.fillStyle = "#e8edf5";
    ctx.beginPath(); ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2); ctx.fill();
  }
  ctx.globalAlpha = 1;
}
let lastStarFrame = 0;
function starLoop(now) {
  if (!document.hidden && now - lastStarFrame > 40) { drawStars(now); lastStarFrame = now; }
  requestAnimationFrame(starLoop);
}

/* ---------------- tap star ---------------- */
const STAR_SVG = '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 1.5l2.2 7.3 7.3 2.2-7.3 2.2L12 20.5l-2.2-7.3L2.5 11l7.3-2.2z"/></svg>';
document.addEventListener("pointerdown", (ev) => {
  if (ev.target.closest("button,input,textarea,canvas,a,select,#bottomnav")) return;
  const box = $("#tapStars");
  if (box.childElementCount > 14) box.firstElementChild.remove();
  const s = document.createElement("span");
  s.className = "tap-star";
  s.innerHTML = STAR_SVG;
  s.style.left = ev.clientX + "px";
  s.style.top = ev.clientY + "px";
  box.appendChild(s);
  setTimeout(() => s.remove(), 950);
}, { passive: true });

/* ---------------- toast + confirm ---------------- */
let toastTimer = 0;
function toast(msg) {
  const el = $("#toast");
  el.textContent = msg;
  el.hidden = false;
  requestAnimationFrame(() => el.classList.add("show"));
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    el.classList.remove("show");
    setTimeout(() => { el.hidden = true; }, 280);
  }, 2600);
}
let confirmResolve = null;
function askConfirm(text, okLabel) {
  if (confirmResolve) return Promise.resolve(false);
  $("#confirmText").textContent = text;
  $("#confirmOk").textContent = okLabel;
  $("#confirmCancel").textContent = t("cancelBtn");
  $("#confirmBox").hidden = false;
  return new Promise((res) => { confirmResolve = res; });
}
function settleConfirm(v) {
  $("#confirmBox").hidden = true;
  if (confirmResolve) { confirmResolve(v); confirmResolve = null; }
}

/* ---------------- rendering ---------------- */
const PIN_SVG = '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 3.5l2.5 5.3 5.8.7-4.3 4 1.1 5.7L12 16.4l-5.1 2.8L8 13.5 3.7 9.5l5.8-.7z"/></svg>';
const PEN_SVG = '<svg viewBox="0 0 24 24" fill="none"><path d="M4 20c3-.6 4.2-1 5.2-2L19.5 7.7a2.1 2.1 0 0 0-3-3L6.2 15C5.2 16 4.6 17.2 4 20z" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/></svg>';

function visibleNotes() {
  let list = state.notes.slice();
  if (ui.view === "pinned") list = list.filter((n) => n.pinned);
  if (ui.tag) list = list.filter((n) => n.tags.includes(ui.tag));
  const q = ui.query.trim().toLowerCase();
  if (q) list = list.filter((n) =>
    (n.title + "\n" + n.body + "\n" + n.tags.join(" ")).toLowerCase().includes(q));
  list.sort((a, b) =>
    (b.pinned - a.pinned) || (b.updated - a.updated));
  return list;
}

function render() {
  const inSettings = ui.view === "settings";
  $("#view-notes").hidden = inSettings;
  $("#view-settings").hidden = !inSettings;
  $("#fab").classList.toggle("gone", inSettings || !!ui.editingId);
  document.querySelectorAll("#bottomnav button").forEach((b) =>
    b.classList.toggle("on", b.dataset.view === ui.view));
  const total = state.notes.length;
  $("#noteCount").textContent =
    total === 0 ? t("countZero") : total === 1 ? t("countOne")
    : t("count").replace("{n}", total);
  if (!inSettings) renderList();
  positionPill();
}

function renderList() {
  // tag chips from the current base set (notes / pinned)
  const base = ui.view === "pinned"
    ? state.notes.filter((n) => n.pinned) : state.notes;
  const tags = [...new Set(base.flatMap((n) => n.tags))].sort();
  if (ui.tag && !tags.includes(ui.tag)) ui.tag = null;
  const chips = $("#tagChips");
  chips.hidden = !tags.length;
  chips.textContent = "";
  if (tags.length) {
    const mk = (label, val) => {
      const b = document.createElement("button");
      b.className = "chip" + (ui.tag === val ? " on" : "");
      b.textContent = label;
      b.addEventListener("click", () => { ui.tag = val; renderList(); });
      chips.appendChild(b);
    };
    mk(t("all"), null);
    tags.forEach((tag) => mk("#" + tag, tag));
  }

  const list = visibleNotes();
  const box = $("#notesList");
  box.textContent = "";
  for (const n of list) box.appendChild(noteCard(n));

  const empty = $("#emptyState");
  empty.hidden = list.length > 0;
  if (!list.length) {
    const searching = !!ui.query.trim() || !!ui.tag;
    const title = searching ? t("noResultsTitle")
      : ui.view === "pinned" ? t("emptyPinnedTitle") : t("emptyTitle");
    const body = searching ? t("noResultsBody")
      : ui.view === "pinned" ? t("emptyPinnedBody") : t("emptyBody");
    empty.textContent = "";
    const star = document.createElement("div");
    star.className = "empty-star"; star.innerHTML = STAR_SVG;
    const h = document.createElement("h3"); h.textContent = title;
    const p = document.createElement("p"); p.textContent = body;
    empty.append(star, h, p);
  }
}

function noteCard(n) {
  const card = document.createElement("button");
  card.className = "note-card glass";
  card.dataset.id = n.id;
  if (n.pinned) {
    const badge = document.createElement("span");
    badge.className = "pin-badge"; badge.innerHTML = PIN_SVG;
    card.appendChild(badge);
  }
  const h = document.createElement("h3");
  h.textContent = n.title.trim() || t("untitled");
  card.appendChild(h);
  const preview = n.body.trim() || (n.strokes.length ? t("drawingOnly") : "");
  if (preview) {
    const p = document.createElement("p");
    p.textContent = preview;
    card.appendChild(p);
  }
  const meta = document.createElement("div");
  meta.className = "meta";
  const date = document.createElement("span");
  date.textContent = fmtDate(n.updated);
  meta.appendChild(date);
  if (n.strokes.length) {
    const d = document.createElement("span");
    d.className = "draw-badge"; d.innerHTML = PEN_SVG;
    meta.appendChild(d);
  }
  n.tags.slice(0, 2).forEach((tag) => {
    const s = document.createElement("span");
    s.className = "tag-mini"; s.textContent = "#" + tag;
    meta.appendChild(s);
  });
  card.appendChild(meta);
  card.addEventListener("click", () => openEditor(n.id));
  return card;
}

function applyLang() {
  document.documentElement.lang = state.lang;
  document.documentElement.dir = state.lang === "ar" ? "rtl" : "ltr";
  document.title = "NG7 NOTES";
  document.querySelectorAll("[data-i18n]").forEach((el) =>
    { el.textContent = t(el.dataset.i18n); });
  $("#searchInput").placeholder = t("search");
  $("#settingsTitle").textContent = t("settings");
  $("#langLabel").textContent = t("language");
  $("#backupLabel").textContent = t("backup");
  $("#backupHint").textContent = t("backupHint");
  $("#exportBtn").textContent = t("exportBtn");
  $("#importBtn").textContent = t("importBtn");
  $("#storageLabel").textContent = t("storage");
  $("#storageHint").textContent = t("storageHint");
  $("#versionLine").textContent = t("version");
  $("#noteTitle").placeholder = t("titlePh");
  $("#noteBody").placeholder = t("bodyPh");
  $("#noteTags").placeholder = t("tagsPh");
  $("#fab").setAttribute("aria-label", t("newNote"));
  $("#editorBack").setAttribute("aria-label", t("back"));
  $("#editorPin").setAttribute("aria-label", t("pin"));
  $("#editorDrawToggle").setAttribute("aria-label", t("draw"));
  $("#editorDelete").setAttribute("aria-label", t("deleteBtn"));
  $("#eraserBtn").setAttribute("aria-label", t("eraser"));
  $("#undoBtn").setAttribute("aria-label", t("undo"));
  $("#clearDrawBtn").setAttribute("aria-label", t("clearDraw"));
  document.querySelectorAll("#langRow button").forEach((b) =>
    b.classList.toggle("on", b.dataset.lang === state.lang));
  render();
}

/* ---------------- editor ---------------- */
let editorCloseTimer = 0;
function openEditor(id) {
  let n = id ? noteById(id) : null;
  if (!n) {
    n = sanitizeNote({ id: uid(), created: Date.now(), updated: Date.now() });
    state.notes.unshift(n);
    saveNow();
  }
  ui.editingId = n.id;
  drawHistory = [];
  $("#noteTitle").value = n.title;
  $("#noteBody").value = n.body;
  $("#noteTags").value = n.tags.join(", ");
  $("#editorMeta").textContent =
    t("edited") + " " + fmtDate(n.updated) + " · " + t("created") + " " + fmtDate(n.created);
  syncPinBtn(n);
  setDrawOpen(n.strokes.length > 0);
  const ed = $("#editor");
  clearTimeout(editorCloseTimer);
  ed.hidden = false;
  document.body.style.overflow = "hidden";
  $("#fab").classList.add("gone");
  requestAnimationFrame(() => {
    ed.classList.add("open");
    if (ui.drawOpen) fitCanvas();
  });
}
function closeEditor() {
  const n = noteById(ui.editingId);
  if (n && isEmptyNote(n)) state.notes = state.notes.filter((x) => x.id !== n.id);
  ui.editingId = null;
  saveNow();
  const ed = $("#editor");
  ed.classList.remove("open");
  document.body.style.overflow = "";
  clearTimeout(editorCloseTimer);
  editorCloseTimer = setTimeout(() => { ed.hidden = true; }, 290);
  render();
}
function syncPinBtn(n) {
  const b = $("#editorPin");
  b.classList.toggle("on", n.pinned);
  b.setAttribute("aria-pressed", String(n.pinned));
}
function touchNote() {
  const n = noteById(ui.editingId);
  if (!n) return null;
  n.updated = Date.now();
  scheduleSave();
  return n;
}
function setDrawOpen(open) {
  ui.drawOpen = open;
  $("#drawSection").hidden = !open;
  $("#editor").classList.toggle("drawing", open);
  const b = $("#editorDrawToggle");
  b.classList.toggle("on", open);
  b.setAttribute("aria-pressed", String(open));
  if (open) requestAnimationFrame(fitCanvas);
}

/* ---------------- drawing ---------------- */
function buildBrush() {
  const colors = $("#colorRow");
  COLORS.forEach((c) => {
    const b = document.createElement("button");
    b.className = "swatch" + (c === brush.color && !brush.eraser ? " on" : "");
    b.style.background = c;
    b.dataset.color = c;
    b.setAttribute("aria-label", c);
    b.addEventListener("click", () => {
      brush.color = c; brush.eraser = false; syncBrush();
    });
    colors.appendChild(b);
  });
  const sizes = $("#sizeRow");
  SIZES.forEach((s) => {
    const b = document.createElement("button");
    b.className = "size-btn" + (s === brush.size ? " on" : "");
    b.dataset.size = s;
    const dot = document.createElement("i");
    const px = Math.round(s * 1.7);
    dot.style.width = px + "px"; dot.style.height = px + "px";
    b.appendChild(dot);
    b.addEventListener("click", () => { brush.size = s; syncBrush(); });
    sizes.appendChild(b);
  });
}
function syncBrush() {
  document.querySelectorAll(".swatch").forEach((b) =>
    b.classList.toggle("on", !brush.eraser && b.dataset.color === brush.color));
  document.querySelectorAll(".size-btn").forEach((b) =>
    b.classList.toggle("on", +b.dataset.size === brush.size));
  const e = $("#eraserBtn");
  e.classList.toggle("on", brush.eraser);
  e.setAttribute("aria-pressed", String(brush.eraser));
}
function fitCanvas() {
  const c = $("#drawCanvas");
  if (!c.clientWidth) return;
  const dpr = Math.min(2, window.devicePixelRatio || 1);
  c.width = Math.round(c.clientWidth * dpr);
  c.height = Math.round(c.clientHeight * dpr);
  redrawCanvas();
}
function strokePath(ctx, s, w, h) {
  const scale = w / 400;
  ctx.save();
  ctx.globalCompositeOperation = s.e ? "destination-out" : "source-over";
  ctx.strokeStyle = s.c;
  ctx.fillStyle = s.c;
  ctx.lineWidth = s.w * scale * (s.e ? 3.2 : 1);
  ctx.lineCap = "round"; ctx.lineJoin = "round";
  if (s.pts.length === 1) {
    ctx.beginPath();
    ctx.arc(s.pts[0][0] * w, s.pts[0][1] * h, ctx.lineWidth / 2, 0, Math.PI * 2);
    ctx.fill();
  } else {
    ctx.beginPath();
    ctx.moveTo(s.pts[0][0] * w, s.pts[0][1] * h);
    for (let i = 1; i < s.pts.length; i++)
      ctx.lineTo(s.pts[i][0] * w, s.pts[i][1] * h);
    ctx.stroke();
  }
  ctx.restore();
}
function redrawCanvas() {
  const c = $("#drawCanvas"), n = noteById(ui.editingId);
  if (!c.width) return;
  const ctx = c.getContext("2d");
  ctx.clearRect(0, 0, c.width, c.height);
  if (n) n.strokes.forEach((s) => strokePath(ctx, s, c.width, c.height));
}
let activeStroke = null;
function canvasPoint(ev) {
  const r = $("#drawCanvas").getBoundingClientRect();
  return [clamp((ev.clientX - r.left) / r.width, 0, 1),
          clamp((ev.clientY - r.top) / r.height, 0, 1)];
}
function pushHistory(n) {
  drawHistory.push(JSON.stringify(n.strokes));
  if (drawHistory.length > 40) drawHistory.shift();
}
function bindCanvas() {
  const c = $("#drawCanvas");
  c.addEventListener("pointerdown", (ev) => {
    const n = noteById(ui.editingId);
    if (!n || activeStroke) return;
    ev.preventDefault();
    try { c.setPointerCapture(ev.pointerId); } catch (e) {}
    pushHistory(n);
    activeStroke = {
      c: brush.color, w: brush.size, e: brush.eraser,
      pts: [canvasPoint(ev)], id: ev.pointerId
    };
    n.strokes.push(activeStroke);
    strokePath(c.getContext("2d"), activeStroke, c.width, c.height);
  });
  c.addEventListener("pointermove", (ev) => {
    if (!activeStroke || ev.pointerId !== activeStroke.id) return;
    const p = canvasPoint(ev);
    const last = activeStroke.pts[activeStroke.pts.length - 1];
    if (Math.hypot(p[0] - last[0], p[1] - last[1]) < 0.0025) return;
    activeStroke.pts.push(p);
    if (activeStroke.pts.length > 4000) return;
    const seg = { ...activeStroke, pts: [last, p] };
    strokePath(c.getContext("2d"), seg, c.width, c.height);
  });
  const end = (ev) => {
    if (!activeStroke || ev.pointerId !== activeStroke.id) return;
    const { id, ...stroke } = activeStroke;
    const n = noteById(ui.editingId);
    if (n) {
      const i = n.strokes.indexOf(activeStroke);
      if (i >= 0) n.strokes[i] = stroke;
    }
    activeStroke = null;
    redrawCanvas();
    touchNote();
  };
  c.addEventListener("pointerup", end);
  c.addEventListener("pointercancel", end);
}

/* ---------------- finger-draggable bottom pill ----------------
   Adapted from NG7 FITNESS attachPillDrag: press anywhere on the bar and the
   pill glides under the finger; dragging tracks 1:1 synchronously; release
   settles directly (no rebound) on the nearest tab and opens it. Geometry is
   physical (offsetLeft), so RTL and LTR both work. */
let navDrag = null, suppressNavClickUntil = 0;
function movePill(pill, btn) {
  if (!pill || !btn) return;
  pill.style.width = btn.offsetWidth + "px";
  pill.style.transform = "translateX(" + btn.offsetLeft + "px)";
  pill._geo = { x: btn.offsetLeft, w: btn.offsetWidth };
}
function positionPill() {
  const nav = $("#bottomnav");
  if (navDrag) return;
  requestAnimationFrame(() =>
    movePill(nav.querySelector(".nav-pill"), nav.querySelector("button.on")));
}
function paintDrag(d) {
  d.pill.style.transform = "translateX(" + d.currentX + "px)";
  d.pill._geo = { x: d.currentX, w: d.width };
}
function bindPillDrag() {
  const box = $("#bottomnav");
  box.addEventListener("pointerdown", (ev) => {
    if (navDrag || ev.isPrimary === false) return;
    if (ev.pointerType === "mouse" && ev.button !== 0) return;
    const pill = box.querySelector(".nav-pill");
    const buttons = [...box.querySelectorAll("button")];
    if (!pill || !buttons.length) return;
    const geo = buttons.map((b) => ({
      view: b.dataset.view, x: b.offsetLeft, w: b.offsetWidth,
      center: b.offsetLeft + b.offsetWidth / 2
    }));
    const activeIndex = Math.max(0, buttons.findIndex((b) => b.classList.contains("on")));
    const width = pill.offsetWidth || geo[activeIndex].w;
    const rect = box.getBoundingClientRect();
    const lo = Math.min(...geo.map((g) => g.x));
    const hi = Math.max(...geo.map((g) => g.x));
    const fingerX = (x) => clamp(x - width / 2, lo, hi);
    navDrag = {
      id: ev.pointerId, pill, buttons, geo, activeIndex, width, fingerX,
      rectLeft: rect.left, startClientX: ev.clientX,
      targetX: fingerX(ev.clientX - rect.left),
      currentX: pill._geo ? pill._geo.x : geo[activeIndex].x,
      moved: false, raf: 0
    };
    const d = navDrag;
    pill.style.width = width + "px";
    box.classList.add("dragging");
    markNear(d);
    const btn = ev.target.closest ? ev.target.closest("button") : null;
    try { (btn || box).setPointerCapture(ev.pointerId); } catch (e) {}
    const glide = () => {
      d.raf = 0;
      if (navDrag !== d || d.moved) return;
      d.currentX += (d.targetX - d.currentX) * (reducedMotion() ? 1 : 0.38);
      if (Math.abs(d.targetX - d.currentX) < 0.5) d.currentX = d.targetX;
      paintDrag(d);
      if (d.currentX !== d.targetX) d.raf = requestAnimationFrame(glide);
    };
    glide();
  });
  const markNear = (d) => {
    const center = d.targetX + d.width / 2;
    let near = 0, best = Infinity;
    d.geo.forEach((g, i) => {
      const dist = Math.abs(g.center - center);
      if (dist < best) { best = dist; near = i; }
    });
    d.near = near;
    d.buttons.forEach((b, i) => b.classList.toggle("drag-near", i === near));
  };
  box.addEventListener("pointermove", (ev) => {
    const d = navDrag;
    if (!d || ev.pointerId !== d.id) return;
    if (!d.moved && Math.abs(ev.clientX - d.startClientX) < 3) return;
    d.moved = true;
    ev.preventDefault();
    d.targetX = d.fingerX(ev.clientX - d.rectLeft);
    d.currentX = d.targetX; /* glued to the finger, painted synchronously */
    paintDrag(d);
    markNear(d);
  });
  const finish = (ev, cancelled) => {
    const d = navDrag;
    if (!d || ev.pointerId !== d.id) return;
    navDrag = null;
    if (d.raf) cancelAnimationFrame(d.raf);
    box.classList.remove("dragging");
    d.buttons.forEach((b) => b.classList.remove("drag-near"));
    if (cancelled) {
      if (d.moved) suppressNavClickUntil = Date.now() + 400;
      movePill(d.pill, d.buttons[d.activeIndex]);
      return;
    }
    if (!d.moved) {
      /* plain tap: the click handler navigates; settle back if same tab */
      const btn = ev.target.closest ? ev.target.closest("button") : null;
      if (!btn || btn.dataset.view === d.geo[d.activeIndex].view)
        movePill(d.pill, d.buttons[d.activeIndex]);
      return;
    }
    suppressNavClickUntil = Date.now() + 400;
    movePill(d.pill, d.buttons[d.near]);
    goView(d.geo[d.near].view);
  };
  box.addEventListener("pointerup", (ev) => finish(ev, false));
  box.addEventListener("pointercancel", (ev) => finish(ev, true));
  box.addEventListener("click", (ev) => {
    const btn = ev.target.closest("button");
    if (!btn || Date.now() < suppressNavClickUntil) return;
    goView(btn.dataset.view);
  });
}
function goView(view) {
  if (ui.view === view) { positionPill(); return; }
  ui.view = view;
  render();
}

/* ---------------- backup ---------------- */
function exportBackup() {
  const payload = {
    app: "ng7-notes", version: 1, exportedAt: new Date().toISOString(),
    notes: state.notes
  };
  const blob = new Blob([JSON.stringify(payload, null, 2)],
    { type: "application/json" });
  const a = document.createElement("a");
  a.href = URL.createObjectURL(blob);
  a.download = "ng7-notes-backup-" + new Date().toISOString().slice(0, 10) + ".json";
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(a.href), 4000);
  toast(t("exported"));
}
function importBackup(file) {
  if (!file) return;
  const reader = new FileReader();
  reader.onload = () => {
    try {
      const data = JSON.parse(String(reader.result));
      const raw = Array.isArray(data) ? data
        : data && Array.isArray(data.notes) ? data.notes : null;
      if (!raw) throw new Error("bad backup");
      const incoming = raw.map(sanitizeNote).filter(Boolean);
      if (!incoming.length && raw.length) throw new Error("bad backup");
      let changed = 0;
      for (const n of incoming) {
        const i = state.notes.findIndex((x) => x.id === n.id);
        if (i < 0) { state.notes.push(n); changed++; }
        else if (n.updated > state.notes[i].updated) {
          state.notes[i] = n; changed++;
        }
      }
      saveNow();
      render();
      toast(t("imported").replace("{n}", changed));
    } catch (e) {
      toast(t("importError"));
    }
  };
  reader.onerror = () => toast(t("importError"));
  reader.readAsText(file);
}

/* ---------------- events ---------------- */
function bindEvents() {
  $("#fab").addEventListener("click", () => openEditor(null));
  $("#searchInput").addEventListener("input", (ev) => {
    ui.query = ev.target.value;
    $("#searchClear").hidden = !ui.query;
    renderList();
  });
  $("#searchClear").addEventListener("click", () => {
    ui.query = "";
    $("#searchInput").value = "";
    $("#searchClear").hidden = true;
    renderList();
  });
  $("#langRow").addEventListener("click", (ev) => {
    const b = ev.target.closest("button[data-lang]");
    if (!b || b.dataset.lang === state.lang) return;
    state.lang = b.dataset.lang;
    saveNow();
    applyLang();
  });
  $("#exportBtn").addEventListener("click", exportBackup);
  $("#importBtn").addEventListener("click", () => $("#importFile").click());
  $("#importFile").addEventListener("change", (ev) => {
    importBackup(ev.target.files[0]);
    ev.target.value = "";
  });

  $("#editorBack").addEventListener("click", closeEditor);
  $("#noteTitle").addEventListener("input", (ev) => {
    const n = touchNote(); if (n) n.title = ev.target.value;
  });
  $("#noteBody").addEventListener("input", (ev) => {
    const n = touchNote(); if (n) n.body = ev.target.value;
  });
  $("#noteTags").addEventListener("input", (ev) => {
    const n = touchNote(); if (!n) return;
    n.tags = [...new Set(ev.target.value.split(/[,،]/)
      .map((x) => x.trim().slice(0, 30)).filter(Boolean))].slice(0, 12);
  });
  $("#editorPin").addEventListener("click", () => {
    const n = touchNote(); if (!n) return;
    n.pinned = !n.pinned;
    syncPinBtn(n);
    saveNow();
    showSaved();
  });
  $("#editorDrawToggle").addEventListener("click", () => setDrawOpen(!ui.drawOpen));
  $("#editorDelete").addEventListener("click", async () => {
    const id = ui.editingId;
    if (!id) return;
    const ok = await askConfirm(t("deleteConfirm"), t("deleteBtn"));
    if (!ok || ui.editingId !== id) return;
    state.notes = state.notes.filter((n) => n.id !== id);
    saveNow();
    closeEditor();
    toast(t("deleted"));
  });
  $("#eraserBtn").addEventListener("click", () => {
    brush.eraser = !brush.eraser; syncBrush();
  });
  $("#undoBtn").addEventListener("click", () => {
    const n = noteById(ui.editingId);
    if (!n || !drawHistory.length) return;
    try { n.strokes = JSON.parse(drawHistory.pop()).map(sanitizeStroke).filter(Boolean); }
    catch (e) { return; }
    redrawCanvas();
    touchNote();
  });
  $("#clearDrawBtn").addEventListener("click", () => {
    const n = noteById(ui.editingId);
    if (!n || !n.strokes.length) return;
    pushHistory(n); /* clear is undoable */
    n.strokes = [];
    redrawCanvas();
    touchNote();
  });
  $("#confirmOk").addEventListener("click", () => settleConfirm(true));
  $("#confirmCancel").addEventListener("click", () => settleConfirm(false));
  $("#confirmBox").addEventListener("click", (ev) => {
    if (ev.target.id === "confirmBox") settleConfirm(false);
  });
  document.addEventListener("keydown", (ev) => {
    if (ev.key !== "Escape") return;
    if (confirmResolve) settleConfirm(false);
    else if (ui.editingId) closeEditor();
  });

  let resizeTick = 0;
  window.addEventListener("resize", () => {
    clearTimeout(resizeTick);
    resizeTick = setTimeout(() => {
      sizeStars(); positionPill();
      if (ui.editingId && ui.drawOpen) fitCanvas();
    }, 140);
  });
  document.addEventListener("visibilitychange", () => {
    if (document.hidden) saveNow();
  });
  window.addEventListener("beforeunload", saveNow);
}

/* ---------------- init ---------------- */
loadState();
if (!state.lang) {
  const dev = (navigator.language || "en").slice(0, 2).toLowerCase();
  state.lang = I18N[dev] ? dev : "en";
}
buildBrush();
bindCanvas();
bindEvents();
bindPillDrag();
applyLang();
sizeStars();
requestAnimationFrame(starLoop);
if ("serviceWorker" in navigator && /^https?:$/.test(location.protocol)) {
  window.addEventListener("load", () =>
    navigator.serviceWorker.register("sw.js").catch(() => {}));
}
/* small handle for automated QA */
window.NG7Notes = { get state() { return state; }, ui, openEditor, closeEditor, goView };
