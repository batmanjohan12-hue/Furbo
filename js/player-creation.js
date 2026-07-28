// ============================================================
// FURBO - Lógica de creación de personaje
// ============================================================

let step = 0;
let data = {
  country: null,
  name: "",
  number: 10,
  foot: null,
  position: null,
};

const stepsIndicator = document.getElementById("steps-indicator");
const wizardCard = document.getElementById("wizard-card");
const existingCard = document.getElementById("existing-card");
const confirmedCard = document.getElementById("confirmed-card");

// ---------- Persistencia (localStorage) ----------
function loadProfile() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : null;
  } catch (e) {
    console.error("Error leyendo el perfil guardado", e);
    return null;
  }
}

function saveProfile(profile) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(profile));
    return true;
  } catch (e) {
    console.error("Error guardando el perfil", e);
    return false;
  }
}

function deleteProfile() {
  try {
    localStorage.removeItem(STORAGE_KEY);
  } catch (e) {
    /* noop */
  }
}

// ---------- Indicador de pasos ----------
function renderStepsIndicator() {
  stepsIndicator.innerHTML = "";
  STEP_LABELS.forEach((label, i) => {
    const pill = document.createElement("span");
    pill.className = "furbo-step-pill";
    if (i === step) pill.classList.add("active");
    else if (i < step) pill.classList.add("done");
    pill.textContent = `${i + 1}. ${label}`;
    stepsIndicator.appendChild(pill);
  });
}

// ---------- Paso 0: País ----------
const countryGrid = document.getElementById("country-grid");
const countrySearch = document.getElementById("country-search");

function renderCountryGrid() {
  const query = countrySearch.value.toLowerCase();
  const filtered = COUNTRIES.filter((c) => c.name.toLowerCase().includes(query));
  countryGrid.innerHTML = "";
  filtered.forEach((c) => {
    const btn = document.createElement("button");
    btn.className = "furbo-country-btn";
    if (data.country && data.country.code === c.code) btn.classList.add("selected");
    btn.innerHTML = `<span class="furbo-flag">${c.flag}</span>${c.name}`;
    btn.addEventListener("click", () => {
      data.country = c;
      renderCountryGrid();
      updateNextButton();
    });
    countryGrid.appendChild(btn);
  });
}
countrySearch.addEventListener("input", renderCountryGrid);

// ---------- Paso 1: Nombre ----------
const nameInput = document.getElementById("name-input");
nameInput.addEventListener("input", () => {
  data.name = nameInput.value;
  updateNextButton();
});

// ---------- Paso 2: Dorsal ----------
const jerseyInput = document.getElementById("jersey-input");

function setNumber(n) {
  data.number = Math.min(99, Math.max(1, n));
  jerseyInput.value = data.number;
}
jerseyInput.addEventListener("input", () => {
  const digits = jerseyInput.value.replace(/\D/g, "").slice(0, 2);
  jerseyInput.value = digits;
  const v = parseInt(digits, 10);
  data.number = isNaN(v) ? 0 : v;
  updateNextButton();
});
jerseyInput.addEventListener("blur", () => {
  setNumber(data.number || 1);
});

// ---------- Paso 3: Pie hábil ----------
document.querySelectorAll(".furbo-foot-btn").forEach((btn) => {
  btn.addEventListener("click", () => {
    data.foot = btn.dataset.foot;
    document.querySelectorAll(".furbo-foot-btn").forEach((b) => b.classList.remove("selected"));
    btn.classList.add("selected");
    updateNextButton();
  });
});

// ---------- Paso 4: Posición (cancha SVG) ----------
const positionDotsGroup = document.getElementById("position-dots");
const positionLabel = document.getElementById("position-label");
const svgNS = "http://www.w3.org/2000/svg";

