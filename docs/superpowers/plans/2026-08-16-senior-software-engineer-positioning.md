# Senior Software Engineer Positioning Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Reposition the portfolio and both LaTeX source files consistently as Senior Software Engineer while foregrounding evidence-backed Laravel/PHP and React/TypeScript work and publishing the complete Field Monitor mobile/backend project.

**Architecture:** Treat shared metadata, website pages, project links, `cv.tex`, and `resume.tex` as one source-level identity contract. Establish automated static checks first, apply evidence-led content changes in focused commits, then verify the Next.js build and website visually. Per the user’s latest instruction, do not install LaTeX, compile PDFs, or modify public binary career assets.

**Tech Stack:** Next.js 12, React 18, TypeScript/TSX, Node.js static verification, LaTeX source (`article`), Google Chrome headless screenshots.

---

## File Map

- Create `scripts/verify-positioning.mjs` — served-source and LaTeX identity/privacy/project contract.
- Modify `package.json` — add `verify:positioning`.
- Modify `components/Container.tsx` — default metadata and Person JSON-LD.
- Modify `components/Projects.tsx` — accessible multiple labeled project actions.
- Modify `pages/index.tsx` — Senior Software Engineer headline, capabilities, summary, skills.
- Modify `pages/about.tsx` — focused bio and removal of unnecessary personal attributes.
- Modify `pages/experience.tsx` — align to existing detailed `cv.tex` dates and role progression.
- Modify `pages/service.tsx` — senior-engineering outcomes instead of three competing identities.
- Modify `pages/project.tsx` — Selected/Additional sections, project order, Field Monitor actions.
- Modify any other served `pages/**/*.tsx`, `components/**/*.tsx`, or `lib/**/*.{ts,tsx}` found by the verifier.
- Modify `cv.tex` — detailed Senior Software Engineer CV source.
- Rewrite `resume.tex` — self-contained concise résumé source.
- Do not modify files under `public/`.

## Locked Claim Decisions

- Preserve the dates already recorded in `cv.tex`: Intern Jan–May 2021; Associate June 2021–June 2022; Software Engineer June 2022–June 2024; Lead June 2024–Present. Align the website and `resume.tex` to this existing record without claiming external verification.
- Preserve `Senior Software Engineer — Remote, 2024–Present` for Nomadiccare. Do not infer contract type or relationship to Line Reflection.
- Use `substantial cloud-cost reduction` for JobReady. Omit 93.5%, dollar savings, 270,000+ users, and unconditional capacity ceilings.
- Any new metric, employment classification, security claim, or client-sensitive detail must be tied to the approved design claim ledger or omitted/softened.
- Field Monitor contribution is explicitly user-confirmed and locally evidenced in `/Users/raihanul/Desktop/NBR/operator-attendance-app` and `/Users/raihanul/Desktop/NBR/operator-attendance-monitoring`.

## Task 1: Establish the Source Contract

**Files:**
- Create: `scripts/verify-positioning.mjs`
- Modify: `package.json`

- [ ] **Step 0: Record the implementation base SHA**

Run `git rev-parse HEAD` before the first production-file change and retain the full output as `BASE_SHA` in the execution notes. Use that literal SHA for the final cross-commit diff; do not rely on an environment variable surviving separate shell sessions.

- [ ] **Step 1: Create a recursive served-source collector**

Collect `.tsx`, `.ts`, and `.js` files beneath `pages/`, `components/`, and `lib/`, excluding `node_modules`. Read those files plus `cv.tex` and `resume.tex`.

- [ ] **Step 2: Add complete website assertions**

Accumulate and print all failures, then exit `1` when any assertion fails. Require:

- Scalar `jobTitle: 'Senior Software Engineer'` in `components/Container.tsx`.
- `Md. Raihanul Islam – Senior Software Engineer` default metadata title.
- No three-role `Software Developer | Test Engineer | DevOps Engineer` identity or AI-augmented role variants anywhere in served source.
- Laravel/PHP and React/TypeScript in summaries/evidence, never appended to the `Senior Software Engineer` title.
- No public profile labels for Birthday, Age, Height, Weight, Blood Group, Religion, or Gender.
- No full street-address string, `27 Jan 1998`, or private reference names/contact details in served source or LaTeX.
- No homepage `level:` skill ratings or rendered percentage/progress scale.
- Line Reflection detailed progression matching the locked claim decisions.
- Nomadiccare exact remote title/date wording without `contract`, `freelance`, or `concurrent engagement` inference.
- No `270,000`, `93.5`, `$37,260`, or unconditional `500 VU` claim in served source/LaTeX.
- No more than one AI-assisted/AI-augmented engineering-positioning mention across the served website and no more than one per LaTeX file.

