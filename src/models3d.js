import {
  WebGLRenderer, Scene, PerspectiveCamera, Group, Mesh, MeshStandardMaterial, MeshPhysicalMaterial, Shape, Path, ExtrudeGeometry, BoxGeometry,
  CylinderGeometry, SphereGeometry, IcosahedronGeometry, ConeGeometry, BufferGeometry, BufferAttribute, CanvasTexture, RepeatWrapping, SRGBColorSpace,
  EquirectangularReflectionMapping, PMREMGenerator, DirectionalLight, HemisphereLight, Vector3, Vector2, Color, ACESFilmicToneMapping, Plane, DoubleSide, TorusGeometry, Raycaster, CircleGeometry, PlaneGeometry
} from "three";

let R = null, scene, cam, sun, hemi, envT, dead = false;
const rnd = (s) => { let a = s >>> 0 || 1; return () => ((a = Math.imul(a ^ (a >>> 15), 1 | a)), (a ^= a + Math.imul(a ^ (a >>> 7), 61 | a)), ((a ^ (a >>> 14)) >>> 0) / 4294967296); };
const cvs = (w, h) => { const c = document.createElement("canvas"); c.width = w; c.height = h || w; return c; };

/* ---------- prosedürel yükseklik -> normal map ---------- */
function noise(w, seed, oct) {
  const r = rnd(seed), out = new Float32Array(w * w);
  let amp = 1, tot = 0;
  for (let o = 0, f = 4; o < oct; o++, f *= 2, amp *= 0.55) {
    const g = new Float32Array(f * f).map(() => r());
    tot += amp;
    for (let y = 0; y < w; y++) for (let x = 0; x < w; x++) {
      const u = (x / w) * f, v = (y / w) * f, x0 = u | 0, y0 = v | 0, a = u - x0, b = v - y0, sa = a * a * (3 - 2 * a), sb = b * b * (3 - 2 * b);
      const p = (i, j) => g[((y0 + j) % f) * f + ((x0 + i) % f)];
      out[y * w + x] += amp * ((p(0, 0) * (1 - sa) + p(1, 0) * sa) * (1 - sb) + (p(0, 1) * (1 - sa) + p(1, 1) * sa) * sb);
    }
  }
  return out.map((v) => v / tot);
}
function toNormal(H, w, k) {
  const c = cvs(w), x = c.getContext("2d"), im = x.createImageData(w, w), d = im.data;
  for (let y = 0; y < w; y++) for (let i = 0; i < w; i++) {
    const l = H[y * w + ((i + w - 1) % w)], r = H[y * w + ((i + 1) % w)], t = H[((y + w - 1) % w) * w + i], b = H[((y + 1) % w) * w + i];
    let nx = (l - r) * k, ny = (b - t) * k, nz = 1; const q = Math.hypot(nx, ny, nz), o = (y * w + i) * 4;
    d[o] = (nx / q * 0.5 + 0.5) * 255; d[o + 1] = (ny / q * 0.5 + 0.5) * 255; d[o + 2] = (nz / q * 0.5 + 0.5) * 255; d[o + 3] = 255;
  }
  x.putImageData(im, 0, 0); return c;
}
const heightFrom = (w, f) => { const H = new Float32Array(w * w); for (let y = 0; y < w; y++) for (let x = 0; x < w; x++) H[y * w + x] = f(x / w, y / w, x, y); return H; };
const tex = (c, rx, ry, srgb) => { const t = new CanvasTexture(c); t.wrapS = t.wrapT = RepeatWrapping; t.repeat.set(rx || 1, ry || 1); if (srgb) t.colorSpace = SRGBColorSpace; t.anisotropy = 4; return t; };
const colorFrom = (w, f) => { const c = cvs(w), x = c.getContext("2d"), im = x.createImageData(w, w); for (let y = 0; y < w; y++) for (let i = 0; i < w; i++) { const v = f(i / w, y / w, i, y), o = (y * w + i) * 4; im.data[o] = v[0]; im.data[o + 1] = v[1]; im.data[o + 2] = v[2]; im.data[o + 3] = v[3] == null ? 255 : v[3]; } x.putImageData(im, 0, 0); return c; };

const NM = {};
function maps() {
  const n = noise(128, 7, 5), n2 = noise(128, 21, 4);
  NM.corr = toNormal(heightFrom(128, (u) => { const p = (u * 8) % 1; return Math.min(1, Math.max(0, Math.min(p * 5, (0.62 - p) * 5 + 0.0001))); }), 128, 2.6);
  NM.tile = toNormal(heightFrom(128, (u, v) => { const row = Math.floor(v * 8), p = (u * 8 + (row % 2) * 0.5) % 1; return Math.sin(p * Math.PI) * 0.7 + ((v * 8) % 1) * 0.6; }), 128, 3.2);
  NM.plas = toNormal(noise(128, 7, 7), 128, 1.6);
  NM.bark = toNormal(n2, 128, 8);
  NM.leaf = toNormal(noise(128, 33, 7), 128, 6);
  NM.tread = toNormal(heightFrom(64, (u, v) => (((u * 8 + Math.abs(v - 0.5) * 3) % 1) < 0.28 || Math.abs(v - 0.5) < 0.05 ? 0 : 1)), 64, 2);
  NM.flake = toNormal(noise(128, 91, 7), 128, 0.5);
  NM.grille = toNormal(heightFrom(64, (u, v) => ((v * 8) % 1 < 0.5 ? 1 : 0)), 64, 3);
  const br = noise(128, 5, 5);
  NM.tileC = colorFrom(128, (u, v, x, y) => { const k = 0.72 + br[y * 128 + x] * 0.5 - (((v * 8) % 1) < 0.12 ? 0.25 : 0); return [255 * k, 255 * k, 255 * k]; });
  NM.plasC = colorFrom(128, (u, v, x, y) => { const k = 0.93 + n[y * 128 + x] * 0.1; return [255 * k, 255 * k, 255 * k]; });
  NM.leafC = colorFrom(128, (u, v, x, y) => { const k = 0.55 + br[y * 128 + x] * 0.8; return [235 * k, 255 * k, 215 * k]; });
}

function init() {
  try {
    const c = cvs(512, 512);
    R = new WebGLRenderer({ canvas: c, alpha: true, antialias: true, powerPreference: "low-power" });
    R.outputColorSpace = SRGBColorSpace; R.toneMapping = ACESFilmicToneMapping; R.toneMappingExposure = 1.12; R.localClippingEnabled = true; R.setPixelRatio(1);
    c.addEventListener("webglcontextlost", () => { dead = true; });
    scene = new Scene(); cam = new PerspectiveCamera(30, 1, 0.5, 60);
    /* gökyüzü ortam haritası: kaportaya PBR yansıma */
    const e = cvs(512, 256), x = e.getContext("2d"), g = x.createLinearGradient(0, 0, 0, 256);
    g.addColorStop(0, "#5d8fce"); g.addColorStop(0.36, "#bcd6ee"); g.addColorStop(0.49, "#fdf8ea"); g.addColorStop(0.5, "#6a6a62"); g.addColorStop(0.62, "#45464a"); g.addColorStop(1, "#2b2c30");
    x.fillStyle = g; x.fillRect(0, 0, 512, 256);
    const r = rnd(4); x.fillStyle = "rgba(255,255,255,.75)";
    for (let i = 0; i < 26; i++) { x.beginPath(); x.ellipse(r() * 512, 40 + r() * 60, 20 + r() * 46, 5 + r() * 8, 0, 0, 7); x.fill(); }
    x.fillStyle = "#4d5a45"; for (let i = 0; i < 60; i++) x.fillRect(r() * 512, 116 + r() * 6, 8 + r() * 18, 14);
    x.fillStyle = "#fff"; x.beginPath(); x.arc(330, 62, 13, 0, 7); x.fill();
    const t = new CanvasTexture(e); t.colorSpace = SRGBColorSpace; t.mapping = EquirectangularReflectionMapping;
    const pm = new PMREMGenerator(R); envT = pm.fromEquirectangular(t).texture; scene.environment = envT; scene.environmentIntensity = 0.95;
    sun = new DirectionalLight(0xfff2da, 2.6); sun.position.set(5, 9, 7); scene.add(sun);
    hemi = new HemisphereLight(0xbcd8ff, 0x55504a, 0.55); scene.add(hemi);
    maps(); huLoad(); return true;
  } catch (e) { dead = true; return false; }
}

/* ---------- malzemeler ---------- */
const MC = {};
const std = (k, o) => MC[k] || (MC[k] = new MeshStandardMaterial(o));
const M = {
  glass: () => MC.glass || (MC.glass = new MeshPhysicalMaterial({ color: 0x0c141b, roughness: 0.06, metalness: 0.1, clearcoat: 1, envMapIntensity: 1.5 })),
  black: () => std("black", { color: 0x17181a, roughness: 0.75 }),
  trim: () => std("trim", { color: 0x26282b, roughness: 0.55 }),
  steel: () => std("steel", { color: 0xb9bdc2, roughness: 0.28, metalness: 0.95 }),
  dark: () => std("dark", { color: 0x3a3d41, roughness: 0.5, metalness: 0.6 }),
  tyre: () => std("tyre", { color: 0x1a1a1b, roughness: 0.92, normalMap: tex(NM.tread, 6, 1), normalScale: new Vector2(1, 1) }),
  tail: () => std("tail", { color: 0xa30d0d, emissive: 0xff1a10, emissiveIntensity: 0.55, roughness: 0.2 }),
  amber: () => std("amber", { color: 0xd97a00, emissive: 0xff8a00, emissiveIntensity: 0.25, roughness: 0.25 }),
  head: () => std("head", { color: 0xffffff, emissive: 0xfff3d0, emissiveIntensity: 1.1, roughness: 0.1 }),
  plate: () => std("plate", { color: 0xf4f3ea, roughness: 0.5 }),
  grille: () => std("grille", { color: 0x1c1e20, roughness: 0.4, metalness: 0.6, normalMap: tex(NM.grille, 1, 1), normalScale: new Vector2(2, 2) }),
  red: () => std("red", { color: 0xc91f1f, roughness: 0.4 }), white: () => std("white", { color: 0xf2f2ee, roughness: 0.4 }), blue: () => std("blue", { color: 0x174fb0, roughness: 0.35 }),
  yellow: () => std("yellow", { color: 0xffc20e, emissive: 0x7a5200, emissiveIntensity: 0.5, roughness: 0.4 }),
  lbR: () => std("lbR", { color: 0xd01020, emissive: 0xff1030, emissiveIntensity: 1.1, roughness: 0.2 }), lbB: () => std("lbB", { color: 0x1040d0, emissive: 0x1850ff, emissiveIntensity: 1.3, roughness: 0.2 })
};
const paint = (hex, o) => new MeshPhysicalMaterial(Object.assign({ color: new Color(hex), roughness: 0.42, metalness: 0.28, clearcoat: 1, clearcoatRoughness: 0.06, normalMap: tex(NM.flake, 1, 1), normalScale: new Vector2(0.25, 0.25), envMapIntensity: 1.1 }, o));

