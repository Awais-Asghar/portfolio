# claude.md — Awais Asghar portfolio

Living project document. Read this first before changing anything. Keep it current: every design decision, convention and deployment fact lives here. Last full review: 2026-11-06.

## 0. Handoff: current state

- **Live:** https://awais-asghar.vercel.app (Vercel project `awais-asghar`). Source: `github.com/Awais-Asghar/portfolio`, branch `main`. Every push to `main` deploys in about 40 seconds.
- **Verify a deploy:** `curl -sL https://awais-asghar.vercel.app/api/health` returns the deployed commit sha plus `chat` / `email` booleans. Wait until `commit` equals `git rev-parse --short HEAD`.
- **Working:** chatbot (Groq) and contact form plus chatbot email tool (Resend), both verified end to end with real sends. Google Search Console verified; sitemap submitted (44 pages, status Success); home page indexed.
- **Open items:**
  - Google still shows the old title ("Electrical engineer building AI at the edge"), site name "Vercel" and the triangle icon. All three are fixed on the site; waiting for Google to recrawl. Awais was asked to Request indexing on the home page. Expect title in days, site name and icon in 1-3 weeks.
  - **AI resume source (outdated since 2026-12-13, see section 10b: the repo `.tex` is the source again, do not copy an old Overleaf export over it):** the served AI resume is now his own PDF exported from Overleaf (2026-11-06), so Overleaf is the source and the repo `.tex` is stale. To update it, he exports a new PDF; copy it over `public/resume/Awais_Asghar_AI_Engineer.pdf` and `resume/ai-engineer/`, keeping that file name so links stay valid. It still lists Function Calling (removed from the site at his request) and says objects "were real" where the site says "matched the survey's answer key". Flagged to him; his call.
  - Contact mail is delivered to the NUST inbox, not Gmail (see §7). Suggested to Awais: forward NUST mail to Gmail.
  - Two open Vercel-bot PRs on the repo: #1 Speed Insights, #2 Web Analytics. Not merged; Awais has not decided.
  - TNO detection and FPGA U-Net accelerator are featured but private repos (no README render).
- **Working with Awais:** writes casually ("bro"), wants polished results, reviews by screenshot. He is positioning himself as an **AI Engineer** (applying to AI roles). Use plain hyphens, never em or en dashes, in titles, UI copy and chatbot output. Public email is `awaisasghara786@gmail.com`. He is the **sole founder** of CashFlow; he was a trainer (not a founder) at the robotics/AI bootcamp. No phone number on the site. Resumes carry only the Canadian number (+1 250 507 9045) plus a Portfolio link (2026-10-11). After each deploy, check the change in Chrome (Chrome DevTools MCP) before reporting. That Chrome is a separate profile, logged out of everything, and the Claude in Chrome extension is not connected, so it cannot use his ChatGPT or other accounts: write image prompts and he generates them himself.
- **Commits:** `git -c user.name="Awais Asghar" -c user.email="aasghar.bee22seecs@seecs.edu.pk" commit ...` with the Co-Authored-By trailer from the session's attribution reminder. `gh` was re-authenticated 2026-10-10 via the device flow (`gh auth login -h github.com -p https -w`); git pushes use it.
- **Local environment quirks (Windows):** Node.js 24 is installed but not on PATH in Git Bash: run `export PATH="/c/Program Files/nodejs:$PATH"` first. The session scratchpad gets cleared between sessions, so Tectonic (LaTeX) and Playwright must be re-downloaded there when needed (§10b). Python is `python` (3.11, changed from 3.14 in October) and `pymupdf` is no longer installed; use `pdftotext` (in Git Bash) for PDF text. Use `python -I` for scripts.

## 1. Purpose and audience

Personal portfolio for **Awais Asghar** (BE Electrical Engineering, NUST 2026; AI Engineer: ML, deep learning, computer vision, LLMs, agents, edge AI / FPGA). Readers are recruiters, engineers, professors and collaborators. Goals, in order:

1. Show the range and depth of his projects (43 GitHub repos, categorised, each with a thumbnail and its README rendered in place), led by AI work.
2. Make contact effortless: a contact form and an "Ask about Awais" chatbot that answers from site content and can email him.
3. Look like a considered editorial publication, not a template.

## 2. Stack and commands

| Piece | Choice |
|---|---|
| Framework | Next.js 16.3 (App Router, Turbopack, `src/` layout), React 19, TypeScript strict |
| Styling | Tailwind CSS v4 (tokens in `src/app/globals.css`, no tailwind.config) |
| Motion | `motion` (Framer Motion) for reveals, hero and chat panel; all respects `prefers-reduced-motion` |
| Fonts | `next/font/google`: Fraunces (display serif), Inter (body), JetBrains Mono (metadata) |
| Markdown | `react-markdown` + `remark-gfm` + `rehype-raw` + `rehype-sanitize` |
| Chat LLM | Groq via `groq-sdk`; `MODEL_CANDIDATES` in `src/lib/groq.ts`: `GROQ_MODEL` env, then `openai/gpt-oss-120b`, `openai/gpt-oss-20b`, `qwen/qwen3.8-27b`. Falls through on model-not-found and on 429 / 413 / 503 |
| Email | Resend via `resend` SDK |
| Validation | `zod` v4 |
| Icons | `lucide-react` v1 (brand icons in `src/components/ui/icons.tsx`) |
| Hosting | Vercel (hobby), auto-deploys from GitHub `main` |

```bash
npm run dev          # local dev, http://localhost:3000
npm run build        # production build (also type-checks)
npm run check        # tsc --noEmit && eslint .
npm run thumbs       # regenerate public/thumbnails/*.svg from src/data/projects.ts
npm run prompt-size  # chatbot system prompt size for three sample questions
npm run format       # prettier
```

