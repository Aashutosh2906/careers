# Careers in AI with a Human Touch

A stage show for Class 9 to 12 students, run from a laptop on a school projector.
No phones are needed: every activity works with hands, voices and paper cards.

## Run it on your laptop

1. Install Node.js 22 (from nodejs.org).
2. Open a terminal in this folder and run `npm install` once.
3. Run `npm run dev` and open http://localhost:5173.
4. Press **N** to open the presenter Notes window. Drag it to your laptop screen and put the show on the projector.

### Keys on the Stage

| Key | What it does |
| --- | --- |
| Right, Down, Space, Enter, PageDown | Next click (most USB clickers send PageDown) |
| Left, Up, PageUp, Backspace | Back |
| 1 to 7 | Start of an act (0 is the pre-show) |
| M | Contents menu |
| B or . | Blackout |
| F | Fullscreen |
| T | Start or pause the activity timer |
| V | Play or pause a video |
| N | Open the Notes window |
| R | Rehearsal panel: time spent per act against the plan. Shift+R starts the count again |

The Notes window has the same keys, plus buttons for the timer, the video, the scene 13 hand-raise
votes and the scene 20 pinned ideas (type an idea, press Enter).

## Videos: where to put each one

All five videos are set in **`src/content/videos.ts`**. Each one has a `src` line, like this:

```ts
v1: v(1, "Cold open", "30 seconds",
  "/videos/v1.mp4",   // <- this is the src
```

For each video, choose **one** of these:

**Option A: an mp4 file (best, works without internet)**

1. Name the files `v1.mp4`, `v2.mp4`, `v3.mp4`, `v4.mp4`, `v5.mp4`.
2. Drop them into the folder **`public/videos`**.
3. Leave the `src` lines as they are (`"/videos/v1.mp4"` and so on).
4. Captions: put a WebVTT file with the same name next to it, for example `public/videos/v1.vtt`.
   They show automatically.
5. Optional: replace the poster images `public/videos/v1-poster.svg` (the still shown before you press V).

Keep each file under 100 MB, or GitHub will refuse it.

**Option B: a Google Drive link (needs internet on the day)**

1. In Google Drive, right click the video, choose Share, and set it to **Anyone with the link**.
2. Copy the link. It looks like `https://drive.google.com/file/d/1AbCdEf.../view?usp=sharing`.
3. Paste the whole link as the `src`, inside the quotes:

```ts
v3: v(3, "Meet the Intern", "40 seconds",
  "https://drive.google.com/file/d/1AbCdEf.../view?usp=sharing",
```

The show turns any Drive share link into Drive's player automatically. Press play inside the player
(the V key cannot reach inside Drive's player).

**No video yet?** Set `src` to `""`. The stage shows "Video unavailable, carry on" and the presenter
notes hold the voiceover, so you can tell the story out loud. The same card appears if a file or link
fails to load.

| Video | Scene | src line in `src/content/videos.ts` | File for Option A |
| --- | --- | --- | --- |
| V1 Cold open | 1 | `v1` | `public/videos/v1.mp4` |
| V2 Innovators' montage | 4 | `v2` | `public/videos/v2.mp4` |
| V3 Meet the Intern | 9 | `v3` | `public/videos/v3.mp4` |
| V4 The rearview mirror | 17 | `v4` | `public/videos/v4.mp4` |
| V5 Closing film | 29 | `v5` | `public/videos/v5.mp4` |

## The logo (scene 30)

Put the ThinkHumanly logo in the folder **`public/brand`**, named **`logo.svg`** (best) or **`logo.png`**.
Use a light or white version with a transparent background, since the stage is dark slate. It shows
120 pixels tall on the thank-you screen. Until the file is there, the screen simply shows no logo.

## Put it online at thinkhumanly.app/careers (GitHub Pages)

The site is already set up for the address `/careers/` (see `vite.config.ts`), and
`.github/workflows/deploy.yml` builds and publishes it every time you push to `main`.

### 1. Create the repository

1. Sign in at github.com. Click **+** (top right), then **New repository**.
2. Name it **`careers`** (the name matters: it becomes the `/careers` part of the address).
3. Choose Public (GitHub Pages is free for public repositories). Do not add a README. Click **Create repository**.

### 2. Push this folder

Install Git from git-scm.com if you do not have it. Then, in a terminal in this folder
(replace YOUR-NAME with your GitHub user name):

```
git init
git add .
git commit -m "First version of the show"
git branch -M main
git remote add origin https://github.com/YOUR-NAME/careers.git
git push -u origin main
```

### 3. Turn on Pages

1. On the repository page, open **Settings**, then **Pages** (left menu).
2. Under **Build and deployment**, set **Source** to **GitHub Actions**.
3. Open the **Actions** tab. The "Deploy to GitHub Pages" run starts on each push (run it by hand from
   there the first time if needed). Wait for the green tick, about one minute.
4. The show is now at `https://YOUR-NAME.github.io/careers/`. Press N there to check Notes opens.

### 4. Connect your domain

GitHub serves a repository called `careers` at `/careers` on whatever domain your **main GitHub Pages
site** uses. So:

**If thinkhumanly.app is (or can be) hosted on GitHub Pages:**

1. Create a second repository named exactly **`YOUR-NAME.github.io`** (if you do not have it already)
   with your main thinkhumanly.app site in it.
2. In that repository: **Settings**, **Pages**, **Custom domain**: type `thinkhumanly.app`, click Save.
3. At the company where you bought the domain, open its DNS settings and add:
   - Four **A** records for `@`: `185.199.108.153`, `185.199.109.153`, `185.199.110.153`, `185.199.111.153`
   - One **CNAME** record for `www` pointing to `YOUR-NAME.github.io`
4. Wait for DNS (minutes to a few hours), then tick **Enforce HTTPS** in the same Pages settings.
5. The show now opens at **https://thinkhumanly.app/careers/**. Nothing to change in the careers repository.

**If thinkhumanly.app is hosted somewhere else (Netlify, Vercel, Wix and so on):**
that host has to pass `/careers/*` through to `https://YOUR-NAME.github.io/careers/*`. On Netlify, add
this line to the main site's `_redirects` file:

```
/careers/*  https://YOUR-NAME.github.io/careers/:splat  200
```

Other hosts call this a "rewrite" or "proxy". If your host cannot do it, use a subdomain instead
(for example `careers.thinkhumanly.app`) and build with `npm run build:netlify` (base `/`).

## Backup: Netlify drag and drop (no Git needed)

1. In a terminal in this folder, run `npm run build:netlify`. This makes a folder called **`dist-netlify`**,
   built for the root of a site.
2. Go to **app.netlify.com/drop** and sign in.
3. Drag the **`dist-netlify`** folder onto the page. In a few seconds you get an address like
   `https://random-name.netlify.app`. The show works there straight away, with Notes on key N.
4. To update it later, build again and drag the new folder onto your site's **Deploys** page.

Do not drag the normal `dist` folder to Netlify: it is built for `/careers/` and will show a blank page
at a site root.

## On the show day

- Best setup: the laptop runs the show offline. Use mp4 files (Option A), run `npm run build` once,
  then `npm run preview` and open the address it prints (it ends in `/careers/`). The online
  version needs the school's internet for the whole show.
- Open the Stage on the projector, press F for fullscreen, press N and drag Notes to the laptop screen.
- Rehearse with R to see where you run long.
