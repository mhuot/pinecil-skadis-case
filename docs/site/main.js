// Pinecil SKADIS case, the tour. Plain JavaScript, no build step.
// Sizes are mm in the design's own axes. Front is -Y, up is +Z, and the back of the case is Y = 0.
import * as T from './vendor/three.js';
import { SHUT, OPEN } from './magnets.js';

const $ = id => document.getElementById(id);
const stage = $('stage'), view = $('window'), canvas = $('view');
const calm = matchMedia('(prefers-reduced-motion: reduce)');
const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const ease = t => t * t * (3 - 2 * t);
const seg = (v, a, b) => ease(clamp((v - a) / (b - a)));

// ---- Facts from the design ----
const PIVOT = [-64.8, 0, -11.7];
const HOOK = 58.3, HOOK_Y = -4.6;
const FACE = -21.8, FRONT = -23, LEFT = -73.8, RIGHT = 68, LOW = -70.7;
// The square bottom of each hook comes to rest a little up the slot's round end
const SEATED = 1.15;
const LID = ['lid', 'lettering', 'logo', 'magnet_lid', 'magnet_lid2', 'magnet_lid_open', 'magnet_lid_open2', 'carrier_1', 'carrier_3', 'cap', 'foot_1', 'foot_2', 'foot_3'];
const SHUT_SET = ['magnet_lid', 'magnet_lid2', 'magnet_tray', 'magnet_tray2'];
const OPEN_SET = ['magnet_lid_open', 'magnet_lid_open2', 'magnet_tray_open', 'magnet_tray_open2'];
const SEAT = {
  magnet_lid: [57, -19.1, -11.9], magnet_lid2: [50, -19.1, -11.9], magnet_tray: [57, -15.6, -10.9], magnet_tray2: [50, -15.6, -10.9],
  magnet_lid_open: [-44.4, -19.1, -11.7], magnet_lid_open2: [-37.4, -19.1, -11.7], magnet_tray_open: [-65.8, -15.6, -32.1], magnet_tray_open2: [-65.8, -15.6, -39.1],
};
const TOOLS = ['iron', 'tip', 'adapter'];

// ---- Everything that can move ----
const P = {
  lid: 0, hookR: 90, hookL: 90, pin: 0, apart: 0,
  hang: 0,          // 0 seated on the board, 1 raised to the slots, 2 clear in front, 3 held out
  board: 0, table: 0, side: 0, ghost: 0, blue: 0, tools: 1, iron: 0, thumb: 0, thumbUp: 0,
  slide: 0, pull: 0, lift: 0,   // magnet tray 2: along the slot, out of the row, magnets off the tray
};

