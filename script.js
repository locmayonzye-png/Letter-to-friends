const STORAGE_KEY = "christmas_gift_studio_v2";
const UI_STATE_KEY = "christmas_gift_studio_ui_v1";

const THEME_PRESETS = {
  crimson: { box: "#8f1116", ribbon: "#e6ba4c", bg: "#163d31", paper: "#fdf9ef" },
  emerald: { box: "#0d4a31", ribbon: "#e2b444", bg: "#163d31", paper: "#fdf9ef" },
  midnight: { box: "#13284f", ribbon: "#cfd9e8", bg: "#182852", paper: "#fdf9ef" },
  ivory: { box: "#e6dac5", ribbon: "#b5181e", bg: "#2b1922", paper: "#fdf9ef" },
  rose: { box: "#a63858", ribbon: "#f4d1a6", bg: "#3b1424", paper: "#fff7f8" },
  plum: { box: "#4b2266", ribbon: "#e8c468", bg: "#231438", paper: "#fdf9ef" }
};

const OCCASIONS = {
  christmas: {
    label: "Christmas",
    eyebrow: "A Holiday Keepsake",
    title: "Merry Christmas",
    seal: "❄",
    crest: "✦ ❄ ✦",
    pageTitle: "A Christmas Gift For You",
    lights: true,
    particleMode: "snow",
    defaultBg: "#163d31"
  },
  newyear: {
    label: "New Year",
    eyebrow: "A Toast to New Beginnings",
    title: "Happy New Year",
    seal: "✦",
    crest: "✦ ✨ ✦",
    pageTitle: "A New Year Gift For You",
    lights: true,
    particleMode: "gold",
    defaultBg: "#182852"
  },
  birthday: {
    label: "Birthday",
    eyebrow: "A Special Celebration",
    title: "Happy Birthday",
    seal: "★",
    crest: "✦ ★ ✦",
    pageTitle: "A Birthday Gift For You",
    lights: true,
    particleMode: "confetti",
    defaultBg: "#2c1e4a"
  },
  valentine: {
    label: "Valentine's / Love",
    eyebrow: "From My Heart to Yours",
    title: "Happy Valentine's",
    seal: "♥",
    crest: "✦ ♥ ✦",
    pageTitle: "A Letter Full of Love",
    lights: false,
    particleMode: "hearts",
    defaultBg: "#4a1222"
  },
  thankyou: {
    label: "Thank You",
    eyebrow: "A Note of Gratitude",
    title: "Thank You",
    seal: "❀",
    crest: "✦ ❀ ✦",
    pageTitle: "A Note of Gratitude",
    lights: false,
    particleMode: "gold",
    defaultBg: "#1c3a34"
  },
  congrats: {
    label: "Congratulations",
    eyebrow: "Celebrating Your Milestone",
    title: "Congratulations!",
    seal: "♛",
    crest: "✦ ♛ ✦",
    pageTitle: "Congratulations!",
    lights: true,
    particleMode: "confetti",
    defaultBg: "#1d2d44"
  },
  justbecause: {
    label: "Just Because",
    eyebrow: "Thinking of You",
    title: "A Letter For You",
    seal: "✉",
    crest: "✦ ✧ ✦",
    pageTitle: "A Special Letter For You",
    lights: false,
    particleMode: "gold",
    defaultBg: "#1f2d38"
  },
  custom: {
    label: "Custom",
    eyebrow: "A Special Keepsake",
    title: "A Special Gift",
    seal: "✦",
    crest: "✦ ✧ ✦",
    pageTitle: "A Special Gift For You",
    lights: false,
    particleMode: "gold",
    defaultBg: "#1f2d38"
  }
};

const PREVIEW_LABELS = {
  gift: "Gift Box",
  envelope: "Sealed Envelope",
  letter: "Parchment Letter"
};

const DEFAULT_GIFTS = [
  {
    id: "gift-default-1",
    recipient: "My Friends",
    theme: "crimson",
    colors: { ...THEME_PRESETS.crimson },
    occasion: "christmas",
    customOccasion: "",
    greeting: "Merry Christmas, Everyone!",
    body: `Wishing you a holiday season filled with warmth, laughter, and the kind of memories we'll still be talking about years from now.

Thank you for sticking around through the late nights, random hangouts, and every chaotic moment in between. Life is genuinely brighter with friends like you in it.

May your holidays be cozy, your tables be full, and the coming year bring you everything you've been working toward.`,
    signoff: "With warm wishes, Your Friend"
  }
];

// Main Stage DOM Elements
const stageGift = document.getElementById("stage-gift");
const stageEnvelope = document.getElementById("stage-envelope");
const stageLetter = document.getElementById("stage-letter");

const stageEyebrow = document.getElementById("stage-eyebrow");
const stageTitle = document.getElementById("stage-title");
const sealEmblem = document.getElementById("seal-emblem");
const letterCrest = document.getElementById("letter-crest");

const giftBox = document.getElementById("gift-box");
const envelope = document.getElementById("envelope");
const mobileViewBtn = document.getElementById("mobile-view-btn");
const studioBtn = document.getElementById("studio-btn");
const replayBtn = document.getElementById("replay-btn");

const tagRecipient = document.getElementById("tag-recipient");
const giftPrompt = document.getElementById("gift-prompt");
const displayRecipientLine = document.getElementById("display-recipient-line");
const displayGreeting = document.getElementById("display-greeting");
const displayBody = document.getElementById("display-body");
const displaySignoff = document.getElementById("display-signoff");

// Studio Modal Elements
const studioModal = document.getElementById("studio-modal");
const autosaveStatusEl = document.getElementById("autosave-status");
const closeStudioBtn = document.getElementById("close-studio-btn");
const newGiftBtn = document.getElementById("new-gift-btn");
const giftListEl = document.getElementById("gift-list");
const giftForm = document.getElementById("gift-form");

