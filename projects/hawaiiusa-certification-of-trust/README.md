# HawaiiUSA: Certification of Trust (CoT)

**Goal:** Branches open trust accounts the same day, with no 2–5 business-day review, by completing HawaiiUSA's Certification of Trust with the member.

**Performers:** 12 frontline employees at Main branch (Q2 pilot), then the rest of the credit union (Q4 launch).

**Learning flow:** A self-paced eCourse covers the knowledge items. A live session covers the HawaiiUSA CoT form and practicing the member conversation. Both will later join the New Accounts Academy.

## Courses

| Course | Folder | Status | Test link (private) | Parta project |
|---|---|---|---|---|
| CoT eCourse (~30 min) | [`courses/cot-ecourse/`](courses/cot-ecourse/index.html) | SCORM package rebuilt with the menu and glossary drawers (Dec 6); pass/incomplete verified in the client's SCORM test; SME review pending | https://claude.ai/artifact/GGGfmjGJwgF8bmwrejHjG4 | [Opening Trust Accounts: Certification of Trust (HTML version)](https://app.parta.io/#/app/6fef4376-0464-4dfb-9e9d-37ff68aead2f/project/68c3d5d2-1893-4bd7-8f87-b58655818e2e) (In-Progress folder) |
| Live session (form + member conversation) | — | Not started | — | — |

### Parta setup (CoT eCourse)

- **Project:** `68c3d5d2-1893-4bd7-8f87-b58655818e2e`, in the In-Progress folder, with the "Blank for HTML Creations" branding (`412554cf-2a1c-4162-b48a-20cc6d6e92a4`). This branding has no section padding, Parta nav buttons, sidebar or header menu; the course has its own header and Back/Next.
- **Structure:** one landing section (`1cb37c5c-47e5-4a62-9bc1-23bf004ac273`) with one view block (`4a7154e3-8ab9-447b-bed4-9e3db8f6d89a`).
- **Embed:** the block's `embedded/0` is a **zip archive** of the course (`sourceType: zip`, entry `index.html`, completion "On completion" / `scormPassed`). The SCORM package carries the course itself, so learners never reach Amazon S3, which HawaiiUSA's firewall blocks. Zip embeds render only inside the SCORM export, not in Parta's web preview.
- **Library file:** `cot-ecourse-v9.zip` (fileMetaId `46dc60d1-0991-44c6-8dc8-872ce87a31b8`). Superseded versions were deleted from the library; the source is `courses/cot-ecourse/index.html` in git.
- **Block layout:** the root node is `position: fixed` on all four edges, with one `1fr` row and `rowsGap` 0, so the course fills the browser window at every size. With the default grid, the iframe was a fixed ~792px tall.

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

## Open items

- **Cornerstone test:** done. The client confirmed pass/incomplete reporting works in their SCORM testing (Dec 6).
- **Upload the rebuilt package to Cornerstone:** the v9 export (build `92cf7ccc-0031-4df0-8521-d392e3045005`) has the menu and glossary drawers. Replace the package that was tested.
- **Design standards added Dec 9 (on hold):** CLAUDE.md now includes the Serious eLearning Manifesto and Material Design 3, and `standards/learning-interactives.md` adds a planning process and rating rubric for practice activities. This course was built before them, and the client chose to keep it as is for now. If it's revised later, review it against them (for example, 48px touch targets, levels and a toolbox in practice, follow-through after the course) and score it with the rubric.

**For SME review:**

- The list of what a CoT confirms (based on the common Uniform Trust Code list).
- Trust assets usually pass outside probate.
- A revocable trust switches from the settlor's SSN to its own EIN once the settlor dies.
- Routing: RSS for New Accounts questions, Deposit Servicing for CoT questions.

## Source

- `source/Performance_Based_Learning_Plan_CoT.docx`: the performance-based learning plan.
