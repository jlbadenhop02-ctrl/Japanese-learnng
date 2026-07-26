// 日本語を学ぼう – App-Logik: Navigation, Kana/Vokabel/Phrasen-Rendering,
// Sprachausgabe, Lernfortschritt (localStorage) und Multiple-Choice-Quiz.
(function () {
  const STORAGE_KEY = "nihongo-app-progress-v1";
  const progress = loadProgress();

  function loadProgress() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) return JSON.parse(raw);
    } catch (e) {
      /* localStorage nicht verfügbar oder Daten beschädigt */
    }
    return { hiragana: [], katakana: [], vokabeln: [], phrasen: [] };
  }

  function saveProgress() {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
  }

  function isLearned(section, id) {
    return progress[section].includes(id);
  }

  function toggleLearned(section, id) {
    const idx = progress[section].indexOf(id);
    if (idx === -1) progress[section].push(id);
    else progress[section].splice(idx, 1);
    saveProgress();
    updateProgressUI();
  }

  function speak(text) {
    if (!("speechSynthesis" in window)) return;
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = "ja-JP";
    utterance.rate = 0.9;
    window.speechSynthesis.speak(utterance);
  }

  function shuffle(arr) {
    const a = arr.slice();
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  }

  // ---------- Tab-Navigation ----------
  function initTabs() {
    const buttons = document.querySelectorAll(".tab-btn");
    buttons.forEach((btn) => {
      btn.addEventListener("click", () => {
        buttons.forEach((b) => {
          b.classList.remove("active");
          b.setAttribute("aria-selected", "false");
        });
        btn.classList.add("active");
        btn.setAttribute("aria-selected", "true");
        document.querySelectorAll(".tab-panel").forEach((p) => p.classList.remove("active"));
        document.getElementById(btn.dataset.tab).classList.add("active");
      });
    });
  }

  // ---------- Kana ----------
  const KANA_GROUP_TITLES = {
    seion: "Grundzeichen (Seion)",
    dakuon: "Dakuten & Handakuten",
    yoon: "Kombinationen (Yōon)",
    extra: "Erweiterte Katakana (Lehnwörter)",
  };

  function renderKana(containerId, data, sectionKey) {
    const container = document.getElementById(containerId);
    const groups = {};
    data.forEach((item) => {
      (groups[item.group] = groups[item.group] || []).push(item);
    });
    container.innerHTML = "";
    Object.keys(groups).forEach((groupKey) => {
      const wrap = document.createElement("div");
      wrap.className = "kana-group";
      const h3 = document.createElement("h3");
      h3.textContent = KANA_GROUP_TITLES[groupKey] || groupKey;
      wrap.appendChild(h3);

      const grid = document.createElement("div");
      grid.className = "kana-grid";
      groups[groupKey].forEach((item) => {
        const id = item.romaji + "-" + item.kana;
        const tile = document.createElement("button");
        tile.type = "button";
        tile.className = "kana-tile" + (isLearned(sectionKey, id) ? " learned" : "");
        tile.innerHTML = `<span class="kana-char">${item.kana}</span><span class="kana-romaji">${item.romaji}</span>`;
        tile.addEventListener("click", () => {
          speak(item.kana);
          toggleLearned(sectionKey, id);
          tile.classList.toggle("learned");
        });
        grid.appendChild(tile);
      });
      wrap.appendChild(grid);
      container.appendChild(wrap);
    });
  }

  // ---------- Filter-Pills (gemeinsam für Vokabeln & Phrasen) ----------
  function makeFilterPill(label, value, active, onClick) {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "filter-pill" + (active ? " active" : "");
    btn.textContent = label;
    btn.addEventListener("click", () => onClick(value));
    return btn;
  }

  // ---------- Vokabeln ----------
  let vocabFilter = "all";

  function renderVocabFilters() {
    const container = document.getElementById("vocab-filters");
    container.innerHTML = "";
    const onSelect = (val) => {
      vocabFilter = val;
      renderVocabFilters();
      renderVocabGrid();
    };
    container.appendChild(makeFilterPill("Alle", "all", vocabFilter === "all", onSelect));
    Object.keys(VOCAB_CATEGORIES).forEach((key) => {
      container.appendChild(makeFilterPill(VOCAB_CATEGORIES[key], key, vocabFilter === key, onSelect));
    });
  }

  function renderVocabGrid() {
    const grid = document.getElementById("vocab-grid");
    grid.innerHTML = "";
    const items = vocabFilter === "all" ? VOCAB : VOCAB.filter((v) => v.cat === vocabFilter);
    items.forEach((item) => {
      const id = item.romaji;
      const learned = isLearned("vokabeln", id);
      const card = document.createElement("div");
      card.className = "flip-card";
      card.innerHTML = `
        <div class="card-actions">
          <button class="icon-btn audio-btn" title="Anhören">🔊</button>
          <button class="icon-btn learn-btn ${learned ? "learned" : ""}" title="Als gelernt markieren">✓</button>
        </div>
        <div class="flip-inner">
          <div class="flip-face front">
            <span class="jp">${item.jp}</span>
            <span class="reading">${item.reading}</span>
            <span class="romaji">${item.romaji}</span>
          </div>
          <div class="flip-face back">
            <span class="de">${item.de}</span>
          </div>
        </div>`;
      card.addEventListener("click", (e) => {
        if (e.target.closest(".icon-btn")) return;
        card.classList.toggle("flipped");
      });
      card.querySelector(".audio-btn").addEventListener("click", (e) => {
        e.stopPropagation();
        speak(item.jp);
      });
      card.querySelector(".learn-btn").addEventListener("click", (e) => {
        e.stopPropagation();
        toggleLearned("vokabeln", id);
        e.currentTarget.classList.toggle("learned");
      });
      grid.appendChild(card);
    });
  }

  // ---------- Phrasen ----------
  let phraseFilter = "all";

  function renderPhraseFilters() {
    const container = document.getElementById("phrase-filters");
    container.innerHTML = "";
    const onSelect = (val) => {
      phraseFilter = val;
      renderPhraseFilters();
      renderPhraseList();
    };
    container.appendChild(makeFilterPill("Alle", "all", phraseFilter === "all", onSelect));
    Object.keys(PHRASE_CATEGORIES).forEach((key) => {
      container.appendChild(makeFilterPill(PHRASE_CATEGORIES[key], key, phraseFilter === key, onSelect));
    });
  }

  function renderPhraseList() {
    const list = document.getElementById("phrase-list");
    list.innerHTML = "";
    const catKeys = phraseFilter === "all" ? Object.keys(PHRASE_CATEGORIES) : [phraseFilter];
    catKeys.forEach((catKey) => {
      const items = PHRASES.filter((p) => p.cat === catKey);
      if (!items.length) return;
      const group = document.createElement("div");
      group.className = "phrase-group";
      const h3 = document.createElement("h3");
      h3.textContent = PHRASE_CATEGORIES[catKey];
      group.appendChild(h3);
      items.forEach((item) => {
        const id = item.romaji;
        const learned = isLearned("phrasen", id);
        const card = document.createElement("div");
        card.className = "phrase-card";
        card.innerHTML = `
          <div class="phrase-main">
            <div class="phrase-jp">${item.jp}</div>
            <div class="phrase-romaji">${item.romaji}</div>
            <div class="phrase-de">${item.de}</div>
          </div>
          <div class="actions">
            <button class="icon-btn audio-btn" title="Anhören">🔊</button>
            <button class="icon-btn learn-btn ${learned ? "learned" : ""}" title="Als gelernt markieren">✓</button>
          </div>`;
        card.querySelector(".audio-btn").addEventListener("click", () => speak(item.jp));
        card.querySelector(".learn-btn").addEventListener("click", (e) => {
          toggleLearned("phrasen", id);
          e.currentTarget.classList.toggle("learned");
        });
        group.appendChild(card);
      });
      list.appendChild(group);
    });
  }

  // ---------- Fortschritts-Dashboard ----------
  function updateProgressUI() {
    setProgress("hiragana", progress.hiragana.length, HIRAGANA.length);
    setProgress("katakana", progress.katakana.length, KATAKANA.length);
    setProgress("vokabeln", progress.vokabeln.length, VOCAB.length);
    setProgress("phrasen", progress.phrasen.length, PHRASES.length);
  }

  function setProgress(key, done, total) {
    const pct = total ? Math.round((done / total) * 100) : 0;
    const fill = document.getElementById("progress-" + key);
    const label = document.getElementById("progress-" + key + "-label");
    if (fill) fill.style.width = pct + "%";
    if (label) label.textContent = `${done} / ${total} gelernt (${pct}%)`;
  }

  // ---------- Quiz ----------
  const modal = document.getElementById("quiz-modal");
  const quizBody = document.getElementById("quiz-body");

  function openModal() {
    modal.classList.remove("hidden");
  }
  function closeModal() {
    modal.classList.add("hidden");
    if ("speechSynthesis" in window) window.speechSynthesis.cancel();
  }
  document.querySelectorAll("[data-close-modal]").forEach((el) => el.addEventListener("click", closeModal));

  function questionFor(sectionKey, item) {
    if (sectionKey === "hiragana" || sectionKey === "katakana") {
      return { main: item.kana, sub: "", answer: item.romaji };
    }
    if (sectionKey === "vokabeln") {
      return { main: item.jp, sub: item.reading, answer: item.de };
    }
    return { main: item.jp, sub: "", answer: item.de };
  }

  function startQuiz(sectionKey) {
    const pool = { hiragana: HIRAGANA, katakana: KATAKANA, vokabeln: VOCAB, phrasen: PHRASES }[sectionKey];
    const questionCount = Math.min(10, pool.length);
    const questionItems = shuffle(pool).slice(0, questionCount);
    let current = 0;
    let score = 0;

    function renderQuestion() {
      if (current >= questionItems.length) {
        renderResult();
        return;
      }
      const item = questionItems[current];
      const q = questionFor(sectionKey, item);
      const wrongAnswers = shuffle(
        pool.filter((p) => questionFor(sectionKey, p).answer !== q.answer)
      )
        .slice(0, 3)
        .map((p) => questionFor(sectionKey, p).answer);
      const options = shuffle([q.answer, ...wrongAnswers]);

      quizBody.innerHTML = `
        <p class="quiz-progress">Frage ${current + 1} / ${questionItems.length} — Punkte: ${score}</p>
        <div class="quiz-question">${q.main}${q.sub ? `<div class="quiz-sub">${q.sub}</div>` : ""}</div>
        <div class="quiz-options"></div>`;

      const optionsContainer = quizBody.querySelector(".quiz-options");
      options.forEach((opt) => {
        const btn = document.createElement("button");
        btn.className = "quiz-option";
        btn.textContent = opt;
        btn.addEventListener("click", () => {
          const buttons = optionsContainer.querySelectorAll(".quiz-option");
          buttons.forEach((b) => (b.disabled = true));
          if (opt === q.answer) {
            btn.classList.add("correct");
            score++;
          } else {
            btn.classList.add("wrong");
            buttons.forEach((b) => {
              if (b.textContent === q.answer) b.classList.add("correct");
            });
          }
          setTimeout(() => {
            current++;
            renderQuestion();
          }, 900);
        });
        optionsContainer.appendChild(btn);
      });
    }

    function renderResult() {
      const pct = Math.round((score / questionItems.length) * 100);
      quizBody.innerHTML = `
        <div class="quiz-result">
          <p>結果 Ergebnis</p>
          <div class="score">${score} / ${questionItems.length}</div>
          <p>${pct}% richtig</p>
          <button type="button" class="primary" id="quiz-restart">Nochmal 🔁</button>
        </div>`;
      document.getElementById("quiz-restart").addEventListener("click", () => startQuiz(sectionKey));
    }

    openModal();
    renderQuestion();
  }

  document.querySelectorAll(".quiz-btn").forEach((btn) => {
    btn.addEventListener("click", () => startQuiz(btn.dataset.quiz));
  });

  // ---------- Init ----------
  initTabs();
  renderKana("hiragana-container", HIRAGANA, "hiragana");
  renderKana("katakana-container", KATAKANA, "katakana");
  renderVocabFilters();
  renderVocabGrid();
  renderPhraseFilters();
  renderPhraseList();
  updateProgressUI();
})();
