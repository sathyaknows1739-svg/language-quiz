// Language codes for browser Speech Recognition & Text-to-Speech
const langCodes = {
  tamil: "ta-IN",
  telugu: "te-IN",
  hindi: "hi-IN",
  german: "de-DE",
  french: "fr-FR"
};

const DAILY_LENGTH = 5;

// Starter question bank (level 1 = Rookie/Explorer, 2 = Speaker, 3 = Local Pro)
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
let askedIds = [];
let results = []; // "G" = MCQ right, "M" = Mic right, "R" = missed
let rightStreak = 0;
let wrongStreak = 0;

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
const summaryBox = document.getElementById("summary-box");
const scoreCard = document.getElementById("score-card");
const copyBtn = document.getElementById("copy-btn");
const listenBtn = document.getElementById("listen-btn");
const micBtn = document.getElementById("mic-btn");

function getLevelName(score) {
  if (score >= 200) return "Local Pro";
  if (score >= 100) return "Speaker";
  if (score >= 40) return "Explorer";
  return "Rookie";
}

function getTargetLevel() {
  let baseLevel = xp >= 200 ? 3 : xp >= 100 ? 2 : 1;
  if (rightStreak >= 2) baseLevel += 1;
  if (wrongStreak >= 2) baseLevel -= 1;
  return Math.max(1, Math.min(3, baseLevel));
}

function updateStats() {
  localStorage.setItem("lingo_xp", String(xp));
  localStorage.setItem("lingo_streak", String(streak));
  if (levelBadge) levelBadge.textContent = `Level: ${getLevelName(xp)} (${xp} XP)`;
  if (streakBadge) streakBadge.textContent = `🔥 ${streak} Day${streak > 1 ? "s" : ""}`;
}

function pickNextQuestion() {
  const pool = quizData[currentLang] || quizData.tamil;
  const targetLevel = getTargetLevel();

  const unseen = pool.filter((_, idx) => !askedIds.includes(idx));
  const candidates = unseen.length ? unseen : pool.slice();

  candidates.sort(
    (a, b) => Math.abs(a.level - targetLevel) - Math.abs(b.level - targetLevel)
  );

  const chosen = candidates[0];
  qIndex = pool.indexOf(chosen);
  askedIds.push(qIndex);
  return chosen;
}

function loadQuestion() {
  const q = pickNextQuestion();

  if (summaryBox) summaryBox.classList.add("hidden");
  if (qType) qType.textContent = `${q.tag} · Lvl ${q.level}`;
  if (qText) qText.textContent = q.question;
  if (hintText) hintText.textContent = q.hint || "";
  if (feedback) feedback.textContent = "";
  if (spokenResult) spokenResult.textContent = "";
  if (nextBtn) nextBtn.classList.add("hidden");
  if (optionsBox) optionsBox.innerHTML = "";

  if (q.type === "mcq") {
    if (speakBox) speakBox.classList.add("hidden");
    q.options.forEach((opt, i) => {
      const btn = document.createElement("button");
      btn.className = "option-btn";
      btn.textContent = opt;
      btn.onclick = () => checkAnswer(i, q.answer, btn, q.tip);
      optionsBox?.appendChild(btn);
    });
  } else {
    speakBox?.classList.remove("hidden");
  }
}

function checkAnswer(selected, correct, btn, tip) {
  const allBtns = document.querySelectorAll(".option-btn");
  allBtns.forEach((b) => {
    b.disabled = true;
  });

  if (selected === correct) {
    btn.classList.add("correct");
    xp += 20;
    rightStreak++;
    wrongStreak = 0;
    results.push("G");
    if (feedback) feedback.textContent = `✅ Correct! +20 XP — ${tip}`;
  } else {
    btn.classList.add("wrong");
    if (allBtns[correct]) allBtns[correct].classList.add("correct");
    xp = Math.max(0, xp - 10);
    wrongStreak++;
    rightStreak = 0;
    results.push("R");
    if (feedback) feedback.textContent = `❌ Not quite (-10 XP). ${tip}`;
  }
  updateStats();
  nextBtn?.classList.remove("hidden");
}

