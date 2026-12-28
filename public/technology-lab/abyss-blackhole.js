/* =========================================================
   ABYSS BLACK HOLE — PROCEDURAL / WEBGL
   No image assets are used. The entire visual is generated
   from shader math: shadow, photon ring, lensing, hot disk,
   turbulence, particles, and atmospheric dust.
   ========================================================= */
document.addEventListener("DOMContentLoaded", () => {
  const canvas = document.getElementById("blackHoleField");
  if (!canvas) return;

  const reduced = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches ?? false;
  const gl = canvas.getContext("webgl", {
    alpha: true,
    antialias: false,
    premultipliedAlpha: false,
    preserveDrawingBuffer: false
  });

  if (!gl) {
    const ctx = canvas.getContext("2d", { alpha: true });
    if (!ctx) return;
    const fallback = () => {
      const w = canvas.width = Math.floor(innerWidth * Math.min(devicePixelRatio || 1, 1.4));
      const h = canvas.height = Math.floor(innerHeight * Math.min(devicePixelRatio || 1, 1.4));
      canvas.style.width = innerWidth + "px";
      canvas.style.height = innerHeight + "px";
      const cx = innerWidth * .57;
      const cy = innerHeight * .40;
      const r = Math.min(innerWidth, innerHeight) * .31;
      ctx.setTransform(w / innerWidth, 0, 0, h / innerHeight, 0, 0);
      ctx.clearRect(0, 0, innerWidth, innerHeight);
      const glow = ctx.createRadialGradient(cx, cy, r * .22, cx, cy, r * 1.65);
      glow.addColorStop(0, "rgba(0,0,0,1)");
      glow.addColorStop(.44, "rgba(8,0,18,.90)");
      glow.addColorStop(.70, "rgba(141,48,164,.18)");
      glow.addColorStop(1, "rgba(0,0,0,0)");
      ctx.fillStyle = glow;
      ctx.fillRect(0, 0, innerWidth, innerHeight);
      ctx.save();
      ctx.translate(cx, cy);
      ctx.rotate(-.11);
      const disk = ctx.createLinearGradient(-r * 1.55, 0, r * 1.55, 0);
      disk.addColorStop(0, "rgba(255,125,81,0)");
      disk.addColorStop(.34, "rgba(255,188,143,.36)");
      disk.addColorStop(.49, "rgba(255,241,221,.92)");
      disk.addColorStop(.64, "rgba(255,128,111,.43)");
      disk.addColorStop(1, "rgba(184,62,181,0)");
      ctx.fillStyle = disk;
      ctx.filter = "blur(" + Math.max(1, r * .018) + "px)";
      ctx.scale(1, .17);
      ctx.fillRect(-r * 1.65, -r * .07, r * 3.3, r * .14);
      ctx.restore();
      ctx.beginPath();
      ctx.fillStyle = "#000";
      ctx.arc(cx, cy, r * .29, 0, Math.PI * 2);
      ctx.fill();
      ctx.beginPath();
      ctx.strokeStyle = "rgba(255,222,191,.95)";
      ctx.shadowBlur = r * .06;
      ctx.shadowColor = "rgba(255,158,99,.65)";
      ctx.lineWidth = Math.max(1, r * .012);
      ctx.arc(cx, cy, r * .34, 0, Math.PI * 2);
      ctx.stroke();
      ctx.shadowBlur = 0;
      if (!reduced) requestAnimationFrame(fallback);
    };
    addEventListener("resize", fallback, { passive: true });
    fallback();
    return;
  }

  const vertexSource = `
    attribute vec2 a_position;
    void main() {
      gl_Position = vec4(a_position, 0.0, 1.0);
    }
  `;

  const fragmentSource = `
    precision highp float;

    uniform vec2 u_resolution;
    uniform vec2 u_center;
    uniform float u_radius;
    uniform float u_time;
    uniform float u_motion;
    uniform vec2 u_pointer;

    float hash21(vec2 p) {
      p = fract(p * vec2(127.1, 311.7));
      p += dot(p, p + 41.37);
      return fract(p.x * p.y);
    }

    float noise(vec2 p) {
      vec2 i = floor(p);
      vec2 f = fract(p);
      f = f * f * (3.0 - 2.0 * f);
      float a = hash21(i);
      float b = hash21(i + vec2(1.0, 0.0));
      float c = hash21(i + vec2(0.0, 1.0));
      float d = hash21(i + vec2(1.0, 1.0));
      return mix(mix(a, b, f.x), mix(c, d, f.x), f.y);
    }

    float fbm(vec2 p) {
      float value = 0.0;
      float amp = 0.5;
      for (int i = 0; i < 6; i++) {
        value += noise(p) * amp;
        p = p * 2.04 + vec2(17.21, 9.83);
        amp *= 0.5;
      }
      return value;
    }

    mat2 rotate(float a) {
      float c = cos(a);
      float s = sin(a);
      return mat2(c, -s, s, c);
    }

    float gauss(float x, float width) {
      return exp(-(x * x) / max(width * width, 0.0001));
    }

    void main() {
      vec2 frag = gl_FragCoord.xy;
      vec2 p = (frag - u_center) / max(u_radius, 1.0);
      float r = length(p);
      if (r > 1.95) discard;

      float t = u_time * (0.74 + 0.26 * u_motion);
      float ang = atan(p.y, p.x);
      float ptr = length(u_pointer);

      // Gravitational-style lensing: points near the shadow are rotated and
      // pushed outward, creating the characteristic wrap-around silhouette.
      float lens = 0.22 / max(r * r + 0.12, 0.18);
      float lensAngle = ang + lens * (0.93 + 0.06 * sin(t * 0.12));
      float sourceR = max(r - 0.055 / max(r + 0.13, 0.20), 0.0);
      vec2 source = vec2(cos(lensAngle), sin(lensAngle)) * sourceR;

      float turbulence = fbm(vec2(lensAngle * 2.4 + t * 0.022, sourceR * 9.2 - t * 0.09));
      float turbulenceFine = noise(vec2(lensAngle * 18.0 - t * 0.14, sourceR * 31.0 + t * 0.08));
      turbulence = mix(turbulence, turbulenceFine, 0.34);

      // Main equatorial accretion disk: almost edge-on, ragged and bright.
      float diskThickness = mix(0.018, 0.086, smoothstep(0.18, 1.25, sourceR));
      float diskPlane = gauss(source.y + 0.028 * sin(lensAngle * 3.5 + t * 0.15), diskThickness);
      float diskRadius = smoothstep(0.22, 0.30, sourceR) * (1.0 - smoothstep(1.02, 1.74, sourceR));
      float innerHeat = 1.0 - smoothstep(0.22, 0.75, sourceR);

      // Relativistic-looking beaming: one side is much hotter/brighter.
      float approach = clamp(0.5 + 0.5 * cos(lensAngle - 0.52), 0.0, 1.0);
      float beaming = 0.22 + 1.88 * pow(approach, 3.35);
      float shear = 0.68 + 0.60 * sin(lensAngle * 8.0 - sourceR * 17.0 + turbulence * 5.0 + t * 0.16);
      shear = clamp(shear, 0.10, 1.35);

      float disk = diskPlane * diskRadius * (0.58 + 0.68 * turbulence) * beaming * shear;
      disk *= 0.82 + innerHeat * 0.54;

      vec3 deep = vec3(0.12, 0.004, 0.012);
      vec3 crimson = vec3(0.58, 0.018, 0.05);
      vec3 ember = vec3(1.0, 0.20, 0.055);
      vec3 gold = vec3(1.0, 0.68, 0.27);
      vec3 whiteHot = vec3(1.0, 0.98, 0.92);

      float heat = clamp(0.18 + innerHeat * 0.78 + turbulence * 0.24, 0.0, 1.0);
      vec3 diskColor = mix(deep, crimson, smoothstep(0.08, 0.32, heat));
      diskColor = mix(diskColor, ember, smoothstep(0.25, 0.58, heat));
      diskColor = mix(diskColor, gold, smoothstep(0.50, 0.82, heat));
      diskColor = mix(diskColor, whiteHot, smoothstep(0.75, 1.0, heat));

      vec3 color = diskColor * disk * 1.14;

      // The far side bends above and below the shadow. Multiple thin rings
      // create the cinematic wrapped-light appearance without using an image.
      float arcMask = smoothstep(0.10, 0.28, abs(sin(ang)));
      float far1 = gauss(r - (0.53 + 0.018 * sin(ang * 4.0 + t * 0.09)), 0.024);
      float far2 = gauss(r - (0.69 + 0.022 * sin(ang * 3.0 - t * 0.07)), 0.031);
      float far3 = gauss(r - (0.84 + 0.028 * sin(ang * 2.0 + 1.1)), 0.042);
      float farTexture = 0.38 + 0.62 * fbm(vec2(ang * 5.0 + t * 0.02, r * 13.0));
      float farGlow = (far1 * 0.92 + far2 * 0.64 + far3 * 0.28) * arcMask * farTexture;
      float farBeam = 0.30 + 1.30 * pow(0.5 + 0.5 * cos(ang - 0.42), 3.0);
      color += mix(ember, whiteHot, 0.55) * farGlow * farBeam;

      // Photon ring around the event-horizon shadow.
      float photon = gauss(r - 0.365, 0.028);
      float photonJitter = 0.70 + 0.30 * noise(vec2(ang * 34.0 - t * 0.1, 3.0));
      float photonBeam = 0.40 + 1.40 * pow(0.5 + 0.5 * cos(ang - 0.48), 4.0);
      color += vec3(1.0, 0.78, 0.52) * photon * photonJitter * photonBeam * 1.08;

      // Inner red ring and small flare streaks.
      float innerRing = gauss(r - 0.425, 0.060);
      color += vec3(0.95, 0.16, 0.05) * innerRing * (0.22 + 0.36 * turbulence);

      float streak = pow(max(noise(vec2(ang * 24.0 + t * 0.07, sourceR * 11.0 - t * 0.12)), 0.0), 4.0);
      float streakBand = gauss(r - 0.54, 0.19);
      color += vec3(1.0, 0.44, 0.13) * streak * streakBand * 0.24;

      // Event horizon: absolute black at the center with an ultra-dark edge.
      float shadow = 1.0 - smoothstep(0.285, 0.355, r);
      color *= 1.0 - shadow;

      // Weak gravitational glow around the whole system.
      float halo = gauss(r, 0.98) * (1.0 - smoothstep(0.60, 1.55, r));
      color += vec3(0.13, 0.015, 0.08) * halo * (0.25 + 0.42 * turbulence);

      // Micro dust around the silhouette, animated and sparse.
      float dustA = pow(max(noise(vec2(cos(ang) * 10.0 + t * .03, sin(ang) * 10.0)), 0.0), 7.0);
      float dustB = pow(max(noise(vec2(cos(ang * 1.6) * 18.0 - t * .02, r * 21.0)), 0.0), 9.0);
      float dustMask = smoothstep(0.55, 1.55, r) * (0.35 + 0.65 * abs(sin(ang * 2.0)));
      color += vec3(0.76, 0.36, 0.58) * (dustA * 0.10 + dustB * 0.075) * dustMask;

      // Directional flare that follows pointer motion very subtly.
      float pointerAngle = atan(u_pointer.y, u_pointer.x);
      float pointerFlare = gauss(r - 0.95, 0.45) * pow(max(0.0, 0.5 + 0.5 * cos(ang - pointerAngle)), 6.0) * ptr;
      color += vec3(0.28, 0.03, 0.20) * pointerFlare * 0.18;

      // Outer fade and photographic vignette.
      float outer = 1.0 - smoothstep(1.20, 1.92, r);
      color *= outer;

      float alpha = clamp(length(color) * 0.98, 0.0, 0.98);
      alpha *= 1.0 - smoothstep(1.26, 1.95, r);
      alpha *= 0.78 + 0.22 * u_motion;

      gl_FragColor = vec4(color, alpha);
    }
  `;

  const compile = (type, source) => {
    const shader = gl.createShader(type);
    gl.shaderSource(shader, source);
    gl.compileShader(shader);
    if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
      console.error("Black hole shader error:", gl.getShaderInfoLog(shader));
      gl.deleteShader(shader);
      return null;
    }
    return shader;
  };

  const vertex = compile(gl.VERTEX_SHADER, vertexSource);
  const fragment = compile(gl.FRAGMENT_SHADER, fragmentSource);
  if (!vertex || !fragment) return;

  const program = gl.createProgram();
  gl.attachShader(program, vertex);
  gl.attachShader(program, fragment);
  gl.linkProgram(program);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
    console.error("Black hole program error:", gl.getProgramInfoLog(program));
    return;
  }

  gl.useProgram(program);
  const position = gl.getAttribLocation(program, "a_position");
  const resolution = gl.getUniformLocation(program, "u_resolution");
  const center = gl.getUniformLocation(program, "u_center");
  const radius = gl.getUniformLocation(program, "u_radius");
  const time = gl.getUniformLocation(program, "u_time");
  const motion = gl.getUniformLocation(program, "u_motion");
  const pointer = gl.getUniformLocation(program, "u_pointer");

  const buffer = gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([
    -1, -1,  1, -1, -1,  1,
    -1,  1,  1, -1,  1,  1
  ]), gl.STATIC_DRAW);
  gl.enableVertexAttribArray(position);
  gl.vertexAttribPointer(position, 2, gl.FLOAT, false, 0, 0);

  let width = 0;
  let height = 0;
  let dpr = 1;
  let cx = 0;
  let cy = 0;
  let radiusPx = 0;
  let px = 0;
  let py = 0;
  let pointerX = 0;
  let pointerY = 0;
  let targetMotion = 1;
  let currentMotion = 1;

  const resize = () => {
    width = innerWidth;
    height = innerHeight;
    dpr = Math.min(devicePixelRatio || 1, width < 700 ? 1.3 : 1.7);
    canvas.width = Math.floor(width * dpr);
    canvas.height = Math.floor(height * dpr);
    canvas.style.width = width + "px";
    canvas.style.height = height + "px";
    gl.viewport(0, 0, canvas.width, canvas.height);

    const mobile = width < 700;
    cx = width * (mobile ? 0.50 : 0.57);
    cy = height * (mobile ? 0.31 : 0.42);
    radiusPx = Math.min(width, height) * (mobile ? 0.35 : 0.50);
  };

  addEventListener("resize", resize, { passive: true });
  addEventListener("pointermove", event => {
    pointerX = (event.clientX / Math.max(width, 1) - .5) * 2;
    pointerY = (event.clientY / Math.max(height, 1) - .5) * 2;
  }, { passive: true });
  addEventListener("scroll", () => {
    targetMotion = 0.78 + Math.min(Math.abs(scrollY) / Math.max(height, 1), 1) * 0.22;
  }, { passive: true });

  resize();
  const start = performance.now();

  const frame = now => {
    const seconds = (now - start) * 0.001;
    currentMotion += (targetMotion - currentMotion) * 0.045;
    px += (pointerX - px) * 0.035;
    py += (pointerY - py) * 0.035;

    // Tiny camera drift: the black hole never feels like a static background image.
    const driftX = Math.sin(seconds * 0.095) * width * 0.012;
    const driftY = Math.cos(seconds * 0.078) * height * 0.010;

    gl.clearColor(0, 0, 0, 0);
    gl.clear(gl.COLOR_BUFFER_BIT);
    gl.useProgram(program);
    gl.uniform2f(resolution, canvas.width, canvas.height);
    gl.uniform2f(center, (cx + driftX + px * 8) * dpr, (height - (cy + driftY + py * 6)) * dpr);
    gl.uniform1f(radius, radiusPx * (1.0 + Math.sin(seconds * 0.13) * 0.012) * dpr);
    gl.uniform1f(time, reduced ? 0.0 : seconds);
    gl.uniform1f(motion, reduced ? 0.8 : currentMotion);
    gl.uniform2f(pointer, px, py);
    gl.drawArrays(gl.TRIANGLES, 0, 6);

    requestAnimationFrame(frame);
  };

  requestAnimationFrame(frame);
});