function renderPositionDots() {
  positionDotsGroup.innerHTML = "";
  POSITIONS.forEach((p) => {
    const isSelected = data.position === p.id;
    const g = document.createElementNS(svgNS, "g");
    g.setAttribute("class", "furbo-position-dot");
    g.setAttribute("transform", `translate(${p.x}, ${p.y})`);

    const inner = document.createElementNS(svgNS, "g");
    inner.setAttribute("class", "furbo-position-dot-inner");

    const circle = document.createElementNS(svgNS, "circle");
    circle.setAttribute("r", isSelected ? 25 : 22);
    circle.setAttribute("fill", isSelected ? "#7c6cf6" : "#1b2036");
    circle.setAttribute("stroke", isSelected ? "#9284ff" : "var(--pitch-line)");
    circle.setAttribute("stroke-width", isSelected ? "2.5" : "2");

    const text = document.createElementNS(svgNS, "text");
    text.setAttribute("text-anchor", "middle");
    text.setAttribute("dy", "5");
    text.setAttribute("font-family", "Space Mono, monospace");
    text.setAttribute("font-size", "13");
    text.setAttribute("font-weight", "700");
    text.setAttribute("fill", isSelected ? "#ffffff" : "#c7cbe0");
    text.textContent = p.short;

    inner.appendChild(circle);
    inner.appendChild(text);
    g.appendChild(inner);
    g.addEventListener("click", () => {
      data.position = p.id;
      renderPositionDots();
      updateNextButton();
    });
    positionDotsGroup.appendChild(g);
  });

  const meta = POSITIONS.find((p) => p.id === data.position);
  positionLabel.textContent = meta ? meta.label : "Sin posición elegida";
}

// ---------- Paso 5: Resumen ----------
const summaryBody = document.getElementById("summary-body");
function renderSummary() {
  const meta = POSITIONS.find((p) => p.id === data.position);
  summaryBody.innerHTML = `
    <div class="furbo-summary-row"><span>Nombre</span><span>${data.name}</span></div>
    <div class="furbo-summary-row"><span>País</span><span>${data.country.flag} ${data.country.name}</span></div>
    <div class="furbo-summary-row"><span>Dorsal</span><span>#${data.number}</span></div>
    <div class="furbo-summary-row"><span>Pie hábil</span><span>${data.foot === "izq" ? "Izquierdo" : "Derecho"}</span></div>
    <div class="furbo-summary-row"><span>Posición</span><span>${meta ? meta.label : ""}</span></div>
    <div class="furbo-summary-row"><span>Edad</span><span>16 años</span></div>
    <div class="furbo-summary-row"><span>OVR inicial</span><span>${STARTING_OVR}</span></div>
  `;
}

// ---------- Navegación entre pasos ----------
function canProceed() {
  if (step === 0) return !!data.country;
  if (step === 1) return data.name.trim().length >= 2;
  if (step === 2) return data.number >= 1 && data.number <= 99;
  if (step === 3) return !!data.foot;
  if (step === 4) return !!data.position;
  return true;
}

const btnBack = document.getElementById("btn-back");
const btnNext = document.getElementById("btn-next");

function updateNextButton() {
  btnNext.disabled = !canProceed();
  btnNext.textContent = step === 5 ? "Fichar jugador" : "Siguiente";
}

function showStep(n) {
  step = n;
  document.querySelectorAll(".step").forEach((el) => {
    el.classList.toggle("active", parseInt(el.dataset.step, 10) === step);
  });
  const actions = document.querySelector(".furbo-actions");
  if (step === 0) {
    btnBack.style.display = "none";
    actions.classList.add("centered");
  } else {
    btnBack.style.display = "inline-block";
    actions.classList.remove("centered");
  }
  if (step === 0) renderCountryGrid();
  if (step === 4) renderPositionDots();
  if (step === 5) renderSummary();
  renderStepsIndicator();
  updateNextButton();
}

btnBack.addEventListener("click", () => {
  if (step > 0) showStep(step - 1);
});

