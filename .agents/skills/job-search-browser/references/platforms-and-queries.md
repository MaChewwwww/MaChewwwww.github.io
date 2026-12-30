# Job Platforms & Search Query Reference

Use these platform entry points and query patterns when delegating searches to
the `browser` subagent. Pick 2 to 4 platforms per run based on whether the user
is looking for **OJT / Internship** or **Actual Job** opportunities.

---

## Recommended Platforms (Philippines & Remote)

| Platform      | Entry URL                         | Best For                                       | Auth / Access Notes                                     |
| ------------- | --------------------------------- | ---------------------------------------------- | ------------------------------------------------------- |
| JobStreet PH  | `https://ph.jobstreet.com/`       | PH Junior/Entry-Level dev & corporate OJT      | Public search works; login required to apply            |
| Indeed PH     | `https://ph.indeed.com/`          | Broad PH tech jobs & internships               | May trigger verification; public browsing works         |
| Kalibrr       | `https://www.kalibrr.com/home`    | PH tech startups, IT internships, junior devs  | Clean tech filters; login needed for full apply flow    |
| Prosple PH    | `https://ph.prosple.com/`         | PH university internships, OJT, grad programs  | Strong student/OJT focus; public browsing works         |
| LinkedIn Jobs | `https://www.linkedin.com/jobs/`  | Tech jobs & internships (PH & global remote)   | Often prompts sign-in for full pagination/Easy Apply    |
| Wellfound     | `https://wellfound.com/jobs`      | Remote & international startup engineering     | Login typically required to browse/apply                |
| OnlineJobs.ph | `https://www.onlinejobs.ph/jobseekers/jobsearch` | Remote PH developer / automation roles | Public search works; login required to apply            |
| Bossjob PH    | `https://bossjob.ph/`             | PH startup & SME IT / dev roles                | Public search works; chat-based apply needs login       |

---

## Starter Search Queries Tailored to John Mathew's Profile

### Track A: OJT / Internship Queries

Combine with location/setup filters (`Philippines`, `Metro Manila`, `Quezon City`,
`Remote`, `Hybrid`):

- `"Software Engineer Intern" OR "Software Developer Intern"`
- `"Backend Developer Intern" OR "Python Developer Intern"`
- `"Full Stack Developer Intern" OR "Web Developer Intern"`
- `"IT Intern" OR "OJT Programmer" OR "OJT Web Developer"`
- `"DevOps Intern" OR "QA Automation Intern" OR "AI Automation Intern"`

### Track B: Actual Job Queries (Junior / Entry-Level / Part-Time / Contract)

Combine with experience filter (`Entry level`, `Fresh graduate`, `0-2 years`)
and setup filter (`Remote`, `Hybrid`, `Philippines`):

- `"Junior Software Engineer" OR "Junior Software Developer"`
- `"Junior Backend Developer" Python OR FastAPI OR Django OR Laravel`
- `"Junior Full Stack Developer" Next.js OR React OR TypeScript`
- `"Entry Level Web Developer" OR "Associate Software Engineer"`
- `"Junior DevOps Engineer" Docker OR "GitHub Actions"`
- `"QA Automation Engineer" Junior OR Entry`
- `"AI Automation Developer" OR "AI Engineer" Junior`

---

## Fit Screening Heuristics

**Strong Positive Signals**:
- Stack overlaps with: Python, FastAPI, Django, TypeScript, JavaScript, Next.js,
  React, PHP, Laravel, PostgreSQL, MySQL, Redis, MongoDB, Supabase, Docker,
  CI/CD, GitHub Actions, Nginx, Azure, Google Cloud, QA automation, LLM/AI
  workflows.
- Accepts 4th-year BSIT students, fresh graduates, or 0 to 2 years experience.
- Remote or hybrid setup (especially Quezon City / Metro Manila / Rizal / PH
  remote / global remote).
- Direct application URL or clear employer email address.

**Exclude / Flag Unless User Overrides**:
- Senior / Staff / Principal roles strictly requiring >= 3 to 5 years full-time
  corporate experience.
- Expired or closed postings ("No longer accepting applications").
- Unrelated non-engineering roles (pure sales, voice CSR, graphic-only).
- Scams or postings asking applicants to pay fees.
