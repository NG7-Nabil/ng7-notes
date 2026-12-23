"use strict";
/* NG7 NOTES v2 — write, draw, record, everything stays on the device. */
const I18N = {
  ar: {
    tabNotes: "ملاحظاتي",
    tabPinned: "المثبتة",
    tabSettings: "الإعدادات",
    search: "ابحث في ملاحظاتك…",
    all: "الكل",
    count: "{n} ملاحظة",
    countOne: "ملاحظة واحدة",
    countZero: "لا ملاحظات بعد",
    emptyTitle: "سماء هادئة… حتى الآن",
    emptyBody: "اضغط + واكتب أول ملاحظة، أو ارسمها بإصبعك. اضغط مطوّلًا على + للقوالب.",
    emptyPinnedTitle: "لا شيء مثبّت بعد",
    emptyPinnedBody: "ثبّت ملاحظة بالنجمة وستسكن هنا دائمًا.",
    emptyArchiveTitle: "الأرشيف فارغ",
    emptyArchiveBody: "الملاحظات المؤرشفة تنام هنا بهدوء.",
    emptyTrashTitle: "المهملات فارغة",
    emptyTrashBody: "المحذوف ينتظر هنا قبل الوداع النهائي.",
    noResultsTitle: "لا نتائج",
    noResultsBody: "جرّب كلمة أخرى أو امسح البحث.",
    untitled: "بدون عنوان",
    drawingOnly: "رسمة",
    settings: "الإعدادات",
    language: "اللغة",
    backup: "النسخة الاحتياطية",
    backupHint: "صدّر كل شيء في ملف واحد، واستورده على أي جهاز. الاستيراد يدمج ولا يمسح ملاحظاتك.",
    exportBtn: "تصدير",
    importBtn: "استيراد",
    storage: "أين تعيش ملاحظاتك؟",
    storageHint: "على هاتفك فقط، داخل التطبيق. تعمل بدون نت بعد أول فتح، ولا تُرسل لأي مكان.",
    titlePh: "العنوان",
    bodyPh: "اكتب هنا… جرّب [[عنوان ملاحظة]] للربط",
    tagsPh: "وسوم، مفصولة بفاصلة",
    saved: "تم الحفظ ✓",
    edited: "آخر تعديل",
    created: "أُنشئت",
    deleteConfirm: "حذف نهائي؟ لا يمكن التراجع.",
    deleteBtn: "حذف",
    cancelBtn: "إلغاء",
    okBtn: "حسنًا",
    deleted: "نُقلت إلى المهملات",
    permDeleted: "حُذفت نهائيًا",
    archived: "أُرشفت الملاحظة",
    unarchived: "خرجت من الأرشيف",
    restored: "استُعيدت الملاحظة",
    undo: "تراجع",
    exported: "تم تصدير النسخة الاحتياطية",
    imported: "تم استيراد {n} ملاحظة",
    importError: "هذا الملف ليس نسخة احتياطية صالحة",
    draw: "رسم",
    eraser: "ممحاة",
    clearDraw: "مسح الرسمة",
    highlighter: "قلم تمييز",
    pin: "تثبيت",
    back: "رجوع",
    newNote: "ملاحظة جديدة",
    archive: "الأرشيف",
    trash: "المهملات",
    sortEdited: "الأحدث تعديلًا",
    sortCreated: "الأحدث إنشاءً",
    sortTitle: "حسب العنوان",
    gridView: "شبكة",
    listView: "قائمة",
    fDrawing: "✎ رسم",
    fPhoto: "▣ صورة",
    fCheck: "✓ قائمة",
    fReminder: "🔔 تذكير",
    fLocked: "🔒 مقفلة",
    checklist: "قائمة مهام",
    checkPh: "مهمة جديدة…",
    addBtn: "إضافة",
    photo: "صورة",
    photos: "الصور",
    audio: "تسجيلات صوتية",
    record: "تسجيل",
    stopRec: "إيقاف",
    dictate: "إملاء",
    reminder: "تذكير",
    reminderAt: "تذكير في",
    reminderSave: "حفظ التذكير",
    reminderClear: "إزالة",
    reminderSet: "تم ضبط التذكير 🔔",
    reminderDue: "حان وقت ملاحظتك",
    notifLabel: "إشعارات التذكير",
    notifHint: "اسمح بالإشعارات لتصلك التذكيرات. ملاحظة صادقة: تطبيق ويب لا يضمن التذكير وهو مغلق تمامًا؛ يصلك أكيدًا عند فتح التطبيق.",
    notifBtn: "تفعيل الإشعارات",
    notifOn: "الإشعارات مفعّلة ✓",
    notifOff: "الإشعارات غير مفعّلة",
    notifDenied: "الإشعارات مرفوضة من المتصفح",
    notifUnsupported: "هذا المتصفح لا يدعم الإشعارات",
    more: "المزيد",
    duplicate: "تكرار الملاحظة",
    duplicated: "تم تكرار الملاحظة",
    share: "مشاركة",
    copied: "نُسخت إلى الحافظة ✓",
    exportMd: "تصدير Markdown",
    exportTxt: "تصدير نص",
    printBtn: "طباعة / PDF",
    archiveBtn: "أرشفة",
    unarchiveBtn: "إخراج من الأرشيف",
    restoreBtn: "استعادة",
    permDeleteBtn: "حذف نهائي",
    inTrash: "هذه الملاحظة في المهملات",
    inArchive: "هذه الملاحظة في الأرشيف",
    colorLabel: "لون الزجاج",
    preview: "معاينة",
    editBtn: "تحرير",
    words: "{w} كلمة · {c} حرف",
    backlinks: "ملاحظات تربط هنا",
    lockedNote: "ملاحظة مقفلة",
    lockBtn: "قفل برقم سري",
    unlockBtn: "فتح القفل",
    removePin: "إزالة الرقم السري",
    pinRemoved: "أُزيل القفل",
    pinSetTitle: "اختر رقمًا سريًا من 4 أرقام",
    pinEnterTitle: "أدخل الرقم السري",
    pinHint: "يُحفظ الرقم مشفّرًا على هاتفك فقط. لا تنسه — لا توجد استعادة.",
    pinWrong: "رقم غير صحيح",
    pinShort: "أدخل 4 أرقام",
    pinSet: "تم قفل الملاحظة 🔒",
    pinOk: "فُتح القفل ✓",
    templates: "قوالب سريعة",
    tplBlank: "ملاحظة فارغة",
    tplCheck: "قائمة مهام",
    tplJournal: "يوميات اليوم",
    tplIdea: "فكرة",
    journalTitle: "يوميات",
    ideaTitle: "فكرة: ",
    ideaBody: "الفكرة:\n\nلماذا:\n\nأول خطوة:",
    journalBody: "اليوم:\n\nأهم شي:\n\nغدًا:",
    quota: "مساحة التخزين ممتلئة — لم يُحفظ هذا، لكن ملاحظتك بأمان",
    photoError: "لم تُضف الصورة",
    micDenied: "لا إذن للميكروفون",
    recUnsupported: "التسجيل غير مدعوم هنا",
    dictUnsupported: "الإملاء غير مدعوم في هذا المتصفح",
    listening: "أستمع… تكلم",
    installLabel: "تثبيت التطبيق",
    installHint: "ثبّت NG7 NOTES على شاشتك الرئيسية لفتح أسرع وتجربة كاملة بدون نت.",
    installBtn: "تثبيت",
    installed: "مثبّت على جهازك ✓",
    usage: "المساحة المستخدمة: {s}",
    counts: "{n} ملاحظة · {a} مؤرشفة · {t} في المهملات",
    motionLabel: "حركة النجوم",
    motionCalm: "هادئة",
    motionDynamic: "حية",
    motionCinematic: "سينمائية",
    idleLabel: "ساعة الخمول الزجاجية",
    idleHint: "بعد دقيقة خمول على القائمة، تجتمع النجوم حول ساعة زجاجية. لمسة واحدة تخرج.",
    on: "تشغيل",
    off: "إيقاف",
    soundLabel: "صوت قطرة الماء",
    soundHint: "صوت خفيف عند اللمس. مطفي افتراضيًا.",
    discovery: "النجوم المخفية: {n}/6",
    discoveryHint: "ست نجوم مخفية في سماء التطبيق… المس الأماكن الفارغة وابحث عنها.",
    starFound: "وجدت نجمة مخفية ✦ {n}/6",
    allStars: "وجدت كل النجوم المخفية ✦✦✦",
    closeBtn: "إغلاق",
    version: "NG7 NOTES · v2"
  },
  fr: {
    tabNotes: "Notes",
    tabPinned: "Épinglées",
    tabSettings: "Réglages",
    search: "Rechercher dans vos notes…",
    all: "Tout",
    count: "{n} notes",
    countOne: "1 note",
    countZero: "Aucune note",
    emptyTitle: "Un ciel calme… pour l'instant",
    emptyBody: "Touchez + et écrivez votre première note, ou dessinez-la. Appui long sur + pour les modèles.",
    emptyPinnedTitle: "Rien d'épinglé",
    emptyPinnedBody: "Épinglez une note avec l'étoile, elle vivra ici.",
    emptyArchiveTitle: "Archives vides",
    emptyArchiveBody: "Les notes archivées dorment ici tranquillement.",
    emptyTrashTitle: "Corbeille vide",
    emptyTrashBody: "Les notes supprimées attendent ici avant l'adieu final.",
    noResultsTitle: "Aucun résultat",
    noResultsBody: "Essayez un autre mot ou effacez la recherche.",
    untitled: "Sans titre",
    drawingOnly: "Dessin",
    settings: "Réglages",
    language: "Langue",
    backup: "Sauvegarde",
    backupHint: "Exportez tout dans un seul fichier, importez-le partout. L'import fusionne sans effacer.",
    exportBtn: "Exporter",
    importBtn: "Importer",
    storage: "Où vivent vos notes ?",
    storageHint: "Sur votre téléphone uniquement. Sans connexion après la première ouverture, jamais envoyées.",
    titlePh: "Titre",
    bodyPh: "Écrivez ici… Essayez [[Titre]] pour lier",
    tagsPh: "Étiquettes, séparées par des virgules",
    saved: "Enregistré ✓",
    edited: "Modifiée",
    created: "Créée",
    deleteConfirm: "Suppression définitive ? Irréversible.",
    deleteBtn: "Supprimer",
    cancelBtn: "Annuler",
    okBtn: "OK",
    deleted: "Déplacée dans la corbeille",
    permDeleted: "Supprimée définitivement",
    archived: "Note archivée",
    unarchived: "Désarchivée",
    restored: "Note restaurée",
    undo: "Annuler",
    exported: "Sauvegarde exportée",
    imported: "{n} notes importées",
    importError: "Ce fichier n'est pas une sauvegarde valide",
    draw: "Dessiner",
    eraser: "Gomme",
    clearDraw: "Effacer le dessin",
    highlighter: "Surligneur",
    pin: "Épingler",
    back: "Retour",
    newNote: "Nouvelle note",
    archive: "Archives",
    trash: "Corbeille",
    sortEdited: "Modifiées récemment",
    sortCreated: "Créées récemment",
    sortTitle: "Par titre",
    gridView: "Grille",
    listView: "Liste",
    fDrawing: "✎ Dessin",
    fPhoto: "▣ Photo",
    fCheck: "✓ Liste",
    fReminder: "🔔 Rappel",
    fLocked: "🔒 Verrouillée",
    checklist: "Liste de tâches",
    checkPh: "Nouvelle tâche…",
    addBtn: "Ajouter",
    photo: "Photo",
    photos: "Photos",
    audio: "Enregistrements",
    record: "Enregistrer",
    stopRec: "Arrêter",
    dictate: "Dictée",
    reminder: "Rappel",
    reminderAt: "Rappel le",
    reminderSave: "Enregistrer le rappel",
    reminderClear: "Retirer",
    reminderSet: "Rappel défini 🔔",
    reminderDue: "C'est l'heure de votre note",
    notifLabel: "Notifications de rappel",
    notifHint: "Autorisez les notifications pour les rappels. Honnêtement : une app web ne garantit pas le rappel fermée ; il arrive à l'ouverture.",
    notifBtn: "Activer les notifications",
    notifOn: "Notifications activées ✓",
    notifOff: "Notifications désactivées",
    notifDenied: "Notifications refusées par le navigateur",
    notifUnsupported: "Notifications non prises en charge",
    more: "Plus",
    duplicate: "Dupliquer",
    duplicated: "Note dupliquée",
    share: "Partager",
    copied: "Copié dans le presse-papiers ✓",
    exportMd: "Exporter en Markdown",
    exportTxt: "Exporter en texte",
    printBtn: "Imprimer / PDF",
    archiveBtn: "Archiver",
    unarchiveBtn: "Désarchiver",
    restoreBtn: "Restaurer",
    permDeleteBtn: "Supprimer définitivement",
    inTrash: "Cette note est dans la corbeille",
    inArchive: "Cette note est archivée",
    colorLabel: "Couleur du verre",
    preview: "Aperçu",
    editBtn: "Éditer",
    words: "{w} mots · {c} caractères",
    backlinks: "Notes qui lient ici",
    lockedNote: "Note verrouillée",
    lockBtn: "Verrouiller (code PIN)",
    unlockBtn: "Déverrouiller",
    removePin: "Retirer le code PIN",
    pinRemoved: "Verrou retiré",
    pinSetTitle: "Choisissez un code à 4 chiffres",
    pinEnterTitle: "Entrez le code PIN",
    pinHint: "Le code est haché sur votre téléphone. Ne l'oubliez pas — aucune récupération.",
    pinWrong: "Code incorrect",
    pinShort: "Entrez 4 chiffres",
    pinSet: "Note verrouillée 🔒",
    pinOk: "Déverrouillée ✓",
    templates: "Modèles rapides",
    tplBlank: "Note vierge",
    tplCheck: "Liste de tâches",
    tplJournal: "Journal du jour",
    tplIdea: "Idée",
    journalTitle: "Journal",
    ideaTitle: "Idée : ",
    ideaBody: "L'idée :\n\nPourquoi :\n\nPremier pas :",
    journalBody: "Aujourd'hui :\n\nL'essentiel :\n\nDemain :",
    quota: "Stockage plein — non enregistré, mais votre note est en sécurité",
    photoError: "Photo non ajoutée",
    micDenied: "Micro non autorisé",
    recUnsupported: "Enregistrement non pris en charge",
    dictUnsupported: "Dictée non prise en charge ici",
    listening: "J'écoute… parlez",
    installLabel: "Installer l'app",
    installHint: "Installez NG7 NOTES sur l'écran d'accueil, plus rapide et hors ligne.",
    installBtn: "Installer",
    installed: "Installée sur votre appareil ✓",
    usage: "Espace utilisé : {s}",
    counts: "{n} notes · {a} archivées · {t} corbeille",
    motionLabel: "Mouvement des étoiles",
    motionCalm: "Calme",
    motionDynamic: "Dynamique",
    motionCinematic: "Cinématique",
    idleLabel: "Horloge de veille",
    idleHint: "Après une minute d'inactivité, les étoiles entourent une horloge de verre. Touchez pour sortir.",
    on: "Activé",
    off: "Désactivé",
    soundLabel: "Son de goutte",
    soundHint: "Un son doux au toucher. Désactivé par défaut.",
    discovery: "Étoiles cachées : {n}/6",
    discoveryHint: "Six étoiles cachées dans le ciel de l'app… touchez les espaces vides.",
    starFound: "Étoile cachée trouvée ✦ {n}/6",
    allStars: "Toutes les étoiles trouvées ✦✦✦",
    closeBtn: "Fermer",
    version: "NG7 NOTES · v2"
  },
  en: {
    tabNotes: "Notes",
    tabPinned: "Pinned",
    tabSettings: "Settings",
    search: "Search your notes…",
    all: "All",
    count: "{n} notes",
    countOne: "1 note",
    countZero: "No notes yet",
    emptyTitle: "A quiet sky… for now",
    emptyBody: "Tap + and write your first note, or draw it. Long-press + for templates.",
    emptyPinnedTitle: "Nothing pinned yet",
    emptyPinnedBody: "Pin a note with the star and it will live here.",
    emptyArchiveTitle: "Archive is empty",
    emptyArchiveBody: "Archived notes rest here quietly.",
    emptyTrashTitle: "Trash is empty",
    emptyTrashBody: "Deleted notes wait here before the final goodbye.",
    noResultsTitle: "No results",
    noResultsBody: "Try another word or clear the search.",
    untitled: "Untitled",
    drawingOnly: "Drawing",
    settings: "Settings",
    language: "Language",
    backup: "Backup",
    backupHint: "Export everything to one file, import it anywhere. Import merges — it never erases.",
    exportBtn: "Export",
    importBtn: "Import",
    storage: "Where do your notes live?",
    storageHint: "On your phone only. Offline after first open, never sent anywhere.",
    titlePh: "Title",
    bodyPh: "Write here… Try [[Note title]] to link",
    tagsPh: "Tags, separated by commas",
    saved: "Saved ✓",
    edited: "Edited",
    created: "Created",
    deleteConfirm: "Delete permanently? This cannot be undone.",
    deleteBtn: "Delete",
    cancelBtn: "Cancel",
    okBtn: "OK",
    deleted: "Moved to trash",
    permDeleted: "Permanently deleted",
    archived: "Note archived",
    unarchived: "Unarchived",
    restored: "Note restored",
    undo: "Undo",
    exported: "Backup exported",
    imported: "Imported {n} notes",
    importError: "That file is not a valid backup",
    draw: "Draw",
    eraser: "Eraser",
    clearDraw: "Clear drawing",
    highlighter: "Highlighter",
    pin: "Pin",
    back: "Back",
    newNote: "New note",
    archive: "Archive",
    trash: "Trash",
    sortEdited: "Recently edited",
    sortCreated: "Recently created",
    sortTitle: "By title",
    gridView: "Grid",
    listView: "List",
    fDrawing: "✎ Drawing",
    fPhoto: "▣ Photo",
    fCheck: "✓ Checklist",
    fReminder: "🔔 Reminder",
    fLocked: "🔒 Locked",
    checklist: "Checklist",
    checkPh: "New task…",
    addBtn: "Add",
    photo: "Photo",
    photos: "Photos",
    audio: "Voice notes",
    record: "Record",
    stopRec: "Stop",
    dictate: "Dictate",
    reminder: "Reminder",
    reminderAt: "Reminder at",
    reminderSave: "Save reminder",
    reminderClear: "Clear",
    reminderSet: "Reminder set 🔔",
    reminderDue: "Your note is due",
    notifLabel: "Reminder notifications",
    notifHint: "Allow notifications for reminders. Honestly: a web app can't guarantee alerts while fully closed; they arrive when you open it.",
    notifBtn: "Enable notifications",
    notifOn: "Notifications on ✓",
    notifOff: "Notifications off",
    notifDenied: "Notifications blocked by the browser",
    notifUnsupported: "Notifications not supported here",
    more: "More",
    duplicate: "Duplicate",
    duplicated: "Note duplicated",
    share: "Share",
    copied: "Copied to clipboard ✓",
    exportMd: "Export Markdown",
    exportTxt: "Export text",
    printBtn: "Print / PDF",
    archiveBtn: "Archive",
    unarchiveBtn: "Unarchive",
    restoreBtn: "Restore",
    permDeleteBtn: "Delete forever",
    inTrash: "This note is in the trash",
    inArchive: "This note is archived",
    colorLabel: "Glass color",
    preview: "Preview",
    editBtn: "Edit",
    words: "{w} words · {c} characters",
    backlinks: "Linked from",
    lockedNote: "Locked note",
    lockBtn: "Lock with PIN",
    unlockBtn: "Unlock",
    removePin: "Remove PIN",
    pinRemoved: "Lock removed",
    pinSetTitle: "Choose a 4-digit PIN",
    pinEnterTitle: "Enter PIN",
    pinHint: "The PIN is hashed on your phone only. Don't forget it — no recovery.",
    pinWrong: "Wrong PIN",
    pinShort: "Enter 4 digits",
    pinSet: "Note locked 🔒",
    pinOk: "Unlocked ✓",
    templates: "Quick templates",
    tplBlank: "Blank note",
    tplCheck: "Checklist",
    tplJournal: "Today's journal",
    tplIdea: "Idea",
    journalTitle: "Journal",
    ideaTitle: "Idea: ",
    ideaBody: "The idea:\n\nWhy:\n\nFirst step:",
    journalBody: "Today:\n\nThe main thing:\n\nTomorrow:",
    quota: "Storage full — that wasn't saved, but your note text is safe",
    photoError: "Photo not added",
    micDenied: "Microphone not allowed",
    recUnsupported: "Recording not supported here",
    dictUnsupported: "Dictation not supported in this browser",
    listening: "Listening… speak",
    installLabel: "Install the app",
    installHint: "Install NG7 NOTES on your home screen for a faster, fully offline app.",
    installBtn: "Install",
    installed: "Installed on your device ✓",
    usage: "Storage used: {s}",
    counts: "{n} notes · {a} archived · {t} in trash",
    motionLabel: "Star motion",
    motionCalm: "CALM",
    motionDynamic: "DYNAMIC",
    motionCinematic: "CINEMATIC",
    idleLabel: "Idle glass clock",
    idleHint: "After a minute idle on the list, stars gather around a glass clock. Tap to exit.",
    on: "On",
    off: "Off",
    soundLabel: "Droplet sound",
    soundHint: "A soft sound on tap. Off by default.",
    discovery: "Hidden stars: {n}/6",
    discoveryHint: "Six hidden stars in the app sky… tap the empty spaces to find them.",
    starFound: "Hidden star found ✦ {n}/6",
    allStars: "You found every hidden star ✦✦✦",
    closeBtn: "Close",
    version: "NG7 NOTES · v2"
  }
};
const LOCALES = { ar: "ar", fr: "fr-FR", en: "en-GB" };
const STORE_KEY = "ng7-notes-v1"; /* same key as v1: lossless migration */
const COLORS = ["#f2f5f9", "#e8c97a", "#8fc7ff", "#c4a6ff", "#ff9db1", "#ff9d7a", "#9aa6b5"];
const SIZES = [2.5, 5, 9];
const NOTE_COLORS = {
  silver: null, violet: "168,140,255", blue: "120,180,255",
  gold: "232,201,122", rose: "255,157,177", teal: "110,220,205"
};
let state = { notes: [], lang: null, sort: "edited", layout: "grid",
  motion: "dynamic", idleClock: true, sound: false, foundStars: [] };