Node 20.9+ required (developed on Node 24 LTS). Next 16 ships its own docs in `node_modules/next/dist/docs/` (see `AGENTS.md`); read those, not memory, for framework APIs (async `params`, `PageProps`, metadata `verification`, etc.).

## 3. Directory map

```
claude.md / CLAUDE.md          this file (Windows: same file)
AGENTS.md                      Next.js agent rules (points at bundled docs)
scripts/generate-thumbnails.ts deterministic SVG thumbnail generator (~40 motif renderers)
Thumbnails/                    raw 1536x1024 PNG thumbnail sources from Awais (gitignored)
docs/                          README screenshots (home, projects, featured, chat, project-dark)
resume/ai-engineer/            AI / ML resume: .tex source + built PDF
resume/embedded/               Embedded Systems resume: .tex source + built PDF
resume/hardware/               FPGA / Hardware resume: .tex source + built PDF
public/
  thumbnails/<slug>.svg        generated art, one per project (43)
  thumbnails/<slug>.jpg        custom photo thumbnails (36), used when `thumbnail` is set
  resume/*.pdf                 the three resumes the site serves (copied from resume/*)
  images/avatar.jpg            real portrait, 1122x1402 (4:5), stone backdrop
src/
  app/
    layout.tsx                 fonts, metadata (seoTitle, verification), Nav/Footer/ChatWidget, ThemeScript
    page.tsx                   home + JSON-LD @graph (WebSite, ProfilePage, Person)
                               order: Hero → Marquee → Featured → About → Experience → Education → Skills → Recognition → Contact
    projects/page.tsx          filterable grid (client) with ?c=<category>&q=
    projects/[slug]/page.tsx   detail: header, metrics, thumbnail, README (ISR 24h), related
    resume/page.tsx            resume switcher + embedded PDF (ResumeViewer)
    chat/page.tsx              the chat in its own tab (noindex, own icon.png); the widget fills it
    api/chat/route.ts          Groq streaming + send_message_to_awais tool
    api/contact/route.ts       Resend contact endpoint
    api/health/route.ts        commit sha + env booleans; ?probe=1|2|3 for Groq diagnostics
    fonts/                     WOFF fonts for the OG image
    favicon.ico, icon.svg, apple-icon.png, opengraph-image.tsx, sitemap.ts, robots.ts, not-found.tsx
  components/
    layout/  Nav, Footer, ThemeToggle, ThemeScript
    home/    Hero, Marquee, FeaturedProjects, About, Experience, Education, Skills (+ SkillsGrid), Recognition, ContactSection, ResumeViewer,
             SectionTitle (tab title follows /#about, /#experience, /#contact links)
    projects/ ProjectCard, ProjectGrid, CategoryBadge, ReadmeRenderer
    chat/    ChatWidget (launcher + panel + streaming client + dash humanizer + auto-growing input)
    ui/      Section, Reveal, Button, Badge, icons, DocLinks, TypingBubble,
             effects (Magnetic, VelocityTilt, HoldToConfirm, ProgressFill, Squash, usePointerMotion)
  data/
    profile.ts        everything about Awais that is not a project (single source of truth)
    projects.ts       all projects, typed; drives grid, detail pages, thumbnails, sitemap, chatbot
    categories.ts     8 categories with label, hue, motif
    chat-knowledge.ts builds the query-aware chatbot system prompt from profile + projects
  lib/
    groq.ts     Groq client (20s timeout, no retries), MODEL_CANDIDATES, createStream fallback, drainStream, chat tool schema
    email.ts    zod contact schema + Resend send (shared by form and chatbot tool); RESEND_ACCOUNT_EMAIL
    github.ts   README fetch (raw, cached 24h) + relative-URL rewriting to raw.githubusercontent.com/HEAD
    site.ts     canonical site URL (hardcoded production URL, see §9)
    rate-limit.ts in-memory sliding window; utils.ts cn()
```

## 4. Design system ("clean editorial light")

**Tokens** (CSS variables on `:root`, dark overrides on `:root[data-theme="dark"]`, exposed to Tailwind through `@theme inline`):

| Token | Light | Dark | Use |
|---|---|---|---|
| `--paper` | `#faf8f3` | `#111113` | page background |
| `--paper-2` / `--paper-3` | `#f2eee6` / `#e9e4d9` | `#18181b` / `#202024` | cards, inputs, chips |
| `--ink` / `--ink-2` | `#141416` / `#3a3a40` | `#f2efe8` / `#cfcbc2` | text |
| `--muted` | `#6b6b70` | `#8f8c85` | secondary text |
| `--rule` / `--rule-strong` | `#e3dfd5` / `#c9c3b6` | `#27272c` / `#3a3a41` | hairlines, borders |
| `--accent` | `#b8412b` (oxide red) | `#e2694f` | one accent only: links, active states, dot marks |
| `--teal` | `#2f5f63` | `#6cb0b5` | secondary tint (hardware ticker dots) |

Tailwind classes: `bg-paper`, `text-ink`, `border-rule`, `text-accent`, `bg-teal`, etc. Utilities: `container-x` (max 76rem, responsive gutters), `eyebrow` (mono uppercase label), `link-underline`.

**Type**: Fraunces for h1–h3 and `.font-serif` (opsz 144, SOFT 30; italic accent words use SOFT 100). Inter body at 16px. JetBrains Mono for dates, tags, metrics labels. Big numerals use Fraunces.

**Layout rules**: sections are `py-20 md:py-28` with a top hairline and a numbered eyebrow. Cards: 1px `rule` border, 6px radius, thumbnail 16:10, title below the image, tech list in mono. Hover: image scales 1.025, title grows an underline. No drop shadows except `shadow-card` on the portrait and chat panel. Toolkit items are outlined pill chips. Experience dates and status badges never wrap (`whitespace-nowrap`; experience date column 200px).

