# Careers in AI with a Human Touch: Digital Workshop Blueprint

Nov 28, 2026 · @Aashutosh Saini

## 1. Vision and design principles

The workshop becomes a cinematic, web-based "stage show": one presenter screen on the projector that tells the story in animated scenes, plus an optional phone page that lets students send ideas to the big screen. It is built with Claude Code as a static web app, hosted on the same GitHub Pages and Supabase setup as Sawaal, at a link like thinkhumanly.app/careers.

**What it should feel like:** less like slides, more like a short documentary the class takes part in. Each scene shows one idea, moves with purpose, and hands the room something to do.

**Design principles**

1. **One idea per scene.** If a scene needs two headlines, it is two scenes.
2. **Show, don't list.** Every key idea gets a visual metaphor: a road for the history of work, an intern for AI, a rearview mirror for past data, a thali with three katoris for the three career ingredients.
3. **Readable from the back row.** Body text never smaller than 36px on a 1920x1080 stage. High contrast on dark slate, because school projectors wash out colour.
4. **The room stays in charge.** Every activity works with hands and voices alone. Phones only add to it, so a weak Wi-Fi day never breaks the session.
5. **Motion explains, never decorates.** Things move to show cause and effect: tasks falling away, new jobs sprouting, a plate emptying when one ingredient goes to zero.
6. **Rooted in India.** Chai stalls, monsoon streets, cricket, farms, metro rides, board exams. Students should see their own world on screen.
7. **Honest by design.** Research numbers carry their source on screen, and the tone stays hopeful without promising that everything will be fine.
8. **Works offline once loaded.** Videos and fonts are cached, so the show runs even if the school internet drops.

**Change from the last draft:** Activity 1 (Would You Trust AI With Your Future?) is now hand-raise only. Students raise hands for one of three options, and the presenter taps the majority so the screen builds a visual of how trust falls as the stakes rise.

## 2. Experience architecture

The show runs on three surfaces that share one session: the **Stage** on the projector, a **Notes** window on the presenter's laptop, and an optional **Phone** page for students. The Stage is the only one that must work. The other two make it better.

&#91;embedded content: how the surfaces connect · 3 surfaces, 1 optional service\]

The Stage and Notes talk directly on the same laptop, so they never need the internet; phones reach the Stage only through Supabase, so a dead connection just switches the live walls off.

| Surface | Who sees it | What it does | Needs internet? |
| --- | --- | --- | --- |
| Stage | Whole class, on the projector | Full-screen animated scenes, videos, live idea and promise walls | Only for live phone submissions |
| Notes | Presenter, on the laptop screen | Current and next scene, script lines, timer, quick controls | No (same laptop, synced locally) |
| Phone | Students, by scanning a QR code | Shows what to do in each activity, sends ideas, recipes and promises | Yes, light (works on 3G) |
| Remote (optional) | Presenter, on their own phone | Next, back and blackout buttons, so you can walk the room | Yes |

**How a session flows**

1. Before students arrive, the presenter opens the Stage and clicks Start session. The app creates a short room code (like KITE-42) and shows a pre-show loop with the title, a countdown and a QR code.
2. Students who have phones scan the QR. No sign-in: they just see "You're in. Look up at the screen." Students without phones lose nothing.
3. The presenter moves through scenes with the arrow keys or a clicker. Each scene can have builds (extra steps revealed on each click, like Keynote).
4. When a scene needs phones, the Stage tells the phones what to show. In every other scene the phones show "Look up", so attention stays on the room.
5. Submissions appear live on the Stage: mash-up ideas on an idea wall, and promises on a promise wall at the end.
6. After the session, the presenter can download all ideas and promises as a CSV, and the school can get a one-page summary.

**Where phones are used, and where they are not**

| Moment | Phones? | Why |
| --- | --- | --- |
| Activity 1: Would You Trust AI With Your Future? | No, hands only | Raising hands is faster, louder and more fun. The presenter taps the majority on the Notes screen |
| Activity 2, Round 3: Mash-up | Yes, optional | Pairs send one idea each to the idea wall |
| Activity 3, Round 1: Guess what's missing | No, shout out | Energy in the room matters more than data here |
| Activity 3, Round 3: My recipe | Yes, optional | Students fill their three ingredients; the Stage shows a live count of most-chosen human skills |
| Close: The promise | Yes, optional | Promises scroll on the wall for the group photo. Paper cards work the same way |

**Presenter controls**

| Key | Action |
| --- | --- |
| Right arrow, Space, clicker | Next build or scene |
| Left arrow | Back |
| B | Blackout the screen (to pull attention back to you) |
| N | Open the Notes window |
| T | Start or pause the activity timer |
| V | Play or pause the video in the current scene |
| 1 to 7 | Jump to the start of an act |
| F | Fullscreen |

