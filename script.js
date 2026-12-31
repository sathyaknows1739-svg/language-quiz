const langCodes = {
  tamil: "ta-IN",
  telugu: "te-IN",
  hindi: "hi-IN",
  german: "de-DE",
  french: "fr-FR"
};

const DAILY_LENGTH = 5;

const quizData = {
  tamil: [
    { level: 1, type: "mcq", tag: "Real-Life Scenario", question: "You walk into a shop in Chennai. How do you politely greet the shopkeeper?", hint: "Used any time of day!", options: ["Vanakkam (வணக்கம்)", "Poittu varen (போயிட்டு வரேன்)", "Pasi (பசி)", "Thanni (தண்ணி)"], answer: 0, tip: "'Vanakkam' is the universal polite greeting." },
    { level: 1, type: "speak", tag: "Speaking Challenge 🎤", question: "Say 'Nandri' (Thank you) out loud:", hint: "நன்றி — tap Listen first if you want to hear it.", target: "நன்றி", accept: ["nandri", "நன்றி"] },
    { level: 2, type: "mcq", tag: "Respect & Grammar", question: "You are asking an elder 'How are you?'. Which one is respectful?", hint: "Use the plural/polite form for elders.", options: ["Nee eppadi irukka?", "Neenga eppadi irukkeenga?", "Naan nalla irukken"], answer: 1, tip: "Use 'Neenga' for respect, and 'Nee' for close friends." },
    { level: 2, type: "speak", tag: "Speaking Challenge 🎤", question: "Say 'Kaapi' (Coffee) out loud:", hint: "காபி", target: "காபி", accept: ["kaapi", "coffee", "காபி"] },
    { level: 3, type: "mcq", tag: "Street Smarts", question: "You missed a bus in Madurai and need the next one. Which is most natural?", hint: "Asking when the next bus arrives.", options: ["Adutha bus eppo varum?", "Enakku pasikkudhu", "Romba sandhosham"], answer: 0, tip: "'Adutha bus eppo varum?' asks when the next bus comes." }
  ],
  telugu: [
    { level: 1, type: "mcq", tag: "Real-Life Scenario", question: "How do you say 'How are you?' politely in Telugu?", hint: "Starts with 'Meeru...'", options: ["Meeru ela unnaru?", "Nenu bagunnanu", "Dhanyavadalu"], answer: 0, tip: "'Meeru' is the respectful way to say 'you'." },
    { level: 1, type: "speak", tag: "Speaking Challenge 🎤", question: "Say 'Namaskaram' (Hello) out loud:", hint: "నమస్కారం", target: "నమస్కారం", accept: ["namaskaram", "నమస్కారం"] },
    { level: 2, type: "mcq", tag: "Transit", question: "Which phrase means 'Where is the station?'?", hint: "Look for 'ekkada'.", options: ["Station ekkada undi?", "Nenu veltunnanu", "Chala bagundi"], answer: 0, tip: "'Ekkada' means where." },
    { level: 3, type: "mcq", tag: "Market", question: "How do you politely ask a shopkeeper for the price?", hint: "Short and direct.", options: ["Idi entha?", "Padandi", "Nidra vastondi"], answer: 0, tip: "'Idi entha?' means 'How much is this?'." }
  ],
  hindi: [
    { level: 1, type: "mcq", tag: "Real-Life Scenario", question: "A friend asks 'Kaise ho?'. What is the best reply?", hint: "Say you are doing well!", options: ["Main theek hoon", "Alvida", "Shukriya"], answer: 0, tip: "'Main theek hoon' means 'I am fine'." },
    { level: 1, type: "speak", tag: "Speaking Challenge 🎤", question: "Say 'Dhanyavaad' (Thank you) out loud:", hint: "धन्यवाद", target: "धन्यवाद", accept: ["dhanyavaad", "dhanyawad", "धन्यवाद"] },
    { level: 2, type: "mcq", tag: "Shopping", question: "How do you say 'How much is this?' in Hindi?", hint: "Includes 'kitne'.", options: ["Yeh kitne ka hai?", "Main ja raha hoon", "Kya haal hai?"], answer: 0, tip: "'Kitne ka hai?' asks for the price." },
    { level: 3, type: "speak", tag: "Speaking Challenge 🎤", question: "Say 'Namaste' clearly:", hint: "नमस्ते", target: "नमस्ते", accept: ["namaste", "नमस्ते"] }
  ],
  german: [
    { level: 1, type: "mcq", tag: "Café Scenario", question: "You want to order a coffee politely in Berlin. Which do you say?", hint: "Look for the polite 'please' word.", options: ["Einen Kaffee, bitte.", "Tschüss!", "Wo ist der Bahnhof?"], answer: 0, tip: "Always add 'bitte' (please) when ordering." },
    { level: 1, type: "speak", tag: "Speaking Challenge 🎤", question: "Say 'Guten Tag' (Good day) out loud:", hint: "Pronounced: Goo-ten Tahk", target: "Guten Tag", accept: ["guten tag"] },
    { level: 2, type: "mcq", tag: "Comprehension", question: "Which phrase means 'I don't understand'?", hint: "Starts with 'Ich'.", options: ["Ich verstehe nicht.", "Guten Abend.", "Wie viel kostet das?"], answer: 0, tip: "'Nicht' negates the verb." },
    { level: 3, type: "mcq", tag: "Dining", question: "You want the bill at a restaurant in Munich. What do you say?", hint: "Rechnung = bill.", options: ["Die Rechnung, bitte.", "Bis morgen!", "Links abbiegen."], answer: 0, tip: "'Die Rechnung, bitte.' is polite and natural." }
  ],
  french: [
    { level: 1, type: "mcq", tag: "Bakery Scenario", question: "You walk into a Parisian bakery in the morning. What do you say first?", hint: "Politeness matters in France!", options: ["Bonjour", "Au revoir", "Merci beaucoup"], answer: 0, tip: "Always start any conversation in France with 'Bonjour'." },
    { level: 1, type: "speak", tag: "Speaking Challenge 🎤", question: "Say 'Merci' (Thank you) out loud:", hint: "Pronounced: Mair-see", target: "Merci", accept: ["merci"] },
    { level: 2, type: "mcq", tag: "Navigation", question: "How do you ask 'Where is the metro?'?", hint: "Où = where.", options: ["Où est le métro ?", "Je m'appelle Léa.", "Bon appétit !"], answer: 0, tip: "'Où est...' asks where something is." },
    { level: 3, type: "mcq", tag: "Fluency", question: "Which phrase means 'Can you repeat that slowly?'?", hint: "Lentement = slowly.", options: ["Pouvez-vous répéter lentement ?", "Ça va bien.", "À bientôt."], answer: 0, tip: "Great survival phrase for real conversations." }
  ]
};