btnNext.addEventListener("click", () => {
  if (!canProceed()) return;
  if (step < 5) {
    showStep(step + 1);
  } else {
    handleConfirm();
  }
});

// ---------- Confirmar / fichar jugador ----------
function handleConfirm() {
  const meta = POSITIONS.find((p) => p.id === data.position);
  const profile = {
    ...data,
    positionLabel: meta.label,
    positionShort: meta.short,
    age: 16,
    ovr: STARTING_OVR,
    createdAt: new Date().toISOString(),
  };
  saveProfile(profile);
  showConfirmedCard(profile);
}

function renderProfileRows(container, profile) {
  container.innerHTML = `
    <div class="furbo-summary-row"><span>Nombre</span><span>${profile.name}</span></div>
    <div class="furbo-summary-row"><span>País</span><span>${profile.country.flag} ${profile.country.name}</span></div>
    <div class="furbo-summary-row"><span>Dorsal</span><span>#${profile.number}</span></div>
    <div class="furbo-summary-row"><span>Pie hábil</span><span>${profile.foot === "izq" ? "Izquierdo" : "Derecho"}</span></div>
    <div class="furbo-summary-row"><span>Posición</span><span>${profile.positionLabel}</span></div>
    <div class="furbo-summary-row"><span>Edad</span><span>${profile.age} años</span></div>
    <div class="furbo-summary-row"><span>OVR inicial</span><span>${profile.ovr}</span></div>
  `;
}

function showExistingCard(profile) {
  wizardCard.classList.add("hidden");
  stepsIndicator.classList.add("hidden");
  confirmedCard.classList.add("hidden");
  existingCard.classList.remove("hidden");
  document.getElementById("existing-summary").innerHTML = "";
  renderProfileRows(document.getElementById("existing-summary"), profile);
}

function showConfirmedCard(profile) {
  wizardCard.classList.add("hidden");
  stepsIndicator.classList.add("hidden");
  existingCard.classList.add("hidden");
  confirmedCard.classList.remove("hidden");
  document.getElementById("confirmed-name").textContent = profile.name;
  document.getElementById("confirmed-sub").textContent = `${profile.country.flag} ${profile.country.name} · ${profile.positionLabel}`;
  renderProfileRows(document.getElementById("confirmed-summary"), profile);
}

function startNewCareer() {
  deleteProfile();
  data = { country: null, name: "", number: 10, foot: null, position: null };
  nameInput.value = "";
  setNumber(10);
  document.querySelectorAll(".furbo-foot-btn").forEach((b) => b.classList.remove("selected"));
  existingCard.classList.add("hidden");
  confirmedCard.classList.add("hidden");
  document.getElementById("club-selection-card").classList.add("hidden");
  document.getElementById("career-start-card").classList.add("hidden");
  wizardCard.classList.remove("hidden");
  stepsIndicator.classList.remove("hidden");
  showStep(0);
}

document.getElementById("btn-new-from-existing").addEventListener("click", startNewCareer);
document.getElementById("btn-new-from-confirmed").addEventListener("click", startNewCareer);
document.getElementById("btn-continue").addEventListener("click", () => {
  const profile = loadProfile();
  showConfirmedCard(profile);
});
document.getElementById("btn-choose-club").addEventListener("click", () => {
  const profile = loadProfile();
  showClubSelection(profile);
});

// ---------- Selección de club de cantera ----------
let clubOptions = [];
let selectedClub = null;

function countryFlagFor(countryId) {
  const c = COUNTRIES.find((x) => x.code.toLowerCase() === countryId);
  return c ? c.flag : "🏳️";
}