/* ---------- parça kurucular (metre; x sağ, y yukarı, arka z=0, ön -z) ---------- */
const box = (g, m, w, h, d, x, y, z) => { const q = new Mesh(new BoxGeometry(w, h, d), m); q.position.set(x, y, z); g.add(q); return q; };
const extr = (sh, w, bev, seg) => { const e = new ExtrudeGeometry(sh, { depth: w - bev * 2, bevelEnabled: bev > 0, bevelThickness: bev, bevelSize: bev, bevelOffset: -bev, bevelSegments: seg || 4, curveSegments: 14 }); e.translate(0, 0, -(w - bev * 2) / 2); e.rotateY(Math.PI / 2); return e; };
function arch(s, x, r, y0) { s.lineTo(x - r, y0); s.absarc(x, y0 + 0.02, r, Math.PI, 0, true); s.lineTo(x + r, y0); }
function wheel(g, x, z, r, w, tw) {
  for (const sd of [-1, 1]) {
    const t = new Mesh(new CylinderGeometry(r, r, w, 28), [M.tyre(), M.black(), M.black()]); t.rotation.z = Math.PI / 2; t.position.set(sd * (x - w / 2), r, z); g.add(t);
    const rim = new Mesh(new CylinderGeometry(r * 0.62, r * 0.62, w + 0.03, 20), M.steel()); rim.rotation.z = Math.PI / 2; rim.position.copy(t.position); g.add(rim);
    const hub = new Mesh(new CylinderGeometry(r * 0.2, r * 0.2, w + 0.06, 10), M.dark()); hub.rotation.z = Math.PI / 2; hub.position.copy(t.position); g.add(hub);
    if (tw) { const t2 = t.clone(); t2.position.x = sd * (x - w * 1.65); g.add(t2); }
  }
}
function prism(P) { /* 8 köşe: alt 4 (ra sol, ra sağ, ön sağ, ön sol) üst 4 */
  const f = [[0, 1, 5, 4], [1, 2, 6, 5], [2, 3, 7, 6], [3, 0, 4, 7], [4, 5, 6, 7]], v = [];
  for (const q of f) for (const i of [0, 1, 2, 0, 2, 3]) v.push(...P[q[i]]);
  const b = new BufferGeometry(); b.setAttribute("position", new BufferAttribute(new Float32Array(v), 3)); b.computeVertexNormals(); return b;
}
function rod(g, m, a, b, r) { const A = new Vector3(...a), B = new Vector3(...b), d = B.clone().sub(A), q = new Mesh(new CylinderGeometry(r, r, d.length() + r, 8), m); q.position.copy(A).addScaledVector(d, 0.5); q.quaternion.setFromUnitVectors(new Vector3(0, 1, 0), d.normalize()); g.add(q); }
function house(g, body, W, yb, yt, rb, rt, ft, fb, inT, roofM) {
  const wl = W / 2 - 0.06, wu = W / 2 - inT, P = [[-wl, yb, -rb], [wl, yb, -rb], [wl, yb, -fb], [-wl, yb, -fb], [-wu, yt, -rt], [wu, yt, -rt], [wu, yt, -ft], [-wu, yt, -ft]];
  g.add(new Mesh(prism(P), M.glass()));
  for (let i = 0; i < 4; i++) rod(g, body, P[i], P[i + 4], 0.045);
  const mid = (a, b, t) => a.map((v, k) => v + (b[k] - v) * t);
  rod(g, body, mid(P[1], P[2], 0.46), mid(P[5], P[6], 0.44), 0.04); rod(g, body, mid(P[0], P[3], 0.46), mid(P[4], P[7], 0.44), 0.04);
  const s = new Shape(); s.moveTo(rt - 0.06, yt - 0.03); s.lineTo(ft + 0.06, yt - 0.03); s.quadraticCurveTo(ft - 0.1, yt + 0.06, (rt + ft) / 2, yt + 0.075); s.quadraticCurveTo(rt + 0.1, yt + 0.06, rt - 0.06, yt - 0.03);
  g.add(new Mesh(extr(s, wu * 2 + 0.06, 0.02, 2), roofM || body));
}
function lightsRear(g, W, y, o) {
  o = o || {}; const w = o.w || 0.34, h = o.h || 0.14, z = o.z == null ? 0.035 : o.z;
  for (const sd of [-1, 1]) { box(g, M.tail(), w, h, 0.09, sd * (W / 2 - w / 2 - 0.05), y, z - 0.02); box(g, M.amber(), w * 0.34, h * 0.42, 0.1, sd * (W / 2 - w * 0.2 - 0.05), y - h * 0.15, z - 0.017); }
  g.userData.tl = [W / 2 - w / 2 - 0.05, y, z];
}
function car(p, col, pt) {
  const g = new Group(), W = p.W || 1.8, L = p.L, r = p.r || 0.34, xr = p.xr || 0.86, xf = L - (p.xo || 0.86), y0 = p.y0 || 0.24, yb = p.yb, yd = p.yd || yb, yh = p.yh || yb - 0.1, body = paint(col, p.mat);
  const s = new Shape(); s.moveTo(0.12, y0 + 0.06); arch(s, xr, r + 0.06, y0); arch(s, xf, r + 0.06, y0); s.lineTo(L - 0.14, y0 + 0.02); s.quadraticCurveTo(L, y0 + 0.08, L, y0 + 0.24); s.lineTo(L - 0.02, yh - 0.2); s.quadraticCurveTo(L - 0.06, yh - 0.05, L - 0.4, yh); s.lineTo(p.cb, yb); s.lineTo(p.rb, yd + 0.01); s.lineTo(0.16, yd); s.quadraticCurveTo(0.02, yd - 0.01, 0.02, yd - 0.12); s.lineTo(0, y0 + 0.2); s.quadraticCurveTo(0, y0 + 0.08, 0.12, y0 + 0.06);
  const G0 = extr(s, W, 0.07, 5); g.add(new Mesh(G0, body));
  if (pt === 1) for (const x of [-0.2, 0.2]) { const q = extr(s, 0.2, 0.07, 3); q.scale(1, 1.006, 1.002); q.translate(x, 0, 0.005); g.add(new Mesh(q, M.white())); }
  if (pt === 2 || pt === 3 || pt === 4) { const lo = pt === 2 ? 0.2 : yd - 0.26, hi = pt === 2 ? yd - 0.28 : yd - 0.17, m = paint(pt === 4 ? "#ff7a00" : pt === 3 ? "#f4f4f4" : "#1b1c1f", { side: DoubleSide }); m.clippingPlanes = [new Plane(new Vector3(0, 1, 0), -lo), new Plane(new Vector3(0, -1, 0), hi)]; const q = G0.clone(); q.scale(1.004, 1, 1.002); g.add(new Mesh(q, m)); }
  box(g, M.black(), W - 0.16, 0.3, L - 0.5, 0, y0 + 0.14, -L / 2);
  wheel(g, W / 2 + 0.005, -xr, r, 0.22); wheel(g, W / 2 + 0.005, -xf, r, 0.22);
  if (p.roof !== 0) house(g, body, W, yb - 0.02, p.H, p.rb, p.rt, p.ft, p.cb, p.inT || 0.27, p.roofM && p.roofM());
  /* arka */
  box(g, M.trim(), W - 0.1, 0.13, 0.1, 0, y0 + 0.17, 0.0); lightsRear(g, W, p.ty || yd - 0.17, p.tl); box(g, M.plate(), 0.5, 0.12, 0.05, 0, p.py || y0 + 0.34, 0.02); g.userData.pl = [0, p.py || y0 + 0.34, 0.05];
  for (const x of p.ex || [0.5]) { const e = new Mesh(new CylinderGeometry(0.035, 0.035, 0.16, 10), M.steel()); e.rotation.x = Math.PI / 2; e.position.set(x, y0 + 0.06, 0.02); g.add(e); }
  g.userData.ex = [(p.ex || [0.5])[0], y0 + 0.06, 0.1];
  /* ön */
  for (const sd of [-1, 1]) { box(g, M.head(), 0.36, 0.13, 0.1, sd * (W / 2 - 0.26), yh - 0.2, -L + 0.01); const mr = new Mesh(new SphereGeometry(0.1, 10, 8), body); mr.scale.set(1.1, 0.75, 0.6); mr.position.set(sd * (W / 2 + 0.05), yb + 0.08, -p.cb + 0.28); g.add(mr); }
  box(g, M.grille(), W * 0.46, 0.14, 0.08, 0, yh - 0.22, -L + 0.01); box(g, M.trim(), W - 0.12, 0.16, 0.08, 0, y0 + 0.14, -L + 0.02); box(g, M.plate(), 0.5, 0.11, 0.04, 0, y0 + 0.26, -L - 0.03);
  /* kapı çizgileri */
  for (const sd of [-1, 1]) for (const z of [p.rb + 0.55, (p.rb + p.cb) / 2 + 0.2, p.cb - 0.05]) box(g, M.black(), 0.004, yb - y0 - 0.22, 0.014, sd * (W / 2 + 0.0015), (yb + y0) / 2 + 0.06, -z);
  if (p.extra) p.extra(g, W, body); g.userData.W = W; return g;
}
function van(p, col, pt) { /* tek hacimli: panelvan, minibüs, otobüs */
  const g = new Group(), W = p.W, L = p.L, H = p.H, r = p.r, xr = p.xr, xf = L - p.xo, y0 = p.y0, body = paint(col);
  const s = new Shape(); s.moveTo(0.06, y0); arch(s, xr, r + 0.07, y0); arch(s, xf, r + 0.07, y0); s.lineTo(L - 0.05, y0); s.lineTo(L, y0 + 0.35); s.lineTo(L - (p.nose || 0.05), p.wb || H * 0.45); s.lineTo(L - (p.nose || 0.05) - p.rake, H - 0.12); s.quadraticCurveTo(L - (p.nose || 0.05) - p.rake - 0.06, H, L - (p.nose || 0.05) - p.rake - 0.3, H); s.lineTo(0.16, H); s.quadraticCurveTo(0, H, 0, H - 0.16); s.lineTo(0, y0 + 0.08); s.lineTo(0.06, y0);
  g.add(new Mesh(extr(s, W, 0.09, 4), body));
  if (pt === 1) for (const x of [-0.22, 0.22]) { const q = extr(s, 0.2, 0.09, 2); q.scale(1, 1.004, 1.001); q.translate(x, 0, 0.005); g.add(new Mesh(q, M.white())); }
  box(g, M.black(), W - 0.2, 0.3, L - 0.6, 0, y0 + 0.05, -L / 2);
  wheel(g, W / 2 + 0.005, -xr, r, p.ww || 0.24, p.dual); wheel(g, W / 2 + 0.005, -xf, r, p.ww || 0.24);
  const wy = (p.w0 + p.w1) / 2, wh = p.w1 - p.w0;
  if (p.side) { const n = p.side, a = 0.45, b = L - (p.nose || 0) - p.rake - 0.55, dl = (b - a) / n; for (let i = 0; i < n; i++) for (const sd of [-1, 1]) box(g, M.glass(), 0.02, wh, dl - 0.1, sd * (W / 2 + 0.002), wy, -(a + dl * (i + 0.5))); }
  else for (const sd of [-1, 1]) box(g, M.glass(), 0.02, wh, 0.85, sd * (W / 2 + 0.002), wy, -(L - (p.nose || 0) - p.rake - 0.75));
  if (p.rw !== 0) box(g, M.glass(), W - 0.36, wh * (p.rwh || 1), 0.03, 0, p.rwy || wy, 0.005);
  /* ön cam */
  { const a = p.wb || H * 0.45, xa = L - (p.nose || 0.05), xb = xa - p.rake, y1 = H - 0.16, ang = Math.atan2(xa - xb, y1 - a), len = Math.hypot(xa - xb, y1 - a), q = new Mesh(new BoxGeometry(W - 0.26, len * 0.9, 0.03), M.glass()); q.position.set(0, (a + y1) / 2, -(xa + xb) / 2 - 0.02); q.rotation.x = ang; g.add(q); }
  box(g, M.black(), 0.012, H * 0.62, 0.02, 0, H * 0.52, 0.004);
  box(g, M.trim(), W - 0.06, 0.2, 0.12, 0, y0 + 0.1, 0.0); lightsRear(g, W, p.ty, { w: p.tw || 0.18, h: p.th || 0.36, z: 0.03 }); box(g, M.plate(), 0.5, 0.12, 0.04, 0, y0 + 0.32, 0.015); g.userData.pl = [0, y0 + 0.32, 0.045];
  for (const sd of [-1, 1]) { box(g, M.head(), 0.34, 0.18, 0.08, sd * (W / 2 - 0.28), y0 + 0.5, -L + 0.0); box(g, M.trim(), 0.1, 0.28, 0.12, sd * (W / 2 + 0.12), p.w0 + 0.2, -L + p.rake * 0.5 + 0.2); }
  box(g, M.grille(), W * 0.5, 0.2, 0.06, 0, y0 + 0.5, -L); box(g, M.trim(), W - 0.08, 0.2, 0.1, 0, y0 + 0.12, -L + 0.03); box(g, M.plate(), 0.5, 0.11, 0.04, 0, y0 + 0.2, -L - 0.04);
  g.userData.ex = [-W * 0.3, y0, 0.05]; if (p.extra) p.extra(g, W, body); g.userData.W = W; return g;
}
function cabin(g, body, W, L, H) { /* kamyon çekicisi */
  const s = new Shape(), a = L - 2.1; s.moveTo(a, 0.75); s.lineTo(L - 0.05, 0.5); s.lineTo(L, 0.8); s.lineTo(L - 0.06, H * 0.52); s.lineTo(L - 0.32, H - 0.2); s.quadraticCurveTo(L - 0.4, H, L - 0.8, H); s.lineTo(a, H); s.lineTo(a, 0.75);
  g.add(new Mesh(extr(s, W - 0.05, 0.1, 4), body));
  const q = new Mesh(new BoxGeometry(W - 0.4, H * 0.34, 0.12), M.glass()); q.position.set(0, H * 0.7, -(L - 0.13)); q.rotation.x = 0.21; g.add(q);
  for (const sd of [-1, 1]) { box(g, M.glass(), 0.02, H * 0.26, 0.9, sd * (W / 2 - 0.018), H * 0.7, -(L - 1.05)); box(g, M.head(), 0.4, 0.18, 0.06, sd * (W / 2 - 0.36), 0.85, -L); box(g, M.trim(), 0.12, 0.5, 0.12, sd * (W / 2 + 0.16), H * 0.7, -(L - 0.3)); }
  box(g, M.grille(), W * 0.6, 0.6, 0.06, 0, 1.25, -L + 0.02); box(g, M.trim(), W, 0.32, 0.12, 0, 0.55, -L + 0.03);
}
function truckBase(col, L, cabCol) { const g = new Group(), W = 2.5; box(g, M.dark(), 1, 0.25, L - 1, 0, 0.8, -L / 2); wheel(g, W / 2, -1.1, 0.5, 0.3, 1); wheel(g, W / 2, -2.25, 0.5, 0.3, 1); wheel(g, W / 2, -(L - 1.3), 0.5, 0.3); cabin(g, paint(cabCol || col), W, L, 3.0); g.userData.W = W;
  box(g, M.steel(), W - 0.1, 0.12, 0.08, 0, 0.52, 0.02); for (let i = 0; i < 10; i++) box(g, i % 2 ? M.white() : M.red(), (W - 0.1) / 10, 0.1, 0.02, -W / 2 + 0.05 + ((i + 0.5) * (W - 0.1)) / 10, 0.52, 0.07);
  for (const sd of [-1, 1]) box(g, M.black(), 0.5, 0.45, 0.03, sd * (W / 2 - 0.32), 0.42, -0.45);
  lightsRear(g, W, 0.74, { w: 0.46, h: 0.15, z: 0.05 }); box(g, M.plate(), 0.52, 0.12, 0.04, 0, 0.74, 0.03); g.userData.pl = [0, 0.74, 0.06]; g.userData.ex = [-0.9, 0.5, 0.1]; return g; }
const lbar = (y, z) => (g, W) => { box(g, M.trim(), 1.2, 0.05, 0.28, 0, y, z); box(g, M.lbR(), 0.54, 0.13, 0.24, -0.31, y + 0.08, z); box(g, M.lbB(), 0.54, 0.13, 0.24, 0.31, y + 0.08, z); g.userData.lb = [0.31, y + 0.08, z + 0.1]; };
const strip = (m, y, h, L) => (g, W) => { for (const sd of [-1, 1]) box(g, m, 0.012, h, L - 0.7, sd * (W / 2 + 0.003), y, -L / 2); };
const S0 = { L: 4.5, H: 1.45, yb: 0.94, yd: 0.98, yh: 0.86, rb: 0.72, rt: 1.35, ft: 2.45, cb: 3.2 };
/* ---------- Tosbağa: özgün yuvarlak küçük araba, kaplumbağa kabuğu tavan, YMY arması ---------- */
function loft(nu, nv, fn, m) { const P = [], U = [], I = []; for (let j = 0; j <= nv; j++) for (let i = 0; i <= nu; i++) { P.push(...fn(i / nu, j / nv)); U.push(j / nv, i / nu); } for (let j = 0; j < nv; j++) for (let i = 0; i < nu; i++) { const a = j * (nu + 1) + i, b = a + nu + 1; I.push(a, b, a + 1, b, b + 1, a + 1); } const g = new BufferGeometry(); g.setAttribute("position", new BufferAttribute(new Float32Array(P), 3)); g.setAttribute("uv", new BufferAttribute(new Float32Array(U), 2)); g.setIndex(I); g.computeVertexNormals(); return new Mesh(g, m); }
const sp = (v, e) => Math.sign(v) * Math.pow(Math.abs(v), e);
/* YMY arması: altıgen kabuk, lacivert mine, kabartma krom harfler */
function ymy(r) {
  const q = new Group(), cr = std("chr", { color: 0xe6e9ec, roughness: 0.12, metalness: 1 }), en = MC.enam || (MC.enam = new MeshPhysicalMaterial({ color: 0x0c2b52, roughness: 0.18, metalness: 0.35, clearcoat: 1, clearcoatRoughness: 0.03 }));
  const hex = (R1, k) => { const s = new Shape(); for (let i = 0; i < 6; i++) { const a = (i * Math.PI) / 3, b = a + Math.PI / 3, A = [Math.cos(a) * R1, Math.sin(a) * R1 * k], B = [Math.cos(b) * R1, Math.sin(b) * R1 * k], t = 0.16, p = [A[0] + (B[0] - A[0]) * t, A[1] + (B[1] - A[1]) * t], e = [B[0] - (B[0] - A[0]) * t, B[1] - (B[1] - A[1]) * t], c = (i + 1) * Math.PI / 3 + Math.PI / 3, C = [Math.cos(c) * R1, Math.sin(c) * R1 * k]; if (!i) s.moveTo(...p); s.lineTo(...e); s.quadraticCurveTo(...B, B[0] + (C[0] - B[0]) * t, B[1] + (C[1] - B[1]) * t); } return s; };
  const ex = (sh, d, b, m, z) => { const e = new Mesh(new ExtrudeGeometry(sh, { depth: d, bevelEnabled: true, bevelSize: b, bevelThickness: b, bevelSegments: 4, curveSegments: 10 }), m); e.position.z = z; q.add(e); };
  const o = hex(1, 0.96); o.holes.push(hex(0.84, 0.96)); ex(o, 0.1, 0.035, cr, 0); ex(hex(0.86, 0.96), 0.03, 0.01, en, 0);
  const st = (x0, y0, x1, y1, w) => { const a = Math.atan2(y1 - y0, x1 - x0), nx = -Math.sin(a) * w, ny = Math.cos(a) * w, s = new Shape(); s.moveTo(x0 + nx, y0 + ny); s.lineTo(x1 + nx, y1 + ny); s.lineTo(x1 - nx, y1 - ny); s.lineTo(x0 - nx, y0 - ny); s.closePath(); ex(s, 0.05, 0.018, lt, 0.045); }, w = 0.05, lt = std("ylt", { color: 0xf4f6f8, roughness: 0.22, metalness: 0.55, emissive: 0x8d949a, emissiveIntensity: 0.35 });
  for (const d of [-1, 1]) { st(d * 0.68, 0.36, d * 0.48, 0.02, w); st(d * 0.31, 0.36, d * 0.48, 0.02, w); st(d * 0.48, 0.02, d * 0.48, -0.4, w); st(d * 0.21, -0.4, d * 0.21, 0.36, w); st(d * 0.21, 0.36, 0, -0.06, w); }
  q.scale.setScalar(r); return q;
}
function lampR(f, x, y, z, r) { const cr = std("chr", { color: 0xe6e9ec, roughness: 0.12, metalness: 1 }), g = new Group(); g.position.set(x, y, z); f.add(g); const cy = (a, b, h, zz, m) => { const q = new Mesh(new CylinderGeometry(a, b, h, 36), m); q.rotation.x = -Math.PI / 2; q.position.z = zz; g.add(q); }; cy(r * 1.08, r * 1.2, r * 0.9, r * 0.35, cr); cy(r * 0.96, r * 0.96, 0.01, -r * 0.1, std("refl", { color: 0xf2f4f6, metalness: 1, roughness: 0.18 })); sph(g, std("bulb", { color: 0xffffff, emissive: 0xffe9b0, emissiveIntensity: 2.4 }), r * 0.26, 0, 0, -r * 0.12); const ln = new Mesh(new SphereGeometry(r * 0.96, 30, 14, 0, 6.3, 0, 1.57), MC.lens || (MC.lens = new MeshPhysicalMaterial({ color: 0xf4fbff, emissive: 0xfff0c8, emissiveIntensity: 0.28, transparent: true, opacity: 0.5, roughness: 0.04, clearcoat: 1, envMapIntensity: 1.8 }))); ln.rotation.x = -Math.PI / 2; ln.scale.y = 0.42; ln.position.z = -r * 0.1; g.add(ln); const t = new Mesh(new TorusGeometry(r * 1.02, r * 0.1, 10, 44), cr); t.position.z = -r * 0.1; g.add(t); }
function tosba(col) {
  const g = new Group(), L = 3.75, b = paint(col, { side: DoubleSide }), cr = std("chr", { color: 0xe6e9ec, roughness: 0.12, metalness: 1 }), rub = std("rub", { color: 0x141516, roughness: 0.85 });
  /* gövde */
  const top = (v) => 0.5 + 0.37 * Math.pow(Math.max(0, 1 - Math.pow(Math.abs(2 * v - 1), 3.4)), 0.55) * (1 - 0.1 * v), wid = (v) => 0.63 * Math.pow(Math.max(0, 1 - Math.pow(Math.abs(2 * v - 1), 4.5)), 0.42);
  g.add(loft(48, 60, (u, v0) => { const v = 0.5 - 0.5 * Math.cos(v0 * Math.PI), a = u * 6.2832, t = top(v), lo = 0.27 + 0.2 * Math.pow(Math.abs(2 * v - 1), 5), w = Math.max(0.001, wid(v)); return [w * sp(Math.cos(a), 0.72), (t + lo) / 2 + ((t - lo) / 2) * sp(Math.sin(a), 0.72), -L * v]; }, b));
  box(g, M.black(), 1.1, 0.16, 2.9, 0, 0.27, -L / 2);
  /* kabin: cam ve contalar dokuda */
  const T = cvs(1024), x = T.getContext("2d"), Rg = cvs(512), y = Rg.getContext("2d"); x.fillStyle = col; x.fillRect(0, 0, 1024, 1024); y.fillStyle = "rgb(0,95,30)"; y.fillRect(0, 0, 512, 512);
  const win = (p) => { const path = (c, k) => { c.beginPath(); const n = p.length; for (let i = 0; i < n; i++) { const A = p[i], B = p[(i + 1) % n], m = [(A[0] + B[0]) / 2, (A[1] + B[1]) / 2], Z = p[(i + n - 1) % n], m0 = [(A[0] * 1.7 + Z[0] * 0.3) / 2, (A[1] * 1.7 + Z[1] * 0.3) / 2], m1 = [(A[0] * 1.7 + B[0] * 0.3) / 2, (A[1] * 1.7 + B[1] * 0.3) / 2]; if (!i) c.moveTo(m0[0] * k, m0[1] * k); else c.lineTo(m0[0] * k, m0[1] * k); c.quadraticCurveTo(A[0] * k, A[1] * k, m1[0] * k, m1[1] * k); } c.closePath(); }; x.lineJoin = "round"; path(x, 1024); x.strokeStyle = "#0f1011"; x.lineWidth = 26; x.stroke(); x.strokeStyle = "#dfe3e6"; x.lineWidth = 9; x.stroke(); const gr = x.createLinearGradient(0, 0, 1024, 0); gr.addColorStop(0, "#1a2730"); gr.addColorStop(1, "#2b3d49"); x.fillStyle = gr; x.fill(); path(y, 512); y.fillStyle = "rgb(0,12,0)"; y.fill(); };
  const mir = (p) => p.map((q) => [q[0], 1 - q[1]]), sd1 = [[0.3, 0.09], [0.3, 0.2], [0.36, 0.3], [0.5, 0.315], [0.5, 0.075]], sd2 = [[0.535, 0.075], [0.535, 0.315], [0.7, 0.3], [0.8, 0.12], [0.8, 0.075]];
  for (const q of [sd1, sd2]) { win(q); win(mir(q)); } win([[0.84, 0.15], [0.765, 0.34], [0.765, 0.66], [0.84, 0.85], [0.945, 0.88], [0.955, 0.5], [0.945, 0.12]]); win([[0.11, 0.25], [0.095, 0.5], [0.11, 0.75], [0.225, 0.71], [0.25, 0.5], [0.225, 0.29]]);
  x.strokeStyle = "rgba(0,0,0,.35)"; x.lineWidth = 3; const R1 = 74; for (const [a, c] of [[0.44, 0.5], [0.6, 0.5], [0.52, 0.42], [0.52, 0.58]]) { x.beginPath(); for (let i = 0; i <= 6; i++) { const an = (i * Math.PI) / 3; x.lineTo(a * 1024 + Math.cos(an) * R1 * 0.75, c * 1024 + Math.sin(an) * R1 * 0.55); } x.stroke(); }
  const t1 = new CanvasTexture(T), t2 = new CanvasTexture(Rg); t1.colorSpace = SRGBColorSpace; t1.flipY = t2.flipY = false; t1.anisotropy = 4;
  g.add(loft(56, 64, (u, v0) => { const v = 0.5 - 0.5 * Math.cos(v0 * Math.PI) * 1, a = u * Math.PI, h = 0.68 * Math.pow(Math.max(0, Math.sin(Math.PI * Math.pow(v, 1.22))), 0.72), w = 0.58 * Math.pow(Math.max(0, Math.sin(Math.PI * Math.pow(v, 1.05))), 0.3), yy = Math.pow(Math.sin(a), 0.7); return [w * sp(Math.cos(a), 0.62) * (1 - 0.2 * yy * yy), 0.8 + h * yy, -(0.34 + 2.36 * v)]; }, new MeshPhysicalMaterial({ map: t1, roughnessMap: t2, metalnessMap: t2, roughness: 1, metalness: 1, clearcoat: 1, clearcoatRoughness: 0.05, envMapIntensity: 1.1, side: DoubleSide })));
  /* çamurluklar ve davlumbaz */
  for (const s of [-1, 1]) { for (const [z, l, f] of [[-0.78, 0.56, 0], [-2.98, 0.58, 1]]) { const q = new SphereGeometry(1, 40, 26), a = q.attributes.position; for (let i = 0; i < a.count; i++) { let X = a.getX(i), Y = a.getY(i), Z = a.getZ(i); const k = f ? -Z : Z; X = sp(X, 0.7) * 0.19; const tail = k < 0 ? 1.28 : 0.92; Y = Y > 0 ? Math.pow(Y, 0.85) * 0.37 : Y * 0.2; a.setXYZ(i, X, Y, Z * l * tail); } q.computeVertexNormals(); const m = new Mesh(q, b); m.position.set(s * 0.625, 0.39, z); g.add(m); const d = cyl(g, rub, 0.325, 0.325, 0.02, s * 0.808, 0.31, z, 36); d.rotation.z = Math.PI / 2; const lip = new Mesh(new TorusGeometry(0.33, 0.014, 8, 40, Math.PI), b); lip.rotation.y = Math.PI / 2; lip.position.set(s * 0.81, 0.31, z); g.add(lip); rimW(g, s, s * 0.765, 0.3, z, 0.3, 1); }
    box(g, rub, 0.17, 0.035, 1.45, s * 0.69, 0.27, -1.88); box(g, cr, 0.012, 0.03, 1.45, s * 0.778, 0.275, -1.88); box(g, cr, 0.01, 0.014, 2.5, s * 0.632, 0.69, -1.85);
    for (const z of [-1.42, -2.42]) box(g, rub, 0.006, 0.42, 0.008, s * 0.629, 0.55, z); const h = box(g, cr, 0.025, 0.022, 0.13, s * 0.645, 0.74, -1.56);
    lampR(g, s * 0.625, 0.62, -3.47, 0.115); { const am = sph(g, M.amber(), 0.04, s * 0.625, 0.79, -3.2, 0.7); am.scale.z = 1.6; }
    { const q = new Group(); q.position.set(s * 0.64, 0.58, -0.2); g.add(q); const e = (m, a, c, z, dy) => { const w = new Mesh(new CylinderGeometry(1, 1, 0.06, 32), m); w.rotation.x = Math.PI / 2; w.scale.set(a, 1, c); w.position.set(0, dy || 0, z); q.add(w); }; e(cr, 0.078, 0.125, 0); e(M.tail(), 0.062, 0.062, 0.012, -0.045); e(M.amber(), 0.055, 0.045, 0.013, 0.06); }
    const mr = new Mesh(new SphereGeometry(0.075, 18, 12), cr); mr.scale.z = 0.45; mr.position.set(s * 0.76, 1.0, -2.36); g.add(mr); rod(g, cr, [s * 0.57, 0.88, -2.3], [s * 0.75, 0.98, -2.35], 0.01); }
  /* tamponlar */
  for (const [z, k] of [[0.06, 1], [-L - 0.06, -1]]) { const ro = (a, c, r) => { rod(g, cr, a, c, r); sph(g, cr, r, ...a); sph(g, cr, r, ...c); }; for (const yy of [0.35, 0.4]) { ro([-0.62, yy, z], [0.62, yy, z], 0.032); for (const s of [-1, 1]) ro([s * 0.62, yy, z], [s * 0.8, yy, z - k * 0.16], 0.032); } for (const s of [-0.34, 0.34]) ro([s, 0.3, z + k * 0.02], [s, 0.47, z + k * 0.02], 0.03); }
  /* motor ızgarası, plaka, armalar, silecek */
  for (let i = 0; i < 7; i++) box(g, rub, 0.42, 0.01, 0.03, 0, 0.845 - i * 0.004, -0.3 - i * 0.03).rotation.x = -0.3;
  box(g, rub, 0.5, 0.13, 0.03, 0, 0.55, 0.0); box(g, M.plate(), 0.46, 0.105, 0.035, 0, 0.55, 0.004);
  { const q = ymy(0.12); q.position.set(0, 0.73, -0.085); q.rotation.x = -0.62; g.add(q); const f = ymy(0.15); f.position.set(0, 0.68, -L + 0.045); f.rotation.set(0.32, Math.PI, 0, "YXZ"); g.add(f); } box(g, cr, 0.018, 0.012, 0.8, 0, 0.845, -3.1).rotation.x = 0.06;
  for (const s of [-0.28, 0.12]) rod(g, rub, [s, 0.93, -2.66], [s + 0.3, 1.02, -2.6], 0.008);
  g.userData.pl = [0, 0.55, 0.04]; g.userData.tl = [0.64, 0.535, -0.15]; g.userData.ex = [0.3, 0.25, 0.05]; g.userData.W = 1.62; return g;
}

