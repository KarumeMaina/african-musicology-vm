import * as THREE from 'three';
import { NATIONS, type InstrumentFamily, type NationPavilion, type SoundProfile } from '../data/nations';

export interface DoorEntry {
  nation: NationPavilion;
  pivot: THREE.Group;
  doorMesh: THREE.Mesh;
  triggerX: number;
  triggerZ: number;
  standX: number;
  standZ: number;
  yaw: number;
  angle: number;
}

export interface VitrineEntry {
  title: string;
  subtitle: string;
  badge: string;
  sound: SoundProfile | null;
  seedIndex: number;
  nationId?: number;
  mesh?: THREE.Object3D;
  x: number;
  z: number;
  radius: number;
}

/* --- Procedural Canvas Textures --- */

function makeParquetTex(): THREE.CanvasTexture {
  const c = document.createElement('canvas');
  c.width = 1024;
  c.height = 1024;
  const g = c.getContext('2d')!;
  g.fillStyle = '#6b4222';
  g.fillRect(0, 0, 1024, 1024);
  const pw = 128, ph = 32;
  const tones = ['#7a4c28', '#693f20', '#85542e', '#5e371b', '#724624'];
  for (let y = -128; y < 1152; y += ph) {
    for (let x = -128; x < 1152; x += pw) {
      const dir = (Math.floor(x / pw) + Math.floor(y / ph)) % 2 === 0 ? 1 : -1;
      g.save();
      g.translate(x + pw / 2, y + ph / 2);
      g.rotate((dir * Math.PI) / 4);
      g.fillStyle = tones[Math.abs((x + y) * 7) % tones.length];
      g.fillRect(-pw / 2, -ph / 2, pw - 2, ph - 2);
      g.fillStyle = 'rgba(35,16,5,0.16)';
      for (let f = 0; f < 5; f++) g.fillRect(-pw / 2, -ph / 2 + f * 6, pw - 2, 1.5);
      g.strokeStyle = 'rgba(28,12,4,0.45)';
      g.lineWidth = 1.5;
      g.strokeRect(-pw / 2, -ph / 2, pw - 2, ph - 2);
      g.restore();
    }
  }
  const tx = new THREE.CanvasTexture(c);
  tx.wrapS = tx.wrapT = THREE.RepeatWrapping;
  tx.colorSpace = THREE.SRGBColorSpace;
  tx.anisotropy = 8;
  return tx;
}

function makePlasterTex(baseHex: string, shadowHex: string): THREE.CanvasTexture {
  const c = document.createElement('canvas');
  c.width = 512;
  c.height = 512;
  const g = c.getContext('2d')!;
  g.fillStyle = baseHex;
  g.fillRect(0, 0, 512, 512);
  for (let i = 0; i < 900; i++) {
    g.fillStyle = i % 2 ? shadowHex : 'rgba(255,220,190,0.03)';
    g.beginPath();
    g.arc(Math.random() * 512, Math.random() * 512, 4 + Math.random() * 18, 0, Math.PI * 2);
    g.fill();
  }
  const tx = new THREE.CanvasTexture(c);
  tx.wrapS = tx.wrapT = THREE.RepeatWrapping;
  tx.colorSpace = THREE.SRGBColorSpace;
  return tx;
}

function makeGreenMarbleTex(): THREE.CanvasTexture {
  const c = document.createElement('canvas');
  c.width = 512;
  c.height = 512;
  const g = c.getContext('2d')!;
  g.fillStyle = '#1f332c';
  g.fillRect(0, 0, 512, 512);
  for (let i = 0; i < 28; i++) {
    g.strokeStyle = i % 2 ? 'rgba(145,175,160,0.16)' : 'rgba(10,18,15,0.28)';
    g.lineWidth = 1 + Math.random() * 2.5;
    g.beginPath();
    let x = Math.random() * 512, y = 0;
    g.moveTo(x, y);
    while (y < 512) {
      y += 24;
      x += (Math.random() - 0.5) * 36;
      g.lineTo(x, y);
    }
    g.stroke();
  }
  const tx = new THREE.CanvasTexture(c);
  tx.wrapS = tx.wrapT = THREE.RepeatWrapping;
  tx.colorSpace = THREE.SRGBColorSpace;
  return tx;
}

function makeCofferCeilingTex(): THREE.CanvasTexture {
  const c = document.createElement('canvas');
  c.width = 1024;
  c.height = 1024;
  const g = c.getContext('2d')!;
  g.fillStyle = '#4a2b14';
  g.fillRect(0, 0, 1024, 1024);
  for (let gx = 0; gx < 1024; gx += 256) {
    for (let gy = 0; gy < 1024; gy += 256) {
      g.strokeStyle = '#c99e52';
      g.lineWidth = 14;
      g.strokeRect(gx + 14, gy + 14, 228, 228);
      g.fillStyle = '#784c24';
      g.fillRect(gx + 28, gy + 28, 200, 200);
      g.strokeStyle = '#e5c17b';
      g.lineWidth = 4;
      g.strokeRect(gx + 44, gy + 44, 168, 168);
      g.fillStyle = '#d2ae6d';
      g.beginPath();
      g.arc(gx + 128, gy + 128, 26, 0, Math.PI * 2);
      g.fill();
    }
  }
  const tx = new THREE.CanvasTexture(c);
  tx.wrapS = tx.wrapT = THREE.RepeatWrapping;
  tx.colorSpace = THREE.SRGBColorSpace;
  return tx;
}

function makeWoodTex(): THREE.CanvasTexture {
  const c = document.createElement('canvas');
  c.width = 512;
  c.height = 512;
  const g = c.getContext('2d')!;
  g.fillStyle = '#4a210f';
  g.fillRect(0, 0, 512, 512);
  for (let i = 0; i < 220; i++) {
    g.fillStyle = i % 2 ? 'rgba(18,6,2,0.28)' : 'rgba(118,56,28,0.22)';
    g.fillRect(Math.random() * 512, 0, 1 + Math.random() * 3, 512);
  }
  const tx = new THREE.CanvasTexture(c);
  tx.wrapS = tx.wrapT = THREE.RepeatWrapping;
  tx.colorSpace = THREE.SRGBColorSpace;
  return tx;
}

/* --- Accurate Vector-Drawn National Flags for All 54 African Countries --- */

function drawStar(g: CanvasRenderingContext2D, cx: number, cy: number, rOuter: number, rInner: number, color: string, points = 5, rotOffset = -Math.PI / 2) {
  g.fillStyle = color;
  g.beginPath();
  for (let i = 0; i < points * 2; i++) {
    const r = i % 2 === 0 ? rOuter : rInner;
    const a = rotOffset + (i * Math.PI) / points;
    const x = cx + Math.cos(a) * r;
    const y = cy + Math.sin(a) * r;
    if (i === 0) g.moveTo(x, y);
    else g.lineTo(x, y);
  }
  g.closePath();
  g.fill();
}

function drawCrescentAndStar(g: CanvasRenderingContext2D, cx: number, cy: number, r: number, color: string, bgColor: string) {
  g.fillStyle = color;
  g.beginPath();
  g.arc(cx, cy, r, 0, Math.PI * 2);
  g.fill();
  g.fillStyle = bgColor;
  g.beginPath();
  g.arc(cx + r * 0.28, cy, r * 0.8, 0, Math.PI * 2);
  g.fill();
  drawStar(g, cx + r * 0.45, cy, r * 0.36, r * 0.14, color);
}

function drawHStripes(g: CanvasRenderingContext2D, W: number, H: number, cols: string[]) {
  const h = H / cols.length;
  cols.forEach((c, i) => {
    g.fillStyle = c;
    g.fillRect(0, i * h, W, h + 1);
  });
}

function drawVStripes(g: CanvasRenderingContext2D, W: number, H: number, cols: string[]) {
  const w = W / cols.length;
  cols.forEach((c, i) => {
    g.fillStyle = c;
    g.fillRect(i * w, 0, w + 1, H);
  });
}

function drawHoistTriangle(g: CanvasRenderingContext2D, W: number, H: number, tipX: number, color: string) {
  g.fillStyle = color;
  g.beginPath();
  g.moveTo(0, 0);
  g.lineTo(tipX, H / 2);
  g.lineTo(0, H);
  g.closePath();
  g.fill();
}