const HANG = { board: 1, hookR: 0, hookL: 0 };
const SCENES = {
  top: { to: { ...HANG, lid: 0 }, cam: [-24, 9, [-12, -5, -52], 215, 235], play: [[.9, 2.6, { lid: 90 }]] },
  hooks: { to: { pin: 1, ghost: .55 }, cam: [204, 30, [-3, 0, -28], 172, 120],
    play: [[.5, 1.3, { pin: 0 }], [1.9, .5, { ghost: 0 }], [2.5, 1.2, { hookL: 0 }], [3.4, 1.2, { hookR: 0 }]], labels: [
      ['Spring pin', 'pin_hook_l', [-58.3, -4.6, -1.5], 24, -30, p => p.pin > .3], ['Hook', 'hook_l', [-41.7, -2.9, -14], -46, 46, p => p.hookL < 20]] },
  hang: { to: { board: 1, hookR: 0, hookL: 0, hang: 3 }, cam: [-58, 14, [0, -30, -30], 230, 190],
    play: [[.5, 1.4, { hang: 2 }], [2, .8, { hang: 1 }], [3, .55, { hang: 0 }]] },
  lid: { to: { ...HANG, lid: 0 }, cam: [-14, 8, [-24, -8, -66], 225, 185],
    play: [[.6, 2.4, { lid: 90 }], [3.4, .6, { ghost: .75 }]], labels: [
      ['One screw', 'screw_pivot', [-64.8, -20, -11.7], 30, -44, p => p.ghost > .4], ['Soft ring', 'ring', [-60, -10, -11.7], 62, 26, p => p.ghost > .4]] },
  scoop: { to: { ...HANG, lid: 0, thumb: 1 }, cam: [14, 16, [-20, -12, -62], 200, 150],
    play: [[1.2, 1.5, { lid: 48 }], [2.7, .4, { thumb: 0 }], [2.7, 1.1, { lid: 90 }]] },
  magnets: { to: { lid: 0, ghost: 1, blue: 1 }, cam: [-10, 7, [-25, -8, -68], 200, 176],
    play: [[1.5, 3.2, { lid: 90 }]] },
  trays: { to: { lid: 90, tools: 0, slide: 1, pull: 1, lift: 1, ghost: .55 }, cam: [-30, 24, [44, -28, -13], 74, 56],
    play: [[1.6, 1, { lift: 0 }], [3, 1, { pull: 0 }], [4.2, 1.1, { slide: 0 }]], labels: [
      ['Magnet', 'magnet_tray2', [50, -15.6, -9], -34, -58, p => p.lift > .5], ['Lip', 'carrier_2', [50, -13.4, -8.1], -78, 8, p => p.lift > .5],
      ['Number and sign', 'carrier_2', [61.2, -15.6, -8.8], 22, -44, p => p.pull > .5],
      ['Window', 'base', [45.4, -16.2, -9.8], -46, -44, p => p.pull < .3], ['Thin skin', 'base', [58, -16.2, -14], 6, 54, p => p.pull < .3]] },
  tools: { to: { ...HANG, lid: 90 }, cam: [-34, 24, [4, -20, -40], 175, 120],
    play: [[1, .7, { iron: .25 }], [1.8, 1.2, { iron: 1 }], [4, 1.2, { iron: .25 }], [5.3, .7, { iron: 0 }]], labels: [
      ['Lip', 'base', [38, -15.2, -42.2], 26, 40, p => p.iron > .3], ['Soft pad', 'pad_tip_l', [-30, -15, -20], -30, -52, p => p.iron > .3]] },
  sides: { to: { table: 1, side: 0 }, cam: [-32, 17, [0, 0, -38], 215, 175],
    play: [[1, 1.1, { side: 1 }], [2.8, 1.1, { side: 2 }], [4.6, 1.1, { side: 3 }], [6.4, 1.1, { side: 4 }], [8.2, 1.1, { side: 5 }]] },
  face: { to: {}, cam: [16, 12, [-3, -20, -35], 160, 86], play: [] },
  apart: { to: { lid: 90, apart: 0 }, cam: [-36, 25, [-42, -58, -62], 285, 262], play: [[.4, 4.5, { apart: 1 }]], labels: [
      ['Lid', 'lid', [40, -21.8, -50], -10, 30, p => p.apart > .9], ['Tray', 'base', [10, -8, 0], -26, -30, p => p.apart > .9]] },
};
const REST = { lid: 0, hookR: 90, hookL: 90, pin: 0, apart: 0, hang: 0, board: 0, table: 0, side: 0, ghost: 0, blue: 0, tools: 1, iron: 0, thumb: 0, slide: 0, pull: 0, lift: 0 };

// ---- Three.js ----
let renderer;
try { renderer = new T.WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: 'low-power' }); } catch (e) { /* the still picture stays */ }
if (renderer) start().catch(e => { console.warn('The 3D model did not load.', e); stage.classList.remove('live'); });