- [ ] **Step 3: Add complete Field Monitor assertions**

Require website and both LaTeX files to contain one associated project entry with:

- The normalized exact name `Field Monitor — NBR Operator Attendance` (accept the LaTeX-safe `Field Monitor --- NBR Operator Attendance` representation in `.tex` source).
- Expo/React Native mobile contribution.
- Laravel backend/admin contribution.
- Exact Google Play URL.
- Exact Admin Site URL.

Scope these checks to the same Field Monitor project object/LaTeX project block so unrelated occurrences cannot satisfy the contract. Require `pages/project.tsx` to contain link labels `Google Play` and `Admin Site`. Require `components/Projects.tsx` to render each project link with its label, `target="_blank"`, and `rel="noopener noreferrer"`.

- [ ] **Step 4: Add LaTeX structural checks**

For each `.tex` file:

- Require `\documentclass`, `\begin{document}`, matching `\end{document}`, and sections for Professional Summary, Experience, Projects/Selected Projects, Technical Skills/Core Expertise, and Education.
- Strip comments and escaped characters, then verify brace balance never becomes negative and ends at zero.
- Compare ordered `\begin{...}` and `\end{...}` environment stacks.
- Require special characters in visible content to use LaTeX-safe forms where applicable (`\%`, `\&`, `\_`, `\#`).

- [ ] **Step 5: Add the package script**

Add `"verify:positioning": "node scripts/verify-positioning.mjs"` to `package.json`.

- [ ] **Step 6: Prove the baseline fails**

Run: `npm run verify:positioning`

Expected: exit `1`, listing stale identity, privacy, Field Monitor, rating, and LaTeX failures.

- [ ] **Step 7: Commit only the contract files**

```bash
git add scripts/verify-positioning.mjs package.json
git commit -m "test: define senior engineer positioning contract"
```

## Task 2: Align Shared Metadata and Homepage

**Files:**
- Modify: `components/Container.tsx`
- Modify: `pages/index.tsx`
- Modify: `components/SkillSection.tsx` only if it renders ratings

- [ ] **Step 1: Update shared metadata and JSON-LD**

Use `Md. Raihanul Islam – Senior Software Engineer` as the default title. Rewrite description/keywords around 5+ years of product engineering, Laravel/PHP, React/TypeScript, APIs, databases, testing, and production delivery. Change `jobTitle` from an array to `Senior Software Engineer`. Keep employer titles only in experience copy/`worksFor`.

- [ ] **Step 2: Replace the homepage identity hierarchy**

Render the profile title `Senior Software Engineer`, followed by current employer context. Replace old role cards with:

- Full-Stack Product Engineering
- Quality & Test Automation
- Cloud & Production Delivery

- [ ] **Step 3: Rewrite the homepage summary**

Lead with Field Monitor, epharma, Nomadiccare, and JobReady. Include exactly one website-wide AI-assisted-workflow sentence emphasizing human review, tests, security checks, and production verification.

- [ ] **Step 4: Remove subjective skill ratings**

Delete `level` properties and any rating/progress presentation. Keep compact capability tags/cards with Laravel, PHP, React, TypeScript, MySQL, PHPUnit, Playwright, Docker, and Kubernetes prominent.

- [ ] **Step 5: Run partial checks**

Run:

```bash
npm run lint
npm run verify:positioning
```

Expected: lint exits `0`; verifier still fails only for unmigrated pages and LaTeX.

- [ ] **Step 6: Commit exact files**

```bash
git add components/Container.tsx pages/index.tsx
git add components/SkillSection.tsx # only when modified
git commit -m "feat: focus portfolio on senior software engineering"
```

## Task 3: Align About, Experience, and Services

**Files:**
- Modify: `pages/about.tsx`
- Modify: `pages/experience.tsx`
- Modify: `pages/service.tsx`
- Modify: exact additional served files reported by the verifier

- [ ] **Step 1: Rewrite About**

Use Senior Software Engineer title/metadata. Emphasize architecture, Laravel/PHP, React/TypeScript, APIs, databases, testing, and production delivery. Remove birthday, age, height, weight, blood group, religion, gender, and other non-professional profile fields.

- [ ] **Step 2: Align Experience to `cv.tex`**

Show Senior Software Engineer at Line Reflection as June 2024–Present and add the earlier Software Engineer, Associate, and Intern progression with the locked dates. Use `Senior Software Engineer — Remote (Nomadiccare), 2024–Present` without describing contract/employment type. Prefer ownership/outcomes over tool catalogues.

- [ ] **Step 3: Rewrite Services**

