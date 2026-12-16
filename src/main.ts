import * as THREE from 'three';
import { NATIONS, type NationPavilion } from './data/nations';
import { playInstrumentSound } from './audio/synthEngine';
import {
  buildGrandColonnade,
  buildNationalRoom,
  createMuseumMaterials,
  type DoorEntry,
  type VitrineEntry
} from './scene/pavilionHall';
import { setupWebXRRig } from './scene/xrRig';
import { renderLandingPortal } from './ui/webPortal';

const app = document.getElementById('app')!;
app.innerHTML = `
  <div id="portal-wrapper"></div>
  <div id="museum-wrapper" style="display:none; position:fixed; inset:0; z-index:100; background:#100a0e; font-family:'Barlow Condensed',sans-serif;">
    <div id="vr-fade" style="position:absolute; inset:0; background:#0f090e; opacity:0; pointer-events:none; z-index:15; transition:opacity .35s ease;"></div>

    <!-- Top Museum HUD -->
    <div style="position:absolute; left:0; right:0; top:0; display:flex; justify-content:space-between; align-items:center; gap:12px; padding:18px 28px; background:linear-gradient(180deg,rgba(12,8,12,.9),transparent); color:#f5efe9; z-index:10; pointer-events:none; flex-wrap:wrap;">
      <b id="vr-loc" style="letter-spacing:.15em; text-transform:uppercase; font-size:15px;">KABARAK UNIVERSITY × UNIVERSITY OF VENDA · AFRICAN MUSICOLOGY VIRTUAL MUSEUM</b>
      <div style="display:flex; gap:10px; align-items:center; pointer-events:auto; flex-wrap:wrap;">
        <div style="position:relative;">
          <input id="hud-country-search" list="nations-datalist" type="search" placeholder="Jump to country (54)..." autocomplete="off" style="width:210px; padding:9px 14px; border-radius:999px; border:1px solid rgba(243,216,152,.45); background:rgba(20,12,18,.82); color:#f5efe9; font-family:'Source Serif 4',serif; font-size:13.5px; outline:none;" />
          <datalist id="nations-datalist">
            ${NATIONS.map((n) => `<option value="${String(n.id).padStart(2, '0')}. ${n.name}">${n.region}</option>`).join('')}
          </datalist>
        </div>

        <button id="vr-back-hall" type="button" style="display:none; padding:10px 20px; border-radius:999px; border:1px solid rgba(255,248,226,.7); background:linear-gradient(135deg,#f5c656,#cca052); color:#140c10; font-family:inherit; font-weight:700; font-size:13px; letter-spacing:.15em; text-transform:uppercase; cursor:pointer;">Return to Main Hall [R]</button>
        <button id="vrdir-btn" type="button" style="padding:10px 20px; border-radius:999px; border:1px solid rgba(243,216,152,.4); background:rgba(20,12,18,.75); color:#f5efe9; font-family:inherit; font-weight:600; font-size:13px; letter-spacing:.15em; text-transform:uppercase; cursor:pointer;">54 Nations [M]</button>
        <button id="exit-3d-btn" type="button" style="padding:10px 20px; border-radius:999px; border:1px solid rgba(243,216,152,.4); background:rgba(20,12,18,.75); color:#f5efe9; font-family:inherit; font-weight:600; font-size:13px; letter-spacing:.15em; text-transform:uppercase; cursor:pointer;">Exit Hall [Esc]</button>
      </div>
    </div>

    <!-- Center Reticle -->
    <div style="position:absolute; left:50%; top:50%; width:6px; height:6px; margin:-3px; border-radius:50%; background:rgba(223,181,88,.88); box-shadow:0 0 8px #000; pointer-events:none; z-index:8;"></div>

    <!-- Bottom Vitrine / Door Card -->
    <div id="vrinfo" style="position:absolute; left:50%; bottom:34px; transform:translateX(-50%); width:min(680px,92vw); border-radius:24px; background:rgba(20,12,18,.9); backdrop-filter:blur(18px); border:1px solid rgba(223,181,88,.55); padding:22px 30px; opacity:0; transition:.3s; pointer-events:none; color:#f5efe9; z-index:10; box-shadow:0 24px 54px rgba(0,0,0,.8);">
      <h4 id="vri-t" style="font-size:28px; letter-spacing:.05em; text-transform:uppercase; color:#f3d898; margin:0 0 6px;"></h4>
      <p id="vri-p" style="font-family:'Source Serif 4',Georgia,serif; font-size:16.5px; line-height:1.5; color:#ebe3e6; margin:0;"></p>
      <div style="display:flex; align-items:center; justify-content:space-between; gap:14px; flex-wrap:wrap; margin-top:12px;">
        <small id="vri-s" style="font-size:13px; letter-spacing:.18em; text-transform:uppercase; color:#62AE50; font-weight:600;"></small>
        <div style="display:flex; gap:10px;">
          <button id="vri-enter" type="button" style="display:none; padding:8px 18px; border-radius:999px; border:none; background:#DFB558; color:#140c10; font-family:inherit; font-weight:700; font-size:12.5px; letter-spacing:.14em; text-transform:uppercase; cursor:pointer;">Enter Room [E / Left-Click]</button>
          <button id="vri-audio" type="button" style="display:none; padding:8px 18px; border-radius:999px; border:1px solid rgba(223,181,88,.5); background:rgba(45,18,22,.7); color:#f3d898; font-family:inherit; font-weight:600; font-size:12.5px; letter-spacing:.14em; text-transform:uppercase; cursor:pointer;">🔊 Play Sound [P]</button>
        </div>
      </div>
    </div>

    <!-- 54-Nations Quick-Jump Directory Drawer -->
    <aside id="vr-dir" style="display:none; position:absolute; top:76px; right:28px; width:min(350px,calc(100vw - 32px)); max-height:calc(100vh - 110px); border-radius:24px; overflow:hidden; background:rgba(18,12,20,.95); backdrop-filter:blur(20px); border:1px solid rgba(223,181,88,.5); z-index:12; flex-direction:column; box-shadow:0 24px 60px rgba(0,0,0,.85);">
      <div style="padding:16px 20px; border-bottom:1px solid rgba(223,181,88,.24); display:flex; justify-content:space-between; align-items:center;">
        <b style="font-size:15px; letter-spacing:.2em; text-transform:uppercase; color:#f3d898;">54 National Rooms</b>
        <button id="vrdir-close" type="button" style="padding:5px 14px; border-radius:999px; border:1px solid rgba(223,181,88,.4); background:transparent; color:#f5efe9; font-family:inherit; font-size:11px; letter-spacing:.14em; text-transform:uppercase; cursor:pointer;">Close</button>
      </div>
      <input id="vrdir-search" type="search" placeholder="Filter by country or region..." style="width:100%; background:rgba(255,255,255,.06); border:0; border-bottom:1px solid rgba(223,181,88,.24); padding:12px 20px; color:#f5efe9; font-family:'Source Serif 4',serif; font-size:15px; outline:none;" />
      <div id="vrdir-list" style="overflow-y:auto; padding:8px 0;"></div>
    </aside>

    <main id="canvas-stage" style="width:100vw; height:100vh; position:relative; overflow:hidden;"></main>
  </div>
`;