async function start() {
  renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = T.PCFShadowMap;
  const scene = new T.Scene();
  const env = new T.PMREMGenerator(renderer);
  scene.environment = env.fromScene(new T.RoomEnvironment(), .04).texture;
  scene.environmentIntensity = .62;
  const sun = new T.DirectionalLight('#ffffff', 1.9);
  sun.position.set(-150, -330, 330); sun.castShadow = true;
  sun.shadow.mapSize.set(2048, 2048); sun.shadow.bias = -.0006; sun.shadow.normalBias = .35;
  Object.assign(sun.shadow.camera, { left: -230, right: 200, top: 230, bottom: -230, near: 50, far: 900 });
  scene.add(sun, sun.target);

  const camera = new T.PerspectiveCamera(26, 1, 10, 4000);
  camera.up.set(0, 0, 1);
  const orbit = new T.OrbitControls(camera, canvas);
  orbit.enablePan = false; orbit.enableDamping = false; orbit.minDistance = 90; orbit.maxDistance = 1500; orbit.rotateSpeed = .8;
  // The wheel scrolls the page. Pinch still zooms.
  canvas.addEventListener('wheel', e => { if (!e.ctrlKey) e.stopImmediatePropagation(); }, { capture: true });

  const gltf = await new T.GLTFLoader().loadAsync('site/case.glb');
  const body = {};
  const lidSet = new Set(LID);
  for (const node of [...gltf.scene.children]) {
    node.updateMatrix();
    const b = body[node.name] = { node, home: node.matrix.clone(), move: new T.Matrix4(), off: new T.Vector3(), mats: [] };
    node.matrixAutoUpdate = false;
    node.traverse(m => {
      if (!m.isMesh) return;
      const old = m.material, steel = /magnet|pin_|screw/.test(node.name);
      m.material = new T.MeshStandardMaterial({ color: old.color.clone(), roughness: steel ? .32 : .62, metalness: steel ? .75 : 0 });
      if (/^(iron|adapter)$/.test(node.name)) m.material.roughness = .5;
      m.castShadow = m.receiveShadow = true;
      b.mats.push(m.material);
    });
    scene.add(node);
  }
  // Pen mark on the front face of every magnet
  const mark = new T.CircleGeometry(1.1, 20), red = new T.MeshBasicMaterial({ color: '#c0392b' });
  for (const n of [...SHUT_SET, ...OPEN_SET]) {
    const m = new T.Mesh(mark, red); m.position.set(0, 0, .04);
    const holder = new T.Group(); holder.matrixAutoUpdate = false; holder.add(m); scene.add(holder);
    body[n].mark = holder; body[n].seat = new T.Matrix4().makeRotationX(Math.PI / 2).setPosition(...SEAT[n]);
  }
  // A ring of blue round whichever set is working
  const halo = [[53.5, -11.4, SHUT], [-65.3, -35.6, OPEN]].map(([x, z, pull]) => {
    const m = new T.Mesh(new T.RingGeometry(9.2, 10.6, 48), new T.MeshBasicMaterial({ color: '#1d6fe0', transparent: true, depthTest: false, side: T.DoubleSide }));
    m.rotation.x = Math.PI / 2; m.position.set(x, -24, z); m.renderOrder = 9; m.pull = pull; scene.add(m); return m;
  });
  // See-through parts keep a drawn outline
  const outline = new T.LineBasicMaterial({ color: '#1f6b3a', transparent: true, opacity: 0 });
  for (const n of ['base', 'lid']) {
    const g = new T.Group(); g.matrixAutoUpdate = false;
    body[n].node.traverse(m => { if (m.isMesh) { const l = new T.LineSegments(new T.EdgesGeometry(m.geometry, 32), outline); if (m !== body[n].node) { l.position.copy(m.position); l.scale.copy(m.scale); l.quaternion.copy(m.quaternion); } g.add(l); } });
    scene.add(g); body[n].lines = g;
  }

  // The pegboard, 6 mm thick, with 5 x 15 mm slots 40 mm apart in staggered rows
  const board = new T.Mesh(boardShape(), new T.MeshStandardMaterial({ color: '#86a9d2', roughness: .8, transparent: true }));
  board.rotation.x = Math.PI / 2; board.position.y = 6.05; board.receiveShadow = true; scene.add(board);

  const table = new T.Mesh(new T.CylinderGeometry(118, 118, 3, 96), new T.MeshStandardMaterial({ color: '#6f97c9', roughness: .8, transparent: true }));
  table.rotation.x = Math.PI / 2; table.position.set(0, 0, -96.5); table.receiveShadow = true; scene.add(table);

  const thumb = new T.Group(); thumb.matrixAutoUpdate = false;
  {
    const m = new T.MeshStandardMaterial({ color: '#3f7fd0', roughness: .55, transparent: true });
    const shaft = new T.Mesh(new T.CylinderGeometry(1.9, 1.9, 13, 24), m), head = new T.Mesh(new T.ConeGeometry(4.6, 9, 32), m);
    shaft.rotation.x = head.rotation.x = -Math.PI / 2; shaft.position.z = 7.5; head.position.z = -3.4;
    thumb.add(shaft, head); thumb.mat = m; scene.add(thumb);
  }

  // ---- Put every part where the numbers say ----
  const caseM = new T.Matrix4(), lidM = new T.Matrix4(), A = new T.Matrix4(), Bm = new T.Matrix4(), v = new T.Vector3();
  const about = (out, axis, x, y, z, ang) => out.makeTranslation(x, y, z).multiply(axis === 'y' ? A.makeRotationY(ang) : A.makeRotationZ(ang)).multiply(Bm.makeTranslation(-x, -y, -z));
  const rad = Math.PI / 180;
  const ORDER = sideTurns();
  const corners = []; for (const x of [LEFT, RIGHT]) for (const y of [FRONT, 0]) for (const z of [LOW, 0]) corners.push(new T.Vector3(x, y, z));
  const MID = new T.Vector3((LEFT + RIGHT) / 2, FRONT / 2, LOW / 2);
  const q = new T.Quaternion(), steelGray = new T.Color('#b4b9be'), blue = new T.Color('#1d6fe0'), c0 = new T.Color();

  function lidAngle() { return Math.max(P.lid, 90 * seg(P.apart, 0, .14)); }
  function offset(n) {
    const e = P.apart, o = v.set(0, 0, 0);
    if (lidSet.has(n)) {
      o.y -= 74 * seg(e, .3, .46); o.z -= 52 * seg(e, .44, .58);
      if (n === 'cap') o.y -= 62 * seg(e, .12, .26);
      if (n.startsWith('foot')) o.y -= 24 * seg(e, .12, .26);
      if (n === 'carrier_1' || n === 'magnet_lid' || n === 'magnet_lid2') o.x += 32 * seg(e, .55, .75);
      if (n === 'carrier_3' || n.startsWith('magnet_lid_open')) o.z += 30 * seg(e, .55, .75);
      if (n.startsWith('magnet_lid')) o.y += 9 * seg(e, .78, .95);
    }
    if (n === 'screw_pivot') o.y -= 46 * seg(e, .18, .3) + 74 * seg(e, .3, .46);
    if (n === 'ring') o.y -= 34 * seg(e, .5, .62);
    if (n === 'carrier_2' || n === 'magnet_tray' || n === 'magnet_tray2') {
      o.x -= 20 * Math.max(P.slide, seg(e, .66, .76)); o.y -= Math.max(20 * P.pull, 34 * seg(e, .77, .88));
      if (n !== 'carrier_2') o.y -= 9 * Math.max(P.lift, seg(e, .88, .97));
    }
    if (n === 'carrier_4' || n.startsWith('magnet_tray_open')) {
      o.x += 20 * seg(e, .66, .76); o.y -= 34 * seg(e, .77, .88);
      if (n !== 'carrier_4') o.y -= 9 * seg(e, .88, .97);
    }
    if (TOOLS.includes(n)) {
      // Over the lip first, then straight out
      const up = Math.max(seg(e, .5, .54), n === 'iron' ? seg(P.iron, 0, .25) : 0), out = Math.max(seg(e, .55, .66), n === 'iron' ? seg(P.iron, .25, 1) : 0);
      o.z += (n === 'iron' ? 2.7 : 4) * up; o.y -= (n === 'iron' && P.apart < .01 ? 52 : 78) * out;
    }
    if (n.startsWith('pad_')) o.y -= 14 * seg(e, .6, .68);
    if (n.startsWith('pin_hook')) o.z += 34 * Math.max(P.pin, seg(e, .7, .85));
    if (n.startsWith('hook_')) o.y += 26 * seg(e, .86, 1);
    return o;
  }
  function pose() {
    // The case as a whole
    if (P.table > 0) {
      const i = Math.min(ORDER.length - 2, Math.floor(P.side)), f = ease(clamp(P.side - i));
      q.slerpQuaternions(ORDER[i], ORDER[i + 1], f);
      caseM.makeRotationFromQuaternion(q).multiply(A.makeTranslation(-MID.x, -MID.y, -MID.z));
      let low = 1e9; for (const c of corners) low = Math.min(low, v.copy(c).applyMatrix4(caseM).z);
      A.makeTranslation(0, 0, -95 - low + 14 * Math.sin(Math.PI * clamp(P.side - i)));
      caseM.premultiply(A);
    } else {
      const h = P.hang;
      caseM.makeTranslation(0, h <= 1 ? 0 : h <= 2 ? -24 * (h - 1) : -24 - 66 * (h - 2), SEATED + 6.1 * Math.min(1, h));
    }
    about(lidM, 'y', ...PIVOT, lidAngle() * rad);
    for (const n in body) {
      const b = body[n];
      b.move.copy(caseM);
      if (lidSet.has(n)) b.move.multiply(lidM);
      const o = offset(n); b.off.copy(o);
      b.move.multiply(A.makeTranslation(o.x, o.y, o.z));
      if (n === 'hook_r') { about(lidM2, 'z', HOOK, HOOK_Y, 0, (P.hookR - 90) * rad); b.move.multiply(lidM2); }
      if (n === 'hook_l') { about(lidM2, 'z', -HOOK, HOOK_Y, 0, (90 - P.hookL) * rad); b.move.multiply(lidM2); }
      b.node.matrix.multiplyMatrices(b.move, b.home); b.node.matrixWorldNeedsUpdate = true;
      if (b.mark) { b.mark.matrix.copy(b.move).multiply(b.seat); b.mark.matrixWorldNeedsUpdate = true; }
      if (b.lines) { b.lines.matrix.copy(b.node.matrix); b.lines.matrixWorldNeedsUpdate = true; }
    }
    thumb.matrix.copy(body.lid.move).multiply(A.makeTranslation(36, -25.5 - 10 * (1 - P.thumb), -57)); thumb.matrixWorldNeedsUpdate = true;
    thumb.visible = P.thumb > .02; thumb.mat.opacity = P.thumb;
  }
  const lidM2 = new T.Matrix4();
  function look() {
    const g = P.ghost;
    const see = (n, k) => { for (const m of body[n].mats) { const o = 1 - k * .86; m.opacity = o; const t = k > .01; if (m.transparent !== t) { m.transparent = t; m.needsUpdate = true; } m.depthWrite = k < .5; } body[n].node.traverse(x => { if (x.isMesh) x.castShadow = k < .5; }); };
    see('base', g); see('lid', g);
    for (const n of ['lettering', 'logo', 'foot_1', 'foot_2', 'foot_3', 'cap', 'carrier_1', 'carrier_3', 'carrier_4']) see(n, P.slide + P.pull > 0 && n === 'carrier_4' ? 0 : g * .9);
    see('carrier_2', cur === 'trays' ? 0 : g * .9);
    for (const n of TOOLS) { body[n].node.visible = P.tools > .5; see(n, P.blue * .8); }
    for (const n of ['pad_tip_r', 'pad_tip_l', 'pad_iron_r', 'pad_iron_l']) body[n].node.visible = P.tools > .5;
    for (const n of ['hook_r', 'hook_l', 'pad_tip_r', 'pad_tip_l', 'pad_iron_r', 'pad_iron_l']) see(n, P.blue * .8);
    outline.opacity = g * .55; body.base.lines.visible = body.lid.lines.visible = g > .02;
    board.visible = P.board > .01; board.material.opacity = P.board; table.visible = P.table > .01; table.material.opacity = P.table;
    const a = lidAngle(), i = Math.min(89, Math.floor(a)), f = a - i, at = t => t[i] + (t[i + 1] - t[i]) * f;
    const s = at(SHUT), o = at(OPEN);
    for (const [set, k] of [[SHUT_SET, s], [OPEN_SET, o]]) for (const n of set) for (const m of body[n].mats) {
      const w = P.blue * clamp(k * 1.6); m.color.copy(steelGray).lerp(blue, w); m.metalness = .7 * (1 - w); m.emissive.copy(blue).multiplyScalar(w * .35);
    }
    for (const h of halo) { const k = P.blue * clamp(at(h.pull) * 1.6); h.visible = k > .02; h.material.opacity = k; }
    const text = s > .12 ? 'The top right set is holding it shut' : o > .12 ? 'The set by the screw is holding it open' : 'Neither set is doing much here';
    if ($('readout').textContent !== text) $('readout').textContent = text;
    for (const n in body) if (body[n].mark) body[n].mark.visible = true;
  }

  // ---- Camera ----
  const cam = { az: 0, el: 0, t: new T.Vector3(), w: 200, h: 200 };
  let free = false; // true once the visitor has turned the model
  function aim(c) {
    const tan = Math.tan(camera.fov * rad / 2), d = Math.max(c.h / tan, c.w / tan / camera.aspect) / 2 * 1.06;
    const x = c.az * rad, y = c.el * rad;
    camera.position.set(c.t.x + d * Math.sin(x) * Math.cos(y), c.t.y - d * Math.cos(x) * Math.cos(y), c.t.z + d * Math.sin(y));
    orbit.target.copy(c.t); camera.lookAt(c.t);
  }
  const camOf = s => ({ az: s.cam[0], el: s.cam[1], t: new T.Vector3(...s.cam[2]), w: s.cam[3], h: s.cam[4] });

  // ---- Playing a feature ----
  let cur = '', tweens = [], clock = 0, last = 0, running = false;
  function tween(at, dur, to) { tweens.push({ at, dur, to, from: null }); }
  function moveCam(at, dur, to) { tweens.push({ at, dur, cam: to, from: null }); }
  const setNow = o => Object.assign(P, o);
  function enter(name, replay) {
    const s = SCENES[name]; if (!s || (name === cur && !replay)) return;
    cur = name; tweens = []; clock = 0;
    const goal = { ...REST, ...s.to };
    for (const a of document.querySelectorAll('#jump a')) { const on = a.hash === '#' + name; on ? a.setAttribute('aria-current', 'true') : a.removeAttribute('aria-current'); if (on && !replay) { const j = $('jump'); j.scrollTo({ left: a.offsetLeft - j.clientWidth / 2 + a.offsetWidth / 2 }); } }
    $('again').hidden = !s.play.length || calm.matches;
    if (calm.matches) {
      setNow(goal); for (const [, , to] of s.play) setNow(to);
      if (name === 'sides') setNow({ side: 4 }); if (name === 'trays') setNow({ slide: 1, pull: 1, lift: 1 });
      free = false; aim(camOf(s)); Object.assign(cam, camOf(s)); sync(); draw(); return;
    }
    // Each step finishes before the next, so no part has to pass through another
    let t = 0; const N = { ...P }; // N is where things will be by then
    const step = (d, o) => { if (Object.keys(o).some(k => Math.abs(N[k] - o[k]) > .001)) { tween(t, d, o); t += d; Object.assign(N, o); } };
    const moved = N.table !== goal.table || N.hang !== goal.hang || N.hookR !== goal.hookR || N.hookL !== goal.hookL;
    if (N.board && (moved || !goal.board)) step(.25, { board: 0 });
    if (N.lift) step(.3, { lift: 0 }); if (N.pull) step(.3, { pull: 0 }); if (N.slide) step(.3, { slide: 0 });
    if (N.iron > .25) step(.35, { iron: .25 }); if (N.iron) step(.2, { iron: 0 });
    if (N.apart) step(.9, { apart: 0 });
    step(.45, { lid: goal.lid, hookR: goal.hookR, hookL: goal.hookL, ghost: goal.ghost, blue: goal.blue, thumb: 0, pin: goal.pin });
    if (N.table !== goal.table) { step(.01, { table: 0 }); if (goal.table) step(.01, { side: 0, table: 1 }); }
    else if (goal.table) step(.3, { side: goal.side });
    step(.01, { side: goal.side, hang: goal.hang, tools: goal.tools });
    if (goal.slide) { step(.3, { slide: 1 }); step(.3, { pull: 1 }); step(.3, { lift: 1 }); }
    if (goal.board) step(.35, { board: 1 });
    step(.3, { thumb: goal.thumb });
    grabCam(); moveCam(0, Math.max(.9, Math.min(t, 1.4)), camOf(s)); free = false;
    const t0 = Math.max(t, replay ? .1 : .7);
    for (const [at, d, to] of s.play) tween(t0 + at, d, to);
    go();
  }
  function grabCam() {
    const d = camera.position.clone().sub(orbit.target), r = d.length(), tan = Math.tan(camera.fov * rad / 2);
    if (!free) return;
    Object.assign(cam, { az: Math.atan2(d.x, -d.y) / rad, el: Math.asin(clamp(d.z / r, -1, 1)) / rad, t: orbit.target.clone(), h: r * 2 * tan / 1.06, w: r * 2 * tan * camera.aspect / 1.06 });
  }
  function stop() { tweens = []; }
  function frame(now) {
    running = false;
    const dt = Math.min(.1, (now - last) / 1000 || 0); last = now;
    const live = advance(dt); sync(); draw(); if (live) go();
  }
  function advance(dt) {
    clock += dt;
    let live = false;
    for (const w of tweens) {
      if (w.done) continue;
      if (clock < w.at) { live = true; continue; }
      if (!w.from) {
        w.from = w.cam ? { ...cam, t: cam.t.clone() } : Object.fromEntries(Object.keys(w.to).map(k => [k, P[k]]));
        if (w.cam) { let a = w.cam.az - w.from.az; a = ((a + 180) % 360 + 360) % 360 - 180; w.az = w.from.az + a; }
      }
      const f = clamp((clock - w.at) / w.dur), k = ease(f);
      if (w.cam) {
        if (!free) { for (const n of ['el', 'w', 'h']) cam[n] = w.from[n] + (w.cam[n] - w.from[n]) * k; cam.az = w.from.az + (w.az - w.from.az) * k; cam.t.lerpVectors(w.from.t, w.cam.t, k); aim(cam); }
      } else for (const n in w.to) P[n] = n === 'tools' ? w.to[n] : w.from[n] + (w.to[n] - w.from[n]) * k;
      if (f >= 1) w.done = true; else live = true;
    }
    return live;
  }
  function go() { if (!running) { running = true; last = last && performance.now() - last < 100 ? last : performance.now(); requestAnimationFrame(frame); } }

  // ---- Labels ----
  const tags = $('labels'), leads = $('leads'), pt = new T.Vector3();
  function label() {
    const list = (SCENES[cur]?.labels || []).filter(l => l[5](P)), w = view.clientWidth, h = view.clientHeight;
    while (tags.children.length < list.length) tags.append(document.createElement('span'));
    while (tags.children.length > list.length) tags.lastChild.remove();
    let svg = '';
    list.forEach(([text, n, p, dx, dy], i) => {
      pt.set(...p).applyMatrix4(body[n].move).project(camera);
      const x = (pt.x + 1) / 2 * w, y = (1 - pt.y) / 2 * h, el = tags.children[i], s = w < 600 ? .8 : 1.35;
      if (el.textContent !== text) el.textContent = text;
      const bw = el.offsetWidth, bh = el.offsetHeight, lx = clamp(x + dx * s, bw / 2 + 8, w - bw / 2 - 8), ly = clamp(y + dy * s, bh / 2 + 8, h - bh / 2 - 8);
      el.style.transform = `translate(${(lx - bw / 2).toFixed(1)}px,${(ly - bh / 2).toFixed(1)}px)`;
      svg += `<line x1="${x.toFixed(1)}" y1="${y.toFixed(1)}" x2="${lx.toFixed(1)}" y2="${ly.toFixed(1)}"/><circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="3.5"/>`;
    });
    if (leads.dataset.s !== svg) { leads.innerHTML = svg; leads.dataset.s = svg; }
  }

  function draw() {
    // Light whichever side you're looking at
    const d = clamp((camera.position.y - orbit.target.y) / 200, -1, 1); sun.position.set(-150 * (d > 0 ? -1 : 1), 330 * (Math.abs(d) < .3 ? -.3 : Math.sign(d)), 330); sun.intensity = d > .2 ? 1.05 : 1.9;
    scene.environmentRotation.x = (d > .2 ? 1 : -1) * Math.PI / 2;
    pose(); look(); renderer.render(scene, camera); label(); }

  // ---- Sliders ----
  const lidIn = $('lid-range'), apartIn = $('apart-range');
  function sync() {
    const a = Math.round(lidAngle()), word = a < 1 ? 'shut' : a > 89 ? 'open' : a + '°';
    if (+lidIn.value !== a) lidIn.value = a;
    if ($('lid-out').textContent !== word) { $('lid-out').textContent = word; lidIn.setAttribute('aria-valuetext', a < 1 ? 'shut' : a > 89 ? 'open' : a + ' degrees'); }
    lidIn.style.setProperty('--at', a / .9 + '%');
    const e = Math.round(P.apart * 100); if (+apartIn.value !== e) apartIn.value = e;
    apartIn.style.setProperty('--at', e + '%'); apartIn.setAttribute('aria-valuetext', e + ' percent');
  }
  // Put loose pieces back before the visitor takes over
  const settle = () => { stop(); setNow({ thumb: 0, iron: 0, lift: 0, pull: 0, slide: 0, tools: 1, pin: 0, hang: 0 }); };
  lidIn.addEventListener('input', () => { const n = +lidIn.value; settle(); setNow({ apart: 0, lid: n }); if (P.table && n) flatten(); sync(); draw(); });
  apartIn.addEventListener('input', () => { const n = +apartIn.value / 100; settle(); if (P.table) flatten(); setNow({ apart: n, ghost: 0, blue: 0, board: 0 }); sync(); draw(); });
  function flatten() { setNow({ table: 0, side: 0 }); }
  $('again').addEventListener('click', () => enter(cur, true));

  orbit.addEventListener('start', () => { free = true; });
  orbit.addEventListener('change', () => { if (free && !running) draw(); });
  canvas.addEventListener('keydown', e => {
    const k = { ArrowLeft: [-8, 0], ArrowRight: [8, 0], ArrowUp: [0, 8], ArrowDown: [0, -8] }[e.key]; if (!k) return;
    e.preventDefault(); if (free) grabCam(); free = false; for (const w of tweens) if (w.cam) w.done = true;
    cam.az += k[0]; cam.el = clamp(cam.el + k[1], -85, 85); aim(cam); draw();
  });

  // ---- Size and scroll ----
  new ResizeObserver(() => {
    const w = view.clientWidth, h = view.clientHeight; renderer.setSize(w, h, false); camera.aspect = w / h; camera.updateProjectionMatrix();
    if (!free && cur) aim(cam); draw();
  }).observe(view);
  const parts = [...document.querySelectorAll('.story section')];
  let wait = 0;
  const pick = () => {
    const s = stage.getBoundingClientRect(), side = s.height > innerHeight * .9, line = side ? innerHeight * .5 : s.bottom + (innerHeight - s.bottom) * .55;
    let best = parts[0]; for (const p of parts) if (p.getBoundingClientRect().top <= line) best = p;
    clearTimeout(wait); wait = setTimeout(() => enter(best.dataset.scene), cur ? 140 : 0);
  };
  addEventListener('scroll', pick, { passive: true });

  const w0 = view.clientWidth, h0 = view.clientHeight; renderer.setSize(w0, h0, false); camera.aspect = w0 / h0; camera.updateProjectionMatrix();
  setNow({ ...REST, ...SCENES.top.to }); Object.assign(cam, camOf(SCENES.top)); aim(cam); pose();
  stage.classList.add('live'); draw(); pick();
  window.caseTour = { P, body, enter, draw, sync, stop, advance, camera, scenes: SCENES, aim: (...a) => { free = false; Object.assign(cam, { az: a[0], el: a[1], t: new T.Vector3(...a[2]), w: a[3], h: a[4] }); aim(cam); draw(); } };
}

