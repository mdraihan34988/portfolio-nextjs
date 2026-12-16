import fs from 'node:fs';
import path from 'node:path';

const root = process.cwd();
const failures = [];

function collectFiles(directory) {
  if (!fs.existsSync(directory)) return [];
  return fs.readdirSync(directory, { withFileTypes: true }).flatMap((entry) => {
    const entryPath = path.join(directory, entry.name);
    if (entry.isDirectory()) return collectFiles(entryPath);
    return /\.(?:js|ts|tsx)$/.test(entry.name) ? [entryPath] : [];
  });
}

function read(relativePath) {
  return fs.readFileSync(path.join(root, relativePath), 'utf8');
}

function expect(condition, message) {
  if (!condition) failures.push(message);
}

function occurrenceCount(text, pattern) {
  return [...text.matchAll(pattern)].length;
}

const sourceFiles = ['pages', 'components', 'lib'].flatMap((directory) =>
  collectFiles(path.join(root, directory))
);
const website = sourceFiles
  .map((file) => fs.readFileSync(file, 'utf8'))
  .join('\n');
const container = read('components/Container.tsx');
const home = read('pages/index.tsx');
const about = read('pages/about.tsx');
const experience = read('pages/experience.tsx');
const projectsPage = read('pages/project.tsx');
const projectsComponent = read('components/Projects.tsx');
const cv = read('cv.tex');
const resume = read('resume.tex');
const allCareerContent = `${website}\n${cv}\n${resume}`;

