const fs = require('fs');
const path = require('path');
const { chromium } = require('playwright');
const sharp = require('sharp');

const targets = [
  {
    name: 'JR-Ops Load Testing',
    url: 'https://learn.jobready.global/',
    output: 'public/assets/jr-ops-load-testing-cover.png',
    fallback: {
      eyebrow: 'JR-Ops Load Testing',
      title: 'JobReady Learner Load Testing',
      copy: 'k6 authenticated learner runs, telemetry gates, and capacity evidence for Moodle/JobReady operations.',
      accent: '#155EEF',
      background: '#F4F7FB',
    },
  },
  {
    name: 'NBR Operator Attendance',
    url: 'https://fieldmonitor.ferixinfotech.com/operator',
    output: 'public/assets/nbr-operator-attendance-cover.png',
    fallback: {
      eyebrow: 'NBR Operator Attendance',
      title: 'Field Monitor Operator Portal',
      copy: 'React Native operator workflows, Laravel APIs, attendance sync, RBAC, reporting, and offline queue support.',
      accent: '#047857',
      background: '#F1F8F5',
    },
  },
  {
    name: 'Great American Rickshaw Hunt',
    url: 'https://freedom250treasurehunt.com/',
    output: 'public/assets/great-american-rickshaw-hunt-cover.png',
    fallback: {
      eyebrow: 'Great American Rickshaw Hunt',
      title: 'Bilingual QR Treasure Hunt PWA',
      copy: 'A US Embassy Dhaka scavenger hunt for 54 state-themed rickshaws with prizes, coupons, admin, and Playwright coverage.',
      accent: '#B42318',
      background: '#FFF5F3',
    },
  },
];

function fallbackHtml({ eyebrow, title, copy, accent, background }) {
  return `<!doctype html>
<html>
  <head>
    <meta charset="utf-8" />
    <style>
      * { box-sizing: border-box; }
      body {
        margin: 0;
        width: 1440px;
        height: 756px;
        display: flex;
        align-items: center;
        justify-content: center;
        background: ${background};
        color: #111827;
        font-family: Inter, ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;
      }
      .frame {
        width: 1120px;
        min-height: 470px;
        border: 1px solid #D6DAE1;
        border-radius: 18px;
        background: #FFFFFF;
        padding: 58px 64px;
        box-shadow: 0 24px 80px rgba(17, 24, 39, 0.12);
      }
      .bar {
        width: 92px;
        height: 8px;
        border-radius: 999px;
        background: ${accent};
        margin-bottom: 40px;
      }
      .eyebrow {
        color: ${accent};
        font-size: 28px;
        font-weight: 800;
        letter-spacing: 0.04em;
        text-transform: uppercase;
        margin-bottom: 18px;
      }
      h1 {
        max-width: 850px;
        margin: 0 0 28px;
        font-size: 74px;
        line-height: 0.96;
        letter-spacing: 0;
      }
      p {
        max-width: 920px;
        margin: 0;
        color: #4B5563;
        font-size: 30px;
        line-height: 1.35;
      }
    </style>
  </head>
  <body>
    <main class="frame">
      <div class="bar"></div>
      <div class="eyebrow">${eyebrow}</div>
      <h1>${title}</h1>
      <p>${copy}</p>
    </main>
  </body>
</html>`;
}

function escapeXml(value) {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function wrapText(text, maxLength) {
  const lines = [];
  let current = '';
  for (const word of text.split(' ')) {
    const next = current ? `${current} ${word}` : word;
    if (next.length > maxLength && current) {
      lines.push(current);
      current = word;
    } else {
      current = next;
    }
  }
  if (current) lines.push(current);
  return lines;
}

function fallbackSvg({ eyebrow, title, copy, accent, background }) {
  const titleLines = wrapText(title, 24).slice(0, 3);
  const copyLines = wrapText(copy, 78).slice(0, 3);
  const titleTspans = titleLines
    .map((line, index) => `<tspan x="225" dy="${index === 0 ? 0 : 70}">${escapeXml(line)}</tspan>`)
    .join('');
  const copyTspans = copyLines
    .map((line, index) => `<tspan x="225" dy="${index === 0 ? 0 : 42}">${escapeXml(line)}</tspan>`)
    .join('');

  return `<svg xmlns="http://www.w3.org/2000/svg" width="1440" height="756" viewBox="0 0 1440 756">
  <rect width="1440" height="756" fill="${background}"/>
  <rect x="160" y="120" width="1120" height="470" rx="18" fill="#fff" stroke="#d6dae1"/>
  <rect x="225" y="178" width="92" height="8" rx="4" fill="${accent}"/>
  <text x="225" y="256" font-family="Inter, Arial, sans-serif" font-size="30" font-weight="800" fill="${accent}" letter-spacing="1">${escapeXml(eyebrow.toUpperCase())}</text>
  <text x="225" y="342" font-family="Inter, Arial, sans-serif" font-size="72" font-weight="800" fill="#111827">${titleTspans}</text>
  <text x="225" y="475" font-family="Inter, Arial, sans-serif" font-size="30" fill="#4B5563">${copyTspans}</text>
</svg>`;
}

async function captureTarget(page, target) {
  const tempPath = path.join('.codex', `${path.basename(target.output, '.png')}-raw.png`);
  try {
    await page.goto(target.url, { waitUntil: 'domcontentloaded', timeout: 45000 });
    await page.waitForLoadState('networkidle', { timeout: 12000 }).catch(() => {});
    await page.waitForTimeout(2500);
    await page.screenshot({ path: tempPath, fullPage: false });
  } catch (error) {
    console.warn(`[capture] ${target.name}: ${error.message}`);
    await sharp(Buffer.from(fallbackSvg(target.fallback))).png({ compressionLevel: 9 }).toFile(tempPath);
  }

  await sharp(tempPath)
    .resize(1200, 630, { fit: 'cover', position: 'top' })
    .png({ compressionLevel: 9 })
    .toFile(target.output);
}

async function main() {
  fs.mkdirSync('public/assets', { recursive: true });
  fs.mkdirSync('.codex', { recursive: true });

  const chromePath = '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';
  const launchOptions = fs.existsSync(chromePath)
    ? { headless: true, executablePath: chromePath }
    : { headless: true };
  const browser = await chromium.launch(launchOptions);
  const context = await browser.newContext({
    viewport: { width: 1440, height: 756 },
    deviceScaleFactor: 1,
    ignoreHTTPSErrors: true,
    userAgent:
      'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/126.0.0.0 Safari/537.36',
  });

  for (const target of targets) {
    const page = await context.newPage();
    await captureTarget(page, target);
    await page.close();
    console.log(`[capture] wrote ${target.output}`);
  }

  await browser.close();
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
