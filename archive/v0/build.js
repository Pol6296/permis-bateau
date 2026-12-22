import { cp, mkdir } from 'node:fs/promises';
import { modules, glossary, questions } from './content.js';
import { sources } from './sources.js';
import { demarches } from './demarches.js';
import { visuals } from './visuals.js';
import { validateContent } from './engine.js';
validateContent({modules, glossary, questions, sources, demarches, visuals});
await mkdir('dist', {recursive:true});
for (const file of ['index.html','styles.css','app.js','engine.js','content.js','sources.js','demarches.js','visuals.js','assets']) {
  try { await cp(file, `dist/${file}`, {recursive:true}); }
  catch (error) { if (file !== 'assets' || error.code !== 'ENOENT') throw error; }
}
console.log(`Site statique prêt dans dist/ (${modules.length} modules, ${questions.length} questions).`);
