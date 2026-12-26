// Inspector Blunder's Maths Lab — Web Audio Detective SFX Engine (Zero External Files)

(function (global) {
  let ctx = null;
  let muted = false;

  function getCtx() {
    if (muted) return null;
    if (!ctx) {
      const AC = global.AudioContext || global.webkitAudioContext;
      if (!AC) return null;
      ctx = new AC();
    }
    if (ctx.state === "suspended") ctx.resume().catch(() => {});
    return ctx;
  }

  function tone(f1, f2, dur, type = "triangle", peak = 0.16, delay = 0) {
    const c = getCtx();
    if (!c) return;
    const now = c.currentTime + delay;
    const osc = c.createOscillator();
    const g = c.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(f1, now);
    if (f2 !== f1) osc.frequency.exponentialRampToValueAtTime(Math.max(25, f2), now + dur);
    g.gain.setValueAtTime(0.0001, now);
    g.gain.linearRampToValueAtTime(peak, now + 0.015);
    g.gain.exponentialRampToValueAtTime(0.0001, now + dur);
    osc.connect(g);
    g.connect(c.destination);
    osc.start(now);
    osc.stop(now + dur + 0.02);
  }

  function playClick() {
    tone(520, 440, 0.04, "sine", 0.08);
  }

  function playLaser() {
    tone(1100, 320, 0.22, "sawtooth", 0.09);
    tone(880, 1320, 0.14, "sine", 0.12, 0.08);
  }

  function playCorrect() {
    [523.25, 659.25, 783.99, 1046.5].forEach((n, i) => {
      tone(n, n, 0.15, "triangle", 0.17, i * 0.065);
    });
  }

  function playStamp() {
    // Satisfying rubber-stamp THUNK on an innocent suspect!
    tone(170, 62, 0.12, "square", 0.14, 0.12);
    tone(440, 660, 0.1, "triangle", 0.12, 0.22);
  }

  function playNudge() {
    // Cheeky "uh-oh" comic double boing
    tone(330, 240, 0.14, "triangle", 0.16, 0);
    tone(250, 175, 0.18, "triangle", 0.16, 0.13);
  }

  function playBlunderCatch() {
    // Busted! Crisp buzzer-ding!
    tone(620, 880, 0.11, "triangle", 0.16, 0);
    tone(880, 1174, 0.15, "sine", 0.15, 0.09);
  }

  function playCaseSolved() {
    // Playful spy-jazz victory riff!
    const notes = [
      [392.0, 0.0, 0.12],
      [466.16, 0.12, 0.12],
      [523.25, 0.24, 0.12],
      [622.25, 0.36, 0.12],
      [783.99, 0.5, 0.35],
      [659.25, 0.82, 0.12],
      [783.99, 0.96, 0.42]
    ];
    notes.forEach(([f, d, dur]) => {
      tone(f, f, dur, "triangle", 0.18, d);
      tone(f * 0.5, f * 0.5, dur, "sine", 0.08, d);
    });
  }

  global.BlunderSound = {
    isMuted: () => muted,
    setMuted: (m) => { muted = Boolean(m); },
    playClick,
    playLaser,
    playCorrect,
    playStamp,
    playNudge,
    playBlunderCatch,
    playCaseSolved
  };
})(typeof window !== "undefined" ? window : globalThis);
