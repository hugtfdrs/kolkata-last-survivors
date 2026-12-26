// Cinematic Animated Storytelling Movie Engine for Kolkata: The Last Survivors
// Draws an animated dusk Kolkata scene with parallax sky, Howrah Bridge, streetlamps,
// expressive characters with lip-sync bounce, tea steam, comic shock lightning, and shambling zombies!

export class IntroMovie {
  constructor(canvas, onFinish) {
    this.canvas = canvas;
    this.ctx = canvas.getContext('2d');
    this.onFinish = onFinish;
    this.raf = null;
    this.running = false;
    this.sceneIdx = 0;
    this.t = 0;
    this.sceneT = 0;
    this.shockFlash = 0;
    this.shake = 0;
    this.activeSpeaker = '';
    this.particles = Array.from({ length: 42 }, () => ({
      x: Math.random(),
      y: Math.random(),
      s: 1 + Math.random() * 2.5,
      vx: -0.02 - Math.random() * 0.04,
      vy: 0.02 + Math.random() * 0.05
    }));
    this.crows = Array.from({ length: 6 }, (_, i) => ({
      x: Math.random(),
      y: 0.14 + (i % 3) * 0.06,
      spd: 0.03 + Math.random() * 0.02,
      phase: i * 1.3
    }));
  }

  resize() {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    this.canvas.width = Math.max(320, Math.floor(window.innerWidth * dpr));
    this.canvas.height = Math.max(240, Math.floor(window.innerHeight * dpr));
  }

  setScene(idx, speaker, isShock = false) {
    this.sceneIdx = idx;
    this.sceneT = 0;
    this.activeSpeaker = speaker;
    if (isShock) {
      this.shockFlash = 1.0;
      this.shake = 18;
    }
  }

  start() {
    if (this.running) return;
    this.running = true;
    this.t = 0;
    this.resize();
    let last = performance.now();
    const tick = (now) => {
      if (!this.running) return;
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      this.t += dt;
      this.sceneT += dt;
      this.shockFlash = Math.max(0, this.shockFlash - dt * 1.9);
      this.shake *= Math.pow(0.02, dt);
      this.draw();
      this.raf = requestAnimationFrame(tick);
    };
    this.raf = requestAnimationFrame(tick);
  }

  stop() {
    this.running = false;
    if (this.raf) cancelAnimationFrame(this.raf);
    this.raf = null;
  }