const portalWrapper = document.getElementById('portal-wrapper')!;
const museumWrapper = document.getElementById('museum-wrapper')!;
const stage = document.getElementById('canvas-stage')!;
const fadeEl = document.getElementById('vr-fade')!;
const infoBox = document.getElementById('vrinfo')!;
const vriTitle = document.getElementById('vri-t')!;
const vriDesc = document.getElementById('vri-p')!;
const vriSub = document.getElementById('vri-s')!;
const vriAudioBtn = document.getElementById('vri-audio') as HTMLButtonElement;
const vriEnterBtn = document.getElementById('vri-enter') as HTMLButtonElement;
const dirDrawer = document.getElementById('vr-dir') as HTMLElement;
const dirSearch = document.getElementById('vrdir-search') as HTMLInputElement;
const hudSearch = document.getElementById('hud-country-search') as HTMLInputElement;
const dirList = document.getElementById('vrdir-list')!;
const backHallBtn = document.getElementById('vr-back-hall') as HTMLButtonElement;
const locTitle = document.getElementById('vr-loc')!;

const scene = new THREE.Scene();
scene.background = new THREE.Color(0x140e18);
scene.fog = new THREE.FogExp2(0x160f1a, 0.0115);

const camera = new THREE.PerspectiveCamera(62, window.innerWidth / window.innerHeight, 0.1, 160);
const renderer = new THREE.WebGLRenderer({ antialias: true, powerPreference: 'high-performance' });
renderer.setSize(window.innerWidth, window.innerHeight);
renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
renderer.outputColorSpace = THREE.SRGBColorSpace;
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure = 1.06;
stage.appendChild(renderer.domElement);

