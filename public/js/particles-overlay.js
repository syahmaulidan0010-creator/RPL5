(function () {
  "use strict";

  var canvas = document.getElementById("heroGalaxy");
  var hero = document.getElementById("home");
  var tech = document.querySelector(".rpl-tech-animation");
  if (!canvas || !hero || !tech) return;

  var ctx = canvas.getContext("2d", { alpha: true });
  if (!ctx) return;

  var reducedMotion = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var width = 1;
  var height = 1;
  var dpr = Math.min(window.devicePixelRatio || 1, 1.5);
  var particles = [];
  var fieldStars = [];
  var last = 0;
  var running = true;

  function rand(min, max) { return min + Math.random() * (max - min); }
  function clamp(v, a, b) { return Math.max(a, Math.min(b, v)); }

  function particleCount() {
    if (width < 420) return 1700;
    if (width < 800) return 2500;
    if (width < 1200) return 3400;
    return 4600;
  }

  function starCount() {
    if (width < 420) return 180;
    if (width < 800) return 260;
    return 420;
  }

  function makeParticle() {
    var armCount = 5;
    var arm = Math.floor(Math.random() * armCount);
    var radius = Math.pow(Math.random(), 0.72);
    var spread = rand(-0.20, 0.20) * (0.35 + radius);
    var angle = arm * (Math.PI * 2 / armCount) + radius * 7.4 + spread;
    var thickness = rand(0.55, 1.55);
    return {
      radius: radius,
      angle: angle,
      drift: rand(-0.012, 0.012),
      orbitSpeed: rand(0.055, 0.155) * (Math.random() < 0.5 ? -1 : 1),
      size: rand(0.35, 1.55) * thickness,
      alpha: rand(0.16, 0.78),
      phase: Math.random() * Math.PI * 2,
      z: rand(0.7, 1.3),
      arm: arm,
      offset: rand(-1, 1)
    };
  }

  function makeFieldStar() {
    return {
      x: Math.random(),
      y: Math.random(),
      size: rand(0.3, 1.4),
      alpha: rand(0.13, 0.48),
      phase: Math.random() * Math.PI * 2,
      speed: rand(0.4, 1.2)
    };
  }

  function resize() {
    var rect = hero.getBoundingClientRect();
    width = Math.max(1, Math.round(rect.width));
    height = Math.max(1, Math.round(rect.height));
    canvas.width = Math.round(width * dpr);
    canvas.height = Math.round(height * dpr);
    canvas.style.width = width + "px";
    canvas.style.height = height + "px";
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    var pc = particleCount();
    var sc = starCount();
    while (particles.length < pc) particles.push(makeParticle());
    if (particles.length > pc) particles.length = pc;
    while (fieldStars.length < sc) fieldStars.push(makeFieldStar());
    if (fieldStars.length > sc) fieldStars.length = sc;
  }

  function getCenter() {
    var heroRect = hero.getBoundingClientRect();
    var techRect = tech.getBoundingClientRect();
    return {
      x: techRect.left - heroRect.left + techRect.width * 0.5,
      y: techRect.top - heroRect.top + techRect.height * 0.48
    };
  }

  function drawFieldStars(t) {
    for (var i = 0; i < fieldStars.length; i++) {
      var s = fieldStars[i];
      var a = s.alpha * (0.74 + Math.sin(t * s.speed + s.phase) * 0.26);
      ctx.beginPath();
      ctx.arc(s.x * width, s.y * height, s.size, 0, Math.PI * 2);
      ctx.fillStyle = "rgba(255,255,255," + a.toFixed(3) + ")";
      ctx.fill();
    }
  }

  function drawGalaxy(t) {
    var c = getCenter();
    var cx = c.x;
    var cy = c.y;
    var maxR = Math.min(width, height) * (width < 560 ? 0.28 : 0.34);
    var sx = width < 560 ? 1.38 : 1.62;
    var sy = width < 560 ? 0.50 : 0.54;
    var rotation = reducedMotion ? 0 : t * 0.115;

    ctx.save();
    ctx.translate(cx, cy);
    ctx.rotate(rotation);
    ctx.scale(sx, sy);
    ctx.globalCompositeOperation = "screen";

    var bloom = ctx.createRadialGradient(0, 0, 0, 0, 0, maxR * 1.35);
    bloom.addColorStop(0, "rgba(255,255,255,0.24)");
    bloom.addColorStop(0.12, "rgba(255,255,255,0.12)");
    bloom.addColorStop(0.42, "rgba(255,255,255,0.035)");
    bloom.addColorStop(1, "rgba(255,255,255,0)");
    ctx.fillStyle = bloom;
    ctx.beginPath();
    ctx.arc(0, 0, maxR * 1.35, 0, Math.PI * 2);
    ctx.fill();

    // Dense galactic disk: thousands of tiny white stars spiral around the RPL core.
    for (var i = 0; i < particles.length; i++) {
      var p = particles[i];
      var r = maxR * (0.05 + p.radius * 0.98);
      var armAngle = p.arm * (Math.PI * 2 / 5) + p.radius * 7.4;
      var angle = armAngle + t * p.orbitSpeed + p.offset * 0.05 + p.drift * t;
      var x = Math.cos(angle) * r;
      var y = Math.sin(angle) * r;

      // Slight vertical turbulence gives the disk a natural depth instead of a flat ring.
      y += Math.sin(p.phase + p.radius * 11 + t * 0.8) * maxR * 0.028 * p.z;
      x += Math.cos(p.phase * 1.7 + t * 0.65) * maxR * 0.012;

      var twinkle = 0.74 + Math.sin(t * (0.9 + p.z * 0.7) + p.phase) * 0.26;
      var alpha = clamp(p.alpha * twinkle * (0.68 + (1 - p.radius) * 0.45), 0.04, 0.95);
      var size = p.size * (0.72 + (1 - p.radius) * 0.55);

      ctx.beginPath();
      ctx.arc(x, y, size, 0, Math.PI * 2);
      ctx.fillStyle = "rgba(255,255,255," + alpha.toFixed(3) + ")";
      ctx.fill();
    }

    // Bright curved bands make the spiral form readable even on small screens.
    for (var arm = 0; arm < 5; arm++) {
      ctx.beginPath();
      for (var j = 0; j <= 180; j++) {
        var q = j / 180;
        var rr = maxR * (0.08 + q * 0.95);
        var aa = arm * (Math.PI * 2 / 5) + q * 7.4 + t * 0.04;
        var xx = Math.cos(aa) * rr;
        var yy = Math.sin(aa) * rr;
        if (j === 0) ctx.moveTo(xx, yy); else ctx.lineTo(xx, yy);
      }
      ctx.strokeStyle = "rgba(255,255,255,0.055)";
      ctx.lineWidth = 1.15;
      ctx.shadowBlur = 12;
      ctx.shadowColor = "rgba(255,255,255,0.18)";
      ctx.stroke();
    }

    ctx.restore();

    // Fine orbital ring stays centered on the existing technology animation.
    ctx.save();
    ctx.translate(cx, cy);
    ctx.rotate(-rotation * 0.38);
    ctx.globalCompositeOperation = "screen";
    ctx.beginPath();
    ctx.ellipse(0, 0, maxR * 1.12, maxR * 0.38, 0, 0, Math.PI * 2);
    ctx.strokeStyle = "rgba(255,255,255,0.08)";
    ctx.lineWidth = 1.1;
    ctx.stroke();
    ctx.restore();

    // Central white haze blends the galaxy into the existing RPL core without obscuring it.
    var core = ctx.createRadialGradient(cx, cy, 0, cx, cy, maxR * 0.26);
    core.addColorStop(0, "rgba(255,255,255,0.16)");
    core.addColorStop(0.25, "rgba(255,255,255,0.055)");
    core.addColorStop(1, "rgba(255,255,255,0)");
    ctx.fillStyle = core;
    ctx.beginPath();
    ctx.arc(cx, cy, maxR * 0.28, 0, Math.PI * 2);
    ctx.fill();
  }

  function draw(t) {
    ctx.clearRect(0, 0, width, height);
    drawFieldStars(t);
    drawGalaxy(t);
  }

  function frame(now) {
    if (!running) return;
    if (!reducedMotion) {
      if (!last) last = now;
      if (now - last >= 30) {
        last = now;
        draw(now / 1000);
      }
      requestAnimationFrame(frame);
    }
  }

  document.addEventListener("visibilitychange", function () {
    running = document.visibilityState !== "hidden";
    if (running && !reducedMotion) {
      last = 0;
      requestAnimationFrame(frame);
    }
  });

  var resizeTimer;
  window.addEventListener("resize", function () {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(function () {
      resize();
      draw(performance.now() / 1000);
    }, 100);
  }, { passive: true });

  resize();
  draw(0);
  if (!reducedMotion) requestAnimationFrame(frame);
})();
