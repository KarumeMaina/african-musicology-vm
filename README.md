# African Musicology Virtual Museum (Kabarak University × University of Venda)

An interactive 3D and WebXR virtual museum celebrating the indigenous musical heritage of all **54 African nations**, developed in collaboration between **Kabarak University** and the **University of Venda**.

## Key Features

- **54-Nation Grand Colonnade:** Walk through a vaulted virtual gallery featuring accurate national flags, brass nameplates, and dedicated exhibition doors for all 54 African countries.
- **270 Distinct Indigenous Instruments:** Each national pavilion houses 5 distinct, procedurally modeled 3D instruments with regional tuning metadata and organological descriptions.
- **Interactive Web Audio Synthesizer:** Audition instrument families (drums, harps, lyres, xylophones, lutes, musical bows, fiddles, flutes, horns, and lamellophones) directly in the browser.
- **Desktop & WebXR Ready:** Seamless mouse-and-keyboard navigation on desktop/laptop browsers with automatic WebXR headset & hand-controller support when a VR device is connected.

## Local Setup & Development

1. **Clone the repository:**
   ```bash
   git clone [https://github.com/KarumeMaina/african-musicology-vm.git](https://github.com/KarumeMaina/african-musicology-vm.git)
   cd african-musicology-vm
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Start the development server:**
   ```bash
   npm run dev
   ```

4. **Build for production:**
   ```bash
   npm run build
   ```

## Controls & Shortcuts

| Action | Control / Shortcut |
| :--- | :--- |
| **Walk / Strafe** | `W` `A` `S` `D` or `Arrow Keys` |
| **Sprint** | Hold `Shift` |
| **Look Around** | Click and drag mouse (or `Left` / `Right` Arrow) |
| **Enter National Room** | `Left-Click` on door or press `E` when door opens |
| **Play Instrument Sound** | Press `P` or click **Play Sound** near a vitrine |
| **Return to Main Hall** | Press `R` or click **Return to Main Hall** |
| **Open 54-Nation Directory** | Press `M` or use the top **Jump to country** search dropdown |
| **Exit 3D Pavilion** | Press `Esc` or click **Exit Hall** |

## Project Structure

```text
├── public/assets/branding/   # Institutional logos (Kabarak University & UNIVEN)
├── src/
│   ├── audio/synthEngine.ts  # Web Audio procedural instrument sound synthesis
│   ├── data/nations.ts       # Dataset of 54 African countries & 270 instruments
│   ├── scene/pavilionHall.ts # 3D Grand Colonnade, 54 national rooms, flags & instruments
│   ├── scene/xrRig.ts        # WebXR headset & controller integration
│   ├── ui/webPortal.ts       # Academic landing portal & curatorial overview
│   └── main.ts               # Application state, HUD, raycasting & animation loop
├── index.html
├── tsconfig.json
└── vite.config.ts
```

## Collaborator & Tester Workflow

1. Create a feature or testing branch from `main`:
   ```bash
   git checkout -b feature/your-feature-name
   ```
2. Commit your changes and push your branch:
   ```bash
   git add .
   git commit -m "feat: describe your change"
   git push -u origin feature/your-feature-name
   ```
3. Open a Pull Request into `main` on GitHub for review.
