# HawaiiUSA: Certification of Trust (CoT)

**Goal:** Branches open trust accounts the same day, with no 2–5 business-day review, by completing HawaiiUSA's Certification of Trust with the member.

**Performers:** 12 frontline employees at Main branch (Q2 pilot), then the rest of the credit union (Q4 launch).

**Learning flow:** A self-paced eCourse covers the knowledge items. A live session covers the HawaiiUSA CoT form and practicing the member conversation. Both will later join the New Accounts Academy.

## Courses

| Course | Folder | Status | Test link (private) | Parta project |
|---|---|---|---|---|
| CoT eCourse (~30 min) | [`courses/cot-ecourse/`](courses/cot-ecourse/index.html) | In Parta for development; needs SME review | https://claude.ai/artifact/GGGfmjGJwgF8bmwrejHjG4 | [Opening Trust Accounts: Certification of Trust (HTML version)](https://app.parta.io/#/app/6fef4376-0464-4dfb-9e9d-37ff68aead2f/project/68c3d5d2-1893-4bd7-8f87-b58655818e2e) (In-Progress folder) |
| Live session (form + member conversation) | — | Not started | — | — |

### Parta setup (CoT eCourse)

- **Project:** `68c3d5d2-1893-4bd7-8f87-b58655818e2e`, in the In-Progress folder, with the "Blank for HTML Creations" branding (`412554cf-2a1c-4162-b48a-20cc6d6e92a4`): no section padding, no Parta nav buttons, sidebar or header menu. The course has its own header and Back/Next.
- **Block layout:** the block's root node is `position: fixed` on all four edges, with one `1fr` row, so the embed always fills the browser window and the course footer sits at the bottom of the screen. With the default 20-row grid, the iframe was a fixed ~792px tall: white space showed under the footer on 1080/1440 screens, and the footer was cut off on 768 screens.
- **Structure:** one landing section with one block. The block embeds the course HTML by link, the same setup as "Trust Accounts: Foundations (full HTML version)."
- **Current file in the project library:** `cot-ecourse-v6.html` (fileMetaId `f77ae123-e644-454d-8916-330d4eb66966`). Superseded files: `cot-ecourse-v5.html` (`f0bf27a0-ae96-41e7-b930-a65de7d8d7ec`), `cot-ecourse-v4.html` (`48d905af-0286-4f77-bb78-a8a5e6fb71c2`), `cot-ecourse-v3.html` (`770cb849-4de7-46b9-a0e7-d1b612920218`), `cot-ecourse-v2.html` (`b5b15938-c47e-4c4b-bc7e-600a49280a2c`) and `cot-ecourse.html` (`4f98806a-a463-4a02-88eb-2b4ee28a2727`).
- **Completion:** set to `none`.
- **To update:** upload the new HTML, then point the block's embed URL at it, or use `replace_asset`.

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
- **Scenarios (v6):** each case has a "Who's who" card with full names and relationships, plus what the member says about the trust (settlor, trustees, successor, beneficiaries, changes). Correct answers vary in position (A–D) and length, so the longest answer isn't a cue.
- **Loans:** HawaiiUSA's CoT covers deposit accounts only. Members asking about home equity loans or other loans secured by real property go to a qualified NMLS loan officer.
- **Scenarios (v5):** members tell the MSR about their trust (no trust excerpts to read), and the MSR explains what each part of the CoT asks. v5 adds a "What is a trust?" page and a trustor/settlor check, which brings the course to 27 pages.
- **Branding:** HawaiiUSA brand from the Parta workspace (logo, `#A22D22` red, `#83762E` gold, `#D0DC9D` sage, `#F3EEE6` sand, Montserrat).

## Learn more resources (end of eCourse)

- [Trusts](https://hawaiiusafcu.banzai.org/wellness/resources/trusts) (Banzai), ~5 min
- [What Is a Legal Trust? Common Purposes, Types, and Structures](https://www.investopedia.com/terms/t/trust.asp) (Investopedia), ~10 min
- [Living Trusts Explained In Under 3 Minutes](https://youtu.be/UsQzAzysehI?si=qmU6svCCaZOVaZxE) (YouTube), ~3 min

## Open items for SME review

- The list of what a CoT confirms (based on the common Uniform Trust Code list).
- Trust assets usually pass outside probate.
- A revocable trust switches from the settlor's SSN to its own EIN once the settlor dies.
- Routing: RSS for New Accounts questions, Deposit Servicing for CoT questions.

## Source

- `source/Performance_Based_Learning_Plan_CoT.docx`: the performance-based learning plan.
