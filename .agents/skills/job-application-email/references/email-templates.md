# Email Draft Patterns & Checklist

Keep every draft crisp, natural, and scannable (**90 to 150 words**, 2 to 3
short paragraphs). Adapt tone and framing to the application type and employer.

---

## Pattern A: OJT / Internship Application

Use when applying for an academic internship, OJT program, or student trainee
role.

**Suggested Subject**:
`Application for <Role Title> (OJT) - John Mathew Parocha`
*(Or follow the employer's exact requested subject format.)*

**Body Structure**:

```markdown
Dear <Contact Name or Hiring Team>,

I am writing to apply for the <Role Title> (OJT / Internship) opportunity at <Company Name>. I am a fourth-year BS Information Technology student at PUP Quezon City and a consistent President's and Dean's Lister, with hands-on experience building and deploying production web applications and backend systems.

My technical background includes <3 to 6 relevant technologies/practices tailored to the employer>, along with collaborative development, testing, and DevOps workflows. I am eager to learn from your team, contribute reliably to ongoing engineering work, and grow through your internship program.

For comprehensive details on my projects, experience, and credentials, please refer to my attached CV or visit my portfolio website at https://machewportfolio.vercel.app/. Thank you for your time and consideration.

Best regards,
John Mathew Parocha
+63 994 756 1810
parocha.johnmathew23@gmail.com
Portfolio: https://machewportfolio.vercel.app/
GitHub: https://github.com/MaChewwwww
LinkedIn: https://www.linkedin.com/in/john-mathew-parocha-1b78b22b7/
```

*(If the user specifies work setup preferences like remote/hybrid availability,
OJT hour requirements, or extra attached Drive documents such as an Endorsement
Letter or COR, add a single concise sentence mentioning it.)*

---

## Pattern B: Actual Job Application (Junior / Full-Time / Part-Time / Contract)

Use when applying for an actual employment role (e.g., Junior Software
Developer, Backend Developer, Full-Stack Developer, DevOps/QA Engineer).

**Suggested Subject**:
`Application for <Role Title> - John Mathew Parocha`
*(Or follow the employer's exact requested subject format.)*

**Body Structure**:

```markdown
Dear <Contact Name or Company Recruitment Team>,

I am applying for the <Role Title> role at <Company Name>. I am an aspiring software engineer and fourth-year BS Information Technology student at PUP Quezon City (consistent President's and Dean's Lister), with hands-on experience shipping production software across freelance engagements and campus R&D leadership since 2023.

My core focus covers <relevant backend/full-stack/DevOps/AI/QA skills matching the job description>, with an emphasis on clean system architecture, reliable CI/CD deployments, and maintainable code. <Optional: 1 short clause mentioning directly relevant certification such as Mabl QA Automation or DICT tracks if it aligns strongly with the posting.>

For comprehensive details on my projects, technical background, and credentials, please see my attached CV or explore my portfolio website at https://machewportfolio.vercel.app/. Thank you for your time and consideration, and I would welcome the opportunity to discuss how I can contribute to your team.

Best regards,
John Mathew Parocha
+63 994 756 1810
parocha.johnmathew23@gmail.com
Portfolio: https://machewportfolio.vercel.app/
GitHub: https://github.com/MaChewwwww
LinkedIn: https://www.linkedin.com/in/john-mathew-parocha-1b78b22b7/
```

---

## Pre-Draft Quality Checklist

Verify all items before calling `gmail mutate create-draft`:

- [ ] **Sender Account Verified**: Confirmed `parocha.johnmathew23@gmail.com`
  is connected with write access (via `list_plugin_accounts` in local IDE, or
  `<plugins>` + `gmail auth status` / `gmail readonly sendas` in cloud remote
  VMs) — or stopped and obtained explicit user approval to use another connected
  account — and set `AGY_ACCOUNT` (`AGY_ACCOUNT=...` in bash or
  `$env:AGY_ACCOUNT` in PowerShell) before running `gmail` / `gdrive`.
- [ ] **Right Track**: Clearly framed for OJT/Internship OR Actual Job based on
  the employer.
- [ ] **Concise Length**: Body (excluding signature block) is ~90 to 150 words.
- [ ] **No Project Listing**: Zero individual project breakdowns or project
  names (unless explicitly requested by the user).
- [ ] **CV & Portfolio Pointer**: Explicitly states that comprehensive details
  are in the attached CV and on `https://machewportfolio.vercel.app/`.
- [ ] **Attachments Verified**: `public/John_Mathew_Parocha_CV.pdf` (plus any
  requested Drive documents) exists on disk (resolved from the repository root
  or `$PORTFOLIO_REPO`) and is passed via `--file`.
- [ ] **No Unverified Claims**: No invented OJT hours, start dates, remote-only
  clauses, or technologies absent from the CV/portfolio.
- [ ] **Cross-Platform CLI Safety**: Body saved via `write_to_file` /
  `write_file` as UTF-8 Markdown (`--body-file ... --md`); on Windows
  PowerShell, `--subject` is free of unescaped `"`, `%`, or bare `&`.
- [ ] **Human Review Gate**: Created as a draft ONLY — shown verbatim in chat
  with Draft ID, followed by an explicit prompt asking whether to send, revise,
  or leave as draft.