scene.add(new THREE.AmbientLight(0xffe9cf, 0.55));
scene.add(new THREE.HemisphereLight(0xffdfb8, 0x422214, 0.72));

const { playerRig } = setupWebXRRig(renderer, scene, camera, stage);
const mats = createMuseumMaterials();
const { hallGroup, doors, hallVitrines, spinningMeshes, HX, HZ } = buildGrandColonnade(scene, mats);

let mode: 'hall' | 'room' = 'hall';
let activeNationIdx = -1;
let activeRoom: { roomGroup: THREE.Group; vitrines: VitrineEntry[]; RX: number; RZ: number } | null = null;
let currentVitrine: VitrineEntry | null = null;
let nearDoor: DoorEntry | null = null;

let px = 0;
let pz = 51;
let yaw = 0;
let pitch = 0;

function isDrawerOpen(): boolean {
  return dirDrawer.style.display === 'flex';
}

function setDrawerOpen(open: boolean): void {
  dirDrawer.style.display = open ? 'flex' : 'none';
  if (open) {
    dirSearch.focus();
  } else {
    dirSearch.blur();
    hudSearch.blur();
  }
}

function enterNationRoom(nation: NationPavilion): void {
  setDrawerOpen(false);
  fadeEl.style.opacity = '1';
  setTimeout(() => {
    hallGroup.visible = false;
    if (activeRoom) scene.remove(activeRoom.roomGroup);
    activeRoom = buildNationalRoom(scene, mats, nation);
    activeNationIdx = nation.id - 1;
    mode = 'room';
    px = 0;
    pz = activeRoom.RZ - 2.2;
    yaw = 0;
    pitch = -0.02;
    locTitle.textContent = `REPUBLIC OF ${nation.name.toUpperCase()} — NATIONAL EXHIBITION ROOM (${nation.region.toUpperCase()})`;
    backHallBtn.style.display = 'inline-block';
    setTimeout(() => (fadeEl.style.opacity = '0'), 120);
  }, 320);
}

function returnToMainHall(): void {
  if (mode !== 'room') return;
  setDrawerOpen(false);
  fadeEl.style.opacity = '1';
  setTimeout(() => {
    if (activeRoom) {
      scene.remove(activeRoom.roomGroup);
      activeRoom = null;
    }
    hallGroup.visible = true;
    mode = 'hall';
    if (activeNationIdx >= 0 && doors[activeNationIdx]) {
      const wp = doors[activeNationIdx];
      px = wp.standX;
      pz = wp.standZ;
      yaw = wp.yaw;
      pitch = 0;
    }
    locTitle.textContent = 'KABARAK UNIVERSITY × UNIVERSITY OF VENDA · AFRICAN MUSICOLOGY VIRTUAL MUSEUM';
    backHallBtn.style.display = 'none';
    setTimeout(() => (fadeEl.style.opacity = '0'), 120);
  }, 320);
}

