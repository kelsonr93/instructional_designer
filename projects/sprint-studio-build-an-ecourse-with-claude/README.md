# Sprint Studio: Build an eCourse with Claude

**Status:** Complete (gold, Dec 9). Merged into `main`.

**Goal:** Team members can start a design project with Claude and see it through to launch without avoidable rebuilds. They give clear direction at kickoff, look at the right things in each build, and give specific feedback early.

**Performers:** Instructional designers and L&D people on the team who have never used Claude or built a course this way.

**Client:** Personal project, to share with others. "Sprint Studio" is an invented brand made for this course. There's no Parta company, so there's no Parta project or LMS package.

## Courses

| Course | Folder | Status | Test link (private) |
|---|---|---|---|
| Build an eCourse with Claude (~10–15 min) | [`courses/build-with-claude/`](courses/build-with-claude/index.html) | **Gold, complete** (Dec 9): 8 pages, activity locks on, verified and scored. No Parta or LMS package (not needed). | https://claude.ai/artifact/GqPiPJeUBBJqNnswcKhXjv |

## Intake decisions

- **Need check:** Most rebuilds come from what people bring and when they speak up: vague kickoff prompts, skipped intake answers, judging an early build on polish instead of direction, and feedback like "make it better." Those are judgment calls, so the course practices them. The prompt format and the build checklist are reference material, so a job aid covers them better than training would. We built both.
- **Objectives:** Learners can:
  1. Write a kickoff message that covers the client and brand, project name, course type and length, learning objectives, audience, the problem and its solution, and source material.
  2. Respond to Claude's plan well: check whether training is the right fix, and tie the objectives to a performance goal.
  3. Know what to look at in each build round, and why every extra round costs time.
  4. Turn a reaction to a build into specific, actionable feedback.
  5. Know how a finished course reaches learners: a link, or a package (SCORM) for an LMS.
- **Scope and length:** A simple intro, about 10–15 minutes, 8 pages. Parta and SCORM stay at the decision level (when and why), not click-by-click.
- **Starting from scratch:** learners are assumed to have no CLAUDE.md of their own. Page 1 has an "About this course" note: the examples run on a custom CLAUDE.md with instructional design context built in, so learners add what matters to their messages and use their own judgment about the rest. The Toolbox, the "Leave out" tips and "Your first session" say the same.
- **Voice:** a friendly, conversational coach. Present tense, active voice. Plain words on first use; every term is in the Toolbox's Words tab.

## Design