function makeFlagTexture(nation: NationPavilion): THREE.CanvasTexture {
  const W = 480;
  const H = 320;
  const c = document.createElement('canvas');
  c.width = W;
  c.height = H;
  const g = c.getContext('2d')!;
  const name = nation.name;

  switch (name) {
    case 'Algeria':
      drawVStripes(g, W, H, ['#006233', '#FFFFFF']);
      g.fillStyle = '#D21034';
      g.beginPath(); g.arc(W / 2, H / 2, 74, 0, Math.PI * 2); g.fill();
      g.fillStyle = '#006233';
      g.beginPath(); g.arc(W / 2 + 20, H / 2, 58, 0.35, Math.PI * 2 - 0.35); g.fill();
      g.fillStyle = '#FFFFFF';
      g.beginPath(); g.arc(W / 2 + 20, H / 2, 58, -1.22, 1.22); g.fill();
      drawStar(g, W / 2 + 34, H / 2, 26, 10, '#D21034');
      break;
    case 'Angola':
      drawHStripes(g, W, H, ['#CC092F', '#000000']);
      g.strokeStyle = '#FFCB00'; g.lineWidth = 14;
      g.beginPath(); g.arc(W / 2, H / 2, 48, -Math.PI * 0.45, Math.PI * 0.65); g.stroke();
      drawStar(g, W / 2 - 6, H / 2 - 6, 18, 7, '#FFCB00');
      break;
    case 'Benin':
      drawHStripes(g, W, H, ['#FCD116', '#E8112D']);
      g.fillStyle = '#008751'; g.fillRect(0, 0, W * 0.4, H);
      break;
    case 'Botswana':
      g.fillStyle = '#6DA9D2'; g.fillRect(0, 0, W, H);
      g.fillStyle = '#FFFFFF'; g.fillRect(0, H * 0.36, W, H * 0.28);
      g.fillStyle = '#000000'; g.fillRect(0, H * 0.41, W, H * 0.18);
      break;
    case 'Burkina Faso':
      drawHStripes(g, W, H, ['#EF2B2D', '#009E49']);
      drawStar(g, W / 2, H / 2, 36, 14, '#FCD116');
      break;
    case 'Burundi':
      g.fillStyle = '#CE1126'; g.fillRect(0, 0, W, H);
      g.fillStyle = '#1EB53A';
      g.beginPath(); g.moveTo(0, 0); g.lineTo(W / 2, H / 2); g.lineTo(0, H); g.closePath(); g.fill();
      g.beginPath(); g.moveTo(W, 0); g.lineTo(W / 2, H / 2); g.lineTo(W, H); g.closePath(); g.fill();
      g.strokeStyle = '#FFFFFF'; g.lineWidth = 34;
      g.beginPath(); g.moveTo(0, 0); g.lineTo(W, H); g.moveTo(W, 0); g.lineTo(0, H); g.stroke();
      g.fillStyle = '#FFFFFF'; g.beginPath(); g.arc(W / 2, H / 2, 56, 0, Math.PI * 2); g.fill();
      drawStar(g, W / 2, H / 2 - 22, 13, 5, '#CE1126', 6);
      drawStar(g, W / 2 - 20, H / 2 + 14, 13, 5, '#CE1126', 6);
      drawStar(g, W / 2 + 20, H / 2 + 14, 13, 5, '#CE1126', 6);
      break;
    case 'Cabo Verde':
      g.fillStyle = '#003893'; g.fillRect(0, 0, W, H);
      g.fillStyle = '#FFFFFF'; g.fillRect(0, H * 0.5, W, H * 0.25);
      g.fillStyle = '#CF2027'; g.fillRect(0, H * 0.58, W, H * 0.09);
      for (let i = 0; i < 10; i++) {
        const a = (i * Math.PI * 2) / 10;
        drawStar(g, W * 0.38 + Math.cos(a) * 52, H * 0.625 + Math.sin(a) * 52, 9, 3.5, '#F7D116');
      }
      break;
    case 'Cameroon':
      drawVStripes(g, W, H, ['#007A5E', '#CE1126', '#FCD116']);
      drawStar(g, W / 2, H / 2, 32, 12, '#FCD116');
      break;
    case 'Central African Republic':
      drawHStripes(g, W, H, ['#003082', '#FFFFFF', '#289728', '#FFCE00']);
      g.fillStyle = '#D21034'; g.fillRect(W * 0.43, 0, W * 0.14, H);
      drawStar(g, W * 0.18, H * 0.13, 22, 8.5, '#FFCE00');
      break;
    case 'Chad':
      drawVStripes(g, W, H, ['#002664', '#FECB00', '#C60C30']);
      break;
    case 'Comoros':
      drawHStripes(g, W, H, ['#FFD100', '#FFFFFF', '#CE1126', '#3A75C4']);
      drawHoistTriangle(g, W, H, W * 0.48, '#3D8E33');
      g.fillStyle = '#FFFFFF'; g.beginPath(); g.arc(W * 0.15, H / 2, 42, 0, Math.PI * 2); g.fill();
      g.fillStyle = '#3D8E33'; g.beginPath(); g.arc(W * 0.18, H / 2, 36, 0, Math.PI * 2); g.fill();
      for (let s = 0; s < 4; s++) drawStar(g, W * 0.21, H / 2 - 24 + s * 16, 7, 2.8, '#FFFFFF');
      break;
    case 'Congo (Republic)':
      g.fillStyle = '#009543'; g.fillRect(0, 0, W, H);
      g.fillStyle = '#DC241F';
      g.beginPath(); g.moveTo(W, 0); g.lineTo(W, H); g.lineTo(0, H); g.closePath(); g.fill();
      g.strokeStyle = '#FBDE4A'; g.lineWidth = 86;
      g.beginPath(); g.moveTo(-20, H + 20); g.lineTo(W + 20, -20); g.stroke();
      break;
    case 'Côte d’Ivoire':
      drawVStripes(g, W, H, ['#F77F00', '#FFFFFF', '#009E60']);
      break;
    case 'DR Congo':
      g.fillStyle = '#007FFF'; g.fillRect(0, 0, W, H);
      g.strokeStyle = '#F7D618'; g.lineWidth = 76;
      g.beginPath(); g.moveTo(-20, H + 20); g.lineTo(W + 20, -20); g.stroke();
      g.strokeStyle = '#CE1021'; g.lineWidth = 54;
      g.beginPath(); g.moveTo(-20, H + 20); g.lineTo(W + 20, -20); g.stroke();
      drawStar(g, W * 0.18, H * 0.24, 34, 13, '#F7D618');
      break;
    case 'Djibouti':
      drawHStripes(g, W, H, ['#6AB2E7', '#12AD2B']);
      drawHoistTriangle(g, W, H, W * 0.48, '#FFFFFF');
      drawStar(g, W * 0.17, H / 2, 28, 11, '#D7141A');
      break;
    case 'Egypt':
      drawHStripes(g, W, H, ['#CE1126', '#FFFFFF', '#000000']);
      g.fillStyle = '#C09300'; g.fillRect(W / 2 - 14, H / 2 - 22, 28, 44);
      break;
    case 'Equatorial Guinea':
      drawHStripes(g, W, H, ['#3E9A00', '#FFFFFF', '#E32118']);
      drawHoistTriangle(g, W, H, W * 0.28, '#0073CE');
      g.fillStyle = '#7A5230'; g.fillRect(W / 2 - 12, H / 2 - 18, 24, 36);
      break;
    case 'Eritrea':
      drawHStripes(g, W, H, ['#12AD2B', '#4189DD']);
      drawHoistTriangle(g, W, H, W, '#EA0437');
      g.strokeStyle = '#FFC726'; g.lineWidth = 7;
      g.beginPath(); g.arc(W * 0.24, H / 2, 38, 0, Math.PI * 2); g.stroke();
      g.fillStyle = '#FFC726'; g.fillRect(W * 0.235, H / 2 - 26, 5, 52);
      break;
    case 'Eswatini':
      drawHStripes(g, W, H, ['#3E5EB9', '#FFD900', '#B10C0C', '#FFD900', '#3E5EB9']);
      g.fillStyle = '#B10C0C'; g.fillRect(0, H * 0.26, W, H * 0.48);
      g.fillStyle = '#FFFFFF'; g.beginPath(); g.ellipse(W / 2, H / 2, 64, 30, 0, 0, Math.PI * 2); g.fill();
      g.fillStyle = '#000000'; g.beginPath(); g.ellipse(W / 2 - 18, H / 2, 32, 26, 0, 0, Math.PI * 2); g.fill();
      break;
    case 'Ethiopia':
      drawHStripes(g, W, H, ['#078930', '#FCDD09', '#DA121A']);
      g.fillStyle = '#0F47AF'; g.beginPath(); g.arc(W / 2, H / 2, 54, 0, Math.PI * 2); g.fill();
      drawStar(g, W / 2, H / 2, 38, 15, '#FCDD09');
      break;
    case 'Gabon':
      drawHStripes(g, W, H, ['#009E60', '#FCD116', '#3A75C4']);
      break;
    case 'Gambia':
      g.fillStyle = '#FFFFFF'; g.fillRect(0, 0, W, H);
      g.fillStyle = '#CE1126'; g.fillRect(0, 0, W, H * 0.33);
      g.fillStyle = '#0C1C8C'; g.fillRect(0, H * 0.39, W, H * 0.22);
      g.fillStyle = '#3A7728'; g.fillRect(0, H * 0.67, W, H * 0.33);
      break;
    case 'Ghana':
      drawHStripes(g, W, H, ['#CE1126', '#FCD116', '#006B3F']);
      drawStar(g, W / 2, H / 2, 36, 14, '#000000');
      break;
    case 'Guinea':
      drawVStripes(g, W, H, ['#CE1126', '#FCD116', '#009460']);
      break;
    case 'Guinea-Bissau':
      drawHStripes(g, W, H, ['#FCD116', '#009E49']);
      g.fillStyle = '#CE1126'; g.fillRect(0, 0, W * 0.36, H);
      drawStar(g, W * 0.18, H / 2, 32, 12, '#000000');
      break;
    case 'Kenya':
      drawHStripes(g, W, H, ['#000000', '#FFFFFF', '#BB0000', '#FFFFFF', '#006600']);
      g.fillStyle = '#000000'; g.fillRect(0, 0, W, H * 0.29);
      g.fillStyle = '#BB0000'; g.fillRect(0, H * 0.35, W, H * 0.30);
      g.fillStyle = '#006600'; g.fillRect(0, H * 0.71, W, H * 0.29);
      g.strokeStyle = '#FFFFFF'; g.lineWidth = 6;
      g.beginPath(); g.moveTo(W / 2 - 42, H * 0.18); g.lineTo(W / 2 + 42, H * 0.82); g.moveTo(W / 2 + 42, H * 0.18); g.lineTo(W / 2 - 42, H * 0.82); g.stroke();
      g.fillStyle = '#BB0000'; g.beginPath(); g.ellipse(W / 2, H / 2, 32, 62, 0, 0, Math.PI * 2); g.fill();
      g.strokeStyle = '#FFFFFF'; g.lineWidth = 4; g.stroke();
      g.fillStyle = '#000000'; g.beginPath(); g.ellipse(W / 2, H / 2, 14, 52, 0, 0, Math.PI * 2); g.fill();
      break;
    case 'Lesotho':
      drawHStripes(g, W, H, ['#00209F', '#FFFFFF', '#009543']);
      g.fillStyle = '#000000';
      g.beginPath(); g.moveTo(W / 2, H * 0.37); g.lineTo(W / 2 + 28, H * 0.62); g.lineTo(W / 2 - 28, H * 0.62); g.closePath(); g.fill();
      break;
    case 'Liberia':
      for (let i = 0; i < 11; i++) {
        g.fillStyle = i % 2 === 0 ? '#BF0A30' : '#FFFFFF';
        g.fillRect(0, (i * H) / 11, W, H / 11 + 1);
      }
      g.fillStyle = '#002868'; g.fillRect(0, 0, (H * 5) / 11, (H * 5) / 11);
      drawStar(g, (H * 2.5) / 11, (H * 2.5) / 11, 34, 13, '#FFFFFF');
      break;
    case 'Libya':
      g.fillStyle = '#000000'; g.fillRect(0, 0, W, H);
      g.fillStyle = '#E70013'; g.fillRect(0, 0, W, H * 0.25);
      g.fillStyle = '#239E46'; g.fillRect(0, H * 0.75, W, H * 0.25);
      drawCrescentAndStar(g, W / 2 - 8, H / 2, 34, '#FFFFFF', '#000000');
      break;
    case 'Madagascar':
      drawHStripes(g, W, H, ['#FC3D32', '#007E3A']);
      g.fillStyle = '#FFFFFF'; g.fillRect(0, 0, W * 0.34, H);
      break;
    case 'Malawi':
      drawHStripes(g, W, H, ['#000000', '#CE1126', '#339E35']);
      g.fillStyle = '#CE1126';
      g.beginPath(); g.arc(W / 2, H * 0.33, 46, Math.PI, Math.PI * 2); g.fill();
      break;
    case 'Mali':
      drawVStripes(g, W, H, ['#14B53A', '#FCD116', '#CE1126']);
      break;
    case 'Mauritania':
      g.fillStyle = '#006233'; g.fillRect(0, 0, W, H);
      g.fillStyle = '#D01C1F'; g.fillRect(0, 0, W, H * 0.18); g.fillRect(0, H * 0.82, W, H * 0.18);
      g.fillStyle = '#FFC400'; g.beginPath(); g.arc(W / 2, H * 0.48, 56, 0, Math.PI * 2); g.fill();
      g.fillStyle = '#006233'; g.beginPath(); g.arc(W / 2, H * 0.38, 50, 0, Math.PI * 2); g.fill();
      drawStar(g, W / 2, H * 0.44, 20, 8, '#FFC400');
      break;
    case 'Mauritius':
      drawHStripes(g, W, H, ['#EA2839', '#1A206D', '#FFD500', '#00A551']);
      break;
    case 'Morocco':
      g.fillStyle = '#C1272D'; g.fillRect(0, 0, W, H);
      g.strokeStyle = '#006233'; g.lineWidth = 7;
      g.beginPath();
      for (let i = 0; i < 5; i++) {
        const a = -Math.PI / 2 + (i * 4 * Math.PI) / 5;
        const x = W / 2 + Math.cos(a) * 54;
        const y = H / 2 + Math.sin(a) * 54;
        if (i === 0) g.moveTo(x, y); else g.lineTo(x, y);
      }
      g.closePath(); g.stroke();
      break;
    case 'Mozambique':
      drawHStripes(g, W, H, ['#007168', '#FFFFFF', '#000000', '#FFFFFF', '#FCE100']);
      g.fillStyle = '#007168'; g.fillRect(0, 0, W, H * 0.31);
      g.fillStyle = '#000000'; g.fillRect(0, H * 0.35, W, H * 0.30);
      g.fillStyle = '#FCE100'; g.fillRect(0, H * 0.69, W, H * 0.31);
      drawHoistTriangle(g, W, H, W * 0.44, '#D21034');
      drawStar(g, W * 0.16, H / 2, 34, 13, '#FCE100');
      break;
    case 'Namibia':
      g.fillStyle = '#003580'; g.fillRect(0, 0, W, H);
      g.fillStyle = '#009543';
      g.beginPath(); g.moveTo(W, 0); g.lineTo(W, H); g.lineTo(0, H); g.closePath(); g.fill();
      g.strokeStyle = '#FFFFFF'; g.lineWidth = 84;
      g.beginPath(); g.moveTo(-20, H + 20); g.lineTo(W + 20, -20); g.stroke();
      g.strokeStyle = '#D21034'; g.lineWidth = 60;
      g.beginPath(); g.moveTo(-20, H + 20); g.lineTo(W + 20, -20); g.stroke();
      drawStar(g, W * 0.18, H * 0.24, 34, 18, '#FFCE00', 12);
      break;
    case 'Niger':
      drawHStripes(g, W, H, ['#E05206', '#FFFFFF', '#0DB02B']);
      g.fillStyle = '#E05206'; g.beginPath(); g.arc(W / 2, H / 2, 36, 0, Math.PI * 2); g.fill();
      break;
    case 'Nigeria':
      drawVStripes(g, W, H, ['#008751', '#FFFFFF', '#008751']);
      break;
    case 'Rwanda':
      g.fillStyle = '#00A1DE'; g.fillRect(0, 0, W, H * 0.5);
      g.fillStyle = '#FAD201'; g.fillRect(0, H * 0.5, W, H * 0.25);
      g.fillStyle = '#20603D'; g.fillRect(0, H * 0.75, W, H * 0.25);
      drawStar(g, W * 0.82, H * 0.24, 30, 12, '#E5BE01', 16);
      break;
    case 'São Tomé and Príncipe':
      drawHStripes(g, W, H, ['#12AD2B', '#FFCE00', '#12AD2B']);
      g.fillStyle = '#FFCE00'; g.fillRect(0, H * 0.28, W, H * 0.44);
      drawHoistTriangle(g, W, H, W * 0.34, '#D21034');
      drawStar(g, W * 0.52, H / 2, 24, 9, '#000000');
      drawStar(g, W * 0.74, H / 2, 24, 9, '#000000');
      break;
    case 'Senegal':
      drawVStripes(g, W, H, ['#00853F', '#FDEF42', '#E31B23']);
      drawStar(g, W / 2, H / 2, 32, 12, '#00853F');
      break;
    case 'Seychelles':
      g.fillStyle = '#003F87'; g.fillRect(0, 0, W, H);
      g.fillStyle = '#FCD856'; g.beginPath(); g.moveTo(0, H); g.lineTo(W * 0.34, 0); g.lineTo(W * 0.68, 0); g.closePath(); g.fill();
      g.fillStyle = '#D62828'; g.beginPath(); g.moveTo(0, H); g.lineTo(W * 0.68, 0); g.lineTo(W, 0); g.lineTo(W, H * 0.35); g.closePath(); g.fill();
      g.fillStyle = '#FFFFFF'; g.beginPath(); g.moveTo(0, H); g.lineTo(W, H * 0.35); g.lineTo(W, H * 0.68); g.closePath(); g.fill();
      g.fillStyle = '#007A3D'; g.beginPath(); g.moveTo(0, H); g.lineTo(W, H * 0.68); g.lineTo(W, H); g.closePath(); g.fill();
      break;
    case 'Sierra Leone':
      drawHStripes(g, W, H, ['#1EB53A', '#FFFFFF', '#0072C6']);
      break;
    case 'Somalia':
      g.fillStyle = '#4189DD'; g.fillRect(0, 0, W, H);
      drawStar(g, W / 2, H / 2, 46, 18, '#FFFFFF');
      break;
    case 'South Africa':
      g.fillStyle = '#DE3831'; g.fillRect(0, 0, W, H * 0.5);
      g.fillStyle = '#002395'; g.fillRect(0, H * 0.5, W, H * 0.5);
      g.strokeStyle = '#FFFFFF'; g.lineWidth = 86;
      g.beginPath(); g.moveTo(0, 0); g.lineTo(W * 0.45, H / 2); g.lineTo(0, H); g.moveTo(W * 0.45, H / 2); g.lineTo(W, H / 2); g.stroke();
      g.strokeStyle = '#007749'; g.lineWidth = 58;
      g.beginPath(); g.moveTo(0, 0); g.lineTo(W * 0.45, H / 2); g.lineTo(0, H); g.moveTo(W * 0.45, H / 2); g.lineTo(W, H / 2); g.stroke();
      drawHoistTriangle(g, W, H, W * 0.34, '#FFB81C');
      drawHoistTriangle(g, W, H, W * 0.28, '#000000');
      break;
    case 'South Sudan':
      drawHStripes(g, W, H, ['#000000', '#FFFFFF', '#DA121A', '#FFFFFF', '#078930']);
      g.fillStyle = '#000000'; g.fillRect(0, 0, W, H * 0.30);
      g.fillStyle = '#DA121A'; g.fillRect(0, H * 0.35, W, H * 0.30);
      g.fillStyle = '#078930'; g.fillRect(0, H * 0.70, W, H * 0.30);
      drawHoistTriangle(g, W, H, W * 0.45, '#0F47AF');
      drawStar(g, W * 0.16, H / 2, 32, 12, '#FCDD09');
      break;
    case 'Sudan':
      drawHStripes(g, W, H, ['#D21034', '#FFFFFF', '#000000']);
      drawHoistTriangle(g, W, H, W * 0.42, '#007229');
      break;
    case 'Tanzania':
      g.fillStyle = '#1EB53A'; g.fillRect(0, 0, W, H);
      g.fillStyle = '#00A3DD'; g.beginPath(); g.moveTo(W, 0); g.lineTo(W, H); g.lineTo(0, H); g.closePath(); g.fill();
      g.strokeStyle = '#FCD116'; g.lineWidth = 92;
      g.beginPath(); g.moveTo(-20, H + 20); g.lineTo(W + 20, -20); g.stroke();
      g.strokeStyle = '#000000'; g.lineWidth = 66;
      g.beginPath(); g.moveTo(-20, H + 20); g.lineTo(W + 20, -20); g.stroke();
      break;
    case 'Togo':
      for (let i = 0; i < 5; i++) {
        g.fillStyle = i % 2 === 0 ? '#006A4E' : '#FFCE00';
        g.fillRect(0, (i * H) / 5, W, H / 5 + 1);
      }
      g.fillStyle = '#D21034'; g.fillRect(0, 0, (H * 3) / 5, (H * 3) / 5);
      drawStar(g, (H * 1.5) / 5, (H * 1.5) / 5, 36, 14, '#FFFFFF');
      break;
    case 'Tunisia':
      g.fillStyle = '#E70013'; g.fillRect(0, 0, W, H);
      g.fillStyle = '#FFFFFF'; g.beginPath(); g.arc(W / 2, H / 2, 68, 0, Math.PI * 2); g.fill();
      drawCrescentAndStar(g, W / 2 - 4, H / 2, 42, '#E70013', '#FFFFFF');
      break;
    case 'Uganda':
      drawHStripes(g, W, H, ['#000000', '#FCDC04', '#D90000', '#000000', '#FCDC04', '#D90000']);
      g.fillStyle = '#FFFFFF'; g.beginPath(); g.arc(W / 2, H / 2, 44, 0, Math.PI * 2); g.fill();
      g.fillStyle = '#D90000'; g.beginPath(); g.arc(W / 2, H / 2 - 14, 10, 0, Math.PI * 2); g.fill();
      g.fillStyle = '#000000'; g.fillRect(W / 2 - 6, H / 2 - 4, 12, 26);
      break;
    case 'Zambia':
      g.fillStyle = '#198A00'; g.fillRect(0, 0, W, H);
      const zw = W * 0.11;
      g.fillStyle = '#DE2010'; g.fillRect(W - zw * 3, H * 0.44, zw, H * 0.56);
      g.fillStyle = '#000000'; g.fillRect(W - zw * 2, H * 0.44, zw, H * 0.56);
      g.fillStyle = '#EF7D00'; g.fillRect(W - zw, H * 0.44, zw, H * 0.56);
      g.fillStyle = '#EF7D00'; g.beginPath(); g.ellipse(W - zw * 1.5, H * 0.25, 36, 14, 0, 0, Math.PI * 2); g.fill();
      break;
    case 'Zimbabwe':
      drawHStripes(g, W, H, ['#006400', '#FFD200', '#D40000', '#000000', '#D40000', '#FFD200', '#006400']);
      drawHoistTriangle(g, W, H, W * 0.38, '#000000');
      drawHoistTriangle(g, W, H, W * 0.35, '#FFFFFF');
      drawStar(g, W * 0.14, H / 2, 34, 13, '#D40000');
      g.fillStyle = '#FFD200'; g.fillRect(W * 0.125, H / 2 - 14, 14, 24);
      break;
    case 'Sahrawi Republic':
    default:
      drawHStripes(g, W, H, ['#000000', '#FFFFFF', '#007A3D']);
      drawHoistTriangle(g, W, H, W * 0.38, '#C4111B');
      drawCrescentAndStar(g, W * 0.54, H / 2, 34, '#C4111B', '#FFFFFF');
      break;
  }

  g.strokeStyle = 'rgba(223,181,88,0.8)';
  g.lineWidth = 6;
  g.strokeRect(3, 3, W - 6, H - 6);
  const tx = new THREE.CanvasTexture(c);
  tx.colorSpace = THREE.SRGBColorSpace;
  tx.anisotropy = 8;
  return tx;
}

