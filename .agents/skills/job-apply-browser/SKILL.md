---
name: job-apply-browser
description: >-
  Navigate to a user-provided job posting or application form link using
  Antigravity's built-in browser subagent (computer use), fill out the OJT or
  actual job application using John Mathew Parocha's CV and portfolio context,
  upload his CV PDF, present a full pre-submit review in chat, and submit only
  after explicit user confirmation. Use when the user shares a job URL or
  application link and asks to apply, fill out an online application form, or
  upload their CV on a careers portal.
---

# Job & OJT Auto-Apply Skill (Browser Computer Use)

Open a user-provided job posting or application form link in Antigravity's
built-in `browser` subagent, accurately fill out the application for **John
Mathew Parocha** (tailored to **OJT / Internship** or **Actual Job**), upload
`public/John_Mathew_Parocha_CV.pdf`, review every filled field in chat, and
click **Submit** ONLY after the user explicitly confirms.

---

## Non-Negotiable Rules

1. **Fill First, NEVER Submit Without Explicit Approval**:
   - Complete the form up to the final Submit / Send Application button and
     **STOP before submitting**.
   - Show every filled field, screening answer, and uploaded file name verbatim
     in chat and ask the user whether to **submit now**, **revise any field**,
     or **cancel**.
   - Click the final Submit button ONLY after the user says yes.
2. **Stage Upload Files in `browser_sandbox/uploads/` Every Upload Turn**:
   - The `browser` subagent is sandboxed and cannot read arbitrary workspace
     paths. Always copy `public/John_Mathew_Parocha_CV.pdf` to
     `<ARTIFACT_DIR>/browser_sandbox/uploads/John_Mathew_Parocha_CV.pdf` and
     pass the bare filename `John_Mathew_Parocha_CV.pdf` for `setInputFiles` /
     `fileChooser.setFiles`.
   - **Important**: `browser_sandbox/uploads/` is wiped automatically on
     cross-domain navigation AND whenever a browser subagent turn exits. Always
     re-stage upload files right before any follow-up `send_message` turn that
     needs to upload a file!
3. **Never Bypass Logins, 2FA, or CAPTCHAs**:
   - If the site requires sign-in (LinkedIn, JobStreet, Kalibrr, Indeed,
     Workday, Google Forms account sign-in), 2FA, or a CAPTCHA / anti-bot
     challenge, **pause immediately**:
     - **Local desktop IDE**: Ask the user to complete sign-in or verification
       directly in the visible browser pane, then re-stage upload files and
       resume the SAME subagent via `send_message`.
     - **Cloud remote conversation**: The remote browser preview is view-only
       (no interactive user takeover). Do NOT ask the user to sign in or solve
       CAPTCHAs in the browser pane. Report the login or bot-check wall clearly,
       offer to switch to `job-application-email` if an employer email or public
       alternate application link is available, or advise completing login-gated
       portals in a local desktop session.
   - Never pass passwords, OTPs, or secrets into subagent prompts.
   - Never solve, click through, or circumvent CAPTCHAs.
4. **Zero Fabricated Answers**:
   - Populate fields strictly from verified facts in
     [application-field-map.md](./references/application-field-map.md),
     `public/John_Mathew_Parocha_CV.pdf`, `src/data/profile.ts`, and
     `src/data/credentials.ts`.
   - NEVER invent expected salary/allowance, exact required OJT hours, earliest
     start date, relocation answers, government IDs, reference contacts, or
     missing answers. Pause and ask the user in chat, then resume the SAME
     subagent via `send_message`.
5. **Concise Short-Answer / Cover Note Style**:
   - For open-ended summary, cover note, or "Why do you want to join?" fields:
     keep responses crisp (2 to 4 sentences), tailored to **OJT / Internship**
     vs **Actual Job**, mirroring the employer's stack at a high level WITHOUT
     listing individual projects (unless the question specifically asks about a
     project), and direct reviewers to the uploaded CV and portfolio website
     (`https://machewportfolio.vercel.app/`) for comprehensive details.
6. **Verify `parocha.johnmathew23@gmail.com` Before Using Google Drive**:
   - If the form requires extra supporting documents stored in Google Drive
     (e.g., OJT Endorsement Letter, COR, Transcript of Records, MOA,
     certificates), confirm `parocha.johnmathew23@gmail.com` is connected first
     (via `list_plugin_accounts` in local IDE, or via `<plugins>` + `gdrive
     auth status` in cloud remote VMs) and target it with
     `AGY_ACCOUNT="parocha.johnmathew23@gmail.com"` (bash) or
     `$env:AGY_ACCOUNT = "parocha.johnmathew23@gmail.com"` (PowerShell). Stop
     and ask if a different Google account is signed in. Download/export the
     file directly into
     `<ARTIFACT_DIR>/browser_sandbox/uploads/<single-segment-filename>`.
   - For formal ID/profile photo fields, use `public/Formal_Picture.png` or
     `public/Formal_Picture_BG.png` staged into `browser_sandbox/uploads/`.
7. **Verify Against `BROWSER_HOST_FACTS`**:
   - Always check the host-sent `BROWSER_HOST_FACTS` message before presenting
     visited pages, filled-form states, screenshots, or submission confirmations
     as verified.

---

## Workflow

### Step 1: Prepare Context & Stage the CV PDF

1. Record the user's exact target URL verbatim and any extra user instructions
   (preferred track, work setup note, OJT hours, start date, salary expectation,
   or specific role if the URL is a multi-role careers page).
2. Read [application-field-map.md](./references/application-field-map.md). If
   the user recently updated their CV or portfolio, also re-read
   `public/John_Mathew_Parocha_CV.pdf` and `src/data/profile.ts`.
3. Stage the CV PDF into the browser upload sandbox from the repository root
   (or `$PORTFOLIO_REPO` in cloud remote VMs):
   ```bash
   # Linux / macOS / Cloud Remote (bash)
   uploads_dir="<ARTIFACT_DIR>/browser_sandbox/uploads"
   mkdir -p "$uploads_dir"
   cp -f "${PORTFOLIO_REPO:-.}/public/John_Mathew_Parocha_CV.pdf" "$uploads_dir/John_Mathew_Parocha_CV.pdf"
   ```
   ```powershell
   # Windows PC (PowerShell)
   $uploadsDir = "<ARTIFACT_DIR>\browser_sandbox\uploads"
   New-Item -ItemType Directory -Force -Path $uploadsDir | Out-Null
   Copy-Item -Force "public\John_Mathew_Parocha_CV.pdf" "$uploadsDir\John_Mathew_Parocha_CV.pdf"
   ```
   *(If the user already asked to attach extra local or Drive documents, verify
   `parocha.johnmathew23@gmail.com` is connected first, then download/copy them
   into `browser_sandbox/uploads/` with clean single-segment filenames too.)*

### Step 2: Launch `browser` Subagent to Navigate & Fill Up to Review

Invoke `invoke_subagent` with:
- `TypeName: "browser"`
- `Model: "flash"` (unless the user asked for another model)
- Task-specific `Role` (e.g., `"Careers Portal Application Filler"`)
- A detailed prompt including:
  1. Exact target URL verbatim.
  2. Verified applicant field values from `application-field-map.md` (name,
     email `parocha.johnmathew23@gmail.com`, phone `+63 994 756 1810`, location
     Montalban, Rizal, Philippines, portfolio `https://machewportfolio.vercel.app/`,
     GitHub `https://github.com/MaChewwwww`, LinkedIn
     `https://www.linkedin.com/in/john-mathew-parocha-1b78b22b7/`, education,
     current role, and any user-provided answers).
  3. Bare staged CV filename: `John_Mathew_Parocha_CV.pdf` (plus any extra
     staged filenames).
  4. Step-by-step instructions for the browser subagent:
     - Navigate to the exact URL and inspect the job title, company, track
       (OJT/Internship vs Actual Job), and application flow.
     - **If the posting only accepts applications via email** (no online form):
       stop and return the employer email address, subject requirements, and
       posting details so the parent can switch to `job-application-email`.
     - **If clicking Apply navigates to a different domain** (e.g., LinkedIn ->
       Greenhouse, Lever, Workday, Google Forms) and a file upload is needed:
       stop once the form loads and list the new URL + all form fields so the
       parent can re-stage `John_Mathew_Parocha_CV.pdf` into
       `browser_sandbox/uploads/` (because cross-domain navigation wipes
       `uploads/`).
     - **If login, 2FA, or CAPTCHA appears**: stop immediately and report the
       exact gate (login wall, 2FA, or verification check) and whether an
       alternate public apply link or employer email is visible on the page.
     - Fill all known standard fields and concise open-ended fields (2 to 4
       sentences, no project name-dropping unless explicitly asked by the form,
       pointing to the attached CV and `https://machewportfolio.vercel.app/`).
     - Upload `John_Mathew_Parocha_CV.pdf` via file input / file chooser when on
       the target form domain, and verify the filename appears on screen.
     - If any **required** screening question is unknown (salary, OJT hours,
       start date, relocation, custom essay, extra document), leave it blank,
       list the exact question text and available choices, and pause for the
       user.
     - **HARD STOP BEFORE SUBMIT**: Do NOT click the final Submit / Send
       Application button! Return a full list of every filled field, dropdown
       selection, radio/checkbox state, uploaded file name shown on page, and
       the exact label of the final Submit button waiting to be clicked.

