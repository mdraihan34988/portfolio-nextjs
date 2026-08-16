# Senior Software Engineer Portfolio and CV Positioning Design

## Objective

Reposition Md Raihanul Islam consistently as a **Senior Software Engineer** across the portfolio website and both LaTeX career documents. Laravel/PHP and React/TypeScript will be the strongest technical evidence, while testing, cloud delivery, DevOps, mobile work, and AI-assisted workflows will support—not compete with—the primary identity.

## Positioning Principles

1. Use **Senior Software Engineer** as the only profile headline.
2. Describe Laravel/PHP and React/TypeScript expertise in summaries, skills, experience, and project evidence rather than in the title.
3. Present test automation and cloud/DevOps ownership as senior-engineering differentiators.
4. Mention AI-assisted engineering at most once per artifact as a delivery practice, with emphasis on human review, tests, security checks, and production verification. For this design, an artifact means the website as a whole, `cv.tex`, or `resume.tex`.
5. Prefer concrete scope, decisions, and outcomes over long tool inventories or subjective skill percentages.
6. Keep all dates, titles, metrics, and project descriptions consistent across the site, `cv.tex`, and `resume.tex`.

## Portfolio Changes

### Homepage

- Replace the current three-role headline with **Senior Software Engineer**.
- Rewrite the introduction around 5+ years of production experience across healthcare, eCommerce, SaaS, workforce, and payment-enabled systems.
- Lead with Laravel/PHP, React/TypeScript, API and database design, testing, and reliable delivery.
- Replace the three competing Software/Test/DevOps profile cards with a coherent senior-engineering capability model:
  - Full-stack product engineering
  - Quality and test automation
  - Cloud and production delivery
- Remove skill percentages. Group skills by capability and keep the strongest/recent technologies prominent.
- Keep AI tooling in a compact supporting section that explains verification and accountability.

### About and Services

- Align all headings and metadata to Senior Software Engineer.
- Remove repeated “AI-augmented” role labels.
- Describe services as outcomes: application architecture, full-stack delivery, API/integration engineering, test automation, and deployment reliability.
- Avoid implying equal specialist depth in every listed framework.

### Experience

- Correct the Line Reflection career progression:
  - Software Engineer Intern: January–May 2021
  - Associate Software Engineer: June 2021–June 2022
  - Software Engineer: June 2022–June 2024
  - Lead Software Engineer: June 2024–Present
- Keep the site-level identity as Senior Software Engineer even though the current employer title is Lead Software Engineer.
- Describe Nomadiccare as a concurrent remote engineering engagement and avoid ambiguous wording about duplicate full-time roles.
- Focus bullets on ownership, architecture, mentoring, production delivery, and measurable outcomes.

### Projects

Prioritize these case studies:

1. **Field Monitor — NBR Operator Attendance** — a paired production system consisting of the Expo/React Native Android operator app and Laravel 13/MySQL monitoring backend. Emphasize the personally completed mobile and backend work: operator/device registration, GPS attendance, secure local session storage, HMAC-signed mobile requests, offline event queueing, reconnect synchronization, organization scoping, RBAC, reporting, Swagger/OpenAPI, PHPUnit, and Node tests. Publish both verified product links:
   - Google Play: `https://play.google.com/store/apps/details?id=com.ferix.operatorattendance`
   - Admin site: `https://fieldmonitor.ferixinfotech.com/`
2. **epharma** — production Laravel healthcare commerce, payment/refund safety, delivery workflows, search, performance work, and regression testing.
3. **Nomadiccare** — healthcare SaaS across React, Firebase Functions, iOS, Android, Stripe, telehealth, and automated testing.
4. **CodersTrust JobReady / JR-Ops** — Kubernetes migration, GitOps, observability, disaster recovery, cost reduction, and qualified load-testing evidence.

Retain other projects in a secondary section with shorter descriptions. Do not lead with a catalogue of unrelated frameworks.

For JobReady, retain the documented 93.5% cost-reduction outcome but avoid implying that AI tools made autonomous production decisions. Qualify capacity statements according to the repository evidence rather than presenting an unconditional user ceiling.

### Metadata and Supporting Pages

