import { AmbientTrackMode, PomodoroTrack } from '../types/curriculum';

export const DEFAULT_POMODORO_TRACKS: PomodoroTrack[] = [
  {
    id: 'ambient-lofi-warm',
    title: 'Sıcak Lo-Fi Piyano',
    subtitle: 'Stüdyo Rhodes & caz akorları · Stereo',
    kind: 'ambient',
    ambientMode: 'lofi-warm',
  },
  {
    id: 'ambient-jazz-night',
    title: 'Gece Caz Kafe',
    subtitle: 'Rhodes 9’lu akor & yumuşak bas · Stereo',
    kind: 'ambient',
    ambientMode: 'jazz-night',
  },
  {
    id: 'ambient-classical-piano',
    title: 'Minimalist Piyano',
    subtitle: 'Akıcı keçe piyano arpejleri · Stereo',
    kind: 'ambient',
    ambientMode: 'classical-piano',
  },
  {
    id: 'ambient-guitar-chill',
    title: 'Akustik Gitar Esintisi',
    subtitle: 'Naylon tel fingerstyle arpej · Stereo',
    kind: 'ambient',
    ambientMode: 'guitar-chill',
  },
  {
    id: 'ambient-space-ambient',
    title: 'Derin Uzay Meditasyonu',
    subtitle: 'Geniş analog pad & kristal yankı · Stereo',
    kind: 'ambient',
    ambientMode: 'space-ambient',
  },
  {
    id: 'ambient-tibetan-zen',
    title: 'Zen Çanları & Dere',
    subtitle: 'Tibet kasesi harmonikleri & su · Stereo',
    kind: 'ambient',
    ambientMode: 'tibetan-zen',
  },
  {
    id: 'ambient-rain',
    title: 'Pencere Yağmuru',
    subtitle: 'Binaural yağmur & su damlaları · Stereo',
    kind: 'ambient',
    ambientMode: 'rain',
  },
  {
    id: 'ambient-ocean',
    title: 'Derin Okyanus',
    subtitle: 'Geniş stereo dalga akışı · Stereo',
    kind: 'ambient',
    ambientMode: 'ocean',
  },
  {
    id: 'ambient-cafe',
    title: 'Kütüphane & Şömine',
    subtitle: 'Sıcak akustik oda & çıtırtı · Stereo',
    kind: 'ambient',
    ambientMode: 'cafe',
  },
  {
    id: 'ambient-forest',
    title: 'Gece Ormanı',
    subtitle: 'Esinti & rüzgar çanları · Stereo',
    kind: 'ambient',
    ambientMode: 'forest',
  },
  {
    id: 'ambient-pink',
    title: 'Alfa Odak Dalgası',
    subtitle: 'Kadife pembe gürültü & 10 Hz Alfa · Stereo',
    kind: 'ambient',
    ambientMode: 'pink-noise',
  },
  {
    id: 'ambient-brown-focus',
    title: 'Derin Kahverengi Gürültü',
    subtitle: 'Yumuşak bas odak perdesi · Stereo',
    kind: 'ambient',
    ambientMode: 'brown-focus',
  },
];

export function extractYouTubeId(rawUrl: string): string | null {
  const trimmed = rawUrl.trim();
  if (!trimmed) return null;
  try {
    const normalized = trimmed.startsWith('http') ? trimmed : `https://${trimmed}`;
    const url = new URL(normalized);
    const host = url.hostname.replace(/^www\./, '').toLowerCase();

    if (host === 'youtu.be') {
      const id = url.pathname.split('/').filter(Boolean)[0];
      return id && /^[a-zA-Z0-9_-]{11}$/.test(id) ? id : null;
    }

    if (
      host === 'youtube.com' ||
      host === 'm.youtube.com' ||
      host === 'music.youtube.com' ||
      host === 'youtube-nocookie.com'
    ) {
      const vParam = url.searchParams.get('v');
      if (vParam && /^[a-zA-Z0-9_-]{11}$/.test(vParam)) return vParam;

      const parts = url.pathname.split('/').filter(Boolean);
      const markerIdx = parts.findIndex((p) => ['embed', 'shorts', 'live', 'v'].includes(p));
      if (markerIdx >= 0 && parts[markerIdx + 1]) {
        const candidate = parts[markerIdx + 1];
        if (/^[a-zA-Z0-9_-]{11}$/.test(candidate)) return candidate;
      }
    }
  } catch {
    // Fallback regex
  }

  const match = trimmed.match(/(?:v=|youtu\.be\/|embed\/|live\/|shorts\/)([a-zA-Z0-9_-]{11})/);
  return match ? match[1] : null;
}

