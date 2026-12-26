// Shared Low-Poly Sculpted Character & Weapon Builder + Live 3D Turntable Studio
// Upgrades character silhouettes to match the Proloy: Behala to Esplanade PDF lineup:
// Suvankar (maroon Panjabi + wrapped bat), Joy (navy kurta + scoped sniper),
// Sreeja (mustard Tant saree + med pouch), Kasturi (crimson saree + black leather jacket),
// Srijeeta (dark-gold vengeance rig), Soumik (olive tactical crafter rig).

import * as THREE from 'three';

const matCache = new Map();
export function lpMat(color, roughness = 0.78, metalness = 0.08) {
  const k = `${color}_${roughness}_${metalness}`;
  if (!matCache.has(k)) {
    matCache.set(k, new THREE.MeshStandardMaterial({ color, roughness, metalness, flatShading: true }));
  }
  return matCache.get(k);
}

export function buildWeaponMesh(weaponId) {
  const g = new THREE.Group();
  const dark = lpMat(0x1f2228, 0.5, 0.45);
  const wood = lpMat(0xb88b54, 0.78, 0.05);
  const tape = lpMat(0xeae6dc, 0.9, 0.0);
  const steel = lpMat(0x7c8794, 0.35, 0.75);
  const brass = lpMat(0xc99c38, 0.35, 0.7);

  if (weaponId === 'pipe') {
    const p = new THREE.Mesh(new THREE.CylinderGeometry(0.055, 0.055, 1.25, 7), steel);
    p.position.y = 0.42;
    const grip = new THREE.Mesh(new THREE.CylinderGeometry(0.068, 0.068, 0.28, 7), lpMat(0xb3382c));
    grip.position.y = -0.08;
    g.add(p, grip);
  } else if (weaponId === 'blade') {
    const handle = new THREE.Mesh(new THREE.CylinderGeometry(0.045, 0.04, 0.28, 6), dark);
    handle.position.y = -0.05;
    const guard = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.04, 0.06), brass);
    guard.position.y = 0.09;
    const blade = new THREE.Mesh(new THREE.ConeGeometry(0.08, 0.72, 4), steel);
    blade.scale.set(0.35, 1, 1);
    blade.position.y = 0.46;
    g.add(handle, guard, blade);
  } else if (weaponId === 'pistol') {
    const body = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.14, 0.42), dark);
    body.position.set(0, 0.1, 0.16);
    const barrel = new THREE.Mesh(new THREE.CylinderGeometry(0.025, 0.025, 0.22, 6), steel);
    barrel.rotation.x = Math.PI / 2;
    barrel.position.set(0, 0.12, 0.4);
    const grip = new THREE.Mesh(new THREE.BoxGeometry(0.075, 0.22, 0.1), dark);
    grip.position.set(0, -0.04, 0.02);
    g.add(body, barrel, grip);
  } else if (weaponId === 'sniper') {
    const stock = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.15, 0.95), lpMat(0x523926));
    stock.position.set(0, 0.1, 0.22);
    const barrel = new THREE.Mesh(new THREE.CylinderGeometry(0.028, 0.032, 0.85, 7), steel);
    barrel.rotation.x = Math.PI / 2;
    barrel.position.set(0, 0.14, 0.88);
    const scope = new THREE.Mesh(new THREE.CylinderGeometry(0.048, 0.042, 0.34, 8), dark);
    scope.rotation.x = Math.PI / 2;
    scope.position.set(0, 0.24, 0.28);
    g.add(stock, barrel, scope);
  } else if (weaponId === 'rig') {
    const body = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.22, 0.72), lpMat(0x2f3b32));
    body.position.set(0, 0.12, 0.28);
    const drum = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.11, 0.18, 8), brass);
    drum.rotation.z = Math.PI / 2;
    drum.position.set(0, -0.02, 0.25);
    const nozzle = new THREE.Mesh(new THREE.CylinderGeometry(0.055, 0.055, 0.28, 7), steel);
    nozzle.rotation.x = Math.PI / 2;
    nozzle.position.set(0, 0.14, 0.74);
    g.add(body, drum, nozzle);
  } else {
    // Wrapped Cricket Bat (iconic Suvankar look!)
    const handle = new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.042, 0.44, 7), dark);
    handle.position.y = -0.14;
    const blade = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.88, 0.095), wood);
    blade.position.y = 0.46;
    const wrap1 = new THREE.Mesh(new THREE.BoxGeometry(0.19, 0.12, 0.105), tape);
    wrap1.position.y = 0.25;
    const wrap2 = new THREE.Mesh(new THREE.BoxGeometry(0.19, 0.1, 0.105), tape);
    wrap2.position.y = 0.62;
    g.add(handle, blade, wrap1, wrap2);
  }
  return g;
}