- Update page titles, descriptions, navigation labels, and service copy that currently advertise three separate AI-augmented roles.
- Update the shared metadata and structured-data defaults in `components/Container.tsx`, including page title, description, keywords, Open Graph/Twitter values inherited from page metadata, and JSON-LD `jobTitle`.
- Use **Senior Software Engineer** as the public profile and structured-data title. Preserve **Lead Software Engineer** only as a Line Reflection employment-history title.
- Preserve the current visual system unless text changes create an obvious layout issue.
- Do not introduce unrelated component or design-system refactors.

### Known Website Implementation Surface

- `components/Container.tsx`
- `components/Projects.tsx` — extend project actions to support multiple labeled external links so Field Monitor can expose separate **Google Play** and **Admin Site** actions accessibly
- `pages/index.tsx`
- `pages/about.tsx`
- `pages/experience.tsx`
- `pages/service.tsx`
- `pages/project.tsx`
- Any other served page found by the stale-label search that overrides title, description, keywords, or profile copy

## LaTeX Career Documents

### `cv.tex`

- Keep it as the detailed, ATS-readable CV.
- Change the header title to **Senior Software Engineer**.
- Remove the street address; retain city/country, email, phone, portfolio, LinkedIn, and GitHub.
- Replace the “AI-Augmented Positioning” section with a concise **Core Expertise** or **Engineering Profile** section.
- Rewrite the professional summary to emphasize Laravel/PHP, React/TypeScript, architecture, APIs, databases, tests, and production delivery.
- Preserve the complete Line Reflection progression and align all dates with the portfolio.
- Clearly label Nomadiccare as a concurrent remote engagement.
- Consolidate excessive technology lists and prioritize evidence-backed skills.
- Keep relevant education, awards, selected projects, and measurable outcomes.
- Include **Field Monitor — NBR Operator Attendance** as a selected project with both the Google Play and admin-site links. State the Expo/React Native mobile contribution and Laravel backend/admin contribution explicitly rather than collapsing it into a backend-only entry.
- Remove public reference contact details if present.

### `resume.tex`

- Keep it as the concise résumé version.
- Use **Senior Software Engineer** as the title.
- Remove date of birth and subjective skill-scale ratings.
- Replace the dense AI/tool summary with a short senior-engineering profile.
- Emphasize recent experience and the four selected projects.
- Align dates, titles, metrics, contact information, and project wording with `cv.tex` and the website.
- Prefer achievement-oriented bullets over technology-only descriptions.
- Include a concise **Field Monitor — NBR Operator Attendance** achievement with labeled Google Play and Admin Site links, covering both the Expo/React Native application and Laravel backend/admin platform.

### Published Downloads

- Compile `resume.tex` and replace `public/Raihanul_Islam_Resume.pdf`, which is the file linked from the homepage.
- Compile `cv.tex` as `public/Raihanul_Islam_CV.pdf` so the detailed CV has a consistent generated artifact.
- Back up legacy career assets that expose stale positioning or personal information outside the public Git repository at `/Users/raihanul/Desktop/portfolio-career-archive-private/`, verify the backup copies, and then remove the tracked originals with `git rm`. Known files to review are:
  - `public/Raihanul_Islam_Resume_old.pdf`
  - `public/Raihan_Resume_1_Page.pdf`
  - `public/Raihanul_Islam_AI_Augmented_CV.docx`
  - `public/Raihanul_Islam_AI_Augmented_Resume.docx`
- Do not leave a tracked or publicly served legacy résumé/CV asset with the old three-role title, full street address, date of birth, or private references.
- A filesystem move or new commit does not erase prior Git-history exposure. Report the history risk and recommend a separate coordinated history-rewrite/credential-rotation procedure if sensitive data is confirmed; do not rewrite published Git history in this task.

## Privacy and Security Hygiene

- Remove personal street-address and birth-date exposure from career materials.
- Remove unnecessary personal attributes from the public About page: birthday, calculated age, height, weight, blood group, religion, and gender.
- Do not include private reference phone numbers or email addresses in public assets.
- Do not expose repository secrets, credentials, database backups, client-confidential implementation details, or sensitive healthcare data in portfolio copy.
- Security cleanup inside external project repositories is outside this implementation scope; only public-facing portfolio/CV content will be changed.

## Content Consistency Rules