/* ---------- Emektar: Hurda 84 (Qulvaris Studios) modeli + modifiye parçaları ---------- */
const HU = { ax: [-1.24, 1.24] };
function huLoad() {
  const C = window.AKCAR; if (!C) return; const a = atob(C.b), u = new Uint8Array(a.length); for (let i = 0; i < a.length; i++) u[i] = a.charCodeAt(i);
  const d = new DataView(u.buffer), nv = d.getUint32(0, true), ni = d.getUint32(4, true), P = new Float32Array(nv * 3), U = new Float32Array(nv * 2), N = new Float32Array(nv * 3), I = new Uint16Array(ni); let q = 8;
  for (let i = 0; i < nv * 3; i++, q += 2) P[i] = (d.getInt16(q, true) / 32767) * 2.4; for (let i = 0; i < nv * 2; i++, q += 2) U[i] = d.getUint16(q, true) / 65535; for (let i = 0; i < nv; i++, q += 4) for (let k = 0; k < 3; k++) N[i * 3 + k] = (k === 1 ? -1 : 1) * (d.getInt8(q + k) / 127); for (let i = 0; i < ni; i++, q += 2) I[i] = d.getUint16(q, true);
  for (let i = 0; i < nv; i++) { P[i * 3] *= -1; P[i * 3 + 2] *= -1; }
  /* üçgen yönünü normale göre düzelt */
  for (let i = 0; i < ni; i += 3) { const a = I[i] * 3, b = I[i + 1] * 3, c = I[i + 2] * 3, e = [0, 1, 2].map((k) => P[b + k] - P[a + k]), f = [0, 1, 2].map((k) => P[c + k] - P[a + k]); if ((e[1] * f[2] - e[2] * f[1]) * (N[a] + N[b] + N[c]) + (e[2] * f[0] - e[0] * f[2]) * (N[a + 1] + N[b + 1] + N[c + 1]) + (e[0] * f[1] - e[1] * f[0]) * (N[a + 2] + N[b + 2] + N[c + 2]) < 0) { const t = I[i + 1]; I[i + 1] = I[i + 2]; I[i + 2] = t; } }
  const g = new BufferGeometry(); g.setAttribute("position", new BufferAttribute(P, 3)); g.setAttribute("normal", new BufferAttribute(N, 3)); g.setAttribute("uv", new BufferAttribute(U, 2)); g.setIndex(new BufferAttribute(I, 1)); HU.geo = g; 
  const m = new Image(); m.onload = () => { HU.img = m; }; m.src = C.t;
}
function huTex(col, clean, tint) {
  const S = 1024, c = cvs(S), x = c.getContext("2d", { willReadFrequently: true }); x.drawImage(HU.img, 0, 0, S, S); const im = x.getImageData(0, 0, S, S), D = im.data, rc = cvs(S), rx = rc.getContext("2d"), ri = rx.createImageData(S, S), Q = ri.data, h = parseInt(col.slice(1), 16), R0 = h >> 16, G0 = (h >> 8) & 255, B0 = h & 255, W = [[74, 92, 102], [34, 42, 48], [9, 10, 12]][tint | 0];
  for (let y = 0; y < S; y++) for (let i = 0; i < S; i++) {
    const k = (y * S + i) * 4, r = D[k], g = D[k + 1], b = D[k + 2], mx = Math.max(r, g, b), mn = Math.min(r, g, b); let ro = 0.4;
    const oy = y / S, ox = (i / S) % 0.5; if (mx < 75 && oy > 0.783 && oy < 0.868 && ox > 0.087 && ox < 0.146) { D[k] = R0; D[k + 1] = G0; D[k + 2] = B0; Q[k + 1] = 105; Q[k + 3] = 255; continue; }
    if (mx < 62) { if (y > S * 0.6 && y < S * 0.782) { const v = 0.8 + 0.4 * ((y / S - 0.6) / 0.18); D[k] = W[0] * v; D[k + 1] = W[1] * v; D[k + 2] = W[2] * v; ro = 0.06; } else ro = 0.8; }
    else if (mn > 158) ro = 0.2;
    else if (r > g + 14 && r > b + 24) { if (clean) { D[k] = R0; D[k + 1] = G0; D[k + 2] = B0; } else ro = 0.95; }
    else { let l = (r * 0.3 + g * 0.59 + b * 0.11) / 141; if (clean) l = 1 + (l - 1) * 0.25; D[k] = Math.min(255, R0 * l); D[k + 1] = Math.min(255, G0 * l); D[k + 2] = Math.min(255, B0 * l); if (!clean) ro = 0.5; }
    Q[k] = 0; Q[k + 1] = ro * 255; Q[k + 2] = 0; Q[k + 3] = 255;
  }
  x.putImageData(im, 0, 0); rx.putImageData(ri, 0, 0); x.fillStyle = "#15171a"; x.fillRect(0, S * 0.948, S * 0.206, S * 0.052);
  const t = new CanvasTexture(c), t2 = new CanvasTexture(rc); t.colorSpace = SRGBColorSpace; t.flipY = t2.flipY = false; t.anisotropy = 4; return [t, t2];
}
const gold = () => std("gold", { color: 0xc9952f, roughness: 0.3, metalness: 0.9 }), gun = () => std("gun", { color: 0x2b2e33, roughness: 0.32, metalness: 0.9 }), chr = () => std("chr", { color: 0xe6e9ec, roughness: 0.12, metalness: 1 });
function rimW(g, sd, X, y, z, r, st) {
  const q = new Group(), w = 0.2, tyre = new Mesh(new TorusGeometry(r - 0.075, 0.078, 12, 40), M.tyre()); tyre.scale.z = 1.25; q.add(tyre); const tr = new Mesh(new CylinderGeometry(r, r, w * 0.72, 40, 1, true), M.tyre()); tr.rotation.x = Math.PI / 2; q.add(tr);
  const R1 = r - 0.115, m = [M.steel(), chr(), std("alu", { color: 0xc4c9ce, roughness: 0.25, metalness: 0.9 }), gold(), gun(), M.white()][st] || M.steel(), z0 = 0.07; const bk = new Mesh(new CircleGeometry(R1, 32), M.black()); bk.position.z = 0.02; q.add(bk); const lip = new Mesh(new TorusGeometry(R1, 0.014, 8, 40), st === 3 ? chr() : m); lip.position.z = z0 + 0.012; q.add(lip); const ba = new Mesh(new CylinderGeometry(R1, R1 * 0.96, 0.09, 40, 1, true), new MeshStandardMaterial({ color: st === 4 ? 0x25282c : 0x9aa0a6, metalness: 0.9, roughness: 0.35, side: DoubleSide })); ba.rotation.x = Math.PI / 2; ba.position.z = 0.045; q.add(ba);
  const cap = (a, b, h, mm) => { const c = new Mesh(new CylinderGeometry(a, b, h, 28), mm); c.rotation.x = Math.PI / 2; c.position.z = z0 + h / 2 - 0.02; q.add(c); };
  if (st < 2) { const d = new Mesh(new CircleGeometry(R1, 40), st ? chr() : std("jt", { color: 0x8d9298, roughness: 0.45, metalness: 0.7 })); d.position.z = z0 - 0.01; q.add(d); for (let i = 0; i < (st ? 24 : 10); i++) { const a = (i / (st ? 24 : 10)) * 6.283, s = box(q, M.black(), st ? 0.008 : 0.034, st ? 0.05 : 0.026, 0.006, Math.cos(a) * R1 * 0.82, Math.sin(a) * R1 * 0.82, z0 - 0.004); s.rotation.z = a - Math.PI / 2; } const h = new Mesh(new SphereGeometry(R1 * 0.52, 28, 14, 0, 6.3, 0, 1.57), chr()); h.rotation.x = Math.PI / 2; h.scale.y = 0.4; h.position.z = z0; q.add(h); }
  else { const n = st === 2 || st === 5 ? 5 : st === 4 ? 10 : 14; for (let i = 0; i < n; i++) { const a = (i / n) * 6.283; if (st === 3) for (const k of [-1, 1]) { const s = box(q, m, 0.012, R1 * 0.98, 0.022, Math.cos(a) * R1 * 0.52, Math.sin(a) * R1 * 0.52, z0); s.rotation.z = a - Math.PI / 2 + k * 0.32; } else { const s = box(q, m, st === 4 ? 0.022 : 0.052, R1 * 0.98, 0.03, Math.cos(a) * R1 * 0.5, Math.sin(a) * R1 * 0.5, z0); s.rotation.z = a - Math.PI / 2; } } cap(R1 * 0.24, R1 * 0.28, 0.045, m); cap(R1 * 0.12, R1 * 0.12, 0.055, M.dark()); }
  q.rotation.y = (sd * Math.PI) / 2; q.position.set(X, y, z); g.add(q);
}
function hurda(col, js) {
  let m = {}; try { m = typeof js === "string" ? JSON.parse(js) : {}; } catch (e) {} const g = new Group(), b = new Group(); b.rotation.y = Math.PI; b.position.z = -2.19; g.add(b);
  const dy = [0, -0.05, -0.1, 0.07][m.h | 0] || 0, [t, t2] = huTex(col, m.w, m.t), mat = new MeshPhysicalMaterial({ map: t, roughnessMap: t2, roughness: 1, metalness: 0.08, clearcoat: m.w ? 1 : 0.35, clearcoatRoughness: m.w ? 0.05 : 0.3, envMapIntensity: 1.1 });
  const up = new Group(); up.position.y = dy; b.add(up); const body = new Mesh(HU.geo.clone(), mat); up.add(body); body.updateMatrixWorld(true);
  const rc = new Raycaster(), ray = (o, d) => { rc.set(new Vector3(o[0], o[1] + dy, o[2]), new Vector3(...d)); body.raycast(rc, (ray.h = [])); ray.h.sort((p, q) => p.distance - q.distance); return ray.h[0] && ray.h[0].point; };
  up.updateMatrix(); body.matrixWorld.makeTranslation(0, dy, 0);
  const cr = chr(), pm = paint(col);
  /* ön: krom çerçeveli yuvarlak farlar, ızgara */
  const hx = 0.6, hy = 0.645, pf = ray([hx, hy, 4], [0, 0, -1]), zf = pf ? pf.z : 2.08;
  for (const sd of [-1, 1]) {
    const f = new Group(); f.position.set(sd * hx, hy, zf); up.add(f); const cy = (r1, r2, h, z, mm) => { const q = new Mesh(new CylinderGeometry(r1, r2, h, 40), mm); q.rotation.x = Math.PI / 2; q.position.z = z; f.add(q); return q; };
    cy(0.135, 0.15, 0.13, -0.03, cr); cy(0.118, 0.118, 0.02, 0.028, std("refl", { color: 0xf2f4f6, metalness: 1, roughness: 0.18 })); const bu = new Mesh(new SphereGeometry(0.034, 16, 12), std("bulb", { color: 0xffffff, emissive: 0xffe9b0, emissiveIntensity: 2.4 })); bu.position.z = 0.04; f.add(bu);
    const ln = new Mesh(new SphereGeometry(0.118, 32, 16, 0, 6.3, 0, 1.57), MC.lens || (MC.lens = new MeshPhysicalMaterial({ color: 0xf4fbff, emissive: 0xfff0c8, emissiveIntensity: 0.28, transparent: true, opacity: 0.5, roughness: 0.04, clearcoat: 1, envMapIntensity: 1.8 }))); ln.rotation.x = Math.PI / 2; ln.scale.y = 0.42; ln.position.z = 0.034; f.add(ln); for (let i = -4; i <= 4; i++) box(f, M.white(), 0.003, 2 * Math.sqrt(0.0125 - i * i * 0.0006), 0.004, i * 0.024, 0, 0.036); const tr = new Mesh(new TorusGeometry(0.127, 0.014, 10, 48), cr); tr.position.z = 0.036; f.add(tr);
    /* ön sinyal */
    const ps = ray([sd * 0.62, 0.44, 4], [0, 0, -1]); if (ps) { box(up, cr, 0.2, 0.062, 0.03, sd * 0.6, 0.462, ps.z + 0.004); box(up, M.amber(), 0.18, 0.045, 0.04, sd * 0.6, 0.462, ps.z + 0.008); }
  }
  { const pc = ray([0, hy, 4], [0, 0, -1]), z = Math.max(zf, pc ? pc.z : 0) + 0.02; box(up, M.black(), 0.92, 0.2, 0.05, 0, hy, z - 0.02); for (let i = 0; i < 6; i++) box(up, cr, 0.9, 0.009, 0.02, 0, hy - 0.085 + i * 0.034, z + 0.008); for (const y of [-0.104, 0.104]) box(up, cr, 0.94, 0.016, 0.04, 0, hy + y, z); for (const x of [-0.465, 0.465]) box(up, cr, 0.014, 0.22, 0.04, x, hy, z); const em = new Mesh(new CylinderGeometry(0.045, 0.045, 0.02, 24), M.red()); em.rotation.x = Math.PI / 2; em.position.set(0, hy, z + 0.02); up.add(em); const e2 = new Mesh(new TorusGeometry(0.047, 0.007, 8, 28), cr); e2.position.set(0, hy, z + 0.03); up.add(e2); }
  /* arka: krom çerçeve içinde sinyal, stop, geri vites camları */
  const ty = 0.735, pr = ray([0.52, ty, -4], [0, 0, 1]), zr = pr ? pr.z : -2.12;
  for (const sd of [-1, 1]) {
    const f = new Group(), pi = ray([sd * 0.48, ty, -4], [0, 0, 1]), po = ray([sd * 0.7, ty, -4], [0, 0, 1]); f.position.set(sd * 0.6, ty, pi && po ? (pi.z + po.z) / 2 - 0.008 : zr); f.rotation.y = pi && po ? -Math.atan2((po.z - pi.z) * sd, 0.22) : 0; up.add(f); /* iki katlı dik lamba: üstte turuncu sinyal, altta kırmızı stop; krom çerçeve ve ara çıta */
    const bk = std("tlb", { color: 0x101113, roughness: 0.35 }), fw = 0.32, fh = 0.262, rr = (w, h, d, m, z) => { const a = new Shape(), r = 0.022; a.moveTo(-w / 2 + r, -h / 2); a.lineTo(w / 2 - r, -h / 2); a.quadraticCurveTo(w / 2, -h / 2, w / 2, -h / 2 + r); a.lineTo(w / 2, h / 2 - r); a.quadraticCurveTo(w / 2, h / 2, w / 2 - r, h / 2); a.lineTo(-w / 2 + r, h / 2); a.quadraticCurveTo(-w / 2, h / 2, -w / 2, h / 2 - r); a.lineTo(-w / 2, -h / 2 + r); a.quadraticCurveTo(-w / 2, -h / 2, -w / 2 + r, -h / 2); const e = new Mesh(new ExtrudeGeometry(a, { depth: d, bevelEnabled: true, bevelSize: 0.005, bevelThickness: 0.005, bevelSegments: 3 }), m); e.position.z = z - d; f.add(e); };
    rr(fw, fh, 0.06, cr, 0.012); rr(fw - 0.022, fh - 0.022, 0.07, bk, 0.012); box(f, cr, fw - 0.03, 0.012, 0.02, 0, 0.002, -0.066);
    for (const [k, m] of [[1, std("am2", { color: 0xe06a08, emissive: 0xff6a00, emissiveIntensity: 0.32, roughness: 0.14 })], [-1, std("rd3", { color: 0xb10d12, emissive: 0xe01410, emissiveIntensity: 0.4, roughness: 0.14 })]]) { const y = k * 0.0605, w = fw - 0.04, h = 0.1; box(f, m, w, h, 0.03, 0, y, -0.064); for (let i = 1; i < 7; i++) box(f, m, w, 0.004, 0.007, 0, y - h / 2 + (i * h) / 7, -0.081); const bu = sph(f, new MeshStandardMaterial({ color: k > 0 ? 0xffb060 : 0xff5a4a, emissive: k > 0 ? 0xff9a30 : 0xff3020, emissiveIntensity: 0.5, roughness: 0.3 }), 0.032, sd * -0.02, y, -0.066); bu.scale.z = 0.5; for (const q of [-1, 1]) { const v = cyl(f, cr, 0.006, 0.006, 0.01, (q * w) / 2 - q * 0.014, y, -0.082, 10); v.rotation.x = Math.PI / 2; } }
  }
  { const pz = ray([0, 0.82, -4], [0, 0, 1]); if (pz) box(up, cr, 0.62, 0.018, 0.02, 0, 0.83, pz.z - 0.004); }
  { const pp = ray([0, 0.62, -4], [0, 0, 1]), z = (pp ? pp.z : zr) - 0.012; box(up, M.black(), 0.56, 0.14, 0.02, 0, 0.62, z); const pt = cvs(512, 112), px = pt.getContext("2d"); px.fillStyle = "#f6f5ee"; px.fillRect(0, 0, 512, 112); px.fillStyle = "#0b3f9c"; px.fillRect(0, 0, 52, 112); px.fillStyle = "#fff"; px.font = "700 26px sans-serif"; px.textAlign = "center"; px.fillText("TR", 26, 98); px.fillStyle = "#111"; px.font = "700 88px AK,Arial,sans-serif"; px.textBaseline = "middle"; px.fillText(m.p || "34 QS 124", 284, 60, 430); const tx = new CanvasTexture(pt); tx.colorSpace = SRGBColorSpace; tx.anisotropy = 8; const pl = new MeshStandardMaterial({ map: tx, roughness: 0.5 }); { const q = new Mesh(new PlaneGeometry(0.52, 0.114), pl); q.position.set(0, 0.62, z - 0.018); q.rotation.y = Math.PI; up.add(q); const f = ray([0, 0.5, 4], [0, 0, -1]), q2 = new Mesh(new PlaneGeometry(0.5, 0.11), pl); q2.position.set(0, 0.475, Math.max(2.24, (f ? f.z : 2.1) + 0.03)); up.add(q2); } HU.pz = -z - 0; g.userData.pl = [0, 0.62 + dy, -2.19 - z + 0.02]; g.userData.tl = [0.6, ty - 0.06 + dy, -2.19 - zr + 0.03]; g.userData.ta = [0.6, ty + 0.06 + dy, -2.19 - zr + 0.03]; { const pf2 = ray([0.36, 0.575, -4], [0, 0, 1]), zz = (pf2 ? pf2.z : zr) - 0.03, c1 = cyl(up, cr, 0.066, 0.07, 0.07, 0.36, 0.575, zz, 32); c1.rotation.x = Math.PI / 2; const c2 = cyl(up, MC.rd3 || M.tail(), 0.056, 0.056, 0.08, 0.36, 0.575, zz - 0.004, 32); c2.rotation.x = Math.PI / 2; } }
  /* tampon */
  if (!m.b) for (const [z, k] of [[2.19, 1], [-2.2, -1]]) { const ro = (a, b, r) => { rod(up, cr, a, b, r); for (const p of [a, b]) sph(up, cr, r, ...p); }; for (const y of [0.35, 0.405]) { ro([-0.74, y, z], [0.74, y, z], 0.034); for (const x of [-1, 1]) { ro([x * 0.74, y, z], [x * 0.845, y, z - k * 0.09], 0.034); ro([x * 0.845, y, z - k * 0.09], [x * 0.86, y, z - k * 0.36], 0.032); } } box(up, M.black(), 1.46, 0.016, 0.02, 0, 0.378, z + k * 0.028); for (const x of [-0.36, 0.36]) { ro([x, 0.31, z + k * 0.02], [x, 0.47, z + k * 0.02], 0.032); } }
  if (m.b === 1) { for (const [z, k] of [[2.17, 1], [-2.18, -1]]) { box(up, pm, 1.66, 0.2, 0.13, 0, 0.37, z); box(up, M.black(), 1.1, 0.075, 0.14, 0, 0.36, z + k * 0.004); box(up, pm, 1.72, 0.03, 0.24, 0, 0.255, z + k * 0.04); } }
  if (m.b === 2) for (const [z, k] of [[2.17, 1], [-2.18, -1]]) { for (const y of [0.34, 0.5]) { rod(up, gun(), [-0.62, y, z + k * 0.05], [0.62, y, z + k * 0.05], 0.03); } for (const x of [-0.55, -0.2, 0.2, 0.55]) rod(up, gun(), [x, 0.3, z + k * 0.05], [x, k > 0 ? 0.62 : 0.52, z + k * 0.05], 0.022); }
  /* egzoz */
  { const n = m.e >= 2 ? [-0.5, -0.4, 0.4, 0.5] : m.e === 1 ? [0.4, 0.5] : [0.45], r = m.e ? 0.045 : 0.028; for (const x of n) { const q = new Mesh(new CylinderGeometry(r, r, 0.22, 20, 1, true), new MeshStandardMaterial({ color: 0xd2d6da, metalness: 1, roughness: 0.2, side: DoubleSide })); q.rotation.x = Math.PI / 2; q.position.set(-x, 0.235, -2.2); up.add(q); const k = new Mesh(new CircleGeometry(r * 0.9, 18), M.black()); k.rotation.y = Math.PI; k.position.set(-x, 0.235, -2.28); up.add(k); } g.userData.ex = [n[n.length - 1], 0.235 + dy, 0.12]; }
  /* spoiler */
  if (m.s === 1) { const q = box(up, pm, 1.34, 0.035, 0.2, 0, 0.985, -2.03); q.rotation.x = 0.28; }
  if (m.s === 2) { const q = box(up, pm, 1.5, 0.035, 0.3, 0, 1.2, -2.0); q.rotation.x = 0.12; for (const x of [-0.52, 0.52]) box(up, gun(), 0.03, 0.26, 0.16, x, 1.07, -1.97); for (const x of [-0.76, 0.76]) box(up, pm, 0.025, 0.14, 0.32, x, 1.2, -2.0); }
  /* üst bagaj */
  const rt = 1.41; if (m.k) { const s = M.steel(); for (const x of [-0.5, 0.5]) { box(up, s, 0.03, 0.03, 1.15, x, rt + 0.09, 0.15); for (const z of [-0.35, 0.65]) box(up, s, 0.03, 0.12, 0.03, x, rt + 0.03, z); } for (let i = 0; i < 6; i++) box(up, s, 1.0, 0.02, 0.03, 0, rt + 0.09, -0.4 + i * 0.22); }
  if (m.k === 2) { const s = M.steel(); box(up, std("suit1", { color: 0x7a3f22, roughness: 0.6, normalMap: tex(NM.plas, 2, 1) }), 0.62, 0.24, 0.42, 0.14, rt + 0.22, -0.1); for (const x of [-0.04, 0.32]) box(up, s, 0.026, 0.25, 0.44, x, rt + 0.22, -0.1); box(up, std("suit2", { color: 0x2f5d63, roughness: 0.6 }), 0.46, 0.18, 0.36, 0.1, rt + 0.43, -0.1); const r = new Mesh(new CylinderGeometry(0.11, 0.11, 0.8, 18), std("mat", { color: 0xc98f2f, roughness: 0.9 })); r.rotation.z = Math.PI / 2; r.position.set(0, rt + 0.21, 0.36); up.add(r); }
  /* ön çamurlukta bayrak direği; dalgalanan bayrak oyunda canlı çizilir */
  if (m.f !== 0) { const z = 1.72; let y0 = 0.86, x0 = 0.66; const p = new Vector3(); rc.set(new Vector3(x0, 3, z), new Vector3(0, -1, 0)); ray.h = []; body.raycast(rc, ray.h); ray.h.sort((a, b) => a.distance - b.distance); if (ray.h[0]) y0 = ray.h[0].point.y - dy; for (const sd of [-1]) { rod(up, cr, [sd * x0, y0 - 0.02, z], [sd * x0, y0 + 0.5, z], 0.008); sph(up, cr, 0.018, sd * x0, y0 + 0.51, z); cyl(up, cr, 0.02, 0.028, 0.03, sd * x0, y0 + 0.01, z); } g.userData.fl = [x0, y0 + dy + 0.49, -2.19 - z]; }
  for (const sd of [-1, 1]) for (const z of HU.ax) rimW(b, sd, sd * 0.735, 0.3, z, 0.3, m.r | 0);
  { const s = new Mesh(new BoxGeometry(1.45, 0.12, 3.6), M.black()); s.position.set(0, 0.28, 0); up.add(s); }
  g.userData.W = 1.72; return g;
}
const MODELS = {
  sedan: (c, p) => car(S0, c, p),
  emektar: (c, p) => hurda(c, p),
  tosba: (c) => tosba(c),
  taxi: (c, p) => car({ ...S0, extra: (g, W) => { box(g, M.yellow(), 0.5, 0.16, 0.2, 0, 1.6, -1.85); for (let i = 0; i < 24; i++) for (const sd of [-1, 1]) box(g, i % 2 ? M.black() : M.white(), 0.01, 0.07, 0.13, sd * (W / 2 + 0.004), 0.8, -0.75 - i * 0.13); } }, c, p),
  police: (c, p) => car({ ...S0, extra: (g, W) => { lbar(1.53, -1.9)(g, W); strip(M.blue(), 0.7, 0.16, 4.5)(g, W); box(g, M.blue(), W * 0.42, 0.1, 0.03, 0, 0.86, 0.022); } }, c, p),
  hatch: (c, p) => car({ L: 3.9, W: 1.72, H: 1.47, yb: 0.94, yd: 0.96, yh: 0.88, rb: 0.16, rt: 0.55, ft: 2.0, cb: 2.8, xr: 0.68, xo: 0.76, ty: 0.86, tl: { w: 0.24, h: 0.24 } }, c, p),
  sport: (c, p) => car({ L: 4.4, W: 1.9, H: 1.2, y0: 0.2, yb: 0.8, yd: 0.86, yh: 0.68, rb: 0.5, rt: 1.55, ft: 2.2, cb: 3.05, r: 0.35, inT: 0.34, ty: 0.72, tl: { w: 0.6, h: 0.07 }, ex: [-0.42, -0.3, 0.3, 0.42], extra: (g, W, b) => { box(g, b, W - 0.16, 0.04, 0.26, 0, 1.03, -0.14); for (const x of [-0.6, 0.6]) box(g, M.black(), 0.05, 0.16, 0.12, x, 0.94, -0.16); box(g, M.black(), W - 0.4, 0.12, 0.12, 0, 0.27, 0.03); } }, c, p),
  cabrio: (c, p) => car({ L: 4.3, W: 1.86, H: 1.25, y0: 0.21, yb: 0.84, yd: 0.88, yh: 0.74, rb: 1.2, rt: 1, ft: 1, cb: 3.0, roof: 0, ty: 0.74, tl: { w: 0.5, h: 0.09 }, ex: [-0.45, 0.45], extra: (g, W) => { box(g, M.black(), W - 0.3, 0.06, 1.75, 0, 0.86, -2.05); for (const x of [-0.4, 0.4]) { const s = std("seat", { color: 0x8a5a36, roughness: 0.6 }); box(g, s, 0.52, 0.42, 0.16, x, 1.03, -1.6); box(g, s, 0.28, 0.16, 0.12, x, 1.3, -1.58); } const w = new Mesh(new BoxGeometry(W - 0.3, 0.42, 0.03), new MeshPhysicalMaterial({ color: 0x9fc0d4, transparent: true, opacity: 0.45, roughness: 0.05 })); w.position.set(0, 1.03, -2.95); w.rotation.x = -0.55; g.add(w); } }, c, p),
  suv: (c, p) => car({ L: 4.7, W: 1.92, H: 1.82, y0: 0.36, yb: 1.12, yd: 1.14, yh: 1.06, rb: 0.12, rt: 0.35, ft: 2.45, cb: 3.25, r: 0.4, xr: 0.9, xo: 0.92, inT: 0.2, ty: 1.0, tl: { w: 0.2, h: 0.4 }, extra: (g, W) => { for (const x of [-0.62, 0.62]) box(g, M.steel(), 0.05, 0.05, 1.9, x, 1.95, -1.4); const t = new Mesh(new CylinderGeometry(0.34, 0.34, 0.2, 24), [M.tyre(), M.dark(), M.dark()]); t.rotation.x = Math.PI / 2; t.position.set(0, 0.98, 0.12); g.add(t); } }, c, p),
  pickup: (c, p) => car({ L: 5.2, W: 1.9, H: 1.78, y0: 0.36, yb: 1.08, yd: 1.1, yh: 1.02, rb: 1.95, rt: 2.05, ft: 3.0, cb: 3.75, r: 0.4, xr: 1.05, xo: 0.95, inT: 0.2, ty: 0.92, tl: { w: 0.18, h: 0.32 }, extra: (g, W) => { box(g, M.black(), W - 0.3, 0.05, 1.6, 0, 1.11, -1.02); const wd = std("cargo", { color: 0x9a6b3c, roughness: 0.8, normalMap: tex(NM.bark, 1, 1) }); box(g, wd, 0.8, 0.45, 0.7, -0.3, 1.32, -1.4); box(g, wd, 0.55, 0.3, 0.55, 0.5, 1.25, -1.0); } }, c, p),
  van: (c, p) => van({ L: 5, W: 2, H: 2.3, r: 0.36, xr: 0.95, xo: 0.95, y0: 0.32, rake: 0.75, nose: 0.65, wb: 1.2, w0: 1.35, w1: 1.92, ty: 1.15, th: 0.5 }, c, p),
  minibus: (c, p) => van({ L: 5.8, W: 2.05, H: 2.5, r: 0.38, xr: 1.2, xo: 1, y0: 0.34, rake: 0.7, nose: 0.4, wb: 1.25, w0: 1.4, w1: 2.1, side: 4, ty: 1.1, th: 0.5, extra: (g, W) => { strip(M.blue(), 1.0, 0.1, 5.8)(g, W); box(g, M.yellow(), 0.9, 0.18, 0.1, 0, 2.56, -5.0); } }, c, p),
  ambulance: (c, p) => van({ L: 5.8, W: 2.1, H: 2.6, r: 0.38, xr: 1.1, xo: 1, y0: 0.34, rake: 0.7, nose: 0.55, wb: 1.25, w0: 1.45, w1: 2.05, ty: 1.2, th: 0.5, extra: (g, W) => { strip(M.red(), 1.12, 0.22, 5.8)(g, W); box(g, M.red(), W - 0.5, 0.16, 0.02, 0, 1.12, 0.012); box(g, M.red(), 0.36, 0.12, 0.02, 0.55, 0.86, 0.013); box(g, M.red(), 0.12, 0.36, 0.02, 0.55, 0.86, 0.013); lbar(2.62, -0.35)(g, W); } }, c, p),
  bus: (c, p) => van({ L: 10, W: 2.5, H: 3.1, r: 0.5, xr: 2.6, xo: 2.4, y0: 0.36, rake: 0.2, nose: 0.05, wb: 1.2, w0: 1.35, w1: 2.5, side: 7, ww: 0.3, dual: 1, ty: 1.0, tw: 0.22, th: 0.5, rwh: 0.7, rwy: 2.1, extra: (g, W) => { box(g, M.grille(), 1.5, 0.6, 0.03, 0, 1.1, 0.01); box(g, M.black(), 1.4, 0.22, 0.03, 0, 2.78, 0.006); box(g, M.yellow(), 0.7, 0.12, 0.035, 0, 2.78, 0.008); } }, c, p),
  coach: (c, p) => van({ L: 10.5, W: 2.5, H: 3.55, r: 0.5, xr: 2.8, xo: 2.5, y0: 0.36, rake: 0.5, nose: 0.05, wb: 1.4, w0: 1.75, w1: 2.95, side: 6, ww: 0.3, dual: 1, ty: 1.05, tw: 0.24, th: 0.62, rwh: 0.8, rwy: 2.5, extra: (g, W) => { strip(M.white(), 1.2, 0.2, 10)(g, W); box(g, M.grille(), 1.6, 0.55, 0.03, 0, 1.0, 0.01); } }, c, p),
  truck: (c, p) => { const g = truckBase(c, 9), W = 2.5, m = paint(c, { roughness: 0.55, clearcoat: 0.3, normalMap: tex(NM.corr, 5, 1), normalScale: new Vector2(1.2, 1.2) }), d = paint(c, { roughness: 0.5, clearcoat: 0.4 }); box(g, m, W, 2.85, 6.6, 0, 2.38, -3.32); box(g, d, W - 0.06, 2.75, 0.05, 0, 2.38, 0.0);
    for (const x of [-0.72, -0.32, 0.32, 0.72]) { rod(g, M.steel(), [x, 1.05, 0.05], [x, 3.7, 0.05], 0.022); box(g, M.dark(), 0.2, 0.06, 0.05, x + (x < 0 ? 0.08 : -0.08), 1.75, 0.05); } box(g, M.black(), 0.02, 2.7, 0.02, 0, 2.38, 0.03); for (const x of [-1.2, 1.2]) box(g, M.steel(), 0.07, 2.85, 0.07, x, 2.38, 0.0); box(g, M.steel(), W, 0.08, 0.07, 0, 3.78, 0.0);
    for (const x of [-1, 0, 1]) box(g, M.amber(), 0.14, 0.05, 0.05, x, 3.84, 0.0); if (p === 1) for (const x of [-0.5, 0.5]) box(g, M.white(), 0.3, 2.7, 0.02, x, 2.38, 0.028); if (p === 2) box(g, M.trim(), W - 0.06, 1.1, 0.02, 0, 1.6, 0.028); return g; },
  tanker: (c) => { const g = truckBase(c, 9), t = new Mesh(new CylinderGeometry(1.2, 1.2, 6.4, 40), std("tank", { color: 0xd4d7da, metalness: 0.85, roughness: 0.25, normalMap: tex(NM.flake, 3, 1) })); t.rotation.x = Math.PI / 2; t.position.set(0, 2.2, -3.25); g.add(t); const e = new Mesh(new SphereGeometry(1.2, 32, 16), t.material); e.scale.z = 0.25; e.position.set(0, 2.2, -0.05); g.add(e); const b = new Mesh(new TorusGeometry(1.2, 0.05, 8, 40), paint(c)); b.position.set(0, 2.2, -0.05); g.add(b); box(g, paint("#e8590c"), 0.6, 0.4, 0.03, 0, 1.7, 0.26); for (const x of [-0.22, 0.22]) rod(g, M.steel(), [x + 0.7, 1.0, 0.3], [x + 0.5, 3.3, 0.1], 0.025); return g; },
  garbage: (c) => { const g = truckBase(c, 7.5), m = paint(c, { roughness: 0.55, clearcoat: 0.3 }); box(g, m, 2.45, 2.3, 4.6, 0, 2.2, -2.8); const s = new Shape(); s.moveTo(-0.15, 0.8); s.lineTo(0.75, 0.8); s.lineTo(0.75, 3.35); s.lineTo(0.35, 3.35); s.quadraticCurveTo(-0.15, 2.8, -0.15, 1.9); s.lineTo(-0.15, 0.8); g.add(new Mesh(extr(s, 2.45, 0.05, 2), m)); box(g, M.black(), 1.9, 0.9, 0.1, 0, 1.35, 0.14); for (const x of [-1.05, 1.05]) box(g, M.yellow(), 0.1, 1.5, 0.06, x, 1.6, 0.17); return g; },
  fire: (c) => { const g = truckBase(c, 8), m = paint(c); box(g, m, 2.48, 2.0, 5.3, 0, 2.0, -2.75); box(g, M.steel(), 2.1, 1.3, 0.04, 0, 1.9, 0.0); for (let i = 0; i < 6; i++) box(g, M.dark(), 2.05, 0.02, 0.05, 0, 1.4 + i * 0.2, 0.01); for (const x of [-0.35, 0.35]) box(g, M.steel(), 0.07, 0.09, 5, x, 3.15, -2.6); for (let i = 0; i < 10; i++) box(g, M.steel(), 0.7, 0.05, 0.05, 0, 3.15, -0.3 - i * 0.5); strip(M.white(), 1.4, 0.16, 5.6)(g, 2.48); lbar(3.05, -7.0)(g, 2.5); g.userData.lb = [0.95, 2.85, 0.02]; for (const sd of [-1, 1]) box(g, sd < 0 ? M.lbR() : M.lbB(), 0.26, 0.16, 0.1, sd * 0.95, 2.85, 0.0); return g; }
};

