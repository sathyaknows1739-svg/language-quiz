// Language codes for browser Speech Recognition & Text-to-Speech
const langCodes = {
  tamil: "ta-IN",
  telugu: "te-IN",
  hindi: "hi-IN",
  german: "de-DE",
  french: "fr-FR"
};

// Starter question bank (easy = 1, medium = 2)
const quizData = {
  tamil: [
    {
      level: 1,
      type: "mcq",
      tag: "Real-Life Scenario",
      question: "You walk into a shop in Chennai. How do you politely greet the shopkeeper?",
      hint: "Used any time of day!",
      options: ["Vanakkam (வணக்கம்)", "Poittu varen (போயிட்டு வரேன்)", "Pasi (பசி)", "Thanni (தண்ணி)"],
      answer: 0,
      tip: "'Vanakkam' is the universal polite greeting."
    },
    {
      level: 1,
      type: "speak",
      tag: "Speaking Challenge 🎤",
      question: "Say 'Nandri' (Thank you) out loud:",
      hint: "நன்றி — tap Listen first if you want to hear it.",
      target: "நன்றி",
      accept: ["nandri", "நன்றி"]
    },
    {
      level: 2,
      type: "mcq",
      tag: "Respect & Grammar",
      question: "You are asking an elder 'How are you?'. Which one is respectful?",
      hint: "Use the plural/polite form for elders.",
      options: ["Nee eppadi irukka?", "Neenga eppadi irukkeenga?", "Naan nalla irukken"],
      answer: 1,
      tip: "Use 'Neenga' for respect, and 'Nee' for close friends."
    }
  ],
  telugu: [
    {
      level: 1,
      type: "mcq",
      tag: "Real-Life Scenario",
      question: "How do you say 'How are you?' politely in Telugu?",
      hint: "Starts with 'Meeru...'",
      options: ["Meeru ela unnaru?", "Nenu bagunnanu", "Dhanyavadalu"],
      answer: 0,
      tip: "'Meeru' is the respectful way to say 'you'."
    },
    {
      level: 1,
      type: "speak",
      tag: "Speaking Challenge 🎤",
      question: "Say 'Namaskaram' (Hello) out loud:",
      hint: "నమస్కారం",
      target: "నమస్కారం",
      accept: ["namaskaram", "నమస్కారం"]
    }
  ],
  hindi: [
    {
      level: 1,
      type: "mcq",
      tag: "Real-Life Scenario",
      question: "A friend asks 'Kaise ho?'. What is the best reply?",
      hint: "Say you are doing well!",
      options: ["Main theek hoon", "Alvida", "Shukriya"],
      answer: 0,
      tip: "'Main theek hoon' means 'I am fine'."
    },
    {
      level: 1,
      type: "speak",
      tag: "Speaking Challenge 🎤",
      question: "Say 'Dhanyavaad' (Thank you) out loud:",
      hint: "धन्यवाद",
      target: "धन्यवाद",
      accept: ["dhanyavaad", "dhanyawad", "धन्यवाद"]
    }
  ],
  german: [
    {
      level: 1,
      type: "mcq",
      tag: "Café Scenario",
      question: "You want to order a coffee politely in Berlin. Which do you say?",
      hint: "Look for the polite 'please' word.",
      options: ["Einen Kaffee, bitte.", "Tschüss!", "Wo ist der Bahnhof?"],
      answer: 0,
      tip: "Always add 'bitte' (please) when ordering."
    },
    {
      level: 1,
      type: "speak",
      tag: "Speaking Challenge 🎤",
      question: "Say 'Guten Tag' (Good day) out loud:",
      hint: "Pronounced: Goo-ten Tahk",
      target: "Guten Tag",
      accept: ["guten tag"]
    }
  ],
  french: [
    {
      level: 1,
      type: "mcq",
      tag: "Bakery Scenario",
      question: "You walk into a Parisian bakery in the morning. What do you say first?",
      hint: "Politeness matters in France!",
      options: ["Bonjour", "Au revoir", "Merci beaucoup"],
      answer: 0,
      tip: "Always start any conversation in France with 'Bonjour'."
    },
    {
      level: 1,
      type: "speak",
      tag: "Speaking Challenge 🎤",
      question: "Say 'Merci' (Thank you) out loud:",
      hint: "Pronounced: Mair-see",
      target: "Merci",
      accept: ["merci"]
    }
  ]
};

