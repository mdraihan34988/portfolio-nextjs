# Senior Software Engineer Positioning Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Reposition the portfolio, résumé, and CV consistently as Senior Software Engineer while foregrounding evidence-backed Laravel/PHP and React/TypeScript work, publishing the complete Field Monitor mobile/backend project, and removing stale or private public content.

**Architecture:** Treat the shared metadata, website pages, project-card links, LaTeX sources, and downloadable PDFs as one profile system with a single identity contract. Add an automated repository verifier first, update each content surface in focused commits, generate self-contained ATS-readable PDFs, then pass build, link, privacy, text-extraction, and visual gates.

**Tech Stack:** Next.js 12, React 18, TypeScript/TSX, Node.js verification script, LaTeX (`article`), Tectonic/Docker, `pypdf`, Playwright or browser screenshots for visual QA.

---

## File Map

- Create `scripts/verify-positioning.mjs` — deterministic identity, privacy, Field Monitor, and link contract checks.
- Modify `package.json` — expose `verify:positioning`.
- Modify `components/Container.tsx` — shared title, description, keywords, and Person JSON-LD.
- Modify `components/Projects.tsx` — render multiple accessible labeled project links.
- Modify `components/SkillSection.tsx` only if needed — ensure cards do not display percentage/progress ratings.
- Modify `pages/index.tsx` — primary headline, capability cards, summary, skill emphasis, résumé/CV downloads, one website-level AI-assisted-workflow mention.
- Modify `pages/about.tsx` — focused profile, corrected experience narrative, personal-data removal.
- Modify `pages/experience.tsx` — employment progression, remote Nomadiccare wording, outcome-oriented bullets.
- Modify `pages/service.tsx` — senior-engineering services without three-role branding.
- Modify `pages/project.tsx` — project ordering/copy and Field Monitor Google Play/Admin actions.
- Modify other `pages/**/*.tsx` only when the verifier finds stale profile metadata.
- Rewrite `resume.tex` — self-contained, ATS-readable résumé of no more than two pages.
- Modify `cv.tex` — detailed ATS-readable CV of no more than six pages.
- Replace `public/Raihanul_Islam_Resume.pdf` — generated résumé download.
- Create `public/Raihanul_Islam_CV.pdf` — generated detailed CV download.
- Back up then remove four stale public career assets listed in the spec.

## Task 1: Establish the Positioning Contract

**Files:**
- Create: `scripts/verify-positioning.mjs`
- Modify: `package.json`

- [ ] **Step 1: Create a failing content-contract verifier**

Implement a Node script that reads served TSX source plus `cv.tex` and `resume.tex`, then fails with accumulated messages when:

- `components/Container.tsx` does not contain a scalar `jobTitle: 'Senior Software Engineer'`.
- Served website source contains the stale three-role profile phrases.
- `pages/about.tsx` contains Birthday, Age, Height, Weight, Blood Group, Religion, or Gender profile labels.
- `resume.tex` or `cv.tex` lacks `Senior Software Engineer`.
- Either LaTeX source lacks `Field Monitor`, `React Native`, `Laravel`, the exact Google Play URL, or the exact Admin Site URL.
- Website source lacks the exact Field Monitor URLs.
- `pages/experience.tsx` does not show `2024 - Present` for the Lead role and the earlier Line Reflection progression.
- AI-assisted/AI-augmented positioning phrases exceed one occurrence across served website source or one in either LaTeX artifact.

The verifier must print every failure and exit `1`; on success it prints `Positioning contract passed.`.

- [ ] **Step 2: Add the package script**

Add:

```json
"verify:positioning": "node scripts/verify-positioning.mjs"
```

- [ ] **Step 3: Run the verifier and confirm the baseline fails**

Run: `npm run verify:positioning`

Expected: exit `1` with stale identity, privacy, and Field Monitor cross-artifact failures.

- [ ] **Step 4: Commit the failing contract**

```bash
git add scripts/verify-positioning.mjs package.json
git commit -m "test: define senior engineer positioning contract"
```

## Task 2: Align Shared Metadata and Homepage Identity

**Files:**
- Modify: `components/Container.tsx`
- Modify: `pages/index.tsx`
- Modify: `components/SkillSection.tsx` only if rating/progress UI is present

- [ ] **Step 1: Update the shared profile contract**