Use four outcome-oriented services: Application Architecture & Full-Stack Delivery; API, Data & Integration Engineering; Test Automation & Release Quality; Cloud Delivery & Reliability. Remove three separate AI role identities.

- [ ] **Step 4: Clear remaining served-copy failures**

Run `npm run verify:positioning`, edit only exact served files named by failures, and repeat until remaining failures are Projects/LaTeX only.

- [ ] **Step 5: Run lint**

Run: `npm run lint`

Expected: exit `0`.

- [ ] **Step 6: Commit exact page files**

```bash
git add pages/about.tsx pages/experience.tsx pages/service.tsx
git commit -m "feat: align profile pages with senior engineer role"
```

If another served file changed, stage it by its exact filename in a separate `git add` argument.

## Task 4: Publish Selected and Additional Projects

**Files:**
- Modify: `components/Projects.tsx`
- Modify: `pages/project.tsx`

- [ ] **Step 1: Add accessible multiple project actions**

Support:

```ts
links: [
  { label: 'Google Play', url: 'https://play.google.com/store/apps/details?id=com.ferix.operatorattendance' },
  { label: 'Admin Site', url: 'https://fieldmonitor.ferixinfotech.com/' }
]
```

Render visible labels (not icon-only ambiguity), unique accessible names, `target="_blank"`, and `rel="noopener noreferrer"`. Preserve existing `previewURL` behavior for projects without `links`.

- [ ] **Step 2: Create explicit project sections**

Render separate `Selected Projects` and `Additional Projects` headings/collections. Selected order:

1. Field Monitor — NBR Operator Attendance
2. epharma
3. Nomadiccare
4. CodersTrust JobReady / JR-Ops

Move all other projects into Additional Projects with shorter descriptions.

- [ ] **Step 3: Complete Field Monitor evidence**

Describe the paired Expo/React Native Android app and Laravel 13/MySQL backend/admin. Include GPS attendance, device registration, secure local storage, HMAC request signing, offline queue/reconnect synchronization, organization scoping, RBAC, reporting, Swagger/OpenAPI, PHPUnit, and Node tests. Add exact labeled Google Play/Admin Site actions.

- [ ] **Step 4: Apply conservative JobReady wording**

Use `substantial cloud-cost reduction` and evidence-gated load/capacity testing. Do not publish percentage/dollar/user-count/capacity metrics.

- [ ] **Step 5: Run website gates**

```bash
npm run lint
npm run verify:positioning
npm run build
```

Expected: lint/build exit `0`; verifier failures are LaTeX-only. Record any build-time environment-variable names shown by the build without exposing values.

- [ ] **Step 6: Commit exact project files**

```bash
git add components/Projects.tsx pages/project.tsx
git commit -m "feat: publish field monitor mobile and admin work"
```

## Task 5: Update Detailed `cv.tex`

**Files:**
- Modify: `cv.tex`

- [ ] **Step 1: Rewrite header and summary**

Use `Senior Software Engineer` as the sole title. Keep city/country, email, phone, portfolio, LinkedIn, and GitHub; remove street address and private references. Lead with 5+ years, Laravel/PHP, React/TypeScript, architecture, APIs, databases, testing, and production delivery.

- [ ] **Step 2: Replace AI role positioning with Core Expertise**

Use Full-Stack Engineering; APIs & Data; Quality Engineering; Cloud Delivery. Permit one AI-assisted-workflow sentence about review and verification.

- [ ] **Step 3: Preserve and focus Experience**

Keep the existing detailed Line Reflection dates and Nomadiccare remote title/date. Reduce framework catalogues; emphasize architecture, mentoring, integration, quality, and operational ownership.

- [ ] **Step 4: Rebuild project hierarchy**

Use Selected Projects with Field Monitor first, followed by epharma, Nomadiccare, and JobReady. Include exact Field Monitor link labels/targets and both mobile/backend contributions. Compress all other work into Additional Projects. Use conservative JobReady wording.

- [ ] **Step 5: Remove private/low-value sections**

Remove References and contact details for third parties, repeated AI Tool listings, unverified metrics, and redundant course lists where they dilute senior positioning. Keep education, strongest awards, languages, and focused skills.

- [ ] **Step 6: Run static verification**

Run: `npm run verify:positioning`

Expected: only `resume.tex` failures remain; no compilation claim.

- [ ] **Step 7: Commit source only**

```bash
git add cv.tex
git commit -m "docs: focus detailed cv on senior engineering"
```

## Task 6: Rewrite Concise `resume.tex`

**Files:**
- Rewrite: `resume.tex`

- [ ] **Step 1: Make the source self-contained**