function open3DPavilion(targetNationId?: number): void {
  portalWrapper.style.display = 'none';
  museumWrapper.style.display = 'block';
  setDrawerOpen(false);
  hudSearch.value = '';
  camera.aspect = window.innerWidth / window.innerHeight;
  camera.updateProjectionMatrix();
  renderer.setSize(window.innerWidth, window.innerHeight);

  if (mode === 'room') {
    if (activeRoom) scene.remove(activeRoom.roomGroup);
    activeRoom = null;
    hallGroup.visible = true;
    mode = 'hall';
    backHallBtn.style.display = 'none';
    locTitle.textContent = 'KABARAK UNIVERSITY × UNIVERSITY OF VENDA · AFRICAN MUSICOLOGY VIRTUAL MUSEUM';
  }

  if (targetNationId) {
    const wp = doors.find((d) => d.nation.id === targetNationId);
    if (wp) {
      px = wp.standX;
      pz = wp.standZ;
      yaw = wp.yaw;
      pitch = 0;
      return;
    }
  }
  px = 0;
  pz = 51;
  yaw = 0;
  pitch = 0;
}

function exit3DPavilion(): void {
  setDrawerOpen(false);
  museumWrapper.style.display = 'none';
  portalWrapper.style.display = 'block';
}

function renderDirectory(filter = ''): void {
  dirList.innerHTML = '';
  const q = filter.toLowerCase().trim();
  doors.forEach((d) => {
    if (q && !d.nation.name.toLowerCase().includes(q) && !d.nation.region.toLowerCase().includes(q)) return;
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.style.cssText = 'all:unset; box-sizing:border-box; display:flex; justify-content:space-between; align-items:center; width:100%; padding:11px 20px; cursor:pointer; font-size:16px; letter-spacing:.05em; text-transform:uppercase; color:#f5efe9; border-bottom:1px solid rgba(223,181,88,.12);';
    btn.innerHTML = `<b>${String(d.nation.id).padStart(2, '0')}. ${d.nation.name}</b><span style="font-size:11px; letter-spacing:.14em; color:#b9b2bc;">${d.nation.region}</span>`;
    btn.onclick = () => {
      setDrawerOpen(false);
      open3DPavilion(d.nation.id);
    };
    dirList.appendChild(btn);
  });
}
renderDirectory();
dirSearch.oninput = () => renderDirectory(dirSearch.value);

function jumpFromHudSearch(): void {
  const raw = hudSearch.value.trim().toLowerCase();
  if (!raw) return;
  const match = NATIONS.find(
    (n) =>
      `${String(n.id).padStart(2, '0')}. ${n.name}`.toLowerCase() === raw ||
      n.name.toLowerCase() === raw ||
      n.name.toLowerCase().startsWith(raw)
  );
  if (match) {
    hudSearch.value = '';
    hudSearch.blur();
    open3DPavilion(match.id);
  }
}
hudSearch.addEventListener('change', jumpFromHudSearch);
hudSearch.addEventListener('keydown', (e) => {
  if (e.key === 'Enter') {
    e.preventDefault();
    jumpFromHudSearch();
  }
});

document.getElementById('vrdir-btn')!.onclick = (e) => {
  (e.currentTarget as HTMLButtonElement).blur();
  setDrawerOpen(!isDrawerOpen());
};
document.getElementById('vrdir-close')!.onclick = () => setDrawerOpen(false);
backHallBtn.onclick = (e) => {
  (e.currentTarget as HTMLButtonElement).blur();
  returnToMainHall();
};
document.getElementById('exit-3d-btn')!.onclick = (e) => {
  (e.currentTarget as HTMLButtonElement).blur();
  exit3DPavilion();
};

vriEnterBtn.onclick = (e) => {
  (e.currentTarget as HTMLButtonElement).blur();
  if (nearDoor) enterNationRoom(nearDoor.nation);
};
vriAudioBtn.onclick = (e) => {
  (e.currentTarget as HTMLButtonElement).blur();
  if (currentVitrine?.sound) {
    playInstrumentSound(currentVitrine.sound, currentVitrine.seedIndex);
  }
};

renderLandingPortal(portalWrapper, open3DPavilion);

