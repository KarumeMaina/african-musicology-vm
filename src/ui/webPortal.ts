import { playInstrumentSound } from '../audio/synthEngine';
import type { SoundProfile } from '../data/nations';

function C(name: string, w: number): string {
  return `https://commons.wikimedia.org/wiki/Special:FilePath/${name}?width=${w}`;
}

const IMG = {
  drummers: C('Kwarastatedrummers.jpg', 1400),
  koraBoy: C('Kora_boy_gambia_apr2006.jpg', 1400),
  nyatiti1: C('African_local_music_instrument_-Nyatiti_01.jpg', 1600),
  nyatiti2: C('African_local_music_instrument_-Nyatiti_02.jpg', 1200),
  nyatiti3: C('Nyatiti.jpg', 1600),
  kora2: C('Kora-Player2.jpg', 1400),
  lenke: C('Lenke_djembe_from_Mali.jpeg', 1000),
  carved: C('Richly_carved_djembe.JPG', 1000),
  historic: C('Historical_djembe.jpg', 1200)
};

interface GalleryWing {
  code: string;
  t: string;
  img: keyof typeof IMG;
  sound: SoundProfile;
  soundName: string;
  cap: string;
  prov: string;
  d: string;
}

const ROOMS: GalleryWing[] = [
  { code: 'Wing I · Cat. EA-01', t: 'Musical Heritage of East Africa', img: 'nyatiti1', sound: 'pluck', soundName: 'Nyatiti Bowl Lyre', cap: 'Nyatiti, eight-stringed bowl lyre of the Luo people of western Kenya', prov: 'Region: Lake Victoria Basin & Rift Valley · Organology: Plucked Bowl Lyre', d: 'Documents the plucked lyres, bowed fiddles, and polyrhythmic percussion traditions of East Africa with full provenance, tuning systems, and community attribution.' },
  { code: 'Wing II · Cat. SA-02', t: 'Southern African Indigenous Traditions', img: 'carved', sound: 'bow', soundName: 'Uhadi & Tshihwana Bow', cap: 'Southern & West African carved resonator study', prov: 'Region: Limpopo & Southern Africa · Organology: Musical Bows, Mbira & Timbila', d: 'Highlights Venda, Xhosa, Sotho, and Shona organology—including the tshihwana musical bow, mbila xylophones, and ngoma drums documented through University of Venda scholarship.' },
  { code: 'Wing III · Cat. WA-04', t: 'West African Traditional Instruments', img: 'lenke', sound: 'drum', soundName: 'Mandé Lenke Djembe', cap: 'Lenke hardwood djembe from Mali', prov: 'Region: Mandé Cultural Sphere · Organology: Rope-Tuned Goblet Drum', d: 'Examines master-crafted goblet drums, gourd-resonated balafons, and bridge-harps of West Africa, pairing structural organology with interactive 3D reconstructions.' },
  { code: 'Wing IV · Cat. PR-07', t: 'African Drumming Traditions', img: 'drummers', sound: 'drum', soundName: 'Ceremonial Ngoma Ensemble', cap: 'Ensemble drummers in Kwara State, Nigeria', prov: 'Region: Pan-African · Organology: Membranophones & Slit Idiophones', d: 'Explores royal court drums, hourglass speech-surrogate drums, and ceremonial ensembles organized by regional rhythm timelines and performance contexts.' },
  { code: 'Wing V · Cat. CI-11', t: 'Music and African Cultural Identity', img: 'koraBoy', sound: 'pluck', soundName: '21-String Jali Kora', cap: 'Young kora musician near Banjul, The Gambia', prov: 'Region: Senegambia · Organology: 21-String Calabash Harp-Lute', d: 'Investigates how indigenous song cycles, praise poetry, and apprenticeship lineages sustain communal memory and cultural identity across generations.' },
  { code: 'Wing VI · Cat. OR-19', t: 'Indigenous Music and Oral Traditions', img: 'kora2', sound: 'mallet', soundName: 'Balafon & Oral Lineage', cap: 'Jali Fily Sissokho performing on a 22-string kora', prov: 'Region: Pan-African Consortium · Organology: Griot & Indigenous Knowledge Systems', d: 'Preserves recorded interviews, tuning philosophies, and instrument-making knowledge shared with the informed consent of master artisans across East and Southern Africa.' }
];