expect(
  container.includes("title: 'Md. Raihanul Islam – Lead Software Engineer'"),
  'Container must use the Lead Software Engineer default title.'
);
expect(
  /jobTitle:\s*['"]Lead Software Engineer['"]/.test(container),
  'Person JSON-LD jobTitle must be the scalar Lead Software Engineer title.'
);
expect(
  !/Software Developer\s*\|\s*Test Engineer\s*\|\s*DevOps Engineer/i.test(
    website
  ),
  'Remove the competing three-role identity from served source.'
);
expect(
  !/AI[- ]Augmented\s+(?:Software Developer|Test Engineer|DevOps)/i.test(
    website
  ),
  'Remove AI-augmented role titles from served source.'
);
expect(
  /Laravel/.test(home) &&
    /PHP/.test(home) &&
    /React/.test(home) &&
    /TypeScript/.test(home),
  'Homepage evidence must mention Laravel/PHP and React/TypeScript.'
);
expect(
  !/Senior Software Engineer\s*(?:[-–—|/+]|with)\s*(?:Laravel|PHP|React|TypeScript)/i.test(
    allCareerContent
  ),
  'Do not append technologies to the Senior Software Engineer title.'
);

for (const label of [
  'Birthday',
  'Age',
  'Height',
  'Weight',
  'Blood Group',
  'Religion',
  'Gender'
]) {
  expect(
    !new RegExp(`\\b${label}\\b\\s*(?::|<)`, 'i').test(about),
    `Remove public ${label} profile data.`
  );
}
for (const privatePattern of [
  /27\s+Jan(?:uary)?\s+1998/i,
  /Road\s*#?\s*\d+.*(?:Dhaka|Bangladesh)/i,
  /Mohammadpur.*Dhaka/i,
  /References?\s*\\section/i
]) {
  expect(
    !privatePattern.test(allCareerContent),
    `Remove private or low-value content matching ${privatePattern}.`
  );
}
expect(!/\blevel\s*:/.test(home), 'Remove subjective homepage skill levels.');
expect(
  !/(?:progress|skill)[^\n]{0,40}(?:percent|percentage|%)/i.test(home),
  'Remove rendered skill percentages/progress ratings.'
);

const lineReflectionDates = [
  ['Lead Software Engineer', 'June 2024', 'Present'],
  ['Software Engineer', 'June 2022', 'June 2024'],
  ['Associate Software Engineer', 'June 2021', 'June 2022'],
  ['Software Engineer Intern', 'January 2021', 'May 2021']
];
for (const [role, start, end] of lineReflectionDates) {
  expect(
    experience.includes(role) &&
      experience.includes(start) &&
      experience.includes(end),
    `Experience page must include ${role}, ${start}–${end}.`
  );
}
expect(
  /Senior Software Engineer\s*(?:—|-)\s*Remote[^\n]{0,80}2024\s*(?:–|-{2,3})\s*Present/i.test(
    allCareerContent
  ),
  'Career artifacts must preserve Senior Software Engineer — Remote, 2024–Present for Nomadiccare.'
);
expect(
  !/(?:Nomadiccare|Senior Software Engineer)[^\n]{0,100}\b(?:contract|freelance|concurrent engagement)\b/i.test(
    allCareerContent
  ),
  'Do not infer a contract, freelance, or concurrent classification for Nomadiccare.'
);
for (const claim of [
  /270,?000/i,
  /93\.5\s*%?/,
  /\$\s*37,?260/i,
  /\b500\s*VU\b/i
]) {
  expect(
    !claim.test(allCareerContent),
    `Remove unverified metric matching ${claim}.`
  );
}
expect(
  occurrenceCount(website, /AI[- ]assisted (?:engineering )?workflow/gi) <= 1,
  'Use at most one AI-assisted workflow positioning mention across the website.'
);
expect(
  occurrenceCount(cv, /AI[- ]assisted (?:engineering )?workflow/gi) <= 1,
  'Use at most one AI-assisted workflow positioning mention in cv.tex.'
);
expect(
  occurrenceCount(resume, /AI[- ]assisted (?:engineering )?workflow/gi) <= 1,
  'Use at most one AI-assisted workflow positioning mention in resume.tex.'
);

const playUrl =
  'https://play.google.com/store/apps/details?id=com.ferix.operatorattendance';
const adminUrl = 'https://fieldmonitor.ferixinfotech.com/';

function fieldMonitorBlock(text, latex = false) {
  const name = latex
    ? /Field Monitor\s*---\s*NBR Operator Attendance/i
    : /Field Monitor\s*—\s*NBR Operator Attendance/i;
  const match = name.exec(text);
  if (!match) return '';
  return text.slice(match.index, match.index + (latex ? 2800 : 4500));
}

for (const [label, text, latex] of [
  ['website', projectsPage, false],
  ['cv.tex', cv, true],
  ['resume.tex', resume, true]
]) {
  const block = fieldMonitorBlock(text, latex);
  expect(
    Boolean(block),
    `${label} must contain Field Monitor — NBR Operator Attendance.`
  );
  expect(
    /(?:Expo[^\n]{0,60}React Native|React Native[^\n]{0,60}Expo)/i.test(block),
    `${label} Field Monitor block must describe Expo/React Native.`
  );
  expect(
    /Laravel/i.test(block),
    `${label} Field Monitor block must describe the Laravel backend/admin.`
  );
  expect(
    block.includes(playUrl),
    `${label} Field Monitor block must contain the exact Google Play URL.`
  );
  expect(
    block.includes(adminUrl),
    `${label} Field Monitor block must contain the exact Admin Site URL.`
  );
}
expect(
  projectsPage.includes("label: 'Google Play'") ||
    projectsPage.includes('label: "Google Play"'),
  'Projects page must label the Google Play action.'
);
expect(
  projectsPage.includes("label: 'Admin Site'") ||
    projectsPage.includes('label: "Admin Site"'),
  'Projects page must label the Admin Site action.'
);
expect(
  /project\.links/.test(projectsComponent) &&
    /link\.label/.test(projectsComponent),
  'Projects component must render every labeled project link.'
);
expect(
  /target=["']_blank["']/.test(projectsComponent),
  'Project actions must open in a new tab.'
);
expect(
  /rel=["']noopener noreferrer["']/.test(projectsComponent),
  'Project actions must use noopener noreferrer.'
);

function verifyLatex(name, text) {
  const uncommented = text
    .split('\n')
    .map((line) => line.replace(/(?<!\\)%.*$/, ''))
    .join('\n');
  expect(
    /\\documentclass(?:\[[^\]]*\])?\{[^}]+\}/.test(uncommented),
    `${name} must declare a document class.`
  );
  expect(
    uncommented.includes('\\begin{document}'),
    `${name} must begin the document.`
  );
  expect(
    uncommented.includes('\\end{document}'),
    `${name} must end the document.`
  );

  for (const section of ['Professional Summary', 'Experience', 'Education']) {
    expect(
      new RegExp(`\\\\section\\*?\\{${section}\\}`, 'i').test(uncommented),
      `${name} must contain a ${section} section.`
    );
  }
  expect(
    /\\section\*?\{(?:Selected )?Projects\}/i.test(uncommented),
    `${name} must contain a Projects section.`
  );
  expect(
    /\\section\*?\{(?:Technical Skills|Core Expertise)\}/i.test(uncommented),
    `${name} must contain a skills/expertise section.`
  );

  const structural = uncommented.replace(/\\[{}%&_#]/g, '');
  let braceDepth = 0;
  for (const character of structural) {
    if (character === '{') braceDepth += 1;
    if (character === '}') braceDepth -= 1;
    if (braceDepth < 0) break;
  }
  expect(braceDepth === 0, `${name} must have balanced braces.`);

  const stack = [];
  for (const match of uncommented.matchAll(/\\(begin|end)\{([^}]+)\}/g)) {
    const [, action, environment] = match;
    if (action === 'begin') stack.push(environment);
    else if (stack.pop() !== environment) {
      stack.push(`mismatch:${environment}`);
      break;
    }
  }
  expect(
    stack.length === 0,
    `${name} must have correctly nested LaTeX environments.`
  );
}

verifyLatex('cv.tex', cv);
verifyLatex('resume.tex', resume);

if (failures.length > 0) {
  console.error(`Positioning contract failed (${failures.length}):`);
  failures.forEach((failure) => console.error(`- ${failure}`));
  process.exit(1);
}

console.log('Positioning contract passed.');