## 3. Visual design system

The look extends the ThinkHumanly and Sawaal style you already have (slate, marigold, cream, Bricolage Grotesque and Inter), pushed further for a big screen: darker stages, bigger type and one strong illustration style.

**Colour**

| Token | Hex | Used for |
| --- | --- | --- |
| Stage slate | #1B2430 | Main background of every scene |
| Deep slate | #111821 | Video frames, blackout, vignettes |
| Marigold | #FFB703 | Key words, the "line to say", progress, highlights |
| Cream | #FAF6EC | Cards and paper-cut shapes on the dark stage |
| Teal | #0F7B6C | Human skills, the "keep it human" side |
| Ultramarine | #2743C4 | AI and the intern, the "AI does this" side |
| Chilli | #E23A2E | Warnings, bias, the missing ingredient |
| Muted slate text | #9FB0C6 | Sources and captions |

Rule of thumb: **blue is always AI, teal is always human, marigold is always the point.** Students learn the code by the third scene, so every later diagram reads instantly.

**Type**

| Role | Font | Size on a 1920x1080 stage |
| --- | --- | --- |
| Scene headline | Bricolage Grotesque 800 | 96 to 128px |
| Big numbers | Bricolage Grotesque 800 | 180 to 240px |
| Body and labels | Inter 500 to 600 | 36 to 44px, never below 32px |
| Sources and captions | Inter 400 | 24px |
| Hindi words (optional) | Noto Sans Devanagari 700 | Same as the text it sits with |

**The stage:** every scene is designed on a fixed 1920x1080 canvas that scales to fit any screen, so it looks the same on a school projector, a TV or a laptop.

**Illustration style: "paper-cut India"**

Flat, layered paper shapes with soft shadows, like a pop-up book. It is easy to build in SVG with Claude Code, looks premium on projectors, and matches the video style in section 5.

- **The Intern:** the mascot for AI. A small, rounded, friendly robot in ultramarine, with a lanyard and an ID badge that says INTERN. It has five poses: eager (waving), fast (zooming with motion lines), confused (question mark), confidently wrong (thumbs up next to a wrong answer), and waiting for instructions (holding a blank clipboard).
- **Students:** simple, diverse Indian teens in school uniforms, drawn as geometric shapes with no detailed faces, so every student can see themselves.
- **Places:** a classroom, a chai stall, a farm, a clinic, a metro coach, a monsoon street, a cricket ground.

**Signature visual metaphors**

| Idea | Visual |
| --- | --- |
| History of work | A road that runs across three eras; old tasks fall off the road and new jobs sprout like plants beside it |
| AI as an intern | The Intern mascot with an ID badge and a job profile card |
| AI learns from the past | A rearview mirror that shows only the road already travelled |
| Trust and stakes | A staircase of decisions, rising from playlist to job and scholarship |
| A job is a bundle of tasks | A job card that splits into small task tiles, some sliding to the Intern |
| Three career ingredients | A thali with three katoris: blue (AI skill), cream (subject expertise), teal (human touch) |

**Motion rules**

- Scene change: 500ms cross-fade with a slight upward drift.
- Builds within a scene: 350ms ease-out; elements enter in reading order.
- Emphasis: a gentle spring scale (1.0 to 1.06 and back) on the key word.
- Numbers count up from zero over 1.2 seconds.
- Nothing loops forever except the pre-show screen.
- When the computer is set to reduce motion, every animation becomes a simple fade.

**Sound (optional)**

A soft click on each build, a warm chime when a promise lands on the wall, and royalty-free background music only in the pre-show loop and videos. Every sound has a mute toggle.

## 4. Scene-by-scene storyboard

The 60 minutes run as 7 acts and 30 scenes, plus a pre-show loop. Times are approximate; activity scenes carry a built-in timer. Video slots (V1 to V5) are described in section 5.

### Act 0: Pre-show (before the start)

| # | Scene | On screen and motion | Room interaction |
| --- | --- | --- | --- |
| 0 | Pre-show loop | Title in marigold over a slow paper-cut parallax of an Indian street. The Intern waves now and then. QR code, room code and a countdown to start | Students settle and scan the QR if they have phones |

### Act 1: Will AI take my job? (0 to 3 min)

| # | Scene | On screen and motion | Room interaction |
| --- | --- | --- | --- |
| 1 | Cold open | **V1** (30s): fears and headlines about AI, ending on the question | Watch |
| 2 | The question | "Will AI take my job?" types itself out. Then two cards slide in: the loud answer (chilli) and the honest answer (teal) | Hands up: "Who has heard this at home or online?" |

### Act 2: The story of innovators (3 to 10 min)

