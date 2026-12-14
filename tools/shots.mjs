// Screenshot helper: node tools/shots.mjs [name] [width] [height] [mode]
// mode: "full" (default) full page | "sections" per-section | "hero" viewport only
import puppeteer from 'puppeteer-core';
import fs from 'node:fs';

const CHROME = 'C:/Program Files/Google/Chrome/Application/chrome.exe';
const URL_BASE = 'http://localhost:5180/';
const OUT = '.shots';
fs.mkdirSync(OUT, { recursive: true });

const [name = 'shot', width = 1440, height = 900, mode = 'full'] = process.argv.slice(2);

const browser = await puppeteer.launch({
  executablePath: CHROME,
  headless: 'shell' === 'never' ? false : true,
  args: ['--hide-scrollbars', '--force-device-scale-factor=1', '--disable-gpu'],
});
const page = await browser.newPage();
await page.setViewport({ width: +width, height: +height, deviceScaleFactor: 1 });
await page.goto(URL_BASE, { waitUntil: 'networkidle0', timeout: 30000 });
await new Promise(r => setTimeout(r, 1400)); // settle fonts/animations

if (mode === 'full') {
  // percorre a página para disparar reveals (once) e lazy images, depois volta ao topo
  await page.evaluate(async () => {
    const h = document.body.scrollHeight;
    const step = window.innerHeight * 0.7;
    for (let y = 0; y < h; y += step) {
      window.scrollTo(0, y);
      await new Promise(res => setTimeout(res, 240));
    }
    window.scrollTo(0, document.body.scrollHeight);
    await new Promise(res => setTimeout(res, 600));
    window.scrollTo(0, 0);
    await new Promise(res => setTimeout(res, 400));
    // garante captura completa: revela nós ainda pendentes de whileInView
    // (apenas os que estão translúcidos — não toca em transforms de posicionamento)
    document.querySelectorAll('body *').forEach(el => {
      const cs = getComputedStyle(el);
      if (parseFloat(cs.opacity) < 0.98) {
        el.style.setProperty('opacity', '1', 'important');
        if (cs.transform !== 'none') el.style.setProperty('transform', 'none', 'important');
      }
    });
  });
  await new Promise(r => setTimeout(r, 900));
  await page.screenshot({ path: `${OUT}/${name}.png`, fullPage: true });
} else if (mode === 'hero') {
  await page.screenshot({ path: `${OUT}/${name}.png` });
} else if (mode === 'sections') {
  const ids = await page.evaluate(() =>
    [...document.querySelectorAll('section[id], footer, .final-cta')].map(e => e.id || e.className.split(' ')[0])
  );
  for (const id of ids) {
    await page.evaluate(sel => {
      const el = document.getElementById(sel) || document.querySelector('.' + sel);
      el && el.scrollIntoView({ block: 'start' });
    }, id);
    await new Promise(r => setTimeout(r, 900));
    await page.screenshot({ path: `${OUT}/${name}-${id}.png` });
  }
  console.log('sections:', ids.join(', '));
}
await browser.close();
console.log('done', name);
