const STORAGE_KEY = "christmas_gift_studio_v2";
const ADMIN_HASH = "#admin";
const IS_LOCAL = ["localhost", "127.0.0.1", ""].includes(window.location.hostname);

const THEME_COLORS = {
  crimson: "#b81d24",
  emerald: "#166544",
  midnight: "#1f3b6e",
  ivory: "#e6dac5"
};

const DEFAULT_GIFTS = [
  {
    id: "gift-default-1",
    recipient: "My Friends",
    theme: "crimson",
    greeting: "Merry Christmas, Everyone!",
    body: `Wishing you a holiday season filled with warmth, laughter, and the kind of memories we'll still be talking about years from now.

Thank you for sticking around through the late nights, random hangouts, and every chaotic moment in between. Life is genuinely brighter with friends like you in it.

May your holidays be cozy, your tables be full, and the coming year bring you everything you've been working toward.`,
    signoff: "With warm wishes, Your Friend"
  }
];

// DOM Elements
const stageGift = document.getElementById("stage-gift");
const stageEnvelope = document.getElementById("stage-envelope");
const stageLetter = document.getElementById("stage-letter");

const giftBox = document.getElementById("gift-box");
const envelope = document.getElementById("envelope");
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
const closeStudioBtn = document.getElementById("close-studio-btn");
const newGiftBtn = document.getElementById("new-gift-btn");
const giftListEl = document.getElementById("gift-list");
const giftForm = document.getElementById("gift-form");

const inputRecipient = document.getElementById("input-recipient");
const inputGreeting = document.getElementById("input-greeting");
const inputBody = document.getElementById("input-body");
const inputSignoff = document.getElementById("input-signoff");
const wordCountEl = document.getElementById("word-count");
const themePicker = document.getElementById("theme-picker");

const shareLinkInput = document.getElementById("share-link-input");
const copyLinkBtn = document.getElementById("copy-link-btn");
const deleteGiftBtn = document.getElementById("delete-gift-btn");
const previewGiftBtn = document.getElementById("preview-gift-btn");
const toastEl = document.getElementById("toast");

// State
let savedGifts = loadSavedGifts();
let selectedGiftId = savedGifts[0].id;
let activeGift = { ...savedGifts[0] };
let selectedTheme = activeGift.theme || "crimson";
let isAnimating = false;

/* ===========================
   LOCAL STORAGE
=========================== */
function loadSavedGifts() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed) && parsed.length > 0) return parsed;
    }
  } catch {
    // Fall back to defaults
  }
  return DEFAULT_GIFTS.map((g) => ({ ...g }));
}

function persistGifts() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(savedGifts));
}

/* ===========================
   URL LINK ENCODING & DECODING
   (Compressed Base64URL in hash — supports very long letters with no backend)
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
  const payload = JSON.stringify({
    r: gift.recipient,
    t: gift.theme,
    g: gift.greeting,
    b: gift.body,
    s: gift.signoff
  });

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
    return {
      recipient: parsed.r || "My Friend",
      theme: THEME_COLORS[parsed.t] ? parsed.t : "crimson",
      greeting: parsed.g || "Merry Christmas!",
      body: parsed.b || "",
      signoff: parsed.s || "Warm Wishes"
    };
  } catch {
    return null;
  }
}

/* ===========================
   RENDER ACTIVE GIFT & STAGES
=========================== */
function applyTheme(themeName) {
  const valid = THEME_COLORS[themeName] ? themeName : "crimson";
  document.body.className = `theme-${valid}`;
}

function renderLetterBody(text) {
  displayBody.innerHTML = "";

  const paragraphs = (text || "")
    .split(/\r?\n+/)
    .map((line) => line.trim())
    .filter(Boolean);

  paragraphs.forEach((paragraphText) => {
    const p = document.createElement("p");
    p.textContent = paragraphText;
    displayBody.appendChild(p);
  });
}