| # | Scene | On screen and motion | Room interaction |
| --- | --- | --- | --- |
| 3 | The road of work | A road drawn left to right with three milestones: Machines, Computers and internet, AI. The camera pans to the first | Presenter tells the story |
| 4 | Wave 1: Machines | A loom and a weaver; task tiles (spinning, weaving by hand) fall off the road. Then new job sprouts grow: railway, factory, shop, advertising, each labelled with "someone's idea" | Ask: "What new jobs did machines create?" |
| 5 | Innovators' montage | **V2** (60s): from loom to railway to typing pool to laptop creators | Watch |
| 6 | Wave 2: Computers and internet | Typist and ticket counter tiles fall; sprouts grow: online shopping, apps, delivery, creators, digital payments | Ask for examples from their own families |
| 7 | The spreadsheet | A clerk's day (a clock spinning through 8 hours of hand calculation) collapses into 3 seconds when a spreadsheet appears. Then the "clerk" tile fades and the "accountant" plant grows taller. Source line from McKinsey on screen | Presenter clicks "Run spreadsheet" for the reveal |
| 8 | Wave 3: AI, now | The road runs into soft fog. A question mark sprout. Line: "Machines don't invent new work. People with ideas do." | Ask: "Who will have the ideas this time?" |

### Act 3: Meet your intern (10 to 16 min)

| # | Scene | On screen and motion | Room interaction |
| --- | --- | --- | --- |
| 9 | Meet the Intern | **V3** (40s): the Intern arrives at a desk, eager, super fast, then confidently wrong | Laughs, hopefully |
| 10 | The Intern's profile | A job profile card flips over: Strengths (fast, tireless, read everything) and Watch out (no context, does what you say not what you mean, confidently wrong, can't take responsibility, learned from the past) | Ask: "Would you hire this intern?" |
| 11 | The Manager's Loop | A circle with four stops (Decide, Brief, Review, Own). A dot travels round it as each lights up | Presenter explains |
| 12 | Vague boss, clear boss | Split screen. Left: a vague brief, and the Intern types back a generic answer. Right: a clear brief with goal, audience, context and format, and a much better answer types out. Answers are pre-written and play with the typing animation already in your fx.js | Class judges which is better |

### Act 4: Activity 1, Would You Trust AI With Your Future? (16 to 23 min)

| # | Scene | On screen and motion | Room interaction |
| --- | --- | --- | --- |
| 13 | The trust staircase | A staircase of 7 steps, lowest to highest stakes. Each step lights up with its question and three big hand icons: "Let AI decide", "AI suggests, human decides", "Keep AI out" | **Hand-raise only.** Read the question, ask for hands on each option. Presenter taps the majority on the Notes screen; a marker drops onto that step |
| 14 | What the room said | The staircase zooms out and the markers join into a line, usually drifting from "Let AI decide" to "Human decides" as stakes rise | Ask a few students to explain |
| 15 | The hiring tool | Paper-cut animation: a stack of past CVs (mostly men) feeds the Intern, which then sorts new CVs and pushes women's to the bottom. A stamp: SCRAPPED. Caption notes it was reported in 2018 | Ask: "Did the AI mean to be unfair?" |
| 16 | The line | "AI can advise. Humans decide, and humans answer for it." Small gentle note about trusted adults and helplines for worries | None |

### Act 5: Activity 2, The Rearview Mirror (23 to 35 min)

| # | Scene | On screen and motion | Room interaction |
| --- | --- | --- | --- |
| 17 | The rearview mirror | **V4** (20s): a car on an Indian highway at dawn; the rearview mirror shows everything behind, while the road ahead is new | Watch |
| 18 | Finish the pattern | Half-phrases appear one by one (a proverb, "Twinkle twinkle..."). After the class shouts, probability bars show how an AI would predict the next word, reusing your FX.guesser idea | Class shouts endings |
| 19 | Things AI can't know | Three local questions over a paper-cut school, canteen and flooded street. The Intern tries to answer and its bubble says it has no information about your school | Students answer out loud |
| 20 | The mash-up machine | A two-reel slot machine spins two worlds (cricket + farming, cooking + physics). Then the idea wall opens and pairs' ideas pop in live. Presenter pins 3, then reveals 3 pre-generated AI ideas beside them | Pairs discuss, then send one idea by phone or say it aloud (timer: 6 min) |
| 21 | The line | "AI remembers the past brilliantly. You get to invent the future." | None |

### Act 6: Research and Activity 3, The Missing Ingredient (35 to 52 min)

