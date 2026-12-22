"""Write the OpenSpec artifacts of one add-invite-<slug> change per invite file (for invites made with
`npm run import:reel`), so every sample goes through its own change as the project rules ask.

    npx openspec new change add-invite-<slug>
    python -I tools/reel-styles/propose_invites.py <slug> [more slugs] [--design-dir <invites/insta/designs>]

For each slug it reads the planned invite (content/invites/<slug>.json, or --from <folder>, e.g. a dry run of import:reel) and writes, into openspec/changes/add-invite-<slug>/,
proposal.md, specs/invites/<slug>/spec.md (one requirement per scene group with the exact text guests see)
and tasks.md. It does not create, validate or archive the change; run the OpenSpec commands for that.
"""
import argparse
import json
import pathlib
from datetime import date

REPO = pathlib.Path(__file__).resolve().parents[2]
MONTHS = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"]
WEEKDAYS = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"]


def q(s):
    return f'"{s}"'


def write(slug, design_dir, src):
    inv = json.loads((pathlib.Path(src) / f"{slug}.json").read_text())
    sc = inv["scenes"]
    by = lambda t: [s for s in sc if s["type"] == t]  # noqa: E731
    gate, bless, names, stories, dt, events, venue, rsvp = (by("gate")[0], by("blessing")[0], by("names")[0], by("story"),
                                                              by("date")[0], by("event"), by("venue")[0], by("rsvp")[0])
    pair = names["first"] + (f' {names.get("joiner", "&")} {names["second"]}' if names.get("second") else "")
    y, m, d = (int(x) for x in dt["at"][:10].split("-"))
    day = date(y, m, d)
    hhmm = dt["at"][11:16]
    occasion = inv["title"].split("·")[-1].strip().removesuffix(" invite")
    city = venue["place"]
    design = next((p.name for p in pathlib.Path(design_dir).glob("*.json") if json.loads(p.read_text()).get("style") == inv["palette"]), None) if design_dir else None
    cdir = REPO / "openspec/changes" / f"add-invite-{slug}"
    (cdir / "specs/invites" / slug).mkdir(parents=True, exist_ok=True)

    (cdir / "proposal.md").write_text(f"""# Proposal

## Why

One sample invite for every Instagram Reel design style, so a visitor who taps through from the {inv["palette"]} Reel lands on the same look as a full invite.

## What Changes

- New invite `/{slug}/`: sample {occasion.lower()} of {pair} (made-up names), {city}, {inv["tagline"].split("·")[-1].strip()}.
- Template `reel-styles`, palette `{inv["palette"]}`, names first, music `{inv.get("music", "none")}` (original, made for this invite only).
- Content converted from the Reel design{f" `{design}`" if design else ""} with `npm run import:reel` by Claude; awaiting Rajat's review in the pull request.

## Capabilities

### New Capabilities

- `invites/{slug}`: what guests see in this invite.

### Modified Capabilities

None.

## Impact

content/invites/{slug}.json, public/music/{slug}.mp3, public/og/{slug}*.jpg.
""")

    inv_line = f' with "{bless["invocation"]}"' if bless.get("invocation") else ""
    story_lines = "; ".join(f'{s.get("year", "")} "{s["title"]}" ({s.get("icon") or s.get("art")}): "{s["text"]}"'.strip() for s in stories)
    ev_lines = "; ".join(f'{e["name"]} ("{e["eyebrow"]}", {e["art"]} art; {e["when"]}, {e["where"]})' for e in events)
    spec = f"""## Purpose

Sample {occasion.lower()} invite for {pair} (made-up), {city}, in the {inv["palette"]} Reel style.

## ADDED Requirements

### Requirement: Opening and blessing
The invite SHALL open on the gate with {q(pair)} above the {gate["monogram"]} seal, then play the names scene first, followed by the blessing{inv_line}, the line {q(bless["lines"][0])} and the {bless.get("art", "diyas")} art.

#### Scenario: Open
- **WHEN** the guest taps the {gate["monogram"]} seal
- **THEN** the doors cut from the {inv["palette"]} artwork open and the names scene plays before the blessing

### Requirement: Names
The names scene SHALL read {q(names["eyebrow"])}, {q(names["first"])}{f', {q(names.get("joiner", "&"))}, {q(names["second"])}' if names.get("second") else ""} and {q(names["line"])} over the {inv["palette"]} artwork.

#### Scenario: Names
- **WHEN** the names scene plays
- **THEN** the names appear one after the other in the palette's names colour

### Requirement: Story
{len(stories)} chapters SHALL follow in this order: {story_lines}.

#### Scenario: Chapters
- **WHEN** the story plays
- **THEN** each chapter shows its icon badge above its title

### Requirement: Date and functions
The date scene SHALL show {WEEKDAYS[day.weekday()]} {day.day} {MONTHS[day.month - 1]} {day.year} with {q(dt["line"])} and a countdown to {hhmm} IST. Functions SHALL be: {ev_lines}.

#### Scenario: Calendar
- **WHEN** the date scene plays
- **THEN** the calendar reads {MONTHS[day.month - 1]} {day.year}, {day.day}, {WEEKDAYS[day.weekday()]}

### Requirement: Venue and reply
The venue scene SHALL show {q(city)} with {q(venue["text"])} and a map link. The reply SHALL ask {q(rsvp["heading"])} and send on WhatsApp {q(rsvp["yesMessage"])} for yes or {q(rsvp["noMessage"])} for no.

#### Scenario: Reply
- **WHEN** a guest taps "Sending blessings"
- **THEN** the WhatsApp message reads {q(rsvp["noMessage"])}
"""
    (cdir / "specs/invites" / slug / "spec.md").write_text(spec)
    (cdir / "tasks.md").write_text(f"""# Tasks

## 1. Invite

- [ ] 1.1 Write content/invites/{slug}.json (npm run import:reel) and verify `npm run validate`
- [ ] 1.2 Make public/music/{slug}.mp3 (tools/reel-styles/music.py) and verify it differs from every other invite's track
- [ ] 1.3 Build and verify every scene fits at 390x844 with `?preview=N` (automated fit check plus screenshots)
- [ ] 1.4 Run `npm run capture` and verify public/og/{slug}.jpg and {slug}-card.jpg
- [ ] 1.5 Check the guest link `/{slug}/?g=Sharma+family` and verify the name on the gate and reply

## Workflow follow-up

- Rajat reviews the sample in the pull request before it goes to main.
""")


if __name__ == "__main__":
    ap = argparse.ArgumentParser()
    ap.add_argument("slugs", nargs="+")
    ap.add_argument("--design-dir")
    ap.add_argument("--from", dest="src", default=str(REPO / "content/invites"), help="folder with the planned invite files (default content/invites)")
    a = ap.parse_args()
    for s in a.slugs:
        write(s, a.design_dir, a.src)
        print("proposed", s)
