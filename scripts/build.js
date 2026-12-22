// Construit dist/ : un site autonome qui s'ouvre par double-clic (file://) et se publie tel quel.
import { build } from 'esbuild';
import { mkdir, rm, cp, readFile, writeFile } from 'node:fs/promises';
import { existsSync } from 'node:fs';
import * as donnees from '../src/data/index.js';
import { catalogue, rendreVisuel } from '../src/visuals/index.js';
import { interactifs } from '../src/interactifs/index.js';
import { validerContenus } from '../src/core/engine.js';

const base = c => c.split('?')[0];
const erreurs = validerContenus({ ...donnees, visuels: c => catalogue[base(c)], interactifs: Object.keys(interactifs) });
if (erreurs.length) { console.error('Contenus invalides :\n- ' + erreurs.join('\n- ')); process.exit(1); }
for (const cle of Object.keys(catalogue)) { rendreVisuel(cle); rendreVisuel(cle, { masque: true }); }

await rm('dist', { recursive: true, force: true });
await mkdir('dist', { recursive: true });
await build({ entryPoints: ['src/main.js'], bundle: true, format: 'iife', target: ['es2020'], outfile: 'dist/app.js', minify: true, legalComments: 'none', charset: 'utf8' });
await build({ entryPoints: ['src/styles/main.css'], bundle: true, outfile: 'dist/styles.css', minify: true, loader: { '.woff2': 'file', '.svg': 'file' }, assetNames: 'assets/[name]' });
let html = await readFile('src/index.html', 'utf8');
html = html.replace(/<link rel="stylesheet"[^>]*>/, '<link rel="stylesheet" href="./styles.css">')
  .replace(/<script type="module" src="\.\/main\.js"><\/script>/, '<script defer src="./app.js"></script>');
await writeFile('dist/index.html', html);
if (existsSync('assets')) await cp('assets', 'dist/assets', { recursive: true });
console.log(`dist/ prêt : ${donnees.modules.length} modules, ${donnees.modules.flatMap(m => m.lecons).length} leçons, ${donnees.questions.length} questions, ${donnees.glossaire.length} termes, ${Object.keys(catalogue).length} visuels.`);
console.log('Ouvrir dist/index.html par double-clic, ou : npm run preview');
