# Nimantran Studio · invite website

Full-screen, animated wedding and event invites that play like a short film. One site holds every invite at its own link:

```
https://<your-site>/                                      studio home with the sample gallery
https://<your-site>/vihaan-weds-kavya/                    one invite
https://<your-site>/vihaan-weds-kavya/?g=Sharma+family    the same invite, greeting the Sharma family
```

Built with Next.js 16 as a fully static site (no server), so it runs free on Render. Developed spec-first with [OpenSpec](https://github.com/Fission-AI/OpenSpec): every new invite and every new template is its own OpenSpec change.

## Local setup on Windows

1. Install **Node.js 22 LTS** from https://nodejs.org (tick "Add to PATH"). Check in PowerShell:
   ```powershell
   node -v   # v22.x (20.9 or newer works)
   npm -v
   ```
2. Install **Git** from https://git-scm.com for version history (recommended).
3. Unzip the project, for example to `D:\Projects\nimantran-invites`, then in PowerShell:
   ```powershell
   cd D:\Projects\nimantran-invites
   npm ci
   npm run dev
   ```
4. Open http://localhost:3000 and tap a sample. Phone view: press F12 in Chrome, then Ctrl+Shift+M and pick a phone.

To try it on your phone on the same Wi-Fi: `npm run dev -- -H 0.0.0.0`, then open `http://<your-PC-IP>:3000` on the phone (find the IP with `ipconfig`).

Production build, the same files that get deployed:
```powershell
npm run build   # checks every invite, then writes the site to out\
npm start       # serves out\ at http://localhost:3000
```

## Using Claude Code with OpenSpec

The OpenSpec skills for Claude Code are in `.claude/skills` (and `.agents/skills`), plus a project skill `new-invite`. In Claude Code, from the project folder:

- "Add a new invite for <names>, <occasion>, <city>, <dates> ..." uses the `new-invite` skill: it creates the change `add-invite-<slug>`, writes the spec, makes the JSON, builds and checks it.
- `/openspec-propose`, `/openspec-apply-change`, `/openspec-archive-change` for any other change.
- `npx openspec list` shows open changes; `npx openspec list --specs` shows the specs.

Naming: `add-invite-<slug>` (new couple or event), `add-template-<id>` (new look), `update-invite-<slug>` (client edits after a preview).

## Adding an invite by hand

```powershell
npx openspec new change add-invite-riya-weds-arjun
npm run new:invite -- riya-weds-arjun --from vihaan-weds-kavya
# edit content\invites\riya-weds-arjun.json (VS Code autocompletes fields from content\invite.schema.json)
npm run validate
npm run dev       # check http://localhost:3000/riya-weds-arjun/ , add ?preview=3 to hold scene 3
npm run capture   # after npm run build: share images for WhatsApp previews (needs Chrome or Edge); -- --cards for gallery cards only
npm run build
npx openspec archive add-invite-riya-weds-arjun -y   # once the client approves
```

The home page gallery filters samples by occasion (`kind`) and by `region` (`North`, `West`, `South` or `East`, optional); chips that would show nothing are greyed out. Link previews are captured 8 s into the names scene; gallery cards are the closed gate (artwork and seal, no words), so the card prints the names only once.

Client invites: set `"sample": false` and `"listed": false` so they stay off the home page and out of search engines. Each guest gets the link with their name: `/riya-weds-arjun/?g=Mehta+family`.

Scene types: `gate`, `blessing`, `names`, `story`, `date`, `event`, `venue`, `rsvp` (fields in `src/lib/schema.ts`). Templates:

- `royal-cinematic` (palettes `rajputana`, `lake`)
- `pastel-lullaby` (palettes `blush`, `mint`)
- `reel-styles`: one palette per Instagram Reel design style (`royal`, `madhubani`, `kasavu`, `kolam`, `ghats`, `papercut` and the rest, see `src/templates/reel-styles/palettes.json`). Each palette uses the Reel style's own background and ornament artwork, colours and fonts. Story scenes can show an icon badge with `"icon": "ring"` (or `chai`, `book`, `train`, ...), and names scenes use `"backdrop": "none"`.

Event art: `marigold`, `henna`, `equalizer`, `mandap`, `chandelier`, `bangles`, `thali`, `rattle`, `toast`, `bonfire`, `phulkari`, `lamp`, `dandiya`, `rings`, `lantern`, `crescent`, `arch`, `garland`. Blessing art: `diyas`, `stars`, `kalash`, `lotus`, `toran`, `bells`, `lamp`, `crescent`. A single-function invite can set `"occasion": "Haldi"` to label its gallery card.

The gate waits until the invite's fonts and gate artwork have loaded (then fades in; after 6 s the invite uses fallback fonts for the whole visit, so text never changes font on screen). Fonts are subset to Latin and the Indian scripts (`python -I tools\fonts\subset.py <file.woff2>` for a new font).

Every invite plays slowly and in layers, like the 24 s Reels: the background drifts, the ornament floats, soft lights drift in front and one light sweep passes per scene. Set `"namesFirst": true` to play the names straight after the gate.

## Reel styles: refreshing the artwork

The `reel-styles` artwork, fonts and palettes are exported from the Instagram Reel engine (the `invites/insta` folder with `engine/`, `designs/` and `fonts/`). After a Reel style is added or changed, from the project folder in PowerShell:

```powershell
python -m pip install numpy scipy pillow resvg_py fonttools brotli   # once
python -I tools\reel-styles\export.py --engine D:\path\to\invites\insta              # all styles
python -I tools\reel-styles\export.py --engine D:\path\to\invites\insta --only kolam  # one style
npm run build
```

It writes `public\styles\<style>\` (portrait and landscape background and ornament images, without any words baked into the Reel artwork), `src\fonts\reel\` (subset fonts), `src\fonts-reel.ts` and `src\templates\reel-styles\palettes.json` (with each names font's measured letter width, used to fit names on one line). Text and button colours are chosen for contrast automatically (button fills are shaded until their text reads at 4.5:1).

## A sample invite from a Reel design

Every Reel design (`designs\NN-*.json` in the Reel engine) can become a website sample in the same style, each as its own OpenSpec change `add-invite-<slug>`:

```powershell
npm run import:reel -- D:\path\to\invites\insta\designs\27-kolam-chettinad.json --out $env:TEMP\plan   # dry run: prints the slug
npx openspec new change add-invite-kolam-chettinad
python -I tools\reel-styles\propose_invites.py kolam-chettinad --from $env:TEMP\plan --design-dir D:\path\to\invites\insta\designs
npx openspec validate add-invite-kolam-chettinad
npm run import:reel -- D:\path\to\invites\insta\designs\27-kolam-chettinad.json          # apply: content\invites\kolam-chettinad.json
python -I tools\reel-styles\music.py --engine D:\path\to\invites\insta --only 27         # its own original track (needs ffmpeg)
npm run build; npm run capture; npm run build
```

The importer picks the event art and a varied eyebrow from the function name (Haldi: marigold, Mehendi: henna, Sangeet: stage lights, Garba: dandiya, Anand Karaj: phulkari, Roka and engagement: rings, cocktails and dinner: toast, Nikah: flower arch, Walima: lantern, Reception: chandelier, Bonfire: bonfire, and so on), lists each real venue once, checks every weekday against its date, and sets `"namesFirst": true`. `music.py` gives every invite a different track from the Reel engine's generator: a seamless 48 s loop plus a 2 s overlap tail that the player cross-fades, 96 kbps, -16 LUFS (made by `tools/music/loop.py`, which also turns any other track into a loop: `python -I tools\music\loop.py in.mp3 public\music\x.mp3 --trim-end 3`).

## Deploying (free)

The address used in share previews comes from `NEXT_PUBLIC_SITE_URL`. Set it to the final address on the host and redeploy.

**Render:** push `main` and `develop` to GitHub, then render.com > New > Blueprint > pick the repo and the `main` branch. Render reads `render.yaml` and creates two free static sites (build `npm ci && npm run build`, publish `out`):

| Site | Branch | Address |
|---|---|---|
| `nimantran-studio` | `main` | https://nimantran-studio.onrender.com |
| `nimantran-studio-develop` | `develop` | https://nimantran-studio-develop.onrender.com |

Every push to either branch redeploys its site. If Render gives a site a different address, update its `NEXT_PUBLIC_SITE_URL` in `render.yaml`.

## Project map

```
content/invites/*.json       one file per invite
content/invite.schema.json   editor autocomplete (npm run schema)
openspec/specs/              the specs (player, content, site, hosting, templates, invites)
openspec/changes/            open changes waiting for review
src/engine/                  player, particle effects, defaults
src/scenes/  src/art/        scene components and SVG art
src/templates/               template themes (CSS variables per palette); reel-styles/ reads palettes.json
public/styles/               reel-styles artwork per style (tools/reel-styles/export.py)
tools/reel-styles/           exporters from the Instagram Reel engine
src/fonts/  src/fonts.ts     fonts, shipped locally
public/music/                original generated music
public/og/                   share images (npm run capture)
scripts/                     validate, schema, new-invite, capture
```

## Notes

- Music in `public/music` is original, generated for Nimantran Studio. Use only music you own or have a licence for.
- Fonts are Google Fonts under the SIL Open Font License: Great Vibes, Cinzel Decorative, Cormorant Garamond, Tiro Devanagari Hindi, Allura, Playfair Display, Poppins, and for reel-styles the Reel fonts in `src/fonts/reel/`.
- All sample invites use made-up names, families and dates.