function renderActiveGift(gift) {
  activeGift = { ...gift };
  applyTheme(gift.theme);

  tagRecipient.textContent = gift.recipient || "My Friend";
  giftPrompt.textContent = `A special gift for ${gift.recipient || "you"} — tap to unwrap`;
  displayRecipientLine.textContent = gift.recipient ? `Dearest ${gift.recipient}` : "";
  displayGreeting.textContent = gift.greeting;
  renderLetterBody(gift.body);
  displaySignoff.textContent = gift.signoff;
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
   PRIVATE GIFT STUDIO
=========================== */
function updateWordCount() {
  const text = inputBody.value.trim();
  const count = text ? text.split(/\s+/).length : 0;
  wordCountEl.textContent = `${count} ${count === 1 ? "word" : "words"}`;
}

function setSwatchSelection(theme) {
  selectedTheme = THEME_COLORS[theme] ? theme : "crimson";
  themePicker.querySelectorAll(".swatch").forEach((btn) => {
    btn.classList.toggle("active", btn.dataset.theme === selectedTheme);
  });
}

async function refreshShareLinkPreview() {
  const draft = getFormDraft();
  shareLinkInput.value = await encodeGiftToUrl(draft);
}

function getFormDraft() {
  return {
    id: selectedGiftId,
    recipient: inputRecipient.value.trim() || "My Friend",
    theme: selectedTheme,
    greeting: inputGreeting.value.trim() || "Merry Christmas!",
    body: inputBody.value,
    signoff: inputSignoff.value.trim() || "Warm Wishes"
  };
}

function renderGiftList() {
  giftListEl.innerHTML = "";

  savedGifts.forEach((gift) => {
    const li = document.createElement("li");
    li.className = `gift-item ${gift.id === selectedGiftId ? "active" : ""}`;

    li.innerHTML = `
      <div class="gift-item-info">
        <span class="gift-dot" style="background: ${THEME_COLORS[gift.theme] || THEME_COLORS.crimson}"></span>
        <span class="gift-item-name"></span>
      </div>
      <button class="quick-copy-btn" type="button" title="Copy link for this gift">🔗</button>
    `;

    li.querySelector(".gift-item-name").textContent = `For ${gift.recipient}`;

    li.addEventListener("click", (e) => {
      if (e.target.closest(".quick-copy-btn")) return;
      selectGiftInEditor(gift.id);
    });

    li.querySelector(".quick-copy-btn").addEventListener("click", async () => {
      const url = await encodeGiftToUrl(gift);
      copyTextToClipboard(url, `Link copied for ${gift.recipient}!`);
    });

    giftListEl.appendChild(li);
  });
}

async function selectGiftInEditor(id) {
  const gift = savedGifts.find((g) => g.id === id) || savedGifts[0];
  selectedGiftId = gift.id;

  inputRecipient.value = gift.recipient;
  inputGreeting.value = gift.greeting;
  inputBody.value = gift.body;
  inputSignoff.value = gift.signoff;
  setSwatchSelection(gift.theme);
  updateWordCount();
  renderGiftList();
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
  persistGifts();
  renderGiftList();
  return updated;
}

function openStudio() {
  selectGiftInEditor(selectedGiftId);
  studioModal.classList.remove("hidden");
}

function closeStudio() {
  studioModal.classList.add("hidden");
}

studioBtn.addEventListener("click", openStudio);
closeStudioBtn.addEventListener("click", closeStudio);

studioModal.addEventListener("click", (e) => {
  if (e.target === studioModal) closeStudio();
});

newGiftBtn.addEventListener("click", () => {
  const newGift = {
    id: `gift-${Date.now()}`,
    recipient: `Friend ${savedGifts.length + 1}`,
    theme: ["crimson", "emerald", "midnight", "ivory"][savedGifts.length % 4],
    greeting: "Merry Christmas!",
    body: "",
    signoff: "Warm holiday wishes,"
  };
  savedGifts.push(newGift);
  persistGifts();
  selectGiftInEditor(newGift.id);
  inputRecipient.focus();
  inputRecipient.select();
});

themePicker.addEventListener("click", (e) => {
  const swatch = e.target.closest(".swatch");
  if (!swatch) return;
  setSwatchSelection(swatch.dataset.theme);
  refreshShareLinkPreview();
});

[inputRecipient, inputGreeting, inputBody, inputSignoff].forEach((el) => {
  el.addEventListener("input", () => {
    if (el === inputBody) updateWordCount();
    refreshShareLinkPreview();
  });
});

giftForm.addEventListener("submit", async (e) => {
  e.preventDefault();
  const saved = saveCurrentGiftFromForm();
  renderActiveGift(saved);
  await refreshShareLinkPreview();
  showToast(`Saved gift for ${saved.recipient}!`);
});

previewGiftBtn.addEventListener("click", () => {
  if (!giftForm.reportValidity()) return;
  const saved = saveCurrentGiftFromForm();
  renderActiveGift(saved);
  resetExperience();
  closeStudio();
  showToast(`Previewing ${saved.recipient}'s gift`);
});

copyLinkBtn.addEventListener("click", async () => {
  if (!giftForm.reportValidity()) return;
  const saved = saveCurrentGiftFromForm();
  const url = await encodeGiftToUrl(saved);
  shareLinkInput.value = url;
  copyTextToClipboard(url, `Gift link copied for ${saved.recipient}!`);
});

deleteGiftBtn.addEventListener("click", () => {
  if (savedGifts.length <= 1) {
    showToast("Keep at least one gift in your studio.");
    return;
  }
  savedGifts = savedGifts.filter((g) => g.id !== selectedGiftId);
  persistGifts();
  selectGiftInEditor(savedGifts[0].id);
  renderActiveGift(savedGifts[0]);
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
   DEPTH-OF-FIELD SNOWFALL
=========================== */
function createSnowfall(count = 55) {
  const container = document.getElementById("snow-container");
  for (let i = 0; i < count; i++) {
    const flake = document.createElement("span");
    const size = Math.random() * 7 + 3;
    flake.className = "snowflake";
    flake.style.width = `${size}px`;
    flake.style.height = `${size}px`;
    flake.style.left = `${Math.random() * 100}vw`;
    flake.style.opacity = `${Math.random() * 0.65 + 0.25}`;
    flake.style.filter = size > 7.5 ? "blur(1.5px)" : "none";
    flake.style.animationDuration = `${Math.random() * 8 + 7}s`;
    flake.style.animationDelay = `${Math.random() * -15}s`;
    container.appendChild(flake);
  }
}

/* ===========================
   GOLDEN SPARKLE PARTICLE FX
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
  const colors = ["#fff4cc", "#f5ca5c", "#ffd97d", "#ffffff", "#e8645a"];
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
   INITIALIZATION & GATEKEPT ROUTING
=========================== */
async function handleRoute() {
  const hash = window.location.hash;
  const sharedGift = await decodeGiftFromHash(hash);

  if (sharedGift) {
    studioBtn.classList.add("hidden");
    closeStudio();
    renderActiveGift(sharedGift);
    resetExperience();
    return;
  }

  const canAccessStudio = IS_LOCAL || hash === ADMIN_HASH;
  studioBtn.classList.toggle("hidden", !canAccessStudio);

  if (!canAccessStudio) {
    closeStudio();
  }

  renderActiveGift(savedGifts[0]);
  resetExperience();
}

window.addEventListener("hashchange", handleRoute);

createSnowfall();
handleRoute();