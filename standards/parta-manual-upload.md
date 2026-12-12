# Uploading a course to Parta by hand

Use this guide when the Parta connection has hit its monthly call limit, or when you'd rather upload a course yourself. Claude sends you the file; you upload it in the Parta editor. Parta's menu labels may differ slightly from the names used here.

## 1. Get the file from Claude

- **For gold review:** Claude sends the course's `index.html`, renamed after the course, for example `trust-account-opening-gold.html`. It's the same file as `projects/<project>/courses/<course>/index.html` in this repository.
- **For the LMS (final production):** Claude sends a zip that holds only `index.html`. If you make the zip yourself:
  - **Mac:** right-click `index.html` and choose **Compress**.
  - **Windows:** right-click `index.html` and choose **Send to → Compressed (zipped) folder**.

  Zip the file itself, not the folder around it: `index.html` must sit at the top level of the zip, and the file name inside it must stay `index.html`.

## 2. Update a course that's already in Parta

Use this for a revision, such as a fix after gold review.

1. Open the course's "(HTML version)" project. For HawaiiUSA projects, look in the **In-Progress** folder.
2. Open the project's file library and upload the new file.
3. Copy the new file's link from the library.
4. Open the only page and select its one block. Then select the embed inside it.
5. Point the embed at the new file in the **Embedded code** panel:
   - **Gold review:** **Type** Link, the new file's link, **Completion Tracking** No tracking.
   - **LMS:** **Type** Archive, the new zip (use **Replace** to swap the file), **Path to HTML** `index.html`, **Completion Tracking** On completion. With No tracking, the course runs but never reports completion to the LMS.
6. Preview the page. Check that:
   - the course fills the window, with no Parta buttons or white bands around it;
   - the course's own header, Back and Next work.

   A zip embed shows only in the SCORM export, not in Parta's preview. For the LMS, check it in the export instead (step 4 below).
7. Delete the old file from the library so nobody links to it by mistake.

## 3. Start a new course in Parta

The full-screen layout can't be set up in Parta's normal editor (Claude sets it with Block Builder). The easy way to get it is to copy a course that already has it.

1. Duplicate an existing HTML-version project, for example "Trust Account Opening (HTML version)". The copy keeps:
   - the "Blank for HTML Creations" branding, which has no Parta buttons or padding;
   - the one page whose block fills the screen.
2. Rename the copy "<Course name> (HTML version)" and move it to the **In-Progress** folder.
3. Delete the copied course file from its library.
4. Follow section 2 to upload the new file and point the embed at it.

## 4. Package for the LMS (only when the client is ready)

1. Follow section 2 with the zip: **Type** Archive, **Path to HTML** `index.html`, **Completion Tracking** On completion.
2. Export the project as SCORM with the client's LMS settings. For HawaiiUSA (Cornerstone), use:
   - SCORM 2004 3rd Edition;
   - track by course completion;
   - 100% threshold;
   - Passed / Incomplete.
3. Download the export and send it to Claude. Claude runs the mock-LMS test (`tools/scorm-mock-lms/run.js`). The test must show **incomplete** until the learner selects **Finish course**, then **completed / passed**.

## 5. Tell Claude what you did

Send Claude the project link and the uploaded file names, so the project README stays current. When the call limit resets, Claude can also clean up any leftover files.