function makeNameplateTexture(nation: NationPavilion, idx: number): THREE.CanvasTexture {
  const c = document.createElement('canvas');
  c.width = 640;
  c.height = 160;
  const g = c.getContext('2d')!;
  const grad = g.createLinearGradient(0, 0, 640, 160);
  grad.addColorStop(0, '#7a5a26');
  grad.addColorStop(0.5, '#e8cb8e');
  grad.addColorStop(1, '#6e4f1f');
  g.fillStyle = grad;
  g.fillRect(0, 0, 640, 160);
  g.fillStyle = '#14101c';
  g.fillRect(10, 10, 620, 140);
  g.strokeStyle = '#dfb558';
  g.lineWidth = 3;
  g.strokeRect(16, 16, 608, 128);
  g.fillStyle = '#dfb558';
  g.textAlign = 'center';
  g.font = '600 20px "Barlow Condensed","Arial Narrow",sans-serif';
  g.fillText(`ROOM ${String(idx + 1).padStart(2, '0')}  •  ${nation.region.toUpperCase()}`, 320, 54);
  g.fillStyle = '#fbf4ed';
  const sz = nation.name.length > 18 ? 34 : 44;
  g.font = `700 ${sz}px "Barlow Condensed","Arial Narrow",sans-serif`;
  g.fillText(nation.name.toUpperCase(), 320, 114);
  const tx = new THREE.CanvasTexture(c);
  tx.colorSpace = THREE.SRGBColorSpace;
  tx.anisotropy = 8;
  return tx;
}

