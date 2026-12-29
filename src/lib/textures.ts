import * as THREE from 'three';

function makeCanvas(w: number, h: number): [HTMLCanvasElement, CanvasRenderingContext2D] {
  const c = document.createElement('canvas');
  c.width = w;
  c.height = h;
  const ctx = c.getContext('2d')!;
  return [c, ctx];
}

function toTexture(c: HTMLCanvasElement): THREE.CanvasTexture {
  const t = new THREE.CanvasTexture(c);
  t.anisotropy = 4;
  t.needsUpdate = true;
  return t;
}

let cachedGlow: THREE.CanvasTexture | null = null;

export function softGlowTexture(): THREE.CanvasTexture {
  if (cachedGlow) return cachedGlow;
  const [c, ctx] = makeCanvas(128, 128);
  const g = ctx.createRadialGradient(64, 64, 0, 64, 64, 64);
  g.addColorStop(0, 'rgba(255,255,255,1)');
  g.addColorStop(0.22, 'rgba(255,255,255,0.55)');
  g.addColorStop(0.6, 'rgba(255,255,255,0.12)');
  g.addColorStop(1, 'rgba(255,255,255,0)');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 128, 128);
  cachedGlow = toTexture(c);
  return cachedGlow;
}

export function codeScreenTexture(title: string, accent: string, seed = 1): THREE.CanvasTexture {
  const [c, ctx] = makeCanvas(768, 432);
  ctx.fillStyle = '#080b18';
  ctx.fillRect(0, 0, 768, 432);
  ctx.fillStyle = '#0e1329';
  ctx.fillRect(0, 0, 768, 34);
  ctx.fillStyle = accent;
  ctx.fillRect(0, 33, 768, 1);

  ctx.font = '600 13px monospace';
  ctx.fillStyle = '#94a3c8';
  ctx.fillText(title, 18, 22);
  ['#9B5CFF', '#00C8FF', '#F4F4FF'].forEach((col, i) => {
    ctx.fillStyle = col;
    ctx.beginPath();
    ctx.arc(710 + i * 18, 17, 5, 0, Math.PI * 2);
    ctx.fill();
  });

  // Sidebar
  ctx.fillStyle = '#0b1022';
  ctx.fillRect(0, 34, 112, 398);
  ctx.fillStyle = 'rgba(148,163,200,0.3)';
  for (let i = 0; i < 14; i++) ctx.fillRect(14, 54 + i * 24, 62 + ((i * 23 + seed) % 36), 6);

  const lines = [
    ['import', ' { Scene, Camera } ', 'from', " 'three';"],
    ['const', ' studio = ', 'createWorkspace', '({'],
    ['  theme:', " 'midnight-neon',"],
    ['  accent:', " '#9B5CFF',"],
    ['  monitors:', ' [ultrawide, secondary],'],
    ['  city:', ' renderNightSkyline(),'],
    ['  lighting:', ' { softShadows: true,'],
    ['                volumetric: true },'],
    ['});'],
    ['', ''],
    ['function', ' enterWorld(scroll) {'],
    ['  camera.flyThrough', '(scroll.progress);'],
    ['  reveal', '("about", "skills", "work");'],
    ['  connect', '("samra@dev-studio");'],
    ['}'],
    ['', '// learn · build · repeat'],
  ];
  ctx.font = '500 13px monospace';
  lines.forEach((parts, i) => {
    const y = 66 + i * 22;
    ctx.fillStyle = 'rgba(148,163,200,0.35)';
    ctx.fillText(String(i + 1).padStart(2, '0'), 124, y);
    let x = 164;
    parts.forEach((p) => {
      ctx.fillStyle = /^(import|const|function|return)$/.test(p)
        ? '#9B5CFF'
        : /^(createWorkspace|enterWorld|camera\.flyThrough|reveal|connect)$/.test(p)
          ? '#00C8FF'
          : /'/.test(p)
            ? '#7ef7c0'
            : '#dbe4ff';
      ctx.fillText(p, x, y);
      x += ctx.measureText(p).width;
    });
  });

  // minimap accent
  ctx.strokeStyle = 'rgba(155,92,255,0.4)';
  ctx.strokeRect(600, 350, 150, 62);
  return toTexture(c);
}

