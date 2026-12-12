# Instructional design workspace

## Repository layout

Each project gets its own folder. A project can contain several courses.

```
projects/
  <client>-<project-name>/        e.g. hawaiiusa-certification-of-trust
    README.md                     project brief: goal, audience, intake decisions, course list with test links, backlog, open items
    source/                       the client's source material (learning plans, SME docs)
    job-aids/                     follow-through materials learners keep (templates, checklists), when a course has them
    courses/
      <course-name>/index.html    one folder per course; single-file HTML eCourses use index.html
    version-history/              gold-stage zips of each course, one per update (<course>-gold-vNN.zip, committed)
    exports/                      downloaded LMS packages (gitignored; rebuild from Parta)
standards/
  learning-interactives.md        how to plan, build and score practice activities (with rubric)
  parta-manual-upload.md          how the user uploads a course to Parta by hand (call limit reached, or their choice)
tools/
  scorm-mock-lms/run.js           plays a Parta SCORM export end to end against a mock SCORM 2004 LMS
```

- When a new project starts, create its folder and README before you build anything.
- When you add a course to an existing project, add a folder under `courses/` and a row in the project README.
- When the user marks a project complete, merge its branch into `main`: open a pull request into `main` and merge it.
- Use lowercase, hyphenated folder names.

## Workflow