Set the default metadata title to `Md. Raihanul Islam – Senior Software Engineer`. Rewrite the description around 5+ years of full-stack product delivery. Put Laravel, PHP, React, and TypeScript in `description`, `keywords`, and `knowsAbout`, but not in the public title. Change JSON-LD `jobTitle` from an array to the scalar `Senior Software Engineer`. Preserve Line Reflection and Nomadiccare only under `worksFor`.

- [ ] **Step 2: Replace the homepage three-role identity**

Use this hierarchy:

- Name: `Md. Raihanul Islam`
- Profile title: `Senior Software Engineer`
- Employment context: Lead Software Engineer at Line Reflection LTD; Senior Software Engineer — Remote at Nomadiccare.

Replace the three old cards with:

1. `Full-Stack Product Engineering` — Laravel/PHP, React/TypeScript, APIs, database design, payments, healthcare, SaaS.
2. `Quality & Test Automation` — PHPUnit, Playwright, Maestro, Node tests, OpenAPI, k6.
3. `Cloud & Production Delivery` — Docker, Kubernetes, Terraform, GitOps, CI/CD, observability.

- [ ] **Step 3: Rewrite the homepage summary**

Lead with production ownership and the four selected case studies: Field Monitor, epharma, Nomadiccare, and JobReady. Permit one short website-wide sentence explaining that AI-assisted engineering is used with human review, tests, and production verification. Remove other AI-positioning mentions from served pages.

- [ ] **Step 4: Remove subjective ratings**

Keep capability tags/cards but do not render skill percentages or progress scales. Reduce homepage skill data to evidence-backed groups, with Laravel, PHP, React, TypeScript, MySQL, testing, Docker, and Kubernetes most prominent.

- [ ] **Step 5: Add résumé and CV downloads**

Keep `/Raihanul_Islam_Resume.pdf` and add a labeled `/Raihanul_Islam_CV.pdf` action. Both links open in a new tab with `rel="noopener noreferrer"`.

- [ ] **Step 6: Run the partial checks**

Run:

```bash
npm run lint
npm run verify:positioning
```

Expected: lint passes; positioning still fails only for pages/LaTeX not yet migrated.

- [ ] **Step 7: Commit shared identity changes**

```bash
git add components/Container.tsx components/SkillSection.tsx pages/index.tsx
git commit -m "feat: focus portfolio on senior software engineering"
```

## Task 3: Align About, Experience, and Services

**Files:**
- Modify: `pages/about.tsx`
- Modify: `pages/experience.tsx`
- Modify: `pages/service.tsx`
- Modify: any additional page metadata found by targeted `rg`

- [ ] **Step 1: Rewrite About**

Set title/description to Senior Software Engineer. Replace the role catalogue with a concise professional profile emphasizing Laravel/PHP, React/TypeScript, architecture, APIs, databases, tests, and delivery. Remove birthday, age, height, weight, blood group, religion, and gender. Retain only professionally relevant contact/location/language facts.

- [ ] **Step 2: Correct experience presentation**

Present Line Reflection progression consistently:

- Intern: Jan–May 2021
- Associate Software Engineer: June 2021–June 2022
- Software Engineer: June 2022–June 2024
- Lead Software Engineer: June 2024–Present

Use `Senior Software Engineer — Remote (Nomadiccare), 2024–Present` without inferring a contract/employment classification. Replace tool catalogues with ownership, architecture, mentoring, testing, and delivery outcomes.

- [ ] **Step 3: Rewrite Services**

Use outcome-oriented services: Application Architecture & Full-Stack Delivery; API, Data & Integration Engineering; Test Automation & Release Quality; Cloud Delivery & Reliability. Remove separate AI Developer/Test Engineer/DevOps identities.

- [ ] **Step 4: Search remaining served metadata/copy**

Run:

```bash
rg -n -i 'AI[- ]Augmented|Software Developer.*Test Engineer|Test Engineer.*DevOps Engineer' pages components lib
```

Expected: at most the one approved homepage AI-assisted-workflow sentence; no stale three-role identity.

- [ ] **Step 5: Run lint and partial positioning verification**

Run: `npm run lint && npm run verify:positioning`

Expected: lint passes; remaining failures are limited to Projects and LaTeX.

- [ ] **Step 6: Commit supporting-page changes**

```bash
git add pages/about.tsx pages/experience.tsx pages/service.tsx pages components lib
git commit -m "feat: align profile pages with senior engineer role"
```

## Task 4: Publish Field Monitor and Reorder Project Evidence

**Files:**
- Modify: `components/Projects.tsx`
- Modify: `pages/project.tsx`

- [ ] **Step 1: Add multi-link project actions**

Support an optional array:

```ts
links: [
  { label: 'Google Play', url: 'https://play.google.com/store/apps/details?id=com.ferix.operatorattendance' },
  { label: 'Admin Site', url: 'https://fieldmonitor.ferixinfotech.com/' }
]
```

Render labeled anchors with unique accessible names, `target="_blank"`, and `rel="noopener noreferrer"`. Preserve `previewURL` fallback behavior for existing projects.

- [ ] **Step 2: Make Field Monitor the first selected project**

Use the project name `Field Monitor — NBR Operator Attendance`. Describe the paired Expo/React Native Android app and Laravel 13/MySQL backend/admin. Include operator/device registration, GPS attendance, secure local storage, HMAC request signing, offline queue/reconnect sync, organization scoping, RBAC, reports, Swagger, PHPUnit, and Node tests.

- [ ] **Step 3: Reorder primary evidence**

Order the main projects: Field Monitor, epharma, Nomadiccare, JobReady/JR-Ops. Keep other projects after them with shorter descriptions. Remove `270,000+` and unconditional capacity claims. Retain the cost-reduction percentage only if Task 5 verifies the source workbook; otherwise write `substantial cloud-cost reduction`.

- [ ] **Step 4: Run website checks**

Run:

```bash
npm run lint
npm run verify:positioning
npm run build
```

Expected: lint and build exit `0`; positioning failures, if any, are LaTeX-only.

- [ ] **Step 5: Commit project evidence changes**

```bash
git add components/Projects.tsx pages/project.tsx
git commit -m "feat: publish field monitor mobile and admin work"
```

## Task 5: Verify the JobReady Cost Claim

**Files:**
- Read: `/Users/raihanul/Desktop/jrv/documents/CT-Vultr-Cost-Report.xlsx`
- Modify: website/LaTeX wording only if the verified result differs

- [ ] **Step 1: Use the spreadsheet skill to inspect source values and formulas**

Record AWS baseline, Vultr projected/actual cost, annualized savings, and percentage calculation without modifying the workbook.

- [ ] **Step 2: Decide the wording**

- If the workbook independently supports approximately 93.5% and $37,260/year, retain both with concise wording.
- If it supports a different value, use the verified value consistently.
- If the workbook is ambiguous, use `substantial cloud-cost reduction` and omit dollar/percentage metrics.

- [ ] **Step 3: Record the decision in the implementation notes/commit message**

No standalone source file is required unless wording changes. Do not expose confidential billing rows.

## Task 6: Rewrite the Detailed CV

**Files:**
- Modify: `cv.tex`

- [ ] **Step 1: Rewrite header and summary**

Use `Senior Software Engineer` as the sole title. Keep `Narayanganj, Dhaka, Bangladesh`; remove the street address. Lead the summary with 5+ years, Laravel/PHP, React/TypeScript, architecture, APIs, databases, testing, and production delivery.

- [ ] **Step 2: Replace AI positioning with Core Expertise**

Use concise categories: Full-Stack Engineering; APIs & Data; Quality Engineering; Cloud Delivery. Permit one AI-assisted-workflow sentence explaining review and verification.

- [ ] **Step 3: Align experience**

Use the approved Line Reflection progression and `Senior Software Engineer — Remote` Nomadiccare wording. Prioritize ownership and outcomes. Avoid long per-role tool lists.

- [ ] **Step 4: Reorder projects and add Field Monitor links**

Put Field Monitor first and include labeled `Google Play` and `Admin Site` hyperlinks with exact URLs. Explicitly cover both React Native/Expo mobile and Laravel backend/admin contributions. Follow with epharma, Nomadiccare, and JobReady; move remaining projects into a compact Additional Projects section.

- [ ] **Step 5: Remove private/low-value content**

Remove reference phone/email details, the References section, repeated AI tooling section, and unverified `270,000+` claim. Keep education, selected awards, languages, and focused skills.

- [ ] **Step 6: Run the positioning verifier**

Run: `npm run verify:positioning`

Expected: only `resume.tex` failures remain.

- [ ] **Step 7: Commit CV source**

```bash
git add cv.tex
git commit -m "docs: focus detailed cv on senior engineering"
```

## Task 7: Rewrite the Concise Résumé

**Files:**
- Rewrite: `resume.tex`

- [ ] **Step 1: Replace the unavailable template**

Use the same self-contained `article`, geometry, titlesec, enumitem, hyperref, and ATS Unicode setup as `cv.tex`. Do not depend on `twentysecondcv.cls`, `ProfileImage.jpg`, date of birth, portraits, or skill ratings.