function getHeroColors(charCfg, outfit = 'classical') {
  if (outfit === 'western') {
    const map = {
      suvankar: { top: 0x383e4a, accent: 0xc92a2a, bottom: 0x22262e, jacket: false, saree: false },
      joy: { top: 0x2f5570, accent: 0xf5b82e, bottom: 0x2d3238, jacket: false, saree: false },
      sreeja: { top: 0x8f4c6e, accent: 0xf0d27a, bottom: 0x1e2029, jacket: false, saree: false },
      kasturi: { top: 0x1a1c22, accent: 0xe63946, bottom: 0x1f2128, jacket: true, saree: false },
      srijeeta: { top: 0x272038, accent: 0xffd166, bottom: 0x18181f, jacket: true, saree: false },
      soumik: { top: 0x334739, accent: 0x3ee393, bottom: 0x1e211e, jacket: true, saree: false }
    };
    return map[charCfg.id] || map.suvankar;
  }
  // Bengali Classical (matches PDF Image 2!)
  const map = {
    suvankar: { top: 0x7d2930, accent: 0xd9b88f, bottom: 0x2d343e, jacket: false, saree: false }, // Maroon Panjabi
    joy: { top: 0x263f59, accent: 0xd8d2c5, bottom: 0x5c5848, jacket: false, saree: false },      // Navy Kurta
    sreeja: { top: 0xdca539, accent: 0xf0e9d8, bottom: 0xdca539, jacket: false, saree: true },    // Mustard Tant Saree
    kasturi: { top: 0x991f2a, accent: 0x1e1f24, bottom: 0x991f2a, jacket: true, saree: true },    // Crimson Saree + Leather Jacket
    srijeeta: { top: 0x2f2545, accent: 0xffd166, bottom: 0x2f2545, jacket: true, saree: true },
    soumik: { top: 0x344e3c, accent: 0xf5b82e, bottom: 0x222624, jacket: true, saree: false }
  };
  return map[charCfg.id] || map.suvankar;
}

