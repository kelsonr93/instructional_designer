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
- **Audience:** A. Instructional designers and L&D people on a team (confirmed).
- **Objectives:** Learners can:
  1. Write a kickoff prompt that covers the client, project name, course type and length, learning objectives, audience, the problem and its solution, and source material, and leaves out what the workspace defaults already handle.
  2. Respond to an intake proposal well: check whether training is the right fix, and tie the objectives to a performance goal.
  3. Decide what each sprint (prototype, alpha, beta, gold) should cover, and what to judge at each one.
  4. Turn a reaction to a build into specific, actionable feedback.
  5. Know when to move from artifact review to Parta, and when SCORM packaging is worth doing.
- **Scope and length:** About 15–20 minutes, 10 pages. Parta and SCORM stay at the decision level (when and why), not click-by-click.
- **Design:** Merrill's First Principles. The problem is Maya's course, which took four builds. The conceptual model is "You bring what's different; the workspace brings the rest," mapped onto the route kickoff → intake → prototype → alpha → beta → gold. The worked example (Dev) shows a kickoff, an intake reply and sprint reviews, with guidance that fades.
- **Scenario rules (design, for Claude):** every scenario in the course follows the scenario-based branching rules in `CLAUDE.md`: begin with the end in mind, a clear purpose, the 3 C's (challenge, choice, consequence), and show, don't tell. They're design rules for building the course, not content the learner is graded on.
- **Demonstration before practice (Dec 9):** "What Claude needs to start" (See how it works) shows Dev's kickoff for a dental-clinic course, with its seven parts numbered (client and brand guide, project name, type and length, learning objectives, audience, the problem and its solution, source material) and matched to a list of what each part gives Claude. Two short panels follow: what to leave out, and what to do when you're not sure of a detail. It uses a different course from Priya's, so learners get the pattern without the answer. "Dev's kickoff and intake" became "Dev's intake."
- **Core interactive (revised Dec 9):** the build studio. The learner takes a fictional client's course (Priya Shah, Harbor Lane Bikes, a new-tech safety check) through five levels:
  1. **Kickoff (built):** Priya's request arrives as her own message, in plain everyday words (show, don't tell), and the designer's own project notes sit beside it (client and Parta status, the agreed format and length, the project name). About 85% of the kickoff can be lifted straight from these. The room for mistakes is in Priya's asks: "all done by Friday," click-through cards, and "make sure it works for everyone" (the challenge). Claude is told to rate generously, so any reasonable kickoff passes. The learner writes the kickoff message to Claude in their own words (the choice). The page rates it on one question, whether Claude could build a quality course from it and start intake with nothing to ask, against eight criteria in the same order as Dev's example: client, project name, course type and length, learning objectives, audience, the problem and its solution, source material, and staying lean. The problem item is met only when the message gives both what goes wrong and how it's solved; Priya's message includes Marco's fix in plain words (every bike gets the check; explain it takes 10 minutes and is free, and show the customer what you find). It shows the reply Claude would send: questions back, pushback or the start of intake (the consequence). It passes when all eight are met. The page asks Claude through the artifact's `sample` capability. Where Claude isn't available (the viewer declines, or the course runs in Parta or an LMS), it falls back to a keyword check and says so. Two-tier hints after the first check; a model kickoff opens after two checks.
  2. **Intake (alpha):** Claude's intake proposal arrives; the learner picks the reply that answers it well. Correct: B.
  3. **Prototype review (alpha):** Priya reacts to the prototype; the learner picks what to send Claude. Correct: C.
  4. **Feedback (alpha):** Priya and Marco's reaction to the alpha; the learner picks the specific message (where, what I saw, what I expected, why it matters). Correct: A.
  5. **Ship it (alpha):** decide between artifact review, a Parta link embed and SCORM packaging. Correct: C.
  Each choice shows its consequence and feedback. Levels are chips above the studio; a "Go to level" button follows each solved level.
- **"Sharpen the feedback" cut (alpha):** it repeated studio Level 4, which breaks the no-repeat rule, so the course is 11 pages. Later cut to 10 when the self-ratings went (below).
- **Ratings replaced (alpha feedback):** self-ratings before and after asked for self-report, not thinking. "Which first message?" already activates what learners know with a real prediction, so "Rate yourself" is cut. "Rate yourself again" became **Your own redo**: learners place a redo from their own past work on the route (or choose No redo yet), and see what often goes wrong there, the move that prevents it, where they practiced it, and the cost to fix it at that stop. An optional note asks what they'd say, and when, next time.
- **Shipping taught before Level 5 (alpha feedback):** "Dev's sprint reviews" ends with a gold card. Dev's clinics have an LMS, so the course was reviewed by link (artifact page, Parta) while it changed and goes in as a SCORM package at gold. A "Where a course goes" list covers all three cases (still changing, final with an LMS, final with no LMS). Level 5 is the contrast: Priya has no LMS.
- **Other pages (alpha):** Which first message? (a prediction between Maya's two messages, with Claude's reply to each), Who does what (an animated route: step through each sprint to see what you decide, what Claude does and the cost to change your mind), Dev's intake, Dev's sprint reviews (prototype and alpha modeled, beta is the learner's call; correct C), Your kickoff template, Your own redo, Your next course (optional plan, sprint checklist, Finish).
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
| Alpha | Every page and activity in rough form: studio levels 2–5, the remaining content pages, the kickoff template (mad libs), the Your own redo reflection, Finish. Review mode with locks off. | Built Dec 9. Verified: review mode walks all 10 pages at 1366, 1920 and 2560 with no overflow or console errors; with `?locks=on` every gated page blocks until done, each wrong answer shows "Try again." and stays locked, every level solves with the intended answer, and Finish records completion. Awaiting feedback. |
| Beta | Feedback applied, full verification, rubric | Not started |
| Gold | Final polish | Not started |

## Source

- This workspace's `CLAUDE.md` and `standards/learning-interactives.md`. Every workflow fact in the course traces back to them.

## Verification (prototype)

- **Playthrough (Playwright):** at 1366×768, 1920×1080 and 2560×1440, the build studio blocks Next until Level 1 is solved. A wrong message (four lines missing, one pushback, one repeated default) shows 4 / 1 / 1 in the cost readouts. Hints open after the first send. The model kickoff opens after two sends. The six essential lines pass, and Next unlocks. The drawers return focus to the button that opened them. No console errors, and no horizontal overflow.
- **Chrome:** the header is 65px. The footer is 92–104px (status line plus 48px Back/Next).
- **Written kickoff level (Dec 9):** tested in both modes at 1366, 1920 and 2560. Quick check: a vague message scores 1/8, and the model kickoff 8/8. Claude mode was tested with a stubbed `sample` (real rating runs only on the published page): the criteria, Claude's reply and the gate render correctly. A message under 80 characters isn't checked. No console errors.
- **Not yet done (beta):** the full rubric score, a contrast audit and checks of the alpha pages.
