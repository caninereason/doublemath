/* =========================================================
   Learn Math & English — Main Script
   ========================================================= */

// ===== Storage Helper (handles file:// and blocked localStorage) =====
const Storage = {
  _fallback: {},

  set(key, value) {
    try {
      localStorage.setItem(key, JSON.stringify(value));
      // Verify write succeeded
      const check = localStorage.getItem(key);
      if (check === null) throw new Error("Write verification failed");
    } catch (e) {
      console.warn("localStorage unavailable, using in-memory fallback:", e);
      this._fallback[key] = JSON.stringify(value);
    }
  },

  get(key) {
    try {
      const val = localStorage.getItem(key);
      return val ? JSON.parse(val) : null;
    } catch (e) {
      console.warn("localStorage read failed, using fallback:", e);
      const val = this._fallback[key];
      return val ? JSON.parse(val) : null;
    }
  },

  remove(key) {
    try { localStorage.removeItem(key); } catch (e) { /* ignore */ }
    delete this._fallback[key];
  },

  isAvailable() {
    try {
      const t = "__storage_test__";
      localStorage.setItem(t, "1");
      const v = localStorage.getItem(t);
      localStorage.removeItem(t);
      return v === "1";
    } catch (e) {
      return false;
    }
  }
};

// ===== Question Bank =====
const questionBank = {
  math: {
    arithmetic: {
      title: "Basic Arithmetic",
      questions: [
        { q: "What is 12 + 8?", choices: ["18", "20", "22", "19"], answer: 1 },
        { q: "What is 45 - 17?", choices: ["28", "32", "27", "30"], answer: 0 },
        { q: "What is 6 × 7?", choices: ["36", "48", "42", "54"], answer: 2 },
        { q: "What is 56 ÷ 8?", choices: ["6", "8", "9", "7"], answer: 3 },
        { q: "What is 15 + 23?", choices: ["37", "38", "39", "36"], answer: 1 },
      ],
    },
    fractions: {
      title: "Fractions",
      questions: [
        { q: "What is 1/2 + 1/4?", choices: ["2/4", "3/4", "1/3", "2/6"], answer: 1 },
        { q: "Simplify the fraction 4/8.", choices: ["2/4", "1/2", "1/4", "3/4"], answer: 1 },
        { q: "What is 3/5 of 20?", choices: ["10", "12", "15", "8"], answer: 1 },
        { q: "Which fraction is larger: 2/3 or 3/5?", choices: ["2/3", "3/5", "They are equal", "Cannot tell"], answer: 0 },
        { q: "What is 7/8 - 3/8?", choices: ["4/8", "1/2", "4/16", "Both A and B"], answer: 3 },
      ],
    },
    geometry: {
      title: "Geometry",
      questions: [
        { q: "How many sides does a hexagon have?", choices: ["5", "6", "7", "8"], answer: 1 },
        { q: "What is the area of a rectangle with length 8 and width 5?", choices: ["13", "26", "40", "45"], answer: 2 },
        { q: "What is the sum of angles in a triangle?", choices: ["90°", "180°", "270°", "360°"], answer: 1 },
        { q: "A circle's diameter is 10. What is the radius?", choices: ["20", "10", "5", "15"], answer: 2 },
        { q: "How many faces does a cube have?", choices: ["4", "6", "8", "12"], answer: 1 },
      ],
    },
    algebra: {
      title: "Algebra",
      questions: [
        { q: "Solve for x: x + 5 = 12", choices: ["5", "6", "7", "8"], answer: 2 },
        { q: "Solve for x: 3x = 21", choices: ["6", "7", "8", "9"], answer: 1 },
        { q: "What is the value of 2(x + 3) when x = 4?", choices: ["10", "14", "12", "16"], answer: 1 },
        { q: "Simplify: 5a + 3a", choices: ["8a", "15a", "8", "53a"], answer: 0 },
        { q: "If y = 2x + 1, what is y when x = 3?", choices: ["5", "6", "7", "8"], answer: 2 },
      ],
    },
  },
  english: {
    grammar: {
      title: "Grammar",
      questions: [
        { q: 'Choose the correct verb tense: "She ___ to school every day."', choices: ["go", "goes", "going", "gone"], answer: 1 },
        { q: "Which sentence is correct?", choices: ["Him and I went.", "He and I went.", "Me and him went.", "I and he went."], answer: 1 },
        { q: 'Choose the correct form: "They have ___ their homework."', choices: ["did", "do", "done", "doing"], answer: 2 },
        { q: 'Which word is an adjective in: "The tall tree swayed."', choices: ["The", "tall", "tree", "swayed"], answer: 1 },
        { q: 'Choose the correct punctuation: "What time is it__"', choices: [".", "!", "?", ","], answer: 2 },
      ],
    },
    vocabulary: {
      title: "Vocabulary",
      questions: [
        { q: 'What does "enormous" mean?', choices: ["Tiny", "Very large", "Average", "Colorful"], answer: 1 },
        { q: 'Which word is a synonym of "happy"?', choices: ["Sad", "Angry", "Joyful", "Tired"], answer: 2 },
        { q: 'What is the opposite of "ancient"?', choices: ["Old", "Modern", "Broken", "Heavy"], answer: 1 },
        { q: 'What does "courage" mean?', choices: ["Fear", "Bravery", "Kindness", "Speed"], answer: 1 },
        { q: '"Benevolent" most closely means:', choices: ["Evil", "Lazy", "Kind and generous", "Smart"], answer: 2 },
      ],
    },
    reading: {
      title: "Reading Comprehension",
      questions: [
        { q: '"The cat sat on the warm mat and purred softly." What was the cat doing?', choices: ["Running", "Sleeping", "Purring on a mat", "Eating"], answer: 2 },
        { q: '"Tom felt nervous before his speech, but once he started, he felt confident." How did Tom feel at first?', choices: ["Confident", "Nervous", "Angry", "Excited"], answer: 1 },
        { q: '"Rain pattered on the window as Mia read her book by the fireplace." What is the weather like?', choices: ["Sunny", "Snowy", "Rainy", "Windy"], answer: 2 },
        { q: '"The early bird catches the worm." What does this proverb mean?', choices: ["Birds eat worms", "Wake up early to succeed", "Worms are fast", "Birds are smart"], answer: 1 },
        { q: '"After weeks of practice, Lily finally played the song without mistakes." What helped Lily?', choices: ["Luck", "Practice", "A new piano", "Her teacher"], answer: 1 },
      ],
    },
    writing: {
      title: "Writing Skills",
      questions: [
        { q: "Which is a complete sentence?", choices: ["Running fast.", "The dog.", "She runs every morning.", "Very quickly and."], answer: 2 },
        { q: "What should a paragraph start with?", choices: ["A concluding thought", "A topic sentence", "A random detail", "A question mark"], answer: 1 },
        { q: "Which transition word shows contrast?", choices: ["Also", "However", "Moreover", "And"], answer: 1 },
        { q: 'Choose the best opening for a story:', choices: ['"The end."', '"Once upon a time, in a land far away..."', '"In conclusion,"', '"Firstly, secondly."'], answer: 1 },
        { q: "What is the purpose of a conclusion paragraph?", choices: ["Introduce new ideas", "Summarize the main points", "Ask questions", "List vocabulary"], answer: 1 },
      ],
    },
  },
};

