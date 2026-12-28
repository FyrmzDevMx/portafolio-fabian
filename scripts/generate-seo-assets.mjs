import fs from 'node:fs';
import path from 'node:path';
import puppeteer from 'puppeteer-core';

const root = process.cwd();
const publicDir = path.join(root, 'public');
fs.mkdirSync(publicDir, {recursive: true});

const bocchiPath = path.join(root, 'portfolio-assets', 'bocchi2.webp');
const bocchiDataUrl = `data:image/webp;base64,${fs.readFileSync(bocchiPath).toString('base64')}`;

const fontLinks = `
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=IBM+Plex+Sans:wght@400;500;600;700&family=JetBrains+Mono:wght@400;500&display=swap" rel="stylesheet">
`;

function mainOgHtml() {
  return `<!doctype html>
<html lang="es-MX">
<head>
  <meta charset="utf-8">
  ${fontLinks}
  <style>
    * { box-sizing: border-box; margin: 0; padding: 0; }
    html, body {
      width: 1200px;
      height: 630px;
      overflow: hidden;
      background: #f8f8f6;
      color: #171918;
      font-family: "IBM Plex Sans", -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;
    }
    .canvas {
      width: 1200px;
      height: 630px;
      padding: 34px;
      display: flex;
      background: #f8f8f6;
    }
    .card {
      position: relative;
      flex: 1;
      background: #ffffff;
      border: 1px solid #dcdad2;
      border-radius: 18px;
      padding: 52px 54px 48px;
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 44px;
      overflow: hidden;
      box-shadow: 0 12px 30px rgba(23, 25, 24, 0.04);
    }
    .card::before {
      content: "";
      position: absolute;
      top: 0;
      left: 0;
      right: 0;
      height: 5px;
      background: #1f4e43;
    }
    .left {
      flex: 1;
      min-width: 0;
      display: flex;
      flex-direction: column;
      gap: 20px;
    }
    .pill {
      display: inline-flex;
      align-self: flex-start;
      align-items: center;
      padding: 8px 14px;
      border-radius: 999px;
      background: #ebf2ef;
      border: 1px solid #c5d8d1;
      color: #1f4e43;
      font-family: "JetBrains Mono", ui-monospace, monospace;
      font-size: 15px;
      font-weight: 500;
      letter-spacing: -0.01em;
    }
    .heading-block {
      display: flex;
      flex-direction: column;
      gap: 8px;
    }
    h1 {
      font-size: 58px;
      line-height: 1.05;
      font-weight: 700;
      letter-spacing: -0.03em;
      color: #171918;
    }
    .role {
      font-size: 27px;
      line-height: 1.25;
      font-weight: 500;
      color: #1f4e43;
      letter-spacing: -0.015em;
    }
    .summary {
      font-size: 21px;
      line-height: 1.42;
      color: #4e5652;
      max-width: 660px;
    }
    .tags {
      display: flex;
      flex-wrap: nowrap;
      gap: 8px;
      margin-top: 8px;
    }
    .tag {
      padding: 7px 11px;
      border-radius: 8px;
      background: #f5f5f2;
      border: 1px solid #dedcd4;
      color: #222926;
      font-family: "JetBrains Mono", ui-monospace, monospace;
      font-size: 13.5px;
      font-weight: 500;
      white-space: nowrap;
    }
    .right {
      width: 290px;
      flex-shrink: 0;
      display: flex;
      flex-direction: column;
      align-items: center;
      gap: 16px;
    }
    .portrait {
      width: 264px;
      height: 264px;
      border-radius: 18px;
      background: #f7f0de;
      border: 1px solid #dfd8c7;
      overflow: hidden;
      display: flex;
      align-items: center;
      justify-content: center;
      padding: 8px;
    }
    .portrait img {
      width: 100%;
      height: 100%;
      object-fit: cover;
      border-radius: 12px;
      display: block;
    }
    .handle {
      font-family: "JetBrains Mono", ui-monospace, monospace;
      font-size: 15px;
      font-weight: 500;
      color: #4e5652;
      text-align: center;
    }
  </style>
</head>
<body>
  <div class="canvas">
    <div class="card">
      <div class="left">
        <div class="pill">fyramirez.dev · @FyrmzDevMx · Morelos, MX</div>
        <div class="heading-block">
          <h1>Fabián Ramírez</h1>
          <div class="role">Desarrollador de software independiente</div>
        </div>
        <p class="summary">Herramientas para Linux, aplicaciones web y PWAs, sistemas internos y automatización a medida.</p>
        <div class="tags">
          <span class="tag">Linux &amp; Zorin OS</span>
          <span class="tag">WebApps / PWA</span>
          <span class="tag">Python · Rust · Kotlin</span>
          <span class="tag">Ciencia de Datos</span>
        </div>
      </div>
      <div class="right">
        <div class="portrait">
          <img src="${bocchiDataUrl}" alt="Fabián Ramírez">
        </div>
        <div class="handle">github.com/FyrmzDevMx</div>
      </div>
    </div>
  </div>
</body>
</html>`;
}