| # | Scene | On screen and motion | Room interaction |
| --- | --- | --- | --- |
| 22 | What the research says | A job card splits into task tiles; some slide to the Intern, some stay. Then three counters: 11M, 70%+, 11x, with sources under each. Final line: "Early evidence, not a prediction" | Presenter explains in 4 minutes |
| 23 | The thali | A thali with three katoris fills in: AI skill (blue), subject expertise (cream), human touch (teal). The formula AI skill x Subject x Human touch appears. One katori empties, and the whole plate dims | Ask: "What happens if one is empty?" |
| 24 | Guess what's missing | Five story cards with a paper-cut character each (CA, doctor, coder, journalist, teacher). On the reveal, the missing katori flashes chilli | Class shouts the missing ingredient |
| 25 | How jobs will split | A grid of 9 profession tiles. Clicking one splits it into three columns: AI handles, subject expertise, human skills | Students call out which job to open next |
| 26 | My recipe | A recipe card template, and a live bar of the most-chosen human skills from phones. Then focus tips for Class 9 to 10 and 11 to 12 | Students fill a paper card or the phone form (timer: 3 min) |

### Act 7: Close (52 to 60 min)

| # | Scene | On screen and motion | Room interaction |
| --- | --- | --- | --- |
| 27 | Three questions | Three cards flip in turn: Who is this for? Who could it hurt? Would I be fine if it were my family? | Read together |
| 28 | The promise wall | "I will use AI to \_\_\_, but I will never use it to \_\_\_." Promises from phones float onto a wall of paper notes | Students write promises; group photo in front of the screen |
| 29 | Closing film | **V5** (45s): teens across streams using AI as a tool, ending on the final line | Watch |
| 30 | Thank you | Final line in marigold, QR to a resources page, ThinkHumanly logo | Questions |

## 5. Video plan and generation prompts

Five short videos, about 3 minutes 15 seconds in total, carry the emotional beats. Each is made from short AI-generated shots (most tools make 5 to 10 seconds per clip), joined in an editor such as CapCut or DaVinci Resolve with a voiceover and music.

| Video | Scene | Length | Purpose |
| --- | --- | --- | --- |
| V1 Cold open | 1 | 30s | Raise the question everyone is worried about |
| V2 Innovators' montage | 5 | 60s | Show that every wave was led by people with ideas |
| V3 Meet the Intern | 9 | 40s | Make the intern idea funny and memorable |
| V4 The rearview mirror | 17 | 20s | Make "AI learns from the past" visual |
| V5 Closing film | 29 | 45s | Leave students hopeful and in charge |

**Rules for every video**

- Keep one look across all five: start every prompt with the style line below.
- Never ask the video tool to write text. Generated text comes out garbled. Add titles and captions in the editor.
- Avoid real people, brands, logos and copyrighted characters.
- Export 1920x1080, H.264, under 15 MB each, with burned-in English captions (many rooms have poor speakers).
- Record the voiceover yourself if you can. Your own voice builds trust with the room. A text-to-speech voice is the fallback.

**Style line (paste at the start of every prompt)**

> Stylised 3D animation in a layered paper-craft style, like a pop-up book, soft warm daylight, gentle depth of field. Colour palette of deep slate blue, marigold yellow, cream and teal. Set in contemporary India. Hopeful, warm, a little playful. Smooth slow camera moves. No text, no logos, no signage with words.

**Character line (add whenever the Intern appears)**

> The Intern: a small, rounded, friendly robot about the height of a school desk, glossy ultramarine blue body, two round glowing white eyes, short stubby arms, wearing a cream lanyard with a blank ID badge. Expressive and eager, like a cheerful first-day intern.

### V1: Cold open (30s)

**Voiceover:** "Every day you hear it. AI is coming. AI will do everything. So what's left for us? Will AI take my job? Today, let's find out what's really going on, and what you can do about it."

| Shot | Length | Prompt (after the style line) |
| --- | --- | --- |
| 1 | 6s | A teenage Indian student in school uniform lying on a bed at night, scrolling a phone; the phone's glow lights their worried face; paper-craft bedroom with posters and a study table; slow push-in. |
| 2 | 6s | A family dinner table in an Indian home, parents talking seriously while a teenager stares at their plate; warm overhead light; camera slowly circles the table. |
| 3 | 6s | A crowded school corridor, students chatting in small groups, some looking anxious; papers floating gently in the air like falling leaves; camera glides down the corridor. |
| 4 | 6s | Close-up of a paper-craft question mark slowly unfolding and rising from a student's open notebook on a desk, marigold coloured, catching the light. |
| 5 | 6s | Wide shot of a classroom from the back, students turning to look at the front where a projector beam fills the frame with warm light; slow dolly forward. |

**On-screen text in the editor:** "Will AI take my job?" over shot 5.

### V2: Innovators' montage (60s)