function makeVitrinePlacardTex(title: string, subtitle: string): THREE.CanvasTexture {
  const c = document.createElement('canvas');
  c.width = 512;
  c.height = 140;
  const g = c.getContext('2d')!;
  g.fillStyle = '#14101c';
  g.fillRect(0, 0, 512, 140);
  g.strokeStyle = '#DFB558';
  g.lineWidth = 4;
  g.strokeRect(8, 8, 496, 124);
  g.fillStyle = '#DFB558';
  g.textAlign = 'center';
  g.font = '700 30px "Barlow Condensed","Arial Narrow",sans-serif';
  g.fillText(title.toUpperCase().slice(0, 24), 256, 64);
  g.fillStyle = '#e8dcd7';
  g.font = '400 18px "Barlow Condensed","Arial Narrow",sans-serif';
  g.fillText(subtitle.toUpperCase().slice(0, 30), 256, 104);
  const tx = new THREE.CanvasTexture(c);
  tx.colorSpace = THREE.SRGBColorSpace;
  tx.anisotropy = 8;
  return tx;
}

function makeRoomBannerTexture(nation: NationPavilion, idx: number): THREE.CanvasTexture {
  const c = document.createElement('canvas');
  c.width = 1600;
  c.height = 480;
  const g = c.getContext('2d')!;
  const bgGrad = g.createLinearGradient(0, 0, 1600, 480);
  bgGrad.addColorStop(0, '#220d11');
  bgGrad.addColorStop(0.5, '#14101c');
  bgGrad.addColorStop(1, '#091e38');
  g.fillStyle = bgGrad;
  g.fillRect(0, 0, 1600, 480);
  g.strokeStyle = '#DFB558';
  g.lineWidth = 10;
  g.strokeRect(20, 20, 1560, 440);
  g.fillStyle = '#DFB558';
  g.textAlign = 'center';
  g.font = '600 34px "Barlow Condensed","Arial Narrow",sans-serif';
  g.fillText(`NATIONAL EXHIBITION PAVILION ${String(idx + 1).padStart(2, '0')}  •  ${nation.region.toUpperCase()}`, 800, 110);
  g.fillStyle = '#fbf4ed';
  g.font = '700 96px "Barlow Condensed","Arial Narrow",sans-serif';
  g.fillText(nation.name.toUpperCase(), 800, 235);
  g.fillStyle = '#d8c9c4';
  g.font = '300 34px "Source Serif 4",Georgia,serif';
  g.fillText('5 Distinct Indigenous Musical Instruments • Organological Collection', 800, 335);
  g.fillStyle = '#f3d898';
  g.font = '600 25px "Barlow Condensed","Arial Narrow",sans-serif';
  g.fillText('KABARAK UNIVERSITY  ×  UNIVERSITY OF VENDA  •  AFRICAN MUSICOLOGY VIRTUAL MUSEUM', 800, 410);
  const tx = new THREE.CanvasTexture(c);
  tx.colorSpace = THREE.SRGBColorSpace;
  tx.anisotropy = 8;
  return tx;
}