export function terminalScreenTexture(): THREE.CanvasTexture {
  // Complementary uplink telemetry — the readable contact card lives once in the HUD.
  const [c, ctx] = makeCanvas(768, 432);
  ctx.fillStyle = '#060917';
  ctx.fillRect(0, 0, 768, 432);
  ctx.fillStyle = '#0b1126';
  ctx.fillRect(0, 0, 768, 36);
  ctx.fillStyle = '#9B5CFF';
  ctx.fillRect(0, 35, 768, 1);
  ctx.font = '700 12px monospace';
  ctx.fillStyle = '#c4b5fd';
  ctx.fillText('SAMRA // UPLINK TELEMETRY', 22, 23);
  ctx.fillStyle = '#7ef7c0';
  ctx.beginPath();
  ctx.arc(726, 18, 5, 0, Math.PI * 2);
  ctx.fill();

  for (let y = 52; y < 432; y += 26) {
    ctx.fillStyle = 'rgba(0,200,255,0.04)';
    ctx.fillRect(0, y, 768, 1);
  }
  for (let x = 40; x < 768; x += 40) {
    ctx.fillStyle = 'rgba(155,92,255,0.03)';
    ctx.fillRect(x, 36, 1, 396);
  }

  // Signal rings
  ctx.strokeStyle = 'rgba(0,200,255,0.32)';
  for (let i = 0; i < 4; i++) {
    ctx.lineWidth = i === 0 ? 2 : 1;
    ctx.beginPath();
    ctx.arc(384, 186, 42 + i * 28, 0, Math.PI * 2);
    ctx.stroke();
  }
  ctx.strokeStyle = '#9B5CFF';
  ctx.lineWidth = 2.5;
  ctx.beginPath();
  for (let x = 40; x < 728; x += 6) {
    const y = 186 + Math.sin(x * 0.045) * 22 + Math.sin(x * 0.11) * 8;
    if (x === 40) ctx.moveTo(x, y);
    else ctx.lineTo(x, y);
  }
  ctx.stroke();

  // Spectrum bars
  for (let i = 0; i < 44; i++) {
    const h = 18 + Math.abs(Math.sin(i * 0.7)) * 56;
    ctx.fillStyle = i % 3 === 0 ? 'rgba(0,200,255,0.65)' : 'rgba(155,92,255,0.55)';
    ctx.fillRect(44 + i * 15.5, 386 - h, 9, h);
  }

  ctx.font = '600 12px monospace';
  ctx.fillStyle = '#7ef7c0';
  ctx.fillText('> handshake: established', 44, 92);
  ctx.fillStyle = '#c4b5fd';
  ctx.fillText('> channel: encrypted  ·  latency: 12ms', 44, 114);
  ctx.fillStyle = '#00C8FF';
  ctx.fillText('> status: online  ·  node: dev-studio/2026', 44, 136);
  return toTexture(c);
}

export function holoTexture(title: string, accent: string, mode: 'bars' | 'wave' | 'about' = 'bars'): THREE.CanvasTexture {
  const [c, ctx] = makeCanvas(512, 320);
  ctx.clearRect(0, 0, 512, 320);
  ctx.fillStyle = 'rgba(10,14,36,0.52)';
  ctx.fillRect(0, 0, 512, 320);
  ctx.strokeStyle = accent;
  ctx.lineWidth = 2;
  ctx.strokeRect(3, 3, 506, 314);
  ctx.fillStyle = accent;
  ctx.globalAlpha = 0.16;
  ctx.fillRect(4, 4, 504, 38);
  ctx.globalAlpha = 1;
  ctx.font = '700 15px monospace';
  ctx.fillText(title, 20, 29);
  ctx.strokeStyle = 'rgba(148,180,255,0.14)';
  ctx.lineWidth = 1;
  for (let y = 62; y < 310; y += 28) {
    ctx.beginPath();
    ctx.moveTo(16, y);
    ctx.lineTo(496, y);
    ctx.stroke();
  }
  if (mode === 'wave') {
    ctx.strokeStyle = accent;
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    for (let x = 20; x < 492; x += 6) {
      const y = 165 + Math.sin(x * 0.035) * 34 + Math.sin(x * 0.09) * 14;
      if (x === 20) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    }
    ctx.stroke();
  } else if (mode === 'about') {
    ctx.font = '700 22px "Space Grotesk", sans-serif';
    ctx.fillStyle = '#F4F4FF';
    ctx.fillText('Samra Khalid', 24, 96);
    ctx.font = '500 13px Poppins, sans-serif';
    ctx.fillStyle = '#a9b8e8';
    ctx.fillText('Computer Science student & creative builder', 24, 124);
    ctx.fillText('Web Development · Software Engineering', 24, 148);
    [['16', 'TECHNOLOGIES'], ['03', 'PROJECTS'], ['∞', 'CURIOSITY']].forEach(([n, l], i) => {
      const x = 24 + i * 156;
      ctx.fillStyle = accent;
      ctx.font = '700 30px "Space Grotesk", sans-serif';
      ctx.fillText(n, x, 222);
      ctx.fillStyle = '#94a3c8';
      ctx.font = '600 10px monospace';
      ctx.fillText(l, x, 242);
    });
    ctx.fillStyle = 'rgba(0,200,255,0.35)';
    ctx.fillRect(24, 266, 464, 1);
    ctx.fillStyle = '#7dd3fc';
    ctx.font = '500 12px monospace';
    ctx.fillText('const samra = { mindset: "Learn · Build · Repeat" };', 24, 292);
  } else {
    for (let i = 0; i < 7; i++) {
      const y = 72 + i * 32;
      ctx.fillStyle = 'rgba(160,190,255,0.25)';
      ctx.fillRect(24, y, 70 + (i % 3) * 20, 8);
      ctx.fillStyle = i % 2 ? accent : 'rgba(0,200,255,0.65)';
      ctx.fillRect(130, y, 90 + ((i * 53) % 220), 8);
    }
  }
  return toTexture(c);
}