- Primary identity: Senior Software Engineer.
- Current employer title: Lead Software Engineer, Line Reflection LTD, June 2024–Present.
- Nomadiccare: concurrent remote Senior Software Engineer engagement, 2024–Present.
- Experience: 5+ years.
- Preferred spelling: eCommerce, React, TypeScript, Laravel, PHPUnit, Kubernetes, GitOps.
- AI tools are supporting workflow tools, not separate job identities.
- Technology claims must be tied to an experience or project where practical.

## Claim Ledger and Evidence Gate

Implementation must maintain the following claim decisions:

| Claim | Evidence or approval | Treatment |
|---|---|---|
| Senior Software Engineer profile title | Explicit user instruction and approval in this task | Use as the public headline and structured-data title |
| Line Reflection progression and June 2024 Lead start | Current `cv.tex`/portfolio agree but are not independent proof | Follow-up required: obtain explicit user confirmation before changing or republishing dates; otherwise preserve the existing detailed CV dates and do not claim the inconsistency is independently resolved |
| Nomadiccare title, dates, and relationship to Line Reflection | Current career documents state Senior Software Engineer — Remote, 2024–Present; local repositories support technical contribution but not the employment classification | Follow-up required: obtain explicit user confirmation before describing it as “concurrent engagement”; absent confirmation, publish only the existing title/date wording without inferring employment type |
| NBR uses Laravel 13, signed/throttled mobile routes, organization scoping, offline sync, Swagger, and tests | `/Users/raihanul/Desktop/NBR/operator-attendance-monitoring/composer.json`, `routes/api.php`, `README.md`, application code, and tests; `/Users/raihanul/Desktop/NBR/operator-attendance-app` for the mobile app | Use as technical project evidence |
| User personally completed both Field Monitor mobile and Laravel work | Explicit user confirmation in the 2026-08-16 request; implementation evidence in `/Users/raihanul/Desktop/NBR/operator-attendance-app` and `/Users/raihanul/Desktop/NBR/operator-attendance-monitoring` | State mobile and backend/admin contributions directly in portfolio, CV, and résumé |
| Field Monitor public product links | User provided the Google Play and admin URLs; both returned HTTP 200 during design review | Publish labeled Google Play and Admin Site links exactly as provided |
| epharma uses Laravel with payment, delivery, search, and regression-test work | `/Users/raihanul/Desktop/docker-multiple-php-develoment/www/php82/eph` manifests, code, documentation, tests, and personal commit history | Use as technical project evidence |
| Nomadiccare spans React, Firebase Functions, iOS, Android, Stripe, and telehealth workflows | `/Users/raihanul/Desktop/nomadic-care/nomadiccare-web`, `nomadic-firebase-events`, `nomadiccare-ios`, and `nomadiccare-android` | Use at a summary level; exclude client-confidential implementation details |
| JobReady migrated from AWS EKS to Vultr VKE | `/Users/raihanul/Desktop/jrv` architecture, Terraform/GitOps manifests, migration documents, and commit history | Use as project evidence while distinguishing personal ownership from team work |
| 93.5% cost reduction | Existing claim plus `/Users/raihanul/Desktop/jrv/documents/CT-Vultr-Cost-Report.xlsx`; calculation must be checked during implementation | Use only after the report supports it; otherwise soften to “substantial cost reduction” |
| Load-test capacity | `/Users/raihanul/Desktop/jr-ops/README.md` states 500 active VUs is the best-supported full-fixture operational ceiling with caveats | Do not publish an unconditional ceiling; describe evidence-gated capacity testing instead |
| 270,000+ learners/users | No independent verification completed | Omit unless separately verified or explicitly re-approved by the user |

Any new metric, employment classification, client-sensitive detail, or security claim discovered during editing must be added to this ledger with a source or omitted/softened.

## LaTeX Build Strategy

- Rewrite `resume.tex` onto the self-contained ATS-friendly `article`-based structure already used by `cv.tex`, removing the unavailable `twentysecondcv.cls` and `ProfileImage.jpg` dependencies.
- Supported engine: `tectonic` in a disposable Docker container, so the repository does not depend on a host LaTeX installation.
- Intended commands from the repository root:

  ```sh
  docker run --rm -v "$PWD:/work" -w /work ghcr.io/tectonic-typesetting/tectonic:latest tectonic cv.tex
  docker run --rm -v "$PWD:/work" -w /work ghcr.io/tectonic-typesetting/tectonic:latest tectonic resume.tex
  ```