// Mouse drag look + Left-Click on Door to enter room
let dragging = false;
let downX = 0;
let downY = 0;
const raycaster = new THREE.Raycaster();
const pointerNDC = new THREE.Vector2();

renderer.domElement.addEventListener('mousedown', (e) => {
  if (e.button !== 0) return;
  if (document.activeElement instanceof HTMLElement) document.activeElement.blur();
  dragging = true;
  downX = e.clientX;
  downY = e.clientY;
});

window.addEventListener('mouseup', (e) => {
  if (e.button !== 0) return;
  const moveDist = Math.hypot(e.clientX - downX, e.clientY - downY);
  const wasClick = dragging && moveDist < 6;
  dragging = false;

  if (!wasClick || museumWrapper.style.display === 'none' || mode !== 'hall' || isDrawerOpen()) return;

  const rect = renderer.domElement.getBoundingClientRect();
  pointerNDC.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
  pointerNDC.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;
  raycaster.setFromCamera(pointerNDC, camera);

  const doorTargets = doors.map((d) => d.doorMesh);
  const hits = raycaster.intersectObjects(doorTargets, true);
  if (hits.length > 0 && hits[0].distance < 7.5) {
    const clickedId = hits[0].object.userData?.nationId;
    const target = doors.find((d) => d.nation.id === clickedId);
    if (target) {
      enterNationRoom(target.nation);
      return;
    }
  }

  if (nearDoor) {
    enterNationRoom(nearDoor.nation);
  }
});

window.addEventListener('mousemove', (e) => {
  if (!dragging || museumWrapper.style.display === 'none') return;
  yaw -= e.movementX * 0.0025;
  pitch = Math.max(-1.05, Math.min(1.05, pitch - e.movementY * 0.0025));
});

const keys: Record<string, boolean> = {};
window.addEventListener('keydown', (e) => {
  if (museumWrapper.style.display === 'none') return;

  if (e.key === 'Escape') {
    e.preventDefault();
    if (isDrawerOpen()) {
      setDrawerOpen(false);
    } else if (document.activeElement === hudSearch) {
      hudSearch.blur();
    } else {
      exit3DPavilion();
    }
    return;
  }

  if (document.activeElement === dirSearch || document.activeElement === hudSearch) return;

  const k = e.key.toLowerCase();
  keys[k] = true;

  if (k === 'm') {
    e.preventDefault();
    setDrawerOpen(!isDrawerOpen());
  }
  if (k === 'e' && mode === 'hall' && nearDoor) {
    e.preventDefault();
    enterNationRoom(nearDoor.nation);
  }
  if (k === 'r' && mode === 'room') {
    e.preventDefault();
    returnToMainHall();
  }
  if (k === 'p' && currentVitrine?.sound) {
    e.preventDefault();
    playInstrumentSound(currentVitrine.sound, currentVitrine.seedIndex);
  }
});
window.addEventListener('keyup', (e) => {
  keys[e.key.toLowerCase()] = false;
});
window.addEventListener('blur', () => {
  Object.keys(keys).forEach((k) => (keys[k] = false));
});

window.addEventListener('resize', () => {
  camera.aspect = window.innerWidth / window.innerHeight;
  camera.updateProjectionMatrix();
  renderer.setSize(window.innerWidth, window.innerHeight);
});

