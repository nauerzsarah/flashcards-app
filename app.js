const sheetId = "1lQ4CpnSh0BljUQdCa6UlmzEj99p9WvwgCwtxx3IbeCg";

let cards = [];
let current = null;
let flipped = false;
let lang = "English";

// 🔥 LOAD + LOCAL STORAGE
function parseCSV(text) {
  const lines = text
    .split("\n")
    .map(l => l.trim())
    .filter(Boolean);

  const result = [];

  for (let i = 1; i < lines.length; i++) {
    const line = lines[i];

    // suporta vírgulas dentro de aspas
    const cols = line.match(/(".*?"|[^",]+)(?=\s*,|\s*$)/g);

    if (!cols) continue;

    result.push({
      id: cols[0]?.replace(/"/g, ""),
      front: cols[1]?.replace(/"/g, ""),
      back: cols[2]?.replace(/"/g, ""),
      example: cols[3]?.replace(/"/g, ""),
      level: cols[4]?.replace(/"/g, "")
    });
  }

  return result;
}

async function loadData(lang) {
  const url = `https://docs.google.com/spreadsheets/d/${sheetId}/export?format=csv&sheet=${lang}`;

  const res = await fetch(url);
  const text = await res.text();

  cards = parseCSV(text);

  current = null;
  nextCard();
}

// 🔥 pega card vencido
function getNextCard() {
  const now = Date.now();

  const due = cards.filter(c => c.due <= now);

  if (due.length === 0) {
    return cards[Math.floor(Math.random() * cards.length)];
  }

  return due[0];
}

// 🔥 render
function showCard() {
  const c = current;
  const card = document.getElementById("card");

  if (!c) return;

  flipped = false;

  card.innerHTML = `
    <div style="font-size:34px;font-weight:bold">${c.front}</div>
    <div style="margin-top:12px;font-size:16px;color:#666">
      ${c.example || ""}
    </div>
  `;

  card.onclick = () => {
    flipped = !flipped;

    if (flipped) {
      card.innerHTML = `
        <div style="font-size:34px;font-weight:bold">${c.back}</div>
        <div style="margin-top:10px;color:#777">${c.front}</div>
      `;
    } else {
      showCard();
    }
  };
}

// 🔥 SRS (Anki simples)
function rate(score) {
  const now = Date.now();

  if (score === 0) {
    current.interval = 1;
    current.ease = Math.max(1.3, current.ease - 0.2);
  }

  if (score === 1) {
    current.interval = Math.max(2, current.interval * current.ease);
  }

  if (score === 2) {
    current.interval = Math.max(3, current.interval * current.ease * 1.3);
    current.ease += 0.05;
  }

  current.due = now + current.interval * 86400000;

  saveProgress();
  nextCard();
}

// 🔥 salvar progresso
function saveProgress() {
  const data = {};

  cards.forEach(c => {
    data[c.id] = {
      ease: c.ease,
      interval: c.interval,
      due: c.due
    };
  });

  localStorage.setItem("srs_" + lang, JSON.stringify(data));
}

// 🔥 próximo card
function nextCard() {
  current = getNextCard();
  showCard();
}

// 🔥 idioma
document.getElementById("lang").addEventListener("change", (e) => {
  index = 0;
  current = null;
  loadData(e.target.value);
});

// start
loadData("English");
