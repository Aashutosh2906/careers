# Careers in AI with a Human Touch: build rules

A cinematic stage show for Class 9 to 12 students, run on a school projector. The full plan is in
`BLUEPRINT.md`. `fx.js` and `fx.css` are the Sawaal reference effects (already ported); they are not
part of the build.

**Students have no phones.** This overrides the phone parts of BLUEPRINT.md (QR join, Supabase, live
walls, live bars). Every activity runs on hands, voices and paper cards; the presenter types or taps
anything that must appear on the stage into the Notes window. Do not add phone features back.

Stack: Vite + React + TypeScript, Motion (`import { motion } from "motion/react"`).
Commands: `npm run dev`, `npm run build` (typechecks first, builds for `/careers/`),
`npm run build:netlify` (base `/`, into `dist-netlify`), `npm run fonts` (recopies font files).
Deploy: `.github/workflows/deploy.yml` publishes `dist` to GitHub Pages on every push to `main`.
`vite.config.ts` uses base `/careers/` for builds and `/` for dev. Build any public URL from
`import.meta.env.BASE_URL`, never a hard-coded leading slash. User-facing steps live in `README.md`.

## Copy rules (every on-screen word and presenter note)

- **No em dashes anywhere.** Not in copy, notes, comments shown on screen, or alt text. Use a full stop,
  a comma, a colon or "and". Before finishing any change, search for the em dash character (U+2014) and remove it.
- **Plain, simple English for Class 9 to 12.** Short sentences. Everyday words. No jargon without a
  one-line explanation. Indian examples (chai stalls, cricket, farms, metro, board exams).
- Hopeful and honest. Never promise everything will be fine. Every research number shows its source.

## Colour code (never break this)

- **Blue (ultramarine) = AI.** The Intern, "AI does this", anything the machine does.
- **Teal = human.** Human skills, judgment, the "keep it human" side.
- **Marigold = the point.** The key word, the line to say, progress, highlights. One marigold idea per scene.
- Chilli = warnings, bias, the missing ingredient.
- Never rely on colour alone: AI and human sides always carry a word label (and an icon when graphics exist).
- Ultramarine and teal are too dark to be text on slate. Use them as fills, with cream text on top.

## Design tokens (BLUEPRINT section 3, defined in `src/styles/tokens.css`)

Always use the CSS variables, never raw hex, in components.

| Token | Variable | Hex | Used for |
| --- | --- | --- | --- |
| Stage slate | `--stage-slate` | #1B2430 | Main background of every scene, letterbox |
| Deep slate | `--deep-slate` | #111821 | Video frames, blackout, vignettes |
| Marigold | `--marigold` | #FFB703 | Key words, the line to say, progress, highlights |
| Cream | `--cream` | #FAF6EC | Cards, paper-cut shapes, default text on slate |
| Teal | `--teal` | #0F7B6C | Human skills |
| Ultramarine | `--ultramarine` | #2743C4 | AI and the Intern |
| Chilli | `--chilli` | #E23A2E | Warnings, bias, missing ingredient |
| Muted slate text | `--muted` | #9FB0C6 | Sources and captions |

Type, in stage pixels on the 1920x1080 canvas:

| Role | Font | Size | Variable |
| --- | --- | --- | --- |
| Scene headline | Bricolage Grotesque 800 | 96 to 128px | `--size-headline` (112), `--size-headline-sm` (96) |
| Big numbers | Bricolage Grotesque 800 | 180 to 240px | `--size-number` (220) |
| Body and labels | Inter 500 to 600 | 36 to 44px | `--size-body` (40), `--size-body-lg` (44) |
| Sources and captions | Inter 400 | 24px | `--size-caption` |
| Hindi words | Noto Sans Devanagari 700 | same as surrounding text | (fallback in both font stacks) |

- **Body text is never below 32px on the stage** (`--size-body-min`). The only exception is sources
  and captions at 24px.
- Contrast at least 4.5 to 1 for all text on slate.
- Fonts are self-hosted in `public/fonts` and declared in `src/styles/fonts.css`. Never load fonts from a CDN.

