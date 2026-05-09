let _ctx = null;
function getCtx() {
  if (typeof window === "undefined") return null;
  const AudioCtx = window.AudioContext || window.webkitAudioContext;
  if (!AudioCtx) return null;
  if (!_ctx) _ctx = new AudioCtx();
  return _ctx;
}

export function initAudio() {
  try {
    const ctx = getCtx();
    if (!ctx) return;
    if (ctx.state === "suspended") {
      ctx.resume().catch(() => {});
    }
  } catch (e) {
    // ignore
  }
}

export function playBeep({ freq = 880, duration = 180, volume = 0.12 } = {}) {
  try {
    const ctx = getCtx();
    if (!ctx) return;
    const o = ctx.createOscillator();
    const g = ctx.createGain();
    o.type = "sine";
    o.frequency.value = freq;
    g.gain.value = volume;
    o.connect(g);
    g.connect(ctx.destination);
    o.start();
    setTimeout(() => {
      try {
        o.stop();
      } catch (e) {}
    }, duration);
  } catch (e) {
    console.warn("playBeep failed", e);
  }
}

// Two-tone pattern for fallback
export function playTwoTone() {
  try {
    playBeep({ freq: 880, duration: 160, volume: 0.12 });
    setTimeout(() => playBeep({ freq: 1320, duration: 140, volume: 0.12 }), 180);
  } catch (e) {
    console.warn("playTwoTone failed", e);
  }
}

// Try audio files (several candidates) then fall back to tones
export async function playNotificationSound(opts = {}) {
  try {
    if (typeof window === "undefined") return;
    const files = ["/notification.mp3", "/notification.ogg", "/sounds/notification.mp3"];
    for (const f of files) {
      try {
        const audio = new Audio(f);
        audio.volume = typeof opts.volume === "number" ? opts.volume : 0.75;
        await audio.play();
        return;
      } catch (e) {
        // try next
      }
    }
    // if all file plays failed, ensure audio context resumed and play tones
    try {
      const ctx = getCtx();
      if (ctx && ctx.state === "suspended") await ctx.resume();
    } catch {}
    playTwoTone();
  } catch (e) {
    try {
      playTwoTone();
    } catch (e2) {
      console.warn("Notification sound completely failed", e, e2);
    }
  }
}
