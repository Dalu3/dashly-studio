// Adapted from the SmartDuke Pendulum source supplied by the user.
import * as THREE from "three";

/*
 * PENDULUM — the swinging hero.
 *
 * A glossy 3D tile with your logo hangs on a cord below a big headline and swings like a pendulum.
 * The cord is a wiper: on one side of it the question shows ("Need a gift?"), on the other the answer
 * ("We got you."). The question changes only while it's fully hidden behind the cord, so every change
 * you see is the cord crossing the words. Grab the tile and throw it; it swings from there and settles
 * back into its rhythm.
 *
 *   const hero = createPendulum(element, { questions, answer, colors, ... });
 *   hero.update({ answer: "Sorted." });   // change anything, live
 *   hero.destroy();
 *
 * The element holds the markup (see index.html or src/components/PendulumHero.tsx); this file only
 * moves it. The headline font is the element's CSS variable --pd-font.
 */

export const DEFAULTS = {
  questions: [{ text: "Need a hand?", link: "" }], // each question can link somewhere while it's showing
  answer: "We got you.",
  answerLink: "#",          // where the headline goes while the answer is showing
  colors: { bg: "#ff6a2b", ink: "#3a1306", paper: "#fff8f1", tile: "#2a0c03", bg2: "#241008" },
  wipe: false,              // the cord also flips the background to colors.bg2
  speed: 1,                 // 0.5 slow … 1.8 quick
  tileScale: 1,             // 0.7 … 1.5
  letters: "",              // up to three letters on the tile when there's no logo
  logo: "",                 // a picture for the tile: a square PNG/SVG with a see-through background
  uppercase: true,
};

const norm = (qs) => (qs || []).map((q) => (typeof q === "string" ? { text: q, link: "" } : { text: q.text || "", link: q.link || "" })).filter((q) => q.text.trim());

