# Instructional design workspace

## Repository layout

Each project gets its own folder. A project can contain several courses.

```
projects/
  <client>-<project-name>/        e.g. hawaiiusa-certification-of-trust
    README.md                     project brief: goal, audience, intake decisions, course list with test links, open items
    source/                       the client's source material (learning plans, SME docs)
    courses/
      <course-name>/index.html    one folder per course; single-file HTML eCourses use index.html
```

- When a new project starts, create its folder and README before you build anything.
- When you add a course to an existing project, add a folder under `courses/` and a row in the project README.
- Use lowercase, hyphenated folder names.

## Workflow

- Before you design anything, propose intake options (audience, objectives, scope, tone) and wait for confirmation.
- After each build, publish the course as a **private artifact page** so the user can test it quickly. Keep the same artifact across revisions, and record its link in the project README.
- Check the layout at 1366×768, 1920×1080 and 2560×1440, plus a phone width.
- **Sending to Parta for development (HTML kept as is):**
  1. Create a COURSE project (named "<Course> (HTML version)") in the client's company.
  2. Assign the client branding **without** Parta course buttons (for HawaiiUSA: "HawaiiUSA brand without Course Buttons"), because the HTML has its own navigation. Move the project to the In-Progress folder.
  3. Upload the HTML to the project library (S3 multipart).
  4. Add one landing section with one view block whose `embedded/0` slot is `{sourceType:"link", url:<file URL>}`.
  5. Record the project link and IDs in the project README.
- Published pages can't use `window.print`, `alert`, `confirm` or remote images. Use in-page alternatives and embed images as data URIs.

## Design defaults

- Use Merrill's First Principles: problem-centered, then activation, demonstration, application and integration.
- Follow the UDL guidelines and the Laws of UX. Meet WCAG 2.2 AA: keyboard access, focus management, live-region feedback, and 44px tap targets.
- Voice: present tense, active voice, conversational.
- Scenarios align to the objectives. Distractors are plausible mistakes. Each option gets its own explanatory feedback.
- When a client has brand settings in the Parta workspace (Instructional_Designer MCP), pull the branding from there.
