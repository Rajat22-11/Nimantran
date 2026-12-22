/** One canvas of particle effects behind the chrome and above the scenes. Ported from the approved demo. */
export type FxKind = "none" | "sparkle" | "fireworks" | "petals" | "petals-rose" | "petals-pastel" | "confetti" | "lanterns" | "stars" | "bubbles";

type P = { kill?: number; k: string; x: number; y: number; vx: number; vy: number; r: number; vr: number; s: number; age: number; life: number; c: string; ph: number };

const rnd = (a: number, b: number) => a + Math.random() * (b - a);
const pick = <T,>(a: T[]) => a[Math.floor(Math.random() * a.length)];
const RATE: Record<FxKind, number> = { petals: 0.5, "petals-rose": 0.45, "petals-pastel": 0.4, sparkle: 0.5, confetti: 1.4, lanterns: 0.06, stars: 0.35, bubbles: 0.12, fireworks: 0, none: 0 };

export class Fx {
  kind: FxKind = "none";
  private parts: P[] = [];
  private spawn = 0;
  private W = 0;
  private H = 0;
  private cx: CanvasRenderingContext2D;
  private r = 1;
  /** true once something was drawn since the last clear, so an idle canvas is not cleared every frame */
  private dirty = false;
  /** reduced motion: no particles at all */
  private still = false;
  constructor(private cv: HTMLCanvasElement) {
    this.cx = cv.getContext("2d")!;
    const mq = matchMedia("(prefers-reduced-motion: reduce)");
    this.still = mq.matches;
    mq.addEventListener?.("change", (e) => {
      this.still = e.matches;
      if (e.matches) this.parts = [];
    });
    this.size();
  }
  size() {
    /* soft particles do not need full retina resolution: at most 1.5 device pixels per CSS pixel */
    const r = (this.r = Math.min(1.5, devicePixelRatio || 1));
    this.W = innerWidth;
    this.H = innerHeight;
    this.cv.width = this.W * r;
    this.cv.height = this.H * r;
    this.cx.setTransform(r, 0, 0, r, 0, 0);
  }
  set(k: FxKind) {
    if (this.still) k = "none";
    if (k !== this.kind) for (const p of this.parts) if (p.kill === undefined) p.kill = 45; // older effect fades out in about 0.75 s
    this.kind = k;
    if (k === "fireworks") this.spawn = 600;
  }
  private p(o: Partial<P>): P {
    return { k: "", x: 0, y: 0, vx: 0, vy: 0, r: 0, vr: 0, s: 4, age: 0, life: 100, c: "#fff", ph: 0, ...o };
  }
  private burst(x: number, y: number) {
    const hue = pick([42, 330, 190, 20, 280]);
    for (let i = 0; i < 70; i++) {
      const a = rnd(0, 6.28), vv = rnd(1.2, 4.6);
      this.parts.push(this.p({ k: "spark", x, y, vx: Math.cos(a) * vv, vy: Math.sin(a) * vv, life: rnd(60, 100), c: `hsl(${hue + rnd(-15, 15)},100%,${rnd(60, 80)}%)` }));
    }
  }
  private add() {
    const { W, H } = this, k = this.kind;
    if (k === "petals" || k === "petals-rose" || k === "petals-pastel") {
      const c = k === "petals" ? ["#ff8c00", "#ffb300", "#ffd23f"] : k === "petals-rose" ? ["#c8102e", "#e83a5a", "#ff6b81"] : ["#ffc8dd", "#ffafcc", "#bde0fe", "#cdeac0"];
      this.parts.push(this.p({ k: "petal", x: rnd(-20, W), y: -20, vx: rnd(-0.4, 0.8), vy: rnd(1, 2.2), r: rnd(0, 6.28), vr: rnd(-0.06, 0.06), s: rnd(6, 11), life: 900, c: pick(c) }));
    }
    if (k === "sparkle") this.parts.push(this.p({ k: "twinkle", x: rnd(0, W), y: rnd(0, H), life: rnd(40, 90), s: rnd(1.5, 4), c: "#fff3c4" }));
    if (k === "stars") this.parts.push(this.p({ k: "twinkle", x: rnd(0, W), y: rnd(0, H * 0.7), life: rnd(60, 120), s: rnd(1.5, 3.5), c: pick(["#ffffff", "#fff1b8", "#ffd6e7"]) }));
    if (k === "confetti") this.parts.push(this.p({ k: "conf", x: rnd(0, W), y: -10, vx: rnd(-1, 1), vy: rnd(2, 4), r: rnd(0, 6.28), vr: rnd(-0.2, 0.2), life: 600, c: pick(["#ffd36b", "#ff4fd8", "#6be2ff", "#7dff8a", "#ff8c00"]) }));
    if (k === "lanterns") this.parts.push(this.p({ k: "lantern", x: rnd(0, W), y: H + 30, vx: rnd(-0.2, 0.2), vy: -rnd(0.5, 1.1), life: 1400, s: rnd(10, 20), ph: rnd(0, 6.28) }));
    if (k === "bubbles") this.parts.push(this.p({ k: "bubble", x: rnd(0, W), y: H + 20, vx: rnd(-0.2, 0.2), vy: -rnd(0.4, 1), life: 1400, s: rnd(6, 16), ph: rnd(0, 6.28) }));
  }
  draw(dt: number, running: boolean) {
    const { cx, W, H, r } = this;
    const rate = this.still ? 0 : RATE[this.kind] || 0;
    if (!this.parts.length && !(running && (rate || this.kind === "fireworks"))) {
      if (this.dirty) {
        cx.setTransform(r, 0, 0, r, 0, 0);
        cx.clearRect(0, 0, W, H);
        this.dirty = false;
      }
      return;
    }
    cx.setTransform(r, 0, 0, r, 0, 0);
    cx.clearRect(0, 0, W, H);
    this.dirty = true;
    if (running) {
      let n = (rate * dt) / 16;
      while (n > 0) {
        if (Math.random() < n) this.add();
        n -= 1;
      }
      if (this.kind === "fireworks" && !this.still) {
        this.spawn += dt;
        if (this.spawn > 750) {
          this.spawn = 0;
          this.burst(rnd(W * 0.15, W * 0.85), rnd(H * 0.08, H * 0.38));
        }
      }
    }
    const k = dt / 16;
    this.parts = this.parts.filter((p) => {
      p.age += k;
      if (p.kill !== undefined) p.kill -= k;
      return p.age < p.life && p.y < H + 40 && p.y > -80 && (p.kill === undefined || p.kill > 0);
    });
    if (this.parts.length > 700) this.parts.splice(0, this.parts.length - 700);
    /* transforms and alpha are set directly per particle (no save/restore) */
    const at = (x: number, y: number, a: number) => {
      const c = Math.cos(a) * r, s = Math.sin(a) * r;
      cx.setTransform(c, s, -s, c, x * r, y * r);
    };
    for (const p of this.parts) {
      const f = p.age / p.life;
      const fade = p.kill === undefined ? 1 : Math.max(0, p.kill / 45);
      if (p.k === "spark") {
        p.vy += 0.035; p.vx *= 0.985; p.vy *= 0.985; p.x += p.vx; p.y += p.vy;
        cx.setTransform(r, 0, 0, r, 0, 0);
        cx.globalAlpha = (1 - f) * fade; cx.fillStyle = p.c; cx.beginPath(); cx.arc(p.x, p.y, 2.2, 0, 6.28); cx.fill();
      } else if (p.k === "petal" || p.k === "conf") {
        p.x += p.vx + Math.sin(p.age / 30) * 0.6; p.y += p.vy; p.r += p.vr;
        at(p.x, p.y, p.r);
        cx.globalAlpha = 0.9 * fade; cx.fillStyle = p.c; cx.beginPath();
        if (p.k === "petal") cx.ellipse(0, 0, p.s, p.s * 0.55, 0, 0, 6.28); else cx.rect(-4, -2.5, 8, 5);
        cx.fill();
      } else if (p.k === "twinkle") {
        at(p.x, p.y, 0.785);
        cx.globalAlpha = Math.sin(f * Math.PI) * fade; cx.fillStyle = p.c;
        cx.fillRect(-p.s / 2, -p.s * 2, p.s, p.s * 4); cx.fillRect(-p.s * 2, -p.s / 2, p.s * 4, p.s);
      } else if (p.k === "lantern") {
        p.x += p.vx + Math.sin(p.age / 50 + p.ph) * 0.3; p.y += p.vy;
        cx.setTransform(r, 0, 0, r, 0, 0);
        cx.globalAlpha = Math.min(1, p.age / 60) * 0.9 * fade;
        const g = cx.createRadialGradient(p.x, p.y, 1, p.x, p.y, p.s * 2.4);
        g.addColorStop(0, "#ffd27acc"); g.addColorStop(1, "#ff8a0000");
        cx.fillStyle = g; cx.beginPath(); cx.arc(p.x, p.y, p.s * 2.4, 0, 6.28); cx.fill();
        cx.fillStyle = "#ffb347"; cx.fillRect(p.x - p.s / 2, p.y - p.s * 0.7, p.s, p.s * 1.3);
      } else if (p.k === "bubble") {
        p.x += p.vx + Math.sin(p.age / 40 + p.ph) * 0.5; p.y += p.vy;
        cx.setTransform(r, 0, 0, r, 0, 0);
        const al = Math.min(1, p.age / 60) * 0.6 * fade;
        cx.globalAlpha = al; cx.strokeStyle = "#ffffff"; cx.lineWidth = 1.5;
        cx.beginPath(); cx.arc(p.x, p.y, p.s, 0, 6.28); cx.stroke();
        cx.globalAlpha = al * 0.8; cx.beginPath(); cx.arc(p.x - p.s * 0.35, p.y - p.s * 0.35, p.s * 0.18, 0, 6.28); cx.fillStyle = "#fff"; cx.fill();
      }
    }
    cx.globalAlpha = 1;
    cx.setTransform(r, 0, 0, r, 0, 0);
  }
}
