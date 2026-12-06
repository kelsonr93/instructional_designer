# Conversation history: HawaiiUSA Certification of Trust

This summarizes the working sessions that built the CoT eCourse: what the client asked for, what we decided, and why. Read it with the project README before making changes.

## 1. Intake (v1)

- **Request:** a single-file HTML eCourse built from the performance-based learning plan (`source/`), following Merrill's First Principles, UDL, the Laws of UX, and metacognition, self-regulation and worked-example techniques. Voice is present tense, active and conversational. The focus is a well-written scenario aligned to the objectives, plausible distractors and explanatory feedback.
- **Confirmed intake:**
  - Course A (CoT), for the plan's audience: 12 frontline employees at Main (Q2 pilot).
  - Objectives come from the plan's knowledge and skills columns.
  - The CoT form itself and member-conversation practice are out of scope; they belong to a live session. Notary is out of scope too.
  - Use HawaiiUSA branding from the Parta workspace.

## 2. Build and layout (v1–v3)

- **Testing:** publish every build as a private artifact page and reuse the same page across revisions.
- **Layout:** fit 1366, 1920 and 2560 screens plus phones. The layout uses a fluid root font, and on wide screens it shows the document or scenario beside the question.
- **Repository:** one folder per project, and a project can hold several courses.
- **Gated navigation:** Next stays locked until the page's activity is done. The lock icon is flat and brand-colored, not an emoji.
- **Learn more:** the course ends with three resources: Banzai "Trusts," Investopedia "What Is a Legal Trust?" and the YouTube "Living Trusts Explained in Under 3 Minutes."
- **Header and footer:** sized to their content. Back and Next are centered and at least 48px tall, with the page count and lock status directly above them.

## 3. Parta handoff (v4)

- **Project:** "Opening Trust Accounts: Certification of Trust (HTML version)," with the HTML embedded by link in one block.
- **Branding:** the client chose "Blank for HTML Creations," because the "with Course Buttons" branding added a second navigation bar.
- **Footer gap:** the footer looked too tall because Parta gave the embed a fixed height of about 790px. The fix was to edit the block so its root is `position: fixed` on all four edges with one `1fr` row, so the embed fills the window. This is now step 4 of the Parta workflow in CLAUDE.md.
- **Environment:** a personal "instructional_designer" cloud environment allows Parta's preview host, so Block Builder previews can be checked with Playwright.

## 4. Objectives refocused (v5)

- **Client direction:** "An employee won't need to read a trust; they just need to understand the make-up and roles of a trust to help a member through the CoT document."
- **Content changes:**
  - Members now *tell* the MSR about their trust; there are no trust excerpts to interpret.
  - The MSR explains each part of the CoT, catches answers that don't fit, and refers trust-setup questions to the member's attorney.
  - Added a "What is a trust?" page and a trustor/settlor check (two names for one role). The course is now 27 pages.
  - The worked example became Kainoa guiding the Akanas through the CoT in seven steps.

## 5. Final revisions (v6)

- **Rating table:** labels fit on one line with equal column widths. On phones, each topic stacks with four equal choices.
- **Role cards:** an opened card changes color (sage background, olive border) instead of showing a check mark.
- **Loans:** the CoT page says the CoT covers deposit accounts only, not home equity loans, HELOCs or mortgages. Refer loan questions to "a qualified NMLS loan officer," never "the lending team."
- **Case context:** every case has a "Who's who" card with full names and relationships, plus everything the questions depend on (settlor, trustees, successor, beneficiaries, changes).
- **Answer options:** the correct answer's position varies (A–D) and so does its length, so length isn't a cue. Wrong answers are plausible mistakes with their own feedback.

## Still open

- Several facts need SME review; they're listed in the README.
- The client hasn't yet reviewed the v6 test page in Parta.