const inputRecipient = document.getElementById("input-recipient");
const inputOccasion = document.getElementById("input-occasion");
const customOccasionField = document.getElementById("custom-occasion-field");
const inputCustomOccasion = document.getElementById("input-custom-occasion");
const inputGreeting = document.getElementById("input-greeting");
const inputBody = document.getElementById("input-body");
const inputSignoff = document.getElementById("input-signoff");
const wordCountEl = document.getElementById("word-count");
const themePicker = document.getElementById("theme-picker");

// Custom Color Pickers
const inputColorBox = document.getElementById("input-color-box");
const inputColorRibbon = document.getElementById("input-color-ribbon");
const inputColorBg = document.getElementById("input-color-bg");
const inputColorPaper = document.getElementById("input-color-paper");
const hexBoxEl = document.getElementById("hex-box");
const hexRibbonEl = document.getElementById("hex-ribbon");
const hexBgEl = document.getElementById("hex-bg");
const hexPaperEl = document.getElementById("hex-paper");

// Live Preview Panel Elements
const previewDeviceToggle = document.getElementById("preview-device-toggle");
const previewViewport = document.getElementById("preview-viewport");
const previewTabs = document.getElementById("preview-tabs");
const previewContextNote = document.getElementById("preview-context-note");
const prevViewGift = document.getElementById("prev-view-gift");
const prevViewEnvelope = document.getElementById("prev-view-envelope");
const prevViewLetter = document.getElementById("prev-view-letter");

const prevEyebrow = document.getElementById("prev-eyebrow");
const prevTitle = document.getElementById("prev-title");
const prevPrompt = document.getElementById("prev-prompt");
const prevTagName = document.getElementById("prev-tag-name");
const prevSealEmblem = document.getElementById("prev-seal-emblem");
const prevCrest = document.getElementById("prev-crest");
const prevRecipientLine = document.getElementById("prev-recipient-line");
const prevGreeting = document.getElementById("prev-greeting");
const prevBody = document.getElementById("prev-body");
const prevSignoff = document.getElementById("prev-signoff");

const shareLinkInput = document.getElementById("share-link-input");
const copyLinkBtn = document.getElementById("copy-link-btn");
const deleteGiftBtn = document.getElementById("delete-gift-btn");
const previewGiftBtn = document.getElementById("preview-gift-btn");
const toastEl = document.getElementById("toast");

// State
let savedGifts = loadSavedGifts();
const savedUiState = loadUiState();
let selectedGiftId = savedGifts.some((g) => g.id === savedUiState.selectedGiftId)
  ? savedUiState.selectedGiftId
  : savedGifts[0].id;
let activeGift = { ...(savedGifts.find((g) => g.id === selectedGiftId) || savedGifts[0]) };
let selectedTheme = activeGift.theme || "crimson";
let activePreviewView = "gift";
let previewDevice = savedUiState.previewDevice === "mobile" ? "mobile" : "desktop";
let isMobileViewMode = Boolean(savedUiState.isMobileViewMode);
let currentParticleMode = null;
let isSharedGiftLink = false;
let isAnimating = false;
let autoSaveTimer = null;
let hasPendingChanges = false;

/* ===========================
   COLOR MATH HELPERS
=========================== */
function isValidHex(val) {
  return typeof val === "string" && /^#[0-9a-fA-F]{6}$/.test(val.trim());
}

function hexToRgb(hex) {
  const clean = hex.replace("#", "");
  return {
    r: parseInt(clean.slice(0, 2), 16),
    g: parseInt(clean.slice(2, 4), 16),
    b: parseInt(clean.slice(4, 6), 16)
  };
}

function rgbToHex(r, g, b) {
  const toHex = (n) => Math.max(0, Math.min(255, Math.round(n))).toString(16).padStart(2, "0");
  return `#${toHex(r)}${toHex(g)}${toHex(b)}`;
}

function shadeColor(hex, amount) {
  const { r, g, b } = hexToRgb(hex);
  if (amount >= 0) {
    return rgbToHex(r + (255 - r) * amount, g + (255 - g) * amount, b + (255 - b) * amount);
  }
  const factor = 1 + amount;
  return rgbToHex(r * factor, g * factor, b * factor);
}

function hexToRgba(hex, alpha) {
  const { r, g, b } = hexToRgb(hex);
  return `rgba(${r}, ${g}, ${b}, ${alpha})`;
}

function getLuminance(hex) {
  const { r, g, b } = hexToRgb(hex);
  return (0.299 * r + 0.587 * g + 0.114 * b) / 255;
}

/* ===========================
   LOCAL STORAGE & AUTO-SAVE
=========================== */
function normalizeGift(g) {
  const occasionKey = OCCASIONS[g.occasion] ? g.occasion : "christmas";
  const preset = THEME_PRESETS[g.theme] || THEME_PRESETS.crimson;
  const rawColors = g.colors || {};

  return {
    id: g.id || `gift-${Date.now()}`,
    recipient: typeof g.recipient === "string" ? g.recipient : "My Friend",
    theme: THEME_PRESETS[g.theme] ? g.theme : "custom",
    colors: {
      box: isValidHex(rawColors.box) ? rawColors.box : preset.box,
      ribbon: isValidHex(rawColors.ribbon) ? rawColors.ribbon : preset.ribbon,
      bg: isValidHex(rawColors.bg) ? rawColors.bg : OCCASIONS[occasionKey].defaultBg,
      paper: isValidHex(rawColors.paper) ? rawColors.paper : preset.paper
    },
    occasion: occasionKey,
    customOccasion: typeof g.customOccasion === "string" ? g.customOccasion : "",
    greeting: typeof g.greeting === "string" ? g.greeting : "A Special Message",
    body: typeof g.body === "string" ? g.body : "",
    signoff: typeof g.signoff === "string" ? g.signoff : "Warm Wishes"
  };
}

