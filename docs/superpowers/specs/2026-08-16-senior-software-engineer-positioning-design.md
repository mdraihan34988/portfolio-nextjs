# Senior Software Engineer Portfolio and CV Positioning Design

## Objective

Reposition Md Raihanul Islam consistently as a **Senior Software Engineer** across the portfolio website and both LaTeX career documents. Laravel/PHP and React/TypeScript will be the strongest technical evidence, while testing, cloud delivery, DevOps, mobile work, and AI-assisted workflows will support—not compete with—the primary identity.

## Positioning Principles

1. Use **Senior Software Engineer** as the only profile headline.
2. Describe Laravel/PHP and React/TypeScript expertise in summaries, skills, experience, and project evidence rather than in the title.
3. Present test automation and cloud/DevOps ownership as senior-engineering differentiators.
4. Mention AI-assisted engineering once as a delivery practice, with emphasis on human review, tests, security checks, and production verification.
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

1. **NBR Operator Attendance** — Laravel 13, React Native/Expo, offline synchronization, organization scoping, RBAC, signed mobile requests, Swagger, and automated tests.
2. **epharma** — production Laravel healthcare commerce, payment/refund safety, delivery workflows, search, performance work, and regression testing.
3. **Nomadiccare** — healthcare SaaS across React, Firebase Functions, iOS, Android, Stripe, telehealth, and automated testing.
4. **CodersTrust JobReady / JR-Ops** — Kubernetes migration, GitOps, observability, disaster recovery, cost reduction, and qualified load-testing evidence.

Retain other projects in a secondary section with shorter descriptions. Do not lead with a catalogue of unrelated frameworks.

For JobReady, retain the documented 93.5% cost-reduction outcome but avoid implying that AI tools made autonomous production decisions. Qualify capacity statements according to the repository evidence rather than presenting an unconditional user ceiling.

### Metadata and Supporting Pages

- Update page titles, descriptions, navigation labels, and service copy that currently advertise three separate AI-augmented roles.
- Preserve the current visual system unless text changes create an obvious layout issue.
- Do not introduce unrelated component or design-system refactors.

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
- Remove public reference contact details if present.

### `resume.tex`

- Keep it as the concise résumé version.
- Use **Senior Software Engineer** as the title.
- Remove date of birth and subjective skill-scale ratings.
- Replace the dense AI/tool summary with a short senior-engineering profile.
- Emphasize recent experience and the four selected projects.
- Align dates, titles, metrics, contact information, and project wording with `cv.tex` and the website.
- Prefer achievement-oriented bullets over technology-only descriptions.

## Privacy and Security Hygiene

- Remove personal street-address and birth-date exposure from career materials.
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

## Verification

Before completion:

1. Search the repository for stale role labels, inconsistent Line Reflection dates, street-address text, birth date, and subjective skill percentages.
2. Run the project lint command.
3. Run the production Next.js build.
4. Compile both `cv.tex` and `resume.tex` using the repository’s available LaTeX toolchain.
5. Confirm that both PDFs exist and inspect their page count and extracted text.
6. Visually inspect all generated PDF pages for clipping, overlap, broken links, and awkward page breaks.
7. Review the final diff against this design and report any remaining limitations honestly.

## Out of Scope

- Redesigning the portfolio’s visual theme or navigation architecture.
- Editing DOCX/PDF résumé variants unless separately requested.
- Rewriting or sanitizing external project repositories.
- Changing employment facts or metrics that require new user confirmation.
- Deploying the portfolio or publishing the generated PDFs.

