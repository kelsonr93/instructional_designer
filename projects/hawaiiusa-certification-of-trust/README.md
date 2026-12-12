# HawaiiUSA: Certification of Trust (CoT)

**Goal:** Branches open trust accounts the same day, with no 2–5 business-day review, by completing HawaiiUSA's Certification of Trust with the member.

**Performers:** 12 frontline employees at Main branch (Q2 pilot), then the rest of the credit union (Q4 launch).

**Learning flow:** A self-paced eCourse covers the knowledge items. A live session covers the HawaiiUSA CoT form and practicing the member conversation. Both will later join the New Accounts Academy.

## Courses

| Course | Folder | Status | Test link (private) | Parta project |
|---|---|---|---|---|
| CoT eCourse (~30 min) | [`courses/cot-ecourse/`](courses/cot-ecourse/index.html) | SCORM package rebuilt with the menu and glossary drawers (Dec 6); pass/incomplete verified in the client's SCORM test; SME review pending | https://claude.ai/artifact/GGGfmjGJwgF8bmwrejHjG4 | [Opening Trust Accounts: Certification of Trust (HTML version)](https://app.parta.io/#/app/6fef4376-0464-4dfb-9e9d-37ff68aead2f/project/68c3d5d2-1893-4bd7-8f87-b58655818e2e) (In-Progress folder) |
| Trust Account Opening (CoT eCourse v2, ~15 min, 8 pages) | [`courses/cot-ecourse-v2/`](courses/cot-ecourse-v2/index.html) | **Gold review** (Dec 12): `BUILD_STAGE="gold"`, activity locks on, beta labels removed; fully re-verified; in Parta for review and testing (link embed, no LMS completion yet) | https://claude.ai/artifact/XK7Ro98Cmj5w12VrsZKVhp | [Trust Account Opening (HTML version)](https://app.parta.io/#/app/6fef4376-0464-4dfb-9e9d-37ff68aead2f/project/cd527133-f144-4eb4-9c0c-1cbe7fc4882c) (In-Progress folder) |
| Live session (form + member conversation) | — | Not started | — | — |

### Parta setup (CoT eCourse)

- **Project:** `68c3d5d2-1893-4bd7-8f87-b58655818e2e`, in the In-Progress folder, with the "Blank for HTML Creations" branding (`412554cf-2a1c-4162-b48a-20cc6d6e92a4`). This branding has no section padding, Parta nav buttons, sidebar or header menu; the course has its own header and Back/Next.
- **Structure:** one landing section (`1cb37c5c-47e5-4a62-9bc1-23bf004ac273`) with one view block (`4a7154e3-8ab9-447b-bed4-9e3db8f6d89a`).
- **Embed:** the block's `embedded/0` is a **zip archive** of the course (`sourceType: zip`, entry `index.html`, completion "On completion" / `scormPassed`). The SCORM package carries the course itself, so learners never reach Amazon S3, which HawaiiUSA's firewall blocks. Zip embeds render only inside the SCORM export, not in Parta's web preview.
- **Library file:** `cot-ecourse-v9.zip` (fileMetaId `46dc60d1-0991-44c6-8dc8-872ce87a31b8`). Superseded versions were deleted from the library; the source is `courses/cot-ecourse/index.html` in git.
- **Block layout:** the root node is `position: fixed` on all four edges, with one `1fr` row and `rowsGap` 0, so the course fills the browser window at every size. With the default grid, the iframe was a fixed ~792px tall.

### Parta setup (Trust Account Opening, v2)

- **Project:** `cd527133-f144-4eb4-9c0c-1cbe7fc4882c`, "Trust Account Opening (HTML version)", in the In-Progress folder. It's a copy of the v1 project, so it keeps the "Blank for HTML Creations" branding and the full-screen block layout (root node `position: fixed`, one `1fr` row).
- **Structure:** one landing section (`88df3b8b-e13a-4dff-954d-f257771d6b1c`) with one view block (`8d7aade3-a2d1-4701-b130-f04032984015`).
- **Embed (review phase):** `embedded/0` links to the uploaded HTML, `trust-account-opening-gold.html` (fileMetaId `04f51086-f51a-43f1-8da0-4e0112f67cb5`), with `completion:"none"`. The v1 zip that came with the copy was deleted from this project's library.
- **Checked:** the block preview fills the window at 1366, 1920 and 2560, shows the gold build (locks on, no review note) and loads with no errors.
- **For the LMS:** when the client says it's ready, zip `index.html`, upload it, switch `embedded/0` to the zip with `completion:"scormPassed"`, create the Cornerstone export (SCORM 2004 3rd Edition, course completion, 100%, Passed/Incomplete) and run the mock-LMS test.

