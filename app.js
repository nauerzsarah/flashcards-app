let cards = [];
let currentIndex = 0;
let flipped = false;

// 🔗 SUA PLANILHA
const SHEET_ID = "1lQ4CpnSh0BljUQdCa6UlmzEj99p9WvwgCwtxx3IbeCg";

// 📌 MAPA IDIOMA → ABA (VOCÊ PRECISA AJUSTAR OS GIDs)
const SHEETS = {
  en: "0",
  es: "1702797248",
  de: "101191176",
  ru: "1814302146",
  pl: "1796545634"
};

async function loadCards() {
  const lang = document.getElementById("languageSelect").value;

  const gid = SHEETS[lang];

  const url = `https://docs.google.com/spreadsheets/d/${SHEET_ID}/export?format=csv&gid=${gid}`;

  const response = await fetch(url);
  const csvText = await response.text();

  const parsed = Papa.parse(csvText, {
    header: true,
    skipEmptyLines: true
  });

  cards = parsed.data;
  currentIndex = 0;

  showCard();
}

function showCard() {
  if (!cards.length) {
    document.getElementById("card").innerText = "Nenhum card encontrado";
    return;
  }

  flipped = false;
  document.getElementById("card").innerText = cards[currentIndex].front;
}

function flipCard() {
  const card = cards[currentIndex];
  flipped = !flipped;

  document.getElementById("card").innerText = flipped
    ? `${card.back}\n\n${card.example}`
    : card.front;
}

function nextCard() {
  currentIndex = (currentIndex + 1) % cards.length;
  showCard();
}
