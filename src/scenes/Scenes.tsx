"use client";

import { Fragment, useEffect, useState } from "react";
import type { Scene, SceneOf } from "@/lib/schema";
import { Backdrop, BlessingArt, EventArt, IconBadge, MapArt, StoryArt, v } from "@/art/Art";

export type SceneCtx = {
  guest: string | null;
  onAnswer: (yes: boolean) => void;
  onReplay: () => void;
  sample: boolean;
  answered: "yes" | "no" | null;
  waHref: string;
  /** names from the names scene, shown on the gate so the first screen is never empty */
  names: { first: string; joiner: string; second?: string } | null;
};

const sub = (s: string, guest: string) => s.replaceAll("{guest}", guest);
/** a short last word never sits alone on the last line ("Will you join us?") */
const tieLast = (t: string) => t.replace(/ (\S{1,4})$/, "\u00a0$1");

/** "Saturday, 20 November · 8:30 PM": "PM" stays with its digits, and a line too long for the screen breaks only at the dot */
function When({ text }: { text: string }) {
  const segs = text.replace(/(\d) (AM|PM|am|pm)\b/g, "$1\u00a0$2").split(" · ");
  return (
    <>
      {segs.map((p, i) => (
        <Fragment key={i}>
          {i > 0 && " "}
          <span className="seg">{p + (i < segs.length - 1 ? "\u00a0·" : "")}</span>
        </Fragment>
      ))}
    </>
  );
}

function Gate({ s, ctx }: { s: SceneOf<"gate">; ctx: SceneCtx }) {
  return (
    <>
      <div className="gatetop">
        <div className="cap">{s.eyebrow}</div>
        <div className="guest">{ctx.guest || s.defaultGuest}</div>
      </div>
      <div className="doors">
        <div className="door l" />
        <div className="door r" />
      </div>
      {ctx.names && (
        <div className="gatenames" style={v({ len: ctx.names.first.length + (ctx.names.second ? ctx.names.second.length + 3 : 0) })}>
          {ctx.names.first}
          {ctx.names.second && (
            <>
              {" "}
              <span className="amp">{ctx.names.joiner}</span> {ctx.names.second}
            </>
          )}
        </div>
      )}
      <button className="seal" data-open aria-label="Open the invitation">
        {s.monogram}
      </button>
      <div className="gatecap">
        <div className="cap">{s.cta}</div>
        <div className="small">{s.note}</div>
      </div>
    </>
  );
}

function Blessing({ s }: { s: SceneOf<"blessing"> }) {
  return (
    <>
      <div className="rays" />
      <div className="inner">
        {s.invocation && <div className="hi a blur" style={v({ d: ".3s" })}>{s.invocation}</div>}
        <div className="txt a" style={v({ d: "1.4s" })}>
          {s.lines.map((l, i) => (
            <span key={i}>{i > 0 && <br />}{l}</span>
          ))}
        </div>
        <BlessingArt kind={s.art} />
      </div>
    </>
  );
}

function Names({ s }: { s: SceneOf<"names"> }) {
  return (
    <>
      <Backdrop kind={s.backdrop} />
      <div className={s.backdrop === "none" ? "inner" : "inner lifted"}>
        <div className="cap a" style={v({ d: ".8s" })}>{s.eyebrow}</div>
        <div className="names a blur" style={v({ d: "1.4s", len: s.first.length })}>{s.first}</div>
        {s.second && (
          <>
            <div className="cap a pop joiner" style={v({ d: "2.4s" })}>{s.joiner}</div>
            <div className="names a blur" style={v({ d: "2.8s", len: s.second.length })}>{s.second}</div>
          </>
        )}
        <div className="txt a" style={v({ d: "3.8s" })}>{s.line}</div>
      </div>
    </>
  );
}

function Story({ s }: { s: SceneOf<"story"> }) {
  return (
    <div className="inner">
      {s.year && <div className="year a fade" style={v({ d: ".2s" })}>{s.year}</div>}
      {s.icon ? <IconBadge kind={s.icon} /> : <StoryArt kind={s.art ?? "ring"} />}
      <div className="big a" style={v({ d: "1s" })}>{s.title}</div>
      <div className="txt a" style={v({ d: "1.6s" })}>{s.text}</div>
    </div>
  );
}

/** Calendar parts from the ISO string itself, so the card shows the venue's local date wherever the guest is. */
function parts(at: string) {
  const [y, m, d] = at.slice(0, 10).split("-").map(Number);
  const dt = new Date(Date.UTC(y, m - 1, d));
  return {
    month: dt.toLocaleString("en-GB", { month: "long", timeZone: "UTC" }) + " " + y,
    day: d,
    weekday: dt.toLocaleString("en-GB", { weekday: "long", timeZone: "UTC" }),
  };
}