**Voiceover:** "Two hundred years ago, machines arrived. Hand weavers lost their work. But then someone imagined railways, factories and shops, and millions of new jobs followed. Forty years ago, computers arrived. Typists and clerks lost tasks. Then someone asked, what if anyone could sell online, or publish a video? A whole new world of work began. Machines don't invent new work. People with ideas do. Now it's our turn."

| Shot | Length | Prompt (after the style line) |
| --- | --- | --- |
| 1 | 8s | A 19th-century Indian weaver working a wooden handloom in a small village workshop, threads glowing in morning light; slow sideways camera move. |
| 2 | 8s | The same loom slowly folds flat like a pop-up book page and turns into a steam train puffing across a paper-craft countryside with fields and palm trees; camera follows the train. |
| 3 | 8s | A bustling old-style railway station platform with porters, vendors and families, paper-craft crowds moving, steam drifting; warm golden light. |
| 4 | 8s | A 1980s office with rows of typists at typewriters, beige walls, ceiling fans turning; the typewriters slowly fold down into flat paper sheets. |
| 5 | 8s | The paper sheets fly up and rearrange into a modern scene: a young Indian woman filming a cooking video in her home kitchen with a phone on a tripod, a delivery rider leaving on a scooter outside the window. |
| 6 | 10s | A teenage student at a desk at golden hour, sketching an idea in a notebook while a small glowing laptop sits beside them; the drawings lift off the page as paper-craft shapes of bridges, plants and buildings; slow pull-back. |
| 7 | 10s | A long paper-craft road running towards the horizon at sunrise, with soft fog ahead; tiny paper plants sprouting along both sides as the camera rises above it. |

### V3: Meet the Intern (40s)

**Voiceover:** "Meet your new intern. It has read almost everything. It works all night. It never complains. Ask it anything, and it answers in seconds. But it does exactly what you say, not what you mean. It doesn't know your world unless you tell it. And sometimes it's wrong, with total confidence. So who's the boss? You are."

| Shot | Length | Prompt (after the style line and character line) |
| --- | --- | --- |
| 1 | 6s | The Intern rolls through the door of a bright paper-craft office on its first day, waving excitedly at the camera. |
| 2 | 6s | The Intern sits at a desk surrounded by towering stacks of books and papers, flipping through them at incredible speed, pages flying like a whirlwind. |
| 3 | 6s | Night-time office, everyone has gone home, the Intern is still working happily under a single desk lamp, a clock on the wall spinning fast. |
| 4 | 6s | A teenage student says something to the Intern; the Intern proudly hands over a cup of tea, but it is a tiny thimble-sized cup; the student looks puzzled; comedic timing. |
| 5 | 7s | The Intern gives an enthusiastic thumbs up while standing in front of a paper-craft map pinned upside down on the wall; the student facepalms gently. |
| 6 | 9s | The student takes a clipboard, sits down beside the Intern, and points at the clipboard explaining; the Intern nods eagerly; they work together as the camera slowly pulls back to show a calm, productive office. |

### V4: The rearview mirror (20s)

**Voiceover:** "AI learns from everything that has already happened. It drives looking in the rearview mirror. But the road ahead? That's new. And that's where you come in."

| Shot | Length | Prompt (after the style line) |
| --- | --- | --- |
| 1 | 7s | Inside a small car on an Indian highway at dawn, camera focused on the rearview mirror, which shows a richly detailed road behind with towns, fields and trucks. |
| 2 | 6s | Slow rack focus from the mirror to the windshield: the road ahead is fresh and open, softly glowing, with paper-craft hills unfolding as the car moves. |
| 3 | 7s | Aerial view of the car driving towards a sunrise, with the road behind it in sharp detail and the road ahead still being built by small paper-craft figures laying it down. |

### V5: Closing film (45s)

**Voiceover:** "AI will take some tasks. That's certain. But the ideas, the judgment, the trust, the care? Those are yours. Go deep in what you love. Learn to lead your intern. Stay curious, stay kind. The future doesn't belong to people who compete with machines. It belongs to people with good ideas, who know how to lead them."

| Shot | Length | Prompt (after the style line; add the character line where the Intern appears) |
| --- | --- | --- |
| 1 | 7s | A young woman agronomist kneeling in a green paddy field, checking a tablet while talking warmly with an older farmer; a small drone hovers above the crop. |
| 2 | 7s | A young doctor in a small-town clinic looking at a scan on a screen beside the Intern, then turning to reassure an elderly patient with a gentle hand on the shoulder. |
| 3 | 6s | A teenage girl giving a passionate speech at a school debate, classmates listening intently, the Intern sitting at the back taking notes. |
| 4 | 6s | Two teenagers in a small design studio arranging paper-craft fashion pieces made from recycled fabric, laughing, the Intern holding up colour swatches. |
| 5 | 7s | A young accountant explaining something to a shopkeeper at a busy kirana store counter, the shopkeeper nodding and smiling. |
| 6 | 12s | A group of diverse Indian teenagers in school uniforms standing on a rooftop at sunset, looking out over a paper-craft city that unfolds and grows in front of them; the Intern stands beside them; slow rising crane shot. |