  drawChar(ctx, x, y, scale, opts) {
    const {
      shirt,
      name,
      speaking,
      shocked,
      scared,
      hasTea,
      runIn = 0
    } = opts;
    const bob = speaking ? Math.sin(this.t * 14) * 5 : Math.sin(this.t * 3 + x * 0.01) * 2.5;
    const tremble = scared ? Math.sin(this.t * 42) * 3 : 0;
    ctx.save();
    ctx.translate(x + tremble + runIn, y + bob);
    ctx.scale(scale, scale);

    // Shadow
    ctx.fillStyle = 'rgba(0,0,0,0.42)';
    ctx.beginPath();
    ctx.ellipse(0, 62, 24, 7, 0, 0, Math.PI * 2);
    ctx.fill();

    // Speaking aura ring
    if (speaking) {
      ctx.strokeStyle = shirt;
      ctx.lineWidth = 3;
      ctx.globalAlpha = 0.45 + 0.35 * Math.sin(this.t * 12);
      ctx.beginPath();
      ctx.ellipse(0, 62, 32, 10, 0, 0, Math.PI * 2);
      ctx.stroke();
      ctx.globalAlpha = 1;
    }

    // Torso (faceted low-poly look)
    ctx.fillStyle = shirt;
    ctx.beginPath();
    ctx.moveTo(-20, -2);
    ctx.lineTo(20, -2);
    ctx.lineTo(16, 42);
    ctx.lineTo(-16, 42);
    ctx.closePath();
    ctx.fill();

    // Legs
    ctx.fillStyle = '#1b1f27';
    ctx.fillRect(-13, 42, 10, 20);
    ctx.fillRect(3, 42, 10, 20);

    // Head
    ctx.fillStyle = '#c49070';
    ctx.beginPath();
    ctx.arc(0, -24, 19, 0, Math.PI * 2);
    ctx.fill();

    // Hair
    ctx.fillStyle = '#181515';
    ctx.beginPath();
    ctx.arc(0, -29, 20, Math.PI, Math.PI * 2);
    ctx.fill();

    // Eyes (wide white when shocked!)
    const eyeR = shocked ? 5.2 : 3.0;
    ctx.fillStyle = shocked ? '#fff' : '#141414';
    ctx.beginPath();
    ctx.arc(-6.5, -24, eyeR, 0, Math.PI * 2);
    ctx.arc(6.5, -24, eyeR, 0, Math.PI * 2);
    ctx.fill();
    if (shocked) {
      ctx.fillStyle = '#111';
      ctx.beginPath();
      ctx.arc(-6.5, -24, 1.9, 0, Math.PI * 2);
      ctx.arc(6.5, -24, 1.9, 0, Math.PI * 2);
      ctx.fill();
    }

    // Mouth (animated lip-sync when speaking)
    ctx.fillStyle = '#3a1b16';
    if (shocked) {
      ctx.beginPath();
      ctx.ellipse(0, -12, 6, 7, 0, 0, Math.PI * 2);
      ctx.fill();
    } else if (speaking) {
      const open = 2.5 + Math.abs(Math.sin(this.t * 17)) * 4.5;
      ctx.beginPath();
      ctx.ellipse(0, -13, 5.5, open, 0, 0, Math.PI * 2);
      ctx.fill();
    } else {
      ctx.fillRect(-4, -13, 8, 2);
    }

    // Joy's Tea Cup with animated steam!
    if (hasTea) {
      ctx.fillStyle = '#f2ede0';
      ctx.fillRect(20, 8, 11, 13);
      ctx.strokeStyle = 'rgba(255,255,255,0.55)';
      ctx.lineWidth = 2;
      for (let s = 0; s < 2; s++) {
        const sy = ((this.t * 22 + s * 10) % 20);
        ctx.globalAlpha = 1 - sy / 20;
        ctx.beginPath();
        ctx.moveTo(23 + s * 4, 4 - sy);
        ctx.lineTo(26 + s * 4 + Math.sin(this.t * 6 + s) * 3, -6 - sy);
        ctx.stroke();
      }
      ctx.globalAlpha = 1;
    }

    // Comic Shock "?! / !"
    if (shocked) {
      ctx.fillStyle = '#ffd166';
      ctx.strokeStyle = '#d92b24';
      ctx.lineWidth = 4;
      ctx.font = '900 32px sans-serif';
      ctx.textAlign = 'center';
      ctx.strokeText('?!', 0, -56);
      ctx.fillText('?!', 0, -56);
    }

    // Small nameplate
    ctx.fillStyle = 'rgba(0,0,0,0.65)';
    ctx.fillRect(-34, 70, 68, 16);
    ctx.fillStyle = shirt;
    ctx.font = 'bold 10px sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText(name, 0, 81);
    ctx.restore();
  }