function loadSavedGifts() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed) && parsed.length > 0) {
        return parsed.map(normalizeGift);
      }
    }
  } catch {
    // Fall back to defaults
  }
  return DEFAULT_GIFTS.map(normalizeGift);
}

function loadUiState() {
  try {
    const raw = localStorage.getItem(UI_STATE_KEY);
    return raw ? JSON.parse(raw) : {};
  } catch {
    return {};
  }
}

function persistUiState() {
  if (isSharedGiftLink) return;
  try {
    localStorage.setItem(
      UI_STATE_KEY,
      JSON.stringify({
        selectedGiftId,
        previewDevice,
        isMobileViewMode
      })
    );
  } catch {
    // Ignore storage errors for UI prefs
  }
}

function persistGifts() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(savedGifts));
    return true;
  } catch {
    return false;
  }
}

function setAutoSaveStatus(state, message) {
  if (!autosaveStatusEl) return;
  autosaveStatusEl.classList.remove("saving", "error");
  if (state === "saving") autosaveStatusEl.classList.add("saving");
  if (state === "error") autosaveStatusEl.classList.add("error");
  autosaveStatusEl.textContent = message;
}

function scheduleAutoSave() {
  if (isSharedGiftLink || studioModal.classList.contains("hidden")) return;
  hasPendingChanges = true;
  setAutoSaveStatus("saving", "Saving...");
  clearTimeout(autoSaveTimer);
  autoSaveTimer = setTimeout(() => {
    flushAutoSave();
  }, 250);
}

function flushAutoSave() {
  clearTimeout(autoSaveTimer);
  autoSaveTimer = null;
  if (isSharedGiftLink || !hasPendingChanges) return null;

  hasPendingChanges = false;
  const saved = saveCurrentGiftFromForm();
  if (saved) {
    renderActiveGift(saved);
  }
  return saved;
}

// Guarantee progress is saved if the user switches tabs, closes, or refreshes
window.addEventListener("pagehide", flushAutoSave);
document.addEventListener("visibilitychange", () => {
  if (document.visibilityState === "hidden") {
    flushAutoSave();
  }
});

/* ===========================
   URL LINK ENCODING & DECODING
=========================== */
function bytesToBase64Url(bytes) {
  let binary = "";
  const chunkSize = 0x8000;
  for (let i = 0; i < bytes.length; i += chunkSize) {
    binary += String.fromCharCode(...bytes.subarray(i, i + chunkSize));
  }
  return btoa(binary).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
}

function base64UrlToBytes(str) {
  const padded = str.replace(/-/g, "+").replace(/_/g, "/") + "===".slice((str.length + 3) % 4);
  const binary = atob(padded);
  const bytes = new Uint8Array(binary.length);
  for (let i = 0; i < binary.length; i++) {
    bytes[i] = binary.charCodeAt(i);
  }
  return bytes;
}

async function encodeGiftToUrl(gift) {
  const n = normalizeGift(gift);
  const data = {
    r: n.recipient.trim() || "My Friend",
    t: n.theme,
    cl: [n.colors.box, n.colors.ribbon, n.colors.bg, n.colors.paper],
    o: n.occasion,
    g: n.greeting.trim() || "A Special Message",
    b: n.body,
    s: n.signoff.trim() || "Warm Wishes"
  };

  if (data.o === "custom" && n.customOccasion.trim()) {
    data.c = n.customOccasion.trim();
  }

  const payload = JSON.stringify(data);
  const rawBytes = new TextEncoder().encode(payload);
  let encodedToken = "";

  if (typeof CompressionStream !== "undefined") {
    try {
      const stream = new Blob([rawBytes]).stream().pipeThrough(new CompressionStream("deflate-raw"));
      const compressed = new Uint8Array(await new Response(stream).arrayBuffer());
      encodedToken = "z." + bytesToBase64Url(compressed);
    } catch {
      encodedToken = "u." + bytesToBase64Url(rawBytes);
    }
  } else {
    encodedToken = "u." + bytesToBase64Url(rawBytes);
  }

  const baseUrl = window.location.href.split("#")[0];
  return `${baseUrl}#gift=${encodedToken}`;
}

async function decodeGiftFromHash(hash) {
  if (!hash || !hash.startsWith("#gift=")) return null;

  try {
    const token = hash.slice("#gift=".length);
    const mode = token.slice(0, 2);
    const dataStr = token.slice(2);
    const bytes = base64UrlToBytes(dataStr);

    let jsonBytes = bytes;
    if (mode === "z." && typeof DecompressionStream !== "undefined") {
      const stream = new Blob([bytes]).stream().pipeThrough(new DecompressionStream("deflate-raw"));
      jsonBytes = new Uint8Array(await new Response(stream).arrayBuffer());
    }

    const parsed = JSON.parse(new TextDecoder().decode(jsonBytes));
    const cl = Array.isArray(parsed.cl) ? parsed.cl : [];

    return normalizeGift({
      recipient: parsed.r,
      theme: parsed.t,
      colors: {
        box: cl[0],
        ribbon: cl[1],
        bg: cl[2],
        paper: cl[3]
      },
      occasion: parsed.o || "christmas",
      customOccasion: parsed.c || "",
      greeting: parsed.g,
      body: parsed.b,
      signoff: parsed.s
    });
  } catch {
    return null;
  }
}

/* ===========================
   APPLY COLORS & OCCASION
=========================== */
function getOccasionConfig(occasionKey, customTitle) {
  const validKey = OCCASIONS[occasionKey] ? occasionKey : "christmas";
  const base = OCCASIONS[validKey];

  if (validKey === "custom") {
    const title = (customTitle || "").trim() || base.title;
    return {
      ...base,
      key: validKey,
      title,
      displayLabel: title,
      pageTitle: `${title} — A Letter For You`
    };
  }

  return {
    ...base,
    key: validKey,
    displayLabel: base.label
  };
}

