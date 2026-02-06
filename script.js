const levels = [
  {
    title: "Level 1",
    prompt: "Die Startzahl: Wenn HappyMC 17 Jahre alt ist, wie heißt die Zahl, die alles beginnt?",
    hint: "Einfach nur die Zahl eingeben.",
    answer: "17",
  },
  {
    title: "Level 2",
    prompt: "Logik: Das Gegenteil von Nacht ist...",
    hint: "Ein Wort, alles klein.",
    answer: "tag",
  },
  {
    title: "Level 3",
    prompt: "Zähle: Im Wort 'Happy' sind wie viele Buchstaben doppelt?",
    hint: "Gib die Zahl als Wort ein.",
    answer: "zwei",
  },
  {
    title: "Level 4",
    prompt: "Punkt, Punkt, Komma, Strich – 1+1+2 ergibt?",
    hint: "Es ist keine 4.",
    answer: "vier",
  },
  {
    title: "Level 5",
    prompt: "Was kommt immer nach einem Regenbogen im Deutschen?",
    hint: "Ein zusammengesetztes Wort.",
    answer: "ende",
  },
  {
    title: "Level 6",
    prompt: "Steganografie light: H A P P Y – nimm jeden zweiten Buchstaben.",
    hint: "Positionen 2, 4.",
    answer: "py",
  },
  {
    title: "Level 7",
    prompt: "HappyMC rückwärts ohne die Vokale.",
    hint: "Y, C, M, P, P, H.",
    answer: "ycmpph",
  },
  {
    title: "Level 8",
    prompt: "Wie lautet der Name des Servers?",
    hint: "Steht ganz oben auf der Seite.",
    answer: "happymc",
  },
  {
    title: "Level 9",
    prompt: "Lösche aus 'geburstag' den Buchstaben, der nicht in 'geburtstag' gehört.",
    hint: "Ein einzelner Buchstabe.",
    answer: "s",
  },
  {
    title: "Level 10",
    prompt: "Zahlenrätsel: 2, 3, 5, 8, 12, ?",
    hint: "Die Differenzen steigen jeweils um 1.",
    answer: "17",
  },
  {
    title: "Level 11",
    prompt: "Wortspiel: 'Hackbar' ohne 'bar' bleibt...",
    hint: "Ein Wort.",
    answer: "hack",
  },
  {
    title: "Level 12",
    prompt: "Nimm von 'überraschung' die ersten 4 Buchstaben.",
    hint: "Umlaute zählen als Buchstaben.",
    answer: "über",
  },
  {
    title: "Level 13",
    prompt: "Logic: 3x3 ist 9. 4x4 ist 16. 5x5 ist?",
    hint: "Rechnen.",
    answer: "25",
  },
  {
    title: "Level 14",
    prompt: "Kryptogramm: A=1, B=2. Was ist HAPPY als Zahlenreihe?",
    hint: "Ohne Leerzeichen.",
    answer: "8 1 16 16 25",
  },
  {
    title: "Level 15",
    prompt: "Punkte sammeln: Wie viele Wörter hat der Satz 'Happy MC ist cool'?",
    hint: "Zähle genau.",
    answer: "4",
  },
  {
    title: "Level 16",
    prompt: "Einfacher Code: Verschiebe HAPPY um +1 im Alphabet.",
    hint: "A wird B.",
    answer: "ibqqz",
  },
  {
    title: "Level 17",
    prompt: "Kombi: Nimm die ersten Buchstaben von 'Level für Level'.",
    hint: "Zwei Buchstaben.",
    answer: "lf",
  },
  {
    title: "Level 18",
    prompt: "Zähle die Vokale in 'Überraschung'.",
    hint: "ä, ö, ü zählen.",
    answer: "4",
  },
  {
    title: "Level 19",
    prompt: "Mini-Logik: Wenn 1=2, 2=4, 3=6, dann 7=?",
    hint: "Doppelt.",
    answer: "14",
  },
  {
    title: "Level 20",
    prompt: "Final: Nimm HAPPYMC, ersetze M durch 13. Ergebnis?",
    hint: "Antwort ohne Leerzeichen.",
    answer: "happy13c",
  },
];

const startButton = document.querySelector("#start-button");
const submitButton = document.querySelector("#submit-button");
const answerInput = document.querySelector("#answer-input");
const feedback = document.querySelector("#feedback");
const levelTitle = document.querySelector("#level-title");
const levelPrompt = document.querySelector("#level-prompt");
const levelHint = document.querySelector("#level-hint");
const progressText = document.querySelector("#progress-text");
const progressFill = document.querySelector("#progress-fill");
const surprise = document.querySelector("#surprise");
const closeSurprise = document.querySelector("#close-surprise");

let currentLevel = 0;
let started = false;

function normalize(value) {
  return value.trim().toLowerCase();
}

function updateLevel() {
  const level = levels[currentLevel];
  levelTitle.textContent = level.title;
  levelPrompt.textContent = level.prompt;
  levelHint.textContent = `Hinweis: ${level.hint}`;
  progressText.textContent = `${currentLevel} / ${levels.length}`;
  progressFill.style.width = `${(currentLevel / levels.length) * 100}%`;
  feedback.textContent = "";
  feedback.classList.remove("error");
  answerInput.value = "";
  answerInput.focus();
}

function showSurprise() {
  progressText.textContent = `${levels.length} / ${levels.length}`;
  progressFill.style.width = "100%";
  surprise.classList.remove("hidden");
}

function checkAnswer() {
  if (!started) {
    return;
  }

  const guess = normalize(answerInput.value);
  const expected = normalize(levels[currentLevel].answer);

  if (!guess) {
    feedback.textContent = "Bitte erst eine Antwort eingeben.";
    feedback.classList.add("error");
    return;
  }

  if (guess === expected) {
    feedback.textContent = "Yes! Level geknackt.";
    feedback.classList.remove("error");
    currentLevel += 1;

    if (currentLevel >= levels.length) {
      showSurprise();
      return;
    }

    setTimeout(updateLevel, 600);
  } else {
    feedback.textContent = "Leider falsch – versuch's nochmal.";
    feedback.classList.add("error");
  }
}

startButton.addEventListener("click", () => {
  if (!started) {
    started = true;
    currentLevel = 0;
    updateLevel();
  }
});

submitButton.addEventListener("click", checkAnswer);
answerInput.addEventListener("keydown", (event) => {
  if (event.key === "Enter") {
    checkAnswer();
  }
});

closeSurprise.addEventListener("click", () => {
  surprise.classList.add("hidden");
});
