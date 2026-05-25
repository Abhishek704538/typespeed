// Web Audio API mechanical keyboard sound synthesizer
let audioCtx = null;
let masterVolume = 0.5;
let activeSoundType = "clicky"; // clicky, tactile, linear, bubble

const initAudio = () => {
  if (!audioCtx) {
    audioCtx = new (window.AudioContext || window.webkitAudioContext)();
  }
  if (audioCtx.state === "suspended") {
    audioCtx.resume();
  }
};

export const setSoundType = (type) => {
  activeSoundType = type;
};

export const setVolume = (volume) => {
  masterVolume = Math.max(0, Math.min(1, volume));
};

export const playKeySound = (key) => {
  try {
    initAudio();
    if (!audioCtx || masterVolume === 0) return;

    const now = audioCtx.currentTime;
    
    // Create gain node for envelope
    const gainNode = audioCtx.createGain();
    gainNode.gain.setValueAtTime(0, now);
    
    // Audio synthesis options depending on type
    if (activeSoundType === "clicky") {
      // Cherry MX Blue style click
      // High pitch click + lower thud
      const osc1 = audioCtx.createOscillator();
      const osc2 = audioCtx.createOscillator();
      const filter = audioCtx.createBiquadFilter();
      
      osc1.type = "triangle";
      osc2.type = "sine";
      
      // Pitch variant for spacebar
      if (key === " ") {
        osc1.frequency.setValueAtTime(140, now); // deeper thud
        osc2.frequency.setValueAtTime(600, now); // click
        gainNode.gain.linearRampToValueAtTime(masterVolume * 0.8, now + 0.002);
        gainNode.gain.exponentialRampToValueAtTime(0.001, now + 0.08);
      } else if (key === "Backspace") {
        osc1.frequency.setValueAtTime(180, now);
        osc2.frequency.setValueAtTime(800, now);
        gainNode.gain.linearRampToValueAtTime(masterVolume * 0.7, now + 0.002);
        gainNode.gain.exponentialRampToValueAtTime(0.001, now + 0.06);
      } else {
        // Standard keys
        const randomPitchOffset = Math.random() * 40 - 20;
        osc1.frequency.setValueAtTime(260 + randomPitchOffset, now);
        osc2.frequency.setValueAtTime(1200 + randomPitchOffset * 3, now);
        gainNode.gain.linearRampToValueAtTime(masterVolume * 0.6, now + 0.001);
        gainNode.gain.exponentialRampToValueAtTime(0.001, now + 0.04);
      }
      
      filter.type = "bandpass";
      filter.frequency.setValueAtTime(1000, now);
      filter.Q.setValueAtTime(1, now);
      
      osc1.connect(gainNode);
      osc2.connect(filter);
      filter.connect(gainNode);
      
      gainNode.connect(audioCtx.destination);
      
      osc1.start(now);
      osc2.start(now);
      osc1.stop(now + 0.1);
      osc2.stop(now + 0.1);
      
    } else if (activeSoundType === "tactile") {
      // Cherry MX Brown style - quieter, low frequency thud
      const osc = audioCtx.createOscillator();
      osc.type = "sine";
      
      if (key === " ") {
        osc.frequency.setValueAtTime(100, now);
        gainNode.gain.linearRampToValueAtTime(masterVolume * 0.8, now + 0.003);
        gainNode.gain.exponentialRampToValueAtTime(0.001, now + 0.09);
      } else if (key === "Backspace") {
        osc.frequency.setValueAtTime(130, now);
        gainNode.gain.linearRampToValueAtTime(masterVolume * 0.7, now + 0.003);
        gainNode.gain.exponentialRampToValueAtTime(0.001, now + 0.07);
      } else {
        const randomPitchOffset = Math.random() * 20 - 10;
        osc.frequency.setValueAtTime(160 + randomPitchOffset, now);
        gainNode.gain.linearRampToValueAtTime(masterVolume * 0.5, now + 0.002);
        gainNode.gain.exponentialRampToValueAtTime(0.001, now + 0.05);
      }
      
      osc.connect(gainNode);
      gainNode.connect(audioCtx.destination);
      osc.start(now);
      osc.stop(now + 0.1);
      
    } else if (activeSoundType === "linear") {
      // Red linear switch - soft pop
      const osc = audioCtx.createOscillator();
      const filter = audioCtx.createBiquadFilter();
      
      osc.type = "triangle";
      filter.type = "lowpass";
      filter.frequency.setValueAtTime(300, now);
      
      if (key === " ") {
        osc.frequency.setValueAtTime(110, now);
        gainNode.gain.linearRampToValueAtTime(masterVolume * 0.5, now + 0.004);
        gainNode.gain.exponentialRampToValueAtTime(0.001, now + 0.1);
      } else {
        const randomPitchOffset = Math.random() * 15 - 7;
        osc.frequency.setValueAtTime(180 + randomPitchOffset, now);
        gainNode.gain.linearRampToValueAtTime(masterVolume * 0.4, now + 0.003);
        gainNode.gain.exponentialRampToValueAtTime(0.001, now + 0.06);
      }
      
      osc.connect(filter);
      filter.connect(gainNode);
      gainNode.connect(audioCtx.destination);
      
      osc.start(now);
      osc.stop(now + 0.12);
      
    } else if (activeSoundType === "bubble") {
      // Bubble wrap pop / digital bubble pop
      const osc = audioCtx.createOscillator();
      osc.type = "sine";
      
      if (key === " ") {
        osc.frequency.setValueAtTime(300, now);
        osc.frequency.exponentialRampToValueAtTime(150, now + 0.08);
        gainNode.gain.linearRampToValueAtTime(masterVolume * 0.7, now + 0.005);
        gainNode.gain.exponentialRampToValueAtTime(0.001, now + 0.1);
      } else {
        const randomPitchOffset = Math.random() * 100 - 50;
        osc.frequency.setValueAtTime(500 + randomPitchOffset, now);
        osc.frequency.exponentialRampToValueAtTime(250 + randomPitchOffset / 2, now + 0.05);
        gainNode.gain.linearRampToValueAtTime(masterVolume * 0.6, now + 0.003);
        gainNode.gain.exponentialRampToValueAtTime(0.001, now + 0.06);
      }
      
      osc.connect(gainNode);
      gainNode.connect(audioCtx.destination);
      
      osc.start(now);
      osc.stop(now + 0.12);
    }
  } catch (error) {
    console.warn("Audio playback error:", error);
  }
};
