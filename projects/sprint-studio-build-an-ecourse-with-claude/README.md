# Sprint Studio: Build an eCourse with Claude

**Goal:** People with a course to build go from kickoff to a reviewed beta in a few sprints. They give clear direction, and they don't have to rebuild because of a vague brief or late feedback.

**Performers:** Instructional designers and L&D people who know eLearning but are new to building courses with Claude in this workspace.

**Client:** Personal project, to share with others. "Sprint Studio" is an invented brand made for this course. There's no Parta company, so there's no Parta project or LMS package unless one is requested later.

## Courses

| Course | Folder | Status | Test link (private) |
|---|---|---|---|
| Build an eCourse with Claude (~15–20 min) | [`courses/build-with-claude/`](courses/build-with-claude/index.html) | **Alpha** (Dec 9): all 10 pages and every activity in rough form. Review build: activity locks are off. Awaiting feedback. | https://claude.ai/artifact/GqPiPJeUBBJqNnswcKhXjv |

## Intake decisions (confirmed Dec 9)

- **Need check:** Most rebuilds come from what people bring and when they speak up: vague kickoff prompts, skipped intake answers, judging a prototype on polish instead of direction, and feedback like "make it better." Those are judgment calls, so the course practices them. The prompt format and sprint checklist are reference material, so a one-page job aid covers them better than training would. We're building both.
- **Audience:** A. Instructional designers and L&D people on a team (confirmed). Revised Dec 9: a simple intro for team members who have never used Claude or built a course this way.
- **Objectives:** Learners can:
  1. Write a kickoff prompt that covers the client, project name, course type and length, learning objectives, audience, the problem and its solution, and source material, and leaves out what the workspace defaults already handle.
  2. Respond to an intake proposal well: check whether training is the right fix, and tie the objectives to a performance goal.
  3. Know what to look at in each build, and why every extra round costs time. (Revised Dec 9: projects don't all go through prototype, alpha, beta and gold, so the course teaches build rounds instead of named stages.)
  4. Turn a reaction to a build into specific, actionable feedback.
  5. Know how a finished course reaches learners: a link, or a package (SCORM) for an LMS.
- **Scope and length:** About 15–20 minutes, 10 pages. Parta and SCORM stay at the decision level (when and why), not click-by-click.
- **Design:** Merrill's First Principles. The problem is Maya's course, which took four builds. The conceptual model is "You bring what's different; the workspace brings the rest," mapped onto the route kickoff → plan → build rounds → ship. The worked example (Dev) shows a kickoff, an intake reply and three build rounds, with guidance that fades.
- **Scenario rules (design, for Claude):** every scenario in the course follows the scenario-based branching rules in `CLAUDE.md`: begin with the end in mind, a clear purpose, the 3 C's (challenge, choice, consequence), and show, don't tell. They're design rules for building the course, not content the learner is graded on.
- **Demonstration before practice (Dec 9):** "What Claude needs to start" (See how it works) shows Dev's kickoff for a dental-clinic course, with its seven parts numbered (client and brand guide, project name, type and length, learning objectives, audience, the problem and its solution, source material) and matched to a list of what each part gives Claude. Two short panels follow: what to leave out, and what to do when you're not sure of a detail. It uses a different course from Priya's, so learners get the pattern without the answer. "Dev's kickoff and intake" became "Dev's intake."
- **Core interactive (revised Dec 9):** the build studio. The learner takes a fictional client's course (Priya Shah, Harbor Lane Bikes, a new-tech safety check) through four levels (cut from five on Dec 9 to keep the course simple):
  1. **Kickoff (built):** Priya's request arrives as her own message, in plain everyday words (show, don't tell), and the designer's own project notes sit beside it (client and Parta status, the agreed format and length, the project name). About 85% of the kickoff can be lifted straight from these. The room for mistakes is in Priya's asks: "all done by Friday," click-through cards, and "make sure it works for everyone" (the challenge). Claude is told to rate generously, so any reasonable kickoff passes. The learner writes the kickoff message to Claude in their own words (the choice). The page rates it on one question, whether Claude could build a quality course from it and start intake with nothing to ask, against eight criteria in the same order as Dev's example: client, project name, course type and length, learning objectives, audience, the problem and its solution, source material, and staying lean. The problem item is met only when the message gives both what goes wrong and how it's solved; Priya's message includes Marco's fix in plain words (every bike gets the check; explain it takes 10 minutes and is free, and show the customer what you find). It shows the reply Claude would send: questions back, pushback or the start of intake (the consequence). It passes when all eight are met. The page asks Claude through the artifact's `sample` capability. Where Claude isn't available (the viewer declines, or the course runs in Parta or an LMS), it falls back to a keyword check and says so. Two-tier hints after the first check; a model kickoff opens after two checks.
  2. **Plan:** Claude's intake proposal arrives; the learner picks the reply that answers it well. Correct: B.
  3. **Feedback:** Priya and Marco's reaction once every page is built; the learner picks the specific message (where, what I saw, what I expected, why it matters). Correct: A. (The prototype-review level was cut.)
  4. **Ship it:** SCORM package, one more round of changes, or approve and share the link. Correct: C.
  Each choice shows its consequence and feedback. Levels are chips above the studio; a "Go to level" button follows each solved level.