let xp = Number(localStorage.getItem("lingo_xp")) || 0;
let streak = Number(localStorage.getItem("lingo_streak")) || 1;
let currentLang = "tamil";
let qIndex = 0;
let askedIds = [];
let results = [];
let combo = 0;
let rightStreak = 0;
let wrongStreak = 0;
let questionAnswered = false;

const langSelect = document.getElementById("lang-select");
const levelBadge = document.getElementById("level-badge");
const streakBadge = document.getElementById("streak-badge");
const comboBadge = document.getElementById("combo-badge");
const pipsBox = document.getElementById("pips-box");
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
const retryBtn = document.getElementById("retry-btn");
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
  if (comboBadge) {
    if (combo >= 2) {
      comboBadge.textContent = `⚡ x${combo}`;
      comboBadge.classList.remove("hidden");
    } else {
      comboBadge.classList.add("hidden");
    }
  }
}

function renderPips() {
  if (!pipsBox) return;
  pipsBox.innerHTML = "";
  for (let i = 0; i < DAILY_LENGTH; i++) {
    const pip = document.createElement("span");
    pip.className = "pip";
    const r = results[i];
    if (r === "G") pip.classList.add("done-g");
    else if (r === "M") pip.classList.add("done-m");
    else if (r === "R") pip.classList.add("done-r");
    else if (i === results.length && results.length < DAILY_LENGTH) pip.classList.add("active");
    pipsBox.appendChild(pip);
  }
}

