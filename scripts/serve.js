// Petit serveur statique local, sans dépendance. Usage : node scripts/serve.js [dossier] [port]
import { createServer } from 'node:http';
import { readFile, stat } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const projet = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const racine = path.resolve(projet, process.argv[2] || 'src');
const port = Number(process.argv[3] || process.env.PORT || 4173);
const types = {
  '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.css': 'text/css; charset=utf-8',
  '.svg': 'image/svg+xml', '.png': 'image/png', '.jpg': 'image/jpeg', '.jpeg': 'image/jpeg', '.webp': 'image/webp',
  '.woff2': 'font/woff2', '.json': 'application/json; charset=utf-8', '.ico': 'image/x-icon', '.webmanifest': 'application/manifest+json'
};
// En développement, /assets/ est servi depuis la racine du projet.
const resoudre = chemin => chemin.startsWith('/assets/') && !racine.endsWith('dist') ? path.resolve(projet, '.' + chemin) : path.resolve(racine, '.' + chemin);

createServer(async (req, res) => {
  try {
    let chemin = decodeURIComponent(new URL(req.url, 'http://localhost').pathname);
    if (chemin.endsWith('/')) chemin += 'index.html';
    const fichier = resoudre(chemin);
    const base = chemin.startsWith('/assets/') && !racine.endsWith('dist') ? projet : racine;
    const relatif = path.relative(base, fichier);
    if (relatif.startsWith('..') || path.isAbsolute(relatif) || !types[path.extname(fichier)] || relatif.split(path.sep).some(p => p.startsWith('.'))) throw new Error('interdit');
    if (!(await stat(fichier)).isFile()) throw new Error('absent');
    res.writeHead(200, { 'Content-Type': types[path.extname(fichier)], 'X-Content-Type-Options': 'nosniff', 'Cache-Control': 'no-cache' });
    res.end(await readFile(fichier));
  } catch {
    res.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' });
    res.end('Page introuvable.');
  }
}).listen(port, '127.0.0.1', () => console.log(`Cap au large : http://127.0.0.1:${port}  (dossier ${path.relative(projet, racine) || '.'})`));