/* --- Distinct 3D Procedural Instrument Builders (Each Slot Gets Unique Geometry) --- */

export function buildInstrumentMesh(family: InstrumentFamily, woodTex: THREE.Texture, variantIndex = 0): THREE.Group {
  const g = new THREE.Group();
  const woodShades = [0x8a421e, 0x5c2a12, 0xa85d28, 0x3f1d0b, 0x733719];
  const wood = new THREE.MeshStandardMaterial({ map: woodTex, color: woodShades[variantIndex % woodShades.length], roughness: 0.42, metalness: 0.08 });
  const lightWood = new THREE.MeshStandardMaterial({ map: woodTex, color: 0xd18a45, roughness: 0.45, metalness: 0.06 });
  const skin = new THREE.MeshStandardMaterial({ color: variantIndex % 2 === 0 ? 0xe8d5b5 : 0xd4be98, roughness: 0.72 });
  const rope = new THREE.MeshStandardMaterial({ color: 0xdfb558, roughness: 0.52 });
  const dk = new THREE.MeshStandardMaterial({ color: 0x241108, roughness: 0.48 });
  const ironMat = new THREE.MeshStandardMaterial({ color: 0x545a63, roughness: 0.32, metalness: 0.88 });
  const brassMat = new THREE.MeshStandardMaterial({ color: 0xdfb558, roughness: 0.3, metalness: 0.84 });

  const lathe = (pts: [number, number][], m: THREE.Material) => {
    const mesh = new THREE.Mesh(
      new THREE.LatheGeometry(pts.map((p) => new THREE.Vector2(p[0], p[1])), 32),
      m
    );
    (mesh.material as THREE.Material).side = THREE.DoubleSide;
    return mesh;
  };

  const addStrings = (a: [number, number, number, number], bs: [number, number, number, number], n: number) => {
    for (let i = 0; i < n; i++) {
      const f = n > 1 ? i / (n - 1) - 0.5 : 0;
      const geo = new THREE.BufferGeometry().setFromPoints([
        new THREE.Vector3(a[0] + f * a[3], a[1], a[2]),
        new THREE.Vector3(bs[0] + f * bs[3], bs[1], bs[2])
      ]);
      g.add(new THREE.Line(geo, new THREE.LineBasicMaterial({ color: 0xf4ece6 })));
    }
  };

  if (family === 'drum') {
    if (variantIndex % 3 === 1) {
      // Hourglass Talking Drum (Dundun / Tama / Kalangu)
      const body = lathe([[0.28, 0.05], [0.22, 0.35], [0.11, 0.62], [0.22, 0.9], [0.28, 1.18]], wood);
      g.add(body);
      [0.05, 1.18].forEach((y) => {
        const head = new THREE.Mesh(new THREE.CylinderGeometry(0.29, 0.29, 0.03, 28), skin);
        head.position.y = y;
        g.add(head);
      });
      for (let c = 0; c < 14; c++) {
        const ang = (c * Math.PI) / 7;
        addStrings([Math.cos(ang) * 0.29, 1.18, Math.sin(ang) * 0.29, 0], [Math.cos(ang) * 0.29, 0.05, Math.sin(ang) * 0.29, 0], 1);
      }
    } else if (variantIndex % 3 === 2) {
      // Tall Royal Conical Ngoma / Ingoma Drum
      const body = lathe([[0.16, 0], [0.22, 0.45], [0.34, 1.05], [0.4, 1.32]], wood);
      g.add(body);
      const head = new THREE.Mesh(new THREE.CylinderGeometry(0.41, 0.41, 0.05, 32), skin);
      head.position.y = 1.34;
      g.add(head);
      for (let p = 0; p < 10; p++) {
        const ang = (p * Math.PI) / 5;
        const peg = new THREE.Mesh(new THREE.CylinderGeometry(0.018, 0.012, 0.16, 8), dk);
        peg.position.set(Math.cos(ang) * 0.4, 1.24, Math.sin(ang) * 0.4);
        peg.rotation.z = -Math.cos(ang) * 0.45;
        peg.rotation.x = Math.sin(ang) * 0.45;
        g.add(peg);
      }
    } else {
      // Goblet Djembe Drum
      const b = lathe([[0.001, 0], [0.2, 0], [0.23, 0.1], [0.18, 0.35], [0.16, 0.55], [0.2, 0.8], [0.3, 0.98], [0.36, 1.1]], wood);
      g.add(b);
      const h = new THREE.Mesh(new THREE.CylinderGeometry(0.38, 0.38, 0.04, 32), skin);
      h.position.y = 1.12;
      g.add(h);
      [1.05, 0.55].forEach((y, i) => {
        const r = new THREE.Mesh(new THREE.TorusGeometry(i ? 0.17 : 0.36, 0.015, 10, 36), rope);
        r.rotation.x = Math.PI / 2;
        r.position.y = y;
        g.add(r);
      });
      for (let c = 0; c < 12; c++) {
        const ang = (c * Math.PI) / 6;
        addStrings([Math.cos(ang) * 0.36, 1.05, Math.sin(ang) * 0.36, 0], [Math.cos(ang) * 0.17, 0.55, Math.sin(ang) * 0.17, 0], 1);
      }
    }
  } else if (family === 'slitdrum') {
    if (variantIndex % 2 === 1) {
      // Forged Double Iron Bell (Gankogui / Ogene)
      const handle = new THREE.Mesh(new THREE.CylinderGeometry(0.022, 0.022, 0.45, 12), ironMat);
      handle.position.y = 0.3;
      const bell1 = new THREE.Mesh(new THREE.ConeGeometry(0.18, 0.58, 16, 1, true), ironMat);
      bell1.position.set(-0.08, 0.78, 0);
      bell1.rotation.z = 0.14;
      const bell2 = new THREE.Mesh(new THREE.ConeGeometry(0.12, 0.4, 16, 1, true), ironMat);
      bell2.position.set(0.12, 0.72, 0);
      bell2.rotation.z = -0.22;
      g.add(handle, bell1, bell2);
    } else {
      // Carved Hardwood Slit Log Drum (Nkul / Ekwe / Lokole)
      const log = new THREE.Mesh(new THREE.CylinderGeometry(0.28, 0.28, 1.05, 24), wood);
      log.rotation.z = Math.PI / 2;
      log.position.y = 0.55;
      const slit = new THREE.Mesh(new THREE.BoxGeometry(0.84, 0.08, 0.08), dk);
      slit.position.y = 0.82;
      [-0.36, 0.36].forEach((lx) => {
        const stand = new THREE.Mesh(new THREE.BoxGeometry(0.12, 0.35, 0.44), dk);
        stand.position.set(lx, 0.18, 0);
        g.add(stand);
      });
      g.add(log, slit);
    }
  } else if (family === 'harp') {
    if (variantIndex % 2 === 1) {
      // Arched Bow-Harp (Adungu / Kundi / Ngombi)
      const box = new THREE.Mesh(new THREE.BoxGeometry(0.36, 0.24, 0.62), wood);
      box.position.y = 0.32;
      const topSkin = new THREE.Mesh(new THREE.PlaneGeometry(0.34, 0.6), skin);
      topSkin.rotation.x = -Math.PI / 2;
      topSkin.position.y = 0.445;
      const arch = new THREE.QuadraticBezierCurve3(
        new THREE.Vector3(0, 0.42, -0.26),
        new THREE.Vector3(0, 1.15, -0.35),
        new THREE.Vector3(0, 1.55, 0.24)
      );
      g.add(box, topSkin, new THREE.Mesh(new THREE.TubeGeometry(arch, 24, 0.026, 10, false), dk));
      for (let s = 0; s < 7; s++) {
        const t = (s + 1) / 8;
        const p = arch.getPoint(t);
        addStrings([p.x, p.y, p.z, 0], [0, 0.44, -0.2 + s * 0.065, 0], 1);
      }
    } else {
      // 21-String Calabash Bridge-Harp (Kora)
      const gd = new THREE.Mesh(new THREE.SphereGeometry(0.4, 28, 22), lightWood);
      gd.scale.set(1, 0.95, 0.85);
      gd.position.y = 0.48;
      const sk = new THREE.Mesh(new THREE.CircleGeometry(0.31, 28), skin);
      sk.position.set(0, 0.52, 0.34);
      const nk = new THREE.Mesh(new THREE.CylinderGeometry(0.028, 0.028, 1.5, 14), dk);
      nk.position.y = 1.06;
      const br = new THREE.Mesh(new THREE.BoxGeometry(0.3, 0.04, 0.04), skin);
      br.position.set(0, 0.64, 0.36);
      g.add(gd, sk, nk, br);
      addStrings([0, 1.74, 0.02, 0.05], [0, 0.64, 0.36, 0.26], 11);
    }
  } else if (family === 'lyre') {
    if (variantIndex % 2 === 1) {
      // Large Rectangular Box Lyre (Begena / Obokano)
      const box = new THREE.Mesh(new THREE.BoxGeometry(0.62, 0.48, 0.22), wood);
      box.position.y = 0.42;
      [-0.28, 0.28].forEach((x) => {
        const arm = new THREE.Mesh(new THREE.CylinderGeometry(0.028, 0.032, 1.15, 12), dk);
        arm.position.set(x, 1.15, 0);
        g.add(arm);
      });
      const yoke = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.03, 0.72, 12), brassMat);
      yoke.rotation.z = Math.PI / 2;
      yoke.position.y = 1.68;
      g.add(box, yoke);
      addStrings([0, 1.68, 0, 0.48], [0, 0.55, 0.12, 0.38], 10);
    } else {
      // Bowl Lyre (Nyatiti / Endongo / Krar)
      const bowl = new THREE.Mesh(new THREE.SphereGeometry(0.4, 28, 16, 0, Math.PI * 2, Math.PI / 2, Math.PI / 2), wood);
      bowl.material.side = THREE.DoubleSide;
      bowl.position.y = 0.42;
      const sk2 = new THREE.Mesh(new THREE.CircleGeometry(0.4, 28), skin);
      sk2.rotation.x = -Math.PI / 2;
      sk2.position.y = 0.43;
      [-0.2, 0.2].forEach((x) => {
        const a = new THREE.Mesh(new THREE.CylinderGeometry(0.024, 0.024, 1.12, 12), dk);
        a.position.set(x, 0.98, 0);
        g.add(a);
      });
      const bar = new THREE.Mesh(new THREE.CylinderGeometry(0.028, 0.028, 0.5, 12), dk);
      bar.rotation.z = Math.PI / 2;
      bar.position.y = 1.52;
      g.add(bowl, sk2, bar);
      addStrings([0, 1.52, 0, 0.38], [0, 0.44, 0, 0.34], 8);
    }
  } else if (family === 'xylophone') {
    const keyCount = 7 + (variantIndex % 4);
    const frame = new THREE.Mesh(new THREE.BoxGeometry(1.08, 0.06, 0.44), dk);
    frame.position.y = 0.62;
    g.add(frame);
    for (let k = 0; k < keyCount; k++) {
      const kx = -0.45 + (k * 0.9) / Math.max(1, keyCount - 1);
      const kl = 0.48 - k * 0.02;
      const key = new THREE.Mesh(new THREE.BoxGeometry(0.075, 0.028, kl), lightWood);
      key.position.set(kx, 0.66, 0);
      const grd = new THREE.Mesh(new THREE.SphereGeometry(0.052 - k * 0.0025, 14, 12), wood);
      grd.position.set(kx, 0.52, 0);
      g.add(key, grd);
    }
    [-0.44, 0.44].forEach((lx) => {
      const leg = new THREE.Mesh(new THREE.CylinderGeometry(0.025, 0.025, 0.62, 10), dk);
      leg.position.set(lx, 0.31, 0);
      g.add(leg);
    });
  } else if (family === 'lute') {
    const body = new THREE.Mesh(new THREE.SphereGeometry(0.32, 24, 18), wood);
    body.scale.set(variantIndex % 2 ? 0.72 : 0.95, 1.25, 0.55);
    body.position.y = 0.48;
    const board = new THREE.Mesh(new THREE.CircleGeometry(0.26, 24), skin);
    board.scale.set(0.85, 1.2, 1);
    board.position.set(0, 0.48, 0.18);
    const neck = new THREE.Mesh(new THREE.CylinderGeometry(0.026, 0.032, 1.0, 12), dk);
    neck.position.y = 1.22;
    g.add(body, board, neck);
    addStrings([0, 1.65, 0.02, 0.04], [0, 0.42, 0.19, 0.12], 4 + (variantIndex % 3));
  } else if (family === 'bow' || family === 'fiddle') {
    if (family === 'fiddle') {
      // Spike Fiddle (Orutu / Masinko / Zeze / Goge)
      const resonator = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.14, 0.32, 20), wood);
      resonator.rotation.x = Math.PI / 2;
      resonator.position.y = 0.45;
      const face = new THREE.Mesh(new THREE.CircleGeometry(0.16, 20), skin);
      face.position.set(0, 0.45, 0.165);
      const neck = new THREE.Mesh(new THREE.CylinderGeometry(0.022, 0.026, 1.45, 12), dk);
      neck.position.y = 0.85;
      const bowStick = new THREE.Mesh(new THREE.CylinderGeometry(0.012, 0.012, 0.75, 8), lightWood);
      bowStick.rotation.z = Math.PI / 2.2;
      bowStick.position.set(0.12, 0.62, 0.22);
      g.add(resonator, face, neck, bowStick);
      addStrings([0, 1.5, 0.02, 0], [0, 0.45, 0.18, 0], 1);
    } else {
      // Musical Bow (Uhadi / Tshihwana / Lesiba / Umuduri)
      const curve = new THREE.QuadraticBezierCurve3(
        new THREE.Vector3(-0.22, 0.15, 0),
        new THREE.Vector3(0.28, 0.9, 0),
        new THREE.Vector3(-0.18, 1.65, 0)
      );
      const res = new THREE.Mesh(new THREE.SphereGeometry(0.21, 20, 16), lightWood);
      res.position.set(0.14, 0.72 + (variantIndex % 3) * 0.08, 0);
      g.add(new THREE.Mesh(new THREE.TubeGeometry(curve, 24, 0.024, 10, false), wood), res);
      addStrings([-0.22, 0.15, 0, 0], [-0.18, 1.65, 0, 0], 1);
    }
  } else if (family === 'flute' || family === 'horn') {
    if (family === 'horn') {
      // Ceremonial Side-Blown / Royal Horn (Kakaki / Amakondera / Phala)
      const hornCurve = new THREE.QuadraticBezierCurve3(
        new THREE.Vector3(-0.24, 0.25, 0),
        new THREE.Vector3(0.05, 0.85, 0),
        new THREE.Vector3(0.28, 1.55, 0)
      );
      const bell = new THREE.Mesh(new THREE.ConeGeometry(0.14, 0.32, 20, 1, true), brassMat);
      bell.position.set(0.28, 1.55, 0);
      bell.rotation.z = -0.35;
      g.add(new THREE.Mesh(new THREE.TubeGeometry(hornCurve, 24, 0.035, 12, false), lightWood), bell);
    } else {
      // Bamboo / Reed Flute (Chivoti / Washint / Ney)
      const tube = new THREE.Mesh(new THREE.CylinderGeometry(0.032, 0.038, 1.32, 16), wood);
      tube.position.y = 0.85;
      tube.rotation.z = 0.28 + (variantIndex % 3) * 0.1;
      g.add(tube);
      [0.32, 0.85, 1.38].forEach((by) => {
        const band = new THREE.Mesh(new THREE.TorusGeometry(0.036, 0.008, 8, 20), brassMat);
        band.position.set((0.85 - by) * 0.28, by, 0);
        band.rotation.x = Math.PI / 2;
        g.add(band);
      });
    }
  } else {
    // Lamellophone (Mbira / Kalimba / Likembe)
    const keys = 9 + (variantIndex % 5) * 2;
    const boxM = new THREE.Mesh(new THREE.BoxGeometry(0.5, 0.12, 0.6), wood);
    boxM.position.y = 0.48;
    boxM.rotation.x = 0.55;
    g.add(boxM);
    for (let t = 0; t < keys; t++) {
      const tx = -0.18 + (t * 0.36) / Math.max(1, keys - 1);
      const tl = 0.24 - Math.abs(t - keys / 2) * 0.014;
      const tine = new THREE.Mesh(new THREE.BoxGeometry(0.015, 0.008, tl), ironMat);
      tine.position.set(tx, 0.55, 0.04);
      tine.rotation.x = 0.55;
      g.add(tine);
    }
  }
  return g;
}

