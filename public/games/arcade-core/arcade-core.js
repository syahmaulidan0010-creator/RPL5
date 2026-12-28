/* =========================================================
   RPL5 ARCADE — CORE ENGINE
   ========================================================= */
window.RPL5Arcade = (() => {
  const egg = document.getElementById("rplEasterEgg");
  const overlay = document.getElementById("gameOverlay");
  const close = document.getElementById("gameClose");
  const dashboard = document.getElementById("gameDashboard");

  const games = {};
  const api = {
    register(name, factory) {
      if (typeof name === "string" && typeof factory === "function") games[name] = factory;
    }
  };

  if (!egg || !overlay || !close || !dashboard) return api;

  const $ = (selector, scope = document) => scope.querySelector(selector);
  const $$ = (selector, scope = document) => [...scope.querySelectorAll(selector)];

  let clicks = 0;
  let clickTimer = null;
  let activeCleanup = null;
  let sessionToken = 0;

  const clearTimer = timer => {
    if (timer) window.clearTimeout(timer);
  };
  const clearIntervalSafe = timer => {
    if (timer) window.clearInterval(timer);
  };

  const saveBest = (key, value) => {
    try {
      localStorage.setItem(key, String(value));
    } catch (_) {}
  };

  const readBest = key => {
    try {
      const value = Number(localStorage.getItem(key));
      return Number.isFinite(value) && value > 0 ? value : 0;
    } catch (_) {
      return 0;
    }
  };

  const resetEggClicks = () => {
    clicks = 0;
    clearTimer(clickTimer);
    clickTimer = null;
    egg.classList.remove("is-charging");
  };

  function stopActiveGame() {
    sessionToken += 1;
    if (typeof activeCleanup === "function") {
      try { activeCleanup(); } catch (_) {}
    }
    activeCleanup = null;
  }

  const syncHomeStats = () => {
    const codeUnlocked = Math.max(1, Math.min(5, readBest("rpl5-code-rush-unlocked") || 1));
    const huntUnlocked = Math.max(1, Math.min(5, readBest("rpl5-number-hunt-unlocked") || 1));
    const codeHomeUnlocked = $("#codeHomeUnlocked", overlay);
    const huntHomeUnlocked = $("#huntHomeUnlocked", overlay);
    const codeHomeBest = $("#codeHomeBest", overlay);
    const huntHomeBest = $("#huntHomeBest", overlay);

    if (codeHomeUnlocked) codeHomeUnlocked.textContent = `${codeUnlocked}/5`;
    if (huntHomeUnlocked) huntHomeUnlocked.textContent = `${huntUnlocked}/5`;
    if (codeHomeBest) codeHomeBest.textContent = String(readBest("rpl5-code-rush-best-l1"));

    const huntBest = readBest("rpl5-number-hunt-best-l1");
    if (huntHomeBest) huntHomeBest.textContent = huntBest ? `${(huntBest / 1000).toFixed(1)}s` : "--";
  };

  const showHome = () => {
    const home = $("#gameHome", overlay);
    if (home) home.hidden = false;
    syncHomeStats();
    $$(".game-stage", overlay).forEach(stage => {
      stage.classList.remove("active");
      stage.hidden = true;
    });
  };

  const openArcade = () => {
    resetEggClicks();
    stopActiveGame();
    showHome();
    overlay.classList.add("open");
    overlay.setAttribute("aria-hidden", "false");
    document.body.classList.add("no-scroll");
    dashboard.scrollTop = 0;
    window.setTimeout(() => close.focus(), 50);
  };

  const closeArcade = () => {
    resetEggClicks();
    stopActiveGame();
    overlay.classList.remove("open");
    overlay.setAttribute("aria-hidden", "true");
    document.body.classList.remove("no-scroll");
    showHome();
  };

  const showStage = id => {
    stopActiveGame();
    const home = $("#gameHome", overlay);
    if (home) home.hidden = true;
    $$(".game-stage", overlay).forEach(stage => {
      const active = stage.id === id;
      stage.classList.toggle("active", active);
      stage.hidden = !active;
    });
  };

  const isInsideEasterEgg = (clientX, clientY) => {
    const rect = egg.getBoundingClientRect();
    const padding = 12;
    return clientX >= rect.left - padding && clientX <= rect.right + padding &&
           clientY >= rect.top - padding && clientY <= rect.bottom + padding;
  };

  const registerEasterClick = (clientX, clientY) => {
    if (overlay.classList.contains("open") || !isInsideEasterEgg(clientX, clientY)) return;

    clicks += 1;
    egg.classList.remove("is-charging");
    void egg.offsetWidth;
    egg.classList.add("is-charging");

    clearTimer(clickTimer);
    clickTimer = window.setTimeout(resetEggClicks, 850);

    if (clicks >= 2) openArcade();
  };

  document.addEventListener("pointerup", event => {
    if (event.button !== 0) return;
    registerEasterClick(event.clientX, event.clientY);
  }, { passive: true });

  egg.addEventListener("keydown", event => {
    if (event.key !== "Enter" && event.key !== " ") return;
    event.preventDefault();
    const rect = egg.getBoundingClientRect();
    registerEasterClick(rect.left + rect.width / 2, rect.top + rect.height / 2);
  });

  close.addEventListener("click", closeArcade);
  overlay.addEventListener("click", event => {
    if (event.target === overlay) closeArcade();
  });

  $$('[data-game-start]', overlay).forEach(button => {
    button.addEventListener("click", () => startGame(button.dataset.gameStart));
  });

  $$('[data-game-back]', overlay).forEach(button => {
    button.addEventListener("click", () => {
      stopActiveGame();
      showHome();
    });
  });

  document.addEventListener("keydown", event => {
    if (!overlay.classList.contains("open")) return;
    if (event.key === "Escape") closeArcade();
  });

  const ctx = {
    $,
    $$,
    showStage,
    showHome,
    readBest,
    saveBest,
    clearTimer,
    clearIntervalSafe,
    bumpSession: () => ++sessionToken,
    getSession: () => sessionToken,
    setCleanup: fn => { activeCleanup = typeof fn === "function" ? fn : null; }
  };

  function startGame(name) {
    const factory = games[name];
    if (typeof factory === "function") factory(ctx);
  }

  return api;
})();