function generateClubOptions(playerCountryCode) {
  const nonElite = TEAMS.filter((t) => t.tier !== "elite");
  const countryId = playerCountryCode ? playerCountryCode.toLowerCase() : null;
  const homeClubs = countryId ? nonElite.filter((t) => t.countryId === countryId) : [];
  const otherClubs = nonElite.filter((t) => !homeClubs.includes(t));

  function pickRandom(arr, n) {
    const copy = [...arr];
    const out = [];
    while (out.length < n && copy.length > 0) {
      const i = Math.floor(Math.random() * copy.length);
      out.push(copy.splice(i, 1)[0]);
    }
    return out;
  }

  const picks = homeClubs.length > 0
    ? [...pickRandom(homeClubs, 3), ...pickRandom(otherClubs, 3)]
    : pickRandom(nonElite, 6);

  return picks;
}

function clubInitials(name) {
  const words = name.replace(/[^\p{L}\s]/gu, "").split(/\s+/).filter(Boolean);
  if (words.length === 1) return words[0].slice(0, 2).toUpperCase();
  return (words[0][0] + words[1][0]).toUpperCase();
}

function renderClubList() {
  const clubList = document.getElementById("club-list");
  clubList.innerHTML = "";
  clubOptions.forEach((club) => {
    const league = LEAGUES.find((l) => l.id === club.leagueId);
    const btn = document.createElement("button");
    btn.className = "furbo-club-item";
    if (selectedClub && selectedClub.id === club.id) btn.classList.add("selected");
    btn.innerHTML = `
      <div class="furbo-club-crest">${clubInitials(club.name)}</div>
      <div class="furbo-club-info">
        <span class="furbo-club-name">${club.name}</span>
        <span class="furbo-club-league">${league ? league.name : ""}</span>
      </div>
    `;
    btn.addEventListener("click", () => {
      selectedClub = club;
      document.getElementById("btn-confirm-club").disabled = false;
      renderClubList();
    });
    clubList.appendChild(btn);
  });
}

function showClubSelection(profile) {
  confirmedCard.classList.add("hidden");
  document.getElementById("club-selection-card").classList.remove("hidden");
  selectedClub = null;
  document.getElementById("btn-confirm-club").disabled = true;
  clubOptions = generateClubOptions(profile.country ? profile.country.code : null);
  renderClubList();
}

document.getElementById("btn-reroll-clubs").addEventListener("click", () => {
  const profile = loadProfile();
  selectedClub = null;
  document.getElementById("btn-confirm-club").disabled = true;
  clubOptions = generateClubOptions(profile.country ? profile.country.code : null);
  renderClubList();
});

document.getElementById("btn-confirm-club").addEventListener("click", () => {
  if (!selectedClub) return;
  const profile = loadProfile();
  const league = LEAGUES.find((l) => l.id === selectedClub.leagueId);
  profile.club = selectedClub;
  profile.league = league || null;
  saveProfile(profile);
  showCareerStart(profile);
});

function showCareerStart(profile) {
  document.getElementById("club-selection-card").classList.add("hidden");
  document.getElementById("career-start-card").classList.remove("hidden");
  document.getElementById("career-start-name").textContent = profile.name;
  document.getElementById("career-start-sub").textContent =
    `${profile.club.name} · ${profile.league ? profile.league.name : ""}`;
  document.getElementById("career-start-summary").innerHTML = `
    <div class="furbo-summary-row"><span>Posición</span><span>${profile.positionLabel}</span></div>
    <div class="furbo-summary-row"><span>Dorsal</span><span>#${profile.number}</span></div>
    <div class="furbo-summary-row"><span>Edad</span><span>${profile.age} años</span></div>
    <div class="furbo-summary-row"><span>OVR</span><span>${profile.ovr}</span></div>
    <div class="furbo-summary-row"><span>Club</span><span>${profile.club.name}</span></div>
  `;
}

document.getElementById("btn-start-season").addEventListener("click", () => {
  alert("Acá seguiría: el motor de temporadas →");
});

// ---------- Inicio ----------
(function init() {
  const existing = loadProfile();
  if (existing) {
    showExistingCard(existing);
  } else {
    showStep(0);
  }
})();