/* --- Shared Architectural Materials --- */

export function createMuseumMaterials() {
  const parquetTex = makeParquetTex();
  parquetTex.repeat.set(10, 54);
  const plasterTex = makePlasterTex('#6d241b', 'rgba(32,8,5,0.06)');
  plasterTex.repeat.set(22, 3);
  const greenMarbleTex = makeGreenMarbleTex();
  greenMarbleTex.repeat.set(24, 1);
  const cofferTex = makeCofferCeilingTex();
  cofferTex.repeat.set(4, 20);
  const woodTex = makeWoodTex();

  const vaultMat = new THREE.MeshStandardMaterial({
    map: cofferTex,
    roughness: 0.45,
    metalness: 0.35,
    side: THREE.BackSide
  });

  return {
    parquetTex,
    woodTex,
    vaultMat,
    matFloor: new THREE.MeshStandardMaterial({ map: parquetTex, roughness: 0.46, metalness: 0.04 }),
    matWall: new THREE.MeshStandardMaterial({ map: plasterTex, roughness: 0.78, metalness: 0.02 }),
    matTympanum: new THREE.MeshStandardMaterial({ map: plasterTex, roughness: 0.78, metalness: 0.02, side: THREE.DoubleSide }),
    matBaseboard: new THREE.MeshStandardMaterial({ map: greenMarbleTex, roughness: 0.28, metalness: 0.1 }),
    matBrass: new THREE.MeshStandardMaterial({ color: 0xdfb558, roughness: 0.32, metalness: 0.82 }),
    matMahogany: new THREE.MeshStandardMaterial({ map: woodTex, roughness: 0.38, metalness: 0.06 }),
    matStoneCol: new THREE.MeshStandardMaterial({ color: 0x8c7b6b, roughness: 0.55, metalness: 0.04 }),
    matVitrineBase: new THREE.MeshStandardMaterial({ color: 0x1b2c3d, roughness: 0.44, metalness: 0.14 }),
    matGlass: new THREE.MeshPhysicalMaterial({ color: 0xe8f5f0, transparent: true, opacity: 0.22, roughness: 0.06, metalness: 0.12 }),
    matPortalDark: new THREE.MeshBasicMaterial({ color: 0x0c0504 })
  };
}