- **"Sharpen the feedback" cut (alpha):** it repeated studio Level 4, which breaks the no-repeat rule, so the course is 11 pages. Later cut to 10 when the self-ratings went (below).
- **Ratings replaced (alpha feedback):** self-ratings before and after asked for self-report, not thinking. "Which first message?" already activates what learners know with a real prediction, so "Rate yourself" is cut. "Rate yourself again" became **Your own redo**: learners place a redo from their own past work on the route (or choose No redo yet), and see what often goes wrong there, the move that prevents it, where they practiced it, and the cost to fix it at that stop. An optional note asks what they'd say, and when, next time.
- **Shipping taught before the last level (alpha feedback):** "Dev's build rounds" ends with a launch card. Dev's clinics have an LMS, so the course was reviewed on the test link while it changed and goes in as a SCORM package at the end. A "Where a course goes" list covers all three cases (still changing, final with an LMS, final with no LMS). Studio Level 4 is the contrast: Priya has no LMS.
- **New to Claude (Dec 9 feedback):** the course now assumes no experience with Claude. Plain words on first use (Claude's plan, a first build, the first full draft), a Words tab that defines kickoff, workspace, round, the build names you may hear, learning objectives, HTML eCourse, LMS and activity locks, and a "Your first session" checklist on the last page.
- **Build rounds, not named stages (Dec 9 feedback):** prototype, alpha, beta and gold are folded into one "Build rounds" stop, since not every project goes through all four. The route is kickoff → plan → build rounds → ship. **Working with Claude** combines a step-through chat of one round (kickoff, Claude's plan, your reply, the test link, your feedback, the update) with **What every round costs**: step along the route to see one change ("customers should push back") made at each point, and how its cost rises.
- **CLAUDE.md disclaimer (Dec 9 feedback):** learners are assumed to start from scratch. Page 1 has an "About this course" note: the examples run on a custom CLAUDE.md with instructional design context built in, so starting from scratch, learners add what matters to their messages and use their own judgment about the rest. The Toolbox Kickoff tab, the Words tab (CLAUDE.md, Workspace), the "Leave out" panel and "Your first session" say the same.
- **Pages (10):** Maya's course took five builds; Which first message? (a prediction, with Claude's reply to each message); Working with Claude; What Claude needs to start; Dev's intake; Dev's build rounds (rounds 1 and 2 modeled, round 3 is the learner's call, correct C; then launch); The build studio; Your kickoff template; Your own redo; Your next course (optional plan, a checklist for each step, Your first session, Finish).
- **Kickoff template (mad libs):** "Your kickoff template" turns the seven kickoff parts into a fill-in-the-blanks message: blanks inline, the message assembling live beside them, a Copy button (it selects the text if the browser blocks copying), Priya's example and Clear. Values save in the browser. The same template is in [`job-aids/kickoff-prompt.md`](job-aids/kickoff-prompt.md).
- **Review mode:** `BUILD_STAGE` at the top of the script is `"alpha"`, so activity locks are off and the footer says so. Add `?locks=on` to the URL to test the gates. Set it to `"gold"` for the gold review and any LMS export.
- **Look:** "Sprint Studio". Cobalt `#2145C9` (primary, white text), highlighter yellow `#FFD93D` (accent fill, dark text), pale cobalt `#E3E9FF` container with `#102266` text, studio grey `#F4F5F9` background, ink `#16181F`, green `#1E7A46` for correct, red `#B3261E` for errors. Space Grotesk for headings, Atkinson Hyperlegible for body text. The navigation is a vertical route rail on the left (from 840px), unlike the header stage map in Slow Pour.
- **Toolbox (Dec 9 comments):** a flat, filled-tonal header button (no outline, 12px corners) that turns solid cobalt while open; the drawer has square corners. Both are now the workspace defaults in `CLAUDE.md`.
- **Learner controls (Dec 9 feedback):** the header has one button, **Toolbox**, because the build studio sends learners to it. There is no Menu: the rail already lists the pages, so a collapsible **Reading options** section at the bottom of the rail holds text size, spacing, reduced motion and Start over.
- **Voice:** friendly, conversational coach. Present tense, active voice.

## Follow-through and measurement

- **Job aid:** the kickoff template (in the course with a copy button, and in [`job-aids/kickoff-prompt.md`](job-aids/kickoff-prompt.md)) and the sprint checklist on "Your next course".
- **Spaced practice:** use the template on a real course within a week; review the first prototype with the checklist.
- **Measures:** first-try results in the build studio, and (on the job) how many sprints it takes to reach an approved beta and how many intake rounds it takes.

## Sprints

| Sprint | Scope | Status |
|---|---|---|
| Prototype | Look and feel, outline of all 12 pages, the Start here page, the build studio with Level 1 (intro tour, toolbox, hints, worked solution after two tries). Other pages are placeholders that describe their planned content. | Built Dec 9. Feedback applied: Menu removed (reading options in the rail); Level 1 is a kickoff the learner writes, rated on whether Claude could build a quality course from it; the scenario rules are design rules for Claude (in `CLAUDE.md`); Priya speaks plainly and the designer's notes carry the project details. Feedback applied. |
| Alpha | Every page and activity in rough form: studio levels 2–5, the remaining content pages, the kickoff template (mad libs), the Your own redo reflection, Finish. Review mode with locks off. | Built Dec 9. Verified: review mode walks all 10 pages at 1366, 1920 and 2560 with no overflow or console errors; with `?locks=on` every gated page blocks until done, each wrong answer shows "Try again." and stays locked, every level solves with the intended answer, and Finish records completion.  Revised Dec 9 for first-time Claude users and a simpler scope: build rounds replace the four named stages, Working with Claude (one round plus what every round costs) replaces two pages, the studio has four levels. Re-verified at all three sizes with locks on and off. Awaiting feedback. |
| Beta | Feedback applied, full verification, rubric | Not started |
| Gold | Final polish | Not started |

## Source

- This workspace's `CLAUDE.md` and `standards/learning-interactives.md`. Every workflow fact in the course traces back to them.

## Verification (prototype)

- **Playthrough (Playwright):** at 1366×768, 1920×1080 and 2560×1440, the build studio blocks Next until Level 1 is solved. A wrong message (four lines missing, one pushback, one repeated default) shows 4 / 1 / 1 in the cost readouts. Hints open after the first send. The model kickoff opens after two sends. The six essential lines pass, and Next unlocks. The drawers return focus to the button that opened them. No console errors, and no horizontal overflow.
- **Chrome:** the header is 65px. The footer is 92–104px (status line plus 48px Back/Next).
- **Written kickoff level (Dec 9):** tested in both modes at 1366, 1920 and 2560. Quick check: a vague message scores 1/8, and the model kickoff 8/8. Claude mode was tested with a stubbed `sample` (real rating runs only on the published page): the criteria, Claude's reply and the gate render correctly. A message under 80 characters isn't checked. No console errors.
- **Not yet done (beta):** the full rubric score, a contrast audit and checks of the alpha pages.