**Hero**: no eyebrow (removed 2026-12-08 at Awais's request); h1 "AI engineer working on *ML, LLMs and AI agents*." (italic accent part is hardcoded in `Hero.tsx`, with a non-breaking space in "AI agents"); tagline from `profile.tagline`. Portrait card overlay shows only the name and a GitHub button (location removed at Awais's request).

**Motion**: `Reveal` fades/rises 18px on scroll (once). Hero staggers 80ms. Skills ticker (`Marquee.tsx`) has two rows: AI/ML/DL (`profile.marquee.ai`, red dots) scrolling left and hardware (`profile.marquee.hardware`, teal dots) scrolling right, 4s per item so both rows move at the same speed, faded edges, pauses on hover/focus, pause button at the LEFT end (on the right it hid under the chat launcher on laptop screens). Everything is static under reduced motion. Never use `initial={false}` with reduced motion (see decision log).

**Micro-interactions** (2027-01-02, `ui/effects.tsx`), one job each: magnetic pull on all three hero buttons (max 7px); "Ask me anything" also shows three typing dots inside its chat bubble on hover or focus (`TypingBubble` in `Hero.tsx`, `.typing-dots` in `globals.css`); velocity tilt on project card images (tips with pointer speed, max 5 degrees, settles flat when the pointer stops); a gliding pill behind the active project filter (shared `layoutId`); the projects search widens from 240 to 320px on focus (kept visible, never collapsed to an icon); the theme icon squashes on each press (keyed to presses, so it never plays on load); the mobile menu grows out of its button (transform-origin read from the button); a page-shaped skeleton covers the resume PDF until it loads (4s fallback, because some browsers never fire load); the contact submit button fills as a progress bar; Clear chat in the assistant is now Hold to clear (800ms, drains if released, Enter/Space hold too, a screen-reader click confirms at once). Second pass the same day, at Awais's request ("these buttons have no effect"): a pill glides behind the hovered nav link (`layoutId`, clears when the pointer leaves the menu) and the theme toggle is magnetic; About columns fill the hairline above them with accent on hover; interest and experience chips lift and fill with ink (`Badge interactive`); "Prefer to chat?" has the typing dots (`ui/TypingBubble.tsx`, shared with the hero) and a drawn underline; coursework and leadership rows slide right with an accent marker; link arrows nudge the way they point and the download arrow drops (pure CSS on `svg.lucide-*`, in `globals.css`); the selected resume card's background glides between cards; resume downloads, footer icons and project-page buttons are magnetic. The Toolkit is now `home/SkillsGrid.tsx`: numbered cells with tool counts, an accent spotlight that follows the cursor (`.skill-spot`, CSS variables), an accent line across the top on hover, and area filters (All, AI & LLMs, Software & MLOps, Hardware, from `area` on each `profile.skills` group) that dim the other cells instead of removing them. Project search: every word must match; if nothing matches exactly it retries allowing one wrong, missing, extra or swapped letter in words of four or more letters (whole words first, then half-typed ones) and says "including close spellings"; the browser's own second clear button is hidden. Third pass (site-wide scan): every section header's hairline draws in from the left with a short accent lead (`DrawnRule` in `ui/Section.tsx`); hero stats count up once (`CountUp`, the real value is what the server renders) and the portrait tilts slightly; Experience and Education entries: on hover the date turns accent with a dot, the title gets an accent underline, and the bullet dashes stretch and turn accent in sequence; publication cards lift with the spotlight (`Spotlight` in effects) and a pulsing status dot; project pages: stack chips react, each #tag links to `/projects?q=<tag>`, metric boxes tint, the hero image zooms 1.5%, the repository card has the spotlight, "See all" has an arrow; chat starter chips lift and fill; the send arrow nudges up; a form field's label turns accent while focused; the 404 button is magnetic. Contact form (2027-01-02, Awais's idea): after a successful send the whole form folds down into a paper plane that swoops to the top right along a drawn accent curve (the plane follows the same cubic Bezier as its trail; the flight distance is clamped to the viewport so nothing scrolls sideways), then a "Message sent." card with a drawn tick, the sender's first name and a draining bar shows for 4.5s (or until "Write another message"), then a fresh empty form returns. The box keeps its measured height throughout, so the page never jumps; the card takes focus when it mounts and is a `role=status` live region. On an error the form stays with the text intact. Under reduced motion it skips the fold and flight. Nav hover pill and theme toggle outline use ink at 50% (`border-ink/50 bg-ink/[0.1]`), because `paper-2` was nearly invisible (1.06:1 in dark mode); the outline is 3.4:1 in light and about 4.8:1 in dark. Decoration (magnetic, tilt) runs only for a fine pointer without reduced motion; feedback (hold fill, send fill) stays but loses its springs. Liquid heart was left out: the site has nothing to like. Research behind the choices: no study shows users prefer any of these, so each is subtle and functional (NN/g and Viget on skeletons: only for waits over about a second; hold-to-confirm suits irreversible actions).

**Dark mode**: `ThemeScript` sets `data-theme` before paint from `localStorage.theme` or OS preference; `ThemeToggle` flips it. Tailwind `dark:` variant is remapped to `[data-theme="dark"]`. Generated SVG thumbnails stay paper-coloured in dark mode by design.