- A new project can start from a short prompt: client (and where its brand comes from), project name, course type and length, learning objectives (or the topic, if there are none yet), audience, the problem and its solution (what goes wrong, what it costs, and how it's solved), and source material. If the prompt names a problem but no solution, ask how it's solved before designing: practice needs a right way to model. Everything else comes from this file, so the prompt only needs what's different.
- Before you design anything, propose intake options (audience, objectives, scope, tone) and wait for confirmation. At intake, also check the need (Serious eLearning Manifesto): is training the right fix, or would a job aid or process change do more? Tie the objectives to a performance goal, and propose follow-through after the course (job aid, manager check-in, spaced practice) and how results will be measured.
- **Build in sprints:** prototype, alpha, beta, gold. Don't build a complete, polished course in the first pass. Choose each sprint's focus, publish it, and get feedback before the next one. Skip a stage only when the context is already strong enough. A typical progression:
  - **Prototype:** the look and feel, the course outline, and one representative page plus the core interactive, so the direction can be judged early.
  - **Alpha:** every page and activity in rough form, with content complete enough to review.
  - **Beta:** feedback applied, full verification (playthrough, layouts, rubric), ready for learner testing.
  - **Gold:** final polish, plus LMS packaging if it's needed.
  Record each sprint's scope and status in the project README. Fold stages together when the project doesn't need all four (for example, apply each round of alpha feedback and re-verify, with no separate beta), and record that in the README.
- **Activity locks only in gold:** in prototype, alpha and beta builds, gated navigation is off so reviewers can move freely. Set one constant at the top of the course script (`BUILD_STAGE`), show a footer note such as "Alpha review build: activity locks are off.", and support `?locks=on` to test the gates early. Set `BUILD_STAGE="gold"` for the gold review and every LMS export.
- **Work from a backlog (SAM, with a little agile):** the sprints above follow the Successive Approximation Model. Borrow only what helps a small team: a backlog, a definition of done and a sprint review. Skip stand-ups, story points, velocity and fixed-length sprints. Size each sprint by what's worth reviewing, not by the calendar.
  - **Backlog:** keep a "Backlog" section in the project README with three lists: **Next** (ordered, top item first), **Later**, and **Parked** (dropped or on hold, with the reason). Each item is a short outcome, not a task list.
  - **Definition of done:** a sprint is done only when it passes the self-review below and is published for the user to test.
  - **Sprint review:** end every sprint by giving the user what was built, what the self-review found, and the top of the updated backlog. Then ask for feedback before starting the next item. Re-order the backlog from that feedback.
  - **Stakeholders:** clients and SMEs don't review every sprint. Collect their questions in the README's open items and bring them in at alpha, beta or gold.
- **Self-review every sprint:** before you publish a sprint, review the build against this file and `standards/learning-interactives.md` (see "Self-review" under Verify), fix what it finds, and re-check. Then publish and ask for the user's feedback.
- After each build, publish the course as a **private artifact page** so the user can test it quickly. Keep the same artifact across revisions, and record its link in the project README.
- Check the layout at 1366×768, 1920×1080 and 2560×1440. Learners take courses on laptops and desktop computers, not phones, so don't test or optimize for phone widths unless the user asks.
- **Build fully in HTML; no native Parta builds.** Courses are single-file HTML eCourses. Don't rebuild a course with native Parta blocks: native blocks can't match the HTML's look and behavior, and every Parta tool call counts against the company's monthly MCP limit (500 calls).
- **Keep Parta calls to a minimum.** Review happens on the private artifact page through prototype, alpha and beta. Don't touch Parta during those sprints. Plan each Parta step before you make the calls, and don't use exports or previews to probe.
- **Two phases in Parta.** Package for the LMS only when the client is ready for final production and export.
  - **Gold review:** send the gold HTML to Parta for the first time, uploaded as plain HTML and embedded by link with `completion:"none"`. Don't zip, don't export SCORM, and don't run the mock-LMS test.
- **Gold-stage zips:** from gold review on, every time a course's `index.html` changes, also save a zip in the project's `version-history/` folder.
  - The zip holds only `index.html`, at the top level. Name it `<course>-gold-vNN.zip` (v01, v02, ...) and never overwrite an earlier one.
  - Commit it with the change, log it in the project README's "Version history" table (version, date, what changed, commit), and send it to the user with SendUserFile.
  - Don't make zips for prototype, alpha or beta builds.
- **Ask before any Parta step:** when a build reaches gold review, or is ready for the LMS, ask the user: "Push it to Parta for you, or send you the file to upload by hand?"
  - **Push:** follow the steps below.
  - **Manual:** send the file with SendUserFile. At gold review that's `index.html`, renamed after the course (for example `trust-account-opening-gold.html`). For the LMS it's a zip that holds only `index.html`. Point the user to [`standards/parta-manual-upload.md`](standards/parta-manual-upload.md).
  - If a Parta call fails on the monthly limit, stop calling Parta and switch to the manual path.
  - Afterwards, record the project link and the file names in the project README.
  - **Final production (only when the user says it's ready for the LMS):** switch to the zip embed, export SCORM and run the mock-LMS test, as described under "LMS completion" below.
- **Sending to Parta at gold review (HTML kept as is):**
  1. Create a COURSE project (named "<Course> (HTML version)") in the client's company.
  2. Assign a branding with no Parta navigation or padding (for HawaiiUSA: "Blank for HTML Creations"), because the HTML has its own header and navigation. Move the project to the In-Progress folder.
  3. Upload the HTML to the project library (S3 multipart: `create_s3_upload` with the exact byte size, PUT the part, then `complete_s3_upload` with its ETag).
  4. Add one landing section with one view block whose `embedded/0` slot is `{sourceType:"link", url:<file URL>, completion:"none"}`.
     Then make the embed fill the screen. Edit the block with a Block Builder draft so the root node is `position: fixed` with top/left/right/bottom 0, one `1fr` row and `rowsGap` 0 (all devices), and the embed spans row 1–2, columns 1–15. Otherwise the iframe gets a fixed grid height (~790px). Check it with a block preview link at 1366, 1920 and 2560 widths.
  5. Record the project link and IDs in the project README, and delete superseded files from the library.
- **LMS completion (SCORM via Parta), for final production only:** the CoT project README is the working reference. Start from the reference course's code. The completion code stays in the course during development; it does nothing outside the SCORM player.
  - Upload a zip that holds only `index.html`, and set `embedded/0` to `{sourceType:"zip", zipFile:{id:<fileMetaId>, source:"file", url:null}, zipPath:"index.html", completion:"scormPassed"}`. The package then carries the HTML, so nothing loads from S3, which client firewalls may block. Zip embeds render only in the SCORM export.
  - The course reports completion only on **Finish course**, once every gated activity is done. It posts `{type:"complete"}` to `window.parent` and sets `cmi.completion_status` to `completed` on the parent's `API_1484_11`.
  - Then it calls `releasePartaBlock()`, which moves the fixed block wrapper back into normal flow. Parta counts a block as viewed only when its end marker is visible, and that never happens inside `position: fixed`. Without this step the LMS stays at 0%.
  - External links open through the player window (`openExternal`), because Parta's sandbox blocks pop-ups. Use that path only inside Parta's player (a same-origin parent frame). Everywhere else, let the plain `<a target="_blank">` open on its own: the artifact viewer refuses `window.open`. The Trust Account Opening build (`cot-ecourse-v2`) has the working handler.
  - Export SCORM with the client's LMS settings. For HawaiiUSA Cornerstone: SCORM 2004 3rd Edition (`scorm2004edition3`), `trackBy: courseCompletion`, 100% threshold, `passedIncomplete`. Rebuild later exports with `update_project_export`.
  - Verify the downloaded package with `node tools/scorm-mock-lms/run.js <export.zip>`. It must report incomplete until Finish, then completed / passed. The script plays the course with the reference build's activity selectors; extend it if a course adds a new activity type.
- Published pages can't use `window.print`, `alert`, `confirm` or remote images. Use in-page alternatives and embed images as data URIs.

## Design defaults

- **Objectives first, always.** The approved learning objectives drive every decision: what goes in, what gets cut, what each activity practices and what feedback says.
  - Map every page and activity to the objective it serves, and keep that map in the project README.
  - Content that serves no objective goes, however interesting or accurate it is.
  - Check that every objective is taught and then practiced. If an objective has no page or no practice, fix that before adding anything else.
  - When a request changes scope (for example, moving a skill to a live session), revise the objectives first, then the course.
- **Lightweight builds that keep their function.** Build the simplest thing that fully does the job.
  - Use plain HTML, CSS and JavaScript in one file. No frameworks, libraries or build tools unless a feature truly needs one.
  - Reuse working code (the reference build, earlier sprints) instead of writing new machinery.
  - No decorative images, fonts, effects or features. Every asset and control earns its weight by helping learners reach an objective.
  - Prefer one flexible activity type used well over several one-off types.
  - Never cut function to save weight: accessibility, gating, feedback, saved progress, completion and the LMS calls stay.
- **As short as possible, as long as necessary.** Learners' time is the cost of every course, so each page, activity and paragraph must earn its place by serving an objective.
  - At intake, estimate the length from the objectives, not from the source material, and say what's out of scope.
  - Cut what doesn't change what learners do on the job: background they won't use, repeated practice, a second page that makes the same point.
  - Don't cut what performance needs: the conceptual model, one worked example, enough practice to reach the skill, and feedback that explains why.
  - Prefer help at the moment it's needed over front-loaded content, so reading stays short.
  - At each sprint, ask what could go. For example, the Trust Account Opening rebuild went from 27 pages to 16 with more practice, not less.
- Use Merrill's First Principles: problem-centered, then activation, demonstration, application and integration.
- **Doing that demands thinking (Dewey):** "Give the pupils something to do, not something to learn; and the doing is of such a nature as to demand thinking, or the intentional noting of connections; learning naturally results."
  - Every activity must make learners think, decide or notice a connection.
  - Cut recall checks, click-to-reveal, required essays and practice that repeats another activity.
  - Keep the activity load light enough that the course feels fun, not exhausting: a few rich activities beat many small ones.
  - Animate demonstrations when motion shows the process, such as a sequence, timing or a change of state.
  - Build animations, simulations and other rich interactivity whenever they fit the content and help learners see or do the skill. Don't add motion for decoration.
- Follow the [Serious eLearning Manifesto](https://elearningmanifesto.org/): performance-focused rather than content-focused, meaningful to learners, engagement-driven rather than attendance-driven. In practice:
  - Practice is realistic decisions in authentic contexts, not fact recall. Feedback shows the real-world consequence of each choice.
  - Teach a conceptual model (for example, who does what in a trust), link it to the steps of each example, and use it in feedback.
  - Show examples and counterexamples with the thinking behind them. Let learners make mistakes safely, and model spotting and fixing errors.
  - Use interactivity for reflection, application and rehearsal, not page-turning or click-to-reveal for its own sake.
  - Respect what learners already know (activation, confidence ratings), and prepare them to apply the skill on the job, including obstacles they'll meet.
  - Aim for long-term impact: spaced practice and follow-through after the course. Iterate: test with learners and SMEs, and refine.
- Follow the UDL guidelines and the Laws of UX. Meet WCAG 2.2 AA: keyboard access, focus management, live-region feedback, and touch targets of at least 48×48px (44px is the floor for pointer-only controls).
- Build practice as learning interactives, following [`standards/learning-interactives.md`](standards/learning-interactives.md) (adapted from Google Research). In short:
  - Get the objectives approved, then write the interactive's concept (challenge, entities, controls, live readouts) before building.
  - About five levels, each concrete, clear, a step harder than the last, and never a big jump.
  - Scaffolding: an intro tour, help where it's needed (a quick definition on the word, a refresher of the rule beside the practice), tiered hints, feedback on correct and incorrect attempts, and a worked solution only after an attempt.
  - Keep the productive challenge: hints guide, never give the answer. Discourage mindless trial and error.
  - If the topic is mostly memorization, use scenario decisions, sorting or error-spotting instead of a simulation.
- Use [Material Design 3](https://m3.material.io/) for interface structure, with the client's brand for color and type:
  - **Color roles:** map brand colors to roles (primary, secondary, surface, error, outline) and always pair each fill with its "on" color for text and icons. Container colors are fills, never text. Check contrast: 4.5:1 for body text, 3:1 for large text, icons and borders.
  - **Surfaces that stay apart:** light tints alone don't separate sections (white on a sand background is about 1.3:1). Give every section an edge of at least 3:1 against white, controls (answer options, form choices) a darker edge, and lines inside a section a lighter divider. Text keeps its contrast in every state (hover, open, selected) and on every background it can sit on, including colored banners; don't fade content with opacity to show a state.
  - **Breakpoints:** compact under 600px (phone), medium 600–839, expanded 840–1199, large 1200–1599, extra-large 1600+. Design for expanded and wider (laptops and desktops). Go from one pane to two as width grows (the document beside the question from 1200px).
  - **States:** show hover, focus and pressed with a state layer in the content color (hover 8%, focus 10%, pressed 10% opacity; disabled content at 38%). Always keep a visible focus ring as well.
  - **Shape:** use one corner scale: 4, 8, 12, 16 and 28px, plus fully rounded for chips and primary Back/Next buttons. Dialogs use the 16–28px end. Drawers are plain rectangles with square corners (0px).
  - **Elevation:** use few levels. Shadows only for things that float above the page (drawers, dialogs, sticky bars).
  - **Motion:** enter with emphasized decelerate `cubic-bezier(.05,.7,.1,1)`, exit with emphasized accelerate `cubic-bezier(.3,0,.8,.15)`, in about 200–350ms. Turn motion off under `prefers-reduced-motion`.
  - **Dialogs:** 280–560px wide over a dimmed scrim. **Landmarks:** one banner (header), one main, one contentinfo (footer), and a labeled nav; headings in order.
- Voice: present tense, active voice, conversational.
- **Write for the life of the course.** Describe how the work is done, not how it changed: no "until now," "the new process," old turnaround times, launch dates or pilot names. A course outlives its launch, and change framing goes stale. Keep the before/after story (the problem and what it cost) in the project README and the intake, where it drives the design.
- Scenarios align to the objectives. Distractors are plausible mistakes. Each option gets its own explanatory feedback.
- **Scenario-based branching:** build every scenario and practice case to these rules:
  - **Begin with the end in mind:** know what learners should be able to do when they finish it.
  - **Have a clear purpose:** know the decision or skill it practices.
  - **The 3 C's:** a realistic **challenge**, a **choice** among plausible options, and a realistic **consequence** for each choice.
  - **Show, don't tell:** let people speak and act. Showing: "It takes too long to process TPS reports," Steve says. Telling: Steve says he's concerned about the delay in processing TPS reports. Give a client's or member's facts as their own words (a message, a quote), not a labeled summary.
  - **Characters talk like real people:** a client, stakeholder or member uses plain, everyday words, never instructional design or tool jargon (no "HTML," "Parta," "click-to-reveal" or "accessible"). Give what the learner's own role would know (for example, the designer's project notes) separately, labeled as theirs.
  - **Difficulty:** about 85% of a practice task should be easy to get right from the context given, leaving a few plausible slips that teach something through feedback.
- When a client has brand settings in the Parta workspace (Instructional_Designer MCP), pull the branding from there.

## Course patterns (single-file HTML eCourses)

Reference build: `projects/hawaiiusa-certification-of-trust/courses/cot-ecourse/index.html`. Reuse its working code (gated navigation, drawers, completion and SCORM calls, `openExternal`). Where it differs from "Design defaults", follow the defaults.

- **Fresh design per course:** courses should not all look and feel the same. Choose the visual style, layout, navigation pattern and interaction formats that make each topic easiest to digest for its audience. Use a shared look only when courses are bundled together and the user says so. The rules below are the defaults for the reference pattern. Keep the requirements (accessibility, gating, completion, feedback quality, factual accuracy), but treat the visual and structural patterns as options, not a template.
- **Header controls fit the course:** decide per course which controls belong in the header and menu.
  - Put help where it's needed before adding a header tool: define a term on the word itself, and put a refresher of the rule beside the practice that uses it. Add a glossary or toolbox drawer only when learners need to look things up across many pages.
  - Add other learner tools when they help, for example a cheat sheet, a progress or objectives view, a notes panel, or a replay of the intro tour.
  - Don't add controls that do nothing useful for this course.
  - Add a button only when it's needed and its purpose isn't better served elsewhere in the course. For example, if a side rail lists the pages, don't also add a Menu that repeats it; put the remaining options in the rail.
  - Depart from any template, including the patterns below, whenever that helps learning.

- **Structure:** Merrill sections (Start here, What you already know, See how it works, Your turn, Make it yours). Drop a section when another does its job better: for example, when learners practice on their own real work in "Make it yours," a separate "Your turn" can go. Use a worked example with fading guidance: prompts shown first, then hints on request. Activate what learners know and close with reflection, in whatever form makes them think. Confidence ratings before and after are one option, not a default: prefer a prediction or a decision for activation, and a reflection that applies the model to the learner's own work.
- **Gated navigation:** Next stays locked (`aria-disabled`, with a status message saying what's left) until the page's activity is done: questions answered correctly, sorts complete, every rating given, reflections written. Learners can go back to any page they've reached. The menu shows locked and completed pages with flat, brand-colored icons (SVG masks, not emoji).
- **Header and footer:** size them to their content, with no extra white space. Header buttons (such as Toolbox, Glossary or Menu) are flat filled-tonal buttons: the container color with its "on" color for text and icon, no outline, 12px corners, at least 48px tall, with the usual state layers. While its drawer is open, a header button switches to the primary fill. Close buttons inside drawers use the same style. The footer centers Back/Next (at least 48px tall) with the page count and lock status directly above them.
- **Feedback:** give a short title ("Correct." / "Try again."), then an explanation of why. Don't repeat the title in the text.
- **Answer options:** vary the correct answer's position across A–D and its length (sometimes longest, often middle or short) so neither one gives it away. Every distractor is a plausible mistake of varied length with its own feedback. After writing questions, run a quick check of each question's correct position and length rank.
- **One worked example:** prefer one simple, relatable example project carried through the demonstration, worked example and template example, rather than a new case on every page.
- **Practice on the learner's own work:** when the skill is producing something (a prompt, a plan, a message), give a quick builder: fields with example placeholders, the output assembling live beside them, direct edits kept until the learner rebuilds from the fields, Copy always in view, Try an example and Start over, all saved in localStorage. Add a "Check with Claude" button through the artifact's `sample` capability (`window.claude.use("sample")`) that rates each part generously and asks a guiding question for each gap, never giving the answer. Where Claude isn't available (another viewer, Parta, an LMS), fall back to a quick check that each part is filled in, and say so.
- **Clipboard:** race `navigator.clipboard.writeText` against a short timeout (about 1.5s) and fall back to selecting the text with a "press Ctrl+C" status, because the clipboard can hang or be blocked in sandboxes.
- **Audiences new to a tool:** use plain words on first use and define each term where it first appears; walk through one realistic round step by step before asking for decisions; end with a first-session checklist. If the course depends on this workspace's CLAUDE.md, say so in an "About this course" note and tell learners starting from scratch to add what matters to their own messages.
- **Scenario context:** every case gives learners all the facts the questions depend on. Use a "Who's who" list (full names and relationships) and an "In their words" list of what the member says, including each role, any changes, and signing rules. Don't ask about anything the case doesn't state.
- **Frontline scope:** match the job. If employees guide a member through a form rather than interpret source documents, show what the member tells them, not document excerpts.
- **Cover every tested point:** if a question tests a fact (for example, which products a form covers), teach it on a content page first.
- **Rating tables:** keep the rating labels on one line with equal-width columns (`table-layout: fixed`).
- **Menu and glossary:** open as drawers from the right (`<dialog>` with `showModal()`, full height, about 440px wide, square corners) over a dimmed `::backdrop`. A backdrop click or Esc closes them and returns focus to the button that opened them. Keep the drawer heading out of the scroll area and scroll only the body, so icons in the list never paint over the heading. The menu scrolls to the current page when it opens.
- **Defined terms (toggletips):** a term is a button styled as a soft highlight (the brand's light accent on light pages, a white tint on colored banners) with a small info icon, in the surrounding text color. Selecting it opens a card that points at the word: a header with the term and a Close button (at least 44px), then the definition and any other names for the term. Esc, Close or a click elsewhere closes it, and Esc and Close return focus to the word. Only one card is open at a time, and it stays inside the content area.
- **"Viewed" states:** show opened cards, tabs and similar items with a color and border change, not check marks, plus hidden "(viewed)" text for screen readers.
- **Referrals:** use the client's exact referral wording (for HawaiiUSA loans: "a qualified NMLS loan officer").
- **Learn more:** end with a resources list (title, source, time estimate) when the client supplies links. External links are plain `<a target="_blank">` links. Inside Parta's player they open through `openExternal`, with the address shown as a fallback if that's blocked too (see "LMS completion").
- **Finish:** the last page has a "One last step" callout telling learners to select **Finish course** to record completion. Finish checks that every gated activity is done (if not, it sends the learner to the first open one), then confirms in the footer status. The LMS calls in `finishCourse()` are harmless outside a SCORM player, so keep them in every build.
- **Aligned pages:** every page in a course shares one content column (the same width and left and right edges). Text, cards and activities line up to that column; formats can vary by page, but don't mix narrow and wide pages or cap text narrower than the content beside it.
- **Layout:** use a fluid root font size, put the document beside the question at 1200px and wider, and progress is saved in localStorage.
- **Verify:** never ship the first build. Before publishing:
  - Script a full playthrough with Playwright: every gated page blocks until its activity is done, and every level can be solved with the intended answer.
  - Measure the header and footer and check screenshots at the three desktop sizes.
  - Critique four areas, fixing and re-checking all of them until they pass: visual (no overflow, overlap or clutter), solution, readouts and mechanics (every control works, no console errors, no placeholders).
  - Run an accessibility pass: an axe-core scan of every page (WCAG 2.2 A and AA, plus best practices) with each activity's feedback showing; a contrast check of every section and control edge; and a keyboard pass that confirms every focus stop shows a ring and the skip link reaches the content. Record the results in the project README.
  - Score the course with the rubric in `standards/learning-interactives.md`: no Fail, and an average of Good (2) or better.
  - **Self-review against the .md files:** read this file, `standards/learning-interactives.md` and the project README (intake decisions, objectives, client feedback), then review the build as a critical reviewer would. Check at least:
    - **Objectives:** every page and activity maps to an objective, every objective is taught and practiced, and nothing is off-objective or out of scope.
    - **Length and weight:** anything that could go (as short as possible, as long as necessary), and no code, assets or controls that don't earn their place.
    - **Questions:** the correct answer's position and length vary, distractors are plausible, no option echoes the scenario's wording, and every option has its own feedback.
    - **Scenarios:** the 3 C's, show don't tell, all facts given, plain words from characters.
    - **Writing:** voice, evergreen wording, no repeated points, referral wording.
    - **Client direction:** every piece of user feedback from earlier sprints is still honored.
    Fix each finding, re-run the checks above, and record a self-review log (finding and fix) in the project README. Tell the user what the review found when you hand the build over.
  - At final production, also run the mock-LMS test on the exported package.

## Environment

- The "instructional_designer" cloud environment allows `mcp.parta.io`, `app.parta.io`, the Parta S3 host and Google Fonts, so Block Builder preview links can be opened with Playwright. It also allows `elearningmanifesto.org`, `m3.material.io`, `research.google`, `research.google.com` and `arxiv.org` for design reference. The learning interactives library on `research.google.com` needs a Google sign-in, so it can't be read from here. The Material site needs JavaScript, so read it with Playwright rather than curl.