**Where to make them:** Google Veo, OpenAI Sora, Runway, Kling or Luma all accept prompts like these. Generate 3 to 4 takes per shot and keep the best. For the Intern, create one reference image first and use the tool's image-to-video or character reference feature, so it looks the same in every shot.

**Fallback:** if a video doesn't come out well, scenes 1, 5, 9, 17 and 29 can run the same story as coded paper-cut animation with the voiceover, so the show never depends on video quality.

## 6. Technical architecture

A small React app, built to static files and hosted on your existing GitHub Pages, with your existing Supabase project for the live phone features. No server to run, no cost at school scale.

**Tech stack**

| Layer | Choice | Why |
| --- | --- | --- |
| App | Vite + React + TypeScript | Fast to build with Claude Code; each scene is one component |
| Animation | Motion (Framer Motion) for scenes and builds; CSS for small effects | Clean, declarative timelines; respects reduced motion |
| Graphics | Hand-built SVG components (paper-cut style) | Sharp on any projector, tiny file size, easy to animate part by part |
| Live features | Supabase Realtime + one table | You already use Supabase for Sawaal |
| Notes window | BroadcastChannel between two browser windows | Syncs the Stage and Notes on the same laptop with no internet |
| Offline | Service worker (vite-plugin-pwa) caching fonts, SVGs and videos | The show keeps running if Wi-Fi drops |
| QR codes | qrcode library, generated in the browser | No external service |
| Hosting | GitHub Pages, path /careers | Same as your current setup; free |
| Videos | MP4 files in the repo (under 15 MB each), or Cloudflare R2 if they grow | Plays offline once cached; no YouTube ads or suggestions |

**Folder structure**

```
careers-workshop/
  CLAUDE.md                  build rules for Claude Code (design tokens, scene contract, no em dashes)
  index.html                 Stage (projector)
  notes.html                 Notes window (presenter laptop)
  join.html                  Phone page for students
  src/
    stage/
      Stage.tsx              fixed 1920x1080 canvas that scales to fit
      useDeck.ts             keyboard, clicker, builds, URL hash, act jumps
      SceneRouter.tsx        renders the current scene with transitions
      sync.ts                BroadcastChannel (Notes) + Supabase channel (phones)
    scenes/
      act1/ 01-ColdOpen.tsx 02-TheQuestion.tsx
      act2/ 03-Road.tsx ... 08-WaveAI.tsx
      act3/ ... act7/        one file per scene, matching the storyboard numbers
    components/
      Intern.tsx             the mascot, with 5 poses as props
      TimelineRoad.tsx       road, falling task tiles, sprouting jobs
      TrustStaircase.tsx     7 steps, hand icons, majority markers
      MirrorFrame.tsx        rearview mirror frame
      SlotMachine.tsx        two-reel mash-up spinner
      Thali.tsx              three katoris, fill levels, the formula
      ProfessionGrid.tsx     9 tiles that split into three columns
      IdeaWall.tsx / PromiseWall.tsx   live submission walls
      TypedReply.tsx         AI reply that types itself (port of your FX.reply)
      NextWordBars.tsx       next-word probability bars (port of FX.guesser)
      Counter.tsx  Timer.tsx  VideoScene.tsx  QRJoin.tsx  SourceLine.tsx
    content/
      script.ts              every on-screen line and presenter note in one place
      trust.ts  mashups.ts  stories.ts  professions.ts  research.ts  videos.ts
    phone/
      JoinApp.tsx            the phone page: Look up, Idea form, Recipe form, Promise form
    styles/tokens.css        colours, type scale, motion timings
  public/
    videos/ v1.mp4 ... v5.mp4 + poster images
    fonts/                   self-hosted Bricolage Grotesque, Inter, Noto Sans Devanagari
  supabase/schema.sql
```

**The scene contract**

Every scene file exports the same shape, so the deck engine, the Notes window and the contents menu all read from one place:

```
export const scene = {
  id: "13-trust-staircase",
  act: 4,
  title: "The trust staircase",
  minutes: 6,
  builds: 8,               // clicks inside this scene
  phone: "look-up",        // what the phones show: look-up | idea | recipe | promise
  timer: null,             // minutes for the activity timer, if any
  notes: ["Read each question...", "Tap the majority..."],
  Component: TrustStaircase
};
```

