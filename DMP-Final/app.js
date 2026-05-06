let selectedMood = null;

let moodCounts = {
  delighted: 0,
  melancholy: 0,
  anxious: 0
};

const delightedBtn = document.getElementById("delightedBtn");
const melancholyBtn = document.getElementById("melancholyBtn");
const anxiousBtn = document.getElementById("anxiousBtn");

const message = document.getElementById("message");
const output = document.getElementById("output");
const stats = document.getElementById("stats");

// NEW: change background color
function setMoodColor(color) {
  document.body.style.backgroundColor = color;
}

// Mood buttons
delightedBtn.addEventListener("click", () => {
  selectedMood = "delighted";
  moodCounts.delighted++;
  message.textContent = "You're feeling delighted! Keep spreading the positivity ✨";
  setMoodColor("#fff176"); // yellow
  updateStats();
});

melancholyBtn.addEventListener("click", () => {
  selectedMood = "melancholy";
  moodCounts.melancholy++;
  message.textContent = "Feeling a bit down. That's okay—take it slow today 💙";
  setMoodColor("#add8e6"); // light blue
  updateStats();
});

anxiousBtn.addEventListener("click", () => {
  selectedMood = "anxious";
  moodCounts.anxious++;
  message.textContent = "Anxiety can be tough. Try to breathe and ground yourself 🌿";
  setMoodColor("#ffb74d"); // orange
  updateStats();
});

function handleClick() {
  if (!selectedMood) {
    output.textContent = "Please select a mood first!";
    return;
  }

  let advice = "";

  switch (selectedMood) {
    case "delighted":
      advice = "Share your happiness with someone, or write down what's going well!";
      break;
    case "melancholy":
      advice = "Try listening to music, journaling, or taking a short walk.";
      break;
    case "anxious":
      advice = "Take 5 deep breaths, step away for a moment, and focus on what you can control.";
      break;
  }

  output.textContent = advice;
}

function updateStats() {
  stats.innerHTML = `
    <h3>Mood Stats:</h3>
    <p>😄 Delighted: ${moodCounts.delighted}</p>
    <p>😔 Melancholy: ${moodCounts.melancholy}</p>
    <p>😰 Anxious: ${moodCounts.anxious}</p>
  `;
}