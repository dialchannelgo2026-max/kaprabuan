/* ==========================================================================
   KADATUAN SUNDA - Gamelan Degung & Kacapi Suling Sound Ambient Engine
   ========================================================================== */

class SundaAudioEngine {
  constructor() {
    this.isPlaying = false;
    this.audioContext = null;
    this.oscillatorInterval = null;
    
    // Pentatonic Pelog / Degung Frequencies (Hz): Da, Mi, Na, Ti, La
    this.degungScale = [261.63, 293.66, 349.23, 392.00, 440.00, 523.25];
  }

  init() {
    this.widget = document.getElementById('audio-widget');
    this.toggleBtn = document.getElementById('audio-toggle-btn');
    this.soundwave = document.getElementById('soundwave-anim');

    if (this.toggleBtn) {
      this.toggleBtn.addEventListener('click', () => this.toggleAudio());
    }
  }

  toggleAudio() {
    if (this.isPlaying) {
      this.stop();
    } else {
      this.play();
    }
  }

  play() {
    if (!this.audioContext) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      this.audioContext = new AudioCtx();
    }

    if (this.audioContext.state === 'suspended') {
      this.audioContext.resume();
    }

    this.isPlaying = true;
    if (this.soundwave) this.soundwave.classList.remove('paused');
    if (this.toggleBtn) this.toggleBtn.innerHTML = '<i class="fas fa-volume-up"></i>';

    // Start ambient Degung chime synthesizer loop
    this.startDegungSynthesizer();
  }

  stop() {
    this.isPlaying = false;
    if (this.soundwave) this.soundwave.classList.add('paused');
    if (this.toggleBtn) this.toggleBtn.innerHTML = '<i class="fas fa-volume-mute"></i>';

    if (this.oscillatorInterval) {
      clearInterval(this.oscillatorInterval);
      this.oscillatorInterval = null;
    }
  }

  startDegungSynthesizer() {
    // Play an initial soothing resonant bronze bell note
    this.playBellNote(this.degungScale[0], 2.5);

    this.oscillatorInterval = setInterval(() => {
      if (!this.isPlaying) return;
      
      // Randomly pick notes from Degung Pentatonic scale to simulate gentle Kacapi Degung strum
      const note = this.degungScale[Math.floor(Math.random() * this.degungScale.length)];
      const duration = 1.5 + Math.random() * 2;
      this.playBellNote(note, duration);

      // Occasional octave chime
      if (Math.random() > 0.6) {
        setTimeout(() => {
          if (this.isPlaying) {
            this.playBellNote(note * 2, 1.2);
          }
        }, 400);
      }
    }, 2800);
  }

  playBellNote(freq, duration) {
    try {
      const osc = this.audioContext.createOscillator();
      const gain = this.audioContext.createGain();

      // Warm sine + harmonic warmth
      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, this.audioContext.currentTime);

      // Envelope: Fast attack, long decaying decay like bronze Gamelan chime
      gain.gain.setValueAtTime(0.001, this.audioContext.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.15, this.audioContext.currentTime + 0.08);
      gain.gain.exponentialRampToValueAtTime(0.0001, this.audioContext.currentTime + duration);

      osc.connect(gain);
      gain.connect(this.audioContext.destination);

      osc.start();
      osc.stop(this.audioContext.currentTime + duration);
    } catch (e) {
      console.warn("Audio Context playback error", e);
    }
  }
}

window.sundaAudio = new SundaAudioEngine();