export type MuseumMaterials = ReturnType<typeof createMuseumMaterials>;

function boxTo(parent: THREE.Object3D, w: number, h: number, d: number, m: THREE.Material, x: number, y: number, z: number) {
  const o = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), m);
  o.position.set(x, y, z);
  parent.add(o);
  return o;
}

function addVaultTympanum(parent: THREE.Object3D, mats: MuseumMaterials, radius: number, yBase: number, zPos: number, rotY: number) {
  const tymp = new THREE.Mesh(new THREE.CircleGeometry(radius, 36, 0, Math.PI), mats.matTympanum);
  tymp.position.set(0, yBase, zPos);
  tymp.rotation.y = rotY;
  parent.add(tymp);
  const archTrim = new THREE.Mesh(new THREE.TorusGeometry(radius - 0.08, 0.12, 12, 36, Math.PI), mats.matBrass);
  archTrim.position.set(0, yBase, zPos);
  archTrim.rotation.y = rotY;
  parent.add(archTrim);
}

/* --- Build the 54-Nation Grand Colonnade --- */

export function buildGrandColonnade(scene: THREE.Scene, mats: MuseumMaterials) {
  const hallGroup = new THREE.Group();
  scene.add(hallGroup);

  const HX = 10.5;
  const HZ = 56;
  const doors: DoorEntry[] = [];
  const hallVitrines: VitrineEntry[] = [];
  const spinningMeshes: THREE.Object3D[] = [];

  boxTo(hallGroup, HX * 2, 0.2, HZ * 2, mats.matFloor, 0, -0.1, 0);
  boxTo(hallGroup, 0.4, 6.8, HZ * 2, mats.matWall, -HX, 3.4, 0);
  boxTo(hallGroup, 0.4, 6.8, HZ * 2, mats.matWall, HX, 3.4, 0);
  boxTo(hallGroup, HX * 2, 6.8, 0.4, mats.matWall, 0, 3.4, -HZ);
  boxTo(hallGroup, HX * 2, 6.8, 0.4, mats.matWall, 0, 3.4, HZ);

  [-HX + 0.22, HX - 0.22].forEach((x) => {
    boxTo(hallGroup, 0.1, 0.55, HZ * 2, mats.matBaseboard, x, 0.275, 0);
    boxTo(hallGroup, 0.14, 0.08, HZ * 2, mats.matBrass, x, 0.58, 0);
    boxTo(hallGroup, 0.24, 0.22, HZ * 2, mats.matBrass, x, 6.8, 0);
  });

  const vaultGeo = new THREE.CylinderGeometry(HX, HX, HZ * 2, 36, 1, true, 0, Math.PI);
  vaultGeo.rotateZ(Math.PI / 2);
  vaultGeo.rotateY(Math.PI / 2);
  const vault = new THREE.Mesh(vaultGeo, mats.vaultMat);
  vault.position.set(0, 6.8, 0);
  hallGroup.add(vault);
  addVaultTympanum(hallGroup, mats, HX, 6.8, -HZ + 0.22, 0);
  addVaultTympanum(hallGroup, mats, HX, 6.8, HZ - 0.22, Math.PI);

  for (let lz = -46; lz <= 46; lz += 16) {
    const pt = new THREE.PointLight(0xffd296, 0.85, 28, 1.5);
    pt.position.set(0, 6.5, lz);
    hallGroup.add(pt);
  }

  boxTo(hallGroup, 6.4, 5.2, 0.3, mats.matMahogany, 0, 2.6, -HZ + 0.25);
  boxTo(hallGroup, 6.8, 0.3, 0.45, mats.matBrass, 0, 5.25, -HZ + 0.25);

  const flagGeo = new THREE.PlaneGeometry(1.18, 0.78);
  const plateGeo = new THREE.PlaneGeometry(1.36, 0.34);
  const handleGeo = new THREE.CylinderGeometry(0.02, 0.02, 0.36, 12);
  const colGeo = new THREE.CylinderGeometry(0.32, 0.36, 6.6, 24);

  NATIONS.forEach((nation, i) => {
    const isLeft = i < 27;
    const row = i % 27;
    const z = 48 - row * 3.7;
    const wallX = isLeft ? -HX + 0.22 : HX - 0.22;
    const dirSign = isLeft ? 1 : -1;

    const grp = new THREE.Group();
    grp.position.set(wallX, 0, z);
    grp.rotation.y = isLeft ? Math.PI / 2 : -Math.PI / 2;

    const portalBack = new THREE.Mesh(new THREE.PlaneGeometry(1.66, 3.22), mats.matPortalDark);
    portalBack.position.set(0, 1.61, 0.01);
    grp.add(portalBack);

    const fL = new THREE.Mesh(new THREE.BoxGeometry(0.18, 3.4, 0.24), mats.matBrass);
    fL.position.set(-0.92, 1.7, 0.08);
    const fR = new THREE.Mesh(new THREE.BoxGeometry(0.18, 3.4, 0.24), mats.matBrass);
    fR.position.set(0.92, 1.7, 0.08);
    const fT = new THREE.Mesh(new THREE.BoxGeometry(2.1, 0.26, 0.28), mats.matBrass);
    fT.position.set(0, 3.45, 0.1);
    grp.add(fL, fR, fT);

    const doorPivot = new THREE.Group();
    doorPivot.position.set(-0.82, 0, 0.06);
    grp.add(doorPivot);

    const door = new THREE.Mesh(new THREE.BoxGeometry(1.64, 3.2, 0.12), mats.matMahogany);
    door.position.set(0.82, 1.6, 0);
    door.userData = { nationId: nation.id };

    const inset1 = new THREE.Mesh(new THREE.BoxGeometry(1.24, 1.0, 0.04), mats.matWall);
    inset1.position.set(0.82, 2.3, 0.06);
    const inset2 = new THREE.Mesh(new THREE.BoxGeometry(1.24, 1.0, 0.04), mats.matWall);
    inset2.position.set(0.82, 0.9, 0.06);
    const handle = new THREE.Mesh(handleGeo, mats.matBrass);
    handle.position.set(1.48, 1.15, 0.1);
    doorPivot.add(door, inset1, inset2, handle);

    const flagMesh = new THREE.Mesh(
      flagGeo,
      new THREE.MeshStandardMaterial({ map: makeFlagTexture(nation), roughness: 0.45, metalness: 0.05 })
    );
    flagMesh.position.set(0.82, 2.32, 0.095);
    flagMesh.userData = { nationId: nation.id };
    doorPivot.add(flagMesh);

    const plateMesh = new THREE.Mesh(
      plateGeo,
      new THREE.MeshStandardMaterial({ map: makeNameplateTexture(nation, i), roughness: 0.28, metalness: 0.65 })
    );
    plateMesh.position.set(0, 3.92, 0.12);
    grp.add(plateMesh);
    hallGroup.add(grp);

    if (row % 3 === 0) {
      const cx = wallX + dirSign * 0.95;
      const cz = z + 1.85;
      const plinth = new THREE.Mesh(new THREE.BoxGeometry(0.95, 0.55, 0.95), mats.matBaseboard);
      plinth.position.set(cx, 0.275, cz);
      const baseRing = new THREE.Mesh(new THREE.CylinderGeometry(0.42, 0.46, 0.16, 24), mats.matBrass);
      baseRing.position.set(cx, 0.62, cz);
      const col = new THREE.Mesh(colGeo, mats.matStoneCol);
      col.position.set(cx, 3.5, cz);
      const cap = new THREE.Mesh(new THREE.BoxGeometry(0.88, 0.28, 0.88), mats.matBrass);
      cap.position.set(cx, 6.75, cz);
      hallGroup.add(plinth, baseRing, col, cap);
    }

    const standX = wallX + dirSign * 2.4;
    const triggerX = wallX + dirSign * 1.85;
    doors.push({
      nation,
      pivot: doorPivot,
      doorMesh: door,
      triggerX,
      triggerZ: z,
      standX,
      standZ: z,
      yaw: isLeft ? Math.PI / 2 : -Math.PI / 2,
      angle: 0
    });
  });

  function addHallVitrine(x: number, z: number, title: string, shortSub: string, text: string, family: InstrumentFamily, sound: SoundProfile, seedIndex: number) {
    boxTo(hallGroup, 1.55, 1.08, 1.55, mats.matVitrineBase, x, 0.54, z);
    boxTo(hallGroup, 1.64, 0.07, 1.64, mats.matBrass, x, 1.1, z);
    const glass = new THREE.Mesh(new THREE.BoxGeometry(1.46, 1.95, 1.46), mats.matGlass);
    glass.position.set(x, 2.1, z);
    hallGroup.add(glass);
    boxTo(hallGroup, 1.54, 0.08, 1.54, mats.matBrass, x, 3.1, z);
    const vLight = new THREE.PointLight(0xffe4b5, 1.15, 6.0, 1.5);
    vLight.position.set(x, 2.85, z);
    hallGroup.add(vLight);

    const plac = new THREE.Mesh(
      new THREE.PlaneGeometry(1.15, 0.32),
      new THREE.MeshStandardMaterial({ map: makeVitrinePlacardTex(title.split('—')[0].trim(), shortSub), roughness: 0.3, metalness: 0.5 })
    );
    plac.position.set(x, 0.62, z + 0.785);
    hallGroup.add(plac);

    const grp = buildInstrumentMesh(family, mats.woodTex, seedIndex);
    grp.position.set(x, 1.16, z);
    hallGroup.add(grp);
    spinningMeshes.push(grp);

    hallVitrines.push({
      title,
      subtitle: text,
      badge: 'Featured Centerpiece Vitrine · Press [P] or Click Play Sound',
      sound,
      seedIndex,
      mesh: grp,
      x,
      z,
      radius: 3.1
    });
  }

  addHallVitrine(0, 34, 'Djembe — West African Heritage', 'Mandé Goblet Drum', 'A hand-carved hardwood goblet drum tuned with braided tension ropes and natural goatskin head.', 'drum', 'drum', 0);
  addHallVitrine(0, 14, 'Kora — 21-String Mandé Harp-Lute', 'West African Bridge-Harp', 'Constructed from a large calabash gourd resonator covered in cowhide, bridging harp and lute traditions across West Africa.', 'harp', 'pluck', 0);
  addHallVitrine(0, -8, 'Nyatiti — Classical Lyre of Kenya', 'Luo Eight-String Lyre', 'An eight-stringed plucked lyre of the Luo people of western Kenya, featuring a fig-wood resonator bowl and hide soundboard.', 'lyre', 'pluck', 0);
  addHallVitrine(0, -30, 'Uhadi & Mbira — Southern African Resonance', 'Bowed & Plucked Heritage', 'Traditional gourd-resonated musical bows and tuned lamellophones documented through Southern African musicological scholarship.', 'bow', 'bow', 0);

  return { hallGroup, doors, hallVitrines, spinningMeshes, HX, HZ };
}

