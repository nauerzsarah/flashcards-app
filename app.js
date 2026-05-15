let cards = [];
let currentIndex = 0;
let flipped = false;

const SHEET_ID = "1lQ4CpnSh0BljUQdCa6UlmzEj99p9WvwgCwtxx3IbeCg";

const SHEETS = {
  en: "English",
  es: "Spanish",
  de: "German",
  ru: "Russian",
  pl: "Polish"
};

async function loadCards() {
  const lang = document.getElementById("languageSelect").value;
  const sheetName = SHEETS[lang];

  const url = `https://docs.google.com/spreadsheets/d/${SHEET_ID}/export?format=csv&sheet=${sheetName}`;

  const res = await fetch(url);
  const csv = await res.text();

  const parsed = Papa.parse(csv, {
    header: true,
    skipEmptyLines: true
  });

  cards = parsed.data.filter(c => c.front && c.back);

  currentIndex = 0;
  showCard();
}

function showCard() {
  if (!cards.length) {
    document.getElementById("card").innerText =
      "Nenhum card encontrado";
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