function applyCustomColors(colors) {
  const root = document.documentElement.style;
  const { box, ribbon, bg, paper } = colors;

  // 3D Gift Box & Lid Shades
  root.setProperty("--box-light", shadeColor(box, 0.22));
  root.setProperty("--box-mid", box);
  root.setProperty("--box-dark", shadeColor(box, -0.38));
  root.setProperty("--lid-light", shadeColor(box, 0.3));
  root.setProperty("--lid-dark", shadeColor(box, -0.22));

  // Envelope Shades
  root.setProperty("--env-light", shadeColor(box, 0.14));
  root.setProperty("--env-mid", shadeColor(box, -0.14));
  root.setProperty("--env-dark", shadeColor(box, -0.4));
  root.setProperty("--env-back-deep", shadeColor(box, -0.65));

  // Ribbon & Wax Seal Shades
  root.setProperty("--ribbon-hi", shadeColor(ribbon, 0.62));
  root.setProperty("--ribbon-mid", ribbon);
  root.setProperty("--ribbon-dark", shadeColor(ribbon, -0.34));
  root.setProperty("--seal-hi", shadeColor(ribbon, 0.48));
  root.setProperty("--seal-mid", ribbon);
  root.setProperty("--seal-dark", shadeColor(ribbon, -0.42));
  root.setProperty(
    "--seal-icon-color",
    getLuminance(ribbon) > 0.72 ? "rgba(45, 32, 18, 0.88)" : "rgba(255, 248, 225, 0.94)"
  );
  root.setProperty("--accent-glow", hexToRgba(ribbon, 0.36));

  // Background Atmosphere
  root.setProperty("--bg-radial-top", bg);
  root.setProperty("--bg-radial-mid", shadeColor(bg, -0.48));
  root.setProperty("--bg-radial-edge", shadeColor(bg, -0.78));
  root.setProperty("--bokeh-a", hexToRgba(ribbon, 0.38));
  root.setProperty("--bokeh-b", hexToRgba(box, 0.36));
  root.setProperty("--bokeh-c", hexToRgba(shadeColor(bg, 0.32), 0.36));

  // Letter Paper & Auto-Contrasting Ink
  const isDarkPaper = getLuminance(paper) < 0.42;
  root.setProperty("--parchment-light", isDarkPaper ? shadeColor(paper, 0.12) : paper);
  root.setProperty("--parchment-mid", shadeColor(paper, isDarkPaper ? -0.04 : -0.05));
  root.setProperty("--parchment-edge", shadeColor(paper, isDarkPaper ? -0.2 : -0.14));
  root.setProperty("--under-sheet", shadeColor(paper, isDarkPaper ? -0.32 : -0.1));

  if (isDarkPaper) {
    root.setProperty("--ink-dark", "#f7f0e2");
    root.setProperty("--ink-muted", "rgba(247, 240, 226, 0.72)");
    root.setProperty("--letter-heading", shadeColor(ribbon, 0.35));
    root.setProperty("--letter-signoff", shadeColor(ribbon, 0.45));
    root.setProperty("--gold-foil", shadeColor(ribbon, 0.15));
  } else {
    root.setProperty("--ink-dark", "#2c1e16");
    root.setProperty("--ink-muted", "#6c5544");
    root.setProperty(
      "--letter-heading",
      getLuminance(box) > 0.65 ? shadeColor(box, -0.58) : shadeColor(box, -0.1)
    );
    root.setProperty(
      "--letter-signoff",
      getLuminance(bg) > 0.55 ? shadeColor(bg, -0.5) : shadeColor(bg, 0.05)
    );
    root.setProperty(
      "--gold-foil",
      getLuminance(ribbon) > 0.78 ? shadeColor(ribbon, -0.35) : ribbon
    );
  }
}

function applyAppearance(colors, occasionConfig) {
  const classes = [`occasion-${occasionConfig.key}`];
  if (occasionConfig.lights) classes.push("has-lights");
  if (isMobileViewMode && !isSharedGiftLink) classes.push("mobile-view-mode");
  document.body.className = classes.join(" ");

  applyCustomColors(colors);

  if (currentParticleMode !== occasionConfig.particleMode) {
    createAmbientParticles(occasionConfig.particleMode);
  }
}

function renderParagraphs(containerEl, text, fallbackText = "") {
  containerEl.innerHTML = "";
  const content = (text || "").trim() ? text : fallbackText;

  const paragraphs = content
    .split(/\r?\n+/)
    .map((line) => line.replace(/^[\t ]+/, "").trimEnd())
    .filter(Boolean);

  paragraphs.forEach((paragraphText) => {
    const p = document.createElement("p");
    p.textContent = paragraphText;
    containerEl.appendChild(p);
  });
}

function renderActiveGift(gift) {
  const normalized = normalizeGift(gift);
  activeGift = { ...normalized, colors: { ...normalized.colors } };

  const occ = getOccasionConfig(normalized.occasion, normalized.customOccasion);
  applyAppearance(normalized.colors, occ);

  const recipientDisplay = normalized.recipient.trim() || "My Friend";
  const greetingDisplay = normalized.greeting.trim() || "A Special Message";
  const signoffDisplay = normalized.signoff.trim() || "Warm Wishes";

  document.title = occ.pageTitle;
  stageEyebrow.textContent = occ.eyebrow;
  stageTitle.textContent = occ.title;
  sealEmblem.textContent = occ.seal;
  letterCrest.textContent = occ.crest;

  tagRecipient.textContent = recipientDisplay;
  giftPrompt.textContent = `A special gift for ${recipientDisplay} — tap to unwrap`;
  displayRecipientLine.textContent = `Dearest ${recipientDisplay}`;
  displayGreeting.textContent = greetingDisplay;
  renderParagraphs(displayBody, normalized.body);
  displaySignoff.textContent = signoffDisplay;
}

function showStage(target) {
  [stageGift, stageEnvelope, stageLetter].forEach((s) => s.classList.remove("active"));
  target.classList.add("active");
}