**Thumbnails**:
- **Custom photos (36 projects)** via the `thumbnail` field: Awais's generated 1536x1024 PNGs from `/Thumbnails/`, centre-cropped to 1536x960 (16:10), mozjpeg q84 (~170 KB), at `public/thumbnails/<slug>.jpg`. Served through next/image with `sizes` hints (cards fetch ~640w). For sharp detail-page heroes on retina, sources should be 2400x1500 or larger. Newer ChatGPT images arrive about 16:9 (1672x941) with content right up to the sides, so do not crop those: extend the top and bottom by mirroring the edge to reach 16:10, fading in a blur so there is no seam (plain mirror on star fields). When replacing an image, use a new file name, because the image optimizer caches by URL (`tno-detection` now uses `faintrail.jpg`).
- **Generated SVG (7 projects)**: exam-generator-rag, breastnet (no image supplied), aqi-monitoring, health-tracker, am-superheterodyne, ball-balancing-pid, cache-simulator (Awais's choice). `npm run thumbs` writes 1600x1000 SVGs for every project: paper background, hairline frame, mono category label, first metric as a serif numeral, art from a per-project motif renderer (`motifBySlug`), PRNG seeded by slug. SVGs render `unoptimized`.
- **Rendered size**: grid card max 356x223 CSS px; detail hero 1135x709 CSS px.

## 5. Content model

`src/data/projects.ts` — `Project`:

| Field | Notes |
|---|---|
| `slug` | URL + thumbnail filename. kebab-case, short. |
| `repo` | exact GitHub repo name (README fetch, source link). |
| `title`, `tagline` (one line), `summary` (2–3 sentences) | written for a reader, not copied from README |
| `category` | one of 8 `CategoryId`s; `tags` and `tech` are free text |
| `year`, `period?` | period shown when set (e.g. "2025 – 2026") |
| `live?` | deployed URL |
| `featured?` | 1..8 order on the home page (exactly 8 featured; #1 gets the large card) |
| `isPrivate?` | private repo: no README render, no source button, "Private repo" badge |
| `fork?` | `{ owner, note }` shown as a badge + note |
| `metrics?` | up to 3 `{ value, label }`; first one is drawn on the SVG thumbnail |
| `thumbnail?` | custom 16:10 image, e.g. `/thumbnails/<slug>.jpg`; when absent the generated SVG is used (`thumbnailSrc()`) |
| `motif?`, `accent?` | generated-thumbnail overrides |

**Featured (home page) now**: 1 tno-detection, 2 suresend, 3 driving-scene-segmentation, 4 exam-generator-rag, 5 fpga-unet-accelerator, 6 fabric-defect-detection, 7 skinsense, 8 recyclevision. Section title "AI projects, from research to deployment." (no count, Awais's request). To retarget for hardware roles, move the `featured` numbers (candidates: pipelined-risc-v, single-cycle-risc-v, smart-energy-monitor, car-security-system).

**To add a project**: 1) add an entry to `projects.ts`; 2) either set `thumbnail` (crop the image as in §4) or add a `motifBySlug` entry and run `npm run thumbs`; 3) `npm run check`; 4) commit including the image; 5) push. The chatbot learns it automatically because its prompt is built from the same file.

`src/data/profile.ts` holds name, `headline`, `seoTitle`, `seoDescription`, `tagline`, email, links, resumes, `openTo`, about, education, experience, publications, honors, leadership, skills, coursework and the two-row `marquee`. Edit it for any personal change; the chatbot prompt updates with it.

**Key profile facts (confirmed by Awais)**: public email `awaisasghara786@gmail.com`; Mitacs June 2026 – Oct 2026; NCDC Chip Design Trainee Feb 2025 – May 2026; Deep Learning Lab, NUST SEECS, June – Aug 2024; HamsanTech ML internship June – Aug **2024**; SkinSense 2024; Dean's Honor List **four** times; leadership = Millennium Fellow (BreatheSafe), Outreach Director (GDGoC NUST, 2024-2025), **Founder, CashFlow**.

**TNO / Faintrail numbers**: the source is the final report in the private repo (`report/TNO Detection Report.pdf`, 2026-11-05), not its README (older: 0.990 on 11 nights) or its GitHub description (oldest: 96.7%). 98.5% precision (1,000 of 1,015) is the **filtered network** over 35 night-chips, whose depth is about 24.6 to 24.9. Magnitude 26 (26.05, one night, ON1 field) is the **separate automatic stacked search**. Never merge them into one claim. "Real" in the report means matched a survey-planted object, so the site says "matched the survey's answer key". The final code is `astroai/faintrail` (private); the site still links to the `tno_detection` slug and repo. The repo is private, so its summary stays within what his public CV states.

**Skills**: 12 groups (a multiple of 2 and 3, so the grid has no blank cell) mirroring his CV, plus the hardware groups the Hardware resume needs. Keep one concept per chip: long chips wrap inside the pill.

**Categories** (`categories.ts`): AI & Machine Learning · Computer Vision · LLMs, RAG & Agents · FPGA & Digital Design · Embedded & IoT · Robotics · Startups (id `web`, short "Startup"; CashFlow and Verre Optics) · HPC & Systems.

## 6. Chatbot ("Ask about Awais")