function activacionOgHtml() {
  return `<!doctype html>
<html lang="es-MX">
<head>
  <meta charset="utf-8">
  ${fontLinks}
  <style>
    * { box-sizing: border-box; margin: 0; padding: 0; }
    html, body {
      width: 1200px;
      height: 630px;
      overflow: hidden;
      background: #f8f8f6;
      color: #171918;
      font-family: "IBM Plex Sans", -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;
    }
    .canvas {
      width: 1200px;
      height: 630px;
      padding: 34px;
      display: flex;
      background: #f8f8f6;
    }
    .card {
      position: relative;
      flex: 1;
      background: #ffffff;
      border: 1px solid #dcdad2;
      border-radius: 18px;
      padding: 58px 64px 50px;
      display: flex;
      flex-direction: column;
      justify-content: space-between;
      overflow: hidden;
      box-shadow: 0 12px 30px rgba(23, 25, 24, 0.04);
    }
    .card::before {
      content: "";
      position: absolute;
      top: 0;
      left: 0;
      right: 0;
      height: 5px;
      background: #1f4e43;
    }
    .top {
      display: flex;
      flex-direction: column;
      gap: 24px;
    }
    .pill {
      display: inline-flex;
      align-self: flex-start;
      padding: 8px 16px;
      border-radius: 999px;
      background: #ebf2ef;
      border: 1px solid #c5d8d1;
      color: #1f4e43;
      font-family: "JetBrains Mono", ui-monospace, monospace;
      font-size: 16px;
      font-weight: 500;
    }
    h1 {
      font-size: 56px;
      line-height: 1.08;
      font-weight: 700;
      letter-spacing: -0.03em;
      color: #171918;
      max-width: 960px;
    }
    .summary {
      font-size: 26px;
      line-height: 1.4;
      color: #4e5652;
      max-width: 860px;
    }
    .footer {
      display: flex;
      align-items: center;
      gap: 18px;
      padding-top: 28px;
      border-top: 1px solid #e6e4dc;
    }
    .avatar {
      width: 56px;
      height: 56px;
      border-radius: 999px;
      background: #f7f0de;
      border: 1px solid #dfd8c7;
      overflow: hidden;
      flex-shrink: 0;
    }
    .avatar img {
      width: 100%;
      height: 100%;
      object-fit: cover;
      display: block;
    }
    .author {
      font-size: 21px;
      font-weight: 600;
      color: #171918;
    }
    .author-sub {
      font-family: "JetBrains Mono", ui-monospace, monospace;
      font-size: 15px;
      color: #4e5652;
      margin-top: 2px;
    }
  </style>
</head>
<body>
  <div class="canvas">
    <div class="card">
      <div class="top">
        <div class="pill">fyramirez.dev/activacion-licencias</div>
        <h1>Activación de licencias · Office 2021</h1>
        <p class="summary">Guía paso a paso en español para descargar, instalar y activar Office Professional Plus 2021 en Windows.</p>
      </div>
      <div class="footer">
        <div class="avatar"><img src="${bocchiDataUrl}" alt="Fabián Ramírez"></div>
        <div>
          <div class="author">Fabián Ramírez · Desarrollador de software</div>
          <div class="author-sub">fyramirez.dev · @FyrmzDevMx</div>
        </div>
      </div>
    </div>
  </div>
</body>
</html>`;
}

function faviconHtml(size) {
  return `<!doctype html>
<html>
<head>
  <meta charset="utf-8">
  <style>
    * { box-sizing: border-box; margin: 0; padding: 0; }
    html, body {
      width: ${size}px;
      height: ${size}px;
      overflow: hidden;
      background: transparent;
    }
    .box {
      width: ${size}px;
      height: ${size}px;
      border-radius: ${Math.round(size * 0.22)}px;
      background: #f7f0de;
      overflow: hidden;
      display: flex;
      align-items: center;
      justify-content: center;
    }
    img {
      width: 100%;
      height: 100%;
      object-fit: cover;
      display: block;
    }
  </style>
</head>
<body><div class="box"><img src="${bocchiDataUrl}" alt=""></div></body>
</html>`;
}