const ui = { view: "notes", smart: "all", query: "", tag: null, filters: new Set(),
  editingId: null, drawOpen: false, preview: false };
const unlocked = new Set(); /* session-only PIN unlocks */
const brush = { color: COLORS[0], size: SIZES[1], eraser: false, highlighter: false };
let drawHistory = [];
const $ = (s) => document.querySelector(s);
const t = (k) => (I18N[state.lang] && I18N[state.lang][k]) || I18N.en[k] || k;
const uid = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 9);
const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
const esc = (s) => s.replace(/[&<>"']/g, (c) =>
  ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

function sanitizeStroke(s) {
  if (!s || typeof s !== "object" || !Array.isArray(s.pts)) return null;
  const pts = [];
  for (const p of s.pts.slice(0, 4000))
    if (Array.isArray(p) && isFinite(p[0]) && isFinite(p[1]))
      pts.push([clamp(+p[0], -0.05, 1.05), clamp(+p[1], -0.05, 1.05)]);
  if (!pts.length) return null;
  return { c: /^#[0-9a-f]{6}$/i.test(s.c || "") ? s.c : COLORS[0],
    w: clamp(isFinite(s.w) ? +s.w : 5, 1, 60), e: !!s.e, h: !!s.h, pts };
}
const isDataUrl = (s, kind) => typeof s === "string" &&
  s.startsWith("data:" + kind + "/") && s.length < 4000000;
function sanitizeNote(n) {
  if (!n || typeof n !== "object") return null;
  const now = Date.now();
  const tags = Array.isArray(n.tags)
    ? [...new Set(n.tags.filter((x) => typeof x === "string")
        .map((x) => x.trim().slice(0, 30)).filter(Boolean))].slice(0, 12) : [];
  const checklist = Array.isArray(n.checklist)
    ? n.checklist.slice(0, 300).filter((i) => i && typeof i.text === "string")
        .map((i) => ({ id: typeof i.id === "string" ? i.id.slice(0, 64) : uid(),
          text: i.text.slice(0, 200), done: !!i.done })) : [];
  const media = (arr, kind, cap) => Array.isArray(arr)
    ? arr.slice(0, cap).filter((m) => m && isDataUrl(m.data, kind))
        .map((m) => ({ id: typeof m.id === "string" ? m.id.slice(0, 64) : uid(),
          data: m.data, dur: isFinite(m.dur) ? clamp(+m.dur, 0, 3600) : 0 })) : [];
  return {
    id: typeof n.id === "string" && n.id ? n.id.slice(0, 64) : uid(),
    title: typeof n.title === "string" ? n.title.slice(0, 200) : "",
    body: typeof n.body === "string" ? n.body.slice(0, 50000) : "",
    tags, pinned: !!n.pinned,
    created: isFinite(n.created) ? +n.created : now,
    updated: isFinite(n.updated) ? +n.updated : now,
    strokes: Array.isArray(n.strokes)
      ? n.strokes.slice(0, 600).map(sanitizeStroke).filter(Boolean) : [],
    checklist,
    reminder: isFinite(n.reminder) && n.reminder > 0 ? +n.reminder : null,
    reminderFiredFor: isFinite(n.reminderFiredFor) ? +n.reminderFiredFor : 0,
    color: NOTE_COLORS.hasOwnProperty(n.color) ? n.color : "silver",
    archived: !!n.archived,
    trashed: isFinite(n.trashed) && n.trashed > 0 ? +n.trashed : null,
    photos: media(n.photos, "image", 12),
    audios: media(n.audios, "audio", 12),
    pinHash: typeof n.pinHash === "string" && /^[0-9a-f]{64}$/.test(n.pinHash) ? n.pinHash : null,
    pinSalt: typeof n.pinSalt === "string" ? n.pinSalt.slice(0, 64) : null
  };
}
function loadState() {
  try {
    const raw = localStorage.getItem(STORE_KEY);
    if (!raw) return;
    const data = JSON.parse(raw);
    if (!data || typeof data !== "object") return;
    if (Array.isArray(data.notes)) state.notes = data.notes.map(sanitizeNote).filter(Boolean);
    if (I18N[data.lang]) state.lang = data.lang;
    if (["edited", "created", "title"].includes(data.sort)) state.sort = data.sort;
    if (["grid", "list"].includes(data.layout)) state.layout = data.layout;
    if (["calm", "dynamic", "cinematic"].includes(data.motion)) state.motion = data.motion;
    if (typeof data.idleClock === "boolean") state.idleClock = data.idleClock;
    if (typeof data.sound === "boolean") state.sound = data.sound;
    if (Array.isArray(data.foundStars))
      state.foundStars = [...new Set(data.foundStars.filter((x) => Number.isInteger(x) && x >= 0 && x < 6))];
  } catch (e) { /* malformed storage -> start clean, never crash */ }
}
let saveTimer = 0, quotaWarned = false;
function saveNow() {
  clearTimeout(saveTimer); saveTimer = 0;
  try { localStorage.setItem(STORE_KEY, JSON.stringify(state)); return true; }
  catch (e) {
    if (!quotaWarned) { quotaWarned = true; toast(t("quota")); }
    return false;
  }
}
function scheduleSave() {
  clearTimeout(saveTimer);
  saveTimer = setTimeout(() => { if (saveNow()) showSaved(); }, 250);
}
function showSaved() {
  const el = $("#savedHint");
  el.textContent = t("saved"); el.classList.add("show");
  clearTimeout(showSaved._t);
  showSaved._t = setTimeout(() => el.classList.remove("show"), 1600);
}
const noteById = (id) => state.notes.find((n) => n.id === id) || null;
const isLocked = (n) => !!n.pinHash && !unlocked.has(n.id);
const isEmptyNote = (n) => !n.title.trim() && !n.body.trim() && !n.tags.length &&
  !n.strokes.length && !n.checklist.length && !n.photos.length && !n.audios.length && !n.reminder;
function fmtDate(ts) {
  try { return new Intl.DateTimeFormat(LOCALES[state.lang] || "en-GB",
    { day: "numeric", month: "short", hour: "2-digit", minute: "2-digit" }).format(ts); }
  catch (e) { return new Date(ts).toLocaleString(); }
}
const reducedMotion = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const motionLevel = () => reducedMotion() ? 0
  : state.motion === "calm" ? 0.35 : state.motion === "cinematic" ? 1.6 : 1;

/* ---------- living companion stars (from NG7 main, adapted) ----------
   Free smooth chain movement: each star drifts on its own slow orbit around
   a home point, flees the finger/mouse with a spring glide, and returns
   directly — no respawn, no rebound. Calm while editing. */
let starField = [], pointer = { x: -9999, y: -9999 }, idleMode = false;
function sizeStars() {
  const c = $("#stars"), dpr = Math.min(2, window.devicePixelRatio || 1);
  c.width = innerWidth * dpr; c.height = innerHeight * dpr;
  const count = Math.round(clamp(innerWidth * innerHeight / 11000, 60, 160));
  const old = starField;
  starField = Array.from({ length: count }, (_, i) => {
    const o = old[i];
    const hx = Math.random() * c.width, hy = Math.random() * c.height;
    return { hx, hy, x: o ? o.x : hx, y: o ? o.y : hy, vx: 0, vy: 0,
      r: (Math.random() * 1.15 + 0.35) * dpr, a: Math.random() * 0.55 + 0.2,
      ph: Math.random() * Math.PI * 2, sp: Math.random() * 0.5 + 0.15,
      orb: (Math.random() * 14 + 4) * dpr, orbSp: (Math.random() * 0.12 + 0.04) * (Math.random() < .5 ? -1 : 1),
      dpr };
  });
}
let lastStarFrame = 0;
function starLoop(now) {
  requestAnimationFrame(starLoop);
  if (document.hidden || now - lastStarFrame < 33) return;
  const dt = Math.min(50, now - lastStarFrame || 33); lastStarFrame = now;
  const c = $("#stars"), ctx = c.getContext("2d");
  ctx.clearRect(0, 0, c.width, c.height);
  const lvl = motionLevel() * (ui.editingId ? 0.25 : 1);
  const dpr = Math.min(2, window.devicePixelRatio || 1);
  const px = pointer.x * dpr, py = pointer.y * dpr, fleeR = 110 * dpr;
  const cx = c.width / 2, cy = c.height / 2, ringR = Math.min(c.width, c.height) * 0.34;
  starField.forEach((s, i) => {
    let tx, ty;
    if (idleMode && i < 90) { /* gather into an orbiting ring around the clock */
      const ang = (i / 90) * Math.PI * 2 + now / 14000;
      const rr = ringR + Math.sin(now / 1600 + s.ph) * 10 * dpr;
      tx = cx + Math.cos(ang) * rr; ty = cy + Math.sin(ang) * rr;
    } else {
      tx = s.hx + Math.cos(now / 1000 * s.orbSp * 6 + s.ph) * s.orb * lvl;
      ty = s.hy + Math.sin(now / 1000 * s.orbSp * 6 + s.ph * 1.3) * s.orb * lvl;
    }
    const dx = s.x - px, dy = s.y - py, dist = Math.hypot(dx, dy);
    if (dist < fleeR && dist > 0.01 && !idleMode) {
      const f = (1 - dist / fleeR) * 2.4 * lvl;
      s.vx += (dx / dist) * f; s.vy += (dy / dist) * f;
    }
    s.vx += (tx - s.x) * 0.012 * (idleMode ? 2.2 : 1);
    s.vy += (ty - s.y) * 0.012 * (idleMode ? 2.2 : 1);
    s.vx *= 0.90; s.vy *= 0.90; /* critically-damped feel: glide, never rebound */
    s.x += s.vx * dt / 16.7; s.y += s.vy * dt / 16.7;
    const tw = reducedMotion() ? 1 : 0.72 + 0.28 * Math.sin(now / 1000 * s.sp * (0.5 + lvl) + s.ph);
    ctx.globalAlpha = s.a * tw;
    ctx.fillStyle = "#e8edf5";
    ctx.beginPath(); ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2); ctx.fill();
  });
  ctx.globalAlpha = 1;
}
document.addEventListener("pointermove", (ev) => { pointer.x = ev.clientX; pointer.y = ev.clientY; }, { passive: true });
document.addEventListener("pointerdown", (ev) => { pointer.x = ev.clientX; pointer.y = ev.clientY; }, { passive: true });

/* ---------- tap star + droplet sound + hidden stars ---------- */
const STAR_SVG = '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 1.5l2.2 7.3 7.3 2.2-7.3 2.2L12 20.5l-2.2-7.3L2.5 11l7.3-2.2z"/></svg>';
let audioCtx = null;
function droplet() {
  if (!state.sound) return;
  try {
    audioCtx = audioCtx || new (window.AudioContext || window.webkitAudioContext)();
    const t0 = audioCtx.currentTime, o = audioCtx.createOscillator(), g = audioCtx.createGain();
    o.type = "sine";
    o.frequency.setValueAtTime(880, t0);
    o.frequency.exponentialRampToValueAtTime(420, t0 + 0.16);
    g.gain.setValueAtTime(0.0001, t0);
    g.gain.exponentialRampToValueAtTime(0.12, t0 + 0.02);
    g.gain.exponentialRampToValueAtTime(0.0001, t0 + 0.22);
    o.connect(g).connect(audioCtx.destination); o.start(t0); o.stop(t0 + 0.25);
  } catch (e) {}
}
const HIDDEN_SPOTS = [[0.08,0.12],[0.92,0.18],[0.5,0.06],[0.12,0.82],[0.88,0.78],[0.5,0.94]];
document.addEventListener("pointerdown", (ev) => {
  pokeIdle();
  if (idleMode) { exitIdle(); return; }
  if (ev.target.closest("button,input,textarea,canvas,a,select,#bottomnav,.sheet-card")) return;
  droplet();
  const box = $("#tapStars");
  if (box.childElementCount > 14) box.firstElementChild.remove();
  const s = document.createElement("span");
  s.className = "tap-star"; s.innerHTML = STAR_SVG;
  s.style.left = ev.clientX + "px"; s.style.top = ev.clientY + "px";
  box.appendChild(s);
  setTimeout(() => s.remove(), 950);
  /* hidden discovery stars in empty sky */
  if (!ui.editingId && ui.view !== "settings") {
    HIDDEN_SPOTS.forEach(([fx, fy], i) => {
      if (state.foundStars.includes(i)) return;
      if (Math.hypot(ev.clientX - fx * innerWidth, ev.clientY - fy * innerHeight) < 56) {
        state.foundStars.push(i); saveNow();
        s.classList.add("found");
        toast(state.foundStars.length >= 6 ? t("allStars")
          : t("starFound").replace("{n}", state.foundStars.length));
        renderSettingsBits();
      }
    });
  }
}, { passive: true });

/* ---------- idle glass clock ---------- */
let idleTimer = 0;
function pokeIdle() {
  clearTimeout(idleTimer);
  if (!state.idleClock || reducedMotion()) return;
  idleTimer = setTimeout(enterIdle, 55000);
}
function enterIdle() {
  if (ui.editingId || ui.view === "settings" || recording || document.hidden) { pokeIdle(); return; }
  idleMode = true;
  $("#idleClock").hidden = false;
  requestAnimationFrame(() => $("#idleClock").classList.add("show"));
  tickClock();
}
function exitIdle() {
  idleMode = false;
  const el = $("#idleClock");
  el.classList.remove("show");
  setTimeout(() => { el.hidden = true; }, 450);
  pokeIdle();
}
function tickClock() {
  if (!idleMode) return;
  const now = new Date();
  const h = now.getHours() % 12 + now.getMinutes() / 60;
  const m = now.getMinutes() + now.getSeconds() / 60;
  const s = now.getSeconds() + now.getMilliseconds() / 1000;
  $("#hourHand").style.transform = `rotate(${h * 30}deg)`;
  $("#minHand").style.transform = `rotate(${m * 6}deg)`;
  $("#secHand").style.transform = `rotate(${s * 6}deg)`;
  $("#idleDigital").textContent = new Intl.DateTimeFormat(LOCALES[state.lang],
    { hour: "2-digit", minute: "2-digit" }).format(now);
  $("#idleDate").textContent = new Intl.DateTimeFormat(LOCALES[state.lang],
    { weekday: "long", day: "numeric", month: "long" }).format(now);
  requestAnimationFrame(tickClock);
}

/* ---------- toast (with undo) + confirm + sheets ---------- */
let toastTimer = 0, toastActionFn = null;
function toast(msg, actionLabel, actionFn) {
  const el = $("#toast");
  $("#toastText").textContent = msg;
  const btn = $("#toastAction");
  toastActionFn = actionFn || null;
  btn.hidden = !actionFn;
  btn.textContent = actionLabel || "";
  el.hidden = false;
  requestAnimationFrame(() => el.classList.add("show"));
  clearTimeout(toastTimer);
  toastTimer = setTimeout(hideToast, actionFn ? 5200 : 2600);
}
function hideToast() {
  const el = $("#toast");
  el.classList.remove("show");
  setTimeout(() => { el.hidden = true; }, 280);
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
let sheetCloseTimer = 0;
function openSheet(which) {
  clearTimeout(sheetCloseTimer);
  ["moreSheet", "templateSheet", "pinSheet"].forEach((id) =>
    { $("#" + id).hidden = id !== which; });
  $("#sheetBox").hidden = false;
  requestAnimationFrame(() => $("#sheetBox").classList.add("show"));
}
function closeSheet() {
  const box = $("#sheetBox");
  box.classList.remove("show");
  clearTimeout(sheetCloseTimer);
  sheetCloseTimer = setTimeout(() => { box.hidden = true; }, 240);
  if (pinResolve) { pinResolve(null); pinResolve = null; }
}
const sheetOpen = () => !$("#sheetBox").hidden;

/* ---------- list rendering ---------- */
const PIN_SVG = '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 3.5l2.5 5.3 5.8.7-4.3 4 1.1 5.7L12 16.4l-5.1 2.8L8 13.5 3.7 9.5l5.8-.7z"/></svg>';
const PEN_SVG = '<svg viewBox="0 0 24 24" fill="none"><path d="M4 20c3-.6 4.2-1 5.2-2L19.5 7.7a2.1 2.1 0 0 0-3-3L6.2 15C5.2 16 4.6 17.2 4 20z" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/></svg>';
const BELL_SVG = '<svg viewBox="0 0 24 24" fill="none"><path d="M6 16v-5a6 6 0 0 1 12 0v5l1.5 3h-15zM10 21a2.2 2.2 0 0 0 4 0" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>';
const LOCK_SVG = '<svg viewBox="0 0 24 24" fill="none"><rect x="5" y="10.5" width="14" height="9.5" rx="2.5" stroke="currentColor" stroke-width="1.8"/><path d="M8 10.5V8a4 4 0 0 1 8 0v2.5" stroke="currentColor" stroke-width="1.8"/></svg>';

function baseNotes() {
  if (ui.view === "pinned")
    return state.notes.filter((n) => n.pinned && !n.trashed && !n.archived);
  if (ui.smart === "archive") return state.notes.filter((n) => n.archived && !n.trashed);
  if (ui.smart === "trash") return state.notes.filter((n) => n.trashed);
  return state.notes.filter((n) => !n.archived && !n.trashed);
}
function visibleNotes() {
  let list = baseNotes();
  if (ui.tag) list = list.filter((n) => n.tags.includes(ui.tag));
  for (const f of ui.filters) {
    if (f === "drawing") list = list.filter((n) => n.strokes.length);
    if (f === "photo") list = list.filter((n) => n.photos.length);
    if (f === "check") list = list.filter((n) => n.checklist.length);
    if (f === "reminder") list = list.filter((n) => n.reminder);
    if (f === "locked") list = list.filter((n) => n.pinHash);
  }
  const q = ui.query.trim().toLowerCase();
  if (q) list = list.filter((n) => !isLocked(n) &&
    (n.title + "\n" + n.body + "\n" + n.tags.join(" ") + "\n" +
     n.checklist.map((i) => i.text).join(" ")).toLowerCase().includes(q));
  const by = {
    edited: (a, b) => b.updated - a.updated,
    created: (a, b) => b.created - a.created,
    title: (a, b) => (a.title || "").localeCompare(b.title || "", LOCALES[state.lang])
  }[state.sort];
  list.sort((a, b) => (b.pinned - a.pinned) || by(a, b));
  return list;
}
function render() {
  const inSettings = ui.view === "settings";
  $("#view-notes").hidden = inSettings;
  $("#view-settings").hidden = !inSettings;
  $("#fab").classList.toggle("gone", inSettings || !!ui.editingId);
  document.querySelectorAll("#bottomnav button").forEach((b) =>
    b.classList.toggle("on", b.dataset.view === ui.view));
  const total = state.notes.filter((n) => !n.trashed && !n.archived).length;
  $("#noteCount").textContent = total === 0 ? t("countZero")
    : total === 1 ? t("countOne") : t("count").replace("{n}", total);
  if (!inSettings) renderList(); else renderSettingsBits();
  positionPill();
}
function chipRow(el, items) {
  el.textContent = "";
  el.hidden = !items.length;
  for (const [label, on, fn] of items) {
    const b = document.createElement("button");
    b.className = "chip" + (on ? " on" : "");
    b.textContent = label;
    b.addEventListener("click", fn);
    el.appendChild(b);
  }
}
function renderList() {
  chipRow($("#smartChips"), ui.view === "pinned" ? [] : [
    [t("all"), ui.smart === "all", () => { ui.smart = "all"; renderList(); }],
    [t("archive"), ui.smart === "archive", () => { ui.smart = "archive"; renderList(); }],
    [t("trash"), ui.smart === "trash", () => { ui.smart = "trash"; renderList(); }]
  ]);
  const tags = [...new Set(baseNotes().flatMap((n) => n.tags))].sort();
  if (ui.tag && !tags.includes(ui.tag)) ui.tag = null;
  chipRow($("#tagChips"), tags.length
    ? [[t("all"), !ui.tag, () => { ui.tag = null; renderList(); }],
       ...tags.map((tag) => ["#" + tag, ui.tag === tag,
         () => { ui.tag = tag; renderList(); }])] : []);
  const F = [["drawing", "fDrawing"], ["photo", "fPhoto"], ["check", "fCheck"],
             ["reminder", "fReminder"], ["locked", "fLocked"]];
  chipRow($("#filterChips"), F.map(([key, label]) => [t(label), ui.filters.has(key), () => {
    ui.filters.has(key) ? ui.filters.delete(key) : ui.filters.add(key);
    renderList();
  }]));
  const list = visibleNotes();
  const box = $("#notesList");
  box.className = "notes-list" + (state.layout === "list" ? " as-list" : "");
  box.textContent = "";
  for (const n of list) box.appendChild(noteCard(n));
  const empty = $("#emptyState");
  empty.hidden = list.length > 0;
  if (!list.length) {
    const searching = !!ui.query.trim() || !!ui.tag || ui.filters.size > 0;
    const [title, body] = searching ? [t("noResultsTitle"), t("noResultsBody")]
      : ui.view === "pinned" ? [t("emptyPinnedTitle"), t("emptyPinnedBody")]
      : ui.smart === "archive" ? [t("emptyArchiveTitle"), t("emptyArchiveBody")]
      : ui.smart === "trash" ? [t("emptyTrashTitle"), t("emptyTrashBody")]
      : [t("emptyTitle"), t("emptyBody")];
    empty.textContent = "";
    const star = document.createElement("div");
    star.className = "empty-star"; star.innerHTML = STAR_SVG;
    const h = document.createElement("h3"); h.textContent = title;
    const p = document.createElement("p"); p.textContent = body;
    empty.append(star, h, p);
  }
}
function tintStyle(n) {
  const rgb = NOTE_COLORS[n.color];
  return rgb ? `--tint:${rgb}` : "";
}
function noteCard(n) {
  const card = document.createElement("button");
  card.className = "note-card glass" + (n.color !== "silver" ? " tinted" : "");
  card.dataset.id = n.id;
  card.style.cssText = tintStyle(n);
  const locked = isLocked(n);
  if (!locked && n.photos.length) {
    const img = document.createElement("img");
    img.className = "card-cover"; img.src = n.photos[0].data; img.alt = "";
    img.loading = "lazy";
    card.appendChild(img);
  }
  if (n.pinned) {
    const badge = document.createElement("span");
    badge.className = "pin-badge"; badge.innerHTML = PIN_SVG;
    card.appendChild(badge);
  }
  const h = document.createElement("h3");
  h.textContent = locked ? t("lockedNote") : (n.title.trim() || t("untitled"));
  card.appendChild(h);
  if (locked) {
    const p = document.createElement("p");
    p.className = "locked-line"; p.innerHTML = LOCK_SVG;
    card.appendChild(p);
  } else {
    const preview = n.body.trim() || (n.strokes.length ? t("drawingOnly") : "");
    if (preview) {
      const p = document.createElement("p");
      p.textContent = preview.replace(/\[\[([^\]]+)\]\]/g, "$1");
      card.appendChild(p);
    }
    if (n.checklist.length) {
      const done = n.checklist.filter((i) => i.done).length;
      const wrap = document.createElement("div");
      wrap.className = "card-check";
      const bar = document.createElement("div");
      bar.className = "progress-track";
      const fill = document.createElement("div");
      fill.style.width = Math.round(done / n.checklist.length * 100) + "%";
      bar.appendChild(fill);
      const lab = document.createElement("span");
      lab.textContent = "✓ " + done + "/" + n.checklist.length;
      wrap.append(bar, lab);
      card.appendChild(wrap);
    }
  }
  const meta = document.createElement("div");
  meta.className = "meta";
  const date = document.createElement("span");
  date.textContent = fmtDate(n.updated);
  meta.appendChild(date);
  if (n.reminder) {
    const b = document.createElement("span");
    b.className = "meta-badge" + (n.reminder <= Date.now() ? " due" : "");
    b.innerHTML = BELL_SVG;
    const lab = document.createElement("span");
    lab.textContent = fmtDate(n.reminder);
    b.appendChild(lab);
    meta.appendChild(b);
  }
  if (n.strokes.length && !locked) {
    const d = document.createElement("span");
    d.className = "draw-badge"; d.innerHTML = PEN_SVG;
    meta.appendChild(d);
  }
  if (!locked) n.tags.slice(0, 2).forEach((tag) => {
    const s = document.createElement("span");
    s.className = "tag-mini"; s.textContent = "#" + tag;
    meta.appendChild(s);
  });
  card.appendChild(meta);
  card.addEventListener("click", () => openEditor(n.id, card));
  attachTilt(card);
  return card;
}
/* subtle 3D tilt (NG7 main adapted): pointer hover/press only, never fights scroll */
function attachTilt(card) {
  card.addEventListener("pointermove", (ev) => {
    if (ev.pointerType === "touch" || reducedMotion()) return;
    const r = card.getBoundingClientRect();
    const rx = ((ev.clientY - r.top) / r.height - 0.5) * -7 * motionLevel();
    const ry = ((ev.clientX - r.left) / r.width - 0.5) * 7 * motionLevel();
    card.style.transform = `perspective(700px) rotateX(${rx.toFixed(2)}deg) rotateY(${ry.toFixed(2)}deg)`;
    card.classList.add("tilting");
  });
  const reset = () => { card.style.transform = ""; card.classList.remove("tilting"); };
  card.addEventListener("pointerleave", reset);
  card.addEventListener("pointerup", reset);
  card.addEventListener("pointercancel", reset);
}

/* ---------- language + settings ---------- */
function applyLang() {
  document.documentElement.lang = state.lang;
  document.documentElement.dir = state.lang === "ar" ? "rtl" : "ltr";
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
  $("#notifLabel").textContent = t("notifLabel");
  $("#notifHint").textContent = t("notifHint");
  $("#notifBtn").textContent = t("notifBtn");
  $("#installLabel").textContent = t("installLabel");
  $("#installHint").textContent = t("installHint");
  $("#installBtn").textContent = t("installBtn");
  $("#motionLabel").textContent = t("motionLabel");
  $("#idleLabel").textContent = t("idleLabel");
  $("#idleHint").textContent = t("idleHint");
  $("#soundLabel").textContent = t("soundLabel");
  $("#soundHint").textContent = t("soundHint");
  $("#discoveryHint").textContent = t("discoveryHint");
  document.querySelectorAll("#motionRow button").forEach((b) => {
    b.textContent = t("motion" + b.dataset.motion[0].toUpperCase() + b.dataset.motion.slice(1));
    b.classList.toggle("on", b.dataset.motion === state.motion);
  });
  $("#idleToggle").textContent = state.idleClock ? t("on") : t("off");
  $("#idleToggle").classList.toggle("on", state.idleClock);
  $("#soundToggle").textContent = state.sound ? t("on") : t("off");
  $("#soundToggle").classList.toggle("on", state.sound);
  $("#versionLine").textContent = t("version");
  $("#noteTitle").placeholder = t("titlePh");
  $("#noteBody").placeholder = t("bodyPh");
  $("#noteTags").placeholder = t("tagsPh");
  $("#checkTitle").textContent = t("checklist");
  $("#checkInput").placeholder = t("checkPh");
  $("#checkAdd").textContent = t("addBtn");
  $("#photoTitle").textContent = t("photos");
  $("#audioTitle").textContent = t("audio");
  $("#backlinksTitle").textContent = t("backlinks");
  $("#moreTitle").textContent = t("more");
  $("#colorLabel").textContent = t("colorLabel");
  $("#reminderLabel").textContent = t("reminder");
  $("#reminderSave").textContent = t("reminderSave");
  $("#reminderClear").textContent = t("reminderClear");
  $("#templateTitle").textContent = t("templates");
  $("#sheetClose").textContent = t("closeBtn");
  $("#pinCancel").textContent = t("cancelBtn");
  $("#pinOk").textContent = t("okBtn");
  $("#trashBannerText").textContent = t("inTrash");
  $("#restoreBtn").textContent = t("restoreBtn");
  $("#permDeleteBtn").textContent = t("permDeleteBtn");
  $("#archiveBannerText").textContent = t("inArchive");
  $("#unarchiveBtn").textContent = t("unarchiveBtn");
  document.querySelectorAll("#actionRow .action-btn").forEach((b) => {
    const key = { checklist: "checklist", photo: "photo", record: "record",
      dictate: "dictate", reminder: "reminder" }[b.dataset.action];
    if (b.dataset.action !== "record" || !recording) b.textContent = t(key);
  });
  $("#fab").setAttribute("aria-label", t("newNote"));
  $("#editorBack").setAttribute("aria-label", t("back"));
  $("#editorPin").setAttribute("aria-label", t("pin"));
  $("#editorDrawToggle").setAttribute("aria-label", t("draw"));
  $("#editorMore").setAttribute("aria-label", t("more"));
  $("#editorDelete").setAttribute("aria-label", t("deleteBtn"));
  $("#eraserBtn").setAttribute("aria-label", t("eraser"));
  $("#highlighterBtn").setAttribute("aria-label", t("highlighter"));
  $("#undoBtn").setAttribute("aria-label", t("undo"));
  $("#clearDrawBtn").setAttribute("aria-label", t("clearDraw"));
  document.querySelectorAll("#langRow button").forEach((b) =>
    b.classList.toggle("on", b.dataset.lang === state.lang));
  const sort = $("#sortSelect");
  sort.textContent = "";
  [["edited", "sortEdited"], ["created", "sortCreated"], ["title", "sortTitle"]]
    .forEach(([v, k]) => {
      const o = document.createElement("option");
      o.value = v; o.textContent = t(k); o.selected = state.sort === v;
      sort.appendChild(o);
    });
  $("#layoutBtn").textContent = state.layout === "grid" ? t("listView") : t("gridView");
  $("#previewToggle").textContent = ui.preview ? t("editBtn") : t("preview");
  render();
  if (ui.editingId) refreshEditorBits();
}
function fmtBytes(b) {
  if (!isFinite(b) || b <= 0) return "0 KB";
  if (b < 1024 * 1024) return Math.round(b / 1024) + " KB";
  return (b / 1024 / 1024).toFixed(1) + " MB";
}
async function renderSettingsBits() {
  const localBytes = (localStorage.getItem(STORE_KEY) || "").length * 2;
  let usage = localBytes;
  try {
    if (navigator.storage && navigator.storage.estimate) {
      const est = await navigator.storage.estimate();
      if (est && est.usage) usage = Math.max(usage, est.usage);
    }
  } catch (e) {}
  $("#storageUsage").textContent = t("usage").replace("{s}", fmtBytes(usage));
  $("#countsLine").textContent = t("counts")
    .replace("{n}", state.notes.filter((n) => !n.trashed && !n.archived).length)
    .replace("{a}", state.notes.filter((n) => n.archived && !n.trashed).length)
    .replace("{t}", state.notes.filter((n) => n.trashed).length);
  $("#discoveryLine").textContent =
    t("discovery").replace("{n}", state.foundStars.length);
  const ns = $("#notifStatus");
  if (!("Notification" in window)) ns.textContent = t("notifUnsupported");
  else ns.textContent = Notification.permission === "granted" ? t("notifOn")
    : Notification.permission === "denied" ? t("notifDenied") : t("notifOff");
  const standalone = matchMedia("(display-mode: standalone)").matches || navigator.standalone;
  $("#installCard").hidden = !!standalone;
  $("#installBtn").disabled = !deferredInstall;
  if (standalone) $("#installHint").textContent = t("installed");
}

/* ---------- editor ---------- */
let editorCloseTimer = 0, lastCardRect = null, lastCardId = null;
async function openEditor(id, cardEl) {
  let n = id ? noteById(id) : null;
  if (n && isLocked(n)) {
    const pin = await askPin(t("pinEnterTitle"));
    if (pin === null) return;
    if (!(await verifyPin(n, pin))) { toast(t("pinWrong")); return; }
    unlocked.add(n.id);
    toast(t("pinOk"));
  }
  if (!n) {
    n = sanitizeNote({ id: uid(), created: Date.now(), updated: Date.now() });
    state.notes.unshift(n);
    saveNow();
  }
  ui.editingId = n.id;
  ui.preview = false;
  drawHistory = [];
  lastCardId = cardEl ? n.id : null;
  lastCardRect = cardEl ? cardEl.getBoundingClientRect() : null;
  fillEditor(n);
  const ed = $("#editor"), sheet = ed.querySelector(".editor-sheet");
  clearTimeout(editorCloseTimer);
  ed.hidden = false;
  document.body.style.overflow = "hidden";
  $("#fab").classList.add("gone");
  /* shared-element feel: grow from the tapped card */
  if (lastCardRect && !reducedMotion()) {
    const dx = lastCardRect.left + lastCardRect.width / 2 - innerWidth / 2;
    const dy = lastCardRect.top + lastCardRect.height / 2 - innerHeight / 2;
    const sc = clamp(lastCardRect.width / Math.min(innerWidth, 880), 0.3, 0.9);
    sheet.style.transition = "none";
    sheet.style.transform = `translate(${dx}px,${dy}px) scale(${sc})`;
    sheet.style.opacity = "0.4";
    sheet.style.borderRadius = "26px";
    requestAnimationFrame(() => requestAnimationFrame(() => {
      sheet.style.transition = "";
      sheet.style.transform = ""; sheet.style.opacity = ""; sheet.style.borderRadius = "";
      ed.classList.add("open");
      if (ui.drawOpen) fitCanvas();
    }));
  } else {
    requestAnimationFrame(() => {
      ed.classList.add("open");
      if (ui.drawOpen) fitCanvas();
    });
  }
  pokeIdle();
}
function fillEditor(n) {
  $("#noteTitle").value = n.title;
  $("#noteBody").value = n.body;
  $("#noteTags").value = n.tags.join(", ");
  $("#editorMeta").textContent =
    t("edited") + " " + fmtDate(n.updated) + " · " + t("created") + " " + fmtDate(n.created);
  const sheet = $("#editor .editor-sheet");
  sheet.className = "editor-sheet glass-strong" + (n.color !== "silver" ? " tinted" : "");
  sheet.style.cssText = tintStyle(n);
  syncPinBtn(n);
  setDrawOpen(n.strokes.length > 0);
  setPreview(false);
  refreshEditorBits();
}
function refreshEditorBits() {
  const n = noteById(ui.editingId);
  if (!n) return;
  $("#trashBanner").hidden = !n.trashed;
  $("#archiveBanner").hidden = !n.archived || !!n.trashed;
  renderChecklist(n);
  renderPhotos(n);
  renderAudios(n);
  renderReminderRow(n);
  renderBacklinks(n);
  updateWordCount();
  if (ui.preview) renderPreview(n);
}
function closeEditor() {
  stopRecording(true);
  const n = noteById(ui.editingId);
  if (n && isEmptyNote(n) && !n.pinHash)
    state.notes = state.notes.filter((x) => x.id !== n.id);
  const closingId = ui.editingId;
  ui.editingId = null;
  saveNow();
  const ed = $("#editor"), sheet = ed.querySelector(".editor-sheet");
  document.body.style.overflow = "";
  render();
  /* return to the card it came from */
  const card = closingId === lastCardId
    ? document.querySelector(`.note-card[data-id="${closingId}"]`) : null;
  if (card && !reducedMotion()) {
    const r = card.getBoundingClientRect();
    const dx = r.left + r.width / 2 - innerWidth / 2;
    const dy = r.top + r.height / 2 - innerHeight / 2;
    const sc = clamp(r.width / Math.min(innerWidth, 880), 0.3, 0.9);
    sheet.style.transform = `translate(${dx}px,${dy}px) scale(${sc})`;
    sheet.style.opacity = "0.35";
    sheet.style.borderRadius = "26px";
    ed.classList.remove("open");
  } else {
    ed.classList.remove("open");
  }
  clearTimeout(editorCloseTimer);
  editorCloseTimer = setTimeout(() => {
    ed.hidden = true;
    sheet.style.transform = ""; sheet.style.opacity = ""; sheet.style.borderRadius = "";
  }, 300);
  pokeIdle();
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
  if (open) requestAnimationFrame(() => {
    fitCanvas();
    $("#drawSection").scrollIntoView({ behavior: "smooth", block: "nearest" });
  });
}
function updateWordCount() {
  const body = $("#noteBody").value;
  const words = body.trim() ? body.trim().split(/\s+/).length : 0;
  $("#wordCount").textContent = t("words").replace("{w}", words).replace("{c}", body.length);
}

/* ---------- checklist ---------- */
function renderChecklist(n) {
  const sec = $("#checkSection");
  sec.hidden = !n.checklist.length;
  const done = n.checklist.filter((i) => i.done).length;
  $("#checkProgress").textContent = n.checklist.length
    ? done + "/" + n.checklist.length : "";
  $("#checkBar").style.width = n.checklist.length
    ? Math.round(done / n.checklist.length * 100) + "%" : "0";
  const box = $("#checkList");
  box.textContent = "";
  const sorted = [...n.checklist.filter((i) => !i.done),
                  ...n.checklist.filter((i) => i.done)];
  for (const item of sorted) {
    const row = document.createElement("div");
    row.className = "check-row" + (item.done ? " done" : "");
    const btn = document.createElement("button");
    btn.className = "check-box";
    btn.innerHTML = '<svg viewBox="0 0 24 24" fill="none"><path d="M5 12.5l4.5 4.5L19 7.5" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></svg>';
    btn.setAttribute("aria-pressed", String(item.done));
    btn.addEventListener("click", () => {
      item.done = !item.done;
      touchNote(); saveNow();
      renderChecklist(n);
    });
    const span = document.createElement("span");
    span.textContent = item.text;
    const del = document.createElement("button");
    del.className = "check-del"; del.textContent = "×";
    del.addEventListener("click", () => {
      n.checklist = n.checklist.filter((i) => i.id !== item.id);
      touchNote(); saveNow();
      renderChecklist(n);
    });
    row.append(btn, span, del);
    box.appendChild(row);
  }
}
function addCheckItem() {
  const n = noteById(ui.editingId);
  const input = $("#checkInput");
  const text = input.value.trim();
  if (!n || !text) return;
  n.checklist.push({ id: uid(), text: text.slice(0, 200), done: false });
  input.value = "";
  touchNote(); saveNow();
  renderChecklist(n);
  input.focus();
}

/* ---------- photos ---------- */
function renderPhotos(n) {
  $("#photoSection").hidden = !n.photos.length;
  const grid = $("#photoGrid");
  grid.textContent = "";
  for (const ph of n.photos) {
    const wrap = document.createElement("div");
    wrap.className = "photo-thumb";
    const img = document.createElement("img");
    img.src = ph.data; img.alt = ""; img.loading = "lazy";
    img.addEventListener("click", () => {
      $("#photoViewerImg").src = ph.data;
      $("#photoViewer").hidden = false;
      requestAnimationFrame(() => $("#photoViewer").classList.add("show"));
    });
    const del = document.createElement("button");
    del.className = "photo-del"; del.textContent = "×";
    del.addEventListener("click", () => {
      n.photos = n.photos.filter((p) => p.id !== ph.id);
      touchNote(); saveNow();
      renderPhotos(n);
    });
    wrap.append(img, del);
    grid.appendChild(wrap);
  }
}
function addPhotoFile(file) {
  const n = noteById(ui.editingId);
  if (!n || !file) return;
  const url = URL.createObjectURL(file);
  const img = new Image();
  img.onload = () => {
    URL.revokeObjectURL(url);
    try {
      const scale = Math.min(1, 1000 / Math.max(img.width, img.height));
      const c = document.createElement("canvas");
      c.width = Math.max(1, Math.round(img.width * scale));
      c.height = Math.max(1, Math.round(img.height * scale));
      c.getContext("2d").drawImage(img, 0, 0, c.width, c.height);
      const data = c.toDataURL("image/jpeg", 0.82);
      n.photos.push({ id: uid(), data, dur: 0 });
      n.updated = Date.now();
      if (!saveNow()) { n.photos.pop(); return; } /* quota: keep text safe */
      showSaved();
      renderPhotos(n);
    } catch (e) { toast(t("photoError")); }
  };
  img.onerror = () => { URL.revokeObjectURL(url); toast(t("photoError")); };
  img.src = url;
}

/* ---------- voice: recording + dictation ---------- */
let recording = null, recognition = null;
function renderAudios(n) {
  $("#audioSection").hidden = !n.audios.length;
  const box = $("#audioList");
  box.textContent = "";
  for (const au of n.audios) {
    const row = document.createElement("div");
    row.className = "audio-row glass";
    const audio = document.createElement("audio");
    audio.controls = true; audio.src = au.data; audio.preload = "metadata";
    const dur = document.createElement("span");
    dur.className = "audio-dur";
    dur.textContent = au.dur ? Math.floor(au.dur / 60) + ":" +
      String(Math.round(au.dur % 60)).padStart(2, "0") : "";
    const del = document.createElement("button");
    del.className = "check-del"; del.textContent = "×";
    del.addEventListener("click", () => {
      n.audios = n.audios.filter((a) => a.id !== au.id);
      touchNote(); saveNow();
      renderAudios(n);
    });
    row.append(audio, dur, del);
    box.appendChild(row);
  }
}
async function toggleRecording() {
  if (recording) { stopRecording(false); return; }
  const n = noteById(ui.editingId);
  if (!n) return;
  if (!navigator.mediaDevices || !window.MediaRecorder) {
    toast(t("recUnsupported")); return;
  }
  try {
    const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
    const rec = new MediaRecorder(stream);
    const chunks = [], started = Date.now();
    rec.ondataavailable = (e) => { if (e.data.size) chunks.push(e.data); };
    rec.onstop = () => {
      stream.getTracks().forEach((tr) => tr.stop());
      const wasDiscard = recording && recording.discard;
      recording = null;
      syncRecordBtn();
      if (wasDiscard || !chunks.length) return;
      const blob = new Blob(chunks, { type: rec.mimeType || "audio/webm" });
      const reader = new FileReader();
      reader.onload = () => {
        const note = noteById(n.id);
        if (!note) return;
        note.audios.push({ id: uid(), data: String(reader.result),
          dur: (Date.now() - started) / 1000 });
        note.updated = Date.now();
        if (!saveNow()) { note.audios.pop(); return; }
        showSaved();
        if (ui.editingId === note.id) renderAudios(note);
      };
      reader.readAsDataURL(blob);
    };
    recording = { rec, discard: false,
      timer: setTimeout(() => stopRecording(false), 120000) };
    rec.start();
    syncRecordBtn();
  } catch (e) { toast(t("micDenied")); }
}
function stopRecording(discard) {
  if (!recording) return;
  clearTimeout(recording.timer);
  recording.discard = discard;
  try { recording.rec.stop(); } catch (e) { recording = null; syncRecordBtn(); }
}
function syncRecordBtn() {
  const b = $("#recordBtn");
  b.classList.toggle("recording", !!recording);
  b.textContent = recording ? "● " + t("stopRec") : t("record");
}
function dictate() {
  const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
  if (!SR) { toast(t("dictUnsupported")); return; }
  if (recognition) { recognition.stop(); return; }
  recognition = new SR();
  recognition.lang = { ar: "ar-SA", fr: "fr-FR", en: "en-US" }[state.lang];
  recognition.interimResults = false;
  $("#dictateBtn").classList.add("recording");
  toast(t("listening"));
  recognition.onresult = (ev) => {
    const text = [...ev.results].map((r) => r[0].transcript).join(" ").trim();
    if (!text) return;
    const body = $("#noteBody");
    body.value = (body.value ? body.value.replace(/\s*$/, "") + " " : "") + text;
    body.dispatchEvent(new Event("input", { bubbles: true }));
  };
  const done = () => { recognition = null; $("#dictateBtn").classList.remove("recording"); };
  recognition.onend = done;
  recognition.onerror = done;
  try { recognition.start(); } catch (e) { done(); }
}

/* ---------- reminders ---------- */
function renderReminderRow(n) {
  const row = $("#reminderRow");
  row.hidden = !n.reminder;
  row.textContent = "";
  if (!n.reminder) return;
  const icon = document.createElement("span");
  icon.className = "meta-badge" + (n.reminder <= Date.now() ? " due" : "");
  icon.innerHTML = BELL_SVG;
  const lab = document.createElement("span");
  lab.textContent = t("reminderAt") + " " + fmtDate(n.reminder);
  const clear = document.createElement("button");
  clear.className = "check-del"; clear.textContent = "×";
  clear.addEventListener("click", () => {
    n.reminder = null; touchNote(); saveNow(); renderReminderRow(n);
  });
  row.append(icon, lab, clear);
}
async function checkReminders() {
  const now = Date.now();
  let changed = false;
  for (const n of state.notes) {
    if (n.reminder && n.reminder <= now && n.reminderFiredFor !== n.reminder && !n.trashed) {
      n.reminderFiredFor = n.reminder;
      changed = true;
      const title = isLocked(n) ? t("lockedNote") : (n.title.trim() || t("untitled"));
      toast("🔔 " + t("reminderDue") + ": " + title);
      if ("Notification" in window && Notification.permission === "granted") {
        try {
          const reg = await navigator.serviceWorker.getRegistration();
          if (reg && reg.showNotification)
            await reg.showNotification("NG7 NOTES 🔔",
              { body: title, icon: "icons/icon-192.png", tag: "ng7-" + n.id });
          else new Notification("NG7 NOTES 🔔", { body: title });
        } catch (e) {}
      }
    }
  }
  if (changed) { saveNow(); if (!ui.editingId) render(); }
}

/* ---------- markdown-lite + preview + backlinks ---------- */
function renderMarkdown(text) {
  const lines = esc(text).split("\n");
  let html = "", inList = false;
  const inline = (s) => s
    .replace(/\[\[([^\]]{1,120})\]\]/g,
      (m, title) => `<button class="note-link" data-link="${title.trim()}">${title.trim()}</button>`)
    .replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>")
    .replace(/(^|[^*])\*([^*\n]+)\*/g, "$1<em>$2</em>")
    .replace(/`([^`\n]+)`/g, "<code>$1</code>");
  for (const line of lines) {
    const bullet = line.match(/^\s*[-•]\s+(.*)/);
    if (bullet) {
      if (!inList) { html += "<ul>"; inList = true; }
      html += "<li>" + inline(bullet[1]) + "</li>";
      continue;
    }
    if (inList) { html += "</ul>"; inList = false; }
    if (/^#{1,3}\s/.test(line))
      html += "<h4>" + inline(line.replace(/^#{1,3}\s+/, "")) + "</h4>";
    else if (/^&gt;\s?/.test(line))
      html += "<blockquote>" + inline(line.replace(/^&gt;\s?/, "")) + "</blockquote>";
    else if (line.trim()) html += "<p>" + inline(line) + "</p>";
  }
  if (inList) html += "</ul>";
  return html;
}
function setPreview(on) {
  ui.preview = on;
  $("#notePreview").hidden = !on;
  $("#noteBody").hidden = on;
  $("#previewToggle").textContent = on ? t("editBtn") : t("preview");
  $("#previewToggle").classList.toggle("on", on);
  if (on) renderPreview(noteById(ui.editingId));
}
function renderPreview(n) {
  if (!n) return;
  $("#notePreview").innerHTML = renderMarkdown($("#noteBody").value) ||
    "<p class='preview-empty'>…</p>";
  $("#notePreview").querySelectorAll(".note-link").forEach((b) =>
    b.addEventListener("click", () => {
      const target = state.notes.find((x) => !x.trashed &&
        x.title.trim().toLowerCase() === b.dataset.link.toLowerCase());
      if (target) { closeEditor(); setTimeout(() => openEditor(target.id), 320); }
    }));
}
function renderBacklinks(n) {
  const needle = "[[" + n.title.trim().toLowerCase() + "]]";
  const links = n.title.trim() ? state.notes.filter((x) =>
    x.id !== n.id && !x.trashed && !isLocked(x) &&
    x.body.toLowerCase().includes(needle)) : [];
  $("#backlinksSection").hidden = !links.length;
  const box = $("#backlinks");
  box.textContent = "";
  for (const x of links) {
    const b = document.createElement("button");
    b.className = "chip";
    b.textContent = "↩ " + (x.title.trim() || t("untitled"));
    b.addEventListener("click", () => {
      closeEditor(); setTimeout(() => openEditor(x.id), 320);
    });
    box.appendChild(b);
  }
}
function mdInsert(kind) {
  const ta = $("#noteBody");
  const { selectionStart: a, selectionEnd: b, value } = ta;
  const sel = value.slice(a, b) || "…";
  const wrap = { bold: ["**", "**"], italic: ["*", "*"], code: ["`", "`"] }[kind];
  let insert, cursor;
  if (wrap) { insert = wrap[0] + sel + wrap[1]; cursor = a + insert.length; }
  else {
    const prefix = { heading: "## ", bullet: "- ", quote: "> " }[kind];
    const lineStart = value.lastIndexOf("\n", a - 1) + 1;
    ta.value = value.slice(0, lineStart) + prefix + value.slice(lineStart);
    cursor = b + prefix.length;
    ta.focus(); ta.setSelectionRange(cursor, cursor);
    ta.dispatchEvent(new Event("input", { bubbles: true }));
    return;
  }
  ta.value = value.slice(0, a) + insert + value.slice(b);
  ta.focus(); ta.setSelectionRange(cursor, cursor);
  ta.dispatchEvent(new Event("input", { bubbles: true }));
}

/* ---------- PIN lock (salted SHA-256, hash only) ---------- */
let pinResolve = null;
function askPin(title) {
  if (pinResolve) return Promise.resolve(null);
  $("#pinTitle").textContent = title;
  $("#pinHint").textContent = t("pinHint");
  $("#pinInput").value = "";
  $("#pinError").textContent = "";
  openSheet("pinSheet");
  setTimeout(() => $("#pinInput").focus(), 260);
  return new Promise((res) => { pinResolve = res; });
}
async function hashPin(pin, salt) {
  const data = new TextEncoder().encode(salt + ":" + pin);
  const buf = await crypto.subtle.digest("SHA-256", data);
  return [...new Uint8Array(buf)].map((b) => b.toString(16).padStart(2, "0")).join("");
}
async function verifyPin(n, pin) {
  if (!n.pinHash || !n.pinSalt) return true;
  return (await hashPin(pin, n.pinSalt)) === n.pinHash;
}
async function setPinFlow(n) {
  const pin = await askPin(t("pinSetTitle"));
  if (pin === null) return;
  n.pinSalt = uid() + uid();
  n.pinHash = await hashPin(pin, n.pinSalt);
  unlocked.add(n.id); /* stays open this session */
  n.updated = Date.now();
  saveNow();
  toast(t("pinSet"));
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
  const hl = $("#highlighterBtn");
  if (hl) { hl.classList.toggle("on", brush.highlighter);
    hl.setAttribute("aria-pressed", String(brush.highlighter)); }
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
  ctx.lineWidth = s.w * scale * (s.e ? 3.2 : s.h ? 3.4 : 1);
  ctx.globalAlpha = s.h && !s.e ? 0.38 : 1;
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
      c: brush.color, w: brush.size, e: brush.eraser, h: brush.highlighter && !brush.eraser,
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


/* ---------- note actions: duplicate/share/export/print/archive/trash ---------- */
function notePlainText(n, md) {
  const lines = [];
  if (n.title.trim()) lines.push(md ? "# " + n.title.trim() : n.title.trim(), "");
  if (n.body.trim()) lines.push(n.body.trim(), "");
  if (n.checklist.length) {
    n.checklist.forEach((i) =>
      lines.push(md ? `- [${i.done ? "x" : " "}] ${i.text}`
                    : (i.done ? "✓ " : "○ ") + i.text));
    lines.push("");
  }
  if (n.tags.length) lines.push(n.tags.map((x) => "#" + x).join(" "));
  return lines.join("\n").trim() + "\n";
}
function download(name, content, type) {
  const blob = new Blob([content], { type });
  const a = document.createElement("a");
  a.href = URL.createObjectURL(blob);
  a.download = name;
  document.body.appendChild(a); a.click(); a.remove();
  setTimeout(() => URL.revokeObjectURL(a.href), 4000);
}
const fileBase = (n) => (n.title.trim() || "ng7-note")
  .replace(/[^\p{L}\p{N} _-]/gu, "").trim().slice(0, 60) || "ng7-note";
async function shareNote(n) {
  const text = notePlainText(n, false);
  if (navigator.share) {
    try { await navigator.share({ title: n.title.trim() || "NG7 NOTES", text }); return; }
    catch (e) { if (e && e.name === "AbortError") return; }
  }
  try { await navigator.clipboard.writeText(text); toast(t("copied")); }
  catch (e) { toast(t("copied")); }
}
function printNote(n) {
  const area = $("#printArea");
  area.innerHTML = "";
  const h = document.createElement("h1");
  h.textContent = n.title.trim() || t("untitled");
  const body = document.createElement("div");
  body.innerHTML = renderMarkdown(n.body);
  area.append(h, body);
  if (n.checklist.length) {
    const ul = document.createElement("ul");
    n.checklist.forEach((i) => {
      const li = document.createElement("li");
      li.textContent = (i.done ? "☑ " : "☐ ") + i.text;
      ul.appendChild(li);
    });
    area.appendChild(ul);
  }
  n.photos.forEach((p) => {
    const img = document.createElement("img");
    img.src = p.data; area.appendChild(img);
  });
  area.hidden = false;
  setTimeout(() => { window.print(); area.hidden = true; }, 60);
}
function duplicateNote(n) {
  const copy = sanitizeNote(JSON.parse(JSON.stringify(n)));
  copy.id = uid();
  copy.title = (n.title.trim() ? n.title.trim() + " (2)" : "").slice(0, 200);
  copy.created = copy.updated = Date.now();
  copy.trashed = null; copy.archived = false;
  copy.pinHash = null; copy.pinSalt = null;
  state.notes.unshift(copy);
  saveNow();
  toast(t("duplicated"));
  return copy;
}
function trashNote(n) {
  n.trashed = Date.now();
  saveNow();
  toast(t("deleted"), t("undo"), () => {
    n.trashed = null; saveNow(); render();
    toast(t("restored"));
  });
}
function archiveNote(n, on) {
  n.archived = on;
  saveNow();
  toast(on ? t("archived") : t("unarchived"), t("undo"), () => {
    n.archived = !on; saveNow(); render();
  });
}
function buildMoreMenu() {
  const n = noteById(ui.editingId);
  if (!n) return;
  /* colors */
  const colors = $("#noteColors");
  colors.textContent = "";
  Object.entries(NOTE_COLORS).forEach(([key, rgb]) => {
    const b = document.createElement("button");
    b.className = "swatch note-swatch" + (n.color === key ? " on" : "");
    b.dataset.color = key;
    b.style.background = rgb ? `rgba(${rgb},.55)` : "linear-gradient(180deg,#f4f7fb,#8d97a6)";
    b.setAttribute("aria-label", key);
    b.addEventListener("click", () => {
      n.color = key; touchNote(); saveNow();
      fillEditor(n); buildMoreMenu();
    });
    colors.appendChild(b);
  });
  /* reminder input value */
  const input = $("#reminderInput");
  if (n.reminder) {
    const d = new Date(n.reminder - new Date().getTimezoneOffset() * 60000);
    input.value = d.toISOString().slice(0, 16);
  } else input.value = "";
  /* menu items */
  const items = [
    ["duplicate", () => { duplicateNote(n); }],
    ["share", () => shareNote(n)],
    ["exportMd", () => download(fileBase(n) + ".md", notePlainText(n, true), "text/markdown")],
    ["exportTxt", () => download(fileBase(n) + ".txt", notePlainText(n, false), "text/plain")],
    ["printBtn", () => printNote(n)],
    n.archived ? ["unarchiveBtn", () => { archiveNote(n, false); closeEditor(); }]
               : ["archiveBtn", () => { archiveNote(n, true); closeEditor(); }],
    n.pinHash ? ["removePin", async () => {
        const pin = await askPin(t("pinEnterTitle"));
        if (pin === null) return;
        if (!(await verifyPin(n, pin))) { toast(t("pinWrong")); return; }
        n.pinHash = null; n.pinSalt = null; saveNow(); toast(t("pinRemoved"));
      }]
      : ["lockBtn", () => setPinFlow(n)]
  ];
  const menu = $("#moreMenu");
  menu.textContent = "";
  for (const [key, fn] of items) {
    const b = document.createElement("button");
    b.className = "menu-item";
    b.textContent = t(key);
    b.addEventListener("click", () => { closeSheet(); setTimeout(fn, 60); });
    menu.appendChild(b);
  }
}
function buildTemplateMenu() {
  const menu = $("#templateMenu");
  menu.textContent = "";
  const items = [
    ["tplBlank", () => openEditor(null)],
    ["tplCheck", async () => {
      await openEditor(null);
      const n = noteById(ui.editingId);
      n.checklist = [{ id: uid(), text: "", done: false }];
      n.checklist = [];
      $("#checkSection").hidden = false;
      renderChecklist(n);
      $("#checkSection").hidden = false;
      $("#checkInput").focus();
    }],
    ["tplJournal", async () => {
      await openEditor(null);
      const n = noteById(ui.editingId);
      const date = new Intl.DateTimeFormat(LOCALES[state.lang],
        { weekday: "long", day: "numeric", month: "long" }).format(Date.now());
      n.title = t("journalTitle") + " — " + date;
      n.body = t("journalBody");
      n.tags = ["journal"];
      touchNote(); saveNow(); fillEditor(n);
    }],
    ["tplIdea", async () => {
      await openEditor(null);
      const n = noteById(ui.editingId);
      n.title = t("ideaTitle");
      n.body = t("ideaBody");
      touchNote(); saveNow(); fillEditor(n);
      $("#noteTitle").focus();
    }]
  ];
  for (const [key, fn] of items) {
    const b = document.createElement("button");
    b.className = "menu-item";
    b.textContent = t(key);
    b.addEventListener("click", () => { closeSheet(); setTimeout(fn, 80); });
    menu.appendChild(b);
  }
}

/* ---------- backup ---------- */
function exportBackup() {
  const payload = { app: "ng7-notes", version: 2,
    exportedAt: new Date().toISOString(), notes: state.notes };
  download("ng7-notes-backup-" + new Date().toISOString().slice(0, 10) + ".json",
    JSON.stringify(payload, null, 2), "application/json");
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
        else if (n.updated > state.notes[i].updated) { state.notes[i] = n; changed++; }
      }
      saveNow(); render();
      toast(t("imported").replace("{n}", changed));
    } catch (e) { toast(t("importError")); }
  };
  reader.onerror = () => toast(t("importError"));
  reader.readAsText(file);
}

/* ---------- events ---------- */
let deferredInstall = null;
window.addEventListener("beforeinstallprompt", (e) => {
  e.preventDefault();
  deferredInstall = e;
  if (ui.view === "settings") renderSettingsBits();
});
function bindEvents() {
  /* FAB: tap = blank, long-press / right-click = templates */
  let fabTimer = 0, fabLong = false;
  const fab = $("#fab");
  fab.addEventListener("pointerdown", () => {
    fabLong = false;
    fabTimer = setTimeout(() => {
      fabLong = true;
      buildTemplateMenu(); openSheet("templateSheet");
    }, 480);
  });
  ["pointerup", "pointerleave", "pointercancel"].forEach((ev) =>
    fab.addEventListener(ev, () => clearTimeout(fabTimer)));
  fab.addEventListener("contextmenu", (e) => {
    e.preventDefault();
    buildTemplateMenu(); openSheet("templateSheet");
  });
  fab.addEventListener("click", () => { if (!fabLong) openEditor(null); fabLong = false; });

  $("#searchInput").addEventListener("input", (ev) => {
    ui.query = ev.target.value;
    $("#searchClear").hidden = !ui.query;
    renderList();
  });
  $("#searchClear").addEventListener("click", () => {
    ui.query = ""; $("#searchInput").value = "";
    $("#searchClear").hidden = true; renderList();
  });
  $("#sortSelect").addEventListener("change", (ev) => {
    state.sort = ev.target.value; saveNow(); renderList();
  });
  $("#layoutBtn").addEventListener("click", () => {
    state.layout = state.layout === "grid" ? "list" : "grid";
    saveNow(); applyLang();
  });
  $("#langRow").addEventListener("click", (ev) => {
    const b = ev.target.closest("button[data-lang]");
    if (!b || b.dataset.lang === state.lang) return;
    state.lang = b.dataset.lang; saveNow(); applyLang();
  });
  $("#motionRow").addEventListener("click", (ev) => {
    const b = ev.target.closest("button[data-motion]");
    if (!b) return;
    state.motion = b.dataset.motion; saveNow(); applyLang();
  });
  $("#idleToggle").addEventListener("click", () => {
    state.idleClock = !state.idleClock; saveNow(); applyLang(); pokeIdle();
  });
  $("#soundToggle").addEventListener("click", () => {
    state.sound = !state.sound; saveNow(); applyLang();
    if (state.sound) droplet();
  });
  $(".brand-mark").addEventListener("click", (ev) => {
    const el = ev.currentTarget;
    el.classList.remove("droplet-press");
    void el.offsetWidth;
    el.classList.add("droplet-press");
    droplet();
  });
  $("#exportBtn").addEventListener("click", exportBackup);
  $("#importBtn").addEventListener("click", () => $("#importFile").click());
  $("#importFile").addEventListener("change", (ev) => {
    importBackup(ev.target.files[0]); ev.target.value = "";
  });
  $("#notifBtn").addEventListener("click", async () => {
    if (!("Notification" in window)) { toast(t("notifUnsupported")); return; }
    try { await Notification.requestPermission(); } catch (e) {}
    renderSettingsBits();
    checkReminders();
  });
  $("#installBtn").addEventListener("click", async () => {
    if (!deferredInstall) return;
    deferredInstall.prompt();
    try { await deferredInstall.userChoice; } catch (e) {}
    deferredInstall = null;
    renderSettingsBits();
  });

  /* editor fields */
  $("#editorBack").addEventListener("click", closeEditor);
  $("#noteTitle").addEventListener("input", (ev) => {
    const n = touchNote(); if (n) { n.title = ev.target.value; renderBacklinks(n); }
  });
  $("#noteBody").addEventListener("input", (ev) => {
    const n = touchNote(); if (n) n.body = ev.target.value;
    updateWordCount();
  });
  $("#noteTags").addEventListener("input", (ev) => {
    const n = touchNote(); if (!n) return;
    n.tags = [...new Set(ev.target.value.split(/[,،]/)
      .map((x) => x.trim().slice(0, 30)).filter(Boolean))].slice(0, 12);
  });
  $("#editorPin").addEventListener("click", () => {
    const n = touchNote(); if (!n) return;
    n.pinned = !n.pinned; syncPinBtn(n); saveNow(); showSaved();
  });
  $("#editorDrawToggle").addEventListener("click", () => setDrawOpen(!ui.drawOpen));
  $("#editorMore").addEventListener("click", () => {
    buildMoreMenu(); openSheet("moreSheet");
  });
  $("#editorDelete").addEventListener("click", async () => {
    const n = noteById(ui.editingId);
    if (!n) return;
    if (n.trashed) {
      const ok = await askConfirm(t("deleteConfirm"), t("deleteBtn"));
      if (!ok) return;
      state.notes = state.notes.filter((x) => x.id !== n.id);
      saveNow(); closeEditor(); toast(t("permDeleted"));
      return;
    }
    trashNote(n);
    closeEditor();
  });
  $("#restoreBtn").addEventListener("click", () => {
    const n = noteById(ui.editingId); if (!n) return;
    n.trashed = null; saveNow(); toast(t("restored")); closeEditor();
  });
  $("#permDeleteBtn").addEventListener("click", async () => {
    const n = noteById(ui.editingId); if (!n) return;
    const ok = await askConfirm(t("deleteConfirm"), t("deleteBtn"));
    if (!ok) return;
    state.notes = state.notes.filter((x) => x.id !== n.id);
    saveNow(); closeEditor(); toast(t("permDeleted"));
  });
  $("#unarchiveBtn").addEventListener("click", () => {
    const n = noteById(ui.editingId); if (!n) return;
    archiveNote(n, false); closeEditor();
  });

  /* action row */
  $("#actionRow").addEventListener("click", (ev) => {
    const b = ev.target.closest("[data-action]");
    if (!b) return;
    const n = noteById(ui.editingId);
    if (!n) return;
    if (b.dataset.action === "checklist") {
      $("#checkSection").hidden = false;
      $("#checkInput").focus();
      $("#checkSection").scrollIntoView({ behavior: "smooth", block: "nearest" });
    }
    if (b.dataset.action === "photo") $("#photoFile").click();
    if (b.dataset.action === "record") toggleRecording();
    if (b.dataset.action === "dictate") dictate();
    if (b.dataset.action === "reminder") { buildMoreMenu(); openSheet("moreSheet"); }
  });
  $("#photoFile").addEventListener("change", (ev) => {
    addPhotoFile(ev.target.files[0]); ev.target.value = "";
  });
  $("#checkAdd").addEventListener("click", addCheckItem);
  $("#checkInput").addEventListener("keydown", (ev) => {
    if (ev.key === "Enter") { ev.preventDefault(); addCheckItem(); }
  });
  $("#mdToolbar").addEventListener("click", (ev) => {
    const b = ev.target.closest("[data-md]");
    if (b) mdInsert(b.dataset.md);
  });
  $("#previewToggle").addEventListener("click", () => setPreview(!ui.preview));

  /* drawing tools */
  $("#eraserBtn").addEventListener("click", () => {
    brush.eraser = !brush.eraser; syncBrush();
  });
  $("#highlighterBtn").addEventListener("click", () => {
    brush.highlighter = !brush.highlighter;
    if (brush.highlighter) brush.eraser = false;
    syncBrush();
  });
  $("#undoBtn").addEventListener("click", () => {
    const n = noteById(ui.editingId);
    if (!n || !drawHistory.length) return;
    try { n.strokes = JSON.parse(drawHistory.pop()).map(sanitizeStroke).filter(Boolean); }
    catch (e) { return; }
    redrawCanvas(); touchNote();
  });
  $("#clearDrawBtn").addEventListener("click", () => {
    const n = noteById(ui.editingId);
    if (!n || !n.strokes.length) return;
    pushHistory(n);
    n.strokes = [];
    redrawCanvas(); touchNote();
  });

  /* sheets / pin / reminder */
  $("#sheetClose").addEventListener("click", closeSheet);
  $("#sheetBox").addEventListener("click", (ev) => {
    if (ev.target.id === "sheetBox") closeSheet();
  });
  $("#pinCancel").addEventListener("click", closeSheet);
  const submitPin = () => {
    const v = $("#pinInput").value.trim();
    if (!/^\d{4}$/.test(v)) {
      $("#pinError").textContent = t("pinShort");
      const card = $("#sheetBox .sheet-card");
      card.classList.remove("shake"); void card.offsetWidth;
      card.classList.add("shake");
      return;
    }
    const res = pinResolve; pinResolve = null;
    closeSheet();
    if (res) res(v);
  };
  $("#pinOk").addEventListener("click", submitPin);
  $("#pinInput").addEventListener("keydown", (ev) => {
    if (ev.key === "Enter") submitPin();
  });
  $("#reminderSave").addEventListener("click", async () => {
    const n = noteById(ui.editingId);
    const v = $("#reminderInput").value;
    if (!n || !v) return;
    const ts = new Date(v).getTime();
    if (!isFinite(ts)) return;
    n.reminder = ts; n.reminderFiredFor = 0;
    touchNote(); saveNow();
    renderReminderRow(n);
    closeSheet();
    toast(t("reminderSet"));
    if ("Notification" in window && Notification.permission === "default") {
      try { await Notification.requestPermission(); } catch (e) {}
    }
    checkReminders();
  });
  $("#reminderClear").addEventListener("click", () => {
    const n = noteById(ui.editingId);
    if (!n) return;
    n.reminder = null; touchNote(); saveNow();
    renderReminderRow(n); closeSheet();
  });

  /* confirm / toast / viewer */
  $("#confirmOk").addEventListener("click", () => settleConfirm(true));
  $("#confirmCancel").addEventListener("click", () => settleConfirm(false));
  $("#confirmBox").addEventListener("click", (ev) => {
    if (ev.target.id === "confirmBox") settleConfirm(false);
  });
  $("#toastAction").addEventListener("click", () => {
    const fn = toastActionFn; toastActionFn = null;
    hideToast();
    if (fn) fn();
  });
  const closeViewer = () => {
    const v = $("#photoViewer");
    v.classList.remove("show");
    setTimeout(() => { v.hidden = true; }, 240);
  };
  $("#photoViewerClose").addEventListener("click", closeViewer);
  $("#photoViewer").addEventListener("click", (ev) => {
    if (ev.target.id === "photoViewer") closeViewer();
  });
  document.addEventListener("keydown", (ev) => {
    pokeIdle();
    if (ev.key !== "Escape") return;
    if (confirmResolve) settleConfirm(false);
    else if (!$("#photoViewer").hidden) closeViewer();
    else if (sheetOpen()) closeSheet();
    else if (idleMode) exitIdle();
    else if (ui.editingId) closeEditor();
  });
  document.addEventListener("wheel", pokeIdle, { passive: true });
  document.addEventListener("touchmove", pokeIdle, { passive: true });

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
    else { checkReminders(); pokeIdle(); }
  });
  window.addEventListener("beforeunload", saveNow);
}

/* ---------- init ---------- */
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
pokeIdle();
checkReminders();
setInterval(checkReminders, 20000);
if ("serviceWorker" in navigator && /^https?:$/.test(location.protocol)) {
  window.addEventListener("load", () =>
    navigator.serviceWorker.register("sw.js").catch(() => {}));
}
window.NG7Notes = { get state() { return state; }, ui, openEditor, closeEditor,
  goView, enterIdle, exitIdle, checkReminders, renderMarkdown };
