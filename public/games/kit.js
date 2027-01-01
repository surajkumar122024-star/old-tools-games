// Shared polish: sound, mute, pause, particles, shake
(() => {
  let ac, muted = false;
  try { muted = localStorage.getItem("ot-muted") === "1"; } catch {}
  const notes = { tap: [[330, .05]], jump: [[300, .06], [450, .08]], good: [[520, .07], [780, .12]], hit: [[140, .2]], over: [[300, .15], [220, .15], [150, .3]] };
  const fx = window.fx = {
    paused: false,
    play(name) {
      if (muted) return;
      try {
        ac = ac || new (window.AudioContext || window.webkitAudioContext)();
        ac.resume();
        let t = ac.currentTime;
        for (const [freq, len] of notes[name]) {
          const o = ac.createOscillator(), g = ac.createGain();
          o.type = "square"; o.frequency.value = freq;
          g.gain.setValueAtTime(.06, t); g.gain.exponentialRampToValueAtTime(.001, t + len);
          o.connect(g).connect(ac.destination); o.start(t); o.stop(t + len); t += len;
        }
      } catch {}
    },
    burst(x, y, color) {
      for (let i = 0; i < 14; i++) {
        const p = document.createElement("i"), a = Math.random() * 7, d = 25 + Math.random() * 45;
        p.style.cssText = `position:fixed;left:${x}px;top:${y}px;width:6px;height:6px;background:${color};pointer-events:none`;
        document.body.append(p);
        p.animate([{ transform: "none", opacity: 1 }, { transform: `translate(${Math.cos(a) * d}px,${Math.sin(a) * d}px)`, opacity: 0 }], 450).onfinish = () => p.remove();
      }
    },
    shake() {
      document.querySelector("canvas").animate([0, -8, 7, -5, 3, 0].map(v => ({ transform: `translateX(${v}px)` })), 280);
    }
  };
  addEventListener("DOMContentLoaded", () => {
    const bar = document.createElement("div"), veil = document.createElement("button");
    bar.style.cssText = "position:fixed;right:6px;top:40px;display:flex;gap:6px;z-index:3";
    veil.textContent = "PAUSED. Tap to resume";
    veil.style.cssText = "position:fixed;inset:0;display:none;z-index:2;border:0;background:rgba(0,0,0,.8);color:#FFD23F;font:bold 18px monospace";
    const button = (label, click) => {
      const b = document.createElement("button");
      b.textContent = label;
      b.style.cssText = "min-width:40px;height:34px;border:2px solid #3CE0D0;border-radius:6px;background:#1B1464;color:#F5F3FF;font:bold 12px monospace";
      b.onpointerdown = e => e.preventDefault();
      b.onclick = () => click(b);
      bar.append(b);
    };
    const pause = on => { fx.paused = on; veil.style.display = on ? "block" : "none"; };
    button(muted ? "OFF" : "SND", b => {
      muted = !muted; b.textContent = muted ? "OFF" : "SND";
      try { localStorage.setItem("ot-muted", muted ? "1" : "0"); } catch {}
    });
    button("II", () => pause(true));
    veil.onclick = () => pause(false);
    document.body.append(bar, veil);
    document.addEventListener("visibilitychange", () => { if (document.hidden) pause(true); });
  });
  addEventListener("keydown", e => {
    if (e.key === "p" || e.key === "P") document.querySelector(fx.paused ? "body > button" : "body > div button:last-child")?.click();
    else if (fx.paused) { e.preventDefault(); e.stopImmediatePropagation(); }
  });
})();
