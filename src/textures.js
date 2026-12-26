import * as THREE from 'three';

function makeCanvas(w, h) {
  const c = document.createElement('canvas');
  c.width = w;
  c.height = h;
  return c;
}

export function createRoadTexture(isMaidan = false) {
  const c = makeCanvas(512, 512);
  const ctx = c.getContext('2d');
  if (isMaidan) {
    ctx.fillStyle = '#3b422d';
    ctx.fillRect(0, 0, 512, 512);
    for (let i = 0; i < 4200; i++) {
      const x = Math.random() * 512;
      const y = Math.random() * 512;
      const s = 1 + Math.random() * 3.5;
      ctx.fillStyle = i % 3 === 0 ? 'rgba(92,102,62,0.45)' : 'rgba(42,46,31,0.42)';
      ctx.fillRect(x, y, s, s);
    }
    // dirt path down the center
    ctx.fillStyle = 'rgba(110,94,70,0.42)';
    ctx.fillRect(190, 0, 132, 512);
  } else {
    ctx.fillStyle = '#25292e';
    ctx.fillRect(0, 0, 512, 512);
    // asphalt grain & puddles
    for (let i = 0; i < 3600; i++) {
      const x = Math.random() * 512;
      const y = Math.random() * 512;
      const shade = 28 + Math.floor(Math.random() * 34);
      ctx.fillStyle = `rgba(${shade},${shade + 2},${shade + 5},0.5)`;
      ctx.fillRect(x, y, 2, 2);
    }
    // subtle wet puddle patches
    for (let i = 0; i < 8; i++) {
      const px = Math.random() * 512;
      const py = Math.random() * 512;
      const r = 24 + Math.random() * 48;
      const g = ctx.createRadialGradient(px, py, 2, px, py, r);
      g.addColorStop(0, 'rgba(14,18,24,0.65)');
      g.addColorStop(1, 'rgba(14,18,24,0)');
      ctx.fillStyle = g;
      ctx.beginPath();
      ctx.arc(px, py, r, 0, Math.PI * 2);
      ctx.fill();
    }
    // cracks
    ctx.strokeStyle = 'rgba(10,12,15,0.65)';
    ctx.lineWidth = 1.5;
    for (let i = 0; i < 6; i++) {
      ctx.beginPath();
      let x = Math.random() * 512;
      let y = Math.random() * 512;
      ctx.moveTo(x, y);
      for (let s = 0; s < 5; s++) {
        x += (Math.random() - 0.5) * 44;
        y += Math.random() * 36;
        ctx.lineTo(x, y);
      }
      ctx.stroke();
    }
    // worn white center dashes
    ctx.fillStyle = 'rgba(218, 200, 146, 0.52)';
    for (let y = 20; y < 512; y += 128) {
      ctx.fillRect(250, y, 12, 64);
    }
    // edge lines
    ctx.fillStyle = 'rgba(180,180,175,0.22)';
    ctx.fillRect(16, 0, 8, 512);
    ctx.fillRect(488, 0, 8, 512);
  }
  const tex = new THREE.CanvasTexture(c);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(isMaidan ? 4 : 1, 14);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

export function createSignTexture(title, subtitle, bg = '#1c3b57', fg = '#f8f5ec', border = '#f5b82e') {
  const c = makeCanvas(512, 192);
  const ctx = c.getContext('2d');
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, 512, 192);
  ctx.strokeStyle = border;
  ctx.lineWidth = 12;
  ctx.strokeRect(10, 10, 492, 172);
  ctx.fillStyle = fg;
  ctx.textAlign = 'center';
  ctx.font = 'bold 58px sans-serif';
  ctx.fillText(title, 256, 86);
  ctx.fillStyle = border;
  ctx.font = 'bold 34px sans-serif';
  ctx.fillText(subtitle, 256, 142);
  // weathering grime
  for (let i = 0; i < 320; i++) {
    ctx.fillStyle = 'rgba(0,0,0,0.08)';
    ctx.fillRect(Math.random() * 512, Math.random() * 192, 4, 8);
  }
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

export function createSkyGradientTexture(topHex, bottomHex) {
  const c = makeCanvas(16, 256);
  const ctx = c.getContext('2d');
  const g = ctx.createLinearGradient(0, 0, 0, 256);
  g.addColorStop(0, '#' + topHex.toString(16).padStart(6, '0'));
  g.addColorStop(1, '#' + bottomHex.toString(16).padStart(6, '0'));
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 16, 256);
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}