- Expected intermediate outputs: `cv.pdf` and `resume.pdf` at the repository root.
- Copy the verified outputs to `public/Raihanul_Islam_CV.pdf` and `public/Raihanul_Islam_Resume.pdf` respectively.
- If Docker, the image pull, TeX package resolution, or compilation is blocked, stop and report the exact blocker rather than claiming the published PDFs were updated.

## Verification

Before completion:

1. Search the served website source (`pages/**/*.tsx`, `components/**/*.tsx`, `lib/**/*.{ts,tsx}`), `cv.tex`, `resume.tex`, and assets remaining under `public/` for stale three-role labels, inconsistent Line Reflection dates, street-address text, birth date, unnecessary personal attributes, and subjective skill percentages. Intentionally exclude `docs/`, root job-description files, `node_modules/`, `.git/`, and the external private backup directory from this served-content gate.
2. Confirm all website headings, per-page metadata, Open Graph/Twitter values, keywords, and JSON-LD use **Senior Software Engineer** as the profile identity.
3. Confirm Laravel/PHP and React/TypeScript appear in the summary and evidence sections but are not appended to the title.
4. Run `npm run lint` and require exit code 0.
5. Run `npm run build` and require exit code 0. Document any environment variables required by build-time API or data fetching.
6. Compile both LaTeX sources with the exact Docker/Tectonic commands above and require exit code 0.
7. Require `resume.pdf` to be no more than two pages and `cv.pdf` to be no more than six pages.
8. Extract PDF text with the bundled workspace Python runtime and `pypdf`, which is available in this environment:

   ```sh
   /Users/raihanul/.cache/codex-runtimes/codex-primary-runtime/dependencies/python/bin/python3 -c 'from pypdf import PdfReader; import sys; print("\n".join((p.extract_text() or "") for p in PdfReader(sys.argv[1]).pages))' resume.pdf
   /Users/raihanul/.cache/codex-runtimes/codex-primary-runtime/dependencies/python/bin/python3 -c 'from pypdf import PdfReader; import sys; print("\n".join((p.extract_text() or "") for p in PdfReader(sys.argv[1]).pages))' cv.pdf
   ```

   Require extractable name, **Senior Software Engineer** title, contact details, Experience, Skills/Core Expertise, Projects, and Education text in sensible reading order.
9. Visually inspect every generated PDF page for clipping, overlap, broken glyphs, broken links, and awkward page breaks.
10. Replace the linked public résumé, add the public CV, and verify that `/Raihanul_Islam_Resume.pdf` resolves from a production build/server to the newly generated file.
11. Verify the Field Monitor project displays separately labeled Google Play and Admin Site links, that both use the exact approved URLs, open safely in a new tab, and remain usable at mobile and desktop widths.
12. Verify `cv.tex`, `resume.tex`, and extracted text from both generated PDFs contain the **Field Monitor — NBR Operator Attendance** name and explicitly cover both the Expo/React Native mobile application and Laravel backend/admin contribution. Confirm both LaTeX sources contain labeled **Google Play** and **Admin Site** links with the exact approved targets. Inspect each generated PDF’s link annotations with `pypdf` and require both exact URI targets to be present and clickable.
13. Confirm stale three-role titles and private personal data are absent from all assets remaining under `public/`, including text extracted from PDFs and DOCX files.
14. Enforce the AI wording rule with targeted searches: served website source contains no more than one `AI-assisted`/`AI-augmented` engineering-positioning mention in total, and each of `cv.tex` and `resume.tex` contains no more than one. Project names or necessary technology names that contain “AI” do not count unless they present AI as a professional identity.
15. Visually inspect the homepage, About, Experience, Services, and Projects pages at approximately 375×812 and 1440×900. Require no clipped headings, overlapping cards, or broken download controls.
16. Review the final diff against this design and report any remaining limitations honestly.

## Out of Scope

- Redesigning the portfolio’s visual theme or navigation architecture.
- Editing the contents of legacy DOCX/PDF résumé variants; these will be backed up outside the repository and removed from the tracked tree instead.
- Rewriting or sanitizing external project repositories.
- Changing employment facts or metrics that require new user confirmation.
- Deploying the portfolio or releasing assets to an external hosting service. Generating and replacing repository assets under `public/` is in scope.