Motion:

- Scene change: 500ms cross-fade with slight upward drift (`SceneRouter.tsx`).
- Builds: 350ms ease-out, elements enter in reading order (`<Build at={n} build={build}>`).
- Emphasis: gentle spring scale 1.0 to 1.06 and back on the key word.
- Numbers count up from zero over 1.2s.
- Nothing loops forever except the pre-show screen.
- Reduced motion: `MotionConfig reducedMotion="user"` in `App.tsx` turns transforms into fades. Custom
  CSS animations must also respect `prefers-reduced-motion`.
- Motion explains, never decorates. One idea per scene: two headlines means two scenes.

## The stage

- Every scene is laid out on a fixed 1920x1080 canvas (`src/stage/Stage.tsx`) that scales to fit and is
  letterboxed on stage slate. Use stage pixels; never use `vw`, `vh` or media queries inside scenes.
- Deck engine: `src/stage/useDeck.ts`. Keys: Right, Down, Space, Enter, PageDown = next. Left, Up, PageUp,
  Backspace = back. Home, End. 1 to 7 = start of an act (0 = pre-show). B or . = blackout. F = fullscreen.
  M = contents menu (`src/stage/ContentsMenu.tsx`); deck keys pause while it is open. T = timer.
  V = play or pause a local video. N = Notes window. R = rehearsal panel (`RehearsalPanel.tsx`,
  times in `rehearsal.ts`), Shift+R resets it.
- URL hash is `#<scene-id>/<build>`, for example `#02-the-question/1`, so a reload keeps your place.
  A bare number works too: `#13` or `#13/4`.

## The scene contract (BLUEPRINT section 6)

Every scene is one file under `src/scenes/actN/`, named with its storyboard number
(`13-TrustStaircase.tsx`), and exports `scene` of type `Scene` from `src/stage/types.ts`:

```ts
export const scene: Scene = {
  id: "13-trust-staircase", // storyboard number + slug, also the URL hash
  act: 4,
  title: "The trust staircase",
  minutes: 6,
  builds: 8,               // clicks inside this scene; build goes 0..builds
  timer: null,             // minutes for the activity timer, if any
  notes: ["Read each question...", "Tap the majority..."], // notes[i] belongs to build i
  Component: TrustStaircase, // receives { build }
};
```

- `src/scenes/index.ts` picks up every `actN/[0-9]*.tsx` file automatically and sorts by storyboard
  number. Helper files in an act folder (like `act2/WaveLayout.tsx`) must not start with a digit.
- In dev, the console warns if a scene's `notes.length` is not `builds + 1`, or if two ids clash.
- Video scenes (1, 5, 9, 17, 29) use `makeVideoScene()` (sets `video: true`) with an entry from
  `src/content/videos.ts`. Each entry's `src` is a local path (`"/videos/v1.mp4"`: `<video>`, poster,
  captions from `/videos/v1.vtt`, key V) or any Google Drive share link (turned into
  `https://drive.google.com/file/d/ID/preview` in a 16:9 iframe). Empty, offline or failed shows
  "Video unavailable, carry on". The show must never break on a video.
- Every activity must work with hands, voices and paper alone.

## Where content lives

- **All on-screen text and presenter notes are in `src/content/script.ts`**, never written inside scene
  files. Wrap a key word in `*stars*` to make it marigold (rendered by `components/Rich.tsx`).
