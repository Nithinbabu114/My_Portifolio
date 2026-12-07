/**
 * Optional Serene Japanese Pentatonic Ambient Soundscape (Web Audio API)
 * Disabled by default; starts only on explicit user click.
 * Uses zero external audio files so it never breaks or 404s.
 */

class AmbientSoundEngine {
  private ctx: AudioContext | null = null;
  private masterGain: GainNode | null = null;
  private windNode: AudioNode | null = null;
  private droneOscs: OscillatorNode[] = [];
  private chimeTimer: number | null = null;
  private active = false;

  // Japanese In-sen pentatonic scale frequencies (D, Eb, G, A, C)
  private readonly notes = [293.66, 311.13, 392.0, 440.0, 523.25, 587.33];

  public isPlaying(): boolean {
    return this.active;
  }

  public start(): boolean {
    if (this.active) return true;
    const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
    if (!AudioCtx) return false;

    const ctx = new AudioCtx();
    const master = ctx.createGain();
    master.gain.setValueAtTime(0.0001, ctx.currentTime);
    master.gain.exponentialRampToValueAtTime(0.09, ctx.currentTime + 1.8);
    master.connect(ctx.destination);

    // Subtle mountain breeze via soft band-passed pink-ish noise
    const bufferSize = ctx.sampleRate * 3;
    const noiseBuffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
    const data = noiseBuffer.getChannelData(0);
    let lastOut = 0;
    for (let i = 0; i < bufferSize; i++) {
      const white = Math.random() * 2 - 1;
      data[i] = (lastOut + 0.02 * white) / 1.02;
      lastOut = data[i];
      data[i] *= 0.8;
    }

    const noise = ctx.createBufferSource();
    noise.buffer = noiseBuffer;
    noise.loop = true;

    const windFilter = ctx.createBiquadFilter();
    windFilter.type = 'bandpass';
    windFilter.frequency.setValueAtTime(340, ctx.currentTime);
    windFilter.Q.setValueAtTime(1.4, ctx.currentTime);

    const windGain = ctx.createGain();
    windGain.gain.setValueAtTime(0.18, ctx.currentTime);

    noise.connect(windFilter);
    windFilter.connect(windGain);
    windGain.connect(master);
    noise.start();

    // Soft warm fifth drone (D2 + A2)
    const droneFreqs = [73.42, 110.0];
    const oscs: OscillatorNode[] = [];
    for (const freq of droneFreqs) {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, ctx.currentTime);
      gain.gain.setValueAtTime(0.09, ctx.currentTime);
      osc.connect(gain);
      gain.connect(master);
      osc.start();
      oscs.push(osc);
    }

    this.ctx = ctx;
    this.masterGain = master;
    this.windNode = noise;
    this.droneOscs = oscs;
    this.active = true;

    const playChime = () => {
      if (!this.ctx || !this.masterGain || !this.active) return;
      const now = this.ctx.currentTime;
      const freq = this.notes[Math.floor(Math.random() * this.notes.length)];

      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(freq, now);

      gain.gain.setValueAtTime(0.0001, now);
      gain.gain.linearRampToValueAtTime(0.08, now + 0.08);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + 3.2);

      osc.connect(gain);
      gain.connect(this.masterGain);
      osc.start(now);
      osc.stop(now + 3.3);

      const nextDelay = 3600 + Math.random() * 3800;
      this.chimeTimer = window.setTimeout(playChime, nextDelay);
    };

    this.chimeTimer = window.setTimeout(playChime, 900);
    return true;
  }

  public stop(): void {
    if (!this.active) return;
    this.active = false;

    if (this.chimeTimer !== null) {
      window.clearTimeout(this.chimeTimer);
      this.chimeTimer = null;
    }

    if (this.ctx && this.masterGain) {
      const ctx = this.ctx;
      const master = this.masterGain;
      try {
        master.gain.cancelScheduledValues(ctx.currentTime);
        master.gain.setValueAtTime(Math.max(master.gain.value, 0.0001), ctx.currentTime);
        master.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + 0.45);
      } catch {
        // Ignore fade errors if context is closing
      }

      window.setTimeout(() => {
        try {
          this.droneOscs.forEach((o) => o.stop());
          if (this.windNode && 'stop' in this.windNode && typeof (this.windNode as AudioBufferSourceNode).stop === 'function') {
            (this.windNode as AudioBufferSourceNode).stop();
          }
          ctx.close();
        } catch {
          // Safe cleanup
        }
        this.droneOscs = [];
        this.windNode = null;
        this.ctx = null;
        this.masterGain = null;
      }, 500);
    }
  }
}

export const ambientSoundEngine = new AmbientSoundEngine();