export function createHeroMesh(charCfg, weaponId = 'bat', outfit = 'classical') {
  const g = new THREE.Group();
  const bodyPivot = new THREE.Group();
  g.add(bodyPivot);

  const pal = getHeroColors(charCfg, outfit);
  const skinMat = lpMat(charCfg.skin || 0xb98565, 0.72, 0.02);
  const hairMat = lpMat(0x161414, 0.85, 0.05);
  const topMat = lpMat(pal.top, 0.75, 0.06);
  const botMat = lpMat(pal.bottom, 0.82, 0.04);
  const accMat = lpMat(pal.accent, 0.65, 0.12);
  const packMat = lpMat(0x3a322c, 0.88, 0.05);
  const bootMat = lpMat(0x1c1e22, 0.65, 0.18);

  // Torso sculpted trapezoid
  const torso = new THREE.Mesh(new THREE.CylinderGeometry(0.32, 0.29, 0.78, 8), topMat);
  torso.position.y = 1.32;
  torso.castShadow = true;
  bodyPivot.add(torso);

  // Jacket collar / Saree pallu diagonal drape
  if (pal.saree) {
    const pallu = new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.84, 0.56), accMat);
    pallu.position.set(0.06, 1.34, 0.01);
    pallu.rotation.z = -0.34;
    bodyPivot.add(pallu);
    const drape = new THREE.Mesh(new THREE.CylinderGeometry(0.31, 0.42, 0.82, 8), botMat);
    drape.position.y = 0.64;
    bodyPivot.add(drape);
    // Border trim
    const border = new THREE.Mesh(new THREE.TorusGeometry(0.39, 0.035, 6, 10), accMat);
    border.rotation.x = Math.PI / 2;
    border.position.y = 0.28;
    bodyPivot.add(border);
  } else {
    const trim = new THREE.Mesh(new THREE.BoxGeometry(0.12, 0.46, 0.56), accMat);
    trim.position.set(0, 1.48, 0.02);
    bodyPivot.add(trim);
  }

  // Leather jacket shoulders if applicable
  if (pal.jacket) {
    const jacketMat = lpMat(0x181a1f, 0.42, 0.22);
    const shL = new THREE.Mesh(new THREE.BoxGeometry(0.26, 0.22, 0.46), jacketMat);
    shL.position.set(-0.34, 1.62, 0);
    const shR = shL.clone();
    shR.position.x = 0.34;
    bodyPivot.add(shL, shR);
  }

  // Backpack + Sreeja med pouch / grenade belt
  const pack = new THREE.Mesh(new THREE.BoxGeometry(0.46, 0.54, 0.24), packMat);
  pack.position.set(0, 1.34, 0.34);
  pack.castShadow = true;
  bodyPivot.add(pack);
  if (charCfg.id === 'sreeja') {
    const pouch = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.18, 0.12), lpMat(0xebe7dd));
    pouch.position.set(-0.28, 0.94, -0.22);
    const cross = new THREE.Mesh(new THREE.BoxGeometry(0.12, 0.05, 0.13), lpMat(0xd9322a));
    cross.position.set(-0.28, 0.94, -0.22);
    bodyPivot.add(pouch, cross);
  }

  // Sculpted low-poly Head + hair + Joy glasses
  const head = new THREE.Mesh(new THREE.DodecahedronGeometry(0.26, 1), skinMat);
  head.position.y = 2.04;
  head.castShadow = true;
  bodyPivot.add(head);

  const hair = new THREE.Mesh(new THREE.DodecahedronGeometry(0.28, 0), hairMat);
  hair.scale.set(1.04, 0.65, 1.05);
  hair.position.set(0, 2.18, 0.04);
  bodyPivot.add(hair);

  if (charCfg.id === 'joy' || charCfg.id === 'sreeja') {
    const glasses = new THREE.Mesh(new THREE.BoxGeometry(0.38, 0.075, 0.08), lpMat(0x181818, 0.3, 0.6));
    glasses.position.set(0, 2.05, -0.23);
    bodyPivot.add(glasses);
  }

  // Subtle Eyes
  const eyeMat = lpMat(0x151515);
  const eL = new THREE.Mesh(new THREE.SphereGeometry(0.032, 6, 6), eyeMat);
  eL.position.set(-0.085, 2.05, -0.245);
  const eR = eL.clone();
  eR.position.x = 0.085;
  bodyPivot.add(eL, eR);

  // Articulated Legs + Boots
  const legL = new THREE.Group();
  legL.position.set(-0.16, 0.85, 0);
  const lMesh = new THREE.Mesh(new THREE.CapsuleGeometry(0.115, 0.48, 3, 6), botMat);
  lMesh.position.y = -0.34;
  const bootL = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.16, 0.3), bootMat);
  bootL.position.set(0, -0.74, -0.05);
  legL.add(lMesh, bootL);
  bodyPivot.add(legL);

  const legR = legL.clone();
  legR.position.x = 0.16;
  bodyPivot.add(legR);

  // Arms
  const armL = new THREE.Group();
  armL.position.set(-0.42, 1.56, 0);
  const alMesh = new THREE.Mesh(new THREE.CapsuleGeometry(0.095, 0.48, 3, 6), skinMat);
  alMesh.position.y = -0.26;
  armL.add(alMesh);
  bodyPivot.add(armL);

  const armR = new THREE.Group();
  armR.position.set(0.42, 1.56, 0);
  const arMesh = new THREE.Mesh(new THREE.CapsuleGeometry(0.095, 0.48, 3, 6), skinMat);
  arMesh.position.y = -0.26;
  armR.add(arMesh);

  // Weapon attached to right hand
  const weapon = buildWeaponMesh(weaponId);
  weapon.position.set(0.06, -0.46, -0.18);
  weapon.rotation.x = weaponId === 'pistol' || weaponId === 'sniper' || weaponId === 'rig' ? 0 : -0.5;
  armR.add(weapon);
  bodyPivot.add(armR);

  g.userData = { bodyPivot, legL, legR, armL, armR, bat: weapon, swingTimer: 0 };
  return g;
}