**Data model (Supabase)**

| Table | Columns | Notes |
| --- | --- | --- |
| sessions | id, code, school, class\_band, created\_at | One row per workshop run. The code is what phones type or scan |
| submissions | id, session\_id, kind (idea, recipe, promise), payload (JSON), created\_at | No names stored. Anyone with the room code can insert; only the presenter reads, through a password check like your Sawaal dashboard |

**Live messages on the session channel**

| Message | From | To | What happens |
| --- | --- | --- | --- |
| scene:changed | Stage | Phones | Phones switch to the right screen (Look up, Idea form, etc.) |
| submission:new | Phone | Stage | A card pops onto the idea wall or promise wall |
| trust:majority | Notes | Stage | A marker drops onto the current staircase step |
| control:next / back / blackout | Notes or Remote | Stage | The Stage moves on, or goes dark |

**Privacy and safety**

- No student names, logins or contact details are ever collected.
- Submissions are shown on the wall only after a short profanity filter, and the presenter can hide any card with one click.
- Each session's data can be deleted from the presenter screen after the workshop.

## 7. Build plan for Claude Code

Build in 6 phases. Each one ends with something you can open and test, so you can stop at any phase and still have a working show. Phases 0 to 3 alone give you a complete presenter-only version.

| Phase | What you get | Rough effort |
| --- | --- | --- |
| 0. Foundation | Empty stage, deck engine, design tokens, keyboard controls | 1 session |
| 1. All scenes, simple | Every scene with real text and layout, no fancy graphics yet | 1 to 2 sessions |
| 2. Signature graphics | The Intern, road, staircase, mirror, thali, profession grid | 2 to 3 sessions |
| 3. Interactions and Notes | Builds, timers, typed replies, slot machine, Notes window | 1 to 2 sessions |
| 4. Phones and live walls | Join page, Supabase, idea wall, promise wall | 1 to 2 sessions |
| 5. Videos, offline, polish | Video scenes, caching, reduced motion, rehearsal mode | 1 session |

**Before you start:** create an empty folder, save this doc into it as BLUEPRINT.md (export as Markdown), and copy your Sawaal repo's fx.js and fx.css next to it for reference. Then open Claude Code in that folder.

### Prompt 0: Foundation

```
Read BLUEPRINT.md fully. We are building the "Careers in AI with a Human Touch" stage show it describes.
Set up a Vite + React + TypeScript project with Motion (framer-motion).
Create CLAUDE.md with our rules: the design tokens from section 3, the scene contract from section 6,
body text never below 32px on the 1920x1080 stage, blue = AI, teal = human, marigold = the point,
no em dashes anywhere in copy, plain simple English for Class 9 to 12.
Build src/stage/Stage.tsx (fixed 1920x1080 canvas scaled to fit the window, letterboxed on slate),
useDeck.ts (arrow keys, space, PageUp/PageDown for clickers, builds within a scene, URL hash, keys 1-7 jump to acts,
B blackout, F fullscreen) and SceneRouter.tsx with a 500ms fade-and-drift transition.
Add three placeholder scenes to prove it works. Self-host the fonts in public/fonts.
```

### Prompt 1: All scenes, simple

```
Using section 4 of BLUEPRINT.md, create every scene (0 to 30) as its own file under src/scenes, following the scene contract.
Put all on-screen text and presenter notes in src/content/script.ts, and the data for activities in
trust.ts, mashups.ts, stories.ts, professions.ts and research.ts (with the source line for every number).
For now use simple layouts: headline, cards, and placeholder boxes labelled with the graphic each scene will get.
Video scenes should use VideoScene.tsx with a poster image and a "video coming" placeholder if the file is missing.
Add a contents menu (key M) listing all scenes by act.
```

### Prompt 2: Signature graphics

```
Build the signature SVG components from section 3, in the paper-cut style:
flat layered shapes, cream and slate with soft drop shadows, palette from tokens.css.
1. Intern.tsx: rounded ultramarine robot with glowing eyes, cream lanyard and INTERN badge;
   props pose = eager | fast | confused | confidentlyWrong | waiting; animate idle bobbing.
2. TimelineRoad.tsx: road with three milestones; task tiles that fall off on a build; job sprouts that grow.
3. TrustStaircase.tsx: 7 steps, three hand icons per step, a marker that drops onto a chosen option, and a
   zoom-out mode that joins the markers into a line.
4. MirrorFrame.tsx, Thali.tsx (three katoris with fill levels and an "empty one" state that dims the plate),
   ProfessionGrid.tsx (9 tiles that split into three columns on click).
Wire each into its scenes. Check every graphic at 1920x1080 and at a small laptop size.
```

