# Sprint Studio: Build an eCourse with Claude

**Goal:** People with a course to build go from kickoff to a reviewed beta in a few sprints. They give clear direction, and they don't have to rebuild because of a vague brief or late feedback.

**Performers:** Instructional designers and L&D people who know eLearning but are new to building courses with Claude in this workspace.

**Client:** Personal project, to share with others. "Sprint Studio" is an invented brand made for this course. There's no Parta company, so there's no Parta project or LMS package unless one is requested later.

## Courses

| Course | Folder | Status | Test link (private) |
|---|---|---|---|
| Build an eCourse with Claude (~15–20 min) | [`courses/build-with-claude/`](courses/build-with-claude/index.html) | **Prototype** (Dec 9): look and feel, full outline, the Start here page and Level 1 of the build studio. Awaiting feedback. | https://claude.ai/artifact/GqPiPJeUBBJqNnswcKhXjv |

## Intake decisions (confirmed Dec 9)

- **Need check:** Most rebuilds come from what people bring and when they speak up: vague kickoff prompts, skipped intake answers, judging a prototype on polish instead of direction, and feedback like "make it better." Those are judgment calls, so the course practices them. The prompt format and sprint checklist are reference material, so a one-page job aid covers them better than training would. We're building both.
- **Audience:** A. Instructional designers and L&D people on a team (confirmed).
- **Objectives:** Learners can:
  1. Write a kickoff prompt that covers the client, project name, course type and length, topic, audience and source material, and leaves out what the workspace defaults already handle.
  2. Respond to an intake proposal well: check whether training is the right fix, and tie the objectives to a performance goal.
  3. Write a prompt for a branching scenario that meets six scenario rules: begin with the end in mind, a clear purpose, the 3 C's (challenge, choice, consequence), and show, don't tell. (Added Dec 9 at the user's request.)
  4. Decide what each sprint (prototype, alpha, beta, gold) should cover, and what to judge at each one.
  5. Turn a reaction to a build into specific, actionable feedback.
  6. Know when to move from artifact review to Parta, and when SCORM packaging is worth doing.
- **Scope and length:** About 15–20 minutes, 11 pages. Six objectives since Dec 9; watch the length in alpha. Parta and SCORM stay at the decision level (when and why), not click-by-click.
- **Design:** Merrill's First Principles. The problem is Maya's course, which took four builds. The conceptual model is "You bring what's different; the workspace brings the rest," mapped onto the route kickoff → intake → prototype → alpha → beta → gold. The worked example (Dev) shows a kickoff, an intake reply and sprint reviews, with guidance that fades.
- **Core interactive (revised Dec 9):** the build studio. The learner takes a fictional client's course (Priya Shah, Harbor Lane Bikes, a new-tech safety check) through four levels:
  1. **Scenario prompt (built):** the learner writes, in their own words, the prompt that asks Claude for the course's branching scenario, using Priya's notes (audience, goal, where it breaks down, what customers say, what it costs). The page grades it against the six scenario rules (met, partly, missing), with a note per rule, and shows the opening of the scenario that prompt would produce, so gaps in the prompt show up as gaps in the scenario. It passes when all six are met. The page asks Claude through the artifact's `sample` capability (declared on the artifact). Where Claude isn't available (the viewer declines, or the course runs in Parta or an LMS), it falls back to a quick keyword check and says so. Two-tier hints after the first check; the model prompt opens after two checks.
  2. Prototype review: choose what to judge and which feedback to send.
  3. Feedback: turn vague reactions into specific feedback.
  4. Ship it: decide between artifact review, a Parta link embed and SCORM packaging.
- **Kickoff practice (moved):** the select-the-lines kickoff level from the first prototype moves to the "Which first message?" page in the alpha.
- **Other practice:** sort feedback into useful and vague.
- **Look:** "Sprint Studio". Cobalt `#2145C9` (primary, white text), highlighter yellow `#FFD93D` (accent fill, dark text), pale cobalt `#E3E9FF` container with `#102266` text, studio grey `#F4F5F9` background, ink `#16181F`, green `#1E7A46` for correct, red `#B3261E` for errors. Space Grotesk for headings, Atkinson Hyperlegible for body text. The navigation is a vertical route rail on the left (from 840px), unlike the header stage map in Slow Pour.
- **Learner controls (Dec 9 feedback):** the header has one button, **Toolbox**, because the build studio sends learners to it. There is no Menu: the rail already lists the pages, so a collapsible **Reading options** section at the bottom of the rail holds text size, spacing, reduced motion and Start over.
- **Voice:** friendly, conversational coach. Present tense, active voice.

## Follow-through and measurement

- **Job aid:** a kickoff prompt template and a sprint review checklist, built in the course with a copy button.
- **Spaced practice:** use the template on a real course within a week; review the first prototype with the checklist.
- **Measures:** confidence before and after, first-try results in the build studio, and (on the job) how many sprints it takes to reach an approved beta and how many intake rounds it takes.

## Sprints

| Sprint | Scope | Status |
|---|---|---|
| Prototype | Look and feel, outline of all 11 pages, the Start here page, the build studio with Level 1 (intro tour, toolbox, hints, worked solution after two tries). Other pages are placeholders that describe their planned content. | Built Dec 9. Feedback applied: Menu removed (reading options in the rail); Level 1 became a written scenario prompt graded on six scenario rules. Awaiting feedback. |
| Alpha | Every page and activity in rough form | Not started |
| Beta | Feedback applied, full verification, rubric | Not started |
| Gold | Final polish | Not started |

## Source

- This workspace's `CLAUDE.md` and `standards/learning-interactives.md`. Every workflow fact in the course traces back to them.

## Verification (prototype)

- **Playthrough (Playwright):** at 1366×768, 1920×1080 and 2560×1440, the build studio blocks Next until Level 1 is solved. A wrong message (four lines missing, one pushback, one repeated default) shows 4 / 1 / 1 in the cost readouts. Hints open after the first send. The model kickoff opens after two sends. The six essential lines pass, and Next unlocks. The drawers return focus to the button that opened them. No console errors, and no horizontal overflow.
- **Chrome:** the header is 65px. The footer is 92–104px (status line plus 48px Back/Next).
- **Scenario prompt level (Dec 9):** tested in both modes at 1366, 1920 and 2560. Quick check: a vague prompt scores 0/6 and the model prompt 6/6. Claude mode was tested with a stubbed `sample` (real grading runs only on the published page): results, the preview and the gate render correctly. A prompt under 80 characters isn't checked. No console errors.
- **Not yet done (beta):** the full rubric score, a contrast audit and checks of the alpha pages.