export function createPendulum(el, options = {}) {
  let cfg = { ...DEFAULTS, ...options, colors: { ...DEFAULTS.colors, ...(options.colors || {}) } };
  const $ = (s) => el.querySelector(s);
  const REDUCED = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const lineQ = $(".pd-q"), lineA = $(".pd-a"), qText = $("[data-q]"), aText = $("[data-a]"), sr = $("[data-sr]");
  const svg = $(".pd-cord"), cord = svg.querySelector("line"), knotDot = svg.querySelector("circle");
  const shadow = $(".pd-shadow"), wipe = $(".pd-wipe"), grab = $(".pd-grab"), hit = $(".pd-hit"), canvas = $("canvas.pd-gl");
  let questions = [];

  /* ---------- three.js: the tile ---------- */
  let renderer;
  try { renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true }); }
  catch { el.classList.add("pd-still"); return { update() {}, setPaused() {}, destroy() {} }; } // no WebGL: the words still read
  // Phones draw fewer pixels: the canvas covers the whole hero for one small tile.
  const maxDpr = Math.min(devicePixelRatio, matchMedia("(max-width: 47.999rem)").matches ? 1.5 : 2);
  renderer.setPixelRatio(maxDpr);
  renderer.outputColorSpace = THREE.SRGBColorSpace; renderer.toneMapping = THREE.ACESFilmicToneMapping;
  const scene = new THREE.Scene(), camera = new THREE.OrthographicCamera(0, 1, 0, -1, -2000, 2000); // CSS pixels: the tile meets the 2D cord exactly

  // a small studio for the reflections: soft boxes, and a bounce in the page's colour
  const env = new THREE.Scene();
  const room = new THREE.Mesh(new THREE.SphereGeometry(50, 32, 16), new THREE.MeshBasicMaterial({ side: THREE.BackSide }));
  env.add(room);
  const box = (w, h, p, k) => { const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ color: new THREE.Color(0xffffff).multiplyScalar(k), side: THREE.DoubleSide })); m.position.set(...p); m.lookAt(0, 0, 0); env.add(m); return m; };
  box(30, 10, [-10, 22, 16], 5); box(6, 30, [24, 0, 10], 2.2);
  const bounce = box(40, 14, [0, -20, 10], 1.1);
  const pmrem = new THREE.PMREMGenerator(renderer);
  let envRT = null;
  scene.add(new THREE.DirectionalLight(0xffffff, 1.2).translateX(-1).translateY(2).translateZ(3));

  const shape = new THREE.Shape(), h = 0.5, r = 0.24;
  shape.moveTo(-h + r, -h); shape.lineTo(h - r, -h); shape.quadraticCurveTo(h, -h, h, -h + r); shape.lineTo(h, h - r); shape.quadraticCurveTo(h, h, h - r, h);
  shape.lineTo(-h + r, h); shape.quadraticCurveTo(-h, h, -h, h - r); shape.lineTo(-h, -h + r); shape.quadraticCurveTo(-h, -h, -h + r, -h);
  const geo = new THREE.ExtrudeGeometry(shape, { depth: 0.16, bevelEnabled: true, bevelThickness: 0.07, bevelSize: 0.07, bevelSegments: 8, curveSegments: 24 });
  geo.translate(0, 0, -0.08);
  const body = new THREE.MeshPhysicalMaterial({ roughness: 0.28, clearcoat: 1, clearcoatRoughness: 0.08, envMapIntensity: 1.3 });
  const fc = document.createElement("canvas"); fc.width = fc.height = 512;
  const faceTex = new THREE.CanvasTexture(fc); faceTex.colorSpace = THREE.SRGBColorSpace; faceTex.anisotropy = 8;
  const faceMat = new THREE.MeshPhysicalMaterial({ map: faceTex, transparent: true, roughness: 0.35, clearcoat: 1, clearcoatRoughness: 0.1, emissive: 0xffffff, emissiveMap: faceTex, emissiveIntensity: 0.25 });
  const face = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), faceMat); face.position.z = 0.155;
  const loopMat = new THREE.MeshPhysicalMaterial({ roughness: 0.3, metalness: 0.6 });
  const loop = new THREE.Mesh(new THREE.TorusGeometry(0.07, 0.022, 12, 32), loopMat); loop.position.set(0, 0.6, 0);
  const tile = new THREE.Group(); tile.add(new THREE.Mesh(geo, body), face, loop); scene.add(tile);
  const loopTop = new THREE.Vector3(0, 0.67, 0); // the top of the loop, in the tile's own units: the cord is tied here

  // the last word of the answer gets its own span so it can be highlighted
  const setAnswer = (text) => {
    const cut = text.lastIndexOf(" ") + 1, accent = document.createElement("span");
    accent.className = "pd-accent"; accent.textContent = text.slice(cut);
    aText.replaceChildren(text.slice(0, cut), accent);
  };
  const shade = (hex, k) => { const c = new THREE.Color(hex); c.offsetHSL(0, 0, k); return `#${c.getHexString()}`; };
  const lum = (hex) => { const c = new THREE.Color(hex); return 0.2126 * c.r + 0.7152 * c.g + 0.0722 * c.b; };

  let logoImg = null, logoSrc = "";
  const font = () => getComputedStyle(el).getPropertyValue("--pd-font").trim() || "sans-serif";
  function drawFace() {
    const x = fc.getContext("2d"), { bg } = cfg.colors, letters = (cfg.letters || "").trim().slice(0, 3);
    x.clearRect(0, 0, 512, 512);
    if (logoImg) { // your logo, fitted inside the face
      const k = Math.min(360 / logoImg.width, 360 / logoImg.height);
      x.drawImage(logoImg, 256 - (logoImg.width * k) / 2, 256 - (logoImg.height * k) / 2, logoImg.width * k, logoImg.height * k);
    } else if (letters) { // letters, in the headline font
      x.fillStyle = bg; x.textAlign = "center"; x.textBaseline = "middle";
      x.font = `900 ${letters.length > 2 ? 170 : letters.length > 1 ? 220 : 290}px ${font()}`; x.fillText(letters, 256, 270);
    } else { // barely-there staggered dots over the whole front face
      x.save(); x.beginPath(); x.roundRect(0, 0, 512, 512, 123); x.clip();
      x.fillStyle = bg; x.globalAlpha = 0.05;
      for (let row = 0, y = 32; y < 512; row += 1, y += 45) {
        for (let cx = 32 + (row % 2) * 32; cx < 512; cx += 64) { x.beginPath(); x.arc(cx, y, 7, 0, Math.PI * 2); x.fill(); }
      }
      x.restore();
    }
    faceTex.needsUpdate = true;
  }
  function loadLogo() {
    if (cfg.logo === logoSrc) return; logoSrc = cfg.logo;
    if (!cfg.logo) { logoImg = null; drawFace(); return; }
    const im = new Image(); im.crossOrigin = "anonymous";
    im.onload = () => { if (logoSrc === cfg.logo) { logoImg = im; drawFace(); } };
    im.onerror = () => { logoImg = null; drawFace(); };
    im.src = cfg.logo;
  }

  /* ---------- the settings, onto the page ---------- */
  let q = 0;
  function apply() {
    const { bg, bg2, ink, paper, tile: tileCol } = cfg.colors, s = el.style;
    s.setProperty("--pd-bg", bg); s.setProperty("--pd-bg2", bg2); s.setProperty("--pd-ink", ink); s.setProperty("--pd-paper", paper); s.setProperty("--pd-tile", tileCol);
    s.setProperty("--pd-cord", shade(tileCol, -0.2));
    // with the colour wipe, the question sits on the second colour, in whichever text colour reads best there
    s.setProperty("--pd-qink", Math.abs(lum(paper) - lum(bg2)) > Math.abs(lum(bg) - lum(bg2)) ? paper : bg);
    el.classList.toggle("pd-wipe-on", !!cfg.wipe);
    el.classList.toggle("pd-upper", cfg.uppercase !== false);
    questions = norm(cfg.questions); if (!questions.length) questions = [{ text: "Need a hand?", link: "" }];
    q %= questions.length;
    qText.textContent = questions[q].text; setAnswer(cfg.answer);
    if (sr) sr.textContent = `${questions.map((x) => x.text).join(" ")} ${cfg.answer}`;
    body.color.set(tileCol); loopMat.color.set(shade(tileCol, -0.2));
    room.material.color.set(bg).multiplyScalar(0.35); bounce.material.color.set(bg).multiplyScalar(1.1);
    const next = pmrem.fromScene(env, 0.03); scene.environment = next.texture; envRT?.dispose(); envRT = next;
    drawFace(); loadLogo(); widest = null;
  }

  /* ---------- layout: the tile hangs below the words; only the cord crosses them ---------- */
  let W = 1, H = 1, phone = false, pivot = { x: 0, y: 0 }, L = 0, amp = 0, clear = 0, tileSize = 80, widest = null;
  const ink = (n) => { const rg = document.createRange(); rg.selectNodeContents(n); return rg.getBoundingClientRect(); };
  // the tile follows the hero's height too, so a short hero still has room for the words
  const tileSizeFor = () => Math.min(phone ? Math.min(W * 0.18, 76) : Math.min(Math.max(W * 0.075, 84), 136), H * 0.15) * cfg.tileScale;
  const pivotY = () => -H * (phone ? 0.4 : 0.8); // high above; nearer on phones, so the tile swings in a visible arc
  function measureAll() {
    // the swing is sized for the widest of every question and the answer, so each new question goes in fully hidden
    const hr = el.getBoundingClientRect(), keep = qText.textContent; let l = 1e9, rr = -1e9, t = 1e9, b = -1e9;
    const take = (x) => { l = Math.min(l, x.left - hr.left); rr = Math.max(rr, x.right - hr.left); t = Math.min(t, x.top - hr.top); b = Math.max(b, x.bottom - hr.top); };
    for (const x of questions) { qText.textContent = x.text; take(ink(qText)); }
    qText.textContent = keep; take(ink(aText));
    widest = { l, r: rr, t, b };
  }
  function textBox() {
    if (widest) return widest;
    // Keep the project’s approved semantic typography; fit the swing to its measured text.
    measureAll();
    return widest;
  }
  function layout() {
    W = el.clientWidth; H = el.clientHeight; phone = W < 768; widest = null;
    renderer.setSize(W, H, false);
    camera.left = 0; camera.right = W; camera.top = 0; camera.bottom = -H; camera.updateProjectionMatrix();
    svg.setAttribute("viewBox", `0 0 ${W} ${H}`);
    fit(true);
  }
  function fit(snap) {
    tileSize = tileSizeFor();
    const tb = textBox(); pivot = { x: W / 2, y: pivotY() };
    const Lt = tb.b + tileSize * 1.05 - pivot.y;                       // the tile's centre, just below the words
    let a = Math.atan((Math.max(W / 2 - tb.l, tb.r - W / 2) + (phone ? 12 : 26)) / (tb.t - pivot.y)); // the cord clears the words
    clear = a; // the smallest angle at which the cord misses every word
    a = Math.min(a * (phone ? 2.7 : 1.18), Math.asin(Math.min(0.98, (W / 2 + tileSize * (phone ? 1.0 : -0.75)) / Lt))); // wide on phones: the tile swings partly off the screen
    // ease toward new values, so a longer question widens the swing smoothly
    L = snap || !L ? Lt : L + (Lt - L) * 0.15; amp = snap || !amp ? a : amp + (a - amp) * 0.15;
  }
  const ro = new ResizeObserver(() => layout()); ro.observe(el);
  const refit = () => { widest = null; drawFace(); };
  document.fonts?.addEventListener?.("loadingdone", refit);

  /* ---------- the swing: a steady rhythm plus whatever you throw at it ---------- */
  let phase = 0, kick = 0, kickV = 0, theta = 0, omega = 0, lastSide = 1, dragging = null, hist = [];
  function step(dt) {
    phase += (Math.PI * 2 * dt) / (3.4 / cfg.speed);
    // with reduced motion the cord rests just left of the words, never across them
    const steady = REDUCED ? -clear : amp * Math.sin(phase);
    if (dragging) { kick = dragging.theta - steady; kickV = 0; }
    else { kickV += (-kick * 7 - kickV * 1.1) * dt; kick += kickV * dt; } // a soft spring: a throw swings for a while
    const prev = theta; theta = Math.max(-1.2, Math.min(1.2, steady + kick)); omega = (theta - prev) / Math.max(1e-4, dt);
  }
  // the cord as a wiper: clip to one side of its line
  function half(dx, dy, keepRight) {
    const pts = [[0, 0], [W, 0], [W, H], [0, H]], out = [], px = pivot.x, py = pivot.y;
    const side = (x, y) => (dx * (y - py) - dy * (x - px)) * (keepRight ? -1 : 1);
    for (let i = 0; i < 4; i++) {
      const a = pts[i], b = pts[(i + 1) % 4], sa = side(...a), sb = side(...b);
      if (sa >= 0) out.push(a);
      if ((sa >= 0) !== (sb >= 0)) { const t = sa / (sa - sb); out.push([a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t]); }
    }
    return out.length ? `polygon(${out.map(([x, y]) => `${x.toFixed(1)}px ${y.toFixed(1)}px`).join(",")})` : "polygon(0 0,0 0,0 0)";
  }

  /* ---------- grab and throw (only the tile itself takes the pointer, so the page still scrolls) ---------- */
  const local = (e) => { const b = el.getBoundingClientRect(); return { x: e.clientX - b.left, y: e.clientY - b.top }; };
  const down = (e) => { dragging = { theta }; hist = []; grab.setPointerCapture(e.pointerId); };
  const move = (e) => {
    if (!dragging) return; const p = local(e); dragging.theta = Math.atan2(p.x - pivot.x, p.y - pivot.y);
    hist.push({ t: performance.now(), a: dragging.theta }); if (hist.length > 6) hist.shift();
  };
  const release = () => {
    if (!dragging) return;
    const v = hist.length > 1 ? (hist[hist.length - 1].a - hist[0].a) / Math.max(0.016, (hist[hist.length - 1].t - hist[0].t) / 1000) : 0;
    dragging = null; kickV = Math.max(-6, Math.min(6, v));
  };
  grab.addEventListener("pointerdown", down); grab.addEventListener("pointermove", move);
  grab.addEventListener("pointerup", release); grab.addEventListener("pointercancel", release);
  grab.addEventListener("lostpointercapture", release);
  const keydown = (event) => {
    if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
      event.preventDefault(); kickV = event.key === "ArrowLeft" ? -1.5 : 1.5;
    }
  };
  grab.addEventListener("keydown", keydown);

  // the headline links to the question on show, or to answerLink while the answer is up
  let lastHref = "", lastLabel = "";
  const setLink = (showingQ) => {
    const href = (showingQ && questions[q].link) || cfg.answerLink || "#";
    if (href !== lastHref) { hit.setAttribute("href", href); lastHref = href; }
    const label = showingQ ? questions[q].text : cfg.answer;
    if (label !== lastLabel) { hit.setAttribute("aria-label", label); lastLabel = label; } // only on change: it runs every frame
  };

  /* ---------- frame: only while the hero is on screen ---------- */
  let paused = false;
  let visible = true, started = false, raf = 0, last = performance.now(), alive = true;
  const io = new IntersectionObserver(([e]) => { visible = e.isIntersecting; if (visible && started && !raf && alive) { last = performance.now(); raf = requestAnimationFrame(frame); } });
  io.observe(el);
  // Slow devices: if frames keep taking long, render fewer pixels (2x -> 1.5x -> 1x).
  // It only ever steps down, and a hidden tab or a pause never counts as slow.
  let dpr = maxDpr, slowMs = 0, slowFrames = 0;
  function watchSpeed(gap) {
    if (dpr <= 1 || gap > 100) { slowMs = 0; slowFrames = 0; return; } // a long gap is a tab switch, not slowness
    slowMs += gap; slowFrames += 1;
    if (slowFrames < 45) return;
    const average = slowMs / slowFrames; slowMs = 0; slowFrames = 0;
    if (average > 40) { dpr = Math.max(1, dpr - 0.5); renderer.setPixelRatio(dpr); renderer.setSize(W, H, false); }
  }
  // The first frames are drawn unseen with the cord at rest: the textures upload
  // and the page finishes loading, so the swing never starts on a stutter.
  let live = false, calm = 0, waited = 0;
  function warmUp(gap) {
    calm = gap < 45 ? calm + 1 : 0; waited += Math.min(Math.max(gap, 0), 100);
    if (calm < 6 && waited < 1500) return;
    live = true; el.classList.add("pd-live"); // fade the pendulum in
  }
  function frame(now) {
    raf = 0; if (!visible || !alive) return;
    const gap = now - last;
    if (live) watchSpeed(gap);
    const dt = Math.min(0.033, (now - last) / 1000); last = now;
    fit(false);
    if (!live) theta = REDUCED ? -clear : -amp;
    else if (!paused) step(dt);
    const tx = pivot.x + Math.sin(theta) * L, ty = pivot.y + Math.cos(theta) * L;
    // the tile first: it hangs from its loop, turning a little round the cord as it swings
    tile.position.set(tx, -ty, 0); tile.scale.setScalar(tileSize);
    tile.rotation.set(0.1 + omega * 0.03, -theta * 0.45 + omega * 0.08, theta); tile.updateMatrixWorld();
    // then the cord, tied to where the loop really is on screen
    const k = loopTop.clone().applyMatrix4(tile.matrixWorld), kx = k.x, ky = -k.y;
    cord.setAttribute("x1", pivot.x); cord.setAttribute("y1", pivot.y); cord.setAttribute("x2", kx); cord.setAttribute("y2", ky);
    knotDot.setAttribute("cx", kx); knotDot.setAttribute("cy", ky);
    // the wipe follows the cord exactly: on one side the question, on the other the answer
    const len = Math.hypot(kx - pivot.x, ky - pivot.y) || 1, dx = (kx - pivot.x) / len, dy = (ky - pivot.y) / len;
    const qClip = half(dx, dy, true);
    lineQ.style.clipPath = qClip; lineA.style.clipPath = half(dx, dy, false);
    wipe.style.clipPath = cfg.wipe ? qClip : "";
    // the question is fully hidden when the tile turns back at the far right: the next one goes in then
    const side = Math.sign(omega);
    if (side < 0 && lastSide > 0 && theta > amp * 0.55 && !dragging && questions.length > 1) { q = (q + 1) % questions.length; qText.textContent = questions[q].text; }
    if (side) lastSide = side;
    setLink(theta > 0);
    shadow.style.width = shadow.style.height = `${tileSize * 1.1}px`;
    shadow.style.transform = `translate(${tx - tileSize * 0.27}px, ${ty - tileSize * 0.13}px) rotate(${theta}rad)`;
    grab.style.width = grab.style.height = `${tileSize * 1.3}px`;
    grab.style.transform = `translate(${tx - tileSize * 0.65}px, ${ty - tileSize * 0.65}px)`;
    renderer.render(scene, camera);
    if (!live) warmUp(gap);
    raf = requestAnimationFrame(frame);
  }

  apply(); layout(); el.classList.add("pd-on");
  // Start at rest at the far left, where the cord clears the words: the question
  // stays whole, as it read before the pendulum arrived, then swings into view.
  phase = -Math.PI / 2; theta = REDUCED ? -clear : -amp;
  document.fonts?.ready.then(() => { if (alive) { refit(); layout(); } });
  // Compiling the glossy materials on the first draw stalls slower devices for a
  // moment, so let the GPU do it in the background and start swinging after.
  const start = () => { started = true; if (alive && visible && !raf) { last = performance.now(); raf = requestAnimationFrame(frame); } };
  const compiled = renderer.compileAsync ? renderer.compileAsync(scene, camera) : Promise.resolve();
  // Also wait for the fonts (they change the swing's size) and for the rest of
  // the page to load, but never longer than a couple of seconds.
  const loaded = new Promise((done) => {
    if (document.readyState === "complete") done(); else addEventListener("load", done, { once: true });
  });
  const patience = new Promise((done) => setTimeout(done, 2500));
  Promise.race([Promise.allSettled([compiled, document.fonts?.ready, loaded]), patience]).then(start);

  return {
    /** change any option live, e.g. update({ colors: { bg: "#111" }, questions: ["Need a gift?"] }) */
    setPaused(value) { paused = value; },
    update(next = {}) {
      const restart = next.questions !== undefined;
      cfg = { ...cfg, ...next, colors: { ...cfg.colors, ...(next.colors || {}) } };
      if (restart) q = 0;
      apply(); layout();
    },
    destroy() {
      alive = false; el.classList.remove("pd-on", "pd-live"); cancelAnimationFrame(raf); io.disconnect(); ro.disconnect();
      document.fonts?.removeEventListener?.("loadingdone", refit);
      grab.removeEventListener("pointerdown", down); grab.removeEventListener("pointermove", move);
      grab.removeEventListener("pointerup", release); grab.removeEventListener("pointercancel", release);
      grab.removeEventListener("lostpointercapture", release); grab.removeEventListener("keydown", keydown);
      // three.js is still polling the materials while they compile: free them after.
      compiled.finally(() => {
        scene.traverse((object) => { if (object.isMesh) object.geometry.dispose(); });
        env.traverse((object) => { if (object.isMesh) { object.geometry.dispose(); object.material.dispose(); } });
        body.dispose(); faceMat.dispose(); faceTex.dispose(); loopMat.dispose();
        envRT?.dispose(); pmrem.dispose(); renderer.dispose();
      });
    },
  };
}