function resetExperience() {
  isAnimating = false;
  giftBox.classList.remove("opening", "fade-out");
  stageEnvelope.classList.remove("opening");
  envelope.classList.remove("opening", "fade-out");
  replayBtn.classList.add("hidden");
  showStage(stageGift);
}

/* ===========================
   MAIN PAGE MOBILE VIEW TOGGLE
=========================== */
function setMobileViewMode(enabled, shouldPersist = true) {
  isMobileViewMode = Boolean(enabled) && !isSharedGiftLink;
  document.body.classList.toggle("mobile-view-mode", isMobileViewMode);
  mobileViewBtn.classList.toggle("active-toggle", isMobileViewMode);
  mobileViewBtn.setAttribute("aria-pressed", String(isMobileViewMode));
  mobileViewBtn.textContent = isMobileViewMode ? "🖥️ Desktop View" : "📱 Mobile View";
  if (shouldPersist) persistUiState();
}

mobileViewBtn.addEventListener("click", () => {
  setMobileViewMode(!isMobileViewMode);
  showToast(isMobileViewMode ? "Switched to Mobile View" : "Switched to Desktop View");
});

// Step 1: Unwrap Gift -> Show Envelope
giftBox.addEventListener("click", () => {
  if (isAnimating) return;
  isAnimating = true;

  const rect = giftBox.getBoundingClientRect();
  spawnSparkles(rect.left + rect.width / 2, rect.top + rect.height * 0.35, 55);
  giftBox.classList.add("opening");

  setTimeout(() => {
    giftBox.classList.add("fade-out");
  }, 480);

  setTimeout(() => {
    showStage(stageEnvelope);
    replayBtn.classList.remove("hidden");
    isAnimating = false;
  }, 900);
});

// Step 2: Open Envelope -> Smoothly Zoom & Unfold Letter
envelope.addEventListener("click", () => {
  if (isAnimating) return;
  isAnimating = true;

  const rect = envelope.getBoundingClientRect();
  spawnSparkles(rect.left + rect.width / 2, rect.top + rect.height * 0.5, 45);
  stageEnvelope.classList.add("opening");
  envelope.classList.add("opening");

  setTimeout(() => {
    envelope.classList.add("fade-out");
  }, 400);

  setTimeout(() => {
    showStage(stageLetter);
    isAnimating = false;
  }, 750);
});

replayBtn.addEventListener("click", resetExperience);

/* ===========================
   LIVE VISUALIZATION PANEL
=========================== */
function setPreviewDevice(device, shouldPersist = true) {
  previewDevice = device === "mobile" ? "mobile" : "desktop";
  previewViewport.classList.toggle("is-mobile-frame", previewDevice === "mobile");

  previewDeviceToggle.querySelectorAll(".device-btn").forEach((btn) => {
    btn.classList.toggle("active", btn.dataset.device === previewDevice);
  });

  if (shouldPersist) persistUiState();
  setPreviewView(activePreviewView);
}

previewDeviceToggle.addEventListener("click", (e) => {
  const btn = e.target.closest(".device-btn");
  if (!btn) return;
  setPreviewDevice(btn.dataset.device);
});

function setPreviewView(viewName, reasonText = "") {
  const valid = ["gift", "envelope", "letter"].includes(viewName) ? viewName : "gift";
  activePreviewView = valid;

  previewTabs.querySelectorAll(".preview-tab").forEach((tab) => {
    const isActive = tab.dataset.preview === valid;
    tab.classList.toggle("active", isActive);
    tab.setAttribute("aria-selected", String(isActive));
  });

  prevViewGift.classList.toggle("active", valid === "gift");
  prevViewEnvelope.classList.toggle("active", valid === "envelope");
  prevViewLetter.classList.toggle("active", valid === "letter");

  const label = PREVIEW_LABELS[valid];
  const deviceLabel = previewDevice === "mobile" ? "Mobile" : "Desktop";
  previewContextNote.innerHTML = reasonText
    ? `${deviceLabel} preview: <strong>${label}</strong> (${reasonText})`
    : `${deviceLabel} preview: <strong>${label}</strong> — switches automatically as you edit.`;
}

function updateStudioPreview() {
  const draft = getFormDraft();
  const occ = getOccasionConfig(draft.occasion, draft.customOccasion);
  const recipientDisplay = draft.recipient.trim() || "My Friend";

  // Sync live colors & atmosphere
  applyAppearance(draft.colors, occ);

  // Sync Gift Preview
  prevEyebrow.textContent = occ.eyebrow;
  prevTitle.textContent = occ.title;
  prevTagName.textContent = recipientDisplay;
  prevPrompt.textContent = `A special gift for ${recipientDisplay} — tap to unwrap`;

  // Sync Envelope Preview
  prevSealEmblem.textContent = occ.seal;

  // Sync Letter Preview
  prevCrest.textContent = occ.crest;
  prevRecipientLine.textContent = `Dearest ${recipientDisplay}`;
  prevGreeting.textContent = draft.greeting.trim() || "A Special Message";
  renderParagraphs(
    prevBody,
    draft.body,
    "Start typing your letter to see your indented paragraphs appear live here..."
  );
  prevSignoff.textContent = draft.signoff.trim() || "Warm Wishes";
}

previewTabs.addEventListener("click", (e) => {
  const tab = e.target.closest(".preview-tab");
  if (!tab) return;
  setPreviewView(tab.dataset.preview);
});

/* ===========================
   GIFT STUDIO (MAKE A LETTER)
=========================== */
function updateWordCount() {
  const text = inputBody.value.trim();
  const count = text ? text.split(/\s+/).length : 0;
  wordCountEl.textContent = `${count} ${count === 1 ? "word" : "words"}`;
}

function setColorInputs(colors) {
  inputColorBox.value = colors.box;
  inputColorRibbon.value = colors.ribbon;
  inputColorBg.value = colors.bg;
  inputColorPaper.value = colors.paper;
  updateHexLabels();
}