function boardShape() {
  const s = new T.Shape(), X0 = -180, X1 = 180, Z0 = -185, Z1 = 175, r = 9;
  s.moveTo(X0 + r, Z0); s.lineTo(X1 - r, Z0); s.absarc(X1 - r, Z0 + r, r, -Math.PI / 2, 0); s.lineTo(X1, Z1 - r); s.absarc(X1 - r, Z1 - r, r, 0, Math.PI / 2);
  s.lineTo(X0 + r, Z1); s.absarc(X0 + r, Z1 - r, r, Math.PI / 2, Math.PI); s.lineTo(X0, Z0 + r); s.absarc(X0 + r, Z0 + r, r, Math.PI, Math.PI * 1.5);
  const slot = (x, z) => { const h = new T.Path(); h.absarc(x, z + 5, 2.5, 0, Math.PI); h.absarc(x, z - 5, 2.5, Math.PI, Math.PI * 2); h.closePath(); s.holes.push(h); };
  for (let x = -140; x <= 140; x += 40) for (let z = -165; z <= 155; z += 40) slot(x, z);
  for (let x = -160; x <= 160; x += 40) for (let z = -145; z <= 135; z += 40) slot(x, z);
  return new T.ExtrudeGeometry(s, { depth: 6, bevelEnabled: false, curveSegments: 5 });
}

// Back, bottom, right end, top, left end, front. Each turn brings that face down onto the table.
function sideTurns() {
  const Y = Math.PI / 2, X = new T.Vector3(1, 0, 0), Ya = new T.Vector3(0, 1, 0), q = (a, r) => new T.Quaternion().setFromAxisAngle(a, r);
  const back = q(X, -Y), bottom = new T.Quaternion(), right = q(Ya, Y), top = q(Ya, Math.PI), left = q(Ya, Math.PI * 1.5), front = q(X, Y);
  return [back, bottom, right, top, left, front, front.clone()];
}