/* ---------- çevre modelleri ---------- */
function blob(g, m, r, x, y, z, sd, sq) { const q = new IcosahedronGeometry(r, 3), a = q.attributes.position, v = new Vector3(), rr = rnd(sd); const ph = [rr() * 6, rr() * 6, rr() * 6]; for (let i = 0; i < a.count; i++) { v.fromBufferAttribute(a, i); const k = 1 + 0.13 * Math.sin(v.x * 7 / r + ph[0]) * Math.sin(v.y * 6 / r + ph[1]) + 0.1 * Math.sin(v.z * 9 / r + ph[2]); v.multiplyScalar(k); a.setXYZ(i, v.x, v.y * (sq || 1), v.z); } q.computeVertexNormals(); const s = new Mesh(q, m); s.position.set(x, y, z); g.add(s); }
const leaf = (c) => new MeshStandardMaterial({ color: c, roughness: 0.95, map: tex(NM.leafC, 3, 3, true), normalMap: tex(NM.leaf, 3, 3), normalScale: new Vector2(1.6, 1.6), envMapIntensity: 0.5 });
const bark = () => std("bark", { color: 0x6b4c36, roughness: 0.95, normalMap: tex(NM.bark, 1, 2), normalScale: new Vector2(1.5, 1.5) });
const PROP = {
  tree: (v) => { const g = new Group(), r = rnd(v + 11), m = leaf([0x4f8a3a, 0x5d8f35, 0x3f7d3c, 0x7c8f35][v % 4]); const t = new Mesh(new CylinderGeometry(0.1, 0.17, 1.6, 10), bark()); t.position.y = 0.8; g.add(t); blob(g, m, 0.95, 0, 2.2, 0, v + 1); for (let i = 0; i < 5; i++) { const a = r() * 6.3; blob(g, m, 0.5 + r() * 0.25, Math.cos(a) * 0.75, 1.8 + r() * 1.1, Math.sin(a) * 0.6, v * 9 + i); } return g; },
  pine: (v) => { const g = new Group(), sn = v >= 4, m = leaf(sn ? 0x54776a : [0x2f6240, 0x376b3c, 0x2a5a45, 0x3b6a35][v % 4]), t = new Mesh(new CylinderGeometry(0.08, 0.14, 0.8, 8), bark()); t.position.y = 0.4; g.add(t); for (let i = 0; i < 5; i++) { const R1 = 1.05 - i * 0.19, y = 0.8 + i * 0.55, q = new ConeGeometry(R1, 0.95, 18, 3), a = q.attributes.position; for (let k = 0; k < a.count; k++) { const an = Math.atan2(a.getZ(k), a.getX(k)), f = 1 + 0.13 * Math.sin(an * 7 + i * 2 + v); a.setX(k, a.getX(k) * f); a.setZ(k, a.getZ(k) * f); } q.computeVertexNormals(); const c = new Mesh(q, m); c.position.y = y; g.add(c); if (sn) { const w = new Mesh(new ConeGeometry(R1 * 0.72, 0.62, 14), M.white()); w.position.y = y + 0.2; g.add(w); } } return g; },
  palm: (v) => { const g = new Group(), m = leaf(0x4c8c3c), lean = (v % 3 - 1) * 0.25; let p = [0, 0, 0]; for (let i = 0; i < 6; i++) { const n = [lean * Math.pow((i + 1) / 6, 2) * 1.6, (i + 1) * 0.55, 0]; rod(g, bark(), p, n, 0.12 - i * 0.008); p = n; } for (let i = 0; i < 11; i++) { const a = (i / 11) * 6.283 + v; const pts = []; const W1 = 0.17; for (let k = 0; k <= 7; k++) { const u = k / 7, d = u * 1.5, y = Math.sin(u * 1.9) * 0.45 - u * u * 0.85, w = W1 * Math.sin(Math.PI * (0.12 + u * 0.86)); pts.push([d, y, w]); } const vv = []; for (let k = 0; k < 7; k++) { const A = pts[k], B = pts[k + 1]; for (const s of [-1, 1]) vv.push(A[0], A[1], 0, B[0], B[1], 0, B[0], B[1] - B[2] * 0.6, s * B[2], A[0], A[1], 0, B[0], B[1] - B[2] * 0.6, s * B[2], A[0], A[1] - A[2] * 0.6, s * A[2]); } const b = new BufferGeometry(); b.setAttribute("position", new BufferAttribute(new Float32Array(vv), 3)); b.computeVertexNormals(); const q = new Mesh(b, PROP._pm || (PROP._pm = new MeshStandardMaterial({ color: 0x4f8f3d, roughness: 0.7, side: DoubleSide }))); q.position.set(...p); q.rotation.y = a; g.add(q); } return g; },
  house: (v, o) => { const g = new Group(), W = 5, D1 = 5, H = 2.9, wm = new MeshStandardMaterial({ color: new Color(o.w), roughness: 0.92, map: tex(NM.plasC, 2, 1, true), normalMap: tex(NM.plas, 2, 1), normalScale: new Vector2(0.8, 0.8) }), rm = new MeshStandardMaterial({ color: new Color(o.r), roughness: 0.75, map: tex(NM.tileC, 2, 1.4, true), normalMap: tex(NM.tile, 2, 1.4), normalScale: new Vector2(1.5, 1.5) }); box(g, wm, W, H, D1, 0, H / 2, -D1 / 2);
    if (o.k === "tile" || o.k === "steep") { const h = o.k === "steep" ? 3.2 : 1.6, s = Math.hypot(D1 / 2 + 0.4, h), a = Math.atan2(h, D1 / 2 + 0.4); for (const sd of [-1, 1]) { const q = new Mesh(new BoxGeometry(W + 0.8, 0.14, s), rm); q.position.set(0, H + h / 2 - 0.02, -D1 / 2 + sd * (D1 / 4 + 0.2)); q.rotation.x = sd * a; g.add(q); } const P = [], z0 = 0, z1 = -D1; for (const sd of [-1, 1]) P.push(sd * W / 2, H, z0, sd * W / 2, H, z1, sd * W / 2, H + h * 0.86, -D1 / 2); const b = new BufferGeometry(); b.setAttribute("position", new BufferAttribute(new Float32Array(P), 3)); b.computeVertexNormals(); const wm2 = new MeshStandardMaterial({ color: new Color(o.w), roughness: 0.92, side: DoubleSide }); g.add(new Mesh(b, wm2)); box(g, std("brick", { color: 0x8d5a48, roughness: 0.9, normalMap: tex(NM.tile, 1, 1) }), 0.5, 1.2, 0.5, 1.3, H + h * 0.8, -D1 * 0.65); }
    else { box(g, rm, W + 0.3, 0.25, D1 + 0.3, 0, H + 0.1, -D1 / 2); if (o.k === "dome") { const q = new Mesh(new SphereGeometry(1.1, 20, 12, 0, 6.3, 0, 1.6), rm); q.position.set(0, H + 0.2, -D1 / 2); g.add(q); } else { box(g, M.white(), 0.9, 0.5, 0.9, 1.4, H + 0.5, -3); box(g, M.glass(), 1.4, 0.06, 1, -1, H + 0.55, -2).rotation.x = 0.5; } }
    const wn = std(o.lit ? "winL" : "winD", o.lit ? { color: 0xffd98a, emissive: 0xffc55e, emissiveIntensity: 1.6 } : { color: 0x263a48, roughness: 0.08, metalness: 0.3, envMapIntensity: 1.4 }); const fr = M.white();
    for (const x of [-1.5, 1.5]) { box(g, fr, 1.15, 1.2, 0.06, x, 1.65, 0.0); box(g, wn, 0.95, 1.0, 0.08, x, 1.65, 0.01); box(g, fr, 0.05, 1, 0.1, x, 1.65, 0.02); }
    for (const z of [-1.4, -3.6]) for (const sd of [-1, 1]) { box(g, fr, 0.06, 1.2, 1.15, sd * W / 2, 1.65, z); box(g, wn, 0.08, 1, 0.95, sd * W / 2, 1.65, z); } box(g, std("door", { color: 0x6b3f25, roughness: 0.6, normalMap: tex(NM.corr, 0.4, 1) }), 0.95, 2.05, 0.08, 0, 1.02, 0.01); box(g, rm, 1.5, 0.1, 0.9, 0, 2.25, 0.35).rotation.x = 0.15; g.userData.W = W; return g; },
  apt: (v, o) => { const g = new Group(), fl = 4 + (v % 5), W = 7, D1 = 6, h = 2.8, H = fl * h, r = rnd(v * 13 + 5), wm = new MeshStandardMaterial({ color: new Color(["#d9cdb8", "#cfb09a", "#b9c3cc", "#e3dcc4", "#c98f74"][v % 5]), roughness: 0.92, map: tex(NM.plasC, 2, fl / 2, true), normalMap: tex(NM.plas, 3, fl), normalScale: new Vector2(0.7, 0.7) }); box(g, wm, W, H, D1, 0, H / 2, -D1 / 2); box(g, std("roofc", { color: 0x6d6a66, roughness: 0.9 }), W + 0.3, 0.3, D1 + 0.3, 0, H + 0.1, -D1 / 2); box(g, M.white(), 1.6, 1.3, 1.6, 1.6, H + 0.9, -3.5); const lt = std("winL", { color: 0xffd98a, emissive: 0xffc55e, emissiveIntensity: 1.6 }), dk = std("winD", { color: 0x263a48, roughness: 0.08, metalness: 0.3, envMapIntensity: 1.4 }), sl = std("slab", { color: 0xe8e4da, roughness: 0.85 });
    for (let f = 0; f < fl; f++) { const y = f * h + 1.5; for (let c = 0; c < 3; c++) { const x = -2.35 + c * 2.35, L1 = o.lit && r() < 0.55; if (f === 0) { box(g, L1 || o.lit ? lt : dk, 1.9, 1.9, 0.08, x, 1.15, 0.01); continue; } box(g, L1 ? lt : dk, 1.35, 1.45, 0.08, x, y, 0.01); box(g, M.white(), 0.05, 1.45, 0.1, x, y, 0.015); if (c !== 1) { box(g, sl, 1.9, 0.12, 0.9, x, y - 0.85, 0.45); box(g, M.dark(), 1.9, 0.06, 0.05, x, y - 0.05, 0.88); for (let k = 0; k < 7; k++) box(g, M.dark(), 0.03, 0.75, 0.03, x - 0.9 + k * 0.3, y - 0.42, 0.88); } } for (const sd of [-1, 1]) for (const z of [-1.5, -4.2]) box(g, o.lit && r() < 0.45 ? lt : dk, 0.08, 1.3, 1.2, sd * W / 2, y, z); } if (o.lit || 1) box(g, std(["aw0", "aw1", "aw2"][v % 3], { color: [0xb5342c, 0x1f6e8c, 0x2f7d4f][v % 3], roughness: 0.8, normalMap: tex(NM.corr, 2, 1) }), W - 0.3, 0.08, 1.2, 0, 2.45, 0.55).rotation.x = 0.25; g.userData.W = W; return g; },
  rock: (v) => { const g = new Group(), m = new MeshStandardMaterial({ color: [0x8f7a68, 0x9a6a52, 0x7f7a72][v % 3], roughness: 0.95, normalMap: tex(NM.bark, 2, 2), normalScale: new Vector2(2, 2), flatShading: true }); blob(g, m, 0.7, 0, 0.3, 0, v + 3, 0.75); blob(g, m, 0.42, 0.7, 0.16, 0.2, v + 8, 0.7); return g; },
  bush: (v) => { const g = new Group(), m = leaf([0x7f8a45, 0x8d8348, 0x5c7d3c][v % 3]); blob(g, m, 0.45, 0, 0.3, 0, v, 0.7); blob(g, m, 0.3, 0.42, 0.22, 0.1, v + 5, 0.7); return g; }
};


