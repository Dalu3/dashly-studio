// src/lib/motion/devices.js
import * as THREE from "three";
var TAU = Math.PI * 2;
var clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
var ease = (t) => {
  t = clamp(t);
  return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
};
var mix = (a, b, t) => a + (b - a) * t;
var DEVICES = [
  { id: "phone", name: "Phone" },
  { id: "tablet", name: "Tablet" },
  { id: "laptop", name: "Laptop" },
  { id: "combo", name: "Laptop + phone" }
];
var DV_MOTIONS = [
  { id: "hero", name: "Hero rise", hint: "Rises from lying back to face you, then the page scrolls" },
  { id: "float", name: "Float", hint: "Hovers and sways while the page scrolls" },
  { id: "turn", name: "Turn", hint: "Swings from one three-quarter view to the other" },
  { id: "scroll", name: "Straight on", hint: "Faces the camera, only the page moves" },
  { id: "orbit", name: "Orbit", hint: "The camera arcs round the device" },
  { id: "spin", name: "Spin", hint: "One full turn, back and all" },
  { id: "open", name: "Open lid", hint: "The laptop opens, then the page scrolls" }
];
var DV_FINISHES = [
  { value: "black", label: "Black", color: "#2a2b2e" },
  { value: "silver", label: "Silver", color: "#d6d8db" },
  { value: "natural", label: "Natural", color: "#b8afa3" },
  { value: "blue", label: "Blue", color: "#3e4a5e" }
];
var DV_DEFAULTS = {
  device: "phone",
  screen: "/devices/dewly",
  // a sample in public/ (adds -desktop.jpg / -mobile.jpg), or "" for your uploads
  motion: "hero",
  finish: "black",
  scroll: 1,
  // how far down the page the screen travels
  speed: 1,
  tilt: 0.1,
  zoom: 1,
  shadow: 0.5,
  glare: 0.4,
  bg: { c1: "#ece7df", c2: "#cdc4b8", type: "radial" },
  light: { exposure: 1, rim: 0.6 },
  ratio: "1:1",
  hover: "tilt",
  // in the live preview the device follows the cursor: none | tilt | look | spin
  hoverAmount: 0.5,
  duration: 10
};
function scrollAt(p) {
  const K = [[0, 0], [0.14, 0], [0.32, 0.33], [0.4, 0.33], [0.58, 0.66], [0.66, 0.66], [0.84, 1], [0.9, 1], [1, 0]];
  for (let i = 1; i < K.length; i++) if (p <= K[i][0]) {
    const [a, va] = K[i - 1], [b, vb] = K[i];
    return mix(va, vb, ease((p - a) / (b - a)));
  }
  return 0;
}
function roundedRect(w, h, r) {
  const s = new THREE.Shape(), x = -w / 2, y = -h / 2;
  s.moveTo(x + r, y);
  s.lineTo(x + w - r, y);
  s.quadraticCurveTo(x + w, y, x + w, y + r);
  s.lineTo(x + w, y + h - r);
  s.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
  s.lineTo(x + r, y + h);
  s.quadraticCurveTo(x, y + h, x, y + h - r);
  s.lineTo(x, y + r);
  s.quadraticCurveTo(x, y, x + r, y);
  return s;
}
function panel(w, h, r) {
  const g = new THREE.ShapeGeometry(roundedRect(w, h, r), 24), p = g.attributes.position, uv = g.attributes.uv;
  for (let i = 0; i < p.count; i++) uv.setXY(i, p.getX(i) / w + 0.5, p.getY(i) / h + 0.5);
  return g;
}
function slab(w, h, d, r, bevel = 0.12) {
  const g = new THREE.ExtrudeGeometry(roundedRect(w - bevel * 2, h - bevel * 2, Math.max(0.01, r - bevel)), { depth: d - bevel * 2, bevelEnabled: true, bevelThickness: bevel, bevelSize: bevel, bevelSegments: 5, curveSegments: 24 });
  g.translate(0, 0, -(d - bevel * 2) / 2);
  return g;
}
function createDevices() {
  const glCanvas = document.createElement("canvas");
  const renderer = new THREE.WebGLRenderer({ canvas: glCanvas, antialias: true, alpha: true, preserveDrawingBuffer: false });
  renderer.setPixelRatio(1);
  renderer.toneMapping = THREE.NeutralToneMapping ?? THREE.ACESFilmicToneMapping;
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(24, 1, 1, 800);
  const maxAniso = renderer.capabilities.getMaxAnisotropy();
  const envScene = new THREE.Scene();
  envScene.add(new THREE.Mesh(new THREE.SphereGeometry(80, 32, 16), new THREE.MeshBasicMaterial({ color: 9079434, side: THREE.BackSide })));
  const wallMat = new THREE.MeshBasicMaterial({ color: 16777215, side: THREE.DoubleSide });
  const wall = new THREE.Mesh(new THREE.PlaneGeometry(160, 100), wallMat);
  wall.position.set(0, 0, -50);
  envScene.add(wall);
  const boxes = [];
  const softbox = (w, h, pos, k, role) => {
    const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ color: 16777215, side: THREE.DoubleSide }));
    m.position.set(...pos);
    m.lookAt(0, 0, 0);
    envScene.add(m);
    boxes.push({ m, k, role });
  };
  softbox(30, 40, [-34, 14, 30], 3, "key");
  softbox(6, 44, [30, 2, -8], 4.5, "rim");
  softbox(10, 40, [36, 4, 14], 1.5, "fill");
  softbox(50, 18, [0, 40, 6], 2.2, "top");
  softbox(14, 30, [10, 10, 40], 2.6, "glare");
  const pmrem = new THREE.PMREMGenerator(renderer);
  let envRT = null, envKey = "";
  function relight(P2) {
    const k = `${P2.bg.c1}|${P2.light.rim}`;
    if (k === envKey) return;
    envKey = k;
    wallMat.color.set(P2.bg.c1);
    for (const b of boxes) b.m.material.color.setScalar(b.role === "rim" ? b.k * (0.2 + P2.light.rim * 1.4) : b.k);
    const next = pmrem.fromScene(envScene, 0.04);
    scene.environment = next.texture;
    envRT?.dispose();
    envRT = next;
  }
  scene.add(new THREE.DirectionalLight(16777215, 0.6).translateX(-20).translateY(26).translateZ(30));
  const shadowTex = (() => {
    const c = document.createElement("canvas");
    c.width = c.height = 256;
    const x = c.getContext("2d"), g = x.createRadialGradient(128, 128, 0, 128, 128, 128);
    g.addColorStop(0, "rgba(0,0,0,0.55)");
    g.addColorStop(0.45, "rgba(0,0,0,0.2)");
    g.addColorStop(1, "rgba(0,0,0,0)");
    x.fillStyle = g;
    x.fillRect(0, 0, 256, 256);
    return new THREE.CanvasTexture(c);
  })();
  const shadow = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), new THREE.MeshBasicMaterial({ map: shadowTex, transparent: true, depthWrite: false, color: 0 }));
  shadow.rotation.x = -Math.PI / 2;
  scene.add(shadow);
  const rig = new THREE.Group();
  scene.add(rig);
  const metal = new THREE.MeshPhysicalMaterial({ color: 2763566, metalness: 0.9, roughness: 0.32, clearcoat: 0.3 });
  const black = new THREE.MeshPhysicalMaterial({ color: 328966, roughness: 0.4, metalness: 0.2 });
  const glass = new THREE.MeshPhysicalMaterial({ color: 0, roughness: 0.06, metalness: 0, clearcoat: 1, clearcoatRoughness: 0.03, transparent: true, blending: THREE.AdditiveBlending, depthWrite: false });
  const screens = [];
  const tex = (img) => {
    const t = new THREE.Texture(img);
    t.colorSpace = THREE.SRGBColorSpace;
    t.anisotropy = maxAniso;
    t.generateMipmaps = true;
    t.minFilter = THREE.LinearMipmapLinearFilter;
    t.needsUpdate = true;
    return t;
  };
  let lid = null, size = { w: 10, h: 10, d: 10 };
  function screen(parent, w, h, r, kind, z) {
    const m = new THREE.MeshBasicMaterial({ toneMapped: false });
    const s = new THREE.Mesh(panel(w, h, r), m);
    s.position.z = z;
    parent.add(s);
    const gl = new THREE.Mesh(panel(w, h, r), glass);
    gl.position.z = z + 0.01;
    gl.renderOrder = 2;
    parent.add(gl);
    screens.push({ mat: m, aspect: w / h, kind });
  }
  function phone(kind = "mobile") {
    const g = new THREE.Group(), W = 7.15, H = 14.7, D = 0.8, R = 1.15;
    g.add(new THREE.Mesh(slab(W, H, D, R, 0.16), metal));
    const front = new THREE.Mesh(panel(W - 0.12, H - 0.12, R - 0.06), black);
    front.position.z = D / 2 + 2e-3;
    g.add(front);
    screen(g, W - 0.62, H - 0.62, R - 0.32, kind, D / 2 + 6e-3);
    const island = new THREE.Mesh(panel(2, 0.58, 0.29), new THREE.MeshBasicMaterial({ color: 0 }));
    island.position.set(0, H / 2 - 0.85, D / 2 + 0.02);
    g.add(island);
    const back = new THREE.Mesh(panel(W - 0.1, H - 0.1, R - 0.05), metal);
    back.rotation.y = Math.PI;
    back.position.z = -D / 2 - 2e-3;
    g.add(back);
    const cam = new THREE.Mesh(slab(2.9, 2.9, 0.18, 0.75, 0.05), metal);
    cam.position.set(-W / 2 + 1.85, H / 2 - 1.85, -D / 2 - 0.09);
    g.add(cam);
    for (const [x, y] of [[-0.62, 0.62], [-0.62, -0.62], [0.62, 0]]) {
      const l = new THREE.Mesh(new THREE.CylinderGeometry(0.42, 0.42, 0.22, 32), black);
      l.rotation.x = Math.PI / 2;
      l.position.set(cam.position.x + x, cam.position.y + y, -D / 2 - 0.2);
      g.add(l);
    }
    for (const [y, h] of [[2.6, 1.6], [0.6, 1.6]]) {
      const b = new THREE.Mesh(new THREE.BoxGeometry(0.12, h, 0.32), metal);
      b.position.set(-W / 2 - 0.03, y, 0);
      g.add(b);
    }
    const pw = new THREE.Mesh(new THREE.BoxGeometry(0.12, 2.4, 0.32), metal);
    pw.position.set(W / 2 + 0.03, 1.8, 0);
    g.add(pw);
    return { g, w: W, h: H, d: D };
  }
  function tablet() {
    const g = new THREE.Group(), W = 17.8, H = 24.8, D = 0.62, R = 1.3;
    g.add(new THREE.Mesh(slab(W, H, D, R, 0.12), metal));
    const front = new THREE.Mesh(panel(W - 0.1, H - 0.1, R - 0.05), black);
    front.position.z = D / 2 + 2e-3;
    g.add(front);
    screen(g, W - 1.5, H - 1.5, 0.7, "mobile", D / 2 + 6e-3);
    return { g, w: W, h: H, d: D };
  }
  function keyboardTex() {
    const c = document.createElement("canvas");
    c.width = 1024;
    c.height = 420;
    const x = c.getContext("2d");
    x.fillStyle = "#2b2c30";
    x.fillRect(0, 0, 1024, 420);
    const rows = [14, 14, 13, 12, 11], kw = 1024 / 14.6;
    rows.forEach((n, r) => {
      const off = (14.6 - n) * kw / 2;
      for (let i = 0; i < n; i++) {
        x.fillStyle = "#0b0b0c";
        x.beginPath();
        x.roundRect(off + i * kw + 4, 14 + r * 66, kw - 8, 56, 8);
        x.fill();
      }
    });
    x.fillStyle = "#0b0b0c";
    x.beginPath();
    x.roundRect(1024 * 0.3, 14 + 5 * 66, 1024 * 0.4, 56, 8);
    x.fill();
    return tex(c);
  }
  function laptop() {
    const g = new THREE.Group(), W = 30.4, D = 21.2, T = 0.95, LH = 20.6, LT = 0.5;
    const base = new THREE.Group();
    g.add(base);
    const bm = new THREE.Mesh(slab(W, D, T, 1, 0.2), metal);
    bm.rotation.x = -Math.PI / 2;
    base.add(bm);
    const kb = new THREE.Mesh(new THREE.PlaneGeometry(W * 0.8, D * 0.36), new THREE.MeshStandardMaterial({ map: keyboardTex(), roughness: 0.7 }));
    kb.rotation.x = -Math.PI / 2;
    kb.position.set(0, T / 2 + 0.01, -D * 0.17);
    base.add(kb);
    const tp = new THREE.Mesh(panel(W * 0.4, D * 0.3, 0.5), new THREE.MeshPhysicalMaterial({ color: metal.color, metalness: 0.6, roughness: 0.5 }));
    tp.rotation.x = -Math.PI / 2;
    tp.position.set(0, T / 2 + 0.012, D * 0.24);
    base.add(tp);
    const hinge = new THREE.Group();
    hinge.position.set(0, T / 2, -D / 2 + 0.2);
    g.add(hinge);
    const lidBody = new THREE.Mesh(slab(W, LH, LT, 1, 0.15), metal);
    lidBody.position.set(0, LH / 2, -LT / 2);
    hinge.add(lidBody);
    const face = new THREE.Group();
    face.position.set(0, LH / 2, 0);
    hinge.add(face);
    const bez = new THREE.Mesh(panel(W - 0.15, LH - 0.15, 0.95), black);
    bez.position.z = 3e-3;
    face.add(bez);
    screen(face, W - 1.4, LH - 2, 0.25, "desktop", 8e-3);
    face.children[face.children.length - 2].position.y = 0.35;
    face.children[face.children.length - 1].position.y = 0.35;
    lid = hinge;
    return { g, w: W, h: LH, d: D, base: T };
  }
  function build(P2) {
    rig.clear();
    screens.length = 0;
    lid = null;
    metal.color.set(DV_FINISHES.find((f) => f.value === P2.finish)?.color || "#2a2b2e");
    if (P2.device === "phone") {
      const d = phone();
      rig.add(d.g);
      size = { w: d.w, h: d.h, d: d.d, kind: "phone" };
    } else if (P2.device === "tablet") {
      const d = tablet();
      rig.add(d.g);
      size = { w: d.w, h: d.h, d: d.d, kind: "tablet" };
    } else {
      const d = laptop();
      d.g.position.y = -d.h * 0.42;
      rig.add(d.g);
      size = { w: d.w, h: d.h * 1.05, d: d.d, kind: "laptop" };
      if (P2.device === "combo") {
        const ph = phone();
        ph.g.scale.setScalar(1.05);
        ph.g.position.set(d.w * 0.46, -d.h * 0.42 + ph.h * 0.5 * 1.05 - d.base * 0 + 0.5, d.d * 0.38);
        ph.g.rotation.y = -0.35;
        rig.add(ph.g);
        size = { w: d.w * 1.35, h: d.h * 1.05, d: d.d, kind: "combo" };
      }
    }
  }
  let P = null, shots = { desktop: null, mobile: null }, sig = "";
  function apply(next, imgs) {
    P = next;
    if (imgs) shots = imgs;
    const s = JSON.stringify([P.device, P.finish]) + (shots.desktop?.src || "") + (shots.mobile?.src || "");
    if (s !== sig) {
      build(P);
      sig = s;
      for (const sc of screens) {
        const img = sc.kind === "desktop" ? shots.desktop || shots.mobile : shots.mobile || shots.desktop;
        sc.img = img;
        sc.mat.map = img ? tex(img) : null;
        sc.mat.color.set(img ? 16777215 : 1118481);
        sc.mat.needsUpdate = true;
      }
    }
    relight(P);
    renderer.toneMappingExposure = P.light.exposure;
    glass.opacity = 1;
    glass.clearcoat = P.glare;
    glass.envMapIntensity = P.glare * 1.4;
  }
  function place(sc, s) {
    const t = sc.mat.map;
    if (!t || !sc.img) return;
    const iw = sc.img.naturalWidth || sc.img.width, ih = sc.img.naturalHeight || sc.img.height;
    const f = iw / sc.aspect / ih;
    if (f < 1) {
      t.repeat.set(1, f);
      t.offset.set(0, (1 - f) * (1 - s));
    } else {
      t.repeat.set(1 / f, 1);
      t.offset.set((1 - 1 / f) / 2, 0);
    }
  }
  const ptr = { x: 0, y: 0, on: 0, sx: 0, sy: 0, f: 0 };
  function hoverNow(live) {
    const m = P.hover || "none", on = live && ptr.on && m !== "none" ? 1 : 0;
    ptr.f += (on - ptr.f) * 0.12;
    ptr.sx += (ptr.x - ptr.sx) * 0.12;
    ptr.sy += (ptr.y - ptr.sy) * 0.12;
    const a = ptr.f * (P.hoverAmount ?? 0.5) * 2;
    return { m, x: ptr.sx * a, y: ptr.sy * a };
  }
  function renderTo(canvas, w, h, t, live = false) {
    if (!P) return;
    if (canvas !== glCanvas) {
      canvas.width = w;
      canvas.height = h;
    }
    if (glCanvas.width !== w || glCanvas.height !== h) renderer.setSize(w, h, false);
    const aspect = w / h, p = (t / P.duration * P.speed % 1 + 1) % 1;
    const laptopish = size.kind === "laptop" || size.kind === "combo";
    let ry = laptopish ? -0.18 : -0.28, rx = 0, rz = 0, y = 0, camA = 0, push = 1, open = 1, scrollP = p;
    const sw = Math.sin(p * TAU);
    switch (P.motion) {
      case "hero": {
        const up = ease(clamp(p / 0.22)), down = ease(clamp((p - 0.9) / 0.1));
        const k = up * (1 - down);
        rx = -1.05 * (1 - k);
        ry *= k;
        push = 1.25 - 0.25 * k;
        y = -size.h * 0.12 * (1 - k);
        ry += sw * 0.06 * k;
        scrollP = clamp((p - 0.18) / 0.72);
        break;
      }
      case "float":
        ry += sw * 0.18;
        rx = Math.sin(p * TAU * 2) * 0.04;
        y = Math.sin(p * TAU * 2) * size.h * 0.02;
        break;
      case "turn":
        ry = sw * (laptopish ? 0.42 : 0.55);
        break;
      case "scroll":
        ry = 0;
        break;
      case "orbit":
        ry = 0;
        camA = -0.6 + 1.2 * (0.5 - 0.5 * Math.cos(p * TAU));
        break;
      case "spin":
        ry = ry + ease(p) * TAU;
        break;
      case "open": {
        const o = ease(clamp(p / 0.25)), c = ease(clamp((p - 0.9) / 0.1));
        open = o * (1 - c);
        scrollP = clamp((p - 0.2) / 0.7);
        break;
      }
    }
    const hv = hoverNow(live);
    if (hv.m === "tilt") {
      ry += hv.x * 0.35;
      rx -= hv.y * 0.25;
    } else if (hv.m === "spin") ry += hv.x * Math.PI;
    else if (hv.m === "look") camA -= hv.x * 0.45;
    if (lid) lid.rotation.x = mix(Math.PI / 2 - 0.02, -0.3, P.motion === "open" ? open : 1);
    const s = scrollAt(scrollP) * P.scroll;
    for (const sc of screens) place(sc, s);
    rig.rotation.set(rx + (laptopish ? 0.08 : 0), ry, rz);
    rig.position.y = y;
    const fit = Math.max(size.h * (laptopish ? 1.2 : 1.36), size.w * 1.25 / Math.min(aspect, 2));
    const dist = fit / (2 * Math.tan(THREE.MathUtils.degToRad(12))) * 1.05 / P.zoom * push;
    const el = P.tilt + (hv.m === "look" ? hv.y * 0.25 : 0);
    camera.aspect = aspect;
    camera.position.set(Math.sin(camA) * dist * Math.cos(el), Math.sin(el) * dist, Math.cos(camA) * dist * Math.cos(el));
    camera.lookAt(0, laptopish ? 0 : 0, 0);
    camera.updateProjectionMatrix();
    const floor = laptopish ? -size.h * 0.42 - 0.6 : -size.h * 0.62;
    shadow.position.set(0, floor + y * 0.2, laptopish ? 0 : 0);
    const sh = laptopish ? size.w * 1.5 : size.w * 2.6;
    shadow.scale.set(sh, sh * (laptopish ? 0.6 : 0.45), 1);
    shadow.material.opacity = P.shadow * (laptopish ? 1 : 0.8);
    renderer.render(scene, camera);
    // In the case study the transparent WebGL surface is displayed directly.
    if (canvas === glCanvas) return;
    const x = canvas.getContext("2d");
    if (P.bg.type === "solid") {
      x.fillStyle = P.bg.c1;
      x.fillRect(0, 0, w, h);
    } else if (P.bg.type === "linear") {
      const g = x.createLinearGradient(0, 0, 0, h);
      g.addColorStop(0, P.bg.c1);
      g.addColorStop(1, P.bg.c2);
      x.fillStyle = g;
      x.fillRect(0, 0, w, h);
    } else {
      const g = x.createRadialGradient(w / 2, h * 0.42, 0, w / 2, h * 0.5, Math.max(w, h) * 0.75);
      g.addColorStop(0, P.bg.c1);
      g.addColorStop(1, P.bg.c2);
      x.fillStyle = g;
      x.fillRect(0, 0, w, h);
    }
    x.drawImage(glCanvas, 0, 0, w, h);
  }
  return {
    apply,
    renderTo,
    renderer,
    pointer(x, y, on) {
      ptr.x = x;
      ptr.y = y;
      ptr.on = on ? 1 : 0;
    },
    get ready() {
      return !!P;
    },
    get project() {
      return P;
    },
    dispose() {
      envRT?.dispose();
      pmrem.dispose();
      renderer.dispose();
      renderer.forceContextLoss();
    }
  };
}
var DV_PRESETS = [
  { id: "dewly-phone", name: "Skincare \xB7 phone", patch: { device: "phone", screen: "/devices/dewly", motion: "hero", finish: "natural", bg: { c1: "#f5e6d6", c2: "#e0c3a5", type: "radial" }, ratio: "4:5" } },
  { id: "sorso-phone", name: "Soda \xB7 phone", patch: { device: "phone", screen: "/devices/sorso", motion: "turn", finish: "blue", bg: { c1: "#3a5bff", c2: "#14228f", type: "radial" }, ratio: "9:16" } },
  { id: "passage-laptop", name: "Lookbook \xB7 laptop", patch: { device: "laptop", screen: "/devices/passage", motion: "open", finish: "silver", bg: { c1: "#f2efe9", c2: "#d4cfc6", type: "radial" }, ratio: "16:9", tilt: 0.16 } },
  { id: "dewly-combo", name: "Skincare \xB7 both", patch: { device: "combo", screen: "/devices/dewly", motion: "float", finish: "silver", bg: { c1: "#f7efe6", c2: "#dccbb8", type: "radial" }, ratio: "16:9", tilt: 0.14 } },
  { id: "sorso-laptop", name: "Soda \xB7 laptop", patch: { device: "laptop", screen: "/devices/sorso", motion: "orbit", finish: "black", bg: { c1: "#2b2d33", c2: "#0c0d10", type: "radial" }, ratio: "16:9", tilt: 0.14 } },
  { id: "passage-tablet", name: "Lookbook \xB7 tablet", patch: { device: "tablet", screen: "/devices/passage", motion: "float", finish: "silver", bg: { c1: "#efebe4", c2: "#cfc8bd", type: "radial" }, ratio: "4:5" } },
  { id: "passage-phone", name: "Lookbook \xB7 phone", patch: { device: "phone", screen: "/devices/passage", motion: "spin", finish: "black", bg: { c1: "#e9e6e0", c2: "#bdb7ad", type: "radial" }, ratio: "1:1" } },
  { id: "sorso-combo", name: "Soda \xB7 both", patch: { device: "combo", screen: "/devices/sorso", motion: "turn", finish: "black", bg: { c1: "#ffd23f", c2: "#f0a100", type: "radial" }, ratio: "16:9", tilt: 0.12 } },
  { id: "dewly-tablet-float", name: "Skincare \xB7 float", patch: { device: "tablet", screen: "/devices/dewly", motion: "float", finish: "silver", bg: { c1: "#f7ebe0", c2: "#e2c8ae", type: "radial" }, ratio: "4:5" } },
  { id: "sorso-night", name: "Soda \xB7 night", patch: { device: "combo", screen: "/devices/sorso", motion: "orbit", finish: "black", bg: { c1: "#1a1d33", c2: "#05060d", type: "radial" }, light: { exposure: 1, rim: 0.9 }, ratio: "16:9" } },
  { id: "passage-spin", name: "Lookbook \xB7 spin", patch: { device: "phone", screen: "/devices/passage", motion: "spin", finish: "natural", bg: { c1: "#ece7dd", c2: "#c9c0b0", type: "radial" }, ratio: "9:16" } },
  { id: "dewly-night", name: "Skincare \xB7 dark", patch: { device: "laptop", screen: "/devices/dewly", motion: "open", finish: "black", bg: { c1: "#1d1e23", c2: "#060607", type: "radial" }, light: { exposure: 1.1, rim: 0.9 }, glare: 0.6, ratio: "16:9" } },
  { id: "sorso-tablet", name: "Soda \xB7 yellow", patch: { device: "tablet", screen: "/devices/sorso", motion: "turn", finish: "blue", bg: { c1: "#ffe27a", c2: "#f0a800", type: "radial" }, ratio: "1:1" } },
  { id: "passage-combo-blue", name: "Lookbook \xB7 blue", patch: { device: "combo", screen: "/devices/passage", motion: "hero", finish: "silver", bg: { c1: "#e3e9f0", c2: "#aab6c6", type: "radial" }, ratio: "16:9" } }
];
export {
  DEVICES,
  DV_DEFAULTS,
  DV_FINISHES,
  DV_MOTIONS,
  DV_PRESETS,
  createDevices
};