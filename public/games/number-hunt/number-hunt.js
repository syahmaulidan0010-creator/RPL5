/* =========================================================
   NUMBER HUNT — RPL5 Arcade mini-game
   Accurate clock, five levels, safe progression.
   ========================================================= */
(() => {
  if (!window.RPL5Arcade) return;

  window.RPL5Arcade.register("numberHunt", (ctx) => {
    const { $, showStage, readBest, saveBest, bumpSession, getSession, setCleanup } = ctx;
    showStage("numberHunt");

    const board = $("#numberBoard");
    const timeEl = $("#huntTime");
    const nextEl = $("#huntNext");
    const timeBottomEl = $("#huntTimeBottom");
    const bestEl = $("#huntBest");
    const levelEl = $("#huntLevel");
    const levelMeta = $("#huntLevelMeta");
    const levelBadge = $("#huntLevelBadge");
    const levelPicker = $("#huntLevelPicker");
    const result = $("#huntResult");
    const resultTitle = $("#huntResultTitle");
    const finalTime = $("#huntFinalTime");
    const finalMeta = $("#huntFinalMeta");
    const replay = $("#huntReplay");
    const startButton = $("#huntStart");
    const intro = $("#huntIntro");
    const introText = $("#huntIntroText");
    const nextLevelButton = $("#huntNextLevel");
    const progressEl = $("#huntProgress span");
    const readout = $("#huntReadout");
    const homeUnlocked = $("#huntHomeUnlocked");
    const homeBest = $("#huntHomeBest");

    const LEVELS = [
      { total: 10, time: 45, columns: 5, label: "WARMUP" },
      { total: 13, time: 42, columns: 5, label: "FLOW" },
      { total: 16, time: 39, columns: 4, label: "SHARP" },
      { total: 19, time: 36, columns: 5, label: "TIGHT" },
      { total: 22, time: 33, columns: 6, label: "OVERDRIVE" }
    ];

    let selectedLevel = 0;
    let unlockedLevel = 1;
    let next = 1;
    let round = 1;
    let completedRounds = 0;
    let startAt = 0;
    let deadline = 0;
    let frame = null;
    let running = false;
    let finished = false;
    let best = 0;
    let localSession = 0;

    const bestKey = level => `rpl5-number-hunt-best-l${level}`;
    const unlockKey = "rpl5-number-hunt-unlocked";

    const stopClock = () => {
      if (frame !== null && typeof window.cancelAnimationFrame === "function") window.cancelAnimationFrame(frame);
      frame = null;
    };

    const loadProgress = () => {
      unlockedLevel = Math.max(1, Math.min(LEVELS.length, readBest(unlockKey) || 1));
      selectedLevel = Math.min(selectedLevel, unlockedLevel - 1);
      saveBest(unlockKey, unlockedLevel);
    };

    const loadBest = () => {
      best = readBest(bestKey(selectedLevel + 1));
      bestEl.textContent = best ? `${(best / 1000).toFixed(1)}s` : "--";
      homeBest.textContent = best ? `${(best / 1000).toFixed(1)}s` : "--";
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
        button.title = locked ? `Level ${number} terkunci` : `${level.total} angka / ${level.time}s`;
        if (locked) button.dataset.locked = "true";
        button.addEventListener("click", () => {
          if (locked || running) return;
          selectedLevel = index;
          renderPicker();
          updateLevelUI();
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
      levelBadge.dataset.columns = String(config.columns);
      levelMeta.title = `${config.total} angka / ${config.time} detik`;
      startButton.textContent = `START LEVEL ${selectedLevel + 1}`;
      replay.textContent = `RETRY LEVEL ${selectedLevel + 1}`;
      nextLevelButton.hidden = selectedLevel + 1 >= LEVELS.length;
      nextLevelButton.textContent = `NEXT LEVEL ${selectedLevel + 2}`;
      finalMeta.textContent = `FINISH TIME / LEVEL ${selectedLevel + 1}`;
      renderClock(config.time);
      loadBest();
    };

    const shuffle = values => {
      const arr = values.slice();
      for (let i = arr.length - 1; i > 0; i -= 1) {
        const j = Math.floor(Math.random() * (i + 1));
        [arr[i], arr[j]] = [arr[j], arr[i]];
      }
      return arr;
    };

    const finish = success => {
      if (!running || finished || localSession !== getSession()) return;
      const config = LEVELS[selectedLevel];
      finished = true;
      running = false;
      stopClock();
      board.setAttribute("aria-hidden", "true");
      board.querySelectorAll(".number-tile").forEach(tile => { tile.disabled = true; });
      result.hidden = false;
      intro.hidden = true;
      startButton.hidden = true;
      readout.innerHTML = `TIME UP / ${completedRounds} SEQUENCE${completedRounds === 1 ? "" : "S"} COMPLETED`;

      if (!success) {
        renderClock(0);
        finalTime.textContent = "TIME OUT";
        resultTitle.textContent = `LEVEL ${selectedLevel + 1} FAILED`;
        finalMeta.textContent = `FINISH TIME / LEVEL ${selectedLevel + 1} / RETRY TO CLEAR`;
        nextLevelButton.hidden = true;
        return;
      }

      const elapsed = Math.max(0, performance.now() - startAt);
      const seconds = elapsed / 1000;
      finalTime.textContent = `${seconds.toFixed(1)}s`;
      resultTitle.textContent = `LEVEL ${selectedLevel + 1} COMPLETE`;
      finalMeta.textContent = `TIME UP / ${completedRounds} SEQUENCE${completedRounds === 1 ? "" : "S"} COMPLETED / NEXT LEVEL UNLOCKED`;

      if (!best || elapsed < best) {
        best = Math.round(elapsed);
        saveBest(bestKey(selectedLevel + 1), best);
        bestEl.textContent = `${seconds.toFixed(1)}s`;
      }
      homeBest.textContent = best ? `${(best / 1000).toFixed(1)}s` : "--";
      const didUnlock = unlockNext();
      nextLevelButton.hidden = !didUnlock || selectedLevel + 1 >= LEVELS.length;
      if (!nextLevelButton.hidden) nextLevelButton.textContent = `NEXT LEVEL ${selectedLevel + 2}`;
      renderClock(Math.max(0, config.time - elapsed / 1000));
    };

    const updateClock = now => {
      if (!running || finished || localSession !== getSession()) return;
      const remainingMs = deadline - now;
      const remaining = renderClock(remainingMs / 1000);
      if (remainingMs <= 0) {
        finish(completedRounds > 0);
        return;
      }
      frame = window.requestAnimationFrame(updateClock);
    };

    const highlightNext = () => {
      board.querySelectorAll(".number-tile.next").forEach(tile => tile.classList.remove("next"));
      const config = LEVELS[selectedLevel];
      if (next > config.total) return;
      board.querySelector(`[data-number="${next}"]`)?.classList.add("next");
      readout.innerHTML = `NEXT <b>${next}</b>`;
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

    const renderBoard = () => {
      if (!running || finished || localSession !== getSession()) return;
      const config = LEVELS[selectedLevel];
      next = 1;
      board.innerHTML = "";
      board.style.setProperty("--hunt-columns", String(config.columns));
      board.removeAttribute("aria-hidden");
      readout.innerHTML = round > 1
        ? `ROUND <b>${round}</b> / NEXT <b>1</b>`
        : "NEXT <b>1</b>";

      shuffle(Array.from({ length: config.total }, (_, i) => i + 1)).forEach(number => {
        const tile = document.createElement("button");
        tile.className = "number-tile";
        tile.type = "button";
        tile.textContent = String(number);
        tile.dataset.number = String(number);
        tile.setAttribute("aria-label", `Angka ${number}`);
        tile.addEventListener("click", event => {
          event.preventDefault();
          if (!running || finished || localSession !== getSession()) return;
          if (performance.now() >= deadline) {
            finish(completedRounds > 0);
            return;
          }

          if (number !== next) {
            tile.classList.remove("wrong");
            void tile.offsetWidth;
            tile.classList.add("wrong");
            return;
          }

          tile.classList.add("done");
          tile.disabled = true;
          next += 1;
          nextEl.textContent = next <= config.total ? String(next) : "DONE";
          if (next > config.total) {
            completedRounds += 1;
            round += 1;
            levelBadge.textContent = `LEVEL ${selectedLevel + 1} / ${completedRounds} SEQUENCE${completedRounds > 1 ? "S" : ""}`;
            window.setTimeout(() => {
              if (running && !finished && localSession === getSession() && performance.now() < deadline) {
                renderBoard();
              }
            }, 180);
            return;
          }
          highlightNext();
        });
        board.appendChild(tile);
      });
      highlightNext();
    };

    const build = () => {
      if (localSession !== getSession()) return;
      const config = LEVELS[selectedLevel];
      stopClock();
      next = 1;
      round = 1;
      completedRounds = 0;
      running = true;
      finished = false;
      result.hidden = true;
      intro.hidden = true;
      startButton.hidden = true;
      board.removeAttribute("aria-hidden");
      levelBadge.textContent = `LEVEL ${selectedLevel + 1} / ${config.label}`;
      startAt = performance.now();
      deadline = startAt + config.time * 1000;
      renderClock(config.time);
      renderBoard();
      frame = window.requestAnimationFrame(updateClock);
    };

    const resetView = () => {
      const config = LEVELS[selectedLevel];
      next = 1;
      round = 1;
      completedRounds = 0;
      running = false;
      finished = false;
      stopClock();
      result.hidden = true;
      intro.hidden = false;
      startButton.hidden = false;
      board.setAttribute("aria-hidden", "true");
      board.innerHTML = "";
      board.style.setProperty("--hunt-columns", String(config.columns));
      nextEl.textContent = "1";
      readout.innerHTML = "NEXT <b>1</b>";
      renderClock(config.time);
      introText.textContent = `${config.total} numbers / ${config.time} seconds on the live clock.`;
      finalTime.textContent = "0.0s";
      levelBadge.textContent = `LEVEL ${selectedLevel + 1} / ${config.label}`;
      startButton.textContent = `START LEVEL ${selectedLevel + 1}`;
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
      build();
    };

    startButton.onclick = build;
    replay.onclick = build;
    nextLevelButton.onclick = goNextLevel;

    setCleanup(() => {
      running = false;
      finished = true;
      stopClock();
      startButton.onclick = null;
      replay.onclick = null;
      nextLevelButton.onclick = null;
      nextLevelButton.disabled = false;
      board.querySelectorAll(".number-tile").forEach(tile => { tile.disabled = true; });
    });
  });
})();
