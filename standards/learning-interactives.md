# Learning interactives: how to plan, build and check them

This is the working standard for practice activities in our courses. It adapts Google Research's learning interactives framework to workplace training. In that framework, the teacher's role goes to the client and SME. Sources:

- Blog post: [The future of practice: enabling teachers to create learning interactives with generative UI](https://research.google/blog/the-future-of-practice-enabling-teachers-to-create-learning-interactives-with-generative-ui/) (Google Research, Sept 2026)
- Tech report: [Harnessing Generative UI for Education: Tailored Learning Interactives](https://arxiv.org/abs/2609.20738) (arXiv 2609.20738), including the rating rubrics in its Tables 3–5
- Related: [Generative UI: LLMs are Effective UI Generators](https://arxiv.org/abs/2604.09577) (arXiv 2604.09577)
- The example library (research.google.com/p/learning-interactives) needs a Google sign-in and can't be read from the cloud session.

## Why

- **People learn by doing.** Interactive engagement builds stronger mental models and longer retention than reading or watching (ICAP framework; "learning is not a spectator sport").
- **Unguided discovery doesn't work.** Learners need structure: goals, hints, feedback and worked solutions (Kirschner, Sweller and Clark, 2006). A sandbox on its own isn't enough.
- **Keep productive friction.** The learner does the thinking. Hints guide toward the answer without giving it, and the solution comes only after an attempt. Remove extraneous friction (confusing controls, clutter), not the intellectual challenge.

## Four pillars and what each looks like on screen

| Learning principle | What we build |
|---|---|
| Alignment with approved objectives, and factual accuracy | Precise, measurable objectives, approved by the client or SME before anything is built. Every fact is checked against the source. |
| Inquiry and motivation (self-efficacy, task value) | Levels: a short series of goals that get progressively harder, so learners succeed early and build confidence. |
| Guidance and scaffolding | An intro tour of the controls, help where learners need it (quick definitions on the word, a refresher of the key rule beside the practice; a toolbox only when they need to look things up across pages), tiered hints, and feedback on each response. |
| Formative feedback | A prior-knowledge prompt before the activity. Feedback explains why a response works or doesn't, linking the action to the concept. A debrief and worked solution follow the learner's own attempt. |

## Planning, in four stages

1. **Objectives and concept.** Start from the request (topic, audience, job context). Write precise objectives, each with one observable Bloom's verb, and get them approved. Then write the interactive's concept in text before building anything:
   - the challenge and the setting (a realistic job situation);
   - the entities (people, documents, accounts) and how they relate;
   - the controls learners use (choices, sliders, drag targets, fields) and the actions (buttons that commit a decision);
   - what's shown live as learners work (status, readouts, a running checklist), and what visibly changes on success or failure.
2. **Levels.** Write about five goals, one at a time, each based on the ones before it. Check each against four rules, and rewrite it until it passes:
   - **Concrete:** it has a definite solution inside the interactive.
   - **Clear:** it's easy to understand, even if hard to solve.
   - **Growth:** it's harder than the previous goal, or adds a new concept.
   - **Scaffolded:** it isn't much harder than the previous goal.
3. **Build** the interface from the concept and the levels.
4. **Guidance.** Add the intro tour, hints and a worked solution for each level, and feedback for both correct and incorrect attempts.

## Generate, critique and refine

Google found that a learning interactive built in one pass met their quality bar only 3.5% of the time. After 10 rounds of critiques and fixes, 69% did. Never ship the first build. Critique it, fix it and critique again, in four areas:

- **Visual:** nothing overflows the frame, overlaps or hides other elements, and nothing redundant or distracting is on screen. Check screenshots at every width.
- **Solution:** every level can be solved with the controls given, and the intended answer is the one that passes. A Playwright playthrough that solves each level proves it.
- **Readouts:** live displays, counts and statuses show the right values after each action.
- **Mechanics:** every control and button works, there are no console errors, and nothing is a placeholder or mock.

Fixing one area can break another, so re-run all four after every change.

## Fit the format to the content

Interactives work best when the topic is a system learners can manipulate: rules, roles, variables, decisions with consequences. Memorization-heavy topics tend to turn into a "textbook sequence" with little real interaction. In that case, use scenario decisions, sorting or error-spotting instead of forcing a simulation, and put the reference material in the toolbox.

## Rating rubric (score before publishing)

Score each criterion **Fail 0, Pass 1, Good 2, Excellent 3**. Our bar: no Fail anywhere, and an average of Good (2) or better. Record the scores in the project README when a course goes to SME review.

**Acceptance.** A Fail on any of these means the interactive is rejected.
- **Technical quality:** every control is present and works, everything needed is visible, and nothing overflows or obstructs.
- **UX and visual quality:** learners can see what to do and how to operate the controls. It's clear, uncluttered and accessible.
- **Pedagogical quality:** level descriptions are clear and map to the objectives, the progression is logical, and the reference content is correct and relevant.

**Objectives**
- **Factuality:** consistent with the source and the SME, with no errors.
- **Alignment:** matches the client's policies, procedures and any regulatory requirement for the role.
- **SMART:** specific, measurable inside the interactive, achievable, relevant, with one observable Bloom's verb.
- **Clarity:** short, plain language with no jargon.
- **Progression:** from single-concept understanding up to analyzing how concepts interact, without duplication.

**Learning and user experience**
- **Alignment:** the story, mechanics and choices fit the topic and objectives, and learners make meaningful choices.
- **Cognitive load:** extraneous friction is gone; productive challenge stays, scaffolded so learners keep moving.
- **Metacognition:** prompts exploration, a hypothesis ("what do you think will happen?") and reflection. Allows safe, productive failure, but discourages mindless trial and error (for example, explain after each wrong try rather than letting learners click through every option).
- **Usability and accessibility:** controls are introduced before use, key information is easy to find, every action gets visible feedback, and WCAG 2.2 AA is met.
- **Aesthetics:** a pleasant, consistent visual language in the client's brand.

## Build rules from the Generative UI research

- **Interactive first, no walls of text.** Prefer something learners do or explore over long passages. Keep reading short: as short as possible, as long as necessary. Put details where they're needed, such as a definition on the word or a refresher beside the practice.
- **No placeholders.** Every control does something real. Remove anything that's only for show.
- **Plan before building.** Interpret the request, plan the concept and the content (story, cast, script), then build.
- **Be explicit about style.** A detailed style spec (colors, fonts, shapes) produces consistent results across the course, so state the client's brand settings up front.
- **Verify facts.** Every fact on screen traces back to the client's source material or the SME, never to memory.
- **Keep it light.** Build the simplest interactive that fully practices the objective: plain HTML, CSS and JavaScript, reused code, no decorative assets. Never trade away accessibility, feedback or scoring to save weight.
- **Self-review before handing over.** Review each build against `CLAUDE.md` and this file (objectives, length, questions, scenarios, writing, client direction), fix what you find, re-verify, and log the findings in the project README.