/* ---------- keşif sahneleri (şehre özgü 3D) ---------- */
const flat = (k, c, r, o) => std("f" + k, Object.assign({ color: c, roughness: r == null ? 0.8 : r }, o));
const cyl = (g, m, r1, r2, h, x, y, z, s) => { const q = new Mesh(new CylinderGeometry(r1, r2, h, s || 18), m); q.position.set(x, y, z); g.add(q); return q; };
const sph = (g, m, r, x, y, z, sy) => { const q = new Mesh(new SphereGeometry(r, 16, 12), m); q.scale.y = sy || 1; q.position.set(x, y, z); g.add(q); return q; };
const cone = (g, m, r, h, x, y, z, s) => { const q = new Mesh(new ConeGeometry(r, h, s || 18), m); q.position.set(x, y, z); g.add(q); return q; };
const stone = () => std("stone", { color: 0xc7b48f, roughness: 0.92, normalMap: tex(NM.tile, 2, 2), normalScale: new Vector2(1, 1), map: tex(NM.plasC, 1, 1, true) });
const grey = () => std("greyst", { color: 0x9a948a, roughness: 0.95, normalMap: tex(NM.bark, 1, 1), normalScale: new Vector2(1.2, 1.2) });
const snowM = () => flat("snow", 0xf5f8fc, 0.7), water = () => std("water", { color: 0x2f8fb5, roughness: 0.08, metalness: 0.2, normalMap: tex(NM.plas, 3, 3), normalScale: new Vector2(1.5, 1.5), envMapIntensity: 1.4 });
const grassP = (g, c, w) => { box(g, std("gp" + c, { color: c, roughness: 0.95, normalMap: tex(NM.leaf, 4, 3) }), w || 6, 0.12, 4.4, 0, 0.0, -2.1); };
const crate = (g, x, z, col) => { box(g, std("wood", { color: 0xa5763f, roughness: 0.85, normalMap: tex(NM.bark, 1, 1) }), 0.9, 0.38, 0.62, x, 0.25, z); const m = flat("fr" + col, col, 0.45), r = rnd(9); for (let i = 0; i < 16; i++) sph(g, m, 0.1, x - 0.34 + (i % 4) * 0.23, 0.47 + (i > 11 ? 0.1 : 0), z - 0.2 + ((i >> 2) % 3) * 0.2 + r() * 0.03); };
const SCN = {
  garden(g, o) { grassP(g, 0x4d7a35, 6.4); const r = rnd(5), lf = leaf(0x3f7a34), fm = flat("fl" + o.c, o.c, 0.5), f2 = flat("fl2" + o.c2, o.c2 || o.c, 0.5); for (let k = 0; k < 5; k++) for (let i = 0; i < 9; i++) { const x = -2.9 + i * 0.72 + (k % 2) * 0.3, z = -0.35 - k * 0.8; blob(g, lf, 0.3, x, 0.3, z, i + k * 9, 0.8); for (let j = 0; j < 7; j++) { const a = r() * 6.3, d = r() * 0.27; sph(g, j % 3 ? fm : f2, o.t ? 0.085 : 0.095, x + Math.cos(a) * d, 0.5 + r() * (o.t ? 0.24 : 0.12), z + Math.sin(a) * d + 0.05, o.t ? 1.5 : 0.8); } } const w = M.white(); for (const x of [-1.3, 1.3]) rod(g, w, [x, 0, 0.2], [x, 2.2, 0.2], 0.05); for (let i = 0; i < 9; i++) { const a = (i / 8) * Math.PI, x = -Math.cos(a) * 1.3, y = 2.2 + Math.sin(a) * 0.9; blob(g, lf, 0.24, x, y, 0.2, i); sph(g, fm, 0.13, x + 0.08, y + 0.1, 0.4); sph(g, fm, 0.11, x - 0.1, y - 0.06, 0.4); } return [6.6, 3.7]; },
  orchard(g, o) { grassP(g, 0x6f8a42, 6.4); const lf = leaf(o.l || 0x4f8a3a), fm = flat("of" + o.c, o.c, 0.4), r = rnd(o.c); for (const [x, z, s] of [[-2, -1.2, 1], [0.5, -2.4, 0.95], [2.3, -1.1, 1.05]]) { cyl(g, bark(), 0.1, 0.17, 1.3, x, 0.65, z); blob(g, lf, 0.95 * s, x, 2.0, z, x * 7 + 20); blob(g, lf, 0.6, x + 0.6, 1.75, z + 0.2, 5); blob(g, lf, 0.6, x - 0.6, 1.8, z + 0.1, 8); for (let i = 0; i < 22; i++) { const a = r() * 3.14, b = r() * 2.2 - 1.0; sph(g, fm, 0.12, x + Math.cos(a) * Math.cos(b) * 1.12, 1.95 + Math.sin(b) * 0.85, z + Math.sin(a) * Math.cos(b) * 1.0 + 0.12); } } crate(g, -0.9, 0.1, o.c); crate(g, 0.2, 0.15, o.c); crate(g, 1.2, 0.05, o.c); return [6.6, 3.3]; },
  rows(g, o) { for (let k = 0; k < 6; k++) { const z = -k * 0.85, y = k * 0.38; box(g, flat("soil", 0x7a5a38), 6.6, 0.4 + y, 0.85, 0, y / 2 - 0.05, z - 0.3); for (let i = 0; i < 11; i++) blob(g, leaf(o.c), 0.36, -3 + i * 0.6, y + 0.4, z - 0.25, i + k * 11, 0.65); } crate(g, 0, 0.35, o.f || 0x5fae3a); return [6.8, 3.4]; },
  castle(g, o) { const s = stone(), x0 = [-2.6, 2.6]; box(g, grey(), 7, 0.9, 4, 0, 0.35, -2.2); box(g, s, 5.2, 2.3, 0.7, 0, 1.9, -1.4); for (let i = 0; i < 9; i++) box(g, s, 0.36, 0.35, 0.72, -2.3 + i * 0.58, 3.2, -1.4); for (const x of x0) { cyl(g, s, 0.85, 0.95, 3.6, x, 2.4, -1.3, 24); for (let i = 0; i < 9; i++) { const a = (i / 9) * 6.28; box(g, s, 0.28, 0.35, 0.28, x + Math.cos(a) * 0.75, 4.35, -1.3 + Math.sin(a) * 0.75); } box(g, M.black(), 0.14, 0.6, 0.1, x, 2.9, -0.42); } box(g, M.black(), 1.1, 1.5, 0.1, 0, 1.5, -1.03); const t = cyl(g, M.black(), 0.55, 0.55, 0.1, 0, 2.25, -1.03); t.rotation.x = Math.PI / 2; rod(g, M.steel(), [0, 3, -1.4], [0, 5.3, -1.4], 0.03); box(g, M.red(), 0.95, 0.6, 0.03, 0.5, 4.95, -1.4); return [7.2, 5.4]; },
  mosque(g, o) { const s = flat("msq", 0xe6dfcd, 0.85, { normalMap: tex(NM.plas, 2, 2) }), d = flat("dome" + (o.c || 0), o.c || 0x5d7482, 0.35, { metalness: 0.4 }); box(g, s, 4, 2.2, 3.6, 0, 1.1, -2.2); sph(g, d, 1.6, 0, 2.2, -2.2); for (const x of [-1.5, 1.5]) sph(g, d, 0.55, x, 2.2, -0.9); cone(g, flat("gold", 0xd9a520, 0.3, { metalness: 0.9 }), 0.08, 0.5, 0, 4.0, -2.2); for (const x of o.one ? [2.7] : [-2.7, 2.7]) { cyl(g, s, 0.2, 0.24, 4.6, x, 2.3, -1.6); cyl(g, s, 0.34, 0.28, 0.2, x, 3.6, -1.6); cone(g, d, 0.24, 1.0, x, 5.1, -1.6); } for (let i = 0; i < 3; i++) { box(g, M.black(), 0.6, 1.1, 0.06, -1.2 + i * 1.2, 0.65, -0.38); const t = cyl(g, M.black(), 0.3, 0.3, 0.06, -1.2 + i * 1.2, 1.2, -0.38); t.rotation.x = Math.PI / 2; } if (o.turq) cone(g, flat("turq", 0x1f9a8f, 0.35), 0.8, 1.6, 0, 4.1, -2.2, 12); return [6, 5.8]; },
  tower(g, o) { const s = o.white ? M.white() : stone(); if (o.k === "clock") { box(g, s, 1.9, 1.4, 1.9, 0, 0.7, -1.2); cyl(g, s, 0.62, 0.72, 2.4, 0, 2.6, -1.2, 8); box(g, s, 1.35, 1.1, 1.35, 0, 4.3, -1.2); const f = cyl(g, M.white(), 0.42, 0.42, 0.08, 0, 4.3, -0.5); f.rotation.x = Math.PI / 2; box(g, M.black(), 0.05, 0.32, 0.04, 0, 4.42, -0.44); box(g, M.black(), 0.24, 0.05, 0.04, 0.1, 4.3, -0.44); cone(g, flat("tg", 0x2f7d74, 0.4), 0.95, 1.2, 0, 5.4, -1.2, 8); for (const x of [-0.95, 0.95]) sph(g, stone(), 0.32, x, 1.6, -0.35); } else if (o.k === "light") { cyl(g, M.white(), 0.65, 0.95, 4.2, 0, 2.1, -1.2, 24); for (let i = 0; i < 2; i++) cyl(g, M.red(), 0.78 - i * 0.12, 0.84 - i * 0.12, 0.6, 0, 1.4 + i * 1.5, -1.2, 24); cyl(g, M.dark(), 0.95, 0.95, 0.12, 0, 4.25, -1.2); cyl(g, M.head(), 0.42, 0.42, 0.7, 0, 4.65, -1.2); cone(g, M.red(), 0.6, 0.6, 0, 5.3, -1.2); box(g, grey(), 3.4, 0.4, 3, 0, 0.1, -1.4); } else { cyl(g, s, 1.15, 1.25, 4, 0, 2, -1.4, 28); for (let i = 0; i < 9; i++) { const a = (i / 9) * 6.28; box(g, M.black(), 0.24, 0.5, 0.24, Math.cos(a) * 1.08, 3.5, -1.4 + Math.sin(a) * 1.08); } cyl(g, M.dark(), 1.38, 1.38, 0.12, 0, 4.05, -1.4, 28); cyl(g, s, 0.95, 1.0, 0.7, 0, 4.4, -1.4, 24); cone(g, flat("gt", 0x4b6470, 0.4, { metalness: 0.4 }), 1.25, 1.9, 0, 5.7, -1.4, 28); } return [4.2, 6.8]; },
  ruins(g, o) { const s = o.w ? flat("marb", 0xe9e3d6, 0.6) : stone(); box(g, s, 6.2, 0.35, 3, 0, 0.12, -1.6); [-2.5, -1.25, 0, 1.25, 2.5].forEach((x, i) => { const h = [3, 3, 3, 1.7, 0.9][i]; cyl(g, s, 0.26, 0.3, h, x, 0.3 + h / 2, -1.2, 16); if (h === 3) box(g, s, 0.75, 0.24, 0.75, x, 3.4, -1.2); }); box(g, s, 3.4, 0.5, 0.8, -1.25, 3.75, -1.2); const t = cyl(g, s, 0.28, 0.28, 1.6, 1.9, 0.5, 0); t.rotation.z = 1.4; box(g, s, 0.7, 0.5, 0.6, -0.4, 0.45, 0.1).rotation.y = 0.5; return [6.4, 4.4]; },
  gate(g) { const s = stone(), sh = new Shape(); sh.moveTo(-2.2, 0); sh.lineTo(-2.2, 4.4); sh.lineTo(2.2, 4.4); sh.lineTo(2.2, 0); sh.lineTo(0.85, 0); sh.lineTo(0.85, 2.1); sh.quadraticCurveTo(0.8, 2.8, 0, 3.4); sh.quadraticCurveTo(-0.8, 2.8, -0.85, 2.1); sh.lineTo(-0.85, 0); sh.lineTo(-2.2, 0); const e = new ExtrudeGeometry(sh, { depth: 1, bevelEnabled: true, bevelSize: 0.06, bevelThickness: 0.06, bevelSegments: 2 }); e.translate(0, 0, -1.5); g.add(new Mesh(e, s)); for (const x of [-1.5, 1.5]) for (let i = 0; i < 5; i++) box(g, i % 2 ? s : grey(), 0.75, 0.5, 0.08, x, 0.6 + i * 0.75, -0.42); for (const x of [-2.6, 2.6]) { cyl(g, flat("brk", 0xa5563c, 0.85, { normalMap: tex(NM.tile, 2, 4) }), 0.36, 0.42, 5.4, x, 2.7, -1.2); cone(g, flat("turq", 0x1f9a8f, 0.35), 0.4, 0.7, x, 5.7, -1.2); } return [6.4, 6.2]; },
  chimneys(g, o) { const s = flat("tuff", 0xdcbf98, 0.95, { normalMap: tex(NM.bark, 1, 1), normalScale: new Vector2(1.4, 1.4) }), c = flat("cap", 0x5d4a3f, 0.9, { normalMap: tex(NM.bark, 1, 1) }); (o.n === 3 ? [[-1.7, 3.6, -1], [0, 4.4, -1.6], [1.8, 3.2, -0.8]] : [[-2.4, 3, -1.2], [-0.9, 4.4, -2], [0.9, 3.4, -0.9], [2.4, 4, -1.9]]).forEach(([x, h, z]) => { cone(g, s, 0.95, h * 1.25, x, h * 0.6, z, 14); cone(g, c, 0.55, 0.8, x, h + 0.25, z, 10); }); box(g, M.black(), 0.4, 0.7, 0.1, 0.9, 0.9, -0.12); sph(g, flat("bln", 0xe23b3b, 0.5), 0.75, 2.6, 5.6, -3, 1.15); sph(g, flat("bln2", 0xffc20e, 0.5), 0.5, -2.7, 5.2, -3.4, 1.15); box(g, bark(), 0.3, 0.22, 0.3, 2.6, 4.45, -3); return [6.6, 6.6]; },
  fall(g, o) { const s = grey(); for (let i = 0; i < 9; i++) blob(g, s, 1.1, -3 + i * 0.75, 0.9 + (i % 3) * 0.2, -2.6, i, 1.3); for (let i = 0; i < 8; i++) blob(g, s, 1.0, -2.7 + i * 0.8, 2.6 + (i % 2) * 0.2, -3, i + 20, 1.2); for (const x of [-0.5, 0.1, 0.6]) box(g, flat("fw", 0xe4f3fa, 0.3, { transparent: true, opacity: 0.92 }), 0.55, 3.5, 0.12, x, 1.9, -1.5 + x * 0.1); box(g, water(), 6.6, 0.1, 2.6, 0, 0.05, -0.4); for (let i = 0; i < 9; i++) sph(g, snowM(), 0.24, -0.9 + i * 0.24, 0.18, -1.1, 0.6); blob(g, leaf(0x4a8a3c), 0.8, -2.8, 3.8, -2.4, 3); blob(g, leaf(0x3f7d3c), 0.8, 2.7, 3.7, -2.4, 6); return [6.8, 4.8]; },
  lake(g, o) { box(g, o.salt ? flat("salda", 0xf3efe4, 0.8) : flat("shore", 0xb9a37a, 0.9), 7, 0.12, 4.4, 0, 0.02, -2); box(g, o.salt ? flat("saldaw", 0x2fc4d6, 0.08, { normalMap: tex(NM.plas, 3, 3) }) : water(), 6.6, 0.1, 3.2, 0, 0.1, -2.6); for (let i = 0; i < 7; i++) { const m = flat("hill" + (i % 2) + (o.snow || 0), o.snow ? 0xdfe8f0 : i % 2 ? 0x3f6a45 : 0x4f7a4b); cone(g, m, 1.4, 1.5 + (i % 3) * 0.6, -3 + i, 0.8, -5, 9); } const p = PROP.pine(o.snow ? 4 : 1); p.position.set(-2.7, 0, -0.6); p.scale.setScalar(0.75); g.add(p); const p2 = PROP.pine(o.snow ? 4 : 2); p2.position.set(2.8, 0, -0.9); p2.scale.setScalar(0.65); g.add(p2); const b = new Shape(); b.moveTo(-0.8, 0); b.quadraticCurveTo(0, -0.3, 0.8, 0); b.lineTo(1, 0.3); b.lineTo(-1, 0.3); const e = new ExtrudeGeometry(b, { depth: 0.5, bevelEnabled: false }); const bt = new Mesh(e, flat("boat", 0xc4482e, 0.6)); bt.position.set(0.3, 0.25, -2); g.add(bt); if (o.isl) blob(g, leaf(0x6a9a48), 0.7, -0.9, 0.2, -2.9, 4, 0.3); return [7, 3.4]; },
  cave(g, o) { const s = grey(); for (let i = 0; i < 10; i++) blob(g, s, 1.15, -3 + i * 0.68, 0.8 + (i % 2) * 0.3, -2.4, i, 1.2); for (let i = 0; i < 8; i++) blob(g, s, 1.05, -2.5 + i * 0.7, 2.4, -2.7, i + 30, 1.1); const d = sph(g, M.black(), 1.25, 0, 0.7, -1.2, 1.25); d.scale.z = 0.35; const c = flat("stl" + (o.c || 0), o.c || 0xe9d3a6, 0.4, { emissive: 0x6b4a1c, emissiveIntensity: 0.8 }); for (let i = 0; i < 7; i++) { const q = cone(g, c, 0.11, 0.5 + (i % 3) * 0.25, -0.75 + i * 0.25, 1.65 - (i % 3) * 0.08, -0.72); q.rotation.x = Math.PI; cone(g, c, 0.12, 0.35 + (i % 2) * 0.2, -0.75 + i * 0.25, 0.2, -0.7); } for (const x of [-1.6, 1.6]) { rod(g, bark(), [x, 0, 0], [x, 1.3, 0], 0.05); sph(g, M.head(), 0.13, x, 1.45, 0); } return [6.8, 3.9]; },
  mountain(g, o) { const s = grey(); cone(g, s, 3.3, 5.2, 0.2, 2.5, -3.6, 9); cone(g, snowM(), 1.55, 2.4, 0.2, 4.0, -3.6, 9); cone(g, s, 1.9, 2.8, -2.2, 1.3, -2.6, 8); cone(g, snowM(), 0.72, 1.05, -2.2, 2.25, -2.6, 8); cone(g, s, 1.6, 2.1, 2.5, 0.95, -2.2, 8); for (let i = 0; i < 4; i++) { const p = PROP.pine(o.snow ? 4 : i); p.scale.setScalar(0.42); p.position.set(-2.8 + i * 1.8, 0, -0.5 - (i % 2) * 0.4); g.add(p); } return [7, 5.4]; },
  heads(g) { const s = stone(); cone(g, flat("grv", 0xa89c86, 0.95, { normalMap: tex(NM.bark, 3, 3) }), 3.4, 3.4, 0, 1.6, -3.6, 24); for (const [x, h] of [[-2, 1], [-0.65, 1.15], [0.75, 1.05], [2.1, 0.95]]) { sph(g, s, 0.5 * h, x, 0.75, -0.3, 1.25); box(g, s, 0.16, 0.34, 0.2, x, 0.78, 0.2); for (const e of [-0.17, 0.17]) box(g, M.black(), 0.13, 0.05, 0.03, x + e, 0.93, 0.17); box(g, M.black(), 0.24, 0.04, 0.03, x, 0.48, 0.17); cone(g, s, 0.46 * h, 0.8, x, 1.65, -0.35, 12); } return [6, 4]; },
  horse(g) { const w = std("wood", { color: 0xa5763f, roughness: 0.85, normalMap: tex(NM.bark, 1, 1) }); box(g, w, 2.9, 1.4, 1.3, 0, 2.5, -1.2); for (const x of [-1.15, 1.15]) for (const z of [-0.75, -1.65]) box(g, w, 0.32, 1.9, 0.32, x, 0.95, z); box(g, w, 0.75, 1.9, 0.75, 1.5, 3.6, -1.2).rotation.z = -0.45; box(g, w, 1.25, 0.6, 0.6, 2.25, 4.45, -1.2).rotation.z = -0.25; box(g, bark(), 0.2, 1.6, 0.35, 1.05, 4.0, -1.2).rotation.z = -0.45; box(g, bark(), 0.16, 1.3, 0.16, -1.6, 2.3, -1.2).rotation.z = 0.35; box(g, w, 1.1, 0.9, 1.0, -0.3, 3.55, -1.2); box(g, M.black(), 0.3, 0.35, 0.05, -0.3, 3.6, -0.68); for (const x of [-1.15, 1.15]) { const q = cyl(g, bark(), 0.36, 0.36, 0.2, x, 0.3, -0.5); q.rotation.x = Math.PI / 2; } for (let i = 0; i < 8; i++) rod(g, w, [-0.2, i * 0.24, 0.1], [0.3, i * 0.24, 0.1], 0.03); return [5.4, 5.2]; },
  tpillars(g) { const s = stone(); box(g, flat("dirt", 0xb08a5a, 0.95), 6.6, 0.12, 4, 0, 0.02, -2); for (let i = 0; i < 9; i++) { const a = (i / 8) * 3.14; box(g, s, 1, 0.8, 0.5, Math.cos(a) * 2.9, 0.4, -1.6 - Math.sin(a) * 1.6).rotation.y = a; } for (const [x, z, h] of [[-0.8, -1.3, 3.4], [0.9, -1.3, 3.4], [-2.4, -1.2, 2.2], [2.5, -1.2, 2.2]]) { box(g, s, 0.5, h, 0.32, x, h / 2, z); box(g, s, 1.35, 0.6, 0.4, x, h + 0.25, z); } return [6.6, 4.3]; },
  stall(g, o) { const w = std("wood", { color: 0xa5763f, roughness: 0.85, normalMap: tex(NM.bark, 1, 1) }), c = flat("aw" + o.c, o.c, 0.7), f = flat("fd" + o.f, o.f, 0.4); box(g, w, 3.6, 0.95, 1.2, 0, 0.5, -0.9); box(g, M.white(), 3.75, 0.08, 1.35, 0, 1.0, -0.9); for (const x of [-1.8, 1.8]) for (const z of [-0.3, -1.6]) rod(g, w, [x, 0, z], [x, 2.6, z], 0.05); for (let i = 0; i < 8; i++) { const q = box(g, i % 2 ? M.white() : c, 0.5, 0.06, 1.75, -1.75 + i * 0.5, 2.65, -0.8); q.rotation.x = 0.28; box(g, i % 2 ? M.white() : c, 0.5, 0.26, 0.04, -1.75 + i * 0.5, 2.3, 0.02); } const n = o.k || "pile"; if (n === "doner") { rod(g, M.steel(), [0, 1, -0.8], [0, 2.35, -0.8], 0.03); const q = cyl(g, f, 0.4, 0.22, 1.0, 0, 1.6, -0.8); q.material = flat("dn", o.f, 0.5, { normalMap: tex(NM.corr, 1, 3) }); box(g, flat("fire", 0xff7a20, 0.5, { emissive: 0xff5a10, emissiveIntensity: 1.2 }), 0.7, 1, 0.06, 0, 1.6, -1.35); for (const x of [-1.2, 1.2]) { cyl(g, M.white(), 0.36, 0.3, 0.06, x, 1.08, -0.7); sph(g, f, 0.2, x, 1.16, -0.7, 0.5); } } else if (n === "tray") { for (const x of [-1.15, 0, 1.15]) { cyl(g, M.steel(), 0.5, 0.5, 0.07, x, 1.09, -0.75, 28); cyl(g, f, 0.45, 0.45, 0.1, x, 1.13, -0.75, 28); for (let i = 0; i < 9; i++) sph(g, flat("top" + (o.t || 0), o.t || 0x6fae3a, 0.6), 0.05, x + Math.cos(i * 0.7) * 0.28, 1.2, -0.75 + Math.sin(i * 0.7) * 0.28); } } else if (n === "cup") { for (let i = 0; i < 5; i++) { cone(g, flat("wf", 0xd9a45a, 0.8), 0.15, 0.4, -1.3 + i * 0.65, 1.25, -0.6).rotation.x = Math.PI; sph(g, i % 2 ? M.white() : f, 0.19, -1.3 + i * 0.65, 1.55, -0.6); } } else for (let k = 0; k < 3; k++) for (let i = 0; i < 14; i++) sph(g, f, 0.13, -1.45 + k * 1.15 + ((i * 0.37) % 0.6), 1.12 + (i > 8 ? 0.14 : 0), -1.0 + ((i * 0.23) % 0.5)); const m = flat("skin", 0xd9a273, 0.7); sph(g, m, 0.2, 0.9, 2.0, -1.5); cyl(g, M.white(), 0.24, 0.28, 0.7, 0.9, 1.5, -1.5); cyl(g, M.white(), 0.21, 0.17, 0.2, 0.9, 2.22, -1.5); return [4.2, 3.2]; },
  market(g, o) { SCN.stall(g, { c: o.c, f: o.f }); crate(g, -1.2, 0.15, o.f); crate(g, 0.1, 0.2, o.f); return [4.2, 3.2]; },
  ship(g) { box(g, water(), 6.8, 0.1, 3.4, 0, 0.04, -1.6); const s = new Shape(); s.moveTo(-2.5, 0.1); s.lineTo(2.3, 0.1); s.lineTo(3, 1.3); s.lineTo(-2.8, 1.2); const e = new ExtrudeGeometry(s, { depth: 1.1, bevelEnabled: true, bevelSize: 0.05, bevelThickness: 0.1, bevelSegments: 2 }); e.translate(0, 0, -2.1); g.add(new Mesh(e, flat("hull", 0x1c2226, 0.6))); box(g, M.red(), 5, 0.18, 1.2, -0.1, 0.22, -1.55); box(g, M.white(), 2.6, 0.75, 0.95, -0.3, 1.6, -1.5); box(g, M.white(), 1.1, 0.6, 0.85, 0.5, 2.25, -1.5); cyl(g, M.black(), 0.24, 0.26, 1.3, -0.6, 2.6, -1.5); for (const x of [-2, 2]) rod(g, bark(), [x, 1.2, -1.5], [x, 3.9, -1.5], 0.05); for (let i = 0; i < 5; i++) { const q = cyl(g, M.glass(), 0.12, 0.12, 0.05, -1.2 + i * 0.5, 1.6, -1.0); q.rotation.x = Math.PI / 2; } box(g, M.red(), 0.6, 0.38, 0.03, 2.35, 3.65, -1.5); return [6.8, 4.1]; },
  cat(g) { const w = M.white(); cyl(g, stone(), 1.5, 1.6, 0.6, 0, 0.3, -1); sph(g, w, 0.85, 0, 1.4, -1, 1.15); sph(g, w, 0.62, 0, 2.55, -0.8, 0.92); for (const x of [-0.36, 0.36]) { cone(g, w, 0.22, 0.45, x, 3.15, -0.85, 4); sph(g, flat(x < 0 ? "eb" : "ea", x < 0 ? 0x2f9be0 : 0xf0a81c, 0.15, { emissive: x < 0 ? 0x1560a0 : 0x8a5a00, emissiveIntensity: 0.5 }), 0.13, x * 0.72, 2.62, -0.28); cyl(g, w, 0.16, 0.18, 0.9, x, 0.95, -0.35); } sph(g, flat("nose", 0xe88f9c, 0.5), 0.07, 0, 2.42, -0.2); const t = new Mesh(new TorusGeometry(0.75, 0.16, 10, 20, 2.6), w); t.position.set(0.9, 1.2, -1.2); g.add(t); return [4, 3.6]; },
  rooster(g) { cyl(g, stone(), 1.4, 1.5, 0.6, 0, 0.3, -1); const b = flat("rb", 0x2a2420, 0.5), r = M.red(), n = flat("rn", 0xe8e0c8, 0.6); for (const x of [-0.2, 0.25]) cyl(g, M.yellow(), 0.05, 0.05, 0.7, x, 0.95, -1); sph(g, b, 0.8, 0, 1.8, -1, 0.85); cyl(g, n, 0.2, 0.42, 1.1, -0.65, 2.6, -1).rotation.z = 0.35; sph(g, n, 0.27, -0.9, 3.2, -1); cone(g, M.yellow(), 0.1, 0.3, -1.2, 3.18, -1).rotation.z = 1.57; for (let i = 0; i < 4; i++) sph(g, r, 0.12, -1.05 + i * 0.13, 3.5 - Math.abs(i - 1.5) * 0.05, -1, 1.4); sph(g, r, 0.1, -1.05, 2.95, -0.95, 1.5); for (let i = 0; i < 6; i++) { const q = new Mesh(new TorusGeometry(0.7 + i * 0.08, 0.06, 6, 14, 2), i % 2 ? flat("tf", 0x1f6d55, 0.35) : b); q.position.set(0.55, 1.6 + i * 0.07, -1 + (i - 3) * 0.05); q.rotation.z = -0.3; g.add(q); } return [4, 3.9]; },
  terraces(g) { const w = flat("trv", 0xf4f1ea, 0.7, { normalMap: tex(NM.plas, 3, 3), normalScale: new Vector2(2, 2) }), a = flat("trw", 0x6fd0e6, 0.08); for (let k = 0; k < 5; k++) for (let i = 0; i < 4 - (k > 2 ? 1 : 0); i++) { const x = -2.4 + i * 1.6 + (k % 2) * 0.6, y = 0.3 + k * 0.55, z = -0.3 - k * 0.8, r = 0.95; cyl(g, w, r, r * 0.75, 0.55 + y, x, y / 2, z, 20); cyl(g, a, r * 0.86, r * 0.86, 0.06, x, y + 0.29, z, 20); } return [7, 3.6]; },
  beach(g, o) { box(g, flat("sand", 0xe6d3a0, 0.95), 7, 0.12, 1.8, 0, 0.02, -0.5); box(g, flat("sea", 0x1fa5c0, 0.08, { normalMap: tex(NM.plas, 3, 3) }), 7, 0.1, 3, 0, 0.03, -2.8); for (let i = 0; i < 5; i++) blob(g, grey(), 1, -3.2 + (i > 2 ? i * 1.35 : i * 0.7), 0.9, -4.1, i, 1.6); for (const [x, c] of [[-1.4, 0xe5383b], [1.5, 0xffc20e]]) { rod(g, M.white(), [x, 0, -0.5], [x, 2, -0.5], 0.04); const q = cone(g, flat("um" + c, c, 0.7, { side: DoubleSide }), 1.05, 0.5, x, 2.05, -0.5, 10); q.rotation.z = 0.08; box(g, M.white(), 0.5, 0.12, 1.3, x + 0.5, 0.3, -0.3); } const p = PROP.palm(1); p.scale.setScalar(0.85); p.position.set(2.9, 0, -1.2); g.add(p); return [7, 4.6]; },
  house(g, o) { for (const [x, v] of [[-1.7, 0], [1.75, 1]]) { const w = flat("sfw", 0xf1ece0, 0.9), b = flat("sfb", 0x5d3a24, 0.8), r = flat("sfr", 0xa5482f, 0.75, { normalMap: tex(NM.tile, 2, 1) }); box(g, stone(), 2.7, 1.3, 2.6, x, 0.65, -1.7); box(g, w, 3.1, 2.4, 2.9, x, 2.5, -1.6); const q = cone(g, r, 2.5, 1.1, x, 4.2, -1.6, 4); q.rotation.y = Math.PI / 4; for (let f = 0; f < 2; f++) for (let i = 0; i < 4; i++) { box(g, b, 0.5, 0.86, 0.06, x - 1.1 + i * 0.73, 2.0 + f * 1.05, -0.14); box(g, M.glass(), 0.38, 0.72, 0.08, x - 1.1 + i * 0.73, 2.0 + f * 1.05, -0.13); } box(g, b, 0.8, 1.2, 0.06, x, 0.6, -0.38); } return [7, 4.8]; },
  bridge(g) { const s = stone(), sh = new Shape(); sh.moveTo(-3.3, 0); sh.lineTo(-3.3, 1); sh.lineTo(0, 2.6); sh.lineTo(3.3, 1); sh.lineTo(3.3, 0); sh.lineTo(1.7, 0); sh.absarc(0, 0, 1.7, 0, Math.PI, false); sh.lineTo(-3.3, 0); const e = new ExtrudeGeometry(sh, { depth: 1.2, bevelEnabled: false }); e.translate(0, 0, -2); g.add(new Mesh(e, s)); box(g, water(), 7, 0.08, 2.6, 0, 0.04, -0.9); for (const x of [-2.6, 2.6]) cyl(g, s, 0.2, 0.24, 2.2, x, 2.3, -0.9); blob(g, leaf(0x5c8f3e), 0.7, -3.1, 0.4, -0.2, 2); blob(g, grey(), 0.5, 2.6, 0.1, 0, 2); return [7, 3.7]; },
  tombs(g) { const s = flat("ahl", 0xa65a3c, 0.9, { normalMap: tex(NM.tile, 1, 3) }); grassP(g, 0x7f8a4a, 6.6); for (let k = 0; k < 3; k++) for (let i = 0; i < 5; i++) { const h = 2.4 - k * 0.2 + ((i * 7 + k) % 3) * 0.35; box(g, s, 0.62, h, 0.2, -2.6 + i * 1.3 + (k % 2) * 0.4, h / 2, -0.3 - k * 1.3); box(g, stone(), 0.4, h * 0.6, 0.03, -2.6 + i * 1.3 + (k % 2) * 0.4, h * 0.5, -0.18 - k * 1.3); } return [6.8, 3.4]; },
  pool(g, o) { box(g, stone(), 6, 0.6, 3.6, 0, 0.3, -1.8); box(g, flat("plw", 0x57b9c9, 0.06), 5.2, 0.06, 2.8, 0, 0.61, -1.8); for (let i = 0; i < 9; i++) sph(g, flat("stm", 0xffffff, 1, { transparent: true, opacity: 0.35 }), 0.4 + (i % 3) * 0.16, -2 + i * 0.5, 1.1 + (i % 3) * 0.4, -1.8 - (i % 2) * 0.6); for (const x of [-2.6, 2.6]) { cyl(g, stone(), 0.2, 0.24, 2.4, x, 1.4, -3.3); } box(g, stone(), 6, 0.4, 0.5, 0, 2.8, -3.3); return [6.4, 3.2]; },
  pots(g, o) { const w = std("wood", { color: 0xa5763f, roughness: 0.85 }); for (let f = 0; f < 3; f++) { box(g, w, 4.6, 0.1, 0.8, 0, 0.5 + f * 1.05, -0.8); for (let i = 0; i < 5; i++) { const m = flat("pt" + o.c + (i % 2), i % 2 ? 0xf2f0ea : o.c, 0.2), x = -1.8 + i * 0.9, y = 0.85 + f * 1.05; if ((i + f) % 3 === 0) { const q = cyl(g, m, 0.36, 0.36, 0.06, x, y + 0.05, -0.75, 24); q.rotation.x = 1.35; sph(g, flat("ptc", 0xc93a2e, 0.3), 0.12, x, y + 0.05, -0.68, 0.9); } else { sph(g, m, 0.24, x, y, -0.8, 1.15); cyl(g, m, 0.12, 0.09, 0.26, x, y + 0.33, -0.8); } } } for (const x of [-2.3, 2.3]) box(g, w, 0.12, 3.4, 0.8, x, 1.7, -0.8); return [5, 3.6]; }
};
const SW = {};
PROP.scene = (v, o) => { const g = new Group(), r = SCN[o.k](g, o.o || {}); SW[o.k] = r; g.userData.W = 5; g.userData.S = r; return g; };

