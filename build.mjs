// npm install && npm run build   -> refreshes the code in public/ (fonts, icon and the speech engine stay as they are)
import * as esbuild from 'esbuild';
import fs from 'node:fs';
import path from 'node:path';
const out = 'public';
const base = { bundle: true, minify: true, legalComments: 'none', charset: 'utf8', target: ['chrome110', 'firefox115', 'safari16.4'], alias: { events: path.resolve('src/vf/events.js') } };
await esbuild.build({ ...base, entryPoints: ['src/vf/index.js'], outfile: `${out}/vf.js`, format: 'iife' });
await esbuild.build({ ...base, entryPoints: ['src/render-worker.js'], outfile: `${out}/render-worker.js`, format: 'iife' });
await esbuild.build({ entryPoints: ['src/app/ui.js'], minify: true, charset: 'utf8', outfile: `${out}/app.js` });
const css = ['desktop', 'web'].map((f) => fs.readFileSync(`src/app/${f}.css`, 'utf8')).join('\n');
fs.writeFileSync(`${out}/app.css`, (await esbuild.transform(css, { loader: 'css', minify: true })).code);
fs.copyFileSync('src/_worker.js', `${out}/_worker.js`);
fs.copyFileSync('src/speech-worker.js', `${out}/speech/speech-worker.js`);
fs.copyFileSync('src/app/index.html', `${out}/index.html`);
console.log('public/ is ready');