### LMS completion (Cornerstone: SCORM 2004 3rd Edition, Passed/Incomplete)

- **When the course completes:** only when the learner selects **Finish course** on the last page. Next stays locked on every page until its activity is done, so a learner can't reach that page early.
- **What Finish does:**
  1. Posts `{type:"complete"}` to Parta's wrapper and sets `cmi.completion_status = completed` on Parta's SCORM bridge (`API_1484_11`).
  2. Calls `releasePartaBlock()`. It moves the fixed block wrapper back into normal flow at the same full-screen size. Parta counts a block toward progress only when an end marker at the bottom of the block comes into view, and its IntersectionObserver can't see anything inside a `position: fixed` element. Without this step the LMS stays at incomplete / 0%. Block Builder has no way to fill the window without `position: fixed`, and a `perspective` on block nodes traps fixed children too, so the fix lives in the course. **If Parta updates its player, re-test.**
- **Learn more links:** they open through the player window, because Parta's sandbox blocks pop-ups from the course frame. If the learner's system blocks that too, the course shows the address to copy.
- **Progress saving:** stored in the learner's browser (localStorage). A learner who switches computers mid-course starts over, but a recorded Passed status stays in Cornerstone.
- **Export:** `ef799cf1-be57-41ca-a5d2-ff09ba4afbed`, with SCORM 2004 3rd Edition, course-completion tracking, a 100% threshold and Passed/Incomplete. Latest build: `92cf7ccc-0031-4df0-8521-d392e3045005` (v9, with the menu and glossary drawers). A local copy is in `exports/` (gitignored); the download is also on the project's Export page.
- **Verified:** `node tools/scorm-mock-lms/run.js projects/hawaiiusa-certification-of-trust/exports/cot-ecourse-scorm2004-3rd-cornerstone.zip` reports incomplete on launch, midway and on the last page, then completed / passed / 1 after Finish. The layout is identical before and after the release step at 1366, 1920, 2560 and 390 widths.
- **During revisions (for example, stakeholder feedback):** iterate on the artifact page. If Parta needs a review copy, switch `embedded/0` back to a link to the uploaded HTML (`{sourceType:"link", url:<file URL>, completion:"none"}`). Re-zip and re-export only when the revision is final.
- **To re-package for production:**
  1. Zip `index.html` on its own.
  2. Upload the zip to the project library.
  3. Point `embedded/0` at it: `{sourceType:"zip", zipFile:{id:<fileMetaId>, source:"file", url:null}, zipPath:"index.html", completion:"scormPassed"}`.
  4. Rebuild the export with `update_project_export`.
  5. Download it, run the mock-LMS test, and delete the old zip from the library.

## Sprints (CoT eCourse v2)

v2 rebuilds the eCourse to the standards added since v1 was published (Serious eLearning Manifesto, Material Design 3, learning interactives, scenario-based branching, Dewey). v1 stays in Cornerstone until v2 reaches gold.

| Sprint | Scope | Status |
|---|---|---|
| Prototype | Skipped: v1's look, objectives and content were already approved, so the direction was clear. | Skipped |
| Alpha | Every page and activity in rough form (16 pages), with content complete enough to review. `BUILD_STAGE="alpha"`: locks off (`?locks=on` to test them). | Done Dec 10. Feedback applied: Toolbox removed (help in place), renamed Trust Account Opening, evergreen wording, accessibility pass, restyled definitions |
| Beta | Length pass against "as short as possible, as long as necessary," full verification and rubric. `BUILD_STAGE="beta"`: locks off. | Published Dec 10; superseded by beta 2 |
| Beta 2 (knowledge focus) | Client direction: simplify, and teach the knowledge that leads into the live session, which builds the skills. Don't cover the CoT document itself, only what it means and where it fits. 15 pages became 8 (~15 min). Self-reviewed, fully re-verified. `BUILD_STAGE="beta"`: locks off. | Published Dec 10, awaiting client review |
| Gold | `BUILD_STAGE="gold"` (locks on), beta labels removed, gold self-review and full verification, Parta review copy (link embed). LMS packaging (zip embed, SCORM export, mock-LMS test) follows once the client says it's ready for the LMS. | Gold review published Dec 12; awaiting client review and testing in Parta |