const clock = new THREE.Clock();
renderer.setAnimationLoop(() => {
  if (museumWrapper.style.display === 'none') return;
  const dt = Math.min(clock.getDelta(), 0.05);
  const speed = (keys['shift'] ? 7.5 : 4.2) * dt;

  const forward = (keys['w'] || keys['arrowup'] ? 1 : 0) - (keys['s'] || keys['arrowdown'] ? 1 : 0);
  const strafe = (keys['d'] ? 1 : 0) - (keys['a'] ? 1 : 0);
  if (keys['arrowleft']) yaw += 1.6 * dt;
  if (keys['arrowright']) yaw -= 1.6 * dt;

  const limX = (mode === 'hall' ? HX : activeRoom!.RX) - 1.25;
  const limZ = (mode === 'hall' ? HZ : activeRoom!.RZ) - 1.65;

  px = Math.max(-limX, Math.min(limX, px + (-Math.sin(yaw) * forward + Math.cos(yaw) * strafe) * speed));
  pz = Math.max(-limZ, Math.min(limZ, pz + (-Math.cos(yaw) * forward - Math.sin(yaw) * strafe) * speed));

  if (!renderer.xr.isPresenting) {
    playerRig.position.set(0, 0, 0);
    camera.position.set(px, 1.72, pz);
    camera.rotation.set(pitch, yaw, 0, 'YXZ');
  } else {
    playerRig.position.set(px, 0, pz);
  }

  if (mode === 'hall') {
    spinningMeshes.forEach((m, i) => (m.rotation.y += dt * 0.4 * (i % 2 ? -1 : 1)));

    let closestDoor: DoorEntry | null = null;
    let closestDoorDist = 2.95;
    for (const d of doors) {
      const dist = Math.hypot(px - d.triggerX, pz - d.triggerZ);
      const targetAngle = dist < 2.95 ? 1.42 : 0;
      d.angle += (targetAngle - d.angle) * Math.min(1, dt * 6.5);
      d.pivot.rotation.y = d.angle;
      if (dist < closestDoorDist) {
        closestDoorDist = dist;
        closestDoor = d;
      }
    }
    nearDoor = closestDoor;

    let closestVitrine: VitrineEntry | null = null;
    let closestVDist = 3.2;
    for (const v of hallVitrines) {
      const dist = Math.hypot(px - v.x, pz - v.z);
      if (dist < v.radius && dist < closestVDist) {
        closestVDist = dist;
        closestVitrine = v;
      }
    }
    currentVitrine = closestVitrine;

    if (closestDoor) {
      vriTitle.textContent = `Republic of ${closestDoor.nation.name} — Room ${String(closestDoor.nation.id).padStart(2, '0')}`;
      vriDesc.textContent = `Features 5 distinct instruments: ${closestDoor.nation.instruments.map((i) => i.name).join(', ')}.`;
      vriSub.textContent = 'Door Open · Press [E] or Left-Click Door to Enter';
      vriEnterBtn.style.display = 'inline-block';
      vriAudioBtn.style.display = 'none';
      infoBox.style.opacity = '1';
      infoBox.style.pointerEvents = 'auto';
    } else if (closestVitrine) {
      vriTitle.textContent = closestVitrine.title;
      vriDesc.textContent = closestVitrine.subtitle;
      vriSub.textContent = closestVitrine.badge;
      vriEnterBtn.style.display = 'none';
      vriAudioBtn.style.display = closestVitrine.sound ? 'inline-block' : 'none';
      infoBox.style.opacity = '1';
      infoBox.style.pointerEvents = 'auto';
    } else {
      infoBox.style.opacity = '0';
      infoBox.style.pointerEvents = 'none';
    }
  } else if (activeRoom) {
    nearDoor = null;
    let closestVitrine: VitrineEntry | null = null;
    let closestVDist = 3.0;
    for (const v of activeRoom.vitrines) {
      if (v.mesh) v.mesh.rotation.y += dt * 0.42;
      const dist = Math.hypot(px - v.x, pz - v.z);
      if (dist < v.radius && dist < closestVDist) {
        closestVDist = dist;
        closestVitrine = v;
      }
    }
    currentVitrine = closestVitrine;

    if (closestVitrine) {
      vriTitle.textContent = closestVitrine.title;
      vriDesc.textContent = closestVitrine.subtitle;
      vriSub.textContent = closestVitrine.badge;
      vriEnterBtn.style.display = 'none';
      vriAudioBtn.style.display = 'inline-block';
      infoBox.style.opacity = '1';
      infoBox.style.pointerEvents = 'auto';
    } else {
      infoBox.style.opacity = '0';
      infoBox.style.pointerEvents = 'none';
    }
  }

  renderer.render(scene, camera);
});