Stop calling tools and wait for the browser subagent to finish.

### Step 3: Handle Pauses (Login, CAPTCHA, Cross-Domain Upload, Missing Fields)

- **Email-only posting**: Inform the user and offer to draft the email with the
  `job-application-email` skill.
- **Cross-domain redirect**: Re-run the staging copy command (`cp -f` in bash
  or `Copy-Item` in PowerShell) into
  `<ARTIFACT_DIR>/browser_sandbox/uploads/John_Mathew_Parocha_CV.pdf`, then
  call `send_message` on the SAME `conversationId` to upload the CV and finish
  filling up to the pre-submit review.
- **Login / CAPTCHA**:
  - **Local desktop IDE**: Ask the user in plain language to complete sign-in
    or verification in the browser pane. When they say they're done, re-stage
    `John_Mathew_Parocha_CV.pdf` (and any extra files) into
    `browser_sandbox/uploads/` and call `send_message` on the SAME
    `conversationId` to continue.
  - **Cloud remote conversation**: Explain clearly that interactive browser
    sign-in and CAPTCHA completion are not available in remote conversations.
    Offer to switch to `job-application-email` if an employer email exists, use
    a public external application URL if available, or complete the portal in a
    local desktop session.
- **Missing required questions or extra documents**: Present the exact unanswered
  questions (and options) to the user in chat. Once they reply (and after
  staging any requested Drive/local files into `browser_sandbox/uploads/`),
  call `send_message` on the SAME `conversationId` to fill those answers, verify
  uploads, and pause right before Submit.

### Step 4: Present Pre-Submit Review in Chat & Ask for Approval

Verify the subagent's report against `BROWSER_HOST_FACTS`, then display a clear
summary in chat:

```markdown
### Application Ready for Final Review (Not Submitted Yet)

- **Company & Role**: <Company> - <Role>
- **Detected Track**: OJT / Internship (or Actual Job)
- **Portal URL**: <verified URL>
- **Uploaded File(s)**: `John_Mathew_Parocha_CV.pdf` (+ any extra docs)

#### Filled Fields & Screening Answers
- **Full Name**: John Mathew Parocha
- **Email**: parocha.johnmathew23@gmail.com
- **Phone**: +63 994 756 1810
- **Portfolio / Website**: https://machewportfolio.vercel.app/
- **GitHub / LinkedIn**: ...
- **<Other fields / screening questions>**: <exact values filled>
- **Cover Note / Summary** *(if applicable)*:
  > <verbatim text filled>

---

The form is filled and paused right before clicking **<Submit button label>**.
Would you like me to **submit** this application now, **edit** any field first,
or **cancel** without submitting?
```

### Step 5: Execute User Decision on the Open Tab

- **Submit** (only after explicit confirmation like "yes", "submit it", "send",
  or "go ahead"):
  - Call `send_message` on the SAME `conversationId` instructing the browser
    subagent to click the final Submit button, wait for the confirmation state
    or page, capture any confirmation message / reference ID, and stop
    immediately if any validation error or post-submit CAPTCHA appears.
  - Verify the outcome against `BROWSER_HOST_FACTS` and report confirmation in
    chat.
- **Edit / Revise**:
  - Re-stage `John_Mathew_Parocha_CV.pdf` (if an upload field needs re-uploading)
    and call `send_message` on the SAME `conversationId` to update the requested
    field(s) and pause before Submit again. Show the updated review in chat.
- **Cancel**:
  - Do not click Submit. Confirm in chat that the application was NOT submitted.
  - Leave the idle `browser` subagent alone (it costs zero tokens while idle);
    use a fresh `invoke_subagent` call for any unrelated future job link.
