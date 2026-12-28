/* =========================================================
   TECHNOLOGY LAB — ANIMATED FIELD + INTERACTIONS
   ========================================================= */
document.addEventListener("DOMContentLoaded", () => {
  // Return to the existing homepage history entry instead of navigating to a new
  // index.html document. This lets the browser restore the exact homepage state
  // (including scroll position and already-loaded UI) without an automatic refresh.
  const returnHomeLinks = [...document.querySelectorAll(".js-return-home")];
  returnHomeLinks.forEach(link => {
    link.addEventListener("click", event => {
      event.preventDefault();
      try {
        const referrer = document.referrer ? new URL(document.referrer, window.location.href) : null;
        const sameOriginReferrer = referrer && referrer.origin === window.location.origin;
        const wasOpenedFromHome = sameOriginReferrer && /\/(?:index\.html)?(?:#.*)?$/.test(referrer.pathname + (referrer.hash || ""));
        if (sameOriginReferrer || wasOpenedFromHome) {
          window.history.back();
          return;
        }
      } catch {}
      window.location.href = "../index.html";
    });
  });

  const canvas = document.getElementById("techField");
  const cursor = document.querySelector(".tech-cursor");
  const reduceMotion = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;

  const $$ = (selector, scope = document) => [...scope.querySelectorAll(selector)];

  // -------------------------------------------------------
  // Scroll reveal
  // -------------------------------------------------------
  const revealItems = $$(".reveal-tech");
  if (!reduceMotion && "IntersectionObserver" in window) {
    const observer = new IntersectionObserver((entries, obs) => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("visible");
        obs.unobserve(entry.target);
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -7% 0px" });
    revealItems.forEach(item => observer.observe(item));
  } else {
    revealItems.forEach(item => item.classList.add("visible"));
  }

  // -------------------------------------------------------
  // Soft magnetic cursor
  // -------------------------------------------------------
  if (cursor && !reduceMotion && window.matchMedia("(pointer:fine)").matches) {
    let mx = window.innerWidth / 2;
    let my = window.innerHeight / 2;
    let cx = mx;
    let cy = my;

    window.addEventListener("pointermove", event => {
      mx = event.clientX;
      my = event.clientY;
    }, { passive: true });

    const tick = () => {
      cx += (mx - cx) * .18;
      cy += (my - cy) * .18;
      cursor.style.transform = `translate3d(${cx}px,${cy}px,0) translate(-50%,-50%)`;
      requestAnimationFrame(tick);
    };
    tick();

    document.querySelectorAll("a, .tilt-card").forEach(el => {
      el.addEventListener("mouseenter", () => {
        cursor.style.width = "38px";
        cursor.style.height = "38px";
      });
      el.addEventListener("mouseleave", () => {
        cursor.style.width = "22px";
        cursor.style.height = "22px";
      });
    });
  }

  // -------------------------------------------------------
  // Pointer tilt on technology cards
  // -------------------------------------------------------
  if (!reduceMotion && window.matchMedia("(pointer:fine)").matches) {
    $$(".tilt-card").forEach(card => {
      card.addEventListener("pointermove", event => {
        const r = card.getBoundingClientRect();
        const x = (event.clientX - r.left) / r.width - .5;
        const y = (event.clientY - r.top) / r.height - .5;
        card.style.transform = `perspective(900px) rotateX(${(-y * 6).toFixed(2)}deg) rotateY(${(x * 7).toFixed(2)}deg) translateY(-3px)`;
      });
      card.addEventListener("pointerleave", () => {
        card.style.transform = "";
      });
    });
  }

  // -------------------------------------------------------
  // Animated star / neural background
  // -------------------------------------------------------
  if (!canvas || reduceMotion) return;

  const ctx = canvas.getContext("2d", { alpha: true });
  if (!ctx) return;

  let width = 0;
  let height = 0;
  let dpr = Math.min(window.devicePixelRatio || 1, 2);
  let particles = [];
  let pointer = { x: -1000, y: -1000, active: false };

  const setup = () => {
    width = window.innerWidth;
    height = window.innerHeight;
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.floor(width * dpr);
    canvas.height = Math.floor(height * dpr);
    canvas.style.width = `${width}px`;
    canvas.style.height = `${height}px`;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    const count = Math.min(125, Math.max(55, Math.floor((width * height) / 15000)));
    particles = Array.from({ length: count }, (_, index) => ({
      x: Math.random() * width,
      y: Math.random() * height,
      vx: (Math.random() - .5) * .15,
      vy: (Math.random() - .5) * .15,
      size: Math.random() * 1.6 + .35,
      pulse: Math.random() * Math.PI * 2,
      speed: .004 + Math.random() * .012,
      depth: .35 + Math.random() * .95,
      special: index % 23 === 0
    }));
  };

  window.addEventListener("resize", setup, { passive: true });
  window.addEventListener("pointermove", event => {
    pointer.x = event.clientX;
    pointer.y = event.clientY;
    pointer.active = true;
  }, { passive: true });
  window.addEventListener("pointerleave", () => { pointer.active = false; }, { passive: true });

  const draw = (time) => {
    ctx.clearRect(0, 0, width, height);

    const gradient = ctx.createRadialGradient(width * .56, height * .42, 0, width * .56, height * .42, Math.max(width, height) * .72);
    gradient.addColorStop(0, "rgba(23,66,104,.17)");
    gradient.addColorStop(.48, "rgba(9,30,52,.08)");
    gradient.addColorStop(1, "rgba(2,6,12,0)");
    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, width, height);

    for (let i = 0; i < particles.length; i++) {
      const p = particles[i];
      p.pulse += p.speed;
      p.x += p.vx * p.depth;
      p.y += p.vy * p.depth;

      if (p.x < -20) p.x = width + 20;
      if (p.x > width + 20) p.x = -20;
      if (p.y < -20) p.y = height + 20;
      if (p.y > height + 20) p.y = -20;

      if (pointer.active) {
        const dx = pointer.x - p.x;
        const dy = pointer.y - p.y;
        const dist = Math.hypot(dx, dy);
        if (dist < 180 && dist > 1) {
          const force = (1 - dist / 180) * .018;
          p.x -= dx * force;
          p.y -= dy * force;
        }
      }

      const glow = .25 + (Math.sin(p.pulse) + 1) * .13;
      ctx.beginPath();
      ctx.fillStyle = p.special ? `rgba(133,226,255,${Math.min(.75, glow + .2)})` : `rgba(136,181,224,${glow})`;
      ctx.arc(p.x, p.y, p.special ? p.size * 1.7 : p.size, 0, Math.PI * 2);
      ctx.fill();

      if (p.special) {
        ctx.beginPath();
        const radius = p.size * 8;
        const g = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, radius);
        g.addColorStop(0, "rgba(88,196,255,.16)");
        g.addColorStop(1, "rgba(88,196,255,0)");
        ctx.fillStyle = g;
        ctx.arc(p.x, p.y, radius, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    // Local connection field: subtle constellation effect.
    for (let i = 0; i < particles.length; i++) {
      for (let j = i + 1; j < particles.length; j++) {
        const a = particles[i];
        const b = particles[j];
        const dx = a.x - b.x;
        const dy = a.y - b.y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        if (dist > 125) continue;
        const alpha = (1 - dist / 125) * .055;
        ctx.beginPath();
        ctx.strokeStyle = `rgba(105,180,239,${alpha})`;
        ctx.lineWidth = .5;
        ctx.moveTo(a.x, a.y);
        ctx.lineTo(b.x, b.y);
        ctx.stroke();
      }
    }

    // Slow laser sweep.
    const sweepX = (time * .035) % (width + 400) - 200;
    const sweep = ctx.createLinearGradient(sweepX - 140, 0, sweepX + 140, 0);
    sweep.addColorStop(0, "rgba(86,196,255,0)");
    sweep.addColorStop(.5, "rgba(86,196,255,.028)");
    sweep.addColorStop(1, "rgba(86,196,255,0)");
    ctx.fillStyle = sweep;
    ctx.fillRect(0, 0, width, height);

    requestAnimationFrame(draw);
  };

  setup();
  requestAnimationFrame(draw);
});

/* =========================================================
   ABYSS MOTION LAYER
   ========================================================= */
document.addEventListener("DOMContentLoaded", () => {
  const root = document.documentElement;
  const hero = document.querySelector(".tech-hero");
  const core = document.querySelector(".ai-core-card");
  const stage = document.querySelector(".neural-stage");
  const reduceMotion = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;

  if (!reduceMotion) {
    let raf = 0;
    let lastY = window.scrollY;
    let targetY = lastY;
    let smoothY = lastY;
    let px = 0;
    let py = 0;
    let sx = 0;
    let sy = 0;

    window.addEventListener("scroll", () => {
      targetY = window.scrollY;
      document.body.classList.toggle("is-scrolling", Math.abs(targetY - lastY) > 2);
      lastY = targetY;
    }, { passive: true });

    window.addEventListener("pointermove", (event) => {
      px = (event.clientX / Math.max(window.innerWidth, 1) - .5) * 2;
      py = (event.clientY / Math.max(window.innerHeight, 1) - .5) * 2;
    }, { passive: true });

    const frame = () => {
      smoothY += (targetY - smoothY) * .085;
      sx += (px - sx) * .055;
      sy += (py - sy) * .055;
      root.style.setProperty("--tech-scroll", `${smoothY}px`);
      if (hero) hero.style.setProperty("--hero-shift", `${Math.min(smoothY, window.innerHeight) * .035}px`);
      if (core) core.style.setProperty("--core-x", `${sx * 8}px`), core.style.setProperty("--core-y", `${sy * 8}px`);
      if (stage) stage.style.setProperty("--stage-x", `${sx * 4}px`), stage.style.setProperty("--stage-y", `${sy * 4}px`);
      raf = requestAnimationFrame(frame);
    };
    cancelAnimationFrame(raf);
    frame();

    const anomalies = document.querySelectorAll(".omen-rift, .tech-hero h1, .ai-eye");
    window.setInterval(() => {
      const target = anomalies[Math.floor(Math.random() * anomalies.length)];
      if (!target) return;
      target.classList.add("anomaly-pulse");
      window.setTimeout(() => target.classList.remove("anomaly-pulse"), 420);
    }, 4300);
  }
});

/* =========================================================
   BLACK HOLE ENGINE
   Rendered separately in abyss-blackhole.js
   ========================================================= */
/* =========================================================
   OMEGA CORE — STATEFUL LEARNING / PATTERN / PROBABILITY FX
   ========================================================= */
document.addEventListener("DOMContentLoaded", () => {
  const core = document.querySelector(".neural-core");
  const nodes = [...document.querySelectorAll(".process-node")];
  const reduce = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
  if (!core || !nodes.length) return;

  let active = 0;
  const activate = (index) => {
    nodes.forEach((node, i) => node.classList.toggle("active", i === index));
    active = index;
  };

  activate(0);

  if (!reduce) {
    window.setInterval(() => {
      activate((active + 1) % nodes.length);
    }, 2600);

    core.addEventListener("pointermove", event => {
      const r = core.getBoundingClientRect();
      const x = (event.clientX - r.left) / r.width - .5;
      const y = (event.clientY - r.top) / r.height - .5;
      core.style.setProperty("--omega-shift-x", `${x * 5}px`);
      core.style.setProperty("--omega-shift-y", `${y * 5}px`);
    }, { passive: true });

    core.addEventListener("pointerleave", () => {
      core.style.setProperty("--omega-shift-x", "0px");
      core.style.setProperty("--omega-shift-y", "0px");
    }, { passive: true });
  }
});

/* =========================================================
   R5 WATCHER — robotic eye / predatory gaze / irregular blinks
   ========================================================= */
document.addEventListener("DOMContentLoaded", () => {
  const eye = document.querySelector(".horror-eye");
  const monitor = document.querySelector(".robot-monitor");
  if (!eye || !monitor) return;

  const reduce = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
  const root = document.documentElement;

  let gazeX = 0;
  let gazeY = 0;
  let targetX = 0;
  let targetY = 0;
  let gazeTimer = 0;
  let blinkTimer = 0;
  let stareTimer = 0;

  const setGaze = (x, y, duration = 700) => {
    targetX = Math.max(-11, Math.min(11, x));
    targetY = Math.max(-6.5, Math.min(6.5, y));
    eye.style.setProperty("--gaze-duration", `${duration}ms`);
  };

  const glance = (strong = false) => {
    const x = (Math.random() * 2 - 1) * (strong ? 10 : 7.5);
    const y = (Math.random() * 2 - 1) * (strong ? 5.5 : 4.0);
    setGaze(x, y, 520 + Math.random() * 700);
  };

  const blink = (double = false) => {
    eye.classList.remove("eye-bite", "eye-double-blink");
    void eye.offsetWidth;
    eye.classList.add(double ? "eye-double-blink" : "eye-bite");
    window.setTimeout(() => {
      eye.classList.remove("eye-bite", "eye-double-blink");
    }, double ? 380 : 250);
  };

  const scheduleBlink = () => {
    const delay = 1900 + Math.random() * 5100;
    blinkTimer = window.setTimeout(() => {
      blink(Math.random() < 0.16);
      if (Math.random() < 0.34) {
        window.setTimeout(() => glance(true), 180 + Math.random() * 500);
      }
      scheduleBlink();
    }, delay);
  };

  const scheduleStare = () => {
    const delay = 7000 + Math.random() * 6500;
    stareTimer = window.setTimeout(() => {
      setGaze((Math.random() > .5 ? 1 : -1) * (8.5 + Math.random() * 2), -1 + Math.random() * 2, 1100);
      window.setTimeout(() => blink(), 500 + Math.random() * 900);
      scheduleStare();
    }, delay);
  };

  const moveToPointer = event => {
    const rect = monitor.getBoundingClientRect();
    const nx = ((event.clientX - (rect.left + rect.width / 2)) / Math.max(rect.width * .48, 1));
    const ny = ((event.clientY - (rect.top + rect.height / 2)) / Math.max(rect.height * .44, 1));
    const inside = Math.abs(nx) < 1.35 && Math.abs(ny) < 1.25;
    if (!inside) return;
    setGaze(nx * 9.5, ny * 5.3, 180);
  };

  monitor.addEventListener("pointermove", moveToPointer, { passive: true });
  monitor.addEventListener("pointerleave", () => setGaze(0, 0, 650), { passive: true });

  if (reduce) {
    root.style.setProperty("--watcher-motion", "0");
    return;
  }

  glance(true);
  scheduleBlink();
  scheduleStare();

  window.addEventListener("pagehide", () => {
    window.clearTimeout(blinkTimer);
    window.clearTimeout(stareTimer);
    window.cancelAnimationFrame(gazeTimer);
  }, { once: true });

  const frame = () => {
    gazeX += (targetX - gazeX) * .095;
    gazeY += (targetY - gazeY) * .095;
    eye.style.setProperty("--gaze-x", `${gazeX.toFixed(3)}px`);
    eye.style.setProperty("--gaze-y", `${gazeY.toFixed(3)}px`);
    gazeTimer = requestAnimationFrame(frame);
  };
  frame();

  // Slow autonomous saccades keep the watcher alive even when the user is still.
  const autonomous = () => {
    glance(Math.random() < .24);
    window.setTimeout(autonomous, 900 + Math.random() * 1500);
  };
  autonomous();
});