/* ---------- araç içi (3D kabin) ---------- */
let CKR = null;
const CPT = { emektar: { d: 0x2b2624, t: 0x7a4a28, l: 0xd8cdb4 }, sport: { d: 0x151517, t: 0x9e1b1f, l: 0x1c1d20 }, cabrio: { d: 0x1b1a1a, t: 0x8a5a36, l: 0x222325 }, bus: { d: 0x3a4048, t: 0x59626c, l: 0xc9ccd0 }, van: { d: 0x2e3136, t: 0x4c535b, l: 0xc4c6c8 }, def: { d: 0x232529, t: 0x6f757c, l: 0xbdbab2 } };
function interior(asp, hgt, cls, col, nt) {
  const g = new Group(), C = CPT[cls] || CPT.def, S = new Scene(); S.environment = envT; S.environmentIntensity = nt ? 0.5 : 0.75; const sl = new DirectionalLight(0xfff0d8, nt ? 0.15 : 1.9); sl.position.set(-2, 5, -4); S.add(sl); S.add(new HemisphereLight(0xcfe2ff, 0x40382f, nt ? 0.12 : 0.55));
  const T = 0.577, px = (nx, z) => nx * T * asp * z, py = (ny, z) => ny * T * z; /* ekran -> dünya */
  const soft = new MeshStandardMaterial({ color: C.d, roughness: 0.82, normalMap: tex(NM.plas, 10, 4), normalScale: new Vector2(1.6, 1.6) }), trim = cls === "emektar" ? new MeshPhysicalMaterial({ color: C.t, roughness: 0.35, clearcoat: 0.8, normalMap: tex(NM.bark, 0.4, 4), normalScale: new Vector2(0.3, 0.3) }) : new MeshStandardMaterial({ color: C.t, roughness: 0.32, metalness: cls === "sport" ? 0.2 : 0.75 }), lin = new MeshStandardMaterial({ color: C.l, roughness: 0.95, normalMap: tex(NM.plas, 8, 8) });
  const big = cls === "bus", W1 = 4.6;
  /* kaput */
  if (!big) { const p = paint(col), s = new Shape(), a = cls === "van" ? 0.5 : 1; s.moveTo(1.1, -0.36); s.lineTo(1.25, -0.34); s.quadraticCurveTo(1.9, -0.36, 1.25 + 1.35 * a, -0.62); s.lineTo(1.1, -0.9); const e = extr(s, 1.75, 0.1, 5); g.add(new Mesh(e, p)); for (const x of [-0.42, 0.42]) { const q = box(g, p, 0.05, 0.03, 1.0 * a, x, -0.345, -1.25 - 0.5 * a); q.rotation.x = -0.1; } }
  /* torpido */
  { const s = new Shape(); s.moveTo(1.3, -0.44); s.quadraticCurveTo(1.0, -0.36, 0.86, -0.355); s.quadraticCurveTo(0.76, -0.36, 0.74, -0.42); s.lineTo(0.72, -0.5); s.lineTo(0.62, -0.56); s.lineTo(0.6, -1.4); s.lineTo(1.3, -1.4); const e = extr(s, W1, 0.02, 2); g.add(new Mesh(e, soft)); }
  box(g, trim, W1, 0.035, 0.02, 0, -0.475, -0.722); 
  const k = big ? 1.15 : 1;
  /* gösterge başlığı: ekran merkezinde */
  { const z = 0.76, cx0 = 0, cy0 = py(-0.7, z); const s = new Shape(); s.moveTo(-0.215 * k, -0.09); s.lineTo(-0.2 * k, 0.05); s.quadraticCurveTo(-0.17 * k, 0.1, 0, 0.105); s.quadraticCurveTo(0.17 * k, 0.1, 0.2 * k, 0.05); s.lineTo(0.215 * k, -0.09); s.lineTo(-0.215 * k, -0.09); const e = new ExtrudeGeometry(s, { depth: 0.2, bevelEnabled: true, bevelSize: 0.012, bevelThickness: 0.012, bevelSegments: 3 }); const m = new Mesh(e, soft); m.position.set(cx0, cy0, -z - 0.17); g.add(m); const f = new Mesh(e.clone(), new MeshStandardMaterial({ color: 0x07090b, roughness: 0.25 })); f.scale.set(0.9, 0.84, 0.02); f.position.set(cx0, cy0 - 0.003, -z + 0.045); g.add(f); }
  for (const s of [-1, 1]) { rod(g, M.black(), [s * 0.1, -0.47, -0.7], [s * 0.335, -0.42, -0.66], 0.011); const t = cyl(g, M.dark(), 0.016, 0.016, 0.05, s * 0.325, -0.422, -0.662); t.rotation.z = 1.35 * s; }
  /* havalandırma */
  for (const x of [-0.62, 0.36, 0.86, -1.05]) { box(g, trim, 0.2, 0.085, 0.02, x, -0.535, -0.68).rotation.x = -0.9; for (let i = 0; i < 4; i++) box(g, M.black(), 0.18, 0.011, 0.024, x, -0.518 - i * 0.012, -0.694 + i * 0.017).rotation.x = -0.9; }
  /* cam altı havalandırma ızgarası, dikiş, konsol ve orta ekran */
  for (let i = 0; i < 46; i++) box(g, M.black(), 0.028, 0.004, 0.06, -1.6 + i * 0.071, -0.392, -1.12);
  { const st = new MeshStandardMaterial({ color: cls === "sport" ? 0xc2262b : cls === "emektar" ? 0xcaa977 : 0x8b9096, roughness: 0.8 }); for (let i = 0; i < 110; i++) box(g, st, 0.022, 0.004, 0.005, -2 + i * 0.0365, -0.43, -0.735); }
  { const e = extr((() => { const s = new Shape(); s.moveTo(0.4, -0.72); s.lineTo(0.7, -0.6); s.lineTo(0.7, -1.4); s.lineTo(0.4, -1.4); return s; })(), 0.5, 0.02, 2); e.translate(0.52, 0, 0); g.add(new Mesh(e, soft)); }
  /* cam silecekleri ve ön cam kenarı */
  for (const x of [-0.75, 0.2]) { rod(g, M.black(), [x, -0.36, -1.32], [x + 0.62, -0.32, -1.3], 0.008); }
  /* kapı üstleri, cam açma ve kol dayama */
  for (const s of [-1, 1]) { const q = box(g, soft, 0.12, 0.1, 1.1, s * px(1.02, 0.62), -0.44, -0.35); q.rotation.y = s * -0.35; const t2 = box(g, trim, 0.02, 0.02, 0.8, s * px(0.93, 0.62), -0.4, -0.35); t2.rotation.y = s * -0.35; }
  /* uyarı/dörtlü düğmesi ve radyo */
  { const z = -0.69; box(g, M.trim(), 0.3, 0.075, 0.02, 0.36, -0.5, z).rotation.x = -0.35; for (let i = 0; i < 5; i++) box(g, i === 2 ? M.red() : M.dark(), 0.035, 0.028, 0.012, 0.26 + i * 0.05, -0.498, z + 0.014).rotation.x = -0.35; }
  /* torpido gözü ve düğmeler */
  box(g, trim, 0.55, 0.012, 0.01, 0.95, -0.64, -0.6); for (let i = 0; i < 3; i++) { const q = cyl(g, M.steel(), 0.028, 0.03, 0.03, 0.27 + i * 0.09, -0.6, -0.605); q.rotation.x = Math.PI / 2; }
  /* A direkleri + tavan */
  const pz = 1.0, xb = px(0.93, pz), xt = px(0.8, 0.62); for (const s of [-1, 1]) { rod(g, lin, [s * xb, -0.45, -pz], [s * xt, 0.4, -0.62], big ? 0.05 : 0.038); rod(g, soft, [s * xb, -0.45, -pz + 0.02], [s * px(1.25, 0.7), -0.42, -0.45], 0.06); }
  { const q = box(g, lin, 5, 0.05, 0.7, 0, py(1.03, 0.62), -0.45); q.rotation.x = 0.05; for (const s of [-1, 1]) { const v = box(g, lin, 0.42, 0.016, 0.16, s * 0.3, py(0.965, 0.66), -0.66); v.rotation.x = -0.35; } }
  /* iç ayna ayağı */
  rod(g, M.black(), [0, 0.42, -0.8], [0, py(0.83, 0.8), -0.8], 0.012);
  if (cls === "emektar") { for (const x of [-0.5]) { const q = sph(g, M.yellow(), 0.02, x, -0.335, -0.95); sph(g, flat("duck", 0xffc20e, 0.4), 0.014, x, -0.309, -0.945); const bk = cone(g, M.amber(), 0.006, 0.014, x, -0.31, -0.93); bk.rotation.x = 1.57; } }
  S.add(g); const h = Math.min(900, hgt), w = Math.round(h * asp); R.setSize(w, h, false); R.setClearColor(0, 0); const c0 = new PerspectiveCamera(60, asp, 0.05, 20); c0.position.set(0, 0, 0); c0.updateMatrixWorld(); R.render(S, c0); const c = cvs(w, h); c.getContext("2d").drawImage(R.domElement, 0, 0); dispose(g); return c;
}
function wheelSpr(cls, skin, shirt, nt) {
  const g = new Group(), S = new Scene(); S.environment = envT; S.environmentIntensity = nt ? 0.25 : 0.8; const sl = new DirectionalLight(0xfff0d8, nt ? 0.2 : 2); sl.position.set(-2, 5, 4); S.add(sl); S.add(new HemisphereLight(0xcfe2ff, 0x40382f, nt ? 0.15 : 0.6));
  const old = cls === "emektar", big = cls === "bus", lm = new MeshStandardMaterial({ color: old ? 0x1e1b19 : 0x1a1b1e, roughness: 0.55, normalMap: tex(NM.plas, 24, 2), normalScale: new Vector2(1.5, 1.5) }), mt = M.steel(), hb = new MeshStandardMaterial({ color: old ? 0x2b2624 : 0x202226, roughness: 0.5 });
  g.add(new Mesh(new TorusGeometry(1, old ? 0.055 : 0.085, 16, 72), lm)); const sp = old ? [0.12, Math.PI - 0.12, -Math.PI / 2] : big ? [0.35, Math.PI - 0.35, -0.7, Math.PI + 0.7] : [0.05, Math.PI - 0.05, -Math.PI / 2]; for (const a of sp) { const q = box(g, old ? mt : hb, 0.98, old ? 0.075 : 0.17, 0.05, Math.cos(a) * 0.5, Math.sin(a) * 0.5, -0.03); q.rotation.z = a; }
  { const q = cyl(g, hb, old ? 0.24 : 0.33, old ? 0.28 : 0.37, 0.14, 0, 0, 0.02, 40); q.rotation.x = Math.PI / 2; const r = new Mesh(new TorusGeometry(old ? 0.24 : 0.33, 0.018, 8, 40), mt); r.position.z = 0.09; g.add(r); } box(g, cls === "sport" ? M.red() : M.white(), 0.05, 0.12, 0.17, 0, 1, 0.02);
  { const k = std("badge", { color: 0xd8dde2, metalness: 1, roughness: 0.2 }); const s = new Shape(); s.moveTo(0, 0.1); s.lineTo(0.075, -0.07); s.lineTo(0.035, -0.07); s.lineTo(0, 0.02); s.lineTo(-0.035, -0.07); s.lineTo(-0.075, -0.07); s.lineTo(0, 0.1); const e = new ExtrudeGeometry(s, { depth: 0.02, bevelEnabled: false }); const b = new Mesh(e, k); b.position.z = 0.1; g.add(b); if (!old) for (const x of [-0.56, 0.56]) { box(g, M.black(), 0.2, 0.11, 0.05, x, 0.02, 0.02); for (let i = 0; i < 2; i++) box(g, k, 0.05, 0.02, 0.06, x - 0.045 + i * 0.09, 0.02, 0.025); } }
  const sm = new MeshStandardMaterial({ color: new Color(skin), roughness: 0.6 }), ct = new MeshStandardMaterial({ color: new Color(shirt), roughness: 0.9, normalMap: tex(NM.plas, 4, 4) });
  for (const s of [-1, 1]) { const a = s < 0 ? Math.PI - 0.42 : 0.42, cx = Math.cos(a), cy = Math.sin(a), tx = -Math.sin(a) * s, ty = Math.cos(a) * s; const pm = new Mesh(new SphereGeometry(0.17, 20, 14), sm); pm.position.set(cx * 1.08, cy * 1.08 - 0.05, 0.02); pm.scale.set(0.95, 1.25, 0.8); g.add(pm); for (let i = 0; i < 4; i++) { const u = (i - 1.5) * 0.092, f = new Mesh(new SphereGeometry(0.06, 12, 10), sm); f.scale.set(1.9, 0.82, 1.05); f.rotation.z = a; f.position.set(cx * 1.0 + tx * u, cy * 1.0 + ty * u, 0.115); g.add(f); } const th = new Mesh(new SphereGeometry(0.055, 12, 10), sm); th.scale.set(0.95, 2.2, 0.95); th.rotation.z = a - s * 0.9; th.position.set(cx * 0.86, cy * 0.86 + 0.1, 0.09); g.add(th); }
  S.add(g); R.setSize(512, 512, false); R.setClearColor(0, 0); const c0 = new PerspectiveCamera(20, 1, 0.1, 40); c0.position.set(0, 0, 7.6); c0.lookAt(0, 0, 0); c0.updateMatrixWorld(); R.render(S, c0); const c = cvs(512, 512); c.getContext("2d").drawImage(R.domElement, 0, 0); dispose(g); return c; /* 512px = 2.68 birim */
}
const CKC = {};
const cockpitApi = { cab(asp, hgt, cls, col) { const k = "c" + asp.toFixed(2) + hgt + cls + col + night; if (CKC.ck !== k) { try { CKC.c = interior(asp, hgt, cls, col, night); CKC.ck = k; } catch (e) { console.error("cab", e); return null; } } return CKC.c; }, wheel(cls, skin, shirt) { const k = "w" + cls + skin + shirt + night; if (CKC.wk !== k) { try { CKC.w = wheelSpr(cls, skin, shirt, night); CKC.wk = k; } catch (e) { console.error("wheel", e); return null; } } return CKC.w; } };