### Beta 2 design (knowledge focus)

- **Split with the live session:** the eCourse builds the mental model (what a trust is, the roles, revocable vs. irrevocable, how changes stack up, who signs today, and what the CoT is for). The live session teaches the HawaiiUSA CoT form and practices the member conversation. The course never mentions the live session.
- **Pages (8):** Welcome · Who can use the money? (POD activation) · One trust, four roles (role matrix) · Revocable or irrevocable? (sort) · When a trust changes (predict, then an animated timeline of the Akanas' four documents) · Where the CoT fits (what it is, the 5-step flow, your part and not your part, plus two decisions: a member asks for advice, and what the CoT covers) · Who can sign today? (five visits from 2019 to 2026, each one recognition decision with a consequence) · Key ideas to keep (seven ideas, Copy, Learn more, Finish).
- **A little skill where it fits:** the advice question (explain the terms, send trust questions to the member's attorney) and the five "who can sign" visits, which are decisions at the desk rather than recall.
- **Departure from "about five levels":** one short recognition stepper with five visits replaces the five CoT-filling levels, because skills practice happens live. Each visit adds one idea (act alone, act together, a separate irrevocable trust, a restatement replacing an amendment, a successor taking over), and visits unlock in order when locks are on.
- **Removed:** the worked example and its CoT animation, the five CoT-filling levels, the error-spotting counterexample, the "Can it open today?" prediction, the walkthrough reflection and the tour.
- **Objective 5 (revised):** "Explain what a Certification of Trust is for, and where it fits when you open a trust account." It no longer covers what the CoT contains or walking a member through it.
- **Job aid:** [`job-aids/trust-basics-key-ideas.md`](job-aids/trust-basics-key-ideas.md) matches the last page. [`job-aids/cot-walkthrough.md`](job-aids/cot-walkthrough.md) is kept for the live session team.

**Objective map (beta 2):** every objective is taught, then practiced.

| Objective | Taught | Practiced |
|---|---|---|
| 1. What a trust is; revocable vs. irrevocable | p3 (rulebook definition), p4 intro | p4 sort |
| 2. The roles in a trust | p3 role cards | p3 role matrix (activated by p2 POD) |
| 3. Who can change a trust; amendments vs. restatements | p4, p5 timeline | p5 prediction; visits 2 and 4 on p7 |
| 4. Who can sign and act today | p3, p5 | p7 five visits |
| 5. What the CoT is for and where it fits | p6 definition and flow | p6 advice and scope decisions |

Page 1 states the objectives; page 8 brings all five together as key ideas. No page falls outside the map.

**Self-review log (beta 2):**

| Finding | Fix |
|---|---|
| Each visit showed its year twice (a badge and the heading) | Badge removed; the year stays in the heading |
| Visit 1's correct answer echoed Leilani's own words, a giveaway | Reworded so it states the rule, not her quote |
| Visit 3's "parent" distractor was half right | Replaced with a plainly wrong "everyone signs together" option |
| "Where the CoT fits" repeated the deposit-only line twice | One short routing callout; the "Your part" bullet tightened |
| Visit 2's correct answer was the longest option | Shortened |
| "Next visit" and "Play again" showed before they should (`.btn` overrode `hidden`) | Global `[hidden]{display:none!important}`; verified hidden before and after a wrong answer |
| Client review: some pages were a narrow centered column and others wide, with intro text capped narrower than the cards below it | One 60rem column on every page; text spans it; the role matrix pane gets more room so its headers fit |
| Client review: in the client's browser, unchosen answers showed as solid black dots and unchecked boxes as black squares (the browser's own dark-mode controls) | Radios and checkboxes are drawn by the course (white with a 5.25:1 edge, brand red when chosen), so they look the same in every browser and theme; system controls return under forced colors |
| Client review: step 4 of "Where the CoT fits" said Deposit Servicing keeps the trust documents, which contradicted "we don't keep or review the whole trust" | Now "Deposit Servicing images and keeps the CoT." |

**Verified (beta 2):** gated playthrough with `?locks=on` on all 8 pages (every gated page starts locked; visit 2 stays disabled until visit 1 is solved; the page stays locked until all five visits are done; Finish records completion); no console errors; axe-core 4.10 (WCAG 2.2 A/AA plus best practices) clean on every page; layouts at 1366, 1920 and 2560 with no overflow. Correct answers: pod A, advice B, scope D, visits B C A D C, with varied length ranks. About 1,750 words of reading (about 9 minutes; about 15 with the activities).

**Verified (gold review, Dec 12):** with locks on by default (no query string): every gated page starts locked, the visits unlock in order, every activity solves with the intended answer, Finish records completion, and the review note is hidden. axe-core clean on all 8 pages; no console errors; no overflow at 1366, 1920 and 2560; 60 keyboard stops, all with a visible focus ring; the skip link moves focus into the main content. Gold self-review: no stale or tool wording, exact referral wording, every page on the objective map.

**Rubric (beta 2 self-score):** factuality 2 (pending SME), alignment 3 (each page maps to one objective), SMART 2, clarity 3, progression 3, cognitive load 3, metacognition 2, usability and accessibility 3, aesthetics 3. **Average 2.7, no Fail.**

### v2 design (alpha)

- **One family, start to finish:** the Akanas carry the course. Kainoa helps them in the worked example (2019); you then serve them across five levels as their trust changes: Leilani alone (who acts today), a 2020 amendment (must act together), a second, irrevocable trust for the grandkids, a 2023 restatement, and Noelani taking over after both parents die.
- **Levels (learning interactive):** each level has the member's own words, a CoT key-facts form with a live "filled" readout, two tiered hints, a worked solution that opens only after the first try, per-field feedback, and a consequence for each outcome. A short tour runs on Level 1. Each level ends with a member question (a branching decision with its own consequence).
- **Animated demonstrations:** the worked example plays as a conversation that fills in the CoT step by step (Play all or step through), and "When a trust changes" animates a timeline of amendments and a restatement after the learner predicts which documents set today's terms.
- **Activation:** a prediction ("Can it open today?") and a POD question instead of confidence ratings.
- **Cut from v1 (Dewey):** click-to-reveal role cards, confidence ratings and required reflections; 27 pages became 16.
- **Title:** Trust Account Opening.
- **Navigation:** a side rail of sections and pages replaces the Menu. There's no Toolbox or Glossary: help sits where it's needed. Underlined words open a quick definition in place, and each level has hints plus a refresher of the rule it practices (roles, changes, or trust types).
- **Evergreen wording:** the course describes how trust accounts open, not a change from an older process (no "until now" or 2–5 day comparison), so it stays accurate after launch.
- **Make it yours:** one last page, "At your desk." The walkthrough's seven steps are the choices for "Which step will you slow down on?", each with a tip. Copy the walkthrough, an optional question for a trainer or RSS, Learn more, and Finish course. The same walkthrough is in [`job-aids/cot-walkthrough.md`](job-aids/cot-walkthrough.md).
- **Verified (beta):** gated playthrough with `?locks=on` on all 15 pages, Finish records completion, no console errors; layouts at 1366, 1920 and 2560; axe-core clean; every term 7:1 or better; every keyboard stop shows a ring; Copy falls back to selected text where the clipboard is blocked.
- **Verified (alpha):** gated playthrough with `?locks=on` (every page blocks until its activity is done, every level solves with the intended answers, Finish records completion), no console errors, layouts at 1366, 1920 and 2560, correct-answer positions B A D C B D A C with varied length ranks.

### Accessibility pass (Dec 10, re-run at beta)

- **Surfaces:** the page background is a deeper warm neutral (`#E6E1D7`), so white sections stand apart (1.3:1), and every section has an edge of at least 3:1 against white (`#9C927F`). Answer options and form choices use a 5.25:1 edge (`#756B59`). Callouts, hints and stat boxes, which had no edge, now have a border plus a colored left bar. Lines inside a section use a lighter divider.
- **Text:** defined terms are a soft highlight (brand sage on light pages, a white tint on the red banner) with an info icon, and keep the surrounding text color (7.16:1 or better everywhere). Definitions open as a card that points at the word, with a header and a Close button (Esc also closes and returns focus). "Replaced" documents on the timeline are struck through in readable gray instead of faded to 45% opacity (was 2.0:1).
- **Structure:** the course title is the page's `h1`; the empty table header has screen-reader text.
- **Verified:** axe-core 4.10 (WCAG 2.0/2.1/2.2 A and AA, plus best practices) reports no violations on any of the 15 pages, including with every activity's feedback showing. All 673 keyboard stops checked show a visible focus ring, and the skip link moves focus into the main content.

### Length pass (beta)

Against "as short as possible, as long as necessary":
- **Cut:** "At your desk" no longer has its own page; its reflection now uses the walkthrough itself as the choices, on the last page (16 pages became 15). The Welcome page's "How this course works" is one short paragraph, and the "You're the MSR now" instructions show only on Level 1. Visible reading dropped from about 4,000 words to 3,800 (about 19 minutes of reading; about 30 minutes with the activities).
- **Kept, because performance needs it:** the conceptual model (roles, trust types, changes), one worked example, one error-spotting counterexample, five levels that each add one new idea, and a member decision with a consequence on every level.
- **For learner testing:** time each tester. If Levels 2–5 feel repetitive, the next cut is to fold Level 2 (amendment) into Level 4 (restatement), since the timeline page already demonstrates both.

### Rubric (beta self-score, `standards/learning-interactives.md`)

Acceptance checks (technical, UX and visual, pedagogical) all pass. Objectives: factuality 2 (pending SME), alignment 2 (pending SME), SMART 2, clarity 3, progression 3. Learning and UX: alignment 3, cognitive load 3 (length pass), metacognition 2, usability and accessibility 3 (axe-clean, keyboard pass), aesthetics 3. **Average 2.6, no Fail** (alpha was 2.3). To raise before gold: SME-confirmed facts and a learner test of the level load and timing.

### Follow-through and measures (proposed)

- **Job aid:** the key ideas from the eCourse, plus the CoT walkthrough from the live session, at every new-accounts desk.
- **Manager check-in:** in the first week, the branch manager sits in on one trust opening, using the walkthrough.
- **Spaced practice:** short refreshers at 1 and 3 weeks (one new member scenario each).
- **Measures:** share of trust accounts opened the same day, and CoTs returned by New Share Audit, before and after the pilot.

## Intake decisions (eCourse)

- **Audience:** pilot group of frontline staff at Main branch.
- **Objectives (v5, revised by the client):** employees don't read the trust. They understand how a trust is made up and who does what, so they can guide the member through the CoT. Learners can:
  1. Explain what a trust is, and the difference between revocable and irrevocable trusts.
  2. Describe the roles in a trust: trustor or settlor (two names for the same role), trustee, successor trustee, and beneficiary.
  3. Explain who can change a trust, and how amendments and restatements differ.
  4. Recognize who is authorized to sign and act for the trust.
  5. Explain what a Certification of Trust is, what it contains, and how to walk a member through it, without giving legal advice.
- **Out of scope:** the HawaiiUSA CoT form itself, notary, and member-conversation practice. These belong to the live session.
- **Design:** Merrill's First Principles; scenario-centered with guidance that fades; worked example (Kainoa).
- **Navigation:** Next stays locked until the page's activity is complete (questions answered correctly, sorts and error review all correct, every rating given, reflections written). Learners can go back to any page they've reached.
- **Voice:** present tense, active voice, conversational. You watch Kainoa guide the Akanas through the CoT in the worked example, then you're the MSR in the practice cases.
- **Scenarios (v5):** members tell the MSR about their trust (no trust excerpts to read), and the MSR explains what each part of the CoT asks. v5 adds a "What is a trust?" page and a trustor/settlor check, which brings the course to 27 pages.
- **Scenarios (v6):** each case has a "Who's who" card with full names and relationships, plus what the member says about the trust (settlor, trustees, successor, beneficiaries, changes). Correct answers vary in position (A–D) and length, so the longest answer isn't a cue.
- **Loans:** HawaiiUSA's CoT covers deposit accounts only. Members asking about home equity loans or other loans secured by real property go to a qualified NMLS loan officer.
- **Branding:** HawaiiUSA brand from the Parta workspace (logo, `#A22D22` red, `#83762E` gold, `#D0DC9D` sage, `#F3EEE6` sand, Montserrat).

## Learn more resources (end of eCourse)

- [Trusts](https://hawaiiusafcu.banzai.org/wellness/resources/trusts) (Banzai), ~5 min
- [What Is a Legal Trust? Common Purposes, Types, and Structures](https://www.investopedia.com/terms/t/trust.asp) (Investopedia), ~10 min
- [Living Trusts Explained In Under 3 Minutes](https://youtu.be/UsQzAzysehI?si=qmU6svCCaZOVaZxE) (YouTube), ~3 min

## Version history (gold zips)

Each zip in [`version-history/`](version-history/) holds only that version's `index.html`, ready to upload to Parta.

| Version | Date | What changed | Commit |
|---|---|---|---|
| [v01](version-history/trust-account-opening-gold-v01.zip) | Dec 12 | Gold review build (locks on, beta labels removed) | `aa0e3bd` |
| [v02](version-history/trust-account-opening-gold-v02.zip) | Dec 12 | "Who can use the money?" option B says Kai is Rose's nephew | `b5697e2` |
| [v03](version-history/trust-account-opening-gold-v03.zip) | Dec 12 | Learn more links open normally outside Parta's player | `8716d0d` |

## Backlog

**Next**

1. **Client gold review:** collect the client's feedback on the gold build and apply it as one sprint.
2. **Parta review copy:** re-upload the gold HTML with the "Rose's nephew" fix and the Learn more link fix (manual, see `standards/parta-manual-upload.md`), then delete the old file.
3. **LMS package:** once the client says it's ready, zip the course, switch the embed to the zip, export for Cornerstone and run the mock-LMS test.

**Later**

- **SME answers:** fold in the answers to the "For SME review" questions below.
- **Cornerstone:** upload the rebuilt v9 package for the v1 course (see open items).
- **Follow-through:** set up the job aid, manager check-in and measures (see "Follow-through and measures").

**Parked**

- **Native Parta rebuild:** dropped Dec 12. Native blocks couldn't match the HTML activities (a grid of checkboxes, per-item sort feedback, the animated timeline), and the build used up the company's monthly Parta MCP calls. The test project "Trust Account Opening (native Parta)" is being deleted.

## Open items

- **Cornerstone test:** done. The client confirmed pass/incomplete reporting works in their SCORM testing (Dec 6).
- **Gold fix (Dec 12): Learn more links.** On the review page, every link showed "Your system blocked the new tab": the course always used `window.open`, which the artifact viewer refuses. The course now uses `window.open` (through the player window) only inside Parta's player, and lets the plain link open everywhere else. Tested in a browser tab, a sandboxed cross-origin frame (like the review page) and a same-origin frame with pop-ups blocked (like Parta). The v1 course (`cot-ecourse`) keeps the old handler; it only runs inside Parta, where that handler works.
- **Gold fix (Dec 12): option B in "Who can use the money?"** called Kai "Rose's son", but the case makes him her nephew. It now says "Rose's nephew". It's fixed in the HTML and on the private artifact page. The Parta review copy still has the old text: re-upload at the next Parta step. (The company's Parta MCP limit of 500 calls a month was reached on Dec 12, so no Parta changes can be made until it resets.)
- **Upload the rebuilt package to Cornerstone:** the v9 export (build `92cf7ccc-0031-4df0-8521-d392e3045005`) has the menu and glossary drawers. Replace the package that was tested.

**For SME review:**

- The list of what a CoT confirms (based on the common Uniform Trust Code list).
- Trust assets usually pass outside probate.
- A revocable trust switches from the settlor's SSN to its own EIN once the settlor dies.
- Routing: RSS for New Accounts questions, Deposit Servicing for CoT questions.

**For SME review (v2 alpha):**

- **Consequences:** a wrong CoT gets caught in New Share Audit's next-day review, and the member has to come back to correct it. Is that how it plays out?
- **"Once no settlor is living, the trust is irrevocable"** (Level 5 refresher, quick definitions and the walkthrough).
- **The Akana storyline** replaces v1's separate cases (Grace, Malia, Robert). Confirm the irrevocable grandchildren's trust (visit 3 in beta 2) is realistic for a branch to open, with Noelani signing alone as its trustee.
- **Visit 2 (beta 2):** when co-trustees must act together and only one is present, the course says RSS can help with next steps for the second signature. Confirm the routing.
- **Key idea 6:** "HawaiiUSA doesn't keep or review the trust" when a CoT is used.

## Source

- `source/Performance_Based_Learning_Plan_CoT.docx`: the performance-based learning plan.
