/*!
 * webgl-background.js
 * Latar belakang animasi berbasis WebGL (dependency-free), dipasang di semua halaman.
 * Tidak mengubah elemen/skrip yang sudah ada — file ini berdiri sendiri dan hanya
 * menggambar ke <canvas id="webglBg">, lalu berhenti diam-diam jika WebGL tidak didukung.
 */
(function () {
  "use strict";

  var canvas = document.getElementById("webglBg");
  if (!canvas) return;

  // Di HP / mode hemat gerak, latar WebGL dimatikan agar website lebih ringan.
  if (window.matchMedia("(max-width: 900px), (prefers-reduced-motion: reduce)").matches) {
    canvas.style.display = "none";
    return;
  }

  // antialias dimatikan: shader ini gradient blob penuh layar tanpa tepi geometri,
  // jadi AA tidak menambah kualitas visual tapi menambah beban GPU (terutama mobile).
  var gl = canvas.getContext("webgl", { alpha: true, antialias: false, premultipliedAlpha: true, powerPreference: "low-power" }) ||
           canvas.getContext("experimental-webgl", { alpha: true, antialias: false, premultipliedAlpha: true, powerPreference: "low-power" });

  // Tidak ada dukungan WebGL -> sembunyikan canvas, biarkan background CSS yang sudah ada tampil apa adanya.
  if (!gl) {
    canvas.style.display = "none";
    return;
  }

  var THEMES = {
    light: {
      colorA: [0.30, 0.47, 0.79], // biru RPL5
      colorB: [0.04, 0.12, 0.24], // navy gelap
      colorC: [0.37, 0.54, 0.83], // biru muda
      alpha: 0.62
    },
    dark: {
      colorA: [0.36, 0.55, 1.0],  // --blue figma
      colorB: [0.71, 0.55, 1.0],  // --accent-2 ungu
      colorC: [0.30, 0.40, 0.75],
      alpha: 0.5
    }
  };

  var themeName = canvas.getAttribute("data-theme") === "dark" ? "dark" : "light";
  var theme = THEMES[themeName];

  var vertexSrc =
    "attribute vec2 aPosition;" +
    "void main() {" +
    "  gl_Position = vec4(aPosition, 0.0, 1.0);" +
    "}";

  var fragmentSrc =
    // mediump cukup untuk gradient blob yang halus, dan jauh lebih cepat di GPU mobile/low-end.
    "precision mediump float;" +
    "uniform vec2 uResolution;" +
    "uniform float uTime;" +
    "uniform vec3 uColorA;" +
    "uniform vec3 uColorB;" +
    "uniform vec3 uColorC;" +
    "uniform float uAlpha;" +

    "float blob(vec2 uv, vec2 center, float radius) {" +
    "  float d = length(uv - center);" +
    "  return smoothstep(radius, 0.0, d);" +
    "}" +

    "void main() {" +
    "  vec2 uv = gl_FragCoord.xy / uResolution.xy;" +
    "  uv.x *= uResolution.x / uResolution.y;" +
    "  float t = uTime * 0.05;" +

    "  vec2 p1 = vec2(0.65 + 0.28 * sin(t * 1.10), 0.35 + 0.22 * cos(t * 0.90));" +
    "  vec2 p2 = vec2(0.30 + 0.30 * cos(t * 0.70 + 1.5), 0.65 + 0.25 * sin(t * 1.30 + 0.5));" +
    "  vec2 p3 = vec2(0.55 + 0.32 * sin(t * 0.85 + 3.0), 0.55 + 0.28 * cos(t * 0.60 + 2.0));" +

    "  float b1 = blob(uv, p1, 0.42);" +
    "  float b2 = blob(uv, p2, 0.38);" +
    "  float b3 = blob(uv, p3, 0.34);" +

    "  vec3 color = uColorA * b1 + uColorB * b2 + uColorC * b3;" +
    "  float alpha = clamp((b1 + b2 + b3) * uAlpha, 0.0, 0.9);" +

    "  gl_FragColor = vec4(color * alpha, alpha);" +
    "}";

  function compileShader(type, source) {
    var shader = gl.createShader(type);
    gl.shaderSource(shader, source);
    gl.compileShader(shader);
    if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
      gl.deleteShader(shader);
      return null;
    }
    return shader;
  }

  var vertexShader = compileShader(gl.VERTEX_SHADER, vertexSrc);
  var fragmentShader = compileShader(gl.FRAGMENT_SHADER, fragmentSrc);

  if (!vertexShader || !fragmentShader) {
    canvas.style.display = "none";
    return;
  }

  var program = gl.createProgram();
  gl.attachShader(program, vertexShader);
  gl.attachShader(program, fragmentShader);
  gl.linkProgram(program);

  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
    canvas.style.display = "none";
    return;
  }

  gl.useProgram(program);

  // WebGL benar-benar jalan (context + shader compile + link semua sukses) -> beri tanda ke CSS
  // supaya background CSS lama (blur berat) dimatikan dan tidak dobel render dengan WebGL.
  document.body.classList.add("webgl-bg-active");

  // Full-screen quad (2 triangles).
  var quad = new Float32Array([-1, -1, 1, -1, -1, 1, -1, 1, 1, -1, 1, 1]);
  var buffer = gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
  gl.bufferData(gl.ARRAY_BUFFER, quad, gl.STATIC_DRAW);

  var aPosition = gl.getAttribLocation(program, "aPosition");
  gl.enableVertexAttribArray(aPosition);
  gl.vertexAttribPointer(aPosition, 2, gl.FLOAT, false, 0, 0);

  var uResolution = gl.getUniformLocation(program, "uResolution");
  var uTime = gl.getUniformLocation(program, "uTime");
  var uColorA = gl.getUniformLocation(program, "uColorA");
  var uColorB = gl.getUniformLocation(program, "uColorB");
  var uColorC = gl.getUniformLocation(program, "uColorC");
  var uAlpha = gl.getUniformLocation(program, "uAlpha");

  gl.uniform3fv(uColorA, theme.colorA);
  gl.uniform3fv(uColorB, theme.colorB);
  gl.uniform3fv(uColorC, theme.colorC);
  gl.uniform1f(uAlpha, theme.alpha);

  gl.enable(gl.BLEND);
  gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);

  // RENDER_SCALE < 1 menggambar ke buffer internal yang lebih kecil dari ukuran layar,
  // lalu browser membesarkannya lewat CSS (halus, karena isinya cuma gradient blur).
  // Ini pengungkit performa terbesar: 0.6 berarti ~64% lebih sedikit piksel yang diproses shader.
  var RENDER_SCALE = 0.6;
  var dpr = Math.min(window.devicePixelRatio || 1, 1); // dulu di-cap 1.6, sekarang 1 karena blob blur tidak butuh ketajaman retina

  function resize() {
    var width = window.innerWidth;
    var height = window.innerHeight;
    canvas.width = Math.floor(width * dpr * RENDER_SCALE);
    canvas.height = Math.floor(height * dpr * RENDER_SCALE);
    canvas.style.width = width + "px";
    canvas.style.height = height + "px";
    gl.viewport(0, 0, canvas.width, canvas.height);
    gl.uniform2f(uResolution, canvas.width, canvas.height);
  }

  // Debounce resize: saat window di-resize/drag, event bisa nembak puluhan kali per detik;
  // tanpa debounce ini realokasi buffer GPU berulang-ulang dan bikin macet saat resize.
  var resizeTimer = null;
  function onResize() {
    if (resizeTimer) clearTimeout(resizeTimer);
    resizeTimer = setTimeout(resize, 100);
  }

  window.addEventListener("resize", onResize, { passive: true });
  resize();

  var reducedMotion = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var visible = document.visibilityState !== "hidden";

  document.addEventListener("visibilitychange", function () {
    visible = document.visibilityState !== "hidden";
    if (visible && !reducedMotion) requestAnimationFrame(render);
  });

  var start = performance.now();

  // Background bergerak pelan, jadi 30fps sudah mulus di mata tapi separuh lebih ringan
  // dibanding render di 60/120/144Hz penuh (yang sia-sia untuk animasi selambat ini).
  var FRAME_INTERVAL = 1000 / 30;
  var lastFrameTime = 0;

  function render(now) {
    if (!visible) return;
    if (now - lastFrameTime >= FRAME_INTERVAL) {
      lastFrameTime = now;
      var elapsed = (now - start) / 1000;
      gl.uniform1f(uTime, elapsed);
      gl.drawArrays(gl.TRIANGLES, 0, 6);
    }
    if (!reducedMotion) requestAnimationFrame(render);
  }

  requestAnimationFrame(render);

  // Untuk pengguna yang lebih suka gerakan minimal: render satu frame statis saja.
  if (reducedMotion) {
    gl.uniform1f(uTime, 0);
    gl.drawArrays(gl.TRIANGLES, 0, 6);
  }
})();
