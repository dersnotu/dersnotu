export type TimerSoundId =
  | 'crystal'
  | 'marimba'
  | 'harp'
  | 'zen'
  | 'digital'
  | 'aurora'
  | 'kalimba'
  | 'radar'
  | 'success'
  | 'raindrop';

export interface TimerSoundPreset {
  id: TimerSoundId;
  name: string;
  desc: string;
}

export const TIMER_SOUNDS: TimerSoundPreset[] = [
  { id: 'crystal', name: 'Kristal Çan', desc: 'Berrak 3 notalı akor' },
  { id: 'marimba', name: 'Sıcak Marimba', desc: 'Yumuşak ahşap tını' },
  { id: 'harp', name: 'Arp Akışı', desc: 'Zarif 4 notalı arpej' },
  { id: 'zen', name: 'Zen Gong', desc: 'Derin sakin yankı' },
  { id: 'digital', name: 'Modern Dijital', desc: 'Net çift bildirim' },
  { id: 'aurora', name: 'Aurora Işıltısı', desc: 'Yüksek oktav parıltı' },
  { id: 'kalimba', name: 'Kalimba', desc: 'Sıcak başparmak piyanosu' },
  { id: 'radar', name: 'Yumuşak Nabız', desc: 'Ritmik 3 vuruş' },
  { id: 'success', name: 'Başarı Fanfarı', desc: 'Neşeli yükselen akor' },
  { id: 'raindrop', name: 'Su Damlası', desc: 'Doğal berrak damla' },
];

interface ToneStep {
  freq: number;
  endFreq?: number;
  delay: number;
  duration: number;
  gain: number;
  type: OscillatorType;
}

const SOUND_PATTERNS: Record<TimerSoundId, ToneStep[]> = {
  crystal: [
    { freq: 587.33, delay: 0, duration: 0.45, gain: 0.14, type: 'sine' },
    { freq: 783.99, delay: 0.14, duration: 0.48, gain: 0.14, type: 'sine' },
    { freq: 1046.5, delay: 0.28, duration: 0.62, gain: 0.15, type: 'sine' },
  ],
  marimba: [
    { freq: 523.25, delay: 0, duration: 0.22, gain: 0.18, type: 'triangle' },
    { freq: 659.25, delay: 0.13, duration: 0.24, gain: 0.18, type: 'triangle' },
    { freq: 783.99, delay: 0.26, duration: 0.34, gain: 0.18, type: 'triangle' },
  ],
  harp: [
    { freq: 440, delay: 0, duration: 0.45, gain: 0.11, type: 'sine' },
    { freq: 554.37, delay: 0.09, duration: 0.45, gain: 0.11, type: 'sine' },
    { freq: 659.25, delay: 0.18, duration: 0.48, gain: 0.12, type: 'sine' },
    { freq: 880, delay: 0.27, duration: 0.65, gain: 0.13, type: 'sine' },
  ],
  zen: [
    { freq: 220, delay: 0, duration: 1.15, gain: 0.18, type: 'sine' },
    { freq: 330, delay: 0.02, duration: 0.95, gain: 0.08, type: 'sine' },
    { freq: 440, delay: 0.05, duration: 0.85, gain: 0.06, type: 'triangle' },
  ],
  digital: [
    { freq: 880, delay: 0, duration: 0.14, gain: 0.12, type: 'sine' },
    { freq: 1174.66, delay: 0.16, duration: 0.16, gain: 0.13, type: 'sine' },
    { freq: 880, delay: 0.42, duration: 0.14, gain: 0.12, type: 'sine' },
    { freq: 1174.66, delay: 0.58, duration: 0.22, gain: 0.13, type: 'sine' },
  ],
  aurora: [
    { freq: 987.77, delay: 0, duration: 0.5, gain: 0.1, type: 'triangle' },
    { freq: 1318.51, delay: 0.16, duration: 0.55, gain: 0.11, type: 'sine' },
    { freq: 1567.98, delay: 0.32, duration: 0.72, gain: 0.1, type: 'sine' },
  ],
  kalimba: [
    { freq: 698.46, delay: 0, duration: 0.25, gain: 0.16, type: 'sine' },
    { freq: 880, delay: 0.14, duration: 0.26, gain: 0.15, type: 'sine' },
    { freq: 1046.5, delay: 0.28, duration: 0.35, gain: 0.15, type: 'sine' },
    { freq: 880, delay: 0.42, duration: 0.38, gain: 0.12, type: 'sine' },
  ],
  radar: [
    { freq: 640, delay: 0, duration: 0.24, gain: 0.13, type: 'sine' },
    { freq: 640, delay: 0.3, duration: 0.24, gain: 0.13, type: 'sine' },
    { freq: 820, delay: 0.6, duration: 0.38, gain: 0.14, type: 'sine' },
  ],
  success: [
    { freq: 523.25, delay: 0, duration: 0.18, gain: 0.14, type: 'triangle' },
    { freq: 659.25, delay: 0.12, duration: 0.18, gain: 0.14, type: 'triangle' },
    { freq: 783.99, delay: 0.24, duration: 0.22, gain: 0.15, type: 'triangle' },
    { freq: 1046.5, delay: 0.36, duration: 0.55, gain: 0.16, type: 'sine' },
  ],
  raindrop: [
    { freq: 620, endFreq: 1180, delay: 0, duration: 0.22, gain: 0.15, type: 'sine' },
    { freq: 760, endFreq: 1420, delay: 0.24, duration: 0.26, gain: 0.15, type: 'sine' },
  ],
};

let sharedCtx: AudioContext | null = null;
let activeNodes: Array<{ osc: OscillatorNode; gain: GainNode }> = [];

function getTimerAudioCtx(): AudioContext | null {
  if (typeof window === 'undefined') return null;
  const AudioCtx =
    window.AudioContext ||
    (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
  if (!AudioCtx) return null;
  if (!sharedCtx) {
    sharedCtx = new AudioCtx();
  }
  if (sharedCtx.state === 'suspended') {
    void sharedCtx.resume();
  }
  return sharedCtx;
}

export function stopTimerChime() {
  for (const node of activeNodes) {
    try {
      node.gain.gain.cancelScheduledValues(0);
      node.gain.gain.value = 0;
      node.osc.stop();
      node.osc.disconnect();
      node.gain.disconnect();
    } catch {
      // ignore already stopped nodes
    }
  }
  activeNodes = [];
}

export function playTimerChime(soundId: TimerSoundId = 'crystal') {
  try {
    const ctx = getTimerAudioCtx();
    if (!ctx) return;
    stopTimerChime();

    const steps = SOUND_PATTERNS[soundId] ?? SOUND_PATTERNS.crystal;

    steps.forEach((step) => {
      const startAt = ctx.currentTime + step.delay;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = step.type;
      osc.frequency.setValueAtTime(step.freq, startAt);
      if (step.endFreq) {
        osc.frequency.exponentialRampToValueAtTime(step.endFreq, startAt + step.duration * 0.75);
      }

      gain.gain.setValueAtTime(0.001, startAt);
      gain.gain.exponentialRampToValueAtTime(step.gain, startAt + 0.025);
      gain.gain.exponentialRampToValueAtTime(0.001, startAt + step.duration);

      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(startAt);
      osc.stop(startAt + step.duration + 0.03);
      activeNodes.push({ osc, gain });
    });
  } catch {
    // ignore browser audio restrictions
  }
}