function updateHexLabels() {
  hexBoxEl.textContent = inputColorBox.value.toUpperCase();
  hexRibbonEl.textContent = inputColorRibbon.value.toUpperCase();
  hexBgEl.textContent = inputColorBg.value.toUpperCase();
  hexPaperEl.textContent = inputColorPaper.value.toUpperCase();
}

function setSwatchHighlight(themeName) {
  selectedTheme = THEME_PRESETS[themeName] ? themeName : "custom";
  themePicker.querySelectorAll(".swatch").forEach((btn) => {
    btn.classList.toggle("active", btn.dataset.theme === selectedTheme);
  });
}

function toggleCustomOccasionField() {
  const isCustom = inputOccasion.value === "custom";
  customOccasionField.classList.toggle("hidden", !isCustom);
  inputCustomOccasion.required = isCustom;
}

function getFormDraft() {
  return normalizeGift({
    id: selectedGiftId,
    recipient: inputRecipient.value,
    theme: selectedTheme,
    colors: {
      box: inputColorBox.value,
      ribbon: inputColorRibbon.value,
      bg: inputColorBg.value,
      paper: inputColorPaper.value
    },
    occasion: inputOccasion.value,
    customOccasion: inputCustomOccasion.value,
    greeting: inputGreeting.value,
    body: inputBody.value,
    signoff: inputSignoff.value
  });
}

async function refreshShareLinkPreview() {
  const draft = getFormDraft();
  shareLinkInput.value = await encodeGiftToUrl(draft);
}

function renderGiftList() {
  giftListEl.innerHTML = "";

  savedGifts.forEach((gift) => {
    const occ = getOccasionConfig(gift.occasion, gift.customOccasion);
    const recipientName = gift.recipient.trim() || "Untitled";
    const li = document.createElement("li");
    li.className = `gift-item ${gift.id === selectedGiftId ? "active" : ""}`;

    li.innerHTML = `
      <div class="gift-item-info">
        <span class="gift-dot" style="background: ${gift.colors.box}; border-color: ${gift.colors.ribbon}"></span>
        <div class="gift-item-text">
          <span class="gift-item-name"></span>
          <span class="gift-item-occasion"></span>
        </div>
      </div>
      <button class="quick-copy-btn" type="button" title="Copy link for this gift">🔗</button>
    `;

    li.querySelector(".gift-item-name").textContent = `For ${recipientName}`;
    li.querySelector(".gift-item-occasion").textContent = occ.displayLabel;

    li.addEventListener("click", (e) => {
      if (e.target.closest(".quick-copy-btn")) return;
      if (gift.id === selectedGiftId) return;
      flushAutoSave();
      selectGiftInEditor(gift.id);
    });

    li.querySelector(".quick-copy-btn").addEventListener("click", async () => {
      if (gift.id === selectedGiftId) flushAutoSave();
      const latest = savedGifts.find((g) => g.id === gift.id) || gift;
      const url = await encodeGiftToUrl(latest);
      copyTextToClipboard(url, `Link copied for ${latest.recipient.trim() || "your friend"}!`);
    });

    giftListEl.appendChild(li);
  });
}

async function selectGiftInEditor(id) {
  const gift = normalizeGift(savedGifts.find((g) => g.id === id) || savedGifts[0]);
  selectedGiftId = gift.id;
  persistUiState();

  inputRecipient.value = gift.recipient;
  inputOccasion.value = gift.occasion;
  inputCustomOccasion.value = gift.customOccasion || "";
  toggleCustomOccasionField();

  setColorInputs(gift.colors);
  setSwatchHighlight(gift.theme);

  inputGreeting.value = gift.greeting;
  inputBody.value = gift.body;
  inputSignoff.value = gift.signoff;

  updateWordCount();
  renderGiftList();
  renderActiveGift(gift);
  updateStudioPreview();
  setAutoSaveStatus("saved", "✓ Auto-saved");
  await refreshShareLinkPreview();
}

function saveCurrentGiftFromForm() {
  const updated = getFormDraft();
  const idx = savedGifts.findIndex((g) => g.id === selectedGiftId);
  if (idx >= 0) {
    savedGifts[idx] = updated;
  } else {
    savedGifts.push(updated);
  }

  const ok = persistGifts();
  persistUiState();
  renderGiftList();

  if (ok) {
    setAutoSaveStatus("saved", "✓ Auto-saved");
  } else {
    setAutoSaveStatus("error", "⚠ Storage full");
  }
  return updated;
}

function openStudio() {
  if (isSharedGiftLink) return;
  selectGiftInEditor(selectedGiftId);
  setPreviewDevice(previewDevice, false);
  setPreviewView("gift");
  studioModal.classList.remove("hidden");
}

function closeStudio() {
  flushAutoSave();
  studioModal.classList.add("hidden");
  renderActiveGift(activeGift);
}

studioBtn.addEventListener("click", openStudio);
closeStudioBtn.addEventListener("click", closeStudio);

studioModal.addEventListener("click", (e) => {
  if (e.target === studioModal) closeStudio();
});

newGiftBtn.addEventListener("click", () => {
  flushAutoSave();
  const presetKeys = Object.keys(THEME_PRESETS);
  const chosenPreset = presetKeys[savedGifts.length % presetKeys.length];
  const newGift = normalizeGift({
    id: `gift-${Date.now()}`,
    recipient: `Friend ${savedGifts.length + 1}`,
    theme: chosenPreset,
    colors: { ...THEME_PRESETS[chosenPreset] },
    occasion: "christmas",
    customOccasion: "",
    greeting: "A Letter For You",
    body: "",
    signoff: "Warm wishes,"
  });
  savedGifts.push(newGift);
  persistGifts();
  selectGiftInEditor(newGift.id);
  setPreviewView("gift", "new gift");
  inputRecipient.focus();
  inputRecipient.select();
});

