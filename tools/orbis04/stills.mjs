import {bundle} from '@remotion/bundler';
import {selectComposition, renderStill} from '@remotion/renderer';
import fs from 'fs';
const plan = JSON.parse(fs.readFileSync('src/orbis04/plan.json'));
const only = process.argv[2] ? process.argv[2].split(',').map(Number) : plan.scenes.map((_, i) => i);
const out = '/tmp/stills'; fs.mkdirSync(out, {recursive: true});
const serveUrl = await bundle({entryPoint: 'src/orbis04/Orbis04.tsx'});
const chromiumOptions = {gl: 'swangle'};
const composition = await selectComposition({serveUrl, id: 'Orbis04', chromiumOptions});
for (const i of only) {
  const s = plan.scenes[i]; const frame = s.from_ + Math.max(0, s.dur - 6);
  await renderStill({serveUrl, composition, frame, output: `${out}/${String(i).padStart(2, '0')}.jpg`, imageFormat: 'jpeg', jpegQuality: 85, chromiumOptions, scale: 0.5, timeoutInMilliseconds: 90000});
  console.log(i, s.comp);
}
process.exit(0);