Use the `article`-based ATS structure from `cv.tex`; remove `twentysecondcv.cls`, image, birth-date, and skill-scale dependencies.

- [ ] **Step 2: Create concise sections**

Use Header, Professional Summary, Core Expertise, Experience, Selected Projects, and Education. Compress older Line Reflection roles into a progression while retaining exact dates. Use one AI-assisted-workflow mention at most.

- [ ] **Step 3: Add Field Monitor**

Include the exact project name, both Expo/React Native mobile and Laravel backend/admin contributions, and exact labeled Google Play/Admin Site links.

- [ ] **Step 4: Use conservative JobReady wording**

State migration/GitOps/load-testing ownership and substantial cost reduction without unverified numbers.

- [ ] **Step 5: Run the complete source contract**

Run: `npm run verify:positioning`

Expected: `Positioning contract passed.` No statement about compilation or PDF output.

- [ ] **Step 6: Commit source only**

```bash
git add resume.tex
git commit -m "docs: rebuild senior software engineer resume source"
```

## Task 7: Full Website and Source Verification

**Files:**
- Modify only exact files required to fix discovered defects
- Do not modify `public/`

- [ ] **Step 1: Run all automated gates**

```bash
npm run verify:positioning
npm run lint
npm run build
git diff --check
```

Expected: all exit `0`.

- [ ] **Step 2: Document build environment requirements**

Run:

```bash
rg -n 'process\.env\.[A-Z0-9_]+' pages components lib next.config.js
```

Record variable names required for build/runtime without printing values. Distinguish optional API integrations from build blockers.

- [ ] **Step 3: Serve the production build on a fixed port**

Run `npm run start -- -p 3100` in a PTY/session. Verify:

```bash
curl -fsS -o /dev/null http://127.0.0.1:3100/
curl -fsS -o /dev/null http://127.0.0.1:3100/about
curl -fsS -o /dev/null http://127.0.0.1:3100/experience
curl -fsS -o /dev/null http://127.0.0.1:3100/service
curl -fsS -o /dev/null http://127.0.0.1:3100/project
```

Expected: every command exits `0`.

- [ ] **Step 4: Capture exact desktop/mobile screenshots outside the repository**

Preflight Chrome, create a temp directory, and capture every route/viewport pair with this exact loop:

```bash
CHROME_BIN='/Applications/Google Chrome.app/Contents/MacOS/Google Chrome'
test -x "$CHROME_BIN"
QA_DIR="$(mktemp -d)"
for route_spec in 'home|/' 'about|/about' 'experience|/experience' 'service|/service' 'projects|/project'; do
  page_name="${route_spec%%|*}"
  page_path="${route_spec#*|}"
  "$CHROME_BIN" --headless --disable-gpu --hide-scrollbars --window-size=1440,900 --screenshot="$QA_DIR/${page_name}-desktop.png" "http://127.0.0.1:3100${page_path}"
  "$CHROME_BIN" --headless --disable-gpu --hide-scrollbars --window-size=375,812 --screenshot="$QA_DIR/${page_name}-mobile.png" "http://127.0.0.1:3100${page_path}"
done
find "$QA_DIR" -maxdepth 1 -type f -name '*.png' | sort
```

Expected: exactly ten PNG paths. Inspect all ten images with the image-viewing tool. Require no clipping, overlap, broken controls, or unreadable Field Monitor actions.

- [ ] **Step 5: Verify external Field Monitor URLs**

```bash
curl -L -fsS -o /dev/null 'https://play.google.com/store/apps/details?id=com.ferix.operatorattendance'
curl -L -fsS -o /dev/null 'https://fieldmonitor.ferixinfotech.com/'
```

Expected: both exit `0`.

- [ ] **Step 6: Stop the production server**

Send Ctrl-C to the PTY/session that runs `npm run start -- -p 3100` and confirm the process exits.

- [ ] **Step 7: Commit exact-path verification fixes when needed**

If visual or automated verification required changes, stage each modified file by exact path, commit with `git commit -m "fix: close portfolio verification gaps"`, and rerun Steps 1–6 so any restarted production server is also stopped. Never use broad `git add pages components lib` or `git add -u public`.

- [ ] **Step 8: Review the complete implementation range and clean state**

Run:

```bash
git diff --check <BASE_SHA>..HEAD
git diff --exit-code <BASE_SHA>..HEAD -- public/
git status --porcelain
```

Replace `<BASE_SHA>` with the literal full SHA recorded in Task 1. Expected: both diff commands exit `0`, `git status --porcelain` prints nothing, and no root `cv.pdf`/`resume.pdf`, screenshots, or generated artifacts exist. Report that existing binary career assets were not regenerated and may remain stale/private per the user’s instruction.