// ===== Encouraging Messages =====
const correctMessages = [
  "Great job! You nailed it! 🎉",
  "Awesome work! Keep it up! ⭐",
  "Fantastic! You're a star! 🌟",
  "Well done! That's correct! ✅",
  "Brilliant! You're on fire! 🔥",
];

const wrongMessages = [
  "Not quite — but keep trying! 💪",
  "Almost! Review and try the next one! 📖",
  "Don't give up! Learning takes practice! 🌱",
  "Good try! The correct answer is shown above. 👆",
  "Oops! But every mistake is a lesson! 🧠",
];

// ===== Navigation =====
function initNav() {
  const hamburger = document.querySelector(".hamburger");
  const navLinks = document.querySelector(".nav-links");
  if (!hamburger || !navLinks) return;

  hamburger.addEventListener("click", () => {
    hamburger.classList.toggle("open");
    navLinks.classList.toggle("open");
  });

  // Close menu on link click (mobile)
  navLinks.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      hamburger.classList.remove("open");
      navLinks.classList.remove("open");
    });
  });

  // Set active nav link
  const page = location.pathname.split("/").pop() || "index.html";
  navLinks.querySelectorAll("a").forEach((link) => {
    const href = link.getAttribute("href");
    if (href === page || (page === "" && href === "index.html")) {
      link.classList.add("active");
    }
  });
}

