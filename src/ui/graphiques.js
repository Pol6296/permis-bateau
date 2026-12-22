// Graphiques de progression en SVG, chacun accompagné d'un tableau de données équivalent.
import { esc, dateCourte } from './dom.js';

/** Barres horizontales de maîtrise (0–100 %). */
export function barresMaitrise(items, { titre = 'Maîtrise' } = {}) {
  const lignes = items.map(it => `<li class="bar">
      <a class="bar__label" href="${esc(it.href || '#')}">${esc(it.libelle)}</a>
      <span class="bar__track" aria-hidden="true"><span class="bar__fill" style="width:${Math.max(0, Math.min(100, it.valeur))}%"></span></span>
      <span class="bar__value">${esc(it.detail ?? it.valeur + ' %')}</span>
    </li>`).join('');
  return `<figure class="chart chart--bars"><figcaption class="visually-hidden">${esc(titre)}</figcaption><ul class="bars">${lignes}</ul></figure>`;
}

/** Courbe des scores d'examens (sur `total`), avec la ligne de seuil. */
export function courbeExamens(points, { seuil = 35, total = 40 } = {}) {
  const L = 640, H = 260, g = 44, d = 16, h = 20, b = 36;
  const n = points.length;
  const x = i => n === 1 ? (g + L - d) / 2 : g + (i * (L - g - d)) / (n - 1);
  const y = v => h + (1 - v / total) * (H - h - b);
  const grad = [0, 10, 20, 30, 40].filter(v => v <= total);
  const trace = points.map((p, i) => `${i ? 'L' : 'M'}${x(i).toFixed(1)},${y(p.juste).toFixed(1)}`).join(' ');
  const svg = `<svg viewBox="0 0 ${L} ${H}" role="img" aria-labelledby="courbe-t courbe-d" class="chart__svg">
    <title id="courbe-t">Vos scores aux examens, sur ${total}</title>
    <desc id="courbe-d">${n} examen${n > 1 ? 's' : ''}. ${points.map((p, i) => `Examen ${i + 1} : ${p.juste} sur ${p.total}`).join(', ')}. Seuil de réussite : ${seuil}.</desc>
    ${grad.map(v => `<g class="chart__grid"><line x1="${g}" x2="${L - d}" y1="${y(v)}" y2="${y(v)}"/><text x="${g - 8}" y="${y(v) + 5}" text-anchor="end">${v}</text></g>`).join('')}
    <g class="chart__threshold"><line x1="${g}" x2="${L - d}" y1="${y(seuil)}" y2="${y(seuil)}"/><text x="${L - d}" y="${y(seuil) - 8}" text-anchor="end">Seuil de réussite : ${seuil}</text></g>
    ${n > 1 ? `<path class="chart__line" d="${trace}"/>` : ''}
    ${points.map((p, i) => {
      const ok = p.juste >= seuil;
      return `<g class="chart__point ${ok ? 'is-ok' : 'is-ko'}">${ok ? `<circle cx="${x(i)}" cy="${y(p.juste)}" r="7"/>` : `<rect x="${x(i) - 6}" y="${y(p.juste) - 6}" width="12" height="12"/>`}<text x="${x(i)}" y="${H - 12}" text-anchor="middle">${p.final ? 'F' : ''}${i + 1}</text></g>`;
    }).join('')}
  </svg>`;
  const tableau = `<details class="chart__data"><summary>Voir les chiffres</summary><table>
    <thead><tr><th scope="col">N°</th><th scope="col">Date</th><th scope="col">Type</th><th scope="col">Score</th><th scope="col">Résultat</th></tr></thead>
    <tbody>${points.map((p, i) => `<tr><td>${i + 1}</td><td>${esc(dateCourte(p.date))}</td><td>${p.final ? 'Examen final' : 'Examen blanc'}</td><td><a href="#/resultat/${p.n}">${p.juste} / ${p.total}</a></td><td>${p.juste >= seuil ? 'Réussi' : 'Non réussi'}</td></tr>`).join('')}</tbody></table></details>`;
  return `<figure class="chart chart--line">${svg}<figcaption class="hint">Rond : examen réussi. Carré : seuil non atteint. « F » : examen final.</figcaption>${tableau}</figure>`;
}
