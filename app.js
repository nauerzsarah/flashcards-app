let cards = [];
let currentIndex = 0;
let flipped = false;

// 🔗 ID da sua planilha
const SHEET_ID = "1lQ4CpnSh0BljUQdCa6UlmzEj99p9WvwgCwtxx3IbeCg";

// 📌 nome das abas (precisa bater EXATAMENTE com o Google Sheets)
const SHEETS = {
  en: "English",
  es: "Spanish",
  de: "German",
  ru: "Russian",
  pl: "Polish"
};

// 🚀 carregar cards do Google Sheets
async function loadCards() {
  const lang = document.getElementById("languageSelect").value;
  const sheetName = SHEETS[lang];

  const url = `https://docs.google.com/spreadsheets/d/${SHEET_ID}/gviz/tq?sheet=${sheetName}&tqx=out:json`;

  try {
    const response = await fetch(url);
    const text = await response.text();

    // 🔥 remove wrapper do Google (json inválido bruto)
    const jsonString = text.substring(
      text.indexOf("{"),
      text.lastIndexOf("}") + 1
    );

    const json = JSON.parse(jsonString);

    const rows = json.table.rows;

    // 🧠 transforma em objetos limpos
    cards = rows
      .map(r => ({
        id: r.c[0]?.v || "",
        front: r.c[1]?.v || "",
        back: r.c[2]?.v || "",
        example: r.c[3]?.v || "",
        level: r.c[4]?.v || ""
      }))
      .filter(c => c.front && c.back);

    currentIndex = 0;
    showCard();

  } catch (err) {
    console.error("Erro ao carregar planilha:", err);
    document.getElementById("card").innerText =
      "Erro ao carregar dados da planilha";
  }
}

// 🃏 mostrar card atual
function showCard() {
  if (!cards.length) {
    document.getElementById("card").innerText =
      "Nenhum card encontrado";
    return;
  }

  flipped = false;
  document.getElementById("card").innerText = cards[currentIndex].front;
}

// 🔄 virar card
function flipCard() {
  if (!cards.length) return;

  const card = cards[currentIndex];
  flipped = !flipped;

  document.getElementById("card").innerText = flipped
    ? `${card.back}\n\n${card.example}`
    : card.front;
}

// ⏭ próximo card
function nextCard() {
  if (!cards.length) return;

  currentIndex = (currentIndex + 1) % cards.length;
  showCard();
}