  drawZombieSilhouette(ctx, x, y, scale, phase) {
    const sway = Math.sin(this.t * 4 + phase) * 5;
    ctx.save();
    ctx.translate(x, y);
    ctx.scale(scale, scale);
    ctx.rotate(sway * 0.015);
    ctx.fillStyle = '#181e1a';
    ctx.beginPath();
    ctx.arc(0, -24, 15, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillRect(-15, -8, 30, 48);
    // glowing red eyes
    ctx.fillStyle = '#ff3b30';
    ctx.shadowColor = '#ff3b30';
    ctx.shadowBlur = 12;
    ctx.beginPath();
    ctx.arc(-5, -24, 3, 0, Math.PI * 2);
    ctx.arc(5, -24, 3, 0, Math.PI * 2);
    ctx.fill();
    ctx.shadowBlur = 0;
    ctx.restore();
  }

  draw() {
    const ctx = this.ctx;
    const W = this.canvas.width;
    const H = this.canvas.height;
    const panX = Math.sin(this.t * 0.25) * 18;
    const sx = (Math.random() - 0.5) * this.shake;
    const sy = (Math.random() - 0.5) * this.shake;

    ctx.save();
    ctx.translate(sx, sy);

    // Dynamic Sky Mood per Story Beat
    const isPanic = this.sceneIdx >= 3;
    const grad = ctx.createLinearGradient(0, 0, 0, H);
    if (this.sceneIdx <= 1) {
      grad.addColorStop(0, '#1e2238');
      grad.addColorStop(0.55, '#6b3e36');
      grad.addColorStop(1, '#1b1820');
    } else if (this.sceneIdx === 2) {
      grad.addColorStop(0, '#181a2c');
      grad.addColorStop(0.55, '#3b2d4a');
      grad.addColorStop(1, '#13121a');
    } else {
      grad.addColorStop(0, '#1b0d14');
      grad.addColorStop(0.55, '#59161b');
      grad.addColorStop(1, '#120b10');
    }
    ctx.fillStyle = grad;
    ctx.fillRect(-30, -30, W + 60, H + 60);

    // Setting Moon / Sun disk
    ctx.fillStyle = isPanic ? 'rgba(255, 72, 62, 0.35)' : 'rgba(255, 196, 112, 0.42)';
    ctx.beginPath();
    ctx.arc(W * 0.72 + panX * 0.3, H * 0.3, Math.min(W, H) * 0.14, 0, Math.PI * 2);
    ctx.fill();

    // Distant Howrah Bridge Silhouette
    ctx.fillStyle = 'rgba(12, 13, 19, 0.65)';
    const by = H * 0.58;
    ctx.fillRect(0, by, W, H * 0.42);
    ctx.strokeStyle = 'rgba(12, 13, 19, 0.85)';
    ctx.lineWidth = Math.max(3, W * 0.004);
    ctx.beginPath();
    ctx.moveTo(W * 0.15 + panX * 0.5, by);
    ctx.lineTo(W * 0.32 + panX * 0.5, by - H * 0.22);
    ctx.quadraticCurveTo(W * 0.5 + panX * 0.5, by - H * 0.06, W * 0.68 + panX * 0.5, by - H * 0.22);
    ctx.lineTo(W * 0.85 + panX * 0.5, by);
    ctx.stroke();

    // Flying Crows
    ctx.strokeStyle = '#0d0d12';
    ctx.lineWidth = 2;
    for (const c of this.crows) {
      const cx = (((c.x + this.t * c.spd) % 1.2) - 0.1) * W;
      const cy = c.y * H + Math.sin(this.t * 5 + c.phase) * 8;
      const wing = Math.sin(this.t * 14 + c.phase) * 7;
      ctx.beginPath();
      ctx.moveTo(cx - 10, cy + wing);
      ctx.lineTo(cx, cy);
      ctx.lineTo(cx + 10, cy + wing);
      ctx.stroke();
    }

    // Behala Street Ground & Tram Tracks
    ctx.fillStyle = '#151820';
    ctx.fillRect(0, H * 0.62, W, H * 0.38);
    ctx.strokeStyle = 'rgba(255,255,255,0.08)';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(W * 0.2, H);
    ctx.lineTo(W * 0.45, H * 0.62);
    ctx.moveTo(W * 0.8, H);
    ctx.lineTo(W * 0.55, H * 0.62);
    ctx.stroke();

    // Flickering Kolkata Streetlamp Glow
    const flick = 0.72 + Math.sin(this.t * 11) * 0.08 + (isPanic && Math.sin(this.t * 37) > 0.75 ? -0.35 : 0);
    const lx = W * 0.16;
    const ly = H * 0.36;
    const lg = ctx.createRadialGradient(lx, ly, 4, lx, ly, Math.min(W, H) * 0.28);
    lg.addColorStop(0, `rgba(255, 200, 110, ${0.42 * flick})`);
    lg.addColorStop(1, 'rgba(255, 200, 110, 0)');
    ctx.fillStyle = lg;
    ctx.beginPath();
    ctx.arc(lx, ly, Math.min(W, H) * 0.28, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#111318';
    ctx.fillRect(lx - 3, ly, 6, H * 0.3);

    // Bengali Street Signboard ("বেহালা")
    ctx.save();
    ctx.translate(W * 0.14, H * 0.45);
    ctx.fillStyle = '#193b5c';
    ctx.strokeStyle = '#f5b82e';
    ctx.lineWidth = 3;
    ctx.fillRect(-52, -22, 104, 44);
    ctx.strokeRect(-52, -22, 104, 44);
    ctx.fillStyle = '#fff';
    ctx.font = 'bold 18px sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('বেহালা', 0, 2);
    ctx.fillStyle = '#f5b82e';
    ctx.font = 'bold 9px sans-serif';
    ctx.fillText('BEHALA LANE', 0, 16);
    ctx.restore();

    // Zombies emerging in Finale Scene (Scene 5)
    if (this.sceneIdx >= 5) {
      const zAlpha = Math.min(1, this.sceneT * 0.8);
      ctx.globalAlpha = zAlpha;
      const sc = Math.min(W, H) / 620;
      this.drawZombieSilhouette(ctx, W * 0.82, H * 0.59, sc * 0.9, 0.2);
      this.drawZombieSilhouette(ctx, W * 0.88, H * 0.61, sc * 1.05, 1.8);
      this.drawZombieSilhouette(ctx, W * 0.76, H * 0.6, sc * 0.82, 3.1);
      ctx.globalAlpha = 1;
    }

    // Our 4 Heroes in Behala Para!
    const baseScale = Math.max(0.75, Math.min(1.55, Math.min(W, H) / 520));
    const groundY = H * 0.62;
    this.drawChar(ctx, W * 0.28, groundY, baseScale, {
      shirt: '#f5b82e',
      name: 'SUVANKAR',
      speaking: this.activeSpeaker === 'SUVANKAR',
      shocked: this.sceneIdx >= 4
    });
    this.drawChar(ctx, W * 0.42, groundY, baseScale, {
      shirt: '#48c6ef',
      name: 'JOY',
      speaking: this.activeSpeaker === 'JOY',
      shocked: this.sceneIdx >= 4,
      hasTea: true
    });
    this.drawChar(ctx, W * 0.56, groundY, baseScale, {
      shirt: '#ff8ad8',
      name: 'SREEJA',
      speaking: this.activeSpeaker === 'SREEJA',
      scared: this.sceneIdx === 2,
      shocked: this.sceneIdx >= 4
    });
    // Kasturi bursts in from the right on Scene 3!
    if (this.sceneIdx >= 3) {
      const runIn = this.sceneIdx === 3 ? Math.max(0, (1 - Math.min(1, this.sceneT * 1.4)) * W * 0.35) : 0;
      this.drawChar(ctx, W * 0.7, groundY, baseScale, {
        shirt: '#ff6448',
        name: 'KASTURI',
        speaking: this.activeSpeaker === 'KASTURI',
        runIn
      });
    }

    // Drifting Ash / Embers / Dusk Mist Particles
    ctx.fillStyle = isPanic ? 'rgba(255, 110, 80, 0.55)' : 'rgba(255, 224, 168, 0.32)';
    for (const p of this.particles) {
      const px = (((p.x + this.t * p.vx) % 1) + 1) % 1 * W;
      const py = (((p.y + this.t * p.vy) % 1) + 1) % 1 * H;
      ctx.beginPath();
      ctx.arc(px, py, p.s, 0, Math.PI * 2);
      ctx.fill();
    }

    // Comic Shock Flash Overlay
    if (this.shockFlash > 0.01) {
      ctx.fillStyle = `rgba(255, 65, 55, ${this.shockFlash * 0.45})`;
      ctx.fillRect(0, 0, W, H);
    }

    // Cinematic Letterbox Bars
    const barH = Math.max(26, H * 0.075);
    ctx.fillStyle = '#07080c';
    ctx.fillRect(0, 0, W, barH);
    ctx.fillRect(0, H - barH, W, barH);

    ctx.restore();
  }
}