/* ---------- sprite üretimi ---------- */
const mdl = new Map(), spr = new Map(); let budget = 0, tick = 0, night = false;
function shoot(g, W, ext, lo, hi, yaw, pitch, px, front) {
  const piv = new Group(); piv.scale.setScalar(1 / W); piv.add(g); piv.rotation.y = yaw + (front ? Math.PI : 0); scene.add(piv);
  if (front) { const L = g.userData.L; g.position.z = L; } else g.position.z = 0;
  const D = 9, w = ext * 2, h = lo + hi, cw = Math.min(512, Math.round(px * w)), ch = Math.min(512, Math.round(px * h));
  cam.position.set(0, Math.sin(pitch) * D, Math.cos(pitch) * D); cam.up.set(0, 1, 0); cam.lookAt(0, 0, 0);
  const n = 1; cam.projectionMatrix.makePerspective((-ext * n) / D, (ext * n) / D, (hi * n) / D, (-lo * n) / D, n, 60); cam.projectionMatrixInverse.copy(cam.projectionMatrix).invert(); cam.near = n; cam.updateMatrixWorld();
  sun.position.set(5, 9, 7); sun.intensity = night ? 0.35 : 2.6; hemi.intensity = night ? 0.4 : 0.55; scene.environmentIntensity = night ? 0.42 : 0.95; R.setSize(cw, ch, false); R.setClearColor(0, 0); R.render(scene, cam);
  const c = cvs(cw, ch), x = c.getContext("2d"); x.drawImage(R.domElement, 0, 0);
  const pj = (p) => { const v = new Vector3(...p).applyMatrix4(g.matrixWorld).project(cam); return [v.x * ext, ((v.y + 1) / 2) * h - lo]; };
  const u = g.userData, o = { c, ext, lo, hi, px };
  if (!front && u.tl) { o.tl = [pj([-u.tl[0], u.tl[1], u.tl[2]]), pj([u.tl[0], u.tl[1], u.tl[2]])]; o.pl = pj(u.pl); o.ex = pj(u.ex); const e = pj([u.pl[0] + 0.26, u.pl[1], u.pl[2]]); o.pw = Math.abs(e[0] - o.pl[0]) * 2; }
  if (!front && u.ta) o.ta = [-1, 1].map((d) => pj([d * u.ta[0], u.ta[1], u.ta[2]]));
  if (u.fl) o.fl = [1].map((d) => { const [x, y, z] = u.fl; return [pj([d * x, y, z]), pj([d * x, y - 0.25, z]), pj([d * (x + 0.42), y, z + 0.22])]; });
  if (u.lb) o.lb = [pj([-u.lb[0], u.lb[1], u.lb[2]]), pj(u.lb)];
  scene.remove(piv); piv.remove(g);
  /* uzak görünüm için küçük kopya */
  const s = cvs(Math.max(8, cw >> 2), Math.max(8, ch >> 2)), sx = s.getContext("2d"), m = cvs(cw >> 1, ch >> 1), mx = m.getContext("2d"); mx.drawImage(c, 0, 0, m.width, m.height); sx.drawImage(m, 0, 0, s.width, s.height); o.s = s; o.m = m;
  return o;
}
function get(key, make) { key += night ? 'N' : ''; let o = spr.get(key); if (o) { o.t = tick; return o; } if (budget <= 0) return null; budget--; try { o = make(); } catch (e) { console.error("m3d", e); dead = true; return null; } o.t = tick; spr.set(key, o); if (spr.size > 230) { const a = [...spr.entries()].sort((p, q) => p[1].t - q[1].t); for (let i = 0; i < 50; i++) spr.delete(a[i][0]); } return o; }
const LEN = { emektar: 4.4, tosba: 3.7, bus: 10, coach: 10.5, truck: 9, tanker: 9, garbage: 7.5, fire: 8, van: 5, minibus: 5.8, ambulance: 5.8, pickup: 5.2, suv: 4.7, hatch: 3.9, sport: 4.4, cabrio: 4.3 };
const HGT = { emektar: 2.25, bus: 3.2, coach: 3.7, truck: 4, tanker: 3.6, garbage: 3.5, fire: 3.4, van: 2.4, minibus: 2.75, ambulance: 2.9, suv: 2.05, pickup: 1.95 };
function dispose(g) { g.traverse((m) => { if (m.geometry) m.geometry.dispose(); }); }
function vehicle(t, col, front, yi, pt, big) {
  const mk = MODELS[t]; if (!mk || dead || (t === "emektar" && !HU.img)) return null; const key = "v" + t + col + (front ? "f" : "r") + yi + "p" + (pt || 0) + (big ? "B" : "");
  return get(key, () => { const mkK = t + col + (pt || 0); let g = mdl.get(mkK); if (!g) { g = mk(col, pt); g.userData.L = LEN[t] || 4.5; mdl.set(mkK, g); if (mdl.size > 40) { const k0 = mdl.keys().next().value; dispose(mdl.get(k0)); mdl.delete(k0); } } const W = g.userData.W, L = g.userData.L / W, H = (HGT[t] || 1.75) / W, yaw = yi * 0.13, p = big ? 0.2 : 0.13;
    return shoot(g, W, 0.68 + L * Math.sin(Math.abs(yaw)) * 0.98, 0.12, H + L * Math.sin(p) * 0.8 + 0.06, yaw, p, big ? 300 : 130, front); });
}
function prop(kind, v, side, o) {
  if (dead) return null; const key = "p" + kind + v + side + JSON.stringify(o || 0);
  return get(key, () => { const g = PROP[kind](v, o || {}), bld = g.userData.W, W = bld || 1; if (kind === "scene") { const q = g.userData.S, r = shoot(g, W, (q[0] / 2 + 1.2) / W, 0.14, q[1] / W + 0.25, side * 0.3, 0.1, 200, false); dispose(g); return r; } const h = kind === "apt" ? ((4 + (v % 5)) * 2.8 + 2) / 7 : kind === "house" ? 1.3 : kind === "palm" ? 4.6 : kind === "pine" ? 4.1 : kind === "tree" ? 3.6 : 1.2; const r = shoot(g, W, bld ? 1.15 : kind === "rock" || kind === "bush" ? 1.4 : 1.9, 0.12, h, bld ? side * 0.42 : 0, 0.06, bld ? 180 : 110, false); dispose(g); return r; });
}
function put(x, o, X, Y, w, a) { const W2 = o.ext * 2 * w, H2 = (o.lo + o.hi) * w, k = (w * (x.__k || 1)) / o.px, c = k < 0.3 ? o.s : k < 0.62 ? o.m : o.c; x.drawImage(c, X - W2 / 2, Y - o.hi * w, W2, H2); }