function showSummary() {
  if (optionsBox) optionsBox.innerHTML = "";
  speakBox?.classList.add("hidden");
  nextBtn?.classList.add("hidden");
  if (hintText) hintText.textContent = "";
  if (feedback) feedback.textContent = "";
  if (qType) qType.textContent = "Daily Recap";
  if (qText) qText.textContent = `${currentLang.toUpperCase()} — ${getLevelName(xp)}`;

  const tiles = results
    .map((r) => (r === "M" ? "🎤" : r === "G" ? "🟩" : "🟥"))
    .join(" ");

  const cardText = [
    `🗣️ Daily Lingo — ${currentLang[0].toUpperCase() + currentLang.slice(1)}`,
    `Level: ${getLevelName(xp)} (${xp} XP) | 🔥 ${streak}d`,
    tiles
  ].join("\n");

  if (scoreCard) scoreCard.textContent = cardText;
  summaryBox?.classList.remove("hidden");
}

function startDailyRun() {
  askedIds = [];
  results = [];
  rightStreak = 0;
  wrongStreak = 0;
  loadQuestion();
}

// Text-to-Speech (Listen button)
if (listenBtn) {
  listenBtn.onclick = () => {
    const pool = quizData[currentLang] || quizData.tamil;
    const q = pool[qIndex] || pool[0];
    if (!q?.target || !("speechSynthesis" in window)) return;
    const utter = new SpeechSynthesisUtterance(q.target);
    utter.lang = langCodes[currentLang] || "en-US";
    speechSynthesis.speak(utter);
  };
}

// Speech Recognition (Mic button — works in Chrome/Edge)
if (micBtn) {
  micBtn.onclick = () => {
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SpeechRecognition) {
      if (spokenResult) {
        spokenResult.textContent = "Speech recognition works best in Google Chrome or Edge.";
      }
      return;
    }
    const pool = quizData[currentLang] || quizData.tamil;
    const q = pool[qIndex] || pool[0];
    const rec = new SpeechRecognition();
    rec.lang = langCodes[currentLang] || "en-US";
    if (spokenResult) spokenResult.textContent = "🎙️ Listening...";

    rec.onresult = (event) => {
      const said = event.results[0][0].transcript.toLowerCase().trim();
      if (spokenResult) spokenResult.textContent = `You said: "${said}"`;

      const accepted = Array.isArray(q?.accept) ? q.accept : [];
      if (accepted.some((word) => said.includes(word.toLowerCase()))) {
        xp += 30;
        rightStreak++;
        wrongStreak = 0;
        results.push("M");
        if (feedback) feedback.textContent = "🎉 Awesome pronunciation! +30 XP";
      } else {
        wrongStreak++;
        rightStreak = 0;
        results.push("R");
        if (feedback) feedback.textContent = "Almost! Try listening and speaking again.";
      }
      updateStats();
      nextBtn?.classList.remove("hidden");
    };

    rec.onerror = () => {
      if (spokenResult) spokenResult.textContent = "Mic error or permission denied.";
    };

    rec.start();
  };
}

if (langSelect) {
  langSelect.onchange = (e) => {
    currentLang = e.target.value;
    startDailyRun();
  };
}

if (nextBtn) {
  nextBtn.onclick = () => {
    if (results.length >= DAILY_LENGTH) {
      showSummary();
    } else {
      loadQuestion();
    }
  };
}

if (copyBtn) {
  copyBtn.onclick = async () => {
    const text = scoreCard?.textContent || "";
    try {
      await navigator.clipboard.writeText(text);
      copyBtn.textContent = "Copied!";
    } catch {
      copyBtn.textContent = "Copy failed";
    }
    setTimeout(() => {
      copyBtn.textContent = "Copy Score Card";
    }, 1500);
  };

}
// Initialize using the currently selected dropdown value
if (langSelect && quizData[langSelect.value]) {
  currentLang = langSelect.value;
}
updateStats();
startDailyRun();