// Live 3D Character & Weapon Showcase Turntable
export class CharacterStudio3D {
  constructor(canvas) {
    this.canvas = canvas;
    this.scene = new THREE.Scene();
    this.scene.background = new THREE.Color(0x0f121a);
    this.scene.fog = new THREE.Fog(0x0f121a, 8, 20);

    this.camera = new THREE.PerspectiveCamera(42, 1, 0.1, 40);
    this.camera.position.set(0, 1.75, 4.4);
    this.camera.lookAt(0, 1.25, 0);

    this.renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: false });
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    this.renderer.outputColorSpace = THREE.SRGBColorSpace;
    this.renderer.toneMapping = THREE.ACESFilmicToneMapping;
    this.renderer.toneMappingExposure = 1.2;

    // Dramatic warm/cool studio lighting
    this.scene.add(new THREE.HemisphereLight(0xaec4e8, 0x382820, 1.35));
    const key = new THREE.DirectionalLight(0xffd28a, 2.4);
    key.position.set(3, 5, 4);
    this.scene.add(key);
    const rim = new THREE.DirectionalLight(0x48c6ef, 1.5);
    rim.position.set(-4, 3, -3);
    this.scene.add(rim);

    // Pedestal base
    const ped = new THREE.Mesh(
      new THREE.CylinderGeometry(1.18, 1.32, 0.24, 16),
      lpMat(0x1f2533, 0.55, 0.35)
    );
    ped.position.y = -0.12;
    this.scene.add(ped);
    const ring = new THREE.Mesh(
      new THREE.TorusGeometry(1.18, 0.03, 6, 32),
      new THREE.MeshBasicMaterial({ color: 0xf5b82e })
    );
    ring.rotation.x = Math.PI / 2;
    ring.position.y = 0.01;
    this.scene.add(ring);

    this.heroGroup = new THREE.Group();
    this.scene.add(this.heroGroup);

    this.rotY = Math.PI * 0.92;
    this.dragging = false;
    this.lastX = 0;
    this.running = false;
    this.raf = null;

    canvas.addEventListener('pointerdown', (e) => {
      this.dragging = true;
      this.lastX = e.clientX;
    });
    window.addEventListener('pointerup', () => { this.dragging = false; });
    window.addEventListener('pointermove', (e) => {
      if (!this.dragging) return;
      this.rotY += (e.clientX - this.lastX) * 0.012;
      this.lastX = e.clientX;
    });
  }

  resize() {
    const rect = this.canvas.parentElement?.getBoundingClientRect();
    if (!rect || rect.width < 10) return;
    this.camera.aspect = rect.width / rect.height;
    this.camera.updateProjectionMatrix();
    this.renderer.setSize(rect.width, rect.height, false);
  }

  setSelection(charCfg, weaponId, outfit) {
    while (this.heroGroup.children.length > 0) this.heroGroup.remove(this.heroGroup.children[0]);
    const mesh = createHeroMesh(charCfg, weaponId, outfit);
    mesh.rotation.y = Math.PI; // face camera
    this.heroGroup.add(mesh);
  }

  start() {
    if (this.running) return;
    this.running = true;
    this.resize();
    const tick = () => {
      if (!this.running) return;
      if (!this.dragging) this.rotY += 0.008;
      this.heroGroup.rotation.y = this.rotY;
      this.heroGroup.position.y = Math.sin(performance.now() * 0.0025) * 0.03;
      this.renderer.render(this.scene, this.camera);
      this.raf = requestAnimationFrame(tick);
    };
    this.raf = requestAnimationFrame(tick);
  }

  stop() {
    this.running = false;
    if (this.raf) cancelAnimationFrame(this.raf);
    this.raf = null;
  }
}
