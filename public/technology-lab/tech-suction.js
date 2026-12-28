
(() => {
  "use strict";

  const canvas = document.getElementById("techSuctionField");
  if (!canvas) return;

  const ctx = canvas.getContext("2d", { alpha: true });
  if (!ctx) return;

  const reduce = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
  const dprCap = () => window.innerWidth < 700 ? 1.15 : 1.35;
  let width = 0;
  let height = 0;
  let dpr = 1;
  let particles = [];
  let target = { x: 0.5, y: 0.5 };
  let targetSection = null;
  let raf = 0;
  let last = performance.now();

  const rand = (a, b) => a + Math.random() * (b - a);
  const clamp = (n, a, b) => Math.max(a, Math.min(b, n));

  const setTargetFromVisibleSection = () => {
    const sections = [...document.querySelectorAll(".tech-section")];
    let best = null;
    let bestArea = -1;
    const viewTop = 0;
    const viewBottom = height;
    for (const section of sections) {
      const r = section.getBoundingClientRect();
      const top = Math.max(r.top, viewTop);
      const bottom = Math.min(r.bottom, viewBottom);
      const area = Math.max(0, bottom - top);
      if (area > bestArea) {
        bestArea = area;
        best = { section, rect: r };
      }
    }
    if (!best) return;

    targetSection = best.section;
    const r = best.rect;
    const centerX = r.left + r.width * 0.56;
    const centerY = r.top + r.height * 0.48;
    target.x += ((centerX / Math.max(width, 1)) - target.x) * 0.08;
    target.y += ((centerY / Math.max(height, 1)) - target.y) * 0.08;

    // When the Neural Engine itself is on screen, make the absorption point exact.
    const core = document.querySelector(".neural-core");
    if (core) {
      const cr = core.getBoundingClientRect();
      const vis = cr.bottom > 0 && cr.top < height;
      if (vis) {
        const cx = cr.left + cr.width / 2;
        const cy = cr.top + cr.height / 2;
        target.x += ((cx / Math.max(width, 1)) - target.x) * 0.14;
        target.y += ((cy / Math.max(height, 1)) - target.y) * 0.14;
      }
    }
  };

  const resetParticle = (p, edgeOnly = false) => {
    const edge = Math.floor(Math.random() * 4);
    const pad = 35;
    let x, y;
    if (edge === 0) { x = rand(-pad, width + pad); y = rand(-pad, height * 0.12); }
    else if (edge === 1) { x = rand(width * 0.88, width + pad); y = rand(-pad, height + pad); }
    else if (edge === 2) { x = rand(-pad, width + pad); y = rand(height * 0.88, height + pad); }
    else { x = rand(-pad, width * 0.12); y = rand(-pad, height + pad); }
    p.x = x;
    p.y = y;
    p.age = edgeOnly ? rand(0.2, 0.8) : 0;
    p.life = rand(1.8, 4.4);
    p.size = rand(0.6, 2.1);
    p.speed = rand(0.36, 1.0);
    p.spin = rand(-1.6, 1.6);
    p.phase = rand(0, Math.PI * 2);
    p.kind = Math.random() < 0.52 ? "data" : (Math.random() < 0.55 ? "dust" : "trace");
  };

  const resize = () => {
    width = window.innerWidth;
    height = window.innerHeight;
    dpr = Math.min(window.devicePixelRatio || 1, dprCap());
    canvas.width = Math.floor(width * dpr);
    canvas.height = Math.floor(height * dpr);
    canvas.style.width = `${width}px`;
    canvas.style.height = `${height}px`;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    const count = width < 700 ? 62 : 128;
    particles = Array.from({ length: count }, () => {
      const p = {};
      resetParticle(p, true);
      return p;
    });
  };

  const drawParticle = (p, now, tx, ty) => {
    const dt = Math.min((now - last) * 0.001, 0.034);
    p.age += dt;
    if (p.age > p.life) resetParticle(p);

    const dx = tx - p.x;
    const dy = ty - p.y;
    const dist = Math.hypot(dx, dy) || 1;
    const nx = dx / dist;
    const ny = dy / dist;
    const tangentX = -ny;
    const tangentY = nx;

    // Accelerate strongly near the core: technology gets pulled in rather than orbiting forever.
    const pull = clamp((1.0 - dist / (Math.max(width, height) * 0.84)), 0, 1);
    const accel = (0.18 + pull * pull * 1.9) * p.speed;
    const spiral = (0.26 + pull * 0.86) * p.spin;
    const wave = Math.sin(now * 0.0015 + p.phase) * (0.08 + pull * 0.22);

    p.x += (nx * accel + tangentX * spiral + tangentX * wave) * 26 * dt;
    p.y += (ny * accel + tangentY * spiral + tangentY * wave) * 26 * dt;

    const energy = clamp(1 - dist / (Math.max(width, height) * 0.72), 0, 1);
    const fadeIn = clamp(p.age / 0.35, 0, 1);
    const fadeOut = clamp((p.life - p.age) / 0.7, 0, 1);
    const alpha = fadeIn * fadeOut * (0.06 + energy * 0.22);

    if (p.kind === "trace") {
      ctx.strokeStyle = `rgba(190, 124, 255, ${alpha * 0.72})`;
      ctx.lineWidth = 0.65;
      ctx.beginPath();
      ctx.moveTo(p.x, p.y);
      ctx.lineTo(p.x - nx * (9 + energy * 14), p.y - ny * (9 + energy * 14));
      ctx.stroke();
    } else if (p.kind === "data") {
      const s = p.size * (1 + energy * 0.7);
      ctx.save();
      ctx.translate(p.x, p.y);
      ctx.rotate(Math.atan2(ny, nx) + p.phase * 0.15);
      ctx.strokeStyle = `rgba(130, 220, 255, ${alpha})`;
      ctx.lineWidth = 0.75;
      ctx.strokeRect(-s * 1.5, -s, s * 3, s * 2);
      ctx.restore();
    } else {
      ctx.fillStyle = `rgba(245, 142, 215, ${alpha * 0.7})`;
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.size * (0.55 + energy), 0, Math.PI * 2);
      ctx.fill();
    }

    // Energy ribbon that makes the stream visually read as suction.
    if (energy > 0.25) {
      ctx.strokeStyle = `rgba(213, 104, 255, ${energy * 0.055})`;
      ctx.lineWidth = 0.8 + energy * 0.6;
      ctx.beginPath();
      ctx.moveTo(p.x, p.y);
      ctx.quadraticCurveTo(
        p.x + tangentX * dist * 0.10,
        p.y + tangentY * dist * 0.10,
        p.x + nx * Math.min(dist * 0.22, 80),
        p.y + ny * Math.min(dist * 0.22, 80)
      );
      ctx.stroke();
    }
  };

  const frame = now => {
    const dt = Math.min((now - last) * 0.001, 0.034);
    last = now;
    setTargetFromVisibleSection();

    ctx.clearRect(0, 0, width, height);
    if (!reduce) {
      const tx = target.x * width;
      const ty = target.y * height;

      // Subtle global vortex field. It stays behind the black-hole canvas.
      const grad = ctx.createRadialGradient(tx, ty, 0, tx, ty, Math.max(width, height) * 0.42);
      grad.addColorStop(0, "rgba(202, 78, 255, 0.055)");
      grad.addColorStop(0.25, "rgba(142, 70, 255, 0.016)");
      grad.addColorStop(1, "rgba(0, 0, 0, 0)");
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, width, height);

      for (const p of particles) drawParticle(p, now, tx, ty);
    }

    raf = requestAnimationFrame(frame);
  };

  resize();
  window.addEventListener("resize", resize, { passive: true });
  window.addEventListener("scroll", () => setTargetFromVisibleSection(), { passive: true });
  raf = requestAnimationFrame(frame);

  window.addEventListener("pagehide", () => cancelAnimationFrame(raf), { once: true });
})();
