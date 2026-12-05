// One hold-frame still per beat (G5). usage: node tools/lumina/stills.mjs <CompId> <ep-id> <outDir> [browserExecutable]
import {bundle} from '@remotion/bundler';
import {renderStill, selectComposition, openBrowser} from '@remotion/renderer';
import fs from 'fs'; import path from 'path';
const [comp, ep, out, exe] = process.argv.slice(2);
const data = JSON.parse(fs.readFileSync(`src/lumina/data/${ep}.json`, 'utf8'));
fs.mkdirSync(out, {recursive: true});
const serveUrl = await bundle({entryPoint: path.resolve('src/index.ts'), webpackOverride: (c) => c});
const browser = await openBrowser('chrome', {browserExecutable: exe || undefined, chromeMode: exe ? 'chrome-for-testing' : undefined});
const compo = await selectComposition({serveUrl, id: comp, puppeteerInstance: browser});
const only = process.env.ONLY ? process.env.ONLY.split(',').map(Number) : null;
const lo = Number(process.env.START ?? 0), hi = Number(process.env.END ?? 1e9);
for (let i = 0; i < data.beats.length; i++) {
  if (only && !only.includes(i)) continue;
  if (i < lo || i > hi) continue;
  const b = data.beats[i]; const len = Math.round((b.end - b.t) * 30);
  const frame = Math.min(compo.durationInFrames - 1, Math.round(b.t * 30) + Math.max(8, Math.min(Math.round(len * 0.62), 100)));
  await renderStill({composition: compo, serveUrl, output: path.join(out, `beat-${String(i).padStart(3, '0')}.jpg`), frame, imageFormat: 'jpeg', jpegQuality: 88, puppeteerInstance: browser});
}
console.log('done', data.beats.length);
process.exit(0);