export function renderLandingPortal(
  container: HTMLElement,
  onEnter3D: (targetNationId?: number) => void
): void {
  container.innerHTML = `
    <nav class="top" id="nav" aria-label="Main">
      <div class="wrap nav-in">
        <a class="brand" href="#top">
          <div class="crest-pair">
            <div class="chip kabu"><img src="/assets/branding/Kabarak_University_Logo.png" alt="Kabarak University crest"></div>
            <span class="crest-divider" aria-hidden="true"></span>
            <div class="chip univen">
              <img src="/assets/branding/UoV_Logo.png" alt="University of Venda crest" onerror="this.style.display='none';this.nextElementSibling.style.display='grid'">
              <span class="chip-fallback">UNIVEN</span>
            </div>
          </div>
          <div class="brand-text">
            <b>KABARAK UNIVERSITY &times; UNIVERSITY OF VENDA</b>
            <i>African Musicology Institute &middot; Joint Digital Archive</i>
          </div>
        </a>
        <div class="links">
          <a href="#tour">Curatorial Galleries</a>
          <a href="#vrband">54-Nation 3D Pavilion</a>
          <a href="#instruments">Archive Collection</a>
          <a href="#about">Joint Vision</a>
          <a href="#partners">Consortium</a>
        </div>
      </div>
    </nav>

    <main id="top">
      <div class="hero">
        <div class="banner" id="banner" aria-hidden="true"></div>
        <div class="veil" aria-hidden="true"></div>
        <div class="wrap">
          <div class="intro">
            <div class="eyebrow">Kabarak University &amp; University of Venda &middot; Pioneering Consortium</div>
            <h1>African Musicology Virtual Museum</h1>
            <p>A Pan-African digital heritage initiative co-pioneered by Kabarak University (Kenya) and the University of Venda (South Africa)—preserving, documenting, and presenting indigenous musical traditions across all 54 African nations.</p>
            <div class="cta">
              <button class="btn fill" id="hero-enter-3d" type="button">Enter 3D / VR Pavilion</button>
              <a class="btn" href="#tour">Explore Galleries</a>
            </div>
          </div>
        </div>
      </div>

      <div class="specs">
        <div class="wrap">
          <div class="spec"><b>54</b><span>African nations represented in 3D</span></div>
          <div class="spec"><b>270+</b><span>Indigenous instruments catalogued</span></div>
          <div class="spec"><b>2 Hosts</b><span>Kenya &amp; South Africa Consortium</span></div>
          <div class="spec"><b>WebXR</b><span>Accessible on browser &amp; VR glasses</span></div>
        </div>
      </div>

      <section id="tour">
        <div class="wrap">
          <div class="head"><h2>Curatorial galleries</h2><p>Browse thematic exhibitions co-curated by scholars at Kabarak University and the University of Venda, or inspect the host campus locations.</p></div>
          <div class="stage">
            <div class="rooms" role="group" aria-label="Museum galleries" id="rooms"></div>
            <div class="view">
              <div class="tabs" role="tablist">
                <button role="tab" id="tab-gallery" aria-selected="true">Exhibition wing</button>
                <button role="tab" id="tab-campus" aria-selected="false">Host campuses</button>
              </div>
              <div class="panel" id="panel-gallery">
                <div class="card">
                  <div>
                    <span class="badge" id="room-code"></span>
                    <h3 id="room-title"></h3>
                    <p id="room-text"></p>
                    <p class="provenance" id="room-prov"></p>
                    <button class="audio-btn" id="room-audio" type="button">
                      <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 9v6h4l5 5V4L7 9H3zm13.5 3c0-1.77-1.02-3.29-2.5-4.03v8.05c1.48-.73 2.5-2.25 2.5-4.02zM14 3.23v2.06c2.89.86 5 3.54 5 6.71s-2.11 5.85-5 6.71v2.06c4.01-.91 7-4.49 7-8.77s-2.99-7.86-7-8.77z"/></svg>
                      <span id="room-audio-label">Play Acoustic Preview</span>
                    </button>
                  </div>
                  <figure><div class="shot"><img id="room-img" alt=""></div><figcaption id="room-cap"></figcaption></figure>
                </div>
              </div>
              <div class="panel" id="panel-campus" hidden>
                <iframe id="campus-frame" title="Map of Kabarak University" loading="lazy"></iframe>
              </div>
              <div class="note">Phase I Joint Consortium Release — Field recordings, organological measurements, and community-authorized oral histories archived across East and Southern Africa.</div>
            </div>
          </div>

          <div class="vrband" id="vrband" style="background-image:url('${IMG.nyatiti1}')">
            <div class="bg" style="background-image:url('${IMG.nyatiti1}')"></div>
            <div>
              <h3>Step inside the 3D museum</h3>
              <p>Walk through our classical Grand Colonnade housing 54 national exhibition rooms. Step up to any country's portal to watch its doors swing open into a private gallery of five regional instruments with acoustic previews.</p>
              <div class="tags"><span>54 National Rooms</span><span>5 Instruments Per Nation</span><span>WebXR VR Glasses Ready</span></div>
            </div>
            <div class="vrcta">
              <div class="vr-btns">
                <button class="btn fill" id="vrlaunch" type="button">
                  Enter 54-Nation 3D Pavilion Hall
                  <span class="vr-sub">Walk the Grand Gallery &amp; explore all 54 national rooms</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="instruments" class="mosaic">
        <div class="wrap">
          <div class="head"><h2>Selected archive pieces</h2><p>Chordophones, membranophones, and idiophones documented across regional traditions—each paired with organological notes and 3D models.</p></div>
          <div class="grid" id="grid"></div>
        </div>
      </section>

      <section id="about" class="statement">
        <div class="wrap">
          <figure class="frame"><div class="shot"><img src="${IMG.carved}" alt="A richly carved West African djembe drum"></div><figcaption>Hand-carved hardwood djembe &middot; Joint Organological Study Collection</figcaption></figure>
          <div>
            <h2>A heritage worth keeping</h2>
            <p class="lede">Pioneered jointly by <strong>Kabarak University</strong> (Nakuru, Kenya) and the <strong>University of Venda</strong> (Thohoyandou, South Africa), this digital museum unites East and Southern African musicological scholarship to safeguard, study, and share indigenous musical traditions with students, ethnomusicologists, and the global public.</p>
            <div class="pillar"><h3>Kabarak University Mandate</h3><p>To become a Center of Academic Excellence founded on Christian values—providing holistic quality education based on research, practical skills, and cultural stewardship.</p></div>
            <div class="pillar univen-pillar"><h3>University of Venda Mandate</h3><p>An African-centered university anchored in indigenous knowledge systems, creating future leaders through engaged scholarship, community partnership, and cultural preservation.</p></div>
            <div class="pillar"><h3>Shared Consortium Values</h3>
              <ul><li>Integrity &amp; Academic Rigor</li><li>Indigenous Knowledge Stewardship</li><li>Pan-African Collaboration</li><li>Community Service</li><li>Digital Innovation</li><li>Cultural Respect &amp; Consent</li></ul>
            </div>
          </div>
        </div>
      </section>

      <section id="partners" class="partners">
        <div class="bg" style="background-image:url('${IMG.drummers}')"></div>
        <div class="wrap">
          <div class="head">
            <h2>Pan-African Academic Consortium</h2>
            <p>Jointly advancing the African Musicology Institute (AMI)—bridging East and Southern African scholarship, indigenous knowledge holders, and digital organology.</p>
          </div>
        </div>
        <div class="marquee" role="region" aria-label="Consortium partners">
          <div class="marquee-track">
            <a class="partner-card" href="https://www.kabarak.ac.ke" target="_blank" rel="noopener">
              <div class="partner-logo"><img src="/assets/branding/Kabarak_University_Logo.png" alt="Kabarak University crest"></div>
              <div class="partner-meta"><b>Kabarak University</b><span>School of Music &amp; Media &middot; Co-Founding Host, Kenya</span><small>Visit Kabarak Institutional Portal &rarr;</small></div>
            </a>
            <a class="partner-card" href="https://www.univen.ac.za" target="_blank" rel="noopener">
              <div class="partner-logo"><img src="/assets/branding/UoV_Logo.png" alt="University of Venda logo"></div>
              <div class="partner-meta"><b>University of Venda</b><span>Thohoyandou, South Africa &middot; Co-Founding Host</span><small>Visit University of Venda Portal &rarr;</small></div>
            </a>
            <a class="partner-card" href="#tour">
              <div class="partner-logo" style="background:linear-gradient(135deg,#993133,#003B73);color:#F5B800;font-family:var(--title);font-weight:700;font-size:22px;">AMI</div>
              <div class="partner-meta"><b>African Musicology Institute</b><span>Joint Organological Research &amp; Archival Network</span><small>Explore Curatorial Wings &rarr;</small></div>
            </a>
            <a class="partner-card" href="#about">
              <div class="partner-logo" style="background:linear-gradient(135deg,#260e10,#0b2545);color:#DFB558;font-family:var(--title);font-weight:700;font-size:22px;">JKM</div>
              <div class="partner-meta"><b>Joseph Karume Maina</b><span>Virtual Museum Architect &amp; Curatorial Presenter</span><small>Read Joint Consortium Vision &rarr;</small></div>
            </a>
          </div>
        </div>
      </section>
    </main>

    <footer>
      <div class="wrap">
        <div class="foot-grid">
          <div class="foot-inst">
            <div class="chip kabu"><img src="/assets/branding/Kabarak_University_Logo.png" alt="Kabarak University crest"></div>
            <div><b>Kabarak University &middot; Kenya</b><p>Education in Biblical Perspective &middot; School of Music &amp; Media, Private Bag 20157, Kabarak.</p><a href="https://www.kabarak.ac.ke" target="_blank" rel="noopener">www.kabarak.ac.ke &rarr;</a></div>
          </div>
          <div class="foot-inst">
            <div class="chip univen"><img src="/assets/branding/UoV_Logo.png" alt="University of Venda crest"></div>
            <div><b>University of Venda &middot; South Africa</b><p>Creating Future Leaders &middot; African Musicology Institute, Private Bag X5050, Thohoyandou 0950.</p><a href="https://www.univen.ac.za" target="_blank" rel="noopener">www.univen.ac.za &rarr;</a></div>
          </div>
        </div>
        <div class="meta">
          <span>AFRICAN MUSICOLOGY VIRTUAL MUSEUM &middot; A Joint Kabarak University &amp; University of Venda Initiative</span>
          <span>East &amp; Southern Africa Digital Heritage Consortium</span>
        </div>
      </div>
    </footer>
  `;

  // Hero slideshow
  const slides: (keyof typeof IMG)[] = ['drummers', 'nyatiti1', 'koraBoy', 'nyatiti3', 'kora2', 'lenke'];
  const bn = container.querySelector('#banner')!;
  slides.forEach((k) => {
    const d = document.createElement('div');
    d.style.backgroundImage = `url("${IMG[k]}")`;
    bn.appendChild(d);
  });
  let cur = 0;
  bn.children[0].className = 'on';
  setInterval(() => {
    bn.children[cur].className = '';
    cur = (cur + 1) % bn.children.length;
    bn.children[cur].className = 'on';
  }, 8000);

  // Archive mosaic
  const mosaicItems: [keyof typeof IMG, string, string][] = [
    ['nyatiti2', 'Nyatiti Bowl Lyre', 'Luo Heritage · Western Kenya'],
    ['lenke', 'Lenke Djembe', 'Mandé Tradition · Mali'],
    ['historic', 'Ceremonial Djembe', 'Carved Hardwood · West Africa'],
    ['koraBoy', '21-String Kora', 'Jali Repertoire · The Gambia']
  ];
  const grid = container.querySelector('#grid')!;
  mosaicItems.forEach(([key, titleText, subText]) => {
    const f = document.createElement('figure');
    f.innerHTML = `<img src="${IMG[key]}" alt="${titleText}" loading="lazy"><figcaption><b>${titleText}</b><span>${subText}</span></figcaption>`;
    grid.appendChild(f);
  });

  // Curatorial wings selector
  const roomsEl = container.querySelector('#rooms')!;
  const rcode = container.querySelector('#room-code')!;
  const titleEl = container.querySelector('#room-title')!;
  const textEl = container.querySelector('#room-text')!;
  const rprov = container.querySelector('#room-prov')!;
  const rimg = container.querySelector<HTMLImageElement>('#room-img')!;
  const rcap = container.querySelector('#room-cap')!;
  const raudio = container.querySelector<HTMLButtonElement>('#room-audio')!;
  const raudioLbl = container.querySelector('#room-audio-label')!;
  let curRoomIdx = 0;

  roomsEl.innerHTML = '<h3>Select exhibition wing</h3>';
  function pick(i: number) {
    curRoomIdx = i;
    const r = ROOMS[i];
    rcode.textContent = r.code;
    titleEl.textContent = r.t;
    textEl.textContent = r.d;
    rprov.textContent = r.prov;
    rimg.src = IMG[r.img];
    rimg.alt = r.cap;
    rcap.textContent = r.cap;
    raudio.classList.remove('playing');
    raudioLbl.textContent = `Listen: ${r.soundName}`;
    roomsEl.querySelectorAll('button').forEach((b, j) => b.setAttribute('aria-pressed', j === i ? 'true' : 'false'));
  }

  ROOMS.forEach((r, i) => {
    const b = document.createElement('button');
    b.type = 'button';
    b.textContent = r.t;
    b.onclick = () => pick(i);
    roomsEl.appendChild(b);
  });
  pick(0);

  raudio.onclick = () => {
    const r = ROOMS[curRoomIdx];
    raudio.classList.add('playing');
    raudioLbl.textContent = `Playing ${r.soundName}...`;
    playInstrumentSound(r.sound, curRoomIdx);
    setTimeout(() => {
      raudio.classList.remove('playing');
      raudioLbl.textContent = `Listen: ${r.soundName}`;
    }, 1500);
  };

  // Campus map tab toggle
  const tabG = container.querySelector<HTMLButtonElement>('#tab-gallery')!;
  const tabC = container.querySelector<HTMLButtonElement>('#tab-campus')!;
  const pG = container.querySelector<HTMLElement>('#panel-gallery')!;
  const pC = container.querySelector<HTMLElement>('#panel-campus')!;
  const frame = container.querySelector<HTMLIFrameElement>('#campus-frame')!;

  tabG.onclick = () => {
    tabG.setAttribute('aria-selected', 'true');
    tabC.setAttribute('aria-selected', 'false');
    pG.hidden = false;
    pC.hidden = true;
  };
  tabC.onclick = () => {
    tabG.setAttribute('aria-selected', 'false');
    tabC.setAttribute('aria-selected', 'true');
    pG.hidden = true;
    pC.hidden = false;
    if (!frame.src) frame.src = 'https://www.google.com/maps?q=Kabarak+University,+Nakuru,+Kenya&output=embed';
  };

  // Sticky nav & 3D launch buttons
  const nav = container.querySelector('#nav')!;
  window.addEventListener('scroll', () => nav.classList.toggle('solid', window.scrollY > 40), { passive: true });
  container.querySelector('#hero-enter-3d')?.addEventListener('click', () => onEnter3D());
  container.querySelector('#vrlaunch')?.addEventListener('click', () => onEnter3D());
}