// Keep Tab inside the letter editor instead of jumping to the next input
inputBody.addEventListener("keydown", (e) => {
  if (e.key === "Tab") {
    e.preventDefault();
    const start = inputBody.selectionStart;
    const end = inputBody.selectionEnd;
    inputBody.value = `${inputBody.value.slice(0, start)}    ${inputBody.value.slice(end)}`;
    inputBody.selectionStart = inputBody.selectionEnd = start + 4;
    updateStudioPreview();
    refreshShareLinkPreview();
    scheduleAutoSave();
  }
});

/* Auto-switch visualization depending on what you are editing */
inputRecipient.addEventListener("focus", () => setPreviewView("gift", "editing gift tag"));
inputOccasion.addEventListener("focus", () => setPreviewView("gift", "choosing occasion"));
inputCustomOccasion.addEventListener("focus", () => setPreviewView("gift", "editing occasion title"));

inputColorBox.addEventListener("focus", () => {
  const target = activePreviewView === "envelope" ? "envelope" : "gift";
  setPreviewView(target, "editing box & envelope color");
});

inputColorRibbon.addEventListener("focus", () => {
  const target = activePreviewView === "envelope" ? "envelope" : "gift";
  setPreviewView(target, "editing ribbon & seal color");
});

inputColorBg.addEventListener("focus", () => {
  const target = activePreviewView === "envelope" ? "envelope" : "gift";
  setPreviewView(target, "editing background color");
});

inputColorPaper.addEventListener("focus", () => setPreviewView("letter", "editing paper color"));
inputGreeting.addEventListener("focus", () => setPreviewView("letter", "editing letter heading"));
inputBody.addEventListener("focus", () => setPreviewView("letter", "writing your letter"));
inputSignoff.addEventListener("focus", () => setPreviewView("letter", "editing sign-off"));

// Quick preset click -> fills all 4 color pickers & auto-saves immediately
themePicker.addEventListener("click", (e) => {
  const swatch = e.target.closest(".swatch");
  if (!swatch) return;
  const key = swatch.dataset.theme;
  if (!THEME_PRESETS[key]) return;

  setSwatchHighlight(key);
  setColorInputs(THEME_PRESETS[key]);
  setPreviewView(activePreviewView === "envelope" ? "envelope" : "gift", "applied color preset");
  updateStudioPreview();
  refreshShareLinkPreview();
  hasPendingChanges = true;
  flushAutoSave();
});

// Custom color picker input -> live update + auto-save
[inputColorBox, inputColorRibbon, inputColorBg, inputColorPaper].forEach((picker) => {
  picker.addEventListener("input", () => {
    setSwatchHighlight("custom");
    updateHexLabels();

    if (picker === inputColorPaper) {
      setPreviewView("letter", "editing paper color");
    } else if (activePreviewView === "letter") {
      setPreviewView("gift", "editing gift colors");
    }

    updateStudioPreview();
    refreshShareLinkPreview();
    scheduleAutoSave();
  });

  picker.addEventListener("change", flushAutoSave);
});

// Occasion change -> updates default background color, ambiance, and auto-saves
inputOccasion.addEventListener("change", () => {
  toggleCustomOccasionField();
  const occ = OCCASIONS[inputOccasion.value];
  if (occ && occ.defaultBg) {
    inputColorBg.value = occ.defaultBg;
    updateHexLabels();
  }
  if (inputOccasion.value === "custom") {
    inputCustomOccasion.focus();
  }
  setPreviewView("gift", "updated occasion");
  updateStudioPreview();
  refreshShareLinkPreview();
  hasPendingChanges = true;
  flushAutoSave();
});

// Text inputs -> live visualization update + auto-save
[inputRecipient, inputCustomOccasion, inputGreeting, inputBody, inputSignoff].forEach((el) => {
  el.addEventListener("input", () => {
    if (el === inputBody) updateWordCount();
    updateStudioPreview();
    refreshShareLinkPreview();
    scheduleAutoSave();
  });

  el.addEventListener("blur", flushAutoSave);
});

giftForm.addEventListener("submit", async (e) => {
  e.preventDefault();
  hasPendingChanges = true;
  const saved = flushAutoSave() || saveCurrentGiftFromForm();
  await refreshShareLinkPreview();
  showToast(`Saved gift for ${saved.recipient.trim() || "your friend"}!`);
});

previewGiftBtn.addEventListener("click", () => {
  if (!giftForm.reportValidity()) return;
  hasPendingChanges = true;
  const saved = flushAutoSave() || saveCurrentGiftFromForm();
  renderActiveGift(saved);
  resetExperience();
  studioModal.classList.add("hidden");
  showToast(`Previewing ${saved.recipient.trim() || "your"}'s gift`);
});

copyLinkBtn.addEventListener("click", async () => {
  if (!giftForm.reportValidity()) return;
  hasPendingChanges = true;
  const saved = flushAutoSave() || saveCurrentGiftFromForm();
  const url = await encodeGiftToUrl(saved);
  shareLinkInput.value = url;
  copyTextToClipboard(url, `Gift link copied for ${saved.recipient.trim() || "your friend"}!`);
});

deleteGiftBtn.addEventListener("click", () => {
  if (savedGifts.length <= 1) {
    showToast("Keep at least one gift in your studio.");
    return;
  }
  clearTimeout(autoSaveTimer);
  hasPendingChanges = false;
  savedGifts = savedGifts.filter((g) => g.id !== selectedGiftId);
  persistGifts();
  selectGiftInEditor(savedGifts[0].id);
  showToast("Gift deleted.");
});

/* ===========================
   CLIPBOARD & TOAST HELPERS
=========================== */
async function copyTextToClipboard(text, message) {
  try {
    await navigator.clipboard.writeText(text);
    showToast(message);
  } catch {
    const temp = document.createElement("textarea");
    temp.value = text;
    temp.style.position = "fixed";
    temp.style.opacity = "0";
    document.body.appendChild(temp);
    temp.select();
    document.execCommand("copy");
    document.body.removeChild(temp);
    showToast(message);
  }
}