- **UI**: `ChatWidget` in the root layout. The launcher is a round button with the chat logo alone; hover or keyboard focus opens it out to "Ask about Awais" (touch screens keep the circle). Clicking it (or any `open-chat` button) opens `/chat` in a new tab (named `ask-awais`, reused next time), where the same widget fills the screen. It is opened by clicking a temporary link, not `window.open`: in Chrome, `window.open` was refused even from a trusted click while a link got through (2026-12-27). The old 400x640 corner panel is therefore never shown any more; its code is still in the widget until Awais says to remove it. Looks like a chat app (2026-12-27, Awais asked for "like WhatsApp"): header is the logo, "AI Assistant" and online / typing / offline; the header content sits in the same centred column as the messages (2026-12-27: left-aligned, not centred, but no longer pinned to the window edges); clicking the name opens a profile page ("Contact info": big logo, About, links to resume, projects and contact). The tab is titled "AI Assistant" with the logo as its icon. The logo is `public/images/chat-logo.png` and `chat-logo-dark.png`, repainted in the site colours from `Thumbnails/chat-logo-source.webp`. `window.dispatchEvent(new CustomEvent("open-chat"))` opens it (hero and contact section use this). Starter questions on an empty chat are what recruiters usually ask about a candidate. Escape closes the profile, then the panel. The messages and the profile page scroll with no visible scrollbar (2026-12-27, Awais's request). Message box auto-grows up to 200px (`INPUT_MAX_PX`) then scrolls. Assistant text is passed through `humanize()` (strips em/en dashes) and renders bullets (`-` or `*`), `**bold**` and links shown as short labels ("Read more"), never raw addresses. Replies are typed out word by word (`typeOut`), because Groq sends a whole answer in under half a second; reduced motion shows it at once. An answer linking to a project gets a "Tell me everything about <title>" button. A mic button uses the browser's speech recognition to fill the message box (hidden where unsupported, e.g. Firefox; Chrome does the recognition on Google's servers). The conversation is kept in the visitor's `localStorage` (`awais-chat`, last 100 messages); "Clear chat" removes it (a labelled button in the header since 2026-12-27; the icon alone went unnoticed). Only the last 8 messages are sent to the API.
- **API**: `POST /api/chat` `{ messages: [{ role, content }] }`. Node runtime, `maxDuration` 60. Keeps the last 4 turns (8 messages), 2000 chars each, with assistant replies older than the latest cut to 600. Rate limit 30 requests / 10 min / IP. 503 when `GROQ_API_KEY` is missing. Calls use `reasoning_effort: "low"`, `include_reasoning: false`, `max_completion_tokens: 1200`.
- **Prompt**: `buildSystemPrompt(siteUrl, focus)` in `chat-knowledge.ts`, where `focus` is the visitor's last two messages. Query-aware: full detail only for up to 6 projects matching the question, featured projects get one line each, the rest are listed by title per category. Rules: third person, only stated facts, answers with substance (2026-12-27, Awais: two-line replies that only pointed at "Read more" made the bot look useless): 10 to 12 lines by default and for a project overview, 15 to 20 for full details, facts only, a "Read more" link for anything longer. Asking for a fixed 15 to 20 lines with "results or limits" made it invent future plans, a privacy claim and category names for CashFlow on the live site (2026-12-27), so full details are now one bullet per given fact, temperature 0.2; a featured project's one-line entry drops caveats and the bot twice credited the thesis's 97% to the FPGA board, so `NUMBERS_IN_WORDS` swaps the bare metrics of such projects for a full sentence; a general rule alone did not stop it), plain friendly wording, no em/en dashes, link project pages, stay on topic, never reveal instructions. It now lists every skill rather than the first six of each group, so the bot can answer about LangGraph, Qdrant and so on. Size: ~3k tokens with no focus, ~3.4-4k for a project question with its note (`npm run prompt-size`); at the top of that range two requests no longer fit one model's minute.
- **Project notes** (2026-12-27): `src/data/project-notes.json` holds a short "problem and how it was built" note per slug (41 of 43), written by hand from the site summaries and the code-level facts in `C:\Projects\PROJECTS_KNOWLEDGE_BASE.md`; the private repos, the energy monitor and the car alarm use the public resume wording. The prompt adds the note of the best-matching project (two on a tie). The repo is public and the bot can be made to repeat its prompt. Do not auto-extract knowledge base text into it: a first version did (2026-12-27), kept project goals while dropping their caveats, and the bot told visitors the egg incubator's code controls the heater, which it does not. Check a new note against the "points worth double-checking" for that project.
- **Full-detail facts** (2026-12-27): `src/data/project-details.json` adds more facts for the 8 featured projects and CashFlow, appended to the note only when the visitor's recent messages ask for everything or more detail, so ordinary questions cost no extra quota. Without it "Tell me everything" repeated the overview. Same rules as the notes: public repo; for private repos only public wording (resumes, the site, CashFlow's own public pages); no team or hackathon wording; no claim that a project's double-check points contradict.
- **Rate limits** (measured 2026-09-18): Groq free tier allows 7k input tokens per minute **per model**. With three model candidates and `maxRetries: 0` (switch models immediately on 429), the site serves roughly six answers a minute; beyond that the visitor sees "I'm getting a lot of questions right now… try again in a minute". Lifting it: Groq Dev tier, or more model candidates.
- **Tool**: `send_message_to_awais({ name, email, message })`. Pass 1 streams with `tool_choice: "auto"`. If a tool call arrives, the server validates with the same zod schema as the form and calls `sendContactEmail(…, "chat")`, then writes a **fixed confirmation** ("Done. Your message is in Awais's inbox…") instead of a second model pass, because that pass took 40s+ to start on Groq and hit Vercel's timeout.
- **Debugging**: header `x-debug: 1` on `/api/chat` appends the upstream error to the fallback text. `GET /api/health?probe=1` lists live Groq models and runs a one-line completion; `probe=2` adds a streaming call with tools; `probe=3` replays the send-message flow with timings (no email sent).

## 7. Contact and email

- `POST /api/contact` `{ name, email, message, company }`. `company` is a honeypot: if filled, respond `{ ok: true }` and drop. zod validation → 400 with the first issue. Rate limit 5/hour/IP → 429. Missing `RESEND_API_KEY` → 503 and the form shows a `mailto:` fallback. Resend failure → 502.
- **Delivery vs display**: the site shows `profile.email` = `awaisasghara786@gmail.com`, but mail is delivered to `CONTACT_TO_EMAIL` or else `RESEND_ACCOUNT_EMAIL` = `aasghar.bee22seecs@seecs.edu.pk` (in `src/lib/email.ts`). Resend's free tier only delivers to the account owner's address (the Resend account was created with the NUST address) until a domain is verified. Never point delivery at the Gmail address without first changing that, or the form and chatbot tool will fail. `replyTo` is the visitor, so replies work from either inbox.
- Sender `Portfolio <onboarding@resend.dev>` (override `CONTACT_FROM_EMAIL` after verifying a domain). Branded HTML + plain-text body. Subject `Portfolio message from <name>` (+ " (via chatbot)").

## 8. Environment variables

| Var | Required | Notes |
|---|---|---|
| `GROQ_API_KEY` | for chat | set in Vercel production |
| `RESEND_API_KEY` | for email | set in Vercel production |
| `CONTACT_TO_EMAIL` | optional | delivery inbox; unset in production → `RESEND_ACCOUNT_EMAIL` (NUST) |
| `CONTACT_FROM_EMAIL` | optional | after verifying a domain in Resend |
| `GITHUB_TOKEN` | optional | raises the README fetch limit (unauthenticated is enough for ISR) |
| `GROQ_MODEL` | optional | prepended to `MODEL_CANDIDATES` in `src/lib/groq.ts` |
| `NEXT_PUBLIC_SITE_URL` | optional | overrides the canonical URL; otherwise `site.ts` uses the hardcoded production URL in production, the preview URL on previews, localhost locally |

Local: copy `.env.example` → `.env.local` (none exists on this machine). Production: Vercel → Project → Settings → Environment Variables → add → **Redeploy** (env changes only apply to new deployments). Confirm with `/api/health`.

## 9. Deployment and search

- GitHub `Awais-Asghar/portfolio`, branch `main` = production; other branches get preview deployments. Vercel team `awais-asghar-s-projects` (`team_Ese4jZpHuBuArx5kzf9qsmOy`), project `awais-asghar`.
- The **Vercel MCP connector cannot see this project** (its `list_projects` shows only verre-optics and techstore-chatbot), and `create_git_project` reported projects that never existed. Use `/api/health` and `gh api repos/Awais-Asghar/portfolio/deployments` to check deploys. If a push does not deploy (happened once on 2026-10-11), the next push re-triggers it.
- **Domain history**: Awais linked the repo in the dashboard; two projects briefly coexisted; the spare was deleted, the survivor renamed `awais-asghar`, and the `awais-asghar.vercel.app` alias attached by hand. `VERCEL_PROJECT_PRODUCTION_URL` lagged behind, so `src/lib/site.ts` hardcodes `PRODUCTION_URL = "https://awais-asghar.vercel.app"`. If a custom domain is bought, change that constant (or set `NEXT_PUBLIC_SITE_URL`), and update the README and both resume `.tex` files.
- Build: `next build` (Turbopack). Project pages are prerendered for all slugs (`generateStaticParams`, `dynamicParams=false`); READMEs revalidate every 24h.
- **Google Search Console** (2026-10-10): URL-prefix property for `https://awais-asghar.vercel.app`, verified by `verification.google` in `src/app/layout.tsx` (keep it, or ownership is lost). Sitemap `sitemap.xml` submitted 2026-10-10: Success, 44 pages. Home page indexed.
- **What Google reads**: `<title>` = `profile.seoTitle` ("Awais Asghar - AI Engineer"; the same string is the browser tab, Google title, OG/Twitter title and ProfilePage name), description `profile.seoDescription`, other pages `%s - Awais Asghar`. Home sections reached by nav links get "About - Awais Asghar", "Experience - …", "Contact - …" in the tab via `SectionTitle`, which reads the clicked link's hash (Next uses pushState for same-page hash links, so no hashchange fires). It deliberately ignores scroll position: crawlers render with a tall viewport, and a scroll-spy title could leak into Google's result; site name from WebSite JSON-LD `name` "Awais Asghar"; favicon `src/app/favicon.ico` (16/32/48, built from `icon.svg`).

## 10. Decision log

- **2026-09-18** Visual direction: *clean editorial light* (Awais's choice over dark circuit / neon). Dark mode kept as a toggle.
- **2026-09-18** Chat LLM: Groq free tier (Awais's choice over Anthropic / Gemini). Llama 3.3 70B was planned, but Groq had retired it; default is `openai/gpt-oss-120b` with fallbacks.
- **2026-09-18** Email: Resend (Awais's choice over Web3Forms / Gmail SMTP).
- **2026-09-18** Thumbnails: generative SVG per project (Awais's choice). Superseded on 2026-09-24 for 34 projects by his own photo images (§4).
- **2026-09-18** Four repos are private (`FPGA-U-Net-Accelerator`, `FYP-AI-Accelerator`, `tno_detection`, `cashflow`): "Private repo" badge, no README, no source link; summaries only restate the public CV. Making them public enables README rendering with no code change.
- **2026-09-18** No phone number on the site (privacy).
- **2026-09-18** Next.js 16 (latest at scaffold time); conventions checked against the bundled docs.
- **2026-09-18** Motion: never use `initial={false}` under reduced motion. The server renders the hidden initial style and the client skips the animation, leaving sections invisible. Always animate; set `transition.duration = 0` when `useReducedMotion()` is true.
- **2026-09-18** OG image fonts are bundled as WOFF in `src/app/fonts/` and read with `fs` (traced via `outputFileTracingIncludes`); fetching Google Fonts at build time was unreliable.
- **2026-09-18** README images render through plain `<img>` (not `next/image`) because GitHub asset URLs are unbounded; the sanitiser allows `img`, `picture`, `details`, `video`, `align`/`width`.
- **2026-09-18** Groq removed `llama-3.3-70b`; the chat moved to gpt-oss models with a fallback chain, a compact query-aware prompt (free-tier token limits) and a fixed tool confirmation (second pass too slow).
- **2026-09-24** Tab and preview titles use a plain hyphen (" - "), not an em dash (Awais's request).
- **2026-09-24** 34 custom photo thumbnails added via the new `thumbnail` field; raw PNGs gitignored in `/Thumbnails/`.
- **2026-10-10** Google Search Console verification tag added; sitemap submitted.
- **2026-10-11** Real portrait replaces the GitHub avatar: 1122x1402 (4:5), warm stone gradient backdrop (`#D2CABB` → `#9A9083`) chosen to sit well in both themes.
- **2026-10-11** Google listed the site as "Vercel" with Vercel's triangle. Cause: the create-next-app `favicon.ico` (Vercel logo) was never replaced and is listed first in `<head>`, and there was no WebSite structured data. Fix: new `favicon.ico` from `icon.svg`, `apple-icon.png` (180, full bleed), and JSON-LD `@graph` of WebSite + ProfilePage + Person. Never reintroduce the starter favicon.
- **2026-10-11** Repositioned as **AI Engineer**: hero headline, eyebrow and tagline rewritten (§4). `seoTitle` was first "Awais Asghar - AI Engineer | AI | ML | DL | LLMs | AI Agents" (his LinkedIn headline), then shortened the same day to "Awais Asghar - AI Engineer" because he wanted a clean browser tab. The keywords live on in `seoDescription`.
- **2026-10-11** Public email changed to Gmail; delivery stays on the Resend account address (§7). HamsanTech internship moved to 2023 and to the bottom of the timeline (reversed 2026-11-06). Leadership: "Co-founder, Robotics & AI training startup" removed (he was a trainer), "Founder, CashFlow" added (sole founder). SkinSense dated 2023 (reversed 2026-11-06). Dean's Honor List four times everywhere. "Web & Product" category renamed Startups. UI fixes: outlined toolkit chips, non-wrapping dates and badges, chat subtitle "AI Assistant", auto-growing chat input.
- **2026-10-11** Hero ticker split into two rows, **opposite directions**. Reddit was unreachable (blocks automated access); evidence used: design-component defaults (Framer's marquee defaults to opposite rows; shadcnblocks ships "double-row alternating marquees") and their caveat that alternating rows need spacing to stay legible, plus WCAG 2.2.2 (moving content over 5s must be pausable; hover-pause alone is not enough). Hence slow speed, 16px row gap, edge fade, pause button, static under reduced motion. Next.js dropped from the ticker.
- **2026-10-11** Featured set refocused on AI for job applications (§5). Pipelined RISC-V, smart energy monitor, CashFlow and the AI agents workshop are off the home page but remain in the grid.
- **2026-10-11** Portrait overlay: location line removed; ticker pause button moved left so the chat launcher cannot cover it.
- **2026-11-06** Added SureSend (LLMs, RAG & Agents, live demo) and Credit Behavior Intelligence (AI & ML, not featured). TNO project retitled "Faintrail: Trans-Neptunian Object Detection" and rewritten, Mitacs dates and bullets updated from his new CV, skills rebuilt into 12 groups, ticker extended. Detail-page stat grid: an odd last metric now spans the row instead of leaving a blank cell.
- **2026-11-06** Awais settled the date conflicts with his new CV: HamsanTech June-Aug 2024 (reversing his October answer, so SkinSense is 2024 too), Deep Learning Lab June-Aug 2024 (he confirmed the dates; NUST SEECS follows the same CV entry), ESDAC May-Aug 2023. Timeline order: Mitacs, NCDC, Deep Learning Lab, HamsanTech, Robotics Tutor, ESDAC. SureSend featured at #2 for AI applications; vehicle-detection left the home page because it is the lowest ranked and absent from his CV's selected projects (my pick, he asked only that SureSend go on).

- **2026-12-07** Project and profile claims narrowed to what each repo's code and saved outputs support (TNO, FPGA accelerator, segmentation, fabric, SkinSense, RecycleVision, SureSend, processors and the embedded builds). Do not restore a removed number without evidence for it. Both resume PDFs still carry the older wording. Open questions for Awais: which Jetson board, whether the RISC-V cores were run on the Nexys A7, and whether the private `FPGA-U-Net-Accelerator` repo (not reviewed) supports more than the page now says.

- **2026-12-08** At Awais's request: hero eyebrow and the footer's location and tech credit removed (footer bar is just the copyright line); Dean's Honor List dated 2024-2026; About retitled "From transistors to Trans-Neptunian Objects." and rewritten; Education is its own section (04) after Experience; "Embedded System Design" added to interests. He offered matric and intermediate grades for the Education section.

- **2026-12-10** Experience rebuilt from Awais's ten internship certificates and letters (`Documents\Awais Docs\Internships`; section 44 of `PROJECTS_KNOWLEDGE_BASE.md`). Order now: Mitacs, NCDC, Deep Learning Lab, ESDAC, Murabbi/HamsanTech, Murabbi Assistant Trainer. Changes: ESDAC moved to June-Aug 2024 and renamed Embedded Systems & Photonics Intern (certificates say 2024 and "introduction", so the bootloader/kernel/real-time bullet went); Robotics & AI Tutor became Assistant Trainer, June-July 2024, supervisor Dr. Nazia Perwaiz (the EV3, "co-led" and Prime Minister presentation claims are not in the letter, so they were removed; restore only with another source); Deep Learning Lab bullets now match the certificate (course, exam, CUDA GPU training; no PyTorch, TensorFlow or transfer-learning claim); HamsanTech entry now "Murabbi & HamsanTech", Tableau and delivered dashboards removed, Power BI workshop added (the letter says skin cancer detection from image analysis while the SkinSense repo uses lesion metadata; the 0.963 AUC bullet stays because the repo supports it); NCDC gained a bullet for the summer 2025 internship (the certificate does not cover the Feb 2025 to May 2026 trainee role, so those dates still need Awais's own letter). Still open: Millennium Fellowship "Class of 2025" and "top 4%" are not on the certificate; Tableau still sits in the skills list; both resume PDFs carry the old dates.

- **2026-12-13** At Awais's request the ESDAC internship (embedded Linux and photonics) is removed from the portfolio and from every CV; the experience order is now Mitacs, NCDC, Deep Learning Research Intern, Machine Learning Research Intern (Murabbi & HamsanTech), Assistant Trainer. He also confirmed: the Prime Minister presentation has no source (stays removed); the RISC-V cores were never run on the Artix-7 board and the car alarm was simulation only; SkinSense was the HamsanTech capstone; NCDC trainee dates (Feb 2025 - May 2026) cover the summer 2025 internship plus the final year project hosted with NCDC; the thesis repo to use for facts is Hardware-Accelerator-For-Image-Segmentation (its report: baseline V0 is 8.656M parameters, 32 MB; V1 is 0.539M, 570 KB at INT8, 56x). CVs now come from a LaTeX master (not in this repo); resumes carry the Canadian phone number only.
- **2026-12-13** Millennium and GDG certificates checked. The Millennium one certifies completion of a fellowship project (BreatheSafe) with no date, class or "top 4%", so those claims were removed (restore "top 4%" only with an acceptance letter or email). The club role is Outreach Director, GDGoC NUST, tenure 2024-2025.
- **2026-12-13** Home page redesign at Awais's request: hero "disciplines" stat removed; "Open to" box removed from About (data kept for the chatbot and hero line); About rewritten as a lead plus Research / Hardware / Products / Interests rows titled "I build AI, and I know the hardware it runs on."; section headings, intros, experience and education text use the full container width (he dislikes half-width text). Roles renamed: HamsanTech is "AI and ML Research Intern", Deep Learning Lab is "Machine Learning Research Intern". Matric (2020, 1063/1100) and F.Sc. (2022, 1064/1100) added to Education from the BISE Multan certificates; never print roll numbers or date of birth on the site itself.
- **2026-12-13** Proof links: experience, education and leadership entries carry `docs` (label + Drive URL), rendered by `ui/DocLinks.tsx` under the entry; each fact is listed once (Mitacs and Millennium left Honors, scholarship and Dean's List left Education; Education shows only totals and grade). Do not link the PEC documents or the Murabbi AI/ML internship letter (they carry personal identifiers). The photonics and embedded Linux certificates are not linked (ESDAC removed).
- **2026-12-13** Line length (supersedes the full-width rule above): he does not want body text stretched across the page, nor an empty right half. Headings stay on one line; body text is kept to roughly 50-80 characters (Baymard: 50-75); Experience and Education are date | text | document links columns, About is a lead plus three short columns.
- **2026-12-13** Hero stat restored at his request as "8 project areas" (count of `categories`); not "research areas" because Startups and Embedded are not research.
- **2026-12-13** Honors moved under the degrees they belong to (Education); `profile.honors` no longer exists and section 06 is Publications only. Document column in Experience/Education appears from `xl` (1280px); below that the links sit under the text. Hero headline is one step smaller between 1024 and 1279px.
- **2026-12-27** SureSend `live` link removed from `projects.ts` at Awais's request: the Render demo is offline (503). Restore it only after the demo answers again.
- **2027-01-02** Micro-interactions added (see section 4). Local testing note: Chrome DevTools' window gets throttled to a few frames a second when it is not in front, so measure springs in a later call than the action, not mid-script.
- **2026-12-27** Footer copyright shows 2027 a few days early (Awais's request): `Math.max(2027, current year)` in `Footer.tsx`.

## 10b. Resumes

- The site serves three two-page resumes from `public/resume/`, listed in `profile.resumes`: `Awais_Asghar_AI_Engineer.pdf` (primary, hero download button), `Awais_Asghar_Embedded_Systems.pdf` and `Awais_Asghar_Hardware.pdf` (titled FPGA and Hardware Engineer). Sources sit in `resume/ai-engineer/`, `resume/embedded/` and `resume/hardware/`; keep the file names so shared links stay valid.
- Rebuilt 2026-12-13 from Awais's CV master (`C:\Projects\CV\Awais_Asghar_CV_Master.tex`, not in this repo). This replaces his Overleaf AI export of 2026-11-06. Header carries the Canadian phone only. No PEC document links. Left out on purpose until there is evidence: "top 4%" (Millennium), power figures, anything on the ESDAC internship (removed at his request). Segmentation accuracy figures are for the floating point model; 570 KB is the INT8 weight size.
- Build: `pdflatex` (in WSL on this machine) or Overleaf, two passes; check the log for "Overfull" and that each stays at two pages. Copy the PDF to both `resume/<dir>/` and `public/resume/`.
- **No in-progress publications** (no papers section, no "manuscript in preparation") on the served resumes (Awais, 2026-12-13). The site's Publications section was not part of that request. He also rejected the AI summary line about the NRC 98.5% result plus compressing models for edge hardware.
- Rewritten 2026-12-26 with fuller descriptions and new summaries. The three PDFs match the job-application CVs in `C:\Projects\CV\Industry\`. The embedded resume covers embedded projects only and includes the smart energy monitor (voltage and firmware only). The AI resume links the SureSend demo video.
- Revised 2026-12-27 at Awais's request: Education follows the summary; no core-skills line in the summary; projects list their features with no team or hackathon wording; no duplicate segmentation project.
- Resumes shorten some experiences to fit two pages. The full text is kept in `C:\Projects\PROJECTS_KNOWLEDGE_BASE.md` section 45 (and the CV master): shorten only in the resume, never there.

## 11. Backlog / ideas

- Merge or close the Vercel-bot PRs (#1 Speed Insights, #2 Web Analytics) once Awais decides.
- Buy a custom domain (e.g. `awaisasghar.com`): better on resumes, lets Resend deliver to Gmail and send from his own address. Then update `PRODUCTION_URL`, Search Console (Domain property), README and resumes.
- Groq Dev tier if chat traffic exceeds ~6 answers/minute.
- Make the private featured repos (TNO detection, FPGA U-Net accelerator) public, or add public write-ups, so READMEs render.
- Detail-page heroes are slightly soft on retina (1536px sources); higher-resolution thumbnails would fix it.
- Per-project OG images; blog / notes (MDX) for the two papers in progress; short intro video on the hero.