- Activity data: `trust.ts` (staircase), `mashups.ts` (pairs and the Intern's ideas), `patterns.ts`
  (next-word rounds), `stories.ts` (guess what's missing), `professions.ts` (9 jobs split three ways),
  `videos.ts` (src, posters, captions, voiceovers).
- **Every number or research claim is in `research.ts` with its source.** `verified: false` makes the
  stage show "Source to confirm" in chilli. Never set it to true without checking the source.

## Shared components (`src/components`)

`SceneFrame` (kicker, headline, content area), `Card` (tones: ai, human, point, warn, paper, ghost),
`List`, `SourceLine`, `Statement`
(full-screen "line to say"), `Rich`, `VideoScene`. Reuse these before writing new layout code.

Signature graphics (paper-cut SVG: flat layered shapes, token colours via `fill="var(--...)"`,
soft shadows from `PaperShadow` in `svg.tsx`):

- `Intern` (pose: eager | fast | confused | confidentlyWrong | waiting; `size` = height; `still` turns off
  the idle bob; confidentlyWrong shows a wrong answer card). Scenes 0, 10, 15, 19, 22.
- `TimelineRoad` (view "overview" with `shown` signposts, or an era 0 to 2 with `tasks`/`fallen`,
  `jobs`/`grown`, `fog`). Scenes 3, 4, 6, 8.
- `TrustStaircase` (`active` step, `markers`, `zoomOut`). Scenes 13, 14. Votes live in
  `src/stage/trustVotes.ts` (sessionStorage); scene 14 shows labelled example votes if none were recorded.
- Scene 20 pinned ideas live in `src/stage/pins.ts` (at most 4, 80 characters each, sessionStorage).
- Scene 28 is a still, photo-ready promise wall: the sentence plus sample promises from `script.ts`.
- `MirrorFrame` (scene 21), `Thali` (`fills`, `dim`, `flash`; scenes 23, 24), `ProfessionGrid` (scene 25),
  `CVSort` (scene 15).
- `ClockSheet` (scene 7: clock sweeps 9 am to 5 pm once, then the sheet fills in on `run`) and
  `LoopCircle` (scene 11: four stops light teal, a marigold ring travels to the newest).
  To rotate an SVG group round a centre, give it an invisible full-size circle (see both files):
  motion uses the group's own box as the origin.
- Scene 30 logo: `public/brand/logo.svg` or `logo.png`. If neither exists, nothing shows.
- Scene 22 chart: `act6/DemandChart.tsx` (diverging bars, chilli = jobs reduced, teal = new demand,
  marigold = the 5M for new entrants). Numbers are `laborDemand` in `research.ts`, words in `script.research`.
  It handles reduced motion itself (bars fade in instead of growing).
- SVG text follows the same type rules: canvases are sized so 1 unit is about 1 stage pixel, and labels
  are 32 units or more. Lettering that is part of a drawing (the INTERN badge) is exempt.
- The Intern's idle bob is the one intended loop outside the pre-show. Its wave plays three times and stops.
- Dev only: open `/?lab` for the graphics lab (`src/lab/Lab.tsx`) to check graphics outside the show.

Interactions (ports of `fx.js`):

- `TypedReply` (FX.reply): thinking dots, then the pre-written text types out. The untyped part is
  laid out invisibly so the card never changes size. Scene 12.
- `NextWordBars` (FX.guesser): bars grow in turn, the pick types into the blank, a wrong pick shakes
  and turns chilli, then the note fades in. Scene 18 (data in `patterns.ts`).
- `SlotMachine`: two reels land on a random pair from `mashups.ts`; "Spin again" picks another. Scene 20.
- `Timer`: reads `src/stage/timer.ts`. Each scene's `timer` minutes load automatically, paused. T starts
  or pauses it; it turns chilli in the last 30 seconds. Scenes 20 and 26.

## Notes window and sync

- Two pages: `index.html` (Stage) and `notes.html` (Notes, `src/notes/NotesApp.tsx`). N on the Stage
  opens Notes.
- `src/stage/sync.ts` defines the BroadcastChannel messages. The Stage is the single source of truth
  (`useShowSync.ts`): Notes sends commands (next, back, goto, blackout, timer, trust:majority,
  trust:clear, pin:add, pin:remove, pin:clear, video, rehearsal, hello) and the Stage broadcasts its
  full state back.
- Notes shows the current and next scene, the note for this build, the timer with Start, Pause and
  Reset, on scene 13 three big buttons to record the hand-raise majority, on scene 20 a text box
  (Enter pins a student's idea on the Stage), and on video scenes a play or pause button.
- Dev only: `window.__scenes` and `window.__timer` exist for console checks.
