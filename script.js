const quotes = [
  "Every day, in every way, I am getting better and better.",
  "Small joys make big days.",
  "Slow mornings, soft afternoons, sweet nights.",
  "Perfect days are just ordinary ones you noticed.",
  "Sun's out. So are you.",
  "Be here. This is the good part."
];

const colors = ["#FFE8D6", "#FFF3B0", "#CDEAC0", "#BEE3DB", "#D6C9F0"];

function newQuote() {
  const q = quotes[Math.floor(Math.random() * quotes.length)];
  const c = colors[Math.floor(Math.random() * colors.length)];
  document.getElementById('quote').textContent = q;
  document.body.style.background = c;
}