// User progress (saved in browser localStorage)
let xp = Number(localStorage.getItem("lingo_xp")) || 0;
let streak = Number(localStorage.getItem("lingo_streak")) || 1;
let currentLang = "tamil";
let qIndex = 0;

// Get elements
const langSelect = document.getElementById("lang-select");
const levelBadge = document.getElementById("level-badge");
const streakBadge = document.getElementById("streak-badge");
const qType = document.getElementById("question-type");
const qText = document.getElementById("question-text");
const hintText = document.getElementById("hint-text");
const optionsBox = document.getElementById("options-box");
const speakBox = document.getElementById("speak-box");
const feedback = document.getElementById("feedback");
const nextBtn = document.getElementById("next-btn");
const spokenResult = document.getElementById("spoken-result");

function getLevelName(score) {
  if (score >= 200) return "Local Pro";
  if (score >= 100) return "Speaker";
  if (score >= 40) return "Explorer";
  return "Rookie";
}

function updateStats() {
  localStorage.setItem("lingo_xp", xp);
  localStorage.setItem("lingo_streak", streak);
  levelBadge.textContent = `Level: ${getLevelName(xp)} (${xp} XP)`;
  streakBadge.textContent = `🔥 ${streak} Day${streak > 1 ? "s" : ""}`;
}

function loadQuestion() {
  const questions = quizData[currentLang];
  const q = questions[qIndex % questions.length];

  qType.textContent = q.tag;
  qText.textContent = q.question;
  hintText.textContent = q.hint;
  feedback.textContent = "";
  spokenResult.textContent = "";
  nextBtn.classList.add("hidden");
  optionsBox.innerHTML = "";

  if (q.type === "mcq") {
    speakBox.classList.add("hidden");
    q.options.forEach((opt, i) => {
      const btn = document.createElement("button");
      btn.className = "option-btn";
      btn.textContent = opt;
      btn.onclick = () => checkAnswer(i, q.answer, btn, q.tip);
      optionsBox.appendChild(btn);
    });
  } else {
    speakBox.classList.remove("hidden");
  }
}

function checkAnswer(selected, correct, btn, tip) {
  const allBtns = document.querySelectorAll(".option-btn");
  allBtns.forEach(b => b.disabled = true);

  if (selected === correct) {
    btn.classList.add("correct");
    xp += 20;
    feedback.textContent = `✅ Correct! +20 XP — ${tip}`;
  } else {
    btn.classList.add("wrong");
    allBtns[correct].classList.add("correct");
    xp = Math.max(0, xp - 10);
    feedback.textContent = `❌ Not quite (-10 XP). ${tip}`;
  }
  updateStats();
  nextBtn.classList.remove("hidden");
}

// Text-to-Speech (Listen button)
document.getElementById("listen-btn").onclick = () => {
  const q = quizData[currentLang][qIndex % quizData[currentLang].length];
  const utter = new SpeechSynthesisUtterance(q.target);
  utter.lang = langCodes[currentLang];
  speechSynthesis.speak(utter);
};

// Speech Recognition (Mic button — works in Chrome/Edge)
document.getElementById("mic-btn").onclick = () => {
  const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
  if (!SpeechRecognition) {
    spokenResult.textContent = "Speech recognition works best in Google Chrome or Edge.";
    return;
  }
  const q = quizData[currentLang][qIndex % quizData[currentLang].length];
  const rec = new SpeechRecognition();
  rec.lang = langCodes[currentLang];
  spokenResult.textContent = "🎙️ Listening...";

  rec.onresult = (event) => {
    const said = event.results[0][0].transcript.toLowerCase().trim();
    spokenResult.textContent = `You said: "${said}"`;

    if (q.accept.some(word => said.includes(word.toLowerCase()))) {
      xp += 30;
      feedback.textContent = "🎉 Awesome pronunciation! +30 XP";
    } else {
      feedback.textContent = "Almost! Try listening and speaking again.";
    }
    updateStats();
    nextBtn.classList.remove("hidden");
  };

  rec.start();
};

langSelect.onchange = (e) => {
  currentLang = e.target.value;
  qIndex = 0;
  loadQuestion();
};

nextBtn.onclick = () => {
  qIndex++;
  loadQuestion();
};

updateStats();
loadQuestion();
const DAILY_LENGTH = 5;
let askedIds = [];
let results = []; // "G" = MCQ right, "M" = Mic right, "R" = missed
let rightStreak = 0;
let wrongStreak = 0;

const summaryBox = document.getElementById("summary-box");
const scoreCard = document.getElementById("score-card");
const copyBtn = document.getElementById("copy-btn");

function getTargetLevel() {
  let baseLevel = xp >= 200 ? 3 : xp >= 100 ? 2 : 1;
  if (rightStreak >= 2) baseLevel += 1;
  if (wrongStreak >= 2) baseLevel -= 1;
  return Math.max(1, Math.min(3, baseLevel));
}

function pickNextQuestion() {
  const pool = quizData[currentLang];
  const targetLevel = getTargetLevel();

  // Prefer unseen questions at or near the user's current level
  const unseen = pool.filter((_, idx) => !askedIds.includes(idx));
  const candidates = unseen.length ? unseen : pool;

  candidates.sort(
    (a, b) => Math.abs(a.level - targetLevel) - Math.abs(b.level - targetLevel)
  );

  const chosen = candidates[0];
  qIndex = pool.indexOf(chosen);
  askedIds.push(qIndex);
  return chosen;
}

function showSummary() {
  optionsBox.innerHTML = "";
  speakBox.classList.add("hidden");
  nextBtn.classList.add("hidden");
  hintText.textContent = "";
  qType.textContent = "Daily Recap";
  qText.textContent = `${currentLang.toUpperCase()} — ${getLevelName(xp)}`;

  const tiles = results
    .map((r) => (r === "M" ? "🎤" : r === "G" ? "🟩" : "🟥"))
    .join(" ");

  scoreCard.textContent = [
    `🗣️ Daily Lingo — ${currentLang[0].toUpperCase() + currentLang.slice(1)}`,
    `Level: ${getLevelName(xp)} (${xp} XP) | 🔥 ${streak}d`,
    tiles
  ].join("\n");

  summaryBox.classList.remove("hidden");
}

// Inside loadQuestion(), hide summaryBox at the start and use pickNextQuestion():
function startDailyRun() {
  askedIds = [];
  results = [];
  rightStreak = 0;
  wrongStreak = 0;
  summaryBox.classList.add("hidden");
  loadQuestion();
}

// In checkAnswer():
// - On correct: rightStreak++; wrongStreak = 0; results.push("G");
// - On wrong:   wrongStreak++; rightStreak = 0; results.push("R");
// In mic rec.onresult on match: rightStreak++; wrongStreak = 0; results.push("M");

// In nextBtn.onclick:
nextBtn.onclick = () => {
  if (results.length >= DAILY_LENGTH) {
    showSummary();
  } else {
    loadQuestion();
  }
};

copyBtn.onclick = async () => {
  await navigator.clipboard.writeText(scoreCard.textContent);
  copyBtn.textContent = "Copied!";
  setTimeout(() => (copyBtn.textContent = "Copy Score Card"), 1500);
};