let toastTimer;
function showToast(msg) {
  toastEl.textContent = msg;
  toastEl.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toastEl.classList.remove("show"), 2800);
}

/* ===========================
   AMBIENT OCCASION PARTICLES
=========================== */
function createAmbientParticles(mode = "snow") {
  currentParticleMode = mode;
  const container = document.getElementById("ambient-particles");
  container.innerHTML = "";

  if (mode === "hearts") {
    for (let i = 0; i < 28; i++) {
      const heart = document.createElement("span");
      heart.className = "particle-heart";
      heart.textContent = i % 3 === 0 ? "✦" : "♥";
      heart.style.left = `${Math.random() * 100}vw`;
      heart.style.fontSize = `${Math.random() * 12 + 10}px`;
      heart.style.animationDuration = `${Math.random() * 8 + 8}s`;
      heart.style.animationDelay = `${Math.random() * -16}s`;
      container.appendChild(heart);
    }
    return;
  }

  if (mode === "confetti") {
    const palette = ["#f5ca5c", "#ff8fab", "#9be3ff", "#fff3cc", "#c79aff"];
    for (let i = 0; i < 42; i++) {
      const piece = document.createElement("span");
      piece.className = "particle-dot particle-confetti";
      piece.style.width = `${Math.random() * 6 + 5}px`;
      piece.style.height = `${Math.random() * 9 + 6}px`;
      piece.style.background = palette[i % palette.length];
      piece.style.left = `${Math.random() * 100}vw`;
      piece.style.opacity = `${Math.random() * 0.55 + 0.35}`;
      piece.style.animationDuration = `${Math.random() * 7 + 7}s`;
      piece.style.animationDelay = `${Math.random() * -14}s`;
      container.appendChild(piece);
    }
    return;
  }

  const isGold = mode === "gold";
  const count = isGold ? 42 : 55;
  for (let i = 0; i < count; i++) {
    const dot = document.createElement("span");
    const size = Math.random() * 7 + 3;
    dot.className = `particle-dot ${isGold ? "particle-gold" : "particle-snow"}`;
    dot.style.width = `${size}px`;
    dot.style.height = `${size}px`;
    dot.style.left = `${Math.random() * 100}vw`;
    dot.style.opacity = `${Math.random() * 0.65 + 0.25}`;
    dot.style.filter = size > 7.5 ? "blur(1.5px)" : "none";
    dot.style.animationDuration = `${Math.random() * 8 + 7}s`;
    dot.style.animationDelay = `${Math.random() * -15}s`;
    container.appendChild(dot);
  }
}

/* ===========================
   SPARKLE PARTICLE FX
=========================== */
const canvas = document.getElementById("fx-canvas");
const ctx = canvas.getContext("2d");
let particles = [];
let animFrameId = null;

function resizeCanvas() {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
}
window.addEventListener("resize", resizeCanvas);
resizeCanvas();

function spawnSparkles(x, y, count = 45) {
  const ribbonColor = activeGift.colors?.ribbon || "#f5ca5c";
  const boxColor = activeGift.colors?.box || "#e8645a";
  const colors = [
    "#ffffff",
    shadeColor(ribbonColor, 0.55),
    ribbonColor,
    shadeColor(boxColor, 0.35)
  ];

  for (let i = 0; i < count; i++) {
    const angle = Math.random() * Math.PI * 2;
    const speed = Math.random() * 6 + 1.8;
    particles.push({
      x,
      y,
      vx: Math.cos(angle) * speed,
      vy: Math.sin(angle) * speed - 2.2,
      size: Math.random() * 3.5 + 1.5,
      alpha: 1,
      decay: Math.random() * 0.018 + 0.012,
      color: colors[Math.floor(Math.random() * colors.length)]
    });
  }
  if (!animFrameId) animateParticles();
}

function animateParticles() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  particles = particles.filter((p) => p.alpha > 0);

  for (const p of particles) {
    p.x += p.vx;
    p.y += p.vy;
    p.vy += 0.11;
    p.vx *= 0.985;
    p.alpha -= p.decay;

    ctx.save();
    ctx.globalAlpha = Math.max(0, p.alpha);
    ctx.fillStyle = p.color;
    ctx.shadowColor = p.color;
    ctx.shadowBlur = 10;
    ctx.beginPath();
    ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }

  if (particles.length > 0) {
    animFrameId = requestAnimationFrame(animateParticles);
  } else {
    animFrameId = null;
  }
}

/* ===========================
   INITIALIZATION & ROUTING
=========================== */
async function handleRoute() {
  const hash = window.location.hash;
  const sharedGift = await decodeGiftFromHash(hash);

  if (sharedGift) {
    // Shared gift link: hide Make a Letter & Mobile View toggle completely
    isSharedGiftLink = true;
    setMobileViewMode(false, false);
    mobileViewBtn.classList.add("hidden");
    studioBtn.classList.add("hidden");
    studioModal.classList.add("hidden");
    renderActiveGift(sharedGift);
    resetExperience();
    return;
  }

  // Main page: restore saved gift & view preferences
  isSharedGiftLink = false;
  mobileViewBtn.classList.remove("hidden");
  studioBtn.classList.remove("hidden");

  const ui = loadUiState();
  const lastGift = savedGifts.find((g) => g.id === ui.selectedGiftId) || savedGifts[0];
  selectedGiftId = lastGift.id;
  setMobileViewMode(Boolean(ui.isMobileViewMode), false);
  setPreviewDevice(ui.previewDevice === "mobile" ? "mobile" : "desktop", false);

  renderActiveGift(lastGift);
  resetExperience();
}

window.addEventListener("hashchange", handleRoute);

handleRoute();