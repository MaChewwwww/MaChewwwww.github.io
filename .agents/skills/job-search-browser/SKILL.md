---
name: job-search-browser
description: >-
  Search and shortlist OJT/internship or actual software engineering job
  openings across multiple job platforms using Antigravity's built-in browser
  subagent (computer use) for John Mathew Parocha. Use when the user asks to
  search for jobs or OJT/internships on job boards (LinkedIn, JobStreet, Indeed,
  Kalibrr, OnlineJobs.ph, Wellfound, Prosple, Bossjob, company career sites),
  discover matching tech roles, or build a shortlist of opportunities to apply
  to.
---

# Job & OJT Search Skill (Browser Computer Use)

Search live job platforms using Antigravity's built-in `browser` subagent to
find matching **OJT / Internship** or **Actual Job** openings for **John Mathew
Parocha**, then present a clean, verified shortlist ready to hand off to
`job-apply-browser` (web forms/portals) or `job-application-email` (email-based
applications).

---

## Non-Negotiable Rules

1. **Use Built-In `browser` Subagent (Computer Use)**: Always delegate live
   browsing, searching, filtering, scrolling, and reading JS-rendered job boards
   to `invoke_subagent` with `TypeName: "browser"` and `Model: "flash"` (unless
   the user explicitly requests another model). Never use `curl`, `wget`, or
   scraping scripts to bypass job sites.
2. **Never Bypass Logins, Paywalls, or CAPTCHAs**:
   - If a platform requires sign-in, 2FA, or shows a CAPTCHA / anti-bot check,
     STOP on that site:
     - **Local desktop IDE**: Tell the user in plain language so they can sign
       in or complete verification in the visible browser pane, then resume the
       same subagent via `send_message` (or skip that platform if they prefer).
     - **Cloud remote conversation**: The remote browser preview is view-only
       (no interactive user takeover). Do NOT ask the user to sign in or solve
       CAPTCHAs in the browser pane. Skip the gated site, report clearly which
       platform required login or verification (so the user can check it in a
       local desktop session if needed), and return verified results from the
       public platforms that succeeded.
   - Never pass passwords, secrets, or credentials to the browser subagent.
3. **Verify Every Result Against `BROWSER_HOST_FACTS`**:
   - Only present real postings observed in the browser during the current run.
   - Cross-check visited sites and outcomes against the host-sent
     `BROWSER_HOST_FACTS` message; never guess unvisited pages or invent URLs,
     requirements, or salaries.
4. **Match John Mathew's Verified Profile & Track**:
   - Distinguish **OJT / Internship** vs **Actual Job** (Junior / Entry-Level /
     Full-Time / Part-Time / Contract). Ask if unclear.
   - Align search keywords and match scoring with `public/John_Mathew_Parocha_CV.pdf`,
     `src/data/profile.ts`, and
     [applicant-profile.md](../job-application-email/references/applicant-profile.md).
5. **Search & Shortlist Only (No Auto-Apply Here)**: Never submit an application
   from this skill. Present the shortlist first and wait for the user to choose
   which listing(s) to apply to.
6. **Account Check Before Any Optional Drive/Sheets Export**: If the user asks
   to log or export the shortlist to Google Drive or Google Sheets, first
   confirm `parocha.johnmathew23@gmail.com` is connected (via
   `list_plugin_accounts` in local IDE, or via `<plugins>` + `gdrive auth
   status` in cloud remote VMs) and target it with
   `AGY_ACCOUNT="parocha.johnmathew23@gmail.com"` (bash) or
   `$env:AGY_ACCOUNT = "parocha.johnmathew23@gmail.com"` (PowerShell). Stop and
   ask before writing to any other Google account.

---

## Workflow

### Step 1: Confirm Search Scope

Determine from the user's prompt (asking concisely only if critical parameters
are missing):

- **Application Track**:
  - **OJT / Internship** (student trainee, IT/software intern, OJT)
  - **Actual Job** (Junior Software Engineer, Entry-Level Backend/Full-Stack
    Developer, DevOps, QA Automation, AI/Automation Developer)
- **Target Platforms**: Use the platforms the user named, or pick 2 to 4 strong
  defaults from [platforms-and-queries.md](./references/platforms-and-queries.md)
  (for example: JobStreet PH, Indeed PH, Kalibrr, LinkedIn Jobs, or Prosple PH
  for OJT; Wellfound / OnlineJobs.ph for remote/startup jobs). In **cloud
  remote conversations**, prioritize public-browsing platforms (`JobStreet PH`,
  `Prosple PH`, `Kalibrr`, `OnlineJobs.ph`, `Bossjob PH`, public company career
  sites) over login-required platforms (`Wellfound`, auth-walled `LinkedIn`).
- **Filters**:
  - Work setup & location (default from portfolio: Philippines — Remote or
    Hybrid, Metro Manila / Quezon City / Rizal; adjust if the user requests
    on-site or global remote)
  - Recency (prefer postings within the last 7 to 14 days when filterable)
  - Stack focus (default: Python / FastAPI / Django, TypeScript / Next.js /
    React, Laravel / PHP, PostgreSQL / MySQL, Docker / CI-CD, QA Automation,
    AI / Automation)

### Step 2: Run Browser Search Subagent(s)

Read [platforms-and-queries.md](./references/platforms-and-queries.md) for
platform URLs, query combinations, and login/anti-bot notes.

- Launch one `browser` subagent per platform (in parallel when searching 2 to 4
  platforms), using:
  - `TypeName: "browser"`
  - `Model: "flash"`
  - Distinct `Role` per platform (e.g., `"JobStreet PH Researcher"`,
    `"Indeed PH Researcher"`, `"Kalibrr Researcher"`, `"LinkedIn Job Researcher"`)
- Give each subagent a tight, explicit prompt containing:
  1. Target platform URL, exact search query, and filters (track, remote/hybrid,
     location, recency).
  2. Concise applicant fit criteria (4th-year BSIT student at PUPQC, strong
     backend/full-stack/DevOps/QA/AI foundation; exclude senior roles requiring
     3+ years full-time experience).
  3. Exact structured fields to extract for the top **3 to 5 best-fit active
     openings** on that platform:
     - **Role Title**
     - **Company**
     - **Track** (`OJT / Internship` or `Actual Job`)
     - **Work Setup & Location** (Remote / Hybrid / On-site + city/country)
     - **Posted Date / Recency**
     - **Matching Stack / Requirements** (1 short phrase)
     - **Apply Method**: `Portal Form`, `External Link`, or `Email (<address>)`
     - **Direct Posting URL** (copied verbatim from the browser address bar or
       listing link)
     - **Notable Constraints** (e.g., allowance/salary if listed, required OJT
       hours, on-site days, deadline)
  4. Clear stop rules: inspect up to ~10 to 15 candidate cards, open the top
     matches to confirm they are still accepting applications and capture exact
     URLs/apply methods, and **pause immediately** if gated by login or CAPTCHA.
- Stop calling tools and wait for the browser subagent(s) to report back.

### Step 3: Handle Login or Verification Pauses

- If a subagent pauses due to sign-in or CAPTCHA:
  - **Local desktop IDE**: Inform the user in plain language which site needs
    sign-in or human verification in the browser pane. Once completed, resume
    that exact subagent via `send_message` using its `conversationId`, or skip
    that site if the user prefers.
  - **Cloud remote conversation**: Do NOT ask the user to sign in or solve
    CAPTCHAs in the browser pane (the remote preview is view-only). Skip that
    platform, summarize verified results from the public platforms that
    succeeded, and note which gated platform(s) can be checked in a local
    desktop session.
- Leave completed or paused `browser` subagents idle (do not kill them unless
  asked); only reuse a subagent via `send_message` for close follow-ups on the
  same platform search.

### Step 4: Deduplicate, Verify & Present Shortlist

1. Check each subagent's report against `BROWSER_HOST_FACTS` to confirm visited
   origins and verify no blocked/unvisited sites are presented as verified.
2. Remove duplicates across platforms, expired postings, and clear mismatches
   (e.g., Senior/Lead roles requiring >= 3 years full-time corporate experience,
   or non-engineering roles).
3. Rank remaining matches by relevance (stack match, work-setup alignment,
   freshness, and clear apply path) and present a crisp Markdown table in chat:

```markdown
### Job / OJT Search Shortlist

| # | Role & Company | Track | Setup / Location | Fit Highlights | Apply Method & Link |
| - | -------------- | ----- | ---------------- | -------------- | ------------------- |
| 1 | ...            | ...   | ...              | ...            | [View Posting](...) |
```

4. Include a brief note on any platform that was blocked, needed login, or
   returned no fresh matches.
5. Offer clear next actions:
   - For **Portal Form / External Link** listings -> offer to apply via the
     `job-apply-browser` skill using the selected link(s).
   - For **Email** listings -> offer to draft a concise application email via
     the `job-application-email` skill.
   - Ask which listing number(s) the user wants to act on, or whether to refine
     keywords/platforms and search again.