/* yol ve zemin dokusu: gürültü -> normal -> ışık (alfa olarak) */
function lit(w, seed, oct, k, amt, tint) { const H = noise(w, seed, oct), c = cvs(w), x = c.getContext("2d"), im = x.createImageData(w, w), lx = 0.5, ly = -0.45, lz = 0.74; for (let y = 0; y < w; y++) for (let i = 0; i < w; i++) { const l = H[y * w + ((i + w - 1) % w)], r = H[y * w + ((i + 1) % w)], t = H[((y + w - 1) % w) * w + i], b = H[((y + 1) % w) * w + i], nx = (l - r) * k, ny = (t - b) * k, q = Math.hypot(nx, ny, 1), s = (nx * lx + ny * ly + lz) / q - lz + (H[y * w + i] - 0.5) * 0.5, o = (y * w + i) * 4, v = Math.max(-1, Math.min(1, s * amt)); im.data[o] = im.data[o + 1] = im.data[o + 2] = v > 0 ? 255 : 0; if (v > 0 && tint) { im.data[o] = tint[0]; im.data[o + 1] = tint[1]; im.data[o + 2] = tint[2]; } im.data[o + 3] = Math.abs(v) * 255; } x.putImageData(im, 0, 0); return c; }
let RT = null, GT = null;
const api = {
  ok: () => !dead && !!R, init, cab: (...a) => (dead ? null : cockpitApi.cab(...a)), wheel: (...a) => (dead ? null : cockpitApi.wheel(...a)), vehicle, prop, put,
  frame(n, nt) { budget = n; night = !!nt; tick++; },
  road() { if (RT) return RT; const c = lit(256, 3, 7, 5, 0.3), x = c.getContext("2d"); const r = rnd(8); x.lineCap = "round"; for (let i = 0; i < 5; i++) { x.strokeStyle = "rgba(10,10,12,.34)"; x.lineWidth = 1 + r(); let a = r() * 256, b = r() * 256; x.beginPath(); x.moveTo(a, b); for (let k = 0; k < 9; k++) { a += (r() - 0.5) * 26; b += r() * 18; x.lineTo(a, b); } x.stroke(); } for (const u of [0.2, 0.34, 0.6, 0.73]) { const g = x.createLinearGradient(u * 256 - 16, 0, u * 256 + 16, 0); g.addColorStop(0, "rgba(0,0,0,0)"); g.addColorStop(0.5, "rgba(8,8,10,.17)"); g.addColorStop(1, "rgba(0,0,0,0)"); x.fillStyle = g; x.fillRect(u * 256 - 16, 0, 32, 256); } return (RT = c); },
  ground() { return GT || (GT = lit(256, 14, 7, 7, 0.42, [255, 250, 190])); },
  stats: () => ({ spr: spr.size, mdl: mdl.size, dead })
};
window.AK3D = api;