function demoCropHtml(dataUrl) {
  return `<!doctype html>
<html>
<head>
  <meta charset="utf-8">
  <style>
    * { margin: 0; padding: 0; }
    html, body { width: 1200px; height: 630px; overflow: hidden; background: #f8f8f6; }
    img { width: 1200px; height: 630px; object-fit: cover; object-position: top center; display: block; }
  </style>
</head>
<body><img src="${dataUrl}" alt=""></body>
</html>`;
}

function buildIco(entries) {
  const header = Buffer.alloc(6);
  header.writeUInt16LE(0, 0); // reserved
  header.writeUInt16LE(1, 2); // icon type
  header.writeUInt16LE(entries.length, 4);

  const dir = Buffer.alloc(16 * entries.length);
  let offset = 6 + dir.length;

  entries.forEach((entry, i) => {
    const base = i * 16;
    dir.writeUInt8(entry.size >= 256 ? 0 : entry.size, base);
    dir.writeUInt8(entry.size >= 256 ? 0 : entry.size, base + 1);
    dir.writeUInt8(0, base + 2); // palette
    dir.writeUInt8(0, base + 3); // reserved
    dir.writeUInt16LE(1, base + 4); // color planes
    dir.writeUInt16LE(32, base + 6); // bits per pixel
    dir.writeUInt32LE(entry.data.length, base + 8);
    dir.writeUInt32LE(offset, base + 12);
    offset += entry.data.length;
  });

  return Buffer.concat([header, dir, ...entries.map(e => e.data)]);
}

const executablePath = '/usr/bin/chromium';
const browser = await puppeteer.launch({
  executablePath,
  headless: true,
  args: ['--no-sandbox', '--disable-setuid-sandbox', '--font-render-hinting=none'],
});

async function renderCard(html, outputs) {
  const page = await browser.newPage();
  await page.setViewport({width: 1200, height: 630, deviceScaleFactor: 1});
  await page.setContent(html, {waitUntil: 'networkidle0', timeout: 30000}).catch(() => {});
  await page.evaluate(async () => {
    try {
      await Promise.race([document.fonts.ready, new Promise(r => setTimeout(r, 4000))]);
    } catch {}
  });
  for (const out of outputs) {
    if (out.type === 'jpeg') {
      await page.screenshot({path: out.path, type: 'jpeg', quality: out.quality ?? 90});
    } else {
      await page.screenshot({path: out.path, type: 'png'});
    }
    const bytes = fs.statSync(out.path).size;
    console.log(`Generated ${path.relative(root, out.path)} (${Math.round(bytes / 1024)} KB)`);
  }
  await page.close();
}

await renderCard(mainOgHtml(), [
  {path: path.join(root, 'og-image.jpg'), type: 'jpeg', quality: 90},
  {path: path.join(publicDir, 'og-image.png'), type: 'png'},
]);

await renderCard(activacionOgHtml(), [
  {path: path.join(publicDir, 'og-activacion.jpg'), type: 'jpeg', quality: 90},
]);

for (const name of ['bodega', 'veterinaria', 'hotel']) {
  const srcPath = path.join(root, 'portfolio-assets', `demo-${name}.png`);
  const dataUrl = `data:image/png;base64,${fs.readFileSync(srcPath).toString('base64')}`;
  await renderCard(demoCropHtml(dataUrl), [
    {path: path.join(publicDir, `og-demo-${name}.jpg`), type: 'jpeg', quality: 88},
  ]);
}

for (const size of [48, 96, 192, 512]) {
  const page = await browser.newPage();
  await page.setViewport({width: size, height: size, deviceScaleFactor: 1});
  await page.setContent(faviconHtml(size), {waitUntil: 'load'});
  const outPath = path.join(publicDir, `favicon-${size}.png`);
  await page.screenshot({path: outPath, type: 'png', omitBackground: true});
  await page.close();
  const bytes = fs.statSync(outPath).size;
  console.log(`Generated ${path.relative(root, outPath)} (${bytes} B)`);
}

await browser.close();

// Build multi-size favicon.ico containing 16x16, 32x32, and 48x48 PNG frames
const icoBuf = buildIco([
  {size: 16, data: fs.readFileSync(path.join(root, 'favicon-16.png'))},
  {size: 32, data: fs.readFileSync(path.join(root, 'favicon-32.png'))},
  {size: 48, data: fs.readFileSync(path.join(publicDir, 'favicon-48.png'))},
]);
fs.writeFileSync(path.join(root, 'favicon.ico'), icoBuf);
console.log(`Generated favicon.ico (${icoBuf.length} B, frames: 16/32/48)`);