class AmbientFocusEngine {
  private ctx: AudioContext | null = null;
  private masterGain: GainNode | null = null;
  private cleanupFns: Array<() => void> = [];
  private activeMode: AmbientTrackMode | null = null;
  private volume = 0.55;

  private ensureContext() {
    if (typeof window === 'undefined') return null;
    const AudioCtx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
    if (!AudioCtx) return null;
    if (!this.ctx) {
      this.ctx = new AudioCtx();
    }
    if (this.ctx.state === 'suspended') {
      void this.ctx.resume();
    }
    return this.ctx;
  }

  setVolume(vol: number) {
    this.volume = Math.min(1, Math.max(0, vol));
    if (this.masterGain && this.ctx) {
      this.masterGain.gain.setTargetAtTime(this.volume * 0.55, this.ctx.currentTime, 0.08);
    }
  }

  private createHallImpulse(ctx: AudioContext, durationSec = 2.4, decay = 2.6): AudioBuffer {
    const length = Math.floor(ctx.sampleRate * durationSec);
    const impulse = ctx.createBuffer(2, length, ctx.sampleRate);
    for (let ch = 0; ch < 2; ch++) {
      const data = impulse.getChannelData(ch);
      let lp = 0;
      for (let i = 0; i < length; i++) {
        const t = i / length;
        const env = Math.pow(1 - t, decay);
        const white = Math.random() * 2 - 1;
        // Soft high-frequency damping over time like a real wooden studio room
        lp = lp * 0.62 + white * 0.38;
        data[i] = lp * env * 0.55;
      }
    }
    return impulse;
  }

  private createSeamlessStereoNoiseBuffer(ctx: AudioContext, seconds = 12): AudioBuffer {
    const sampleRate = ctx.sampleRate;
    const total = sampleRate * seconds;
    const crossfade = Math.floor(sampleRate * 1.5);
    const rawLen = total + crossfade;
    const buf = ctx.createBuffer(2, total, sampleRate);

    for (let ch = 0; ch < 2; ch++) {
      const raw = new Float32Array(rawLen);
      let b0 = 0, b1 = 0, b2 = 0, b3 = 0, b4 = 0, b5 = 0, b6 = 0;
      for (let i = 0; i < rawLen; i++) {
        const white = Math.random() * 2 - 1;
        b0 = 0.99886 * b0 + white * 0.0555179;
        b1 = 0.99332 * b1 + white * 0.0750759;
        b2 = 0.969 * b2 + white * 0.153852;
        b3 = 0.8665 * b3 + white * 0.3104856;
        b4 = 0.55 * b4 + white * 0.5329522;
        b5 = -0.7616 * b5 - white * 0.016898;
        raw[i] = (b0 + b1 + b2 + b3 + b4 + b5 + b6 + white * 0.5362) * 0.052;
        b6 = white * 0.115926;
      }

      const out = buf.getChannelData(ch);
      for (let i = 0; i < total; i++) {
        if (i < crossfade) {
          const w = 0.5 - 0.5 * Math.cos((Math.PI * i) / crossfade);
          out[i] = raw[i] * w + raw[total + i] * (1 - w);
        } else {
          out[i] = raw[i];
        }
      }
    }

    return buf;
  }