### Prompt 3: Interactions and Notes

```
Port FX.reply and FX.guesser from the attached fx.js into TypedReply.tsx and NextWordBars.tsx.
Use them in scene 12 (vague boss vs clear boss, pre-written answers) and scene 18 (finish the pattern).
Build SlotMachine.tsx for scene 20 with the mash-up pairs from mashups.ts.
Build Timer.tsx (big, visible countdown; key T to start or pause; turns chilli in the last 30 seconds).
Build notes.html: shows current and next scene, the notes for this build, the timer, and for scene 13
three big buttons to record the hand-raise majority (Let AI decide / Human decides / Keep AI out).
Sync Stage and Notes with BroadcastChannel so either window can move the show.
```

### Prompt 4: Phones and live walls

```
Add Supabase using the schema in section 6 (sessions and submissions, row level security as described:
insert with a valid room code, read only after the presenter password check).
Stage: a Start session button that creates a room code like KITE-42 and shows QRJoin.tsx in the pre-show.
join.html: a phone-first page, no login. It listens for scene:changed and shows Look up, the Idea form
(scene 20), the Recipe form (scene 26) or the Promise form (scene 28). Large tap targets, works on 3G.
IdeaWall.tsx and PromiseWall.tsx: cards pop in as submissions arrive, a light profanity filter,
and a hide button on hover for the presenter. Add a CSV export of the session on the last scene.
If Supabase is unreachable, the Stage must keep working and simply hide the walls.
```

### Prompt 5: Videos, offline and polish

```
Add the five videos from public/videos to their scenes, with poster frames, captions on, and key V to play or pause.
Add vite-plugin-pwa to cache fonts, SVGs and videos after the first full load, and a "Ready offline" badge
on the pre-show screen once everything is cached.
Respect prefers-reduced-motion everywhere (fades only).
Add a rehearsal mode (key R) that shows elapsed time against the planned minutes for each act.
Deploy to GitHub Pages at /careers and give me the steps to do it myself next time.
```

**Tips for working with Claude Code on this**

- Do one phase per session, and ask it to show you a screenshot or run the dev server before moving on.
- When a graphic looks wrong, describe what you see in plain words ("the Intern looks like a trash can, make the body rounder and add eyes") rather than editing the SVG yourself.
- Keep all text in script.ts, so you can change wording for each school without touching any design.

## 8. Testing, accessibility and run-of-show

The show should survive a bad projector, weak Wi-Fi and a noisy room. Test against those three before the first school.

**Test checklist**

- [ ] Projector test: run the full show on a real school projector. Check that sources and captions are readable from the last row
- [ ] Small screens: Stage on a 13 inch laptop and on a TV; phone page on a low-end Android phone
- [ ] Slow network: phone page on a throttled 3G connection in Chrome dev tools
- [ ] No internet: load once, turn Wi-Fi off, run the whole show. Live walls hide; everything else plays
- [ ] Clicker: a basic USB presentation clicker moves builds and scenes
- [ ] Reduced motion: turn on "reduce motion" in system settings and check every scene still makes sense
- [ ] Colour: check the blue and teal code still reads in greyscale (labels, not just colour)
- [ ] Captions: all five videos have readable burned-in captions
- [ ] Timing: one full rehearsal in rehearsal mode; trim any act that runs over by more than 2 minutes
- [ ] Safety: try submitting rude words to check the filter, and test the hide button

**Accessibility basics**

- Contrast of at least 4.5 to 1 for all text on slate.
- Never rely on colour alone: AI and human sides always carry a word label and an icon.
- Phone forms have large tap targets (at least 48px), and work with the keyboard and screen readers.
- Every activity can be done without a phone, by voice or on paper.

**Run-of-show**

| When | Do this |
| --- | --- |
| Day before | Open the show on your laptop with internet until the "Ready offline" badge shows. Charge the laptop and clicker. Print paper promise and recipe cards as backup |
| 30 min before | Connect to the projector, check sound and the room lights. Open Stage (fullscreen on projector) and Notes (on laptop). Start the session so the QR shows on the pre-show screen |
| 5 min before | Let the pre-show loop play while students settle and scan |
| During | Use Notes for your lines and timer. Use B to blackout when you want eyes on you. In scene 13, tap the hand-raise majority after each question |
| After | Export the ideas and promises as CSV, take the group photo, delete the session data if the school prefers |

**Open questions to decide**

- [ ] Will you record the voiceovers yourself, or use a text-to-speech voice?
- [ ] Should the show have a Hindi version of key lines, or English only for now?
- [ ] Which video tool will you use, so the Intern can be kept consistent across shots?
- [ ] Do you need McKinsey's permission to show their figures in schools, or should those scenes use only the Anthropic research?
