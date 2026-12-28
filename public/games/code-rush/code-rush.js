/* =========================================================
   CODE RUSH — RPL5 Arcade mini-game
   Accurate clock, five levels, safe progression.
   ========================================================= */
(() => {
  if (!window.RPL5Arcade) return;

  window.RPL5Arcade.register("codeRush", (ctx) => {
    const { $, $$, showStage, readBest, saveBest, clearTimer, clearIntervalSafe, bumpSession, getSession, setCleanup } = ctx;
    showStage("codeRush");

    const scoreEl = $("#codeScore");
    const timeEl = $("#codeTime");
    const timeBottomEl = $("#codeTimeBottom");
    const bestEl = $("#codeBest");
    const levelEl = $("#codeLevel");
    const levelMeta = $("#codeLevelMeta");
    const levelBadge = $("#codeLevelBadge");
    const levelPicker = $("#codeLevelPicker");
    const intro = $("#codeIntro");
    const introTitle = $("#codeIntro > span");
    const introText = $("#codeIntro > small");
    const target = $("#codeTarget");
    const result = $("#codeResult");
    const resultTitle = $("#codeResultTitle");
    const finalScore = $("#codeFinalScore");
    const finalMeta = $("#codeFinalMeta");
    const startButton = $("#codeStart");
    const replayButton = $("#codeReplay");
    const nextLevelButton = $("#codeNextLevel");
    const arena = $("#codeArena");
    const comboEl = $("#codeCombo");
    const progressEl = $("#codeProgress span");
    const homeUnlocked = $("#codeHomeUnlocked");
    const homeBest = $("#codeHomeBest");

    const LEVELS = [
      { time: 45, radius: 50, streakStep: 4, required: 6,  label: "WARMUP",   goal: "6 precise hits" },
      { time: 42, radius: 47, streakStep: 4, required: 9,  label: "QUICK",    goal: "9 precise hits" },
      { time: 39, radius: 44, streakStep: 3, required: 12, label: "SHARP",    goal: "12 precise hits" },
      { time: 36, radius: 41, streakStep: 3, required: 15, label: "TIGHT",    goal: "15 precise hits" },
      { time: 33, radius: 38, streakStep: 2, required: 18, label: "OVERDRIVE",goal: "18 precise hits" }
    ];

    const COUNTDOWN = ["3", "2", "1", "GO"];
    const symbols = ["</>", "{ }", "[ ]", "R5", "01", "&&"];

    let selectedLevel = 0;
    let unlockedLevel = 1;
    let score = 0;
    let best = 0;
    let startAt = 0;
    let deadline = 0;
    let timer = null;
    let countdownTimer = null;
    let frame = null;
    let running = false;
    let countingDown = false;
    let streak = 0;
    let goalReached = false;
    let targetRadius = LEVELS[0].radius;
    let localSession = 0;

    const unlockKey = "rpl5-code-rush-unlocked";
    const bestKey = level => `rpl5-code-rush-best-l${level}`;

    const stopClock = () => {
      clearIntervalSafe(timer);
      clearTimer(countdownTimer);
      if (frame !== null) window.cancelAnimationFrame(frame);
      timer = null;
      countdownTimer = null;
      frame = null;
    };

    const loadProgress = () => {
      const stored = readBest(unlockKey);
      unlockedLevel = Math.max(1, Math.min(LEVELS.length, stored || 1));
      selectedLevel = Math.min(selectedLevel, unlockedLevel - 1);
      saveBest(unlockKey, unlockedLevel);
    };

    const loadLevelBest = () => {
      best = readBest(bestKey(selectedLevel + 1));
      bestEl.textContent = String(best);
      homeBest.textContent = String(readBest(bestKey(1)));
    };

    const renderPicker = () => {
      levelPicker.innerHTML = "";
      LEVELS.forEach((level, index) => {
        const button = document.createElement("button");
        const number = index + 1;
        const locked = number > unlockedLevel;
        button.type = "button";
        button.className = "level-chip";
        button.classList.toggle("is-active", index === selectedLevel);
        button.disabled = locked;
        button.setAttribute("aria-pressed", String(index === selectedLevel));
        button.textContent = String(number).padStart(2, "0");
        button.title = locked ? `Level ${number} terkunci` : `${level.label} / ${level.goal} / ${level.time}s`;
        if (locked) button.dataset.locked = "true";
        button.addEventListener("click", () => {
          if (locked || running || countingDown) return;
          selectedLevel = index;
          updateLevelUI();
          renderPicker();
          resetView();
        });
        levelPicker.appendChild(button);
      });
      homeUnlocked.textContent = `${unlockedLevel}/${LEVELS.length}`;
    };

    const formatSeconds = seconds => `${Math.max(0, seconds).toFixed(1)}s`;

    const renderClock = remaining => {
      const config = LEVELS[selectedLevel];
      const clamped = Math.max(0, Math.min(config.time, remaining));
      const display = formatSeconds(clamped);
      timeEl.textContent = display;
      if (timeBottomEl) timeBottomEl.textContent = display;
      progressEl.style.transform = `scaleX(${clamped / config.time})`;
      progressEl.parentElement?.classList.toggle("is-danger", clamped <= Math.min(6, config.time * 0.2));
      return clamped;
    };

    const updateLevelUI = () => {
      const config = LEVELS[selectedLevel];
      levelEl.textContent = String(selectedLevel + 1);
      levelMeta.textContent = `${selectedLevel + 1} / ${LEVELS.length}`;
      levelBadge.textContent = `LEVEL ${selectedLevel + 1} / ${config.label}`;
      startButton.textContent = `START LEVEL ${selectedLevel + 1}`;
      replayButton.textContent = `RETRY LEVEL ${selectedLevel + 1}`;
      nextLevelButton.hidden = selectedLevel + 1 >= LEVELS.length;
      nextLevelButton.textContent = `NEXT LEVEL ${selectedLevel + 2}`;
      finalMeta.textContent = `GOAL ${config.required} HITS / LEVEL ${selectedLevel + 1}`;
      renderClock(config.time);
      loadLevelBest();
    };

    const updateCombo = () => {
      comboEl.innerHTML = goalReached
        ? `GOAL <b>REACHED</b> / STREAK x${streak}`
        : `STREAK <b>x${streak}</b>`;
      comboEl.classList.toggle("is-hot", streak >= 5 || goalReached);
    };

    const resetView = () => {
      const config = LEVELS[selectedLevel];
      stopClock();
      running = false;
      countingDown = false;
      score = 0;
      streak = 0;
      goalReached = false;
      targetRadius = config.radius;
      scoreEl.textContent = "0";
      updateCombo();
      renderClock(config.time);
      target.hidden = true;
      result.hidden = true;
      intro.hidden = false;
      introTitle.textContent = `LEVEL ${selectedLevel + 1}`;
      introText.textContent = `${config.goal}. ${config.time} seconds on the clock. Countdown is not included.`;
      startButton.hidden = false;
      startButton.disabled = false;
    };

    const moveTarget = () => {
      if (!running || localSession !== getSession()) return;
      const width = arena.clientWidth;
      const height = arena.clientHeight;
      const side = targetRadius * 2;
      const padX = Math.max(22, targetRadius + 16);
      const top = 86 + targetRadius;
      const bottom = 58 + targetRadius;
      const minX = padX;
      const maxX = Math.max(minX, width - padX);
      const minY = Math.min(top, Math.max(targetRadius + 30, height / 2));
      const maxY = Math.max(minY, height - bottom);
      const x = minX + Math.random() * Math.max(0, maxX - minX);
      const y = minY + Math.random() * Math.max(0, maxY - minY);

      target.style.left = `${x}px`;
      target.style.top = `${y}px`;
      target.style.width = `${side}px`;
      target.style.height = `${side}px`;
      target.textContent = symbols[Math.floor(Math.random() * symbols.length)];
      target.hidden = false;
      target.classList.remove("pop");
      void target.offsetWidth;
      target.classList.add("pop");
    };

    const unlockNext = () => {
      const nextLevelNumber = selectedLevel + 2;
      if (nextLevelNumber > LEVELS.length) return false;

      if (unlockedLevel < nextLevelNumber) {
        unlockedLevel = nextLevelNumber;
        saveBest(unlockKey, unlockedLevel);
      }

      renderPicker();
      return unlockedLevel >= nextLevelNumber;
    };

    const finish = cleared => {
      if (!running || localSession !== getSession()) return;
      const config = LEVELS[selectedLevel];
      running = false;
      countingDown = false;
      stopClock();
      target.hidden = true;
      startButton.hidden = true;
      result.hidden = false;

      if (!cleared) renderClock(0);

      finalScore.textContent = String(score);
      resultTitle.textContent = cleared ? `LEVEL ${selectedLevel + 1} COMPLETE` : `LEVEL ${selectedLevel + 1} FAILED`;
      finalMeta.textContent = cleared
        ? `TIME UP / GOAL ${config.required} HITS REACHED / NEXT LEVEL UNLOCKED`
        : `TIME UP / GOAL ${config.required} HITS / ${score} HITS / RETRY TO CLEAR`;

      if (score > best) {
        best = score;
        saveBest(bestKey(selectedLevel + 1), score);
        bestEl.textContent = String(best);
      }
      homeBest.textContent = String(readBest(bestKey(1)));

      if (cleared) {
        const didUnlock = unlockNext();
        nextLevelButton.hidden = !didUnlock || selectedLevel + 1 >= LEVELS.length;
        if (!nextLevelButton.hidden) nextLevelButton.textContent = `NEXT LEVEL ${selectedLevel + 2}`;
      } else {
        nextLevelButton.hidden = true;
      }
    };

    const tick = now => {
      if (!running || localSession !== getSession()) return;
      const remaining = deadline - now;
      const clamped = renderClock(remaining / 1000);
      if (remaining <= 0 || clamped <= 0) {
        finish(score >= LEVELS[selectedLevel].required);
        return;
      }
      frame = window.requestAnimationFrame(tick);
    };

    const beginLive = () => {
      if (localSession !== getSession()) return;
      const config = LEVELS[selectedLevel];
      score = 0;
      streak = 0;
      goalReached = false;
      targetRadius = config.radius;
      startAt = performance.now();
      deadline = startAt + config.time * 1000;
      running = true;
      countingDown = false;
      intro.hidden = true;
      result.hidden = true;
      startButton.hidden = true;
      scoreEl.textContent = "0";
      updateCombo();
      renderClock(config.time);
      moveTarget();
      frame = window.requestAnimationFrame(tick);
    };

    const begin = () => {
      if (running || countingDown || localSession !== getSession()) return;
      stopClock();
      countingDown = true;
      running = false;
      result.hidden = true;
      target.hidden = true;
      startButton.disabled = true;
      startButton.hidden = true;
      intro.hidden = false;
      const config = LEVELS[selectedLevel];
      let index = 0;

      const countdownTick = () => {
        if (localSession !== getSession()) return;
        const text = COUNTDOWN[index++];
        if (text === undefined) {
          countdownTimer = null;
          beginLive();
          return;
        }
        introTitle.textContent = text;
        introText.textContent = text === "GO" ? `${config.label} / ${config.time}s live timer / ${config.required} hits required.` : "Prepare your next click.";
        countdownTimer = window.setTimeout(countdownTick, text === "GO" ? 320 : 520);
      };
      countdownTick();
    };

    const hit = event => {
      event.preventDefault();
      if (!running || localSession !== getSession()) return;
      if (performance.now() >= deadline) {
        finish(score >= LEVELS[selectedLevel].required);
        return;
      }
      const config = LEVELS[selectedLevel];
      score += 1;
      streak += 1;
      if (streak % config.streakStep === 0) targetRadius = Math.max(26, targetRadius - 2);
      scoreEl.textContent = String(score);
      if (!goalReached && score >= config.required) {
        goalReached = true;
        levelBadge.textContent = `LEVEL ${selectedLevel + 1} / GOAL REACHED`;
      }
      updateCombo();
      moveTarget();
    };

    loadProgress();
    localSession = bumpSession();
    updateLevelUI();
    renderPicker();
    resetView();

    const goNextLevel = () => {
      const nextIndex = selectedLevel + 1;
      if (nextIndex >= unlockedLevel || nextIndex >= LEVELS.length) return;
      selectedLevel = nextIndex;
      updateLevelUI();
      renderPicker();
      resetView();
      begin();
    };

    startButton.onclick = begin;
    replayButton.onclick = begin;
    nextLevelButton.onclick = goNextLevel;
    target.onclick = hit;

    const handleResize = () => {
      if (running && localSession === getSession()) moveTarget();
    };
    window.addEventListener("resize", handleResize, { passive: true });

    setCleanup(() => {
      running = false;
      countingDown = false;
      stopClock();
      startButton.disabled = false;
      replayButton.disabled = false;
      nextLevelButton.disabled = false;
      nextLevelButton.onclick = null;
      target.onclick = null;
      window.removeEventListener("resize", handleResize);
    });
  });
})();
