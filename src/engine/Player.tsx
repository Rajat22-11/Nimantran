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
  const api = useRef<{ show: (i: number, back?: boolean) => void; setFx: (k: FxKind) => void } | null>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const audioRef = useRef<HTMLAudioElement>(null);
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

  useEffect(() => {
    const stage = stageRef.current!, music = audioRef.current, cv = canvasRef.current!;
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
    api.current = { show: (p: number) => show(seq[p]), setFx: (k) => fx.set(k) };

    function loop(now: number) {
      const dt = Math.min(64, now - (last || now));
      last = now;
      if (started && !held) {
        const dur = scenes[cur].dur;
        if (dur) {
          t += dt;
          if (pos > 0 && fills[pos - 1]) fills[pos - 1].style.width = Math.min(100, (t / dur) * 100) + "%";
          if (t >= dur) step(1);
        }
      }
      fx.draw(dt, started);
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
          music.volume = 0.85;
          music.play()?.catch(() => {});
        } catch {}
      }
      els[0].classList.add("open");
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
      if (!started && (e.key === "Enter" || e.key === " ")) return open();
      if (e.key === "ArrowRight") step(1);
      if (e.key === "ArrowLeft") step(-1);
    };
    const onResize = () => fx.size();
    const onEnded = () => {
      if (!music) return;
      music.currentTime = 0;
      music.play().catch(() => {});
    };
    /* pause music when the tab is hidden, resume when it comes back */
    const onVis = () => {
      if (!music || !started) return;
      if (document.hidden) music.pause();
      else if (!music.muted) music.play().catch(() => {});
    };

    addEventListener("pointerdown", onDown);
    addEventListener("pointerup", onUp);
    addEventListener("pointercancel", onCancel);
    addEventListener("keydown", onKey);
    addEventListener("resize", onResize);
    document.addEventListener("visibilitychange", onVis);
    music?.addEventListener("ended", onEnded);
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
    if (audioRef.current) {
      try {
        audioRef.current.currentTime = 0;
      } catch {}
    }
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
            const a = audioRef.current;
            if (!a) return;
            a.muted = !a.muted;
            setMuted(a.muted);
          }}
        >
          {muted ? "✕" : "♪"}
        </button>
      )}
      <div id="hint">Tap to go ahead · hold to pause</div>
      {invite.music && <audio ref={audioRef} src={invite.music} preload="auto" />}
    </>
  );
}