// ===== Quiz Engine =====
let quiz = {
  subject: "",
  topic: "",
  questions: [],
  current: 0,
  score: 0,
  answered: false,
  selected: -1,
};

function initQuiz() {
  const params = new URLSearchParams(window.location.search);
  quiz.subject = params.get("subject");
  quiz.topic = params.get("topic");

  const container = document.querySelector(".quiz-container");

  if (
    !quiz.subject ||
    !quiz.topic ||
    !questionBank[quiz.subject] ||
    !questionBank[quiz.subject][quiz.topic]
  ) {
    container.innerHTML =
      '<div class="empty-state"><span class="icon">❓</span><p>Topic not found. Please choose a topic from the subject pages.</p><a href="index.html" class="btn btn-blue">Go Home</a></div>';
    return;
  }

  const topicData = questionBank[quiz.subject][quiz.topic];
  quiz.questions = topicData.questions;
  quiz.current = 0;
  quiz.score = 0;
  quiz.answered = false;
  quiz.selected = -1;

  // Set header info
  document.getElementById("quiz-title").textContent = topicData.title;
  document.getElementById("quiz-subject").textContent =
    quiz.subject.charAt(0).toUpperCase() + quiz.subject.slice(1);

  // Warn if storage isn't available
  if (!Storage.isAvailable()) {
    console.warn("localStorage is not available — scores will not persist across pages. Use a local server for full functionality.");
  }

  renderQuestion();
}

function renderQuestion() {
  const q = quiz.questions[quiz.current];
  const total = quiz.questions.length;

  // Progress
  const pct = (quiz.current / total) * 100;
  document.getElementById("progress-fill").style.width = pct + "%";
  document.getElementById("progress-text").textContent = `Question ${quiz.current + 1} of ${total}`;

  // Scores
  document.getElementById("correct-count").textContent = quiz.score;
  document.getElementById("wrong-count").textContent = quiz.current - quiz.score;

  // Question
  document.getElementById("question-number").textContent = `Question ${quiz.current + 1}`;
  document.getElementById("question-text").textContent = q.q;

  // Choices
  const letters = ["A", "B", "C", "D"];
  const choicesEl = document.getElementById("choices");
  choicesEl.innerHTML = "";
  q.choices.forEach((text, i) => {
    const btn = document.createElement("button");
    btn.className = "choice-btn";
    btn.innerHTML = `<span class="letter">${letters[i]}</span><span>${text}</span>`;
    btn.addEventListener("click", () => selectChoice(i));
    choicesEl.appendChild(btn);
  });

  // Reset
  quiz.answered = false;
  quiz.selected = -1;
  document.getElementById("feedback").className = "feedback";
  document.getElementById("feedback").textContent = "";
  document.getElementById("btn-submit").style.display = "inline-block";
  document.getElementById("btn-next").style.display = "none";
}

function selectChoice(index) {
  if (quiz.answered) return;
  quiz.selected = index;
  document.querySelectorAll(".choice-btn").forEach((btn, i) => {
    btn.classList.toggle("selected", i === index);
  });
}

function submitAnswer() {
  if (quiz.selected === -1 || quiz.answered) return;

  quiz.answered = true;
  const q = quiz.questions[quiz.current];
  const isCorrect = quiz.selected === q.answer;

  if (isCorrect) quiz.score++;

  // Highlight choices
  document.querySelectorAll(".choice-btn").forEach((btn, i) => {
    btn.classList.remove("selected");
    if (i === q.answer) btn.classList.add("correct");
    else if (i === quiz.selected && !isCorrect) btn.classList.add("wrong");
  });

  // Feedback
  const fb = document.getElementById("feedback");
  if (isCorrect) {
    fb.className = "feedback show correct";
    fb.textContent = correctMessages[Math.floor(Math.random() * correctMessages.length)];
  } else {
    fb.className = "feedback show wrong";
    fb.textContent = wrongMessages[Math.floor(Math.random() * wrongMessages.length)];
  }

  // Update scores
  document.getElementById("correct-count").textContent = quiz.score;
  document.getElementById("wrong-count").textContent = quiz.current + 1 - quiz.score;

  // Toggle buttons
  document.getElementById("btn-submit").style.display = "none";
  document.getElementById("btn-next").style.display = "inline-block";
}