function pickNextQuestion() {
  const pool = quizData[currentLang] || quizData.tamil;
  const targetLevel = getTargetLevel();
  const unseen = pool.filter((_, idx) => !askedIds.includes(idx));
  const candidates = unseen.length ? unseen : pool.slice();
  candidates.sort((a, b) => Math.abs(a.level - targetLevel) - Math.abs(b.level - targetLevel));
  const chosen = candidates[0];
  qIndex = pool.indexOf(chosen);
  askedIds.push(qIndex);
  return chosen;
}

function loadQuestion() {
  questionAnswered = false;
  const q = pickNextQuestion();

  summaryBox?.classList.add("hidden");
  if (qType) qType.textContent = `${q.tag} · Lvl ${q.level}`;
  if (qText) qText.textContent = q.question;
  if (hintText) hintText.textContent = q.hint || "";
  if (feedback) feedback.textContent = "";
  if (spokenResult) spokenResult.textContent = "";
  nextBtn?.classList.add("hidden");
  if (optionsBox) optionsBox.innerHTML = "";

  if (q.type === "mcq") {
    speakBox?.classList.add("hidden");
    q.options.forEach((opt, i) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "option-btn";
      btn.textContent = `${i + 1}. ${opt}`;
      btn.onclick = () => checkAnswer(i, q.answer, btn, q.tip);
      optionsBox?.appendChild(btn);
    });
  } else {
    speakBox?.classList.remove("hidden");
  }
  renderPips();
}

function checkAnswer(selected, correct, btn, tip) {
  if (questionAnswered) return;
  questionAnswered = true;

  const allBtns = document.querySelectorAll(".option-btn");
  allBtns.forEach((b) => { b.disabled = true; });

  if (selected === correct) {
    btn.classList.add("correct");
    combo++;
    const bonus = combo >= 2 ? combo * 5 : 0;
    const gained = 20 + bonus;
    xp += gained;
    rightStreak++;
    wrongStreak = 0;
    results.push("G");
    if (feedback) feedback.textContent = `✅ Correct! +${gained} XP — ${tip}`;
  } else {
    btn.classList.add("wrong");
    if (allBtns[correct]) allBtns[correct].classList.add("correct");
    xp = Math.max(0, xp - 10);
    combo = 0;
    wrongStreak++;
    rightStreak = 0;
    results.push("R");
    if (feedback) feedback.textContent = `❌ Not quite (-10 XP). ${tip}`;
  }
  updateStats();
  renderPips();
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

  const tiles = results.map((r) => (r === "M" ? "🎤" : r === "G" ? "🟩" : "🟥")).join(" ");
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
  combo = 0;
  rightStreak = 0;
  wrongStreak = 0;
  updateStats();
  loadQuestion();
}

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

if (micBtn) {
  micBtn.onclick = () => {
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SpeechRecognition) {
      if (spokenResult) spokenResult.textContent = "Speech recognition works best in Chrome or Edge.";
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
        combo++;
        const gained = 30 + (combo >= 2 ? combo * 5 : 0);
        xp += gained;
        rightStreak++;
        wrongStreak = 0;
        results.push("M");
        if (feedback) feedback.textContent = `🎉 Awesome pronunciation! +${gained} XP`;
      } else {
        combo = 0;
        wrongStreak++;
        rightStreak = 0;
        results.push("R");
        if (feedback) feedback.textContent = "Almost! Try listening and speaking again.";
      }
      updateStats();
      renderPips();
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
    if (results.length >= DAILY_LENGTH) showSummary();
    else loadQuestion();
  };
}

if (retryBtn) retryBtn.onclick = startDailyRun;

if (copyBtn) {
  copyBtn.onclick = async () => {
    const text = scoreCard?.textContent || "";
    try {
      await navigator.clipboard.writeText(text);
      copyBtn.textContent = "Copied!";
    } catch {
      copyBtn.textContent = "Copy failed";
    }
    setTimeout(() => { copyBtn.textContent = "Copy Score Card"; }, 1500);
  };
}

document.addEventListener("keydown", (e) => {
  if (e.key >= "1" && e.key <= "4") {
    const btns = document.querySelectorAll(".option-btn:not(:disabled)");
    const idx = Number(e.key) - 1;
    if (btns[idx]) btns[idx].click();
  } else if (e.key === "Enter" && nextBtn && !nextBtn.classList.contains("hidden")) {
    nextBtn.click();
  }
});

if (langSelect && quizData[langSelect.value]) currentLang = langSelect.value;
updateStats();
startDailyRun();