// Sound: tiny WebAudio blips, made only after a player gesture, and never required.
// A soft click for selecting, a warm chime when the lamp lights. Mute with M.
export function createAudio() {
  let context = null;
  let muted = false;

  function ensure() {
    if (context === null) {
      try {
        const AudioContext = window.AudioContext || window.webkitAudioContext;
        if (!AudioContext) return null;
        context = new AudioContext();
      } catch {
        return null;
      }
    }
    if (context.state === 'suspended') context.resume().catch(() => {});
    return context;
  }

  function blip(frequency, duration, gainValue) {
    if (muted) return;
    const ctx = ensure();
    if (ctx === null) return;
    try {
      const oscillator = ctx.createOscillator();
      const gain = ctx.createGain();
      oscillator.type = 'sine';
      oscillator.frequency.value = frequency;
      gain.gain.setValueAtTime(gainValue, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + duration);
      oscillator.connect(gain);
      gain.connect(ctx.destination);
      oscillator.start();
      oscillator.stop(ctx.currentTime + duration);
    } catch {
      // Sound is garnish: a failure here never stops the game.
    }
  }

  return {
    select() {
      blip(660, 0.08, 0.05);
    },
    use() {
      blip(440, 0.12, 0.06);
    },
    light() {
      blip(523, 0.3, 0.07);
      window.setTimeout(() => blip(784, 0.4, 0.07), 120);
    },
    toggleMute() {
      muted = !muted;
    },
  };
}