function nextQuestion() {
  quiz.current++;
  if (quiz.current >= quiz.questions.length) {
    showResults();
  } else {
    renderQuestion();
  }
}

function showResults() {
  const total = quiz.questions.length;
  const pct = Math.round((quiz.score / total) * 100);

  // Save score
  saveScore(quiz.subject, quiz.topic, quiz.score, total);

  // Progress bar to 100%
  document.getElementById("progress-fill").style.width = "100%";
  document.getElementById("progress-text").textContent = "Complete!";

  let icon, message;
  if (pct >= 80) {
    icon = "🏆";
    message = "Outstanding! You really know your stuff!";
  } else if (pct >= 60) {
    icon = "🌟";
    message = "Good work! A little more practice and you'll master this!";
  } else if (pct >= 40) {
    icon = "💪";
    message = "Nice effort! Keep practicing to improve!";
  } else {
    icon = "📚";
    message = "Don't worry — practice makes perfect! Try again!";
  }

  document.querySelector(".question-card").innerHTML = `
    <div class="results">
      <span class="icon">${icon}</span>
      <h2>Quiz Complete!</h2>
      <div class="score-big">${quiz.score} / ${total}</div>
      <p class="message">${message}</p>
      <div style="display:flex;gap:12px;justify-content:center;flex-wrap:wrap;">
        <a href="practice.html?subject=${quiz.subject}&topic=${quiz.topic}" class="btn btn-blue">Try Again</a>
        <a href="${quiz.subject}.html" class="btn btn-outline">More ${quiz.subject.charAt(0).toUpperCase() + quiz.subject.slice(1)} Topics</a>
        <a href="scores.html" class="btn btn-orange">View All Scores</a>
      </div>
    </div>
  `;
}

// ===== Score Management =====
function saveScore(subject, topic, score, total) {
  const scores = Storage.get("learnScores") || [];
  const topicData = questionBank[subject]?.[topic];
  scores.push({
    subject: subject.charAt(0).toUpperCase() + subject.slice(1),
    topic: topicData ? topicData.title : topic,
    score,
    total,
    percentage: Math.round((score / total) * 100),
    date: new Date().toLocaleDateString(),
    timestamp: Date.now(),
  });
  Storage.set("learnScores", scores);
}

function loadScores() {
  const scores = Storage.get("learnScores") || [];
  return scores.sort((a, b) => b.timestamp - a.timestamp);
}

function clearScores() {
  if (confirm("Are you sure you want to clear all scores?")) {
    Storage.remove("learnScores");
    renderScoresTable();
  }
}

function renderScoresTable() {
  const container = document.getElementById("scores-body");
  if (!container) return;

  const scores = loadScores();
  const tableWrap = document.querySelector(".scores-table-wrap");
  const emptyEl = document.getElementById("empty-scores");

  if (scores.length === 0) {
    if (tableWrap) tableWrap.style.display = "none";
    if (emptyEl) emptyEl.style.display = "block";
    return;
  }

  if (tableWrap) tableWrap.style.display = "block";
  if (emptyEl) emptyEl.style.display = "none";

  container.innerHTML = scores
    .map((s) => {
      let badgeClass = "low";
      if (s.percentage >= 80) badgeClass = "high";
      else if (s.percentage >= 50) badgeClass = "mid";

      return `<tr>
        <td>${s.date}</td>
        <td>${s.subject}</td>
        <td>${s.topic}</td>
        <td>${s.score} / ${s.total}</td>
        <td><span class="score-badge ${badgeClass}">${s.percentage}%</span></td>
      </tr>`;
    })
    .join("");
}

// ===== Page Init =====
document.addEventListener("DOMContentLoaded", () => {
  initNav();

  // Quiz page
  const quizTitle = document.getElementById("quiz-title");
  const btnSubmit = document.getElementById("btn-submit");
  const btnNext = document.getElementById("btn-next");

  if (quizTitle && btnSubmit && btnNext) {
    initQuiz();
    btnSubmit.addEventListener("click", submitAnswer);
    btnNext.addEventListener("click", nextQuestion);
  }

  // Scores page
  if (document.getElementById("scores-body")) {
    renderScoresTable();
  }
});
