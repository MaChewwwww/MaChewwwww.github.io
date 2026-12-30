---
name: job-application-email
description: >-
  Draft, review, revise, and optionally send concise OJT/internship or actual
  job application emails for John Mathew Parocha using the Gmail and Google
  Drive plugins. Use when the user asks to apply to a company, draft an OJT or
  internship application email, draft a job application email, attach their CV
  PDF and portfolio link, pull supporting OJT/job documents from Google Drive,
  or review and send an application draft.
---

# Job & OJT Application Email Skill

Create tailored, concise Gmail application drafts for **John Mathew Parocha**
for either an **OJT / Internship** or an **Actual Job** (junior, entry-level,
full-time, part-time, or contract) using the `gmail` and `gdrive` plugins.

Always read the `gmail` and `gdrive` plugin skills if you need setup,
authentication, permission grant, or command details beyond the workflow below.

---

## Non-Negotiable Rules

1. **Draft First, Never Auto-Send**: Always create a Gmail draft first. NEVER
   run `gmail mutate send`, `mutate send-with-attachment`, or
   `mutate send-draft` until the user has seen the full draft in chat and
   explicitly says yes to send/publish it.
2. **Keep It Concise (No Project Name-Dropping)**: Target **90 to 150 words**
   (2 to 3 short paragraphs). Do **NOT** list or explain individual projects
   (no PRISM, UHSE, SAGIP-SJ, Attendify, GFMIC, etc.) unless the user
   explicitly asks to mention one. Those details belong in the CV and portfolio.
3. **Always Attach CV PDF + Include Portfolio Link**:
   - Attach the canonical CV PDF from this repository:
     `public/John_Mathew_Parocha_CV.pdf`
   - Include the live portfolio link in the body:
     `https://machewportfolio.vercel.app/`
   - Explicitly invite the employer to check the **attached CV** and **portfolio
     website** for comprehensive details on projects, experience, and
     credentials.
4. **Always Show Draft in Chat & Ask**: Display the full draft verbatim in chat
   (account, recipients, subject, attachments, Draft ID, and full body) and ask
   whether to **publish/send**, **revise**, or **keep as draft**.
5. **No Fabricated Facts**: Never invent OJT hours, start dates, salary
   expectations, or work-setup restrictions unless the user provides them or
   they appear in the CV/portfolio. Ask the user if an employer requires extra
   info not present in the profile.
6. **Verify Sender Account First (`parocha.johnmathew23@gmail.com`)**:
   Because the user sometimes switches Google accounts in Gemini/Antigravity,
   ALWAYS verify that `parocha.johnmathew23@gmail.com` is connected (and has
   write access, not read-only) before running any `gmail` or `gdrive` command:
   - **Local IDE**: Call `list_plugin_accounts`.
   - **Cloud Remote VM (Linux)**: If `list_plugin_accounts` is unavailable,
     check the system `<plugins>` connected accounts list and verify with
     `gmail auth status` / `gmail readonly sendas` (and `gdrive auth status`
     when Drive is needed).
   Never silently draft or send from a different account. Always target
   `parocha.johnmathew23@gmail.com` via
   `AGY_ACCOUNT="parocha.johnmathew23@gmail.com"` (Linux/macOS bash — also
   exported via `~/.bashrc` in cloud remote VMs) or
   `$env:AGY_ACCOUNT = "parocha.johnmathew23@gmail.com"` (Windows PowerShell).
   Never run `gdrive mutate ...` (upload, update, share, delete) unless the
   user explicitly asks.

---

## Workflow

### Step 0: Verify Access to `parocha.johnmathew23@gmail.com`

Verify connected accounts BEFORE creating any draft or querying Drive (via
`list_plugin_accounts` in local IDE, or via the `<plugins>` system list plus
`gmail auth status` / `gmail readonly sendas` in cloud remote VMs):

1. **Check Gmail**:
   - Confirm `parocha.johnmathew23@gmail.com` is connected for `gmail` (and has
     `gmail.modify` write access, not read-only).
   - **If `parocha.johnmathew23@gmail.com` is connected**: Explicitly target it
     on every `gmail` command (`AGY_ACCOUNT="parocha.johnmathew23@gmail.com"`
     in bash or `$env:AGY_ACCOUNT = "parocha.johnmathew23@gmail.com"` in
     PowerShell), even if another account is currently set as default.
   - **If `parocha.johnmathew23@gmail.com` is NOT connected** (e.g., only a
     different Google account is signed in, or Gmail is disconnected):
     **STOP before calling `gmail mutate create-draft` or `send-draft`.**
     Tell the user which Gmail account(s) are currently connected (if any),
     note that `parocha.johnmathew23@gmail.com` is not accessible as the sender,
     and ask whether they want to:
     - Connect `parocha.johnmathew23@gmail.com` in the Plugins Manager (Gmail)
       and retry once connected, OR
     - Explicitly proceed using one of the currently connected accounts instead.
   - **If Gmail is connected read-only** (or a `mutate` command returns HTTP
     403 insufficient authentication scopes): Stop and ask the user to sign out
     of the Gmail plugin and reconnect `parocha.johnmathew23@gmail.com` with
     full access.
2. **Check Google Drive** (when Drive lookup is needed):
   - Confirm whether `parocha.johnmathew23@gmail.com` is connected for `gdrive`
     and target it with `AGY_ACCOUNT="parocha.johnmathew23@gmail.com"` (bash)
     or `$env:AGY_ACCOUNT = "parocha.johnmathew23@gmail.com"` (PowerShell).
   - If `parocha.johnmathew23@gmail.com` is not connected for `gdrive`, inform
     the user and rely on the local CV PDF unless they tell you which connected
     Drive account holds their supporting documents (or reconnect
     `parocha.johnmathew23@gmail.com`).

### Step 1: Identify Application Type & Employer Context

Extract from the user's message (and any attached text, URL, screenshot, or
Google Drive file):

- **Application Type**:
  - **OJT / Internship** (academic internship, OJT, student trainee)
  - **Actual Job** (junior/entry-level developer, full-time, part-time,
    freelance/contract role)
  - If ambiguous, ask the user before drafting.
- **Employer Details**:
  - Recipient email (`--to`, plus `--cc`/`--bcc` if specified)
  - Company / organization name and hiring contact name (if known; otherwise
    use `Hiring Team` or `<Company> Recruitment Team`)
  - Exact role / position title (and any required subject-line format from the
    posting)
  - Key skills, stack, or role requirements to mirror briefly
  - Optional user-provided constraints (e.g., remote/hybrid availability,
    required OJT hours, start date, or extra documents requested by the
    employer)

If the recipient email is missing, ask whether they want to provide it now or
save the draft with `--to ""` so they can fill it in later.

### Step 2: Load Portfolio, CV & Google Drive Context

1. **Applicant Context**:
   - Read [applicant-profile.md](./references/applicant-profile.md) for verified
     summary details, links, skills, and credentials.
   - Verify the canonical CV PDF exists in this repository at
     `public/John_Mathew_Parocha_CV.pdf` (in cloud remote VMs where the default
     working directory may be `/home/antigravity`, set `Cwd` to the repository
     root or use `$PORTFOLIO_REPO/public/John_Mathew_Parocha_CV.pdf`).
   - If the user says they recently updated their CV or portfolio, re-read
     `public/John_Mathew_Parocha_CV.pdf` and/or `src/data/profile.ts` and
     `src/data/credentials.ts` to stay current.
2. **Google Drive (`gdrive`) Integration** (use `readonly` commands targeting
   `parocha.johnmathew23@gmail.com` unless the user chose another connected
   account):
   - **Supporting OJT / Job Documents**: If the employer or user asks to include
     or check Drive documents (e.g., OJT Endorsement Letter, COR, Transcript of
     Records, MOA, certificates, cover letters, or videos), locate them and
     download/export into the conversation scratch folder:
     ```bash
     # Linux / macOS / Cloud Remote (bash)
     export AGY_ACCOUNT="parocha.johnmathew23@gmail.com"
     gdrive readonly search --name-contains "<keyword>"
     gdrive readonly download <FILE_ID> --out "<SCRATCH_DIR>/<filename>.pdf"
     gdrive readonly export <FILE_ID> "<SCRATCH_DIR>/<filename>.pdf" --format pdf
     ```
     ```powershell
     # Windows PC (PowerShell)
     $env:AGY_ACCOUNT = "parocha.johnmathew23@gmail.com"
     gdrive readonly search --name-contains "<keyword>"
     gdrive readonly download <FILE_ID> --out "<SCRATCH_DIR>\<filename>.pdf"
     gdrive readonly export <FILE_ID> "<SCRATCH_DIR>\<filename>.pdf" --format pdf
     ```
   - **Employer / Job Posting Context on Drive**: If the user shares a Drive URL
     or folder with job descriptions, requirements, or an employer list, inspect
     it via `gdrive readonly ls`, `gdrive readonly info`, or `gdrive readonly export`
     (`--format md` or `--format csv`).
   - **CV Fallback**: If `public/John_Mathew_Parocha_CV.pdf` is missing locally,
     search Drive (e.g., the `Portfolio` folder `1elWJL0WfeWzw942MCQU9a12ZZ4nN-ufp`
     or `gdrive readonly search --name-contains "Parocha"`) and download the
     latest CV PDF into `<SCRATCH_DIR>` before attaching.
   - **Rate-Limit Resilience**: If `gdrive` returns a `403 RATE_LIMIT_EXCEEDED`
     error and Drive files are not strictly required for this specific draft,
     report it briefly and proceed using the local CV PDF. If a Drive document
     IS required by the employer, retry once after a short pause or ask the user
     for a local copy.

### Step 3: Compose the Concise Email

Read [email-templates.md](./references/email-templates.md) and tailor the draft:

- **Subject Line**: Follow the employer's exact requested format if given;
  otherwise use a clean pattern:
  - OJT: `Application for <Role> (OJT) - John Mathew Parocha` (or `Internship Application: <Role> - John Mathew Parocha`)
  - Actual Job: `Application for <Role> - John Mathew Parocha`
- **Paragraph 1 (Opening & Positioning, 2 sentences)**:
  - State the exact role and company.
  - Frame John Mathew appropriately for the application type (OJT: 4th-year BSIT
    student at PUP Quezon City, consistent President's and Dean's Lister; Actual
    Job: Aspiring Software Engineer / 4th-year BSIT student at PUPQC with
    production full-stack, backend, and DevOps experience since 2023).
- **Paragraph 2 (High-Level Fit, 1 to 2 sentences)**:
  - Mirror only the relevant tech stack, engineering domains, and relevant
    certifications/strengths matching the employer's role.
  - Keep it high-level — **no individual project summaries or project names**.
  - Add any user-specified note (such as work setup or OJT schedule) only if
    relevant or explicitly requested.
- **Paragraph 3 (CV + Portfolio Pointer & Closing, 1 to 2 sentences)**:
  - Explicitly state that the CV is attached (plus any extra attached Drive
    docs) and direct the reader to the **attached CV** or **portfolio website**
    (`https://machewportfolio.vercel.app/`) for comprehensive details of projects
    and experience.
  - Thank them concisely.
- **Links & Signature**:
  - Portfolio: `https://machewportfolio.vercel.app/`
  - Optional: GitHub (`https://github.com/MaChewwwww`) and LinkedIn
    (`https://www.linkedin.com/in/john-mathew-parocha-1b78b22b7/`)
  - Signature: `John Mathew Parocha`, `+63 994 756 1810`,
    `parocha.johnmathew23@gmail.com`

### Step 4: Create the Gmail Draft (Cross-Platform Safe)

1. Write the Markdown email body to a UTF-8 file in the conversation scratch
   directory (e.g., `<ARTIFACT_DIR>/scratch/application_draft.md`) using
   `write_to_file` / `write_file` (never PowerShell redirection, which may
   write UTF-16).
2. On Windows PowerShell, ensure `--subject` has no `"` characters, doubles any
   `%` as `%%`, and avoids bare `&`, `|`, `<`, or `>` without surrounding
   spaces.
3. Run `gmail mutate create-draft` from the repository root (or using
   `$PORTFOLIO_REPO` in cloud remote VMs) targeting the verified sender account
   (`parocha.johnmathew23@gmail.com` unless the user explicitly chose another
   connected account) with `--md`, `--body-file`, and `--file` for the CV PDF
   (repeat `--file` for any extra Drive-downloaded attachments):
   ```bash
   # Linux / macOS / Cloud Remote (bash)
   AGY_ACCOUNT="parocha.johnmathew23@gmail.com" gmail mutate create-draft \
     --to "hr@example.com" \
     --subject "Application for <Role> - John Mathew Parocha" \
     --md \
     --body-file "<ARTIFACT_DIR>/scratch/application_draft.md" \
     --file "${PORTFOLIO_REPO:-.}/public/John_Mathew_Parocha_CV.pdf"
   ```
   ```powershell
   # Windows PC (PowerShell)
   $env:AGY_ACCOUNT = "parocha.johnmathew23@gmail.com"
   gmail mutate create-draft `
     --to "hr@example.com" `
     --subject "Application for <Role> - John Mathew Parocha" `
     --md `
     --body-file "<ARTIFACT_DIR>\scratch\application_draft.md" `
     --file "public\John_Mathew_Parocha_CV.pdf"
   ```
4. Capture the returned `DRAFT_ID`. Optionally run
   `gmail readonly get-draft <DRAFT_ID>` (with the same `AGY_ACCOUNT`) to
   confirm subject, recipient, and attachments are intact.

### Step 5: Show Full Draft in Chat & Ask for Approval

Present the saved draft clearly in chat before taking any send action:

```markdown
### Gmail Draft Ready for Review

- **Type**: OJT / Internship (or Actual Job)
- **Account**: parocha.johnmathew23@gmail.com
- **To**: <recipient>
- **CC / BCC**: <if any, otherwise omit>
- **Subject**: <subject>
- **Attachments**: `John_Mathew_Parocha_CV.pdf` (+ any extra Drive files)
- **Draft ID**: `<DRAFT_ID>`

---

<Exact email body verbatim>

---

Would you like me to **send/publish** this draft now, **revise** anything first,
or **leave it saved as a draft** in Gmail?
```

For multiple employers in one turn, create one draft per employer, show every
draft with its Draft ID, and ask which draft(s) to send or revise.

### Step 6: Execute the User's Decision

- **Send / Publish** (only after explicit confirmation like "yes", "send it",
  "publish", or "go ahead"):
  ```bash
  # Linux / macOS / Cloud Remote (bash)
  AGY_ACCOUNT="parocha.johnmathew23@gmail.com" gmail mutate send-draft <DRAFT_ID>
  ```
  ```powershell
  # Windows PC (PowerShell)
  $env:AGY_ACCOUNT = "parocha.johnmathew23@gmail.com"
  gmail mutate send-draft <DRAFT_ID>
  ```
  Confirm in chat that the email was sent, listing sender account, recipient,
  subject, and attachments.
- **Revise**:
  1. Update `<ARTIFACT_DIR>/scratch/application_draft.md` via `write_to_file` /
     `write_file`.
  2. Update the existing draft via `gmail mutate update-draft`, **always
     re-passing `AGY_ACCOUNT`, `--to`, `--subject`, `--md`, `--body-file`,
     and EVERY `--file` attachment** so attachments are guaranteed preserved:
     ```bash
     # Linux / macOS / Cloud Remote (bash)
     AGY_ACCOUNT="parocha.johnmathew23@gmail.com" gmail mutate update-draft <DRAFT_ID> \
       --to "hr@example.com" \
       --subject "<updated subject>" \
       --md \
       --body-file "<ARTIFACT_DIR>/scratch/application_draft.md" \
       --file "${PORTFOLIO_REPO:-.}/public/John_Mathew_Parocha_CV.pdf"
     ```
     ```powershell
     # Windows PC (PowerShell)
     $env:AGY_ACCOUNT = "parocha.johnmathew23@gmail.com"
     gmail mutate update-draft <DRAFT_ID> `
       --to "hr@example.com" `
       --subject "<updated subject>" `
       --md `
       --body-file "<ARTIFACT_DIR>\scratch\application_draft.md" `
       --file "public\John_Mathew_Parocha_CV.pdf"
     ```
  3. Verify with `gmail readonly get-draft <DRAFT_ID>` if attachments or headers
     changed.
  4. Show the full updated draft verbatim in chat and ask again whether to send,
     revise further, or keep as draft.
- **Keep as Draft / Hold**: Leave the draft untouched in Gmail. Never call
  `gmail mutate delete-draft` unless the user explicitly asks to delete it.
