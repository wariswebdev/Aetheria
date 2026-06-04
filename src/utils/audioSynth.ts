/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export class AmbientSynth {
  private ctx: AudioContext | null = null;
  private masterGain: GainNode | null = null;
  private activeNodes: { [key: string]: any } = {};
  private updateInterval: any = null;

  constructor() {
    // AudioContext is initialized lazily upon first interaction
  }

  private initContext() {
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || (window as any).webkitAudioContext;
      if (!AudioCtx) return false;
      this.ctx = new AudioCtx();
      this.masterGain = this.ctx.createGain();
      this.masterGain.gain.setValueAtTime(0.3, this.ctx.currentTime);
      this.masterGain.connect(this.ctx.destination);
    }
    if (this.ctx.state === 'suspended') {
      this.ctx.resume();
    }
    return true;
  }

  setVolume(volume: number) {
    if (!this.ctx || !this.masterGain) return;
    this.masterGain.gain.setTargetAtTime(volume, this.ctx.currentTime, 0.2);
  }

  stop() {
    if (this.updateInterval) {
      clearInterval(this.updateInterval);
      this.updateInterval = null;
    }

    // Stop all active generators
    Object.keys(this.activeNodes).forEach((key) => {
      try {
        const item = this.activeNodes[key];
        if (item.stop) item.stop();
        if (item.disconnect) item.disconnect();
      } catch (e) {
        // Safe catch for nodes already stopped
      }
    });
    this.activeNodes = {};

    if (this.ctx && this.ctx.state === 'running') {
      // Suspend context to optimize CPU
      this.ctx.suspend();
    }
  }

  start(type: 'wind' | 'rain' | 'forest' | 'bowl' | 'ocean') {
    this.stop();
    const initialized = this.initContext();
    if (!initialized || !this.ctx || !this.masterGain) return;

    if (type === 'wind') {
      this.generateWind();
    } else if (type === 'rain') {
      this.generateRain();
    } else if (type === 'ocean') {
      this.generateOcean();
    } else if (type === 'bowl') {
      this.generateBowl();
    }
  }

  // Generate beautiful organic Wind
  private generateWind() {
    if (!this.ctx || !this.masterGain) return;

    const bufferSize = 2 * this.ctx.sampleRate;
    const noiseBuffer = this.ctx.createBuffer(1, bufferSize, this.ctx.sampleRate);
    const output = noiseBuffer.getChannelData(0);
    
    // Pink noise generation
    let b0 = 0, b1 = 0, b2 = 0, b3 = 0, b4 = 0, b5 = 0, b6 = 0;
    for (let i = 0; i < bufferSize; i++) {
      const white = Math.random() * 2 - 1;
      b0 = 0.99886 * b0 + white * 0.0555179;
      b1 = 0.99332 * b1 + white * 0.0750759;
      b2 = 0.96900 * b2 + white * 0.1538520;
      b3 = 0.86650 * b3 + white * 0.3104856;
      b4 = 0.55000 * b4 + white * 0.5329522;
      b5 = -0.7616 * b5 - white * 0.0168980;
      output[i] = b0 + b1 + b2 + b3 + b4 + b5 + b6 + white * 0.5362;
      output[i] *= 0.11; // scale back
      b6 = white * 0.115926;
    }

    const noiseSource = this.ctx.createBufferSource();
    noiseSource.buffer = noiseBuffer;
    noiseSource.loop = true;

    // Filter to simulate gusts
    const filter = this.ctx.createBiquadFilter();
    filter.type = 'bandpass';
    filter.Q.setValueAtTime(2.0, this.ctx.currentTime);
    filter.frequency.setValueAtTime(250, this.ctx.currentTime);

    noiseSource.connect(filter);
    filter.connect(this.masterGain);
    noiseSource.start();

    this.activeNodes['source'] = noiseSource;
    this.activeNodes['filter'] = filter;

    // Modulate wind gusts slowly using interval
    let lfoTime = 0;
    this.updateInterval = setInterval(() => {
      if (!this.ctx || !filter) return;
      const t = this.ctx.currentTime;
      // Combine multiple sine waves for unpredictable natural swell
      lfoTime += 0.05;
      const f1 = Math.sin(lfoTime * 0.5) * 120;
      const f2 = Math.cos(lfoTime * 1.2) * 50;
      const centerFreq = 220 + f1 + f2;
      filter.frequency.setTargetAtTime(centerFreq, t, 0.4);
    }, 50);
  }

  // Generate soothing rain taps
  private generateRain() {
    if (!this.ctx || !this.masterGain) return;

    // Generate brown noise base layer
    const bufferSize = 2 * this.ctx.sampleRate;
    const noiseBuffer = this.ctx.createBuffer(1, bufferSize, this.ctx.sampleRate);
    const output = noiseBuffer.getChannelData(0);
    
    let lastOut = 0.0;
    for (let i = 0; i < bufferSize; i++) {
      const white = Math.random() * 2 - 1;
      output[i] = (lastOut + (0.02 * white)) / 1.02;
      lastOut = output[i];
      output[i] *= 3.5; // compensation gain
    }

    const rainSource = this.ctx.createBufferSource();
    rainSource.buffer = noiseBuffer;
    rainSource.loop = true;

    const rainFilter = this.ctx.createBiquadFilter();
    rainFilter.type = 'lowpass';
    rainFilter.frequency.setValueAtTime(800, this.ctx.currentTime);

    rainSource.connect(rainFilter);
    rainFilter.connect(this.masterGain);
    rainSource.start();

    this.activeNodes['source'] = rainSource;
    this.activeNodes['filter'] = rainFilter;

    // Fast random rain drops synthesizer
    this.updateInterval = setInterval(() => {
      if (!this.ctx || !this.masterGain) return;
      // High-pass filtered mini envelopes
      const osc = this.ctx.createOscillator();
      const filter = this.ctx.createBiquadFilter();
      const gain = this.ctx.createGain();

      osc.type = 'triangle';
      osc.frequency.setValueAtTime(1000 + Math.random() * 2500, this.ctx.currentTime);

      filter.type = 'bandpass';
      filter.frequency.setValueAtTime(2200 + Math.random() * 1500, this.ctx.currentTime);
      filter.Q.setValueAtTime(12.0, this.ctx.currentTime);

      gain.gain.setValueAtTime(0.0, this.ctx.currentTime);
      gain.gain.linearRampToValueAtTime(0.015 + Math.random() * 0.025, this.ctx.currentTime + 0.002);
      gain.gain.exponentialRampToValueAtTime(0.0001, this.ctx.currentTime + 0.04 + Math.random() * 0.06);

      osc.connect(filter);
      filter.connect(gain);
      gain.connect(this.masterGain);

      osc.start();
      osc.stop(this.ctx.currentTime + 0.2);

      // Clean up nodes as they finish playing
      setTimeout(() => {
        try {
          osc.disconnect();
          filter.disconnect();
          gain.disconnect();
        } catch (e) {}
      }, 300);
    }, 45);
  }

  // Generate Slow Tidal Ocean Breeze
  private generateOcean() {
    if (!this.ctx || !this.masterGain) return;

    // Create pink noise
    const bufferSize = 2 * this.ctx.sampleRate;
    const noiseBuffer = this.ctx.createBuffer(1, bufferSize, this.ctx.sampleRate);
    const output = noiseBuffer.getChannelData(0);
    
    let b0 = 0, b1 = 0, b2 = 0, b3 = 0, b4 = 0, b5 = 0, b6 = 0;
    for (let i = 0; i < bufferSize; i++) {
      const white = Math.random() * 2 - 1;
      b0 = 0.99886 * b0 + white * 0.0555179;
      b1 = 0.99332 * b1 + white * 0.0750759;
      b2 = 0.96900 * b2 + white * 0.1538520;
      b3 = 0.86650 * b3 + white * 0.3104856;
      b4 = 0.55000 * b4 + white * 0.5329522;
      b5 = -0.7616 * b5 - white * 0.0168980;
      output[i] = b0 + b1 + b2 + b3 + b4 + b5 + b6 + white * 0.5362;
      output[i] *= 0.15;
      b6 = white * 0.115926;
    }

    const oceanSource = this.ctx.createBufferSource();
    oceanSource.buffer = noiseBuffer;
    oceanSource.loop = true;

    const oceanFilter = this.ctx.createBiquadFilter();
    oceanFilter.type = 'lowpass';
    oceanFilter.frequency.setValueAtTime(320, this.ctx.currentTime);

    const oceanGain = this.ctx.createGain();
    oceanGain.gain.setValueAtTime(0.04, this.ctx.currentTime);

    oceanSource.connect(oceanFilter);
    oceanFilter.connect(oceanGain);
    oceanGain.connect(this.masterGain);
    oceanSource.start();

    this.activeNodes['source'] = oceanSource;
    this.activeNodes['filter'] = oceanFilter;
    this.activeNodes['gain'] = oceanGain;

    // Slowly modulate ocean tide volume (approx 6-second breath cycles)
    let oceanTime = 0;
    this.updateInterval = setInterval(() => {
      if (!this.ctx || !oceanGain || !oceanFilter) return;
      oceanTime += 0.05;
      // Coherence cycle: 5.5s cycle mimics breath-driven heart rate variability
      const ease = Math.sin(oceanTime * (Math.PI / 2.75)); // cycle period of 5.5s
      const volumeLevel = 0.02 + ((ease + 1) * 0.5) * 0.12; 
      const filterFreq = 250 + ((ease + 1) * 0.5) * 400; // surf crashes are brighter/louder

      oceanGain.gain.setTargetAtTime(volumeLevel, this.ctx.currentTime, 0.4);
      oceanFilter.frequency.setTargetAtTime(filterFreq, this.ctx.currentTime, 0.6);
    }, 50);
  }

  // Generate ringing bronze hand singing bowl
  private generateBowl() {
    if (!this.ctx || !this.masterGain) return;

    // Root fundamental tone at 144Hz (deep soothing sound)
    // 2nd partial at 2.7x (388.8Hz) - metallic bowl ring
    // 3rd partial at 5.4x (777.6Hz) - bright shimmer
    const partials = [
      { f: 144, v: 0.12 },
      { f: 234, v: 0.06 },
      { f: 388, v: 0.04 },
      { f: 576, v: 0.02 },
      { f: 777, v: 0.015 }
    ];

    const oscNodes: OscillatorNode[] = [];
    const oscGains: GainNode[] = [];

    // Create custom slow beat frequency nodes so the sound feels like an organic warm bowl
    partials.forEach((part, idx) => {
      if (!this.ctx) return;
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();

      // Add micro vibrato via slow detunes
      osc.type = 'sine';
      osc.frequency.setValueAtTime(part.f + (Math.sin(idx) * 0.15), this.ctx.currentTime);

      gain.gain.setValueAtTime(part.v, this.ctx.currentTime);

      osc.connect(gain);
      gain.connect(this.masterGain);

      osc.start();
      oscNodes.push(osc);
      oscGains.push(gain);

      this.activeNodes[`osc_${idx}`] = osc;
      this.activeNodes[`gain_${idx}`] = gain;
    });

    // Ringing vibration (tremolo) at around 0.5 Hz to represent singing bowl friction
    let bowlTime = 0;
    this.updateInterval = setInterval(() => {
      if (!this.ctx) return;
      bowlTime += 0.05;
      
      oscGains.forEach((gainNode, idx) => {
        if (!this.ctx) return;
        const baseline = partials[idx].v;
        const tremolo = Math.sin(bowlTime * 1.5 + idx) * 0.008;
        gainNode.gain.setValueAtTime(Math.max(0.0001, baseline + tremolo), this.ctx.currentTime);
      });
    }, 50);
  }
}

let globalSynth: AmbientSynth | null = null;
export function getAmbientSynth(): AmbientSynth {
  if (!globalSynth) {
    globalSynth = new AmbientSynth();
  }
  return globalSynth;
}