  start(mode: AmbientTrackMode, vol = this.volume) {
    if (this.activeMode === mode && this.cleanupFns.length > 0) {
      this.setVolume(vol);
      return;
    }
    this.stop();
    const ctx = this.ensureContext();
    if (!ctx) return;

    this.activeMode = mode;
    this.volume = vol;

    // Master studio bus: warm analog lowpass -> gentle glue compressor -> masterGain
    const masterGain = ctx.createGain();
    masterGain.gain.setValueAtTime(0.0001, ctx.currentTime);
    masterGain.gain.exponentialRampToValueAtTime(Math.max(0.01, vol * 0.55), ctx.currentTime + 0.75);
    masterGain.connect(ctx.destination);
    this.masterGain = masterGain;

    const compressor = ctx.createDynamicsCompressor();
    compressor.threshold.value = -16;
    compressor.knee.value = 18;
    compressor.ratio.value = 3;
    compressor.attack.value = 0.025;
    compressor.release.value = 0.25;

    const warmthFilter = ctx.createBiquadFilter();
    warmthFilter.type = 'lowpass';
    warmthFilter.frequency.value = 7200;
    warmthFilter.Q.value = 0.5;

    const dryBus = ctx.createGain();
    dryBus.gain.value = 1;

    const reverbSend = ctx.createGain();
    reverbSend.gain.value = 0.42;

    const convolver = ctx.createConvolver();
    convolver.buffer = this.createHallImpulse(ctx, 2.5, 2.7);

    const reverbReturn = ctx.createGain();
    reverbReturn.gain.value = 0.75;

    dryBus.connect(warmthFilter);
    reverbSend.connect(convolver);
    convolver.connect(reverbReturn);
    reverbReturn.connect(warmthFilter);

    warmthFilter.connect(compressor);
    compressor.connect(masterGain);

    this.cleanupFns.push(() => {
      try {
        dryBus.disconnect();
        reverbSend.disconnect();
        convolver.disconnect();
        reverbReturn.disconnect();
        warmthFilter.disconnect();
        compressor.disconnect();
      } catch {
        // ignore
      }
    });

    const stereoNoise = this.createSeamlessStereoNoiseBuffer(ctx, 12);

    const createNoiseLayer = (
      filterType: BiquadFilterType,
      freq: number,
      q = 0.7,
      gainVal = 0.5,
      reverbAmt = 0.12
    ) => {
      const src = ctx.createBufferSource();
      src.buffer = stereoNoise;
      src.loop = true;

      const filter = ctx.createBiquadFilter();
      filter.type = filterType;
      filter.frequency.value = freq;
      filter.Q.value = q;

      const g = ctx.createGain();
      g.gain.value = gainVal;

      src.connect(filter);
      filter.connect(g);
      g.connect(dryBus);
      if (reverbAmt > 0) {
        const send = ctx.createGain();
        send.gain.value = reverbAmt;
        g.connect(send);
        send.connect(reverbSend);
      }
      src.start();

      this.cleanupFns.push(() => {
        try {
          src.stop();
          src.disconnect();
        } catch {
          // ignore
        }
      });

      return { filter, gain: g };
    };

    const playWarmFeltNote = (
      freq: number,
      startTime: number,
      duration: number,
      peakGain: number,
      panVal = 0
    ) => {
      const panner = ctx.createStereoPanner();
      panner.pan.setValueAtTime(panVal, startTime);

      const filt = ctx.createBiquadFilter();
      filt.type = 'lowpass';
      filt.frequency.setValueAtTime(Math.min(2400, freq * 4.5), startTime);
      filt.frequency.exponentialRampToValueAtTime(Math.max(360, freq * 1.9), startTime + duration * 0.7);
      filt.Q.value = 0.8;

      const env = ctx.createGain();
      env.gain.setValueAtTime(0.0001, startTime);
      env.gain.linearRampToValueAtTime(peakGain, startTime + 0.032);
      env.gain.exponentialRampToValueAtTime(peakGain * 0.45, startTime + duration * 0.35);
      env.gain.exponentialRampToValueAtTime(0.0001, startTime + duration);

      // Dual stereo chorus voices + soft Rhodes 2nd harmonic
      const oscA = ctx.createOscillator();
      oscA.type = 'sine';
      oscA.frequency.setValueAtTime(freq, startTime);
      oscA.detune.setValueAtTime(-3.5, startTime);

      const oscB = ctx.createOscillator();
      oscB.type = 'triangle';
      oscB.frequency.setValueAtTime(freq, startTime);
      oscB.detune.setValueAtTime(3.5, startTime);
      const gainB = ctx.createGain();
      gainB.gain.value = 0.28;

      const oscBell = ctx.createOscillator();
      oscBell.type = 'sine';
      oscBell.frequency.setValueAtTime(freq * 2, startTime);
      const bellEnv = ctx.createGain();
      bellEnv.gain.setValueAtTime(0.0001, startTime);
      bellEnv.gain.linearRampToValueAtTime(peakGain * 0.26, startTime + 0.015);
      bellEnv.gain.exponentialRampToValueAtTime(0.0001, startTime + Math.min(0.45, duration * 0.3));

      oscA.connect(filt);
      oscB.connect(gainB);
      gainB.connect(filt);
      oscBell.connect(bellEnv);
      bellEnv.connect(filt);

      filt.connect(env);
      env.connect(panner);
      panner.connect(dryBus);
      panner.connect(reverbSend);

      oscA.start(startTime);
      oscB.start(startTime);
      oscBell.start(startTime);
      const endAt = startTime + duration + 0.06;
      oscA.stop(endAt);
      oscB.stop(endAt);
      oscBell.stop(endAt);
    };

    if (mode === 'lofi-warm') {
      // Cozy background rain & warm vinyl floor
      createNoiseLayer('lowpass', 480, 0.55, 0.19, 0.15);
      createNoiseLayer('bandpass', 1850, 0.9, 0.04, 0.2);

      // Soulful 8-bar Lo-Fi progression (Fmaj9 -> Em7 -> Dm9 -> Cmaj9 -> Bbmaj7 -> Am7 -> Gm9 -> C13)
      const bars = [
        { bass: 87.31, chord: [220.0, 261.63, 329.63, 392.0], melody: [523.25, 440.0] },
        { bass: 82.41, chord: [196.0, 246.94, 293.66, 392.0], melody: [493.88, 392.0] },
        { bass: 73.42, chord: [174.61, 220.0, 261.63, 329.63], melody: [440.0, 349.23] },
        { bass: 65.41, chord: [164.81, 196.0, 246.94, 293.66], melody: [392.0, 329.63] },
        { bass: 116.54, chord: [220.0, 261.63, 329.63, 349.23], melody: [523.25, 587.33] },
        { bass: 110.0, chord: [196.0, 246.94, 261.63, 329.63], melody: [493.88, 440.0] },
        { bass: 98.0, chord: [174.61, 220.0, 261.63, 349.23], melody: [440.0, 392.0] },
        { bass: 65.41, chord: [164.81, 220.0, 246.94, 293.66], melody: [349.23, 329.63] },
      ];

      let step = 0;
      const playBar = () => {
        if (!this.ctx || this.activeMode !== 'lofi-warm') return;
        const bar = bars[step % bars.length];
        step += 1;
        const now = this.ctx.currentTime + 0.05;

        // Warm sub-bass note
        const sub = this.ctx.createOscillator();
        const subGain = this.ctx.createGain();
        sub.type = 'sine';
        sub.frequency.setValueAtTime(bar.bass, now);
        subGain.gain.setValueAtTime(0.0001, now);
        subGain.gain.linearRampToValueAtTime(0.16, now + 0.08);
        subGain.gain.exponentialRampToValueAtTime(0.0001, now + 3.4);
        sub.connect(subGain);
        subGain.connect(dryBus);
        sub.start(now);
        sub.stop(now + 3.5);

        // Strummed Rhodes chord across stereo panorama
        bar.chord.forEach((freq, idx) => {
          const strumDelay = idx * 0.065;
          const pan = -0.35 + idx * 0.24;
          playWarmFeltNote(freq, now + strumDelay, 3.3, 0.078, pan);
        });

        // Delicate high felt-piano melody notes
        playWarmFeltNote(bar.melody[0], now + 1.35, 1.4, 0.055, 0.28);
        playWarmFeltNote(bar.melody[1], now + 2.45, 1.5, 0.048, -0.22);
      };

      playBar();
      const timerId = window.setInterval(playBar, 3600);
      this.cleanupFns.push(() => window.clearInterval(timerId));
    } else if (mode === 'rain') {
      createNoiseLayer('lowpass', 240, 0.6, 0.42, 0.1);
      createNoiseLayer('bandpass', 880, 0.55, 0.56, 0.24);
      createNoiseLayer('bandpass', 2600, 0.7, 0.18, 0.35);

      // Stereo glass raindrops
      const dropInterval = window.setInterval(() => {
        if (!this.ctx || this.activeMode !== 'rain') return;
        const now = this.ctx.currentTime;
        const freq = 900 + Math.random() * 1400;
        const osc = this.ctx.createOscillator();
        const g = this.ctx.createGain();
        const pan = this.ctx.createStereoPanner();
        pan.pan.value = Math.random() * 1.6 - 0.8;

        osc.type = 'sine';
        osc.frequency.setValueAtTime(freq, now);
        osc.frequency.exponentialRampToValueAtTime(freq * 1.42, now + 0.09);

        g.gain.setValueAtTime(0.0001, now);
        g.gain.linearRampToValueAtTime(0.018 + Math.random() * 0.018, now + 0.008);
        g.gain.exponentialRampToValueAtTime(0.0001, now + 0.14);

        osc.connect(g);
        g.connect(pan);
        pan.connect(reverbSend);
        pan.connect(dryBus);
        osc.start(now);
        osc.stop(now + 0.16);
      }, 340);
      this.cleanupFns.push(() => window.clearInterval(dropInterval));
    } else if (mode === 'ocean') {
      const deep = createNoiseLayer('lowpass', 280, 0.7, 0.55, 0.22);
      const surf = createNoiseLayer('bandpass', 720, 0.55, 0.34, 0.38);

      const lfo1 = ctx.createOscillator();
      lfo1.type = 'sine';
      lfo1.frequency.value = 0.095;
      const lfoFreq = ctx.createGain();
      lfoFreq.gain.value = 260;
      lfo1.connect(lfoFreq);
      lfoFreq.connect(deep.filter.frequency);
      lfoFreq.connect(surf.filter.frequency);

      const lfoAmp = ctx.createGain();
      lfoAmp.gain.value = 0.24;
      lfo1.connect(lfoAmp);
      lfoAmp.connect(surf.gain.gain);
      lfo1.start();

      this.cleanupFns.push(() => {
        try {
          lfo1.stop();
          lfo1.disconnect();
        } catch {
          // ignore
        }
      });
    } else if (mode === 'cafe') {
      // Cozy wooden room + soft fireplace crackle + ultra-soft harmonic pad
      createNoiseLayer('lowpass', 360, 0.65, 0.44, 0.24);
      createNoiseLayer('bandpass', 1200, 1.1, 0.1, 0.2);

      // Gentle hearth embers
      const crackleId = window.setInterval(() => {
        if (!this.ctx || this.activeMode !== 'cafe') return;
        if (Math.random() < 0.35) return;
        const now = this.ctx.currentTime;
        const src = this.ctx.createBufferSource();
        src.buffer = stereoNoise;
        const bp = this.ctx.createBiquadFilter();
        bp.type = 'bandpass';
        bp.frequency.value = 2200 + Math.random() * 2400;
        bp.Q.value = 2.4;
        const g = this.ctx.createGain();
        const pan = this.ctx.createStereoPanner();
        pan.pan.value = Math.random() * 1.4 - 0.7;

        g.gain.setValueAtTime(0.0001, now);
        g.gain.linearRampToValueAtTime(0.045, now + 0.004);
        g.gain.exponentialRampToValueAtTime(0.0001, now + 0.045);

        src.connect(bp);
        bp.connect(g);
        g.connect(pan);
        pan.connect(dryBus);
        pan.connect(reverbSend);
        src.start(now, Math.random() * 8, 0.06);
      }, 260);
      this.cleanupFns.push(() => window.clearInterval(crackleId));
    } else if (mode === 'forest') {
      const breeze = createNoiseLayer('bandpass', 620, 0.65, 0.46, 0.34);
      const lfo = ctx.createOscillator();
      lfo.type = 'sine';
      lfo.frequency.value = 0.14;
      const lfoG = ctx.createGain();
      lfoG.gain.value = 220;
      lfo.connect(lfoG);
      lfoG.connect(breeze.filter.frequency);
      lfo.start();
      this.cleanupFns.push(() => {
        try {
          lfo.stop();
          lfo.disconnect();
        } catch {
          // ignore
        }
      });

      // Soft nocturnal pentatonic wind chimes in stereo reverb
      const chimeNotes = [587.33, 739.99, 880.0, 987.77, 1174.66];
      const chimeId = window.setInterval(() => {
        if (!this.ctx || this.activeMode !== 'forest') return;
        const note = chimeNotes[Math.floor(Math.random() * chimeNotes.length)];
        const pan = Math.random() * 1.5 - 0.75;
        playWarmFeltNote(note, this.ctx.currentTime + 0.02, 2.4, 0.032, pan);
      }, 2800);
      this.cleanupFns.push(() => window.clearInterval(chimeId));
    } else if (mode === 'pink-noise') {
      // Silky brown/pink focus blanket + gentle 10 Hz Alpha binaural harmonic bed (216 Hz / 226 Hz)
      createNoiseLayer('lowpass', 620, 0.45, 0.72, 0.15);

      const leftOsc = ctx.createOscillator();
      const rightOsc = ctx.createOscillator();
      const leftPan = ctx.createStereoPanner();
      const rightPan = ctx.createStereoPanner();
      const padGain = ctx.createGain();

      leftOsc.type = 'sine';
      rightOsc.type = 'sine';
      leftOsc.frequency.value = 216;
      rightOsc.frequency.value = 226; // 10 Hz Alpha focus beat
      leftPan.pan.value = -0.8;
      rightPan.pan.value = 0.8;
      padGain.gain.value = 0.032;

      leftOsc.connect(leftPan);
      rightOsc.connect(rightPan);
      leftPan.connect(padGain);
      rightPan.connect(padGain);
      padGain.connect(dryBus);
      padGain.connect(reverbSend);

      leftOsc.start();
      rightOsc.start();

      this.cleanupFns.push(() => {
        try {
          leftOsc.stop();
          rightOsc.stop();
          leftOsc.disconnect();
          rightOsc.disconnect();
        } catch {
          // ignore
        }
      });
    } else if (mode === 'brown-focus') {
      // Deep velvety brown-noise blanket (ultra-smooth low-end, zero hiss)
      createNoiseLayer('lowpass', 260, 0.45, 0.85, 0.08);
      createNoiseLayer('lowpass', 520, 0.4, 0.22, 0.12);
    } else if (mode === 'jazz-night') {
      // Late-night cozy jazz lounge: Dm9 -> G13 -> Cmaj9 -> A7alt + soft bass + brushed shimmer
      createNoiseLayer('lowpass', 420, 0.6, 0.18, 0.14);
      createNoiseLayer('highpass', 3200, 0.7, 0.025, 0.25);

      const jazzBars = [
        { bass: [73.42, 110.0], chord: [261.63, 329.63, 349.23, 440.0], top: [523.25, 587.33] },
        { bass: [98.0, 146.83], chord: [246.94, 329.63, 349.23, 440.0], top: [493.88, 392.0] },
        { bass: [65.41, 98.0], chord: [246.94, 293.66, 329.63, 392.0], top: [493.88, 440.0] },
        { bass: [110.0, 82.41], chord: [261.63, 311.13, 392.0, 466.16], top: [523.25, 440.0] },
      ];
      let barIdx = 0;
      const playJazzBar = () => {
        if (!this.ctx || this.activeMode !== 'jazz-night') return;
        const bar = jazzBars[barIdx % jazzBars.length];
        barIdx += 1;
        const now = this.ctx.currentTime + 0.04;

        // Soft upright bass two-note walk
        bar.bass.forEach((bf, bi) => {
          if (!this.ctx) return;
          const t = now + bi * 1.65;
          const osc = this.ctx.createOscillator();
          const filt = this.ctx.createBiquadFilter();
          const g = this.ctx.createGain();
          osc.type = 'triangle';
          osc.frequency.setValueAtTime(bf, t);
          filt.type = 'lowpass';
          filt.frequency.setValueAtTime(340, t);
          g.gain.setValueAtTime(0.0001, t);
          g.gain.linearRampToValueAtTime(0.2, t + 0.03);
          g.gain.exponentialRampToValueAtTime(0.0001, t + 1.5);
          osc.connect(filt);
          filt.connect(g);
          g.connect(dryBus);
          osc.start(t);
          osc.stop(t + 1.6);
        });

        bar.chord.forEach((cf, ci) => {
          playWarmFeltNote(cf, now + ci * 0.055, 2.9, 0.068, -0.3 + ci * 0.22);
        });
        playWarmFeltNote(bar.top[0], now + 1.1, 1.2, 0.048, 0.35);
        playWarmFeltNote(bar.top[1], now + 2.25, 1.3, 0.045, -0.25);
      };
      playJazzBar();
      const jId = window.setInterval(playJazzBar, 3400);
      this.cleanupFns.push(() => window.clearInterval(jId));
    } else if (mode === 'classical-piano') {
      // Flowing neoclassical minimalist felt piano ostinato (Am -> F -> C -> G)
      const patterns = [
        [220.0, 329.63, 440.0, 523.25, 440.0, 329.63, 493.88, 329.63],
        [174.61, 261.63, 349.23, 440.0, 349.23, 261.63, 392.0, 261.63],
        [196.0, 261.63, 329.63, 523.25, 392.0, 329.63, 440.0, 329.63],
        [196.0, 293.66, 392.0, 493.88, 392.0, 293.66, 440.0, 293.66],
      ];
      let pIdx = 0;
      const playOstinato = () => {
        if (!this.ctx || this.activeMode !== 'classical-piano') return;
        const seq = patterns[pIdx % patterns.length];
        pIdx += 1;
        const now = this.ctx.currentTime + 0.04;
        // Soft bass anchor
        playWarmFeltNote(seq[0] * 0.5, now, 3.3, 0.09, -0.15);
        seq.forEach((freq, idx) => {
          const pan = -0.32 + (idx / seq.length) * 0.64;
          playWarmFeltNote(freq, now + idx * 0.38, 1.75, 0.068, pan);
        });
      };
      playOstinato();
      const cId = window.setInterval(playOstinato, 3100);
      this.cleanupFns.push(() => window.clearInterval(cId));
    } else if (mode === 'guitar-chill') {
      // Warm nylon-string acoustic guitar fingerstyle chords over gentle evening breeze
      createNoiseLayer('bandpass', 580, 0.6, 0.14, 0.2);

      const playNylonNote = (freq: number, startTime: number, panVal: number) => {
        const pan = ctx.createStereoPanner();
        pan.pan.setValueAtTime(panVal, startTime);
        const filt = ctx.createBiquadFilter();
        filt.type = 'lowpass';
        filt.frequency.setValueAtTime(2200, startTime);
        filt.frequency.exponentialRampToValueAtTime(420, startTime + 1.4);

        const osc1 = ctx.createOscillator();
        osc1.type = 'triangle';
        osc1.frequency.setValueAtTime(freq, startTime);
        const osc2 = ctx.createOscillator();
        osc2.type = 'sine';
        osc2.frequency.setValueAtTime(freq * 2, startTime);
        const g2 = ctx.createGain();
        g2.gain.value = 0.18;

        const env = ctx.createGain();
        env.gain.setValueAtTime(0.0001, startTime);
        env.gain.linearRampToValueAtTime(0.085, startTime + 0.012);
        env.gain.exponentialRampToValueAtTime(0.0001, startTime + 1.85);

        osc1.connect(filt);
        osc2.connect(g2);
        g2.connect(filt);
        filt.connect(env);
        env.connect(pan);
        pan.connect(dryBus);
        pan.connect(reverbSend);
        osc1.start(startTime);
        osc2.start(startTime);
        osc1.stop(startTime + 1.9);
        osc2.stop(startTime + 1.9);
      };

      const guitarBars = [
        [164.81, 246.94, 329.63, 392.0, 493.88, 392.0],
        [146.83, 220.0, 293.66, 369.99, 440.0, 369.99],
        [130.81, 196.0, 261.63, 329.63, 392.0, 329.63],
        [146.83, 220.0, 261.63, 329.63, 392.0, 329.63],
      ];
      let gIdx = 0;
      const playGuitarBar = () => {
        if (!this.ctx || this.activeMode !== 'guitar-chill') return;
        const bar = guitarBars[gIdx % guitarBars.length];
        gIdx += 1;
        const now = this.ctx.currentTime + 0.04;
        bar.forEach((f, idx) => {
          playNylonNote(f, now + idx * 0.42, -0.35 + idx * 0.14);
        });
      };
      playGuitarBar();
      const gId = window.setInterval(playGuitarBar, 2600);
      this.cleanupFns.push(() => window.clearInterval(gId));
    } else if (mode === 'space-ambient') {
      // Lush drifting cosmic synth pad + crystalline reverb sparkles
      const padVoices = [
        { freq: 130.81, pan: -0.6 },
        { freq: 196.0, pan: 0.6 },
        { freq: 293.66, pan: -0.3 },
        { freq: 392.0, pan: 0.35 },
      ];
      padVoices.forEach((v, idx) => {
        const osc = ctx.createOscillator();
        const filt = ctx.createBiquadFilter();
        const pan = ctx.createStereoPanner();
        const g = ctx.createGain();
        osc.type = idx % 2 === 0 ? 'sine' : 'triangle';
        osc.frequency.value = v.freq;
        filt.type = 'lowpass';
        filt.frequency.value = 580;
        pan.pan.value = v.pan;
        g.gain.value = 0.045;

        const lfo = ctx.createOscillator();
        lfo.type = 'sine';
        lfo.frequency.value = 0.08 + idx * 0.025;
        const lfoG = ctx.createGain();
        lfoG.gain.value = 220;
        lfo.connect(lfoG);
        lfoG.connect(filt.frequency);

        osc.connect(filt);
        filt.connect(g);
        g.connect(pan);
        pan.connect(dryBus);
        pan.connect(reverbSend);
        osc.start();
        lfo.start();
        this.cleanupFns.push(() => {
          try {
            osc.stop();
            lfo.stop();
            osc.disconnect();
            lfo.disconnect();
          } catch {
            // ignore
          }
        });
      });

      const sparkles = [587.33, 659.25, 783.99, 987.77, 1174.66];
      const spId = window.setInterval(() => {
        if (!this.ctx || this.activeMode !== 'space-ambient') return;
        const freq = sparkles[Math.floor(Math.random() * sparkles.length)];
        playWarmFeltNote(freq, this.ctx.currentTime + 0.03, 3.2, 0.026, Math.random() * 1.4 - 0.7);
      }, 3100);
      this.cleanupFns.push(() => window.clearInterval(spId));
    } else if (mode === 'tibetan-zen') {
      // Tranquil mountain brook + resonant Tibetan singing bowls
      createNoiseLayer('bandpass', 740, 0.55, 0.38, 0.3);
      createNoiseLayer('lowpass', 260, 0.6, 0.25, 0.16);

      const bowlBases = [256.0, 288.0, 341.33, 384.0];
      let bowlIdx = 0;
      const strikeBowl = () => {
        if (!this.ctx || this.activeMode !== 'tibetan-zen') return;
        const base = bowlBases[bowlIdx % bowlBases.length];
        bowlIdx += 1;
        const now = this.ctx.currentTime + 0.04;
        const panVal = bowlIdx % 2 === 0 ? -0.35 : 0.35;

        [1, 2.756, 5.404].forEach((ratio, ri) => {
          if (!this.ctx) return;
          const osc = this.ctx.createOscillator();
          const pan = this.ctx.createStereoPanner();
          const g = this.ctx.createGain();
          osc.type = 'sine';
          osc.frequency.setValueAtTime(base * ratio, now);
          pan.pan.value = panVal;
          const amp = ri === 0 ? 0.075 : ri === 1 ? 0.028 : 0.01;
          const dur = ri === 0 ? 5.2 : ri === 1 ? 3.8 : 2.5;
          g.gain.setValueAtTime(0.0001, now);
          g.gain.linearRampToValueAtTime(amp, now + 0.06);
          g.gain.exponentialRampToValueAtTime(0.0001, now + dur);
          osc.connect(g);
          g.connect(pan);
          pan.connect(dryBus);
          pan.connect(reverbSend);
          osc.start(now);
          osc.stop(now + dur + 0.05);
        });
      };
      strikeBowl();
      const bId = window.setInterval(strikeBowl, 4800);
      this.cleanupFns.push(() => window.clearInterval(bId));
    }
  }

  stop() {
    this.activeMode = null;
    for (const fn of this.cleanupFns) {
      fn();
    }
    this.cleanupFns = [];
    if (this.masterGain) {
      try {
        this.masterGain.disconnect();
      } catch {
        // ignore
      }
      this.masterGain = null;
    }
  }
}

export const ambientFocusEngine = new AmbientFocusEngine();