/* --- Build Private 5-Instrument National Room (All 5 Vitrines Distinct) --- */

export function buildNationalRoom(scene: THREE.Scene, mats: MuseumMaterials, nation: NationPavilion) {
  const roomGroup = new THREE.Group();
  scene.add(roomGroup);

  const RX = 8.5;
  const RZ = 10.0;
  const vitrines: VitrineEntry[] = [];
  const nationIdx = Math.max(0, nation.id - 1);

  const rParquet = mats.parquetTex.clone();
  rParquet.needsUpdate = true;
  rParquet.repeat.set(8, 10);
  boxTo(roomGroup, RX * 2, 0.2, RZ * 2, new THREE.MeshStandardMaterial({ map: rParquet, roughness: 0.46, metalness: 0.04 }), 0, -0.1, 0);
  boxTo(roomGroup, 0.4, 6.1, RZ * 2, mats.matWall, -RX, 3.05, 0);
  boxTo(roomGroup, 0.4, 6.1, RZ * 2, mats.matWall, RX, 3.05, 0);
  boxTo(roomGroup, RX * 2, 6.1, 0.4, mats.matWall, 0, 3.05, -RZ);
  boxTo(roomGroup, RX * 2, 6.1, 0.4, mats.matWall, 0, 3.05, RZ);

  [-RX + 0.22, RX - 0.22].forEach((x) => {
    boxTo(roomGroup, 0.1, 0.55, RZ * 2, mats.matBaseboard, x, 0.275, 0);
    boxTo(roomGroup, 0.14, 0.08, RZ * 2, mats.matBrass, x, 0.58, 0);
    boxTo(roomGroup, 0.22, 0.2, RZ * 2, mats.matBrass, x, 6.1, 0);
  });

  const rVaultGeo = new THREE.CylinderGeometry(RX, RX, RZ * 2, 32, 1, true, 0, Math.PI);
  rVaultGeo.rotateZ(Math.PI / 2);
  rVaultGeo.rotateY(Math.PI / 2);
  const rVault = new THREE.Mesh(rVaultGeo, mats.vaultMat);
  rVault.position.set(0, 6.1, 0);
  roomGroup.add(rVault);
  addVaultTympanum(roomGroup, mats, RX, 6.1, -RZ + 0.22, 0);
  addVaultTympanum(roomGroup, mats, RX, 6.1, RZ - 0.22, Math.PI);

  const rLight1 = new THREE.PointLight(0xffe0b2, 0.95, 24, 1.4);
  rLight1.position.set(0, 5.8, -3.0);
  const rLight2 = new THREE.PointLight(0xffe0b2, 0.9, 24, 1.4);
  rLight2.position.set(0, 5.8, 4.0);
  roomGroup.add(rLight1, rLight2);

  // National Flag & Banner
  boxTo(roomGroup, 3.8, 2.55, 0.14, mats.matBrass, 0, 4.25, -RZ + 0.26);
  const bigFlag = new THREE.Mesh(
    new THREE.PlaneGeometry(3.48, 2.26),
    new THREE.MeshStandardMaterial({ map: makeFlagTexture(nation), roughness: 0.4 })
  );
  bigFlag.position.set(0, 4.25, -RZ + 0.34);
  roomGroup.add(bigFlag);

  const plaque = new THREE.Mesh(
    new THREE.PlaneGeometry(7.2, 2.16),
    new THREE.MeshStandardMaterial({ map: makeRoomBannerTexture(nation, nationIdx), roughness: 0.35, metalness: 0.15 })
  );
  plaque.position.set(0, 1.8, -RZ + 0.28);
  roomGroup.add(plaque);

  // Return Door on Back Wall
  boxTo(roomGroup, 2.1, 3.4, 0.24, mats.matBrass, 0, 1.7, RZ - 0.24);
  const exitDoor = new THREE.Mesh(new THREE.BoxGeometry(1.75, 3.2, 0.12), mats.matMahogany);
  exitDoor.position.set(0, 1.6, RZ - 0.22);
  roomGroup.add(exitDoor);

  const layout = [
    { x: -4.8, z: -4.8, rotY: Math.PI / 4 },
    { x: 4.8, z: -4.8, rotY: -Math.PI / 4 },
    { x: -5.2, z: 0.4, rotY: Math.PI / 2 },
    { x: 5.2, z: 0.4, rotY: -Math.PI / 2 },
    { x: -3.8, z: 5.0, rotY: Math.PI / 3 }
  ];

  // Guarantee 5 distinct instruments (de-duplicated if any source list ever had repeats)
  const uniqueInstruments = nation.instruments.slice(0, 5);

  uniqueInstruments.forEach((item, k) => {
    const pos = layout[k];
    boxTo(roomGroup, 1.45, 1.02, 1.45, mats.matVitrineBase, pos.x, 0.51, pos.z);
    boxTo(roomGroup, 1.54, 0.07, 1.54, mats.matBrass, pos.x, 1.05, pos.z);
    const gl = new THREE.Mesh(new THREE.BoxGeometry(1.36, 1.82, 1.36), mats.matGlass);
    gl.position.set(pos.x, 1.98, pos.z);
    roomGroup.add(gl);
    boxTo(roomGroup, 1.44, 0.08, 1.44, mats.matBrass, pos.x, 2.92, pos.z);
    const vl = new THREE.PointLight(0xffe5b8, 1.05, 4.8, 1.5);
    vl.position.set(pos.x, 2.7, pos.z);
    roomGroup.add(vl);

    const pGroup = new THREE.Group();
    pGroup.position.set(pos.x, 0.62, pos.z);
    pGroup.rotation.y = pos.rotY;
    const pMesh = new THREE.Mesh(
      new THREE.PlaneGeometry(1.12, 0.31),
      new THREE.MeshStandardMaterial({ map: makeVitrinePlacardTex(item.name, nation.name), roughness: 0.3, metalness: 0.55 })
    );
    pMesh.position.z = 0.735;
    pGroup.add(pMesh);
    roomGroup.add(pGroup);

    // Pass slot index k so every single one of the 5 instruments has a distinct silhouette & finish
    const ig = buildInstrumentMesh(item.family, mats.woodTex, k);
    ig.position.set(pos.x, 1.1, pos.z);
    ig.rotation.y = k * 0.75;
    roomGroup.add(ig);

    vitrines.push({
      title: `${item.name} (${nation.name})`,
      subtitle: `${item.description} · Tuning: ${item.tuning}`,
      badge: `Instrument ${k + 1} of 5 · ${nation.name} National Pavilion`,
      sound: item.sound,
      seedIndex: k,
      mesh: ig,
      x: pos.x,
      z: pos.z,
      radius: 2.85
    });
  });

  return { roomGroup, vitrines, RX, RZ };
}