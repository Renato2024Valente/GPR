// ======================================================
// GALERIA ESTÁTICA POR SALA (GitHub Pages / HTML)
// - Cada turma tem uma senha (acesso simples).
// - Para adicionar fotos:
//   1) Coloque arquivos em /imagens/7ano (ou 8ano, 9ano, 1ano, 2ano)
//   2) Edite as listas abaixo (PHOTOS) com os nomes dos arquivos.
// ======================================================

// Normalização para aceitar variações como "º" na senha.
// Ex.: "bicudo7ºanos" vira "bicudo7anos"
function normalizePassword(s) {
  let t = String(s || "").toLowerCase();

  // Fallback: alguns navegadores antigos podem não ter normalize()
  if (typeof t.normalize === "function") {
    t = t.normalize("NFD").replace(/[\u0300-\u036f]/g, "");
  }

  // remove tudo que não for letra/número (tira espaços, º, etc.)
  t = t.replace(/[^a-z0-9]/g, "");
  return t;
}

const CLASSES = {
  "7ano": {
    label: "7º anos",
    passwordNorm: normalizePassword("bicudo7ºanos"),
    photos: [
     
      { src: "imagens/7ano/1.jpg", name: "7º anos - projeto termo 02", caption: "Edite app.js para adicionar" },
      { src: "imagens/7ano/2.jpg", name: "7º anos - projeto termo 02", caption: "Edite app.js para adicionar" },
      { src: "imagens/7ano/3.jpg", name: "7º anos - projeto termo 02", caption: "Edite app.js para adicionar" },

    ],
  },
  "8ano": {
    label: "8º anos",
    passwordNorm: normalizePassword("bicudo8ºanos"),
    photos: [
      { src: "imagens/8ano/exemplo-8-01.svg", name: "8º anos - Exemplo 01", caption: "Troque por suas fotos" },
      { src: "imagens/8ano/exemplo-8-02.svg", name: "8º anos - Exemplo 02", caption: "Edite app.js para adicionar" },
    ],
  },
  "9ano": {
    label: "9º anos",
    passwordNorm: normalizePassword("bicudo9ºanos"),
    photos: [
      { src: "imagens/9ano/1.jpg", name: "9º anos - Exemplo 01", caption: "Troque por suas fotos" },
      { src: "imagens/9ano/2.jpg", name: "9º anos - Exemplo 02", caption: "Edite app.js para adicionar" },
      { src: "imagens/9ano/3.jpg", name: "9º anos - Exemplo 03", caption: "Edite app.js para adicionar" },
      { src: "imagens/9ano/4.jpg", name: "9º anos - Exemplo 04", caption: "Edite app.js para adicionar" },
    ],
  },
  "1ano": {
    label: "1º anos",
    passwordNorm: normalizePassword("bicudo1ºanos"),
    photos: [
      { src: "imagens/1ano/1picht.jpg", name: "1º anos - Exemplo 01", caption: "Troque por suas fotos" },
      { src: "imagens/1ano/1-.jpg", name: "1º anos - Exemplo 02", caption: "Edite app.js para adicionar" },
      { src: "imagens/1ano/2-.jpg", name: "1º anos - Exemplo 02", caption: "Edite app.js para adicionar" },
      { src: "imagens/1ano/3-.jpg", name: "1º anos - Exemplo 02", caption: "Edite app.js para adicionar" },
    ],
  },
  "2ano": {
    label: "2º anos",
    passwordNorm: normalizePassword("bicudo2ºanos"),
    photos: [
      { src: "imagens/2ano/exemplo-2-01.svg", name: "2º anos - Exemplo 01", caption: "Troque por suas fotos" },
      { src: "imagens/2ano/exemplo-2-02.svg", name: "2º anos - Exemplo 02", caption: "Edite app.js para adicionar" },
    ],
  },
};

// --- UI refs ---
const grid = document.getElementById("grid");
const empty = document.getElementById("empty");
const search = document.getElementById("search");

const lockedState = document.getElementById("lockedState");
const btnUnlock = document.getElementById("btnUnlock");
const btnLock = document.getElementById("btnLock");

const panelTitle = document.getElementById("panelTitle");
const panelSub = document.getElementById("panelSub");
const currentBadge = document.getElementById("currentBadge");

const modal = document.getElementById("modal");
const modalBackdrop = document.getElementById("modalBackdrop");
const closeModal = document.getElementById("closeModal");
const modalImg = document.getElementById("modalImg");
const modalTitle = document.getElementById("modalTitle");
const modalCaption = document.getElementById("modalCaption");

// state
let currentKey = null;
let unlocked = {}; // { key: true/false } (sessionStorage)

function loadUnlockState() {
  try {
    unlocked = JSON.parse(sessionStorage.getItem("unlocked") || "{}") || {};
  } catch {
    unlocked = {};
  }
}

function saveUnlockState() {
  sessionStorage.setItem("unlocked", JSON.stringify(unlocked));
}

function setMenuActive(key) {
  document.querySelectorAll(".menuItem").forEach(b => {
    b.classList.toggle("active", b.dataset.key === key);
  });
}

function updatePills() {
  for (const key of Object.keys(CLASSES)) {
    const pill = document.getElementById("pill-" + key);
    if (!pill) continue;
    pill.textContent = unlocked[key] ? "✅" : "🔒";
  }
}

function setHeader(key) {
  if (!key) {
    panelTitle.textContent = "Selecione uma turma";
    panelSub.textContent = "Você verá a galeria após digitar a senha correta.";
    currentBadge.textContent = "Turma: —";
    return;
  }
  panelTitle.textContent = CLASSES[key].label;
  panelSub.textContent = unlocked[key]
    ? "Turma liberada. Pesquise ou clique nas fotos para ampliar."
    : "Turma bloqueada. Clique em “Liberar turma” e digite a senha.";
  currentBadge.textContent = "Turma: " + CLASSES[key].label + (unlocked[key] ? " (liberada)" : " (bloqueada)");
}

function render(list) {
  grid.innerHTML = "";
  if (!list.length) {
    empty.classList.remove("hidden");
    return;
  }
  empty.classList.add("hidden");

  for (const photo of list) {
    const card = document.createElement("div");
    card.className = "card";
    card.tabIndex = 0;
    card.setAttribute("role", "button");
    card.setAttribute("aria-label", "Abrir " + (photo.name || "foto"));

    const img = document.createElement("img");
    img.loading = "lazy";
    img.src = photo.src;
    img.alt = photo.name || "Foto";

    img.onerror = () => {
      // fallback: evita "quebrado" se faltar arquivo
      img.src = "imagens/placeholder.svg";
    };

    const meta = document.createElement("div");
    meta.className = "meta";
    meta.innerHTML = `
      <div class="name">${escapeHtml(photo.name || "")}</div>
      <div class="caption">${escapeHtml(photo.caption || "")}</div>
    `;

    card.appendChild(img);
    card.appendChild(meta);

    const open = () => openModal(photo);
    card.addEventListener("click", open);
    card.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") open();
    });

    grid.appendChild(card);
  }
}

function escapeHtml(s) {
  return String(s).replace(/[&<>"']/g, m => ({
    "&":"&amp;","<":"&lt;",">":"&gt;","\"":"&quot;","'":"&#039;"
  }[m]));
}

function openModal(photo) {
  modalImg.src = photo.src;
  modalImg.alt = photo.name || "Foto";
  modalTitle.textContent = photo.name || "";
  modalCaption.textContent = photo.caption || "";
  modal.classList.remove("hidden");
  closeModal.focus();
}

function closeModalFn() {
  modal.classList.add("hidden");
  modalImg.src = "";
}

closeModal.addEventListener("click", closeModalFn);
modalBackdrop.addEventListener("click", closeModalFn);
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && !modal.classList.contains("hidden")) closeModalFn();
});

function showLockedUI() {
  lockedState.classList.remove("hidden");
  grid.classList.add("hidden");
  empty.classList.add("hidden");
  search.value = "";
  search.disabled = true;
  btnLock.classList.add("hidden");
}

function showUnlockedUI() {
  lockedState.classList.add("hidden");
  grid.classList.remove("hidden");
  search.disabled = false;
  btnLock.classList.remove("hidden");
}

function applyCurrent() {
  setMenuActive(currentKey);
  setHeader(currentKey);
  updatePills();

  if (!currentKey) {
    showLockedUI();
    return;
  }

  if (!unlocked[currentKey]) {
    showLockedUI();
    return;
  }

  showUnlockedUI();
  render(CLASSES[currentKey].photos);
}

function unlockCurrent() {
  if (!currentKey) {
    alert("Primeiro selecione uma turma no menu (7º, 8º, 9º, 1º, 2º).");
    return;
  }
const typed = prompt("Digite a senha da turma (" + CLASSES[currentKey].label + "):");
  if (!typed) return;

  const ok = normalizePassword(typed) === CLASSES[currentKey].passwordNorm;

  if (!ok) {
    alert("Senha incorreta.");
    return;
  }

  unlocked[currentKey] = true;
  saveUnlockState();
  applyCurrent();
}

function lockCurrent() {
  if (!currentKey) {
    alert("Selecione uma turma no menu para bloquear.");
    return;
  }
unlocked[currentKey] = false;
  saveUnlockState();
  applyCurrent();
}

btnUnlock.addEventListener("click", unlockCurrent);
btnLock.addEventListener("click", lockCurrent);

search.addEventListener("input", () => {
  if (!currentKey || !unlocked[currentKey]) return;

  const q = search.value.trim().toLowerCase();
  const all = CLASSES[currentKey].photos;

  if (!q) return render(all);

  const filtered = all.filter(p =>
    (p.name || "").toLowerCase().includes(q) ||
    (p.caption || "").toLowerCase().includes(q) ||
    (p.src || "").toLowerCase().includes(q)
  );
  render(filtered);
});

// Menu click
document.querySelectorAll(".menuItem").forEach(btn => {
  btn.addEventListener("click", () => {
    currentKey = btn.dataset.key;
    applyCurrent();
  });
});

// Init
loadUnlockState();
updatePills();
applyCurrent();


console.log("Galeria por sala carregada. Se as fotos não aparecerem, confira a pasta /imagens e os caminhos no app.js.");