export function projectPanelTexture(index: string, title: string, sub: string, accent: string): THREE.CanvasTexture {
  const [c, ctx] = makeCanvas(512, 340);
  ctx.clearRect(0, 0, 512, 340);
  const bg = ctx.createLinearGradient(0, 0, 512, 340);
  bg.addColorStop(0, 'rgba(20,26,66,0.9)');
  bg.addColorStop(1, 'rgba(8,11,28,0.92)');
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, 512, 340);
  ctx.strokeStyle = accent;
  ctx.lineWidth = 3;
  ctx.globalAlpha = 0.75;
  ctx.strokeRect(4, 4, 504, 332);
  ctx.globalAlpha = 1;
  ctx.fillStyle = accent;
  ctx.font = '700 12px monospace';
  ctx.fillText(`PROJECT // ${sub}`, 24, 36);
  ctx.font = '700 30px "Space Grotesk", sans-serif';
  ctx.fillStyle = '#F4F4FF';
  ctx.fillText(title.slice(0, 22), 24, 92);
  // mini UI preview
  ctx.fillStyle = 'rgba(10,14,34,0.85)';
  ctx.fillRect(24, 120, 464, 170);
  ctx.strokeStyle = 'rgba(148,180,255,0.25)';
  ctx.strokeRect(24, 120, 464, 170);
  for (let i = 0; i < 3; i++) {
    const g = ctx.createLinearGradient(0, 270, 0, 140 + i * 18);
    g.addColorStop(0, i === 1 ? accent : 'rgba(0,200,255,0.55)');
    g.addColorStop(1, 'rgba(155,92,255,0.08)');
    ctx.fillStyle = g;
    ctx.fillRect(48 + i * 140, 145 + i * 14, 112, 125 - i * 14);
  }
  ctx.fillStyle = accent;
  ctx.font = '700 12px monospace';
  ctx.fillText(`0${index} / VIEW PROJECT  ↗`, 24, 318);
  return toTexture(c);
}

export function glyphTexture(ch: string, color: string): THREE.CanvasTexture {
  const [c, ctx] = makeCanvas(64, 64);
  ctx.clearRect(0, 0, 64, 64);
  ctx.font = '700 44px monospace';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillStyle = color;
  ctx.shadowColor = color;
  ctx.shadowBlur = 12;
  ctx.fillText(ch, 32, 32);
  return toTexture(c);
}

export function codeRainTexture(): THREE.CanvasTexture {
  const [c, ctx] = makeCanvas(512, 512);
  ctx.clearRect(0, 0, 512, 512);
  const chars = '01{}[]<>/=;';
  ctx.font = '500 13px monospace';
  for (let col = 0; col < 26; col++) {
    for (let row = 0; row < 30; row++) {
      const n = Math.sin(col * 41.7 + row * 19.3) * 43758.5;
      const r = n - Math.floor(n);
      if (r > 0.55) {
        ctx.fillStyle = r > 0.9 ? 'rgba(0,200,255,0.65)' : 'rgba(155,92,255,0.38)';
        ctx.fillText(chars[(col + row) % chars.length], 12 + col * 19, 16 + row * 17);
      }
    }
  }
  return toTexture(c);
}

export function neonSignTexture(text: string): THREE.CanvasTexture {
  const [c, ctx] = makeCanvas(1024, 192);
  ctx.clearRect(0, 0, 1024, 192);
  ctx.font = '700 58px "Space Grotesk", sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.shadowColor = '#9B5CFF';
  ctx.shadowBlur = 28;
  ctx.fillStyle = '#c4a6ff';
  ctx.fillText(text, 512, 96);
  ctx.shadowBlur = 8;
  ctx.fillStyle = '#F4F4FF';
  ctx.fillText(text, 512, 96);
  return toTexture(c);
}
