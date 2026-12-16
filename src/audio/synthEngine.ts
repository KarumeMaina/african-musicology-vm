import type { SoundProfile } from '../data/nations';

let audioCtx: AudioContext | null = null;

function getAudioContext(): AudioContext {
  if (!audioCtx) {
    const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    audioCtx = new AudioCtx();
  }
  if (audioCtx.state === 'suspended') {
    audioCtx.resume();
  }
  return audioCtx;
}

export function playInstrumentSound(profile: SoundProfile, seedIndex = 0): void {
  const ctx = getAudioContext();
  const now = ctx.currentTime;

  // Pentatonic African frequency palette (Hz)
  const pentatonic = [146.83, 174.61, 196.0, 220.0, 261.63, 293.66, 349.23, 392.0];
  const baseFreq = pentatonic[seedIndex % pentatonic.length];

  if (profile === 'drum') {
    // Low membranophone bass + crisp slap transient
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(165, now);
    osc.frequency.exponentialRampToValueAtTime(52, now + 0.28);

    gain.gain.setValueAtTime(0.75, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.55);

    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + 0.58);
    return;
  }

  if (profile === 'mallet' || profile === 'lamella') {
    // Xylophone / Mbira resonant woody/metallic overtone phrase
    const notes = [baseFreq, baseFreq * 1.25, baseFreq * 1.5, baseFreq * 2];
    notes.forEach((freq, idx) => {
      const start = now + idx * 0.14;
      const osc = ctx.createOscillator();
      const overtone = ctx.createOscillator();
      const gain = ctx.createGain();

      osc.type = profile === 'lamella' ? 'triangle' : 'sine';
      overtone.type = 'sine';
      osc.frequency.setValueAtTime(freq, start);
      overtone.frequency.setValueAtTime(freq * (profile === 'lamella' ? 2.98 : 4.0), start);

      const overGain = ctx.createGain();
      overGain.gain.setValueAtTime(0.14, start);
      overGain.gain.exponentialRampToValueAtTime(0.001, start + 0.22);

      gain.gain.setValueAtTime(0.35, start);
      gain.gain.exponentialRampToValueAtTime(0.001, start + 0.75);

      osc.connect(gain);
      overtone.connect(overGain);
      overGain.connect(gain);
      gain.connect(ctx.destination);

      osc.start(start);
      overtone.start(start);
      osc.stop(start + 0.8);
      overtone.stop(start + 0.8);
    });
    return;
  }

  if (profile === 'bow' || profile === 'wind') {
    // Bowed fiddle or reed flute sustained expressive phrase
    const osc = ctx.createOscillator();
    const filter = ctx.createBiquadFilter();
    const gain = ctx.createGain();

    osc.type = profile === 'bow' ? 'sawtooth' : 'triangle';
    osc.frequency.setValueAtTime(baseFreq * 1.5, now);
    osc.frequency.linearRampToValueAtTime(baseFreq * 1.68, now + 0.45);
    osc.frequency.linearRampToValueAtTime(baseFreq * 1.5, now + 0.95);

    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(profile === 'bow' ? 1150 : 900, now);

    gain.gain.setValueAtTime(0.001, now);
    gain.gain.linearRampToValueAtTime(0.28, now + 0.14);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 1.15);

    osc.connect(filter);
    filter.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + 1.2);
    return;
  }

  // Default: 'pluck' (Nyatiti, Kora, Oud, Ngoni arpeggio)
  const arpeggio = [baseFreq, baseFreq * 1.189, baseFreq * 1.498, baseFreq * 1.781, baseFreq * 2];
  arpeggio.forEach((freq, idx) => {
    const start = now + idx * 0.16;
    const osc = ctx.createOscillator();
    const filter = ctx.createBiquadFilter();
    const gain = ctx.createGain();

    osc.type = 'triangle';
    osc.frequency.setValueAtTime(freq, start);

    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(1800, start);
    filter.frequency.exponentialRampToValueAtTime(320, start + 0.85);

    gain.gain.setValueAtTime(0.32, start);
    gain.gain.exponentialRampToValueAtTime(0.001, start + 0.95);

    osc.connect(filter);
    filter.connect(gain);
    gain.connect(ctx.destination);

    osc.start(start);
    osc.stop(start + 1.0);
  });
}