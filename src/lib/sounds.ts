// 8-bit sound effects using Web Audio API

let audioContext: AudioContext | null = null;

function getAudioContext(): AudioContext {
  if (!audioContext) {
    audioContext = new (window.AudioContext || (window as typeof window & { webkitAudioContext: typeof AudioContext }).webkitAudioContext)();
  }
  return audioContext;
}

// Play a simple 8-bit beep
export function playBeep(frequency: number = 440, duration: number = 0.1, volume: number = 0.3) {
  try {
    const ctx = getAudioContext();
    const oscillator = ctx.createOscillator();
    const gainNode = ctx.createGain();

    oscillator.connect(gainNode);
    gainNode.connect(ctx.destination);

    oscillator.type = "square"; // Square wave for that 8-bit sound
    oscillator.frequency.setValueAtTime(frequency, ctx.currentTime);

    gainNode.gain.setValueAtTime(volume, ctx.currentTime);
    gainNode.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + duration);

    oscillator.start(ctx.currentTime);
    oscillator.stop(ctx.currentTime + duration);
  } catch {
    // Silently fail if audio is not supported
  }
}

// Button click sound
export function playClick() {
  playBeep(800, 0.05, 0.2);
}

// Button hover sound
export function playHover() {
  playBeep(600, 0.03, 0.1);
}

// Success/confirm sound (like collecting a coin)
export function playSuccess() {
  try {
    const ctx = getAudioContext();
    const now = ctx.currentTime;

    // Two-note success jingle
    [880, 1320].forEach((freq, i) => {
      const oscillator = ctx.createOscillator();
      const gainNode = ctx.createGain();

      oscillator.connect(gainNode);
      gainNode.connect(ctx.destination);

      oscillator.type = "square";
      oscillator.frequency.setValueAtTime(freq, now + i * 0.1);

      gainNode.gain.setValueAtTime(0.2, now + i * 0.1);
      gainNode.gain.exponentialRampToValueAtTime(0.01, now + i * 0.1 + 0.15);

      oscillator.start(now + i * 0.1);
      oscillator.stop(now + i * 0.1 + 0.15);
    });
  } catch {
    // Silently fail
  }
}

// Error sound
export function playError() {
  try {
    const ctx = getAudioContext();
    const now = ctx.currentTime;

    // Descending error tone
    [400, 300].forEach((freq, i) => {
      const oscillator = ctx.createOscillator();
      const gainNode = ctx.createGain();

      oscillator.connect(gainNode);
      gainNode.connect(ctx.destination);

      oscillator.type = "square";
      oscillator.frequency.setValueAtTime(freq, now + i * 0.1);

      gainNode.gain.setValueAtTime(0.2, now + i * 0.1);
      gainNode.gain.exponentialRampToValueAtTime(0.01, now + i * 0.1 + 0.15);

      oscillator.start(now + i * 0.1);
      oscillator.stop(now + i * 0.1 + 0.15);
    });
  } catch {
    // Silently fail
  }
}

// Konami code success - epic 8-bit fanfare!
export function playKonamiSuccess() {
  try {
    const ctx = getAudioContext();
    const now = ctx.currentTime;

    // Classic power-up jingle
    const notes = [
      { freq: 523, time: 0 },      // C5
      { freq: 659, time: 0.1 },    // E5
      { freq: 784, time: 0.2 },    // G5
      { freq: 1047, time: 0.3 },   // C6
      { freq: 784, time: 0.45 },   // G5
      { freq: 1047, time: 0.55 },  // C6
    ];

    notes.forEach(({ freq, time }) => {
      const oscillator = ctx.createOscillator();
      const gainNode = ctx.createGain();

      oscillator.connect(gainNode);
      gainNode.connect(ctx.destination);

      oscillator.type = "square";
      oscillator.frequency.setValueAtTime(freq, now + time);

      gainNode.gain.setValueAtTime(0.25, now + time);
      gainNode.gain.exponentialRampToValueAtTime(0.01, now + time + 0.12);

      oscillator.start(now + time);
      oscillator.stop(now + time + 0.12);
    });
  } catch {
    // Silently fail
  }
}

// Navigation sound
export function playNavigate() {
  playBeep(1000, 0.04, 0.15);
}

// Toggle sound (for theme toggle)
export function playToggle() {
  try {
    const ctx = getAudioContext();
    const oscillator = ctx.createOscillator();
    const gainNode = ctx.createGain();

    oscillator.connect(gainNode);
    gainNode.connect(ctx.destination);

    oscillator.type = "square";
    oscillator.frequency.setValueAtTime(500, ctx.currentTime);
    oscillator.frequency.setValueAtTime(700, ctx.currentTime + 0.05);

    gainNode.gain.setValueAtTime(0.15, ctx.currentTime);
    gainNode.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.1);

    oscillator.start(ctx.currentTime);
    oscillator.stop(ctx.currentTime + 0.1);
  } catch {
    // Silently fail
  }
}
