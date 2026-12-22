"use client";

import { useCallback, useEffect, useMemo, useRef, useState, useSyncExternalStore } from "react";
import type { Invite, Scene } from "@/lib/schema";
import { SceneBody, type SceneCtx } from "@/scenes/Scenes";
import { Fx, type FxKind } from "./fx";
import { sceneDefaults } from "./defaults";

/** Guest name from ?g=Sharma+family or #Sharma-family (read on the client only; the page itself is static). */
function readGuest(): string | null {
  let raw = new URLSearchParams(location.search).get("g") || "";
  if (!raw) {
    try {
      raw = decodeURIComponent(location.hash.slice(1)).replace(/-/g, " ");
    } catch {
      raw = "";
    }
  }
  const clean = raw.replace(/[<>]/g, "").trim().slice(0, 60);
  return clean || null;
}
const noSubscribe = () => () => {};

/**
 * Full-screen, scene-by-scene invite player (spec: openspec/specs/invite-player).
 * Scenes are rendered once; this component moves the "on"/"out" classes between them,
 * runs the timers, progress bars, gestures, music and the particle canvas.
 */
export default function Player({ invite }: { invite: Invite }) {
  const guest = useSyncExternalStore(noSubscribe, readGuest, () => null);
  const [answered, setAnswered] = useState<"yes" | "no" | null>(null);
  const [muted, setMuted] = useState(false);
  const api = useRef<{ show: (i: number, back?: boolean) => void; setFx: (k: FxKind) => void; mute: () => boolean; restart: () => void } | null>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const audioRef = useRef<HTMLAudioElement>(null);
  const audio2Ref = useRef<HTMLAudioElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  const scenes = useMemo(
    () =>
      invite.scenes.map((s) => {
        const d = sceneDefaults(invite.template, s);
        return { s, dur: s.dur ?? d.dur, tr: s.transition ?? d.transition, fx: s.fx ?? d.fx };
      }),
    [invite],
  );
  /* Play order: file order, or with namesFirst the names scene straight after the gate. Indexes are file positions. */
  const seq = useMemo(() => {
    const all = invite.scenes.map((_, i) => i);
    const n = invite.scenes.findIndex((s) => s.type === "names");
    return invite.namesFirst && n > 1 ? [0, n, ...all.filter((i) => i !== 0 && i !== n)] : all;
  }, [invite]);
  const timedCount = scenes.length - 1;
  const names = invite.scenes.find((s) => s.type === "names");
  const gateNames = names && names.type === "names" ? { first: names.first, joiner: names.joiner, second: names.second } : null;

  /* Fonts and gate artwork first (spec: Fonts and artwork ready before the gate): the stage stays hidden behind the
     background colour until every font the invite's text uses is loaded and the gate images are decoded. After 6 s the
     invite switches to its fallback fonts for the whole visit, so text never changes font once it is on screen. */
  useEffect(() => {
    const stage = stageRef.current!, root = stage.closest<HTMLElement>(".invite") ?? document.documentElement;
    let done = false;
    const ready = () => {
      if (done) return;
      done = true;
      root.dataset.ready = "";
      /* music downloads only once the gate is ready, so it never competes with the fonts and artwork */
      const a = audioRef.current;
      if (a && a.preload === "none") {
        a.preload = "auto";
        a.load();
      }
    };
    /* Wait for the real font faces only. next/font adds a "<family> Fallback" face (src: local(Arial)) to each stack;
       loading it fails where Arial is missing (most Android phones), so it is left out, as are system families. Each
       wanted face is loaded on its own; if any fails the gate waits for the 6 s fallback switch instead of showing early. */
    const real = new Set<string>();
    document.fonts.forEach((f) => {
      const fam = f.family.replace(/^["']|["']$/g, "");
      if (!/ Fallback$/.test(fam)) real.add(fam);
    });
    const want = new Map<string, Set<string>>();
    root.querySelectorAll<HTMLElement>("*").forEach((el) => {
      let txt = "";
      el.childNodes.forEach((n) => n.nodeType === 3 && (txt += n.textContent));
      txt = txt.trim();
      if (!txt) return;
      const cs = getComputedStyle(el);
      for (const raw of cs.fontFamily.split(",")) {
        const fam = raw.trim().replace(/^["']|["']$/g, "");
        if (!real.has(fam)) continue;
        const key = `${cs.fontStyle} ${cs.fontWeight} 40px "${fam}"`;
        const chars = want.get(key) ?? new Set<string>();
        for (const ch of txt) chars.add(ch);
        want.set(key, chars);
      }
    });
    const fonts = Promise.all(
      [...want].map(([font, chars]) =>
        document.fonts.load(font, [...chars].join("")).then((got) => {
          if (got.some((f) => f.status !== "loaded")) throw new Error(font);
        }),
      ),
    );
    /* the gate's background and ornament (reel-styles), decoded before they are shown */
    const rs = getComputedStyle(root);
    const urls = ["--rs-bg", "--orn"].map((k) => /url\(["']?([^"')]+)/.exec(rs.getPropertyValue(k))?.[1]).filter(Boolean) as string[];
    const art = Promise.all(
      urls.map((u) => {
        const im = new Image();
        im.src = u;
        return im.decode().catch(() => {});
      }),
    );
    let fontsIn = false;
    /* a failed face leaves fontsIn false: the 6 s switch then shows the fallback fonts for the whole visit */
    fonts.then(
      () => (fontsIn = true),
      () => {},
    );
    Promise.all([fonts, art]).then(ready, () => {});
    const t = window.setTimeout(() => {
      if (!fontsIn) root.dataset.fonts = "fallback";
      ready();
    }, 6000);
    return () => clearTimeout(t);
  }, []);

  useEffect(() => {
    const stage = stageRef.current!, music = audioRef.current, music2 = audio2Ref.current, cv = canvasRef.current!;
    const els = [...stage.querySelectorAll<HTMLElement>(":scope > .scene")];
    const fills = [...document.querySelectorAll<HTMLElement>("#bars b")];
    const bars = document.getElementById("bars")!, hint = document.getElementById("hint")!, muteBtn = document.getElementById("mute")!;
    const bokeh = document.getElementById("bokeh")!;
    const fx = new Fx(cv);
    /* cur: file index of the scene on screen; pos: its place in the play order */
    let cur = 0, pos = 0, t = 0, last = 0, held = false, started = false, raf = 0;
    const timers: number[] = [];

    function show(i: number, back = false) {
      const p = seq.indexOf(i);
      if (p < 0 || i === cur) return;
      const prev = els[cur], next = els[i];
      prev.classList.remove("on");
      prev.classList.add("out");
      timers.push(window.setTimeout(() => prev.classList.remove("out"), 1800));
      next.classList.forEach((c) => c.startsWith("tr-") && next.classList.remove(c));
      void next.offsetWidth;
      next.classList.add("on", "tr-" + (back ? "fade" : scenes[i].tr));
      cur = i;
      pos = p;
      t = 0;
      stage.dataset.cur = String(i);
      fx.set(scenes[i].fx as FxKind);
      fills.forEach((f, k) => (f.style.width = k < p - 1 ? "100%" : "0"));
      if (p === seq.length - 1) hint.classList.remove("show");
    }
    const step = (d: number) => {
      const p = pos + d;
      if (p >= 1 && p < seq.length) show(seq[p], d < 0);
    };
    api.current = {
      show: (p: number) => show(seq[p]),
      setFx: (k) => fx.set(k),
      /* mute or unmute both elements; returns the new muted state */
      mute: () => {
        const m = !(act?.muted ?? false);
        [music, music2].forEach((a) => a && (a.muted = m));
        return m;
      },
      restart: () => {
        if (!act) return;
        fadeAt = 0;
        idle?.pause();
        try {
          act.volume = VOL;
          act.currentTime = 0;
        } catch {}
      },
    };

    /* Seamless music (spec: Music control): each track is a loop body plus a 2 s tail that repeats the body's start.
       When the playing element reaches the tail, the other element starts at the same point of the body and the two
       cross-fade over 1 s. Where volume is fixed (iOS) the switch is a cut, on identical audio. */
    const TAIL = 2, VOL = 0.85;
    let act = music, idle = music2, fadeAt = 0;
    const canVol = (() => {
      if (!music) return false;
      music.volume = 0.5;
      const ok = music.volume === 0.5;
      music.volume = VOL;
      return ok;
    })();
    function tickMusic(now: number) {
      if (!act || !idle || !started || act.paused) return;
      const body = act.duration - TAIL;
      if (!fadeAt && body > 4 && act.currentTime >= body) {
        idle.currentTime = Math.max(0, act.currentTime - body);
        idle.muted = act.muted;
        idle.volume = canVol ? 0 : VOL;
        idle.play().catch(() => {});
        fadeAt = now;
        if (!canVol) {
          act.pause();
          [act, idle] = [idle, act];
          fadeAt = 0;
        }
      }
      if (fadeAt) {
        const k = Math.min(1, (now - fadeAt) / 1000);
        act.volume = VOL * Math.cos((k * Math.PI) / 2);
        idle.volume = VOL * Math.sin((k * Math.PI) / 2);
        if (k >= 1) {
          act.pause();
          act.volume = VOL;
          [act, idle] = [idle, act];
          fadeAt = 0;
        }
      }
    }

    /* real elapsed time (spec: Scene time is real time): every frame counts in full, however slow the device;
       only time with the tab hidden is left out (onVis resets the clock when the tab comes back) */
    function loop(now: number) {
      const dt = now - (last || now);
      last = now;
      tickMusic(now);
      if (started && !held) {
        const dur = scenes[cur].dur;
        if (dur) {
          t += dt;
          if (pos > 0 && fills[pos - 1]) fills[pos - 1].style.width = Math.min(100, (t / dur) * 100) + "%";
          if (t >= dur) step(1);
        }
      }
      fx.draw(Math.min(64, dt), started);
      raf = requestAnimationFrame(loop);
    }

    function open() {
      if (started) return;
      started = true;
      try {
        const r = document.documentElement.requestFullscreen?.({ navigationUI: "hide" });
        r?.catch(() => {});
      } catch {}
      if (music) {
        try {
          music.volume = VOL;
          music.play()?.catch(() => {});
        } catch {}
      }
      els[0].classList.add("open");
      /* the second element (for the seamless loop) loads once the first is playing */
      timers.push(
        window.setTimeout(() => {
          if (music2 && music2.preload === "none") {
            music2.preload = "auto";
            music2.load();
          }
        }, 6000),
      );
      muteBtn.style.display = music ? "block" : "none";
      bokeh.classList.add("show");
      fx.set("sparkle");
      timers.push(
        window.setTimeout(() => {
          step(1);
          bars.classList.add("show");
          hint.classList.add("show");
          timers.push(window.setTimeout(() => hint.classList.remove("show"), 5000));
        }, 1900),
      );
    }

    const seal = stage.querySelector<HTMLElement>("[data-open]");
    const onSeal = (e: Event) => {
      e.stopPropagation();
      open();
    };
    seal?.addEventListener("click", onSeal);

    let downAt = 0, sx = 0;
    const skip = (e: Event) => !started || !!(e.target as HTMLElement).closest("a,button");
    const onDown = (e: PointerEvent) => {
      if (skip(e)) return;
      downAt = performance.now();
      sx = e.clientX;
      held = true;
    };
    const onUp = (e: PointerEvent) => {
      held = false;
      if (skip(e) || !downAt) return;
      const long = performance.now() - downAt > 350, dx = e.clientX - sx;
      downAt = 0;
      if (Math.abs(dx) > 50) return step(dx < 0 ? 1 : -1);
      if (long) return;
      step(e.clientX < innerWidth * 0.3 ? -1 : 1);
    };
    const onCancel = () => {
      held = false;
      downAt = 0;
    };
    const onKey = (e: KeyboardEvent) => {
      /* before opening, only Enter and Space do anything: they open the invite */
      if (!started) {
        if ((e.key === "Enter" || e.key === " ") && stage.closest("[data-ready]")) {
          e.preventDefault();
          open();
        }
        return;
      }
      if (e.key === "ArrowRight") step(1);
      if (e.key === "ArrowLeft") step(-1);
    };
    const onResize = () => fx.size();
    /* safety net if a frame was missed at the loop point: carry on in the other element just after the tail */
    const onEnded = (e: Event) => {
      if (!act || !idle || e.target !== act) return;
      fadeAt = 0;
      idle.currentTime = TAIL;
      idle.volume = VOL;
      idle.muted = act.muted;
      idle.play().catch(() => {});
      [act, idle] = [idle, act];
    };
    /* pause music when the tab is hidden, resume when it comes back */
    const onVis = () => {
      if (!document.hidden) last = 0;
      if (!act || !started) return;
      if (document.hidden) {
        act.pause();
        idle?.pause();
        if (fadeAt) {
          [act, idle] = [idle ?? act, act];
          act.volume = VOL;
          fadeAt = 0;
        }
      } else if (!act.muted) act.play().catch(() => {});
    };

    addEventListener("pointerdown", onDown);
    addEventListener("pointerup", onUp);
    addEventListener("pointercancel", onCancel);
    addEventListener("keydown", onKey);
    addEventListener("resize", onResize);
    document.addEventListener("visibilitychange", onVis);
    music?.addEventListener("ended", onEnded);
    music2?.addEventListener("ended", onEnded);
    raf = requestAnimationFrame(loop);

    /* ?preview=N opens straight on scene N of the file and holds it there, settled (for reviews, screenshots and share images). */
    const pv = Number(new URLSearchParams(location.search).get("preview"));
    if (Number.isInteger(pv) && pv > 0 && pv < els.length) {
      started = true;
      held = true;
      stage.classList.add("pv");
      els[0].classList.add("open");
      bokeh.classList.add("show");
      show(pv);
      bars.classList.add("show");
      const hold = () => (held = true);
      timers.push(window.setInterval(hold, 200));
    }

    return () => {
      cancelAnimationFrame(raf);
      timers.forEach(clearTimeout);
      seal?.removeEventListener("click", onSeal);
      removeEventListener("pointerdown", onDown);
      removeEventListener("pointerup", onUp);
      removeEventListener("pointercancel", onCancel);
      removeEventListener("keydown", onKey);
      removeEventListener("resize", onResize);
      document.removeEventListener("visibilitychange", onVis);
      music?.removeEventListener("ended", onEnded);
      music2?.removeEventListener("ended", onEnded);
    };
  }, [scenes, seq]);

  const rsvp = invite.scenes[invite.scenes.length - 1] as Extract<Scene, { type: "rsvp" }>;
  const who = guest || "Our family";
  const msg = answered === "no" ? rsvp.noMessage : rsvp.yesMessage;
  const waHref = `https://wa.me/${rsvp.whatsapp ?? ""}?text=${encodeURIComponent(msg.replaceAll("{guest}", who))}`;

  const onAnswer = useCallback((yes: boolean) => {
    setAnswered(yes ? "yes" : "no");
    api.current?.setFx(yes ? "confetti" : "sparkle");
  }, []);
  const onReplay = useCallback(() => {
    setAnswered(null);
    api.current?.show(1);
    api.current?.restart();
  }, []);

  const ctx: SceneCtx = { guest, onAnswer, onReplay, sample: invite.sample, answered, waHref, names: gateNames };

  return (
    <>
      <div id="stage" ref={stageRef}>
        {scenes.map(({ s, dur }, i) => (
          <section
            key={i}
            id={s.id ?? `s${i}`}
            className={`scene sc-${s.type}${i === 0 ? " on" : ""}`}
            data-art={"art" in s ? s.art : "backdrop" in s ? s.backdrop : undefined}
            data-ink={s.ink}
            data-said={s.type === "rsvp" && answered ? "" : undefined}
            style={{ ...(s.bg ? { background: s.bg } : {}), ["--sd" as string]: `${(dur || 14000) / 1000}s` }}
          >
            {/* depth layers: drifting background, floating ornament; the light sweep sits above the content */}
            <div className="bgl" aria-hidden="true" />
            <div className="orn" aria-hidden="true" />
            <SceneBody s={s} ctx={ctx} />
            <div className="sweep" aria-hidden="true" />
          </section>
        ))}
      </div>
      <div id="vig" aria-hidden="true" />
      <div id="bokeh" aria-hidden="true">
        {Array.from({ length: 8 }, (_, i) => (
          <i key={i} />
        ))}
      </div>
      <canvas id="fx" ref={canvasRef} aria-hidden="true" />
      <div id="bars" aria-hidden="true">
        {Array.from({ length: timedCount }, (_, i) => (
          <i key={i}>
            <b />
          </i>
        ))}
      </div>
      {invite.music && (
        <button
          id="mute"
          aria-label={muted ? "Play music" : "Mute music"}
          onClick={(e) => {
            e.stopPropagation();
            setMuted(api.current?.mute() ?? false);
          }}
        >
          {muted ? "✕" : "♪"}
        </button>
      )}
      <div id="hint">Tap to go ahead · hold to pause</div>
      {invite.music && (
        <>
          <audio ref={audioRef} src={invite.music} preload="none" />
          <audio ref={audio2Ref} src={invite.music} preload="none" />
        </>
      )}
    </>
  );
}