- [ ] **Step 2: Build a two-page maximum information hierarchy**

Sections: Header; Professional Summary; Core Expertise; Experience; Selected Projects; Education. Keep bullets achievement-oriented and compress older roles into the Line Reflection progression.

- [ ] **Step 3: Add Field Monitor**

Include exact labeled Google Play/Admin Site links and explicitly state React Native/Expo mobile plus Laravel backend/admin ownership.

- [ ] **Step 4: Run the complete source contract**

Run: `npm run verify:positioning`

Expected: `Positioning contract passed.`

- [ ] **Step 5: Commit résumé source**

```bash
git add resume.tex
git commit -m "docs: rebuild senior software engineer resume"
```

## Task 8: Protect Legacy Career Assets and Generate PDFs

**Files:**
- Back up outside repository: `/Users/raihanul/Desktop/portfolio-career-archive-private/`
- Remove: four legacy public files listed in the design spec
- Replace: `public/Raihanul_Islam_Resume.pdf`
- Create: `public/Raihanul_Islam_CV.pdf`

- [ ] **Step 1: Create and verify the external backup directory**

Copy each legacy asset to the exact external directory, compare byte size/checksum, then use `git rm` on the tracked original. Do not remove an original whose backup verification fails.

- [ ] **Step 2: Compile both LaTeX sources**

Run:

```bash
docker run --rm -v "$PWD:/work" -w /work ghcr.io/tectonic-typesetting/tectonic:latest tectonic cv.tex
docker run --rm -v "$PWD:/work" -w /work ghcr.io/tectonic-typesetting/tectonic:latest tectonic resume.tex
```

Expected: both commands exit `0`; root `cv.pdf` and `resume.pdf` exist.

- [ ] **Step 3: Verify page counts and ATS text**

Use bundled `pypdf`. Require résumé ≤2 pages, CV ≤6 pages, sensible extracted text, and expected major sections.

- [ ] **Step 4: Verify Field Monitor PDF annotations**

Use `pypdf` to enumerate `/Annots` URI actions in both PDFs. Require both exact URLs in both PDFs:

- `https://play.google.com/store/apps/details?id=com.ferix.operatorattendance`
- `https://fieldmonitor.ferixinfotech.com/`

- [ ] **Step 5: Visually inspect every PDF page**

Render PDFs to PNGs using the available PDF runtime and inspect every page at 100% for clipping, overlap, glyph issues, and awkward page breaks. Iterate LaTeX and rebuild until clean.

- [ ] **Step 6: Publish repository assets**

Copy verified `resume.pdf` to `public/Raihanul_Islam_Resume.pdf` and `cv.pdf` to `public/Raihanul_Islam_CV.pdf`.

- [ ] **Step 7: Commit generated assets and removals**

```bash
git add resume.tex cv.tex public/Raihanul_Islam_Resume.pdf public/Raihanul_Islam_CV.pdf
git add -u public
git commit -m "docs: publish verified senior engineer career assets"
```

## Task 9: Full Verification and Visual QA

**Files:**
- Modify only files required to fix verification defects

- [ ] **Step 1: Run all automated gates**

```bash
npm run verify:positioning
npm run lint
npm run build
git diff --check
```

Expected: all commands exit `0` with no errors.

- [ ] **Step 2: Serve the production build**

Run `npm run start` in a PTY/session. Verify `/Raihanul_Islam_Resume.pdf` and `/Raihanul_Islam_CV.pdf` return HTTP 200 and the generated files’ checksums match `public/`.

- [ ] **Step 3: Visually inspect key pages**

Capture and inspect Home, About, Experience, Service, and Projects at approximately 375×812 and 1440×900. Check headings, capability cards, project links, and download controls. Verify Google Play/Admin links have distinct accessible labels and no overflow.

- [ ] **Step 4: Run targeted privacy/stale-content searches**

Search served source and remaining public assets only. Confirm no stale three-role title, full street address, date of birth, personal physical attributes, or private references remain. Extract PDF/DOCX text before declaring binary assets clean.

- [ ] **Step 5: Review final diff against the approved design**

Check every design requirement, document any unavoidable limitation, and note that removed files can be recovered from `/Users/raihanul/Desktop/portfolio-career-archive-private/`. Explicitly warn that Git-history exposure is not removed by this implementation.

- [ ] **Step 6: Commit verification fixes if needed**

```bash
git add <only-files-fixed-during-verification>
git commit -m "fix: close portfolio verification gaps"
```