- **Merrill's First Principles.** The problem is Maya's grocery course, which took five builds, "costing the grocer time, confusion and money." The conceptual model is a route: kickoff → plan → build rounds → ship. You bring what's different; the workspace brings the rest.
- **Build rounds, not named stages:** prototype, alpha, beta and gold fold into one "Build rounds" stop, because not every project goes through all four. What the course teaches is that every round costs time, and the same change costs more the later it comes.
- **One worked example:** Dev builds "counterfeit bill checks" for Lakeside Community Bank (fictional). New tellers learn to check every $50 and $100 three ways (feel the raised printing, tilt for the color-shifting number, hold to the light for the watermark and security thread) instead of trusting the counterfeit pen, which misses bleached bills, and to keep a suspect bill, stay calm and call a supervisor. The same project runs through the round step-through, the kickoff, Dev's project and the template example.
- **Scenario rules:** every scenario follows the scenario-based branching rules in `CLAUDE.md` (begin with the end in mind, a clear purpose, the 3 C's, show don't tell). They're design rules for building the course, not content learners are graded on.
- **Practice:** a prediction ("Which first message?"), one worked-example decision (Dev's project, step 4), the learner's own kickoff checked by Claude, and a reflection on their own past redo. No self-ratings: they asked for self-report, not thinking.
- **Look:** "Sprint Studio." Cobalt `#2145C9` (primary, white text), highlighter yellow `#FFD93D` (accent fill, dark text), pale cobalt `#E3E9FF` container with `#102266` text, studio grey `#F4F5F9` background, ink `#16181F`, green `#1E7A46` for correct, red `#B3261E` for errors. Space Grotesk for headings, Atkinson Hyperlegible for body text. Navigation is a vertical route rail on the left (from 840px).
- **Learner controls:** one header button, **Toolbox** (tabs: Kickoff, Builds, Feedback, Words). It's a flat filled-tonal button that turns solid cobalt while its square-cornered drawer is open. There's no Menu, because the rail lists the pages; a collapsible **Reading options** section at the bottom of the rail holds text size, spacing, reduced motion and Start over.

### Pages (8)

| # | Section | Page | Activity |
|---|---|---|---|
| 1 | Start here | Maya's course took five builds | The route, with Redo 1 looping back to Plan and Redo 2 looping on Build rounds; the CLAUDE.md disclaimer. |
| 2 | What you already know | Which first message? | Prediction (gated): pick the kickoff message Claude can build from. |
| 3 | See how it works | Working with Claude | Step-through chat of one round of Dev's project, then "What every round costs": the same change at four stops, with its cost. |
| 4 | See how it works | What Claude needs to start | Dev's whole kickoff with its seven parts numbered, a short "why" under each, and a Tips panel. |
| 5 | See how it works | Dev's project | Five steps to launch, each with "why it works." Step 4 is the learner's call (gated, correct C). Step 5 covers LMS vs no LMS. |
| 6 | Make it yours | Your kickoff template | Quick builder for the learner's own course, with Check with Claude. |
| 7 | Make it yours | Your own redo | Reflection (gated): place a redo from their own work on the route, or choose No redo yet. |
| 8 | Make it yours | Your next course | Plan box, "At each step" checklist, "Your first session," and the "One last step" callout before Finish. |

### Kickoff template and Check with Claude

- Seven numbered fields on the left (each with an example placeholder). The message writes itself on the right as learners type, with a live "parts filled" readout.
- Learners can edit the message directly; the fields then stop overwriting it until **Rebuild from the fields**. Copy stays in view (the panel is pinned beside the form at 1200px and wider) and falls back to selecting the text if the browser blocks copying. **Try an example** and **Start a new one**. Everything saves in the browser.
- **Check with Claude** reads the learner's message, rates the seven parts as met, partly or missing (generously, with a guiding question for each gap, never the answer), and shows the first reply it would send: "Ready to send." at 7 of 7, otherwise "Almost there." It uses the artifact's `sample` capability. Where Claude isn't available (another viewer, Parta, an LMS), a quick check confirms each part is filled in and says so.
- The same template is in [`job-aids/kickoff-prompt.md`](job-aids/kickoff-prompt.md).

## Follow-through and measurement

- **Job aid:** the kickoff template (in the course and in [`job-aids/kickoff-prompt.md`](job-aids/kickoff-prompt.md)) and the "At each step" checklist on "Your next course."
- **Spaced practice:** use the template on a real course within a week, and review the first build with the checklist.
- **Measures:** in the course, the template check and first-try results on the two decisions; on the job, how many build rounds it takes to reach an approved course, and how many rounds intake takes.

## Sprints

| Sprint | Scope | Status |
|---|---|---|
| Prototype | Look and feel, the outline, Start here, and a build studio with its first level. | Done Dec 9. Feedback: Menu removed (the rail lists the pages); scenario rules moved into `CLAUDE.md` as design rules for Claude; characters speak plainly. |
| Alpha | Every page and activity in rough form, review mode with locks off. | Done Dec 9, in several rounds: self-ratings replaced by a prediction and "Your own redo"; build rounds replaced the four named stages; the course was rewritten for people new to Claude; the build studio and "Your turn" were removed; the kickoff template became a quick builder with Check with Claude; See how it works cut to three pages; one banking example throughout. Each round was re-verified at all three sizes, locks on and off. |
| Beta | Feedback applied, full verification, rubric. | Folded into the alpha rounds: each was applied, re-verified and republished on the same page. |
| Gold | Final polish, locks on. | Done Dec 9. `BUILD_STAGE="gold"` (locks on, review note hidden), placeholder code removed, progress key reset. No Parta project or SCORM package, at the user's request. |

To reopen for review, set `BUILD_STAGE` to `"alpha"` or `"beta"` at the top of the script (locks off, footer note), or add `?locks=on` to test the gates.

## Source

- This workspace's `CLAUDE.md` and `standards/learning-interactives.md`. Every workflow fact in the course traces back to them.
- The U.S. Secret Service "Know Your Money" guidance, for the banknote facts in the example.

## Verification (gold, Dec 9)

- **Playthrough (Playwright) at 1366×768, 1920×1080 and 2560×1440 with locks on:** "Which first message?", "Dev's project" (a wrong answer keeps Next locked) and "Your own redo" each block Next until done; every other page advances; Finish course records completion. No horizontal overflow, no console errors. Header 65px; footer 92–104px. The Toolbox drawer returns focus to its button on Esc.
- **Kickoff template:** fields build the message live, direct edits are kept until "Rebuild from the fields," Copy stays in view at all sizes (with a select-text fallback), work persists across reloads, and Check with Claude works in Claude mode (tested with a stub) and quick-check mode. Real Claude grading runs only on the published page.

### Rubric (`standards/learning-interactives.md`)

| Criterion | Score | Note |
|---|---|---|
| Technical quality | Excellent (3) | Every control works at all three sizes; no overflow or errors. |
| UX and visual quality | Good (2) | Clear and uncluttered; the template is dense at 1366 but the message panel stays pinned. |
| Pedagogical quality | Good (2) | Maps to the objectives. Per the client, practice is a prediction, one worked-example decision, the learner's own kickoff with Claude feedback and a reflection, rather than a five-level interactive. |
| Factuality | Good (2) | Consistent with the workspace's CLAUDE.md and the Secret Service guidance; banking SME check still recommended. |
| Alignment (objectives) | Good (2) | Matches how the workspace builds courses; the CLAUDE.md disclaimer covers learners starting from scratch. |
| SMART | Good (2) | Observable verbs (write, respond, judge, give, ship); measured in the template check and the decisions. |
| Clarity | Excellent (3) | Plain language for people new to Claude; terms in the Words tab. |
| Progression | Good (2) | Problem, prediction, demonstration, worked example, own practice, reflection. |
| Alignment (experience) | Good (2) | One story (Dev's counterfeit-bill course) carries the demonstration; choices are meaningful. |
| Cognitive load | Excellent (3) | 8 pages and 10–15 minutes; light activity load. |
| Metacognition | Good (2) | Prediction before demonstration, feedback after each wrong try, own-redo reflection, Claude's reply as a consequence. |
| Usability and accessibility | Good (2) | Keyboard access, focus management, live-region feedback, 48px targets, reduced motion. |
| Aesthetics | Excellent (3) | Consistent Sprint Studio look. |

No Fail; average 2.3 (bar: Good, 2).

## Open items

- **Banking SME check before wider use:** the banknote checks follow the Secret Service "Know Your Money" guidance (raised printing, color-shifting numeral on $10 and up, watermark and security thread; a $50's thread glows yellow under UV). The bank, its losses and its procedure are fictional.
- **Learner testing:** try it with two or three new team members and refine.
