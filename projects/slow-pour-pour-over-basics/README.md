# Slow Pour: Pour Over Basics

**Goal:** Home beginners brew a balanced pour over cup that finishes draining in 3:30–4:00. When a cup goes wrong, they fix it by changing one variable at a time.

**Performers:** Home coffee drinkers who are new to pour over, from complete beginners to people who own a dripper but get inconsistent results.

**Client:** Personal project. "Slow Pour" is an invented brand made for this course. There's no Parta company, so there's no Parta project or LMS package unless one is requested later.

## Courses

| Course | Folder | Status | Test link (private) |
|---|---|---|---|
| Pour Over Basics eCourse (~15 min) | [`courses/pour-over-basics/`](courses/pour-over-basics/index.html) | **Complete** (Dec 9). Closed after sprint 3 (animated brew demo, lighter activity load). The user accepted it as a test project; no gold or LMS packaging. | https://claude.ai/artifact/BHeFUFejWXoiBrUjuVcNRY |

## Intake decisions

- **Need check:** Reading alone doesn't make a good cup; a real brew with a scale and timer does. The course is short, practice-led and paired with a recipe card (job aid) and a one-week brew log.
- **Audience:** Home beginners (confirmed).
- **Recipe:** **1:15** coffee to water (confirmed): 20 g coffee to 300 g water, bloom 40 g (2× the coffee) to 0:30, pour to 150 g by 1:15, to 225 g by 2:00 and to 300 g by 2:30, with the drain done by 3:30–4:00. The source uses 1:16 (20 g to 320 g). We keep its proportions: the bloom is 2× the coffee, and the pours end at 50%, 75% and 100% of the water. For strength, the course says to go to 1:16 or 1:17 if a balanced cup is too strong (the source gives 1:15–1:17 as the range).
- **Length:** About 15 minutes, 14 pages (it was 20 minutes and 15 pages before sprint 3).
- **Objectives:** Learners can:
  1. Calculate the coffee dose and bloom water for any amount of water at 1:15.
  2. Choose a grind size and water temperature for their brewer and roast.
  3. Brew in the right order and timing: rinse, bloom, three pours, drain by 3:30–4:00.
  4. Diagnose a cup from its taste and brew time, and choose the one change to make next.
- **Design:** Merrill's First Principles. The course opens with a sour first cup (the problem), which it brings back at the end. The conceptual model is extraction: grind, temperature and time control how much flavor comes out, and ratio controls strength. Every piece of feedback uses this model.
- **Core interactive:** a brew simulator with five levels: scale the recipe, rinse and bloom, hit the time window, fix the temperature for a light roast, and dial in a mystery dark roast. It has an intro tour, a toolbox, two-tier hints, a worked solution after two tries, and a coach that flags changing more than one variable at a time.
- **Other practice:** sort cup reports by fix (grind finer, coarser, or not a grind problem), and spot the mistakes in a friend's brew notes.
- **Activity load (sprint 3, Dec 9):** each activity has to be doing that demands thinking (Dewey: "Give the pupils something to do, not something to learn"). The user found the first build tiring, so sprint 3 cut:
  - the activation essay
  - the "open all four dials" click-to-reveal (the dials are now static cards)
  - the Chemex and ratio knowledge checks (the ratio calculator stays, and the brew bench's Level 1 tests scaling)
  - the four-question "Diagnose the cup" page (the brew bench, the sort and Jordan's notes cover diagnosis)
  The end reflection is now optional. The gated activities left are the opening guess, the confidence ratings (before and after), one grind-and-water question, the brew demo, the sort, the brew bench and Jordan's notes.
- **Worked example (sprint 3):** "Watch a brew" is an animated brew station. The learner steps through 8 steps (Back, Replay, Next). The kettle pours, the bed blooms and bubbles, the mug fills, and the scale and timer readouts run in step with the recipe. Ana's step text and thinking sit beside the scene, or below it on narrow screens. Reduced motion jumps straight to each step's end state. On the brew bench, the clock now counts up to each brew's result.
- **Branding:** "Slow Pour", an original coffee look. Espresso brown `#6B3E26` (primary, white text), caramel `#A8622A` (accents and borders), crema `#F3E3CC` (container fill, dark brown text), latte `#F6EEE3` (page background), ink `#2B1D14`, leaf green `#2E6A3A` for correct and brick `#9B2C1F` for errors. Fraunces for headings and Nunito Sans for body text, both from Google Fonts. All illustrations are inline SVG drawn for this course; the source site's photos aren't used (no rights).
- **Learner controls (sprint 2, Dec 9):** the header has a five-stage course map (the current stage is named; done stages are marked and clickable), a **Cheat sheet** drawer with Recipe, Fix a cup and Words tabs, and a **Menu** with pages, text settings and restart. There's no separate glossary button: the topic has only about a dozen terms, so they live on the Words tab, and inline terms open it there. The brew bench has a "How the bench works" button to replay its intro tour.
- **Voice:** Friendly, conversational coach. Present tense, active voice.

## Follow-through and measurement

- **Job aid:** a recipe card on the second-to-last page, with a copy button.
- **Spaced practice:** brew on day 1, day 3 and day 7, and log each brew's time, taste and next change in the course (saved in the browser).
- **Measures:** confidence ratings before and after (shown side by side), simulator first-try results, and the brew log.

## Verification (first build)

- **Playthrough (Playwright):** every gated page blocks Next until its activity is done, every question solves with the intended answer, and each simulator level fails with the starting settings and passes with the intended fix. Finish records completion. There are no console errors.
- **Layout:** checked at 1366×768, 1920×1080, 2560×1440 and iPhone 13, with no horizontal overflow and touch targets of at least 44px (48px for buttons). The header is 61px and the footer 85–90px.
- **Answer check:** correct positions were B, A, D, C, A, D, B, with the correct answer's length rank from 1st to 3rd of 4. Since sprint 3, only g1 (B) remains.
- **Contrast:** every text pair is 5.5:1 or better. Caramel and outline borders are 4.6:1 or better.
- **Rubric** (`standards/learning-interactives.md`), scored 0–3:
  - Acceptance: technical 3, UX/visual 2, pedagogical 3.
  - Objectives: factuality 2, alignment 3, SMART 2, clarity 3, progression 3.
  - Learning and UX: alignment 3, cognitive load 2, metacognition 2, usability and accessibility 2, aesthetics 2.
  - Average 2.5, with no Fail.
  - Factuality is 2 because the simulator's timing model is a teaching simplification: about 15 s per grinder click, and the time and temperature effects follow the source's tables.

## Source

- [How to Make Pour Over Coffee: A Complete Step-by-Step Guide](https://brewingcoffees.com/how-to-make-pour-over-coffee/) (Brewing Coffees). Key facts are in [`source/notes.md`](source/notes.md). The course paraphrases the guide and credits it in "Learn more". No text or images are copied.

## Status

Complete (Dec 9, 2026). This was a test project for trying out the workflow. Its lessons are now in `CLAUDE.md`: sprint-style builds, a fresh design per course, header controls chosen per course, the Dewey principle, rich interactivity where it fits, and desktop-only testing. There are no open items.