function Countdown({ at }: { at: string }) {
  const [now, setNow] = useState<number | null>(null);
  useEffect(() => {
    const tick = () => setNow(Date.now());
    const first = setTimeout(tick, 0);
    const id = setInterval(tick, 1000);
    return () => {
      clearTimeout(first);
      clearInterval(id);
    };
  }, []);
  const s = now === null ? 0 : Math.max(0, (new Date(at).getTime() - now) / 1000);
  const cells: [number, string][] = [
    [Math.floor(s / 86400), "days"],
    [Math.floor((s % 86400) / 3600), "hours"],
    [Math.floor((s % 3600) / 60), "minutes"],
    [Math.floor(s % 60), "seconds"],
  ];
  return (
    <div className="count a" style={v({ d: "2.6s" })} aria-label="Countdown">
      {cells.map(([n, l]) => (
        <div key={l}>
          <b suppressHydrationWarning>{now === null ? "–" : n}</b>
          <span>{l}</span>
        </div>
      ))}
    </div>
  );
}

function DateScene({ s }: { s: SceneOf<"date"> }) {
  const p = parts(s.at);
  return (
    <div className="inner">
      <div className="cap a" style={v({ d: ".3s" })}>{s.eyebrow}</div>
      <div className="cal a pop" style={v({ d: ".5s" })}>
        <div className="m">{p.month}</div>
        <div className="d">{p.day}</div>
        <div className="w">{p.weekday}</div>
      </div>
      <div className="txt a" style={v({ d: "2s" })}>{s.line}</div>
      {s.countdown && <Countdown at={s.at} />}
    </div>
  );
}

function EventScene({ s }: { s: SceneOf<"event"> }) {
  return (
    <div className="inner">
      <EventArt kind={s.art} />
      <div className="cap a" style={v({ d: ".4s" })}>{s.eyebrow}</div>
      <h1 className="a blur" style={v({ d: ".8s", len: s.name.length })}>{s.name}</h1>
      <div className="evbox a" style={v({ d: "1.6s" })}>
        <div className="when"><When text={s.when} /></div>
        <div className="where">{s.where}</div>
      </div>
    </div>
  );
}

function Venue({ s }: { s: SceneOf<"venue"> }) {
  return (
    <div className="inner">
      <MapArt />
      <div className="cap a" style={v({ d: ".4s" })}>{s.eyebrow}</div>
      <h1 className="a blur place" style={v({ d: ".8s" })}>{s.place}</h1>
      <div className="txt a" style={v({ d: "1.4s" })}>{s.text}</div>
      {s.mapUrl && (
        <div className="row a" style={v({ d: "2s" })}>
          <a className="btn map" href={s.mapUrl} target="_blank" rel="noopener noreferrer">{s.mapLabel}</a>
        </div>
      )}
    </div>
  );
}

function Rsvp({ s, ctx }: { s: SceneOf<"rsvp">; ctx: SceneCtx }) {
  const dear = ctx.guest ? sub(s.dear, ctx.guest) : s.defaultDear;
  return (
    <div className="inner">
      <div className="cap a dear" style={v({ d: ".3s" })}>{dear}</div>
      <div className="names a blur" style={v({ d: ".8s", len: s.heading.length })}>{tieLast(s.heading)}</div>
      <div className="txt a" style={v({ d: "1.6s" })}>{s.text}</div>
      <div className="swap a" style={v({ d: "2.2s" })}>
        <div className="row ask">
          <button className="btn solid" onClick={() => ctx.onAnswer(true)}>{s.yes}</button>
          <button className="btn" onClick={() => ctx.onAnswer(false)}>{s.no}</button>
        </div>
        <div className="thanks">
          <div className="thx">Thank you</div>
          <div className="txt">{ctx.answered === "no" ? s.thanksNo : ctx.answered === "yes" ? s.thanksYes : "\u00a0"}</div>
          <div className="row" style={{ marginTop: 4 }}>
            <a className="btn solid" href={ctx.waHref} target="_blank" rel="noopener noreferrer">{s.whatsappLabel}</a>
          </div>
        </div>
      </div>
      <div className="row a" style={{ ...v({ d: "2.6s" }), marginTop: 14 }}>
        <button className="btn" onClick={ctx.onReplay}>Watch again</button>
      </div>
      <div className="small a" style={{ ...v({ d: "3s" }), marginTop: 8 }}>
        {ctx.sample ? "Sample invite with made-up names · " : ""}Made with love by Nimantran Studio
      </div>
    </div>
  );
}

export function SceneBody({ s, ctx }: { s: Scene; ctx: SceneCtx }) {
  switch (s.type) {
    case "gate": return <Gate s={s} ctx={ctx} />;
    case "blessing": return <Blessing s={s} />;
    case "names": return <Names s={s} />;
    case "story": return <Story s={s} />;
    case "date": return <DateScene s={s} />;
    case "event": return <EventScene s={s} />;
    case "venue": return <Venue s={s} />;
    case "rsvp": return <Rsvp s={s} ctx={ctx} />;
  }
}
