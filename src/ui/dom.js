// Aides de rendu : échappement, mise en forme du texte pédagogique, icônes, dates, boîte de dialogue.

export const esc = v => String(v ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

export const sansAccent = t => String(t).normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
export const slug = t => sansAccent(t).replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');

/**
 * Texte pédagogique : échappé, puis **gras** et [[Terme]] / [[Terme|texte affiché]] (lien de glossaire).
 * Les retours à la ligne doubles créent des paragraphes.
 */
// Termes du glossaire affichés au fil du texte : minuscule initiale, sauf sigles et noms propres.
const NOMS_PROPRES = new Set(['Shom', 'RecFishing']);
const enLigne = t => (NOMS_PROPRES.has(t) || /^.[A-ZÀ-Ý]/.test(t)) ? t : t.charAt(0).toLocaleLowerCase('fr') + t.slice(1);

export function texte(brut, { glossaire = null } = {}) {
  const paragraphes = String(brut ?? '').split(/\n{2,}/);
  return paragraphes.map(p => {
    let h = esc(p)
      .replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>')
      .replace(/\[\[([^\]|]+)(?:\|([^\]]+))?\]\]/g, (_, terme, affiche) => {
        const s = slug(terme);
        const connu = !glossaire || glossaire.has(s);
        const vu = affiche || enLigne(terme);
        return connu ? `<a class="term" href="#/glossaire/${s}" data-terme="${s}">${vu}</a>` : vu;
      })
      .replace(/\n/g, '<br>');
    return `<p>${h}</p>`;
  }).join('');
}

/** Texte en ligne (sans paragraphe). */
export const ligne = (brut, opts) => texte(brut, opts).replace(/^<p>|<\/p>$/g, '');

const chemins = {
  ok: '<path d="M4 12.5l5 5L20 6.5"/>',
  ko: '<path d="M6 6l12 12M18 6L6 18"/>',
  manque: '<circle cx="12" cy="12" r="8"/><path d="M12 8v5M12 16.5v.5"/>',
  fleche: '<path d="M5 12h14M13 6l6 6-6 6"/>',
  retour: '<path d="M19 12H5M11 6l-6 6 6 6"/>',
  horloge: '<circle cx="12" cy="12" r="8.5"/><path d="M12 7.5V12l3 2"/>',
  livre: '<path d="M4 5.5C6.5 4.5 9.5 4.5 12 6c2.5-1.5 5.5-1.5 8-.5v13c-2.5-1-5.5-1-8 .5-2.5-1.5-5.5-1.5-8-.5z"/><path d="M12 6v13.5"/>',
  cible: '<circle cx="12" cy="12" r="8.5"/><circle cx="12" cy="12" r="4.5"/><circle cx="12" cy="12" r=".8"/>',
  etoile: '<path d="M12 4l2.4 5 5.4.7-4 3.7 1 5.4L12 16.2 7.2 18.8l1-5.4-4-3.7 5.4-.7z"/>',
  etoilePleine: '<path fill="currentColor" d="M12 4l2.4 5 5.4.7-4 3.7 1 5.4L12 16.2 7.2 18.8l1-5.4-4-3.7 5.4-.7z"/>',
  reprendre: '<path d="M4 12a8 8 0 1 0 2.4-5.7"/><path d="M4 4.5V9h4.5"/>',
  drapeau: '<path d="M6 20V4.5M6 5h11l-2.5 4L17 13H6"/>',
  info: '<circle cx="12" cy="12" r="8.5"/><path d="M12 11v5.5M12 7.8v.4"/>',
  alerte: '<path d="M12 4l9 16H3z"/><path d="M12 10v4.5M12 17.2v.3"/>',
  menu: '<path d="M4 7h16M4 12h16M4 17h16"/>',
  fermer: '<path d="M6 6l12 12M18 6L6 18"/>',
  lien: '<path d="M14 5h5v5M19 5l-8 8M17 14v4.5a.5.5 0 0 1-.5.5h-11a.5.5 0 0 1-.5-.5v-11a.5.5 0 0 1 .5-.5H10"/>',
  telecharger: '<path d="M12 4v11M7 10l5 5 5-5M5 19.5h14"/>',
  ampoule: '<path d="M9 17.5h6M10 20.5h4M12 3.5a6 6 0 0 0-3.5 10.9c.6.5 1 1.2 1 2V17h5v-.6c0-.8.4-1.5 1-2A6 6 0 0 0 12 3.5z"/>',
  bouee: '<circle cx="12" cy="12" r="8.5"/><circle cx="12" cy="12" r="3.8"/><path d="M6 6l3.3 3.3M18 6l-3.3 3.3M6 18l3.3-3.3M18 18l-3.3-3.3"/>'
};
export function icone(nom, { label = '', classe = '' } = {}) {
  const a11y = label ? `role="img" aria-label="${esc(label)}"` : 'aria-hidden="true" focusable="false"';
  return `<svg class="icon ${classe}" viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" ${a11y}>${chemins[nom] || ''}</svg>`;
}

export const dateCourte = t => new Intl.DateTimeFormat('fr-FR', { day: 'numeric', month: 'short', year: 'numeric' }).format(t);
export const dateHeure = t => new Intl.DateTimeFormat('fr-FR', { day: 'numeric', month: 'long', hour: '2-digit', minute: '2-digit' }).format(t);
export function duree(secondes) {
  const s = Math.max(0, Math.round(secondes));
  const m = Math.floor(s / 60), r = s % 60;
  return m ? `${m} min ${String(r).padStart(2, '0')} s` : `${r} s`;
}
export const chrono = s => { const v = Math.max(0, Math.ceil(s)); return `${Math.floor(v / 60)}:${String(v % 60).padStart(2, '0')}`; };
export const pluriel = (n, un, plusieurs = un + 's') => `${n} ${n > 1 ? plusieurs : un}`;

export const bouton = (libelle, action, { style = 'secondary', attrs = '', icon = '' } = {}) =>
  `<button type="button" class="btn btn--${style}" data-action="${esc(action)}" ${attrs}>${icon ? icone(icon) : ''}<span>${esc(libelle)}</span></button>`;
export const lienBouton = (libelle, href, { style = 'secondary', icon = '' } = {}) =>
  `<a class="btn btn--${style}" href="${esc(href)}">${icon ? icone(icon) : ''}<span>${esc(libelle)}</span></a>`;

export function jauge(pourcent, libelle) {
  const p = Math.max(0, Math.min(100, Math.round(pourcent)));
  return `<div class="meter" role="meter" aria-label="${esc(libelle)}" aria-valuemin="0" aria-valuemax="100" aria-valuenow="${p}" aria-valuetext="${p} %"><span style="width:${p}%"></span></div>`;
}

/** Boîte de confirmation accessible (dialog natif). Renvoie une promesse booléenne. */
export function confirmer({ titre, message, oui = 'Confirmer', non = 'Annuler', danger = false }) {
  return new Promise(resolve => {
    const d = document.createElement('dialog');
    d.className = 'dialog';
    d.setAttribute('aria-labelledby', 'dialog-titre');
    d.innerHTML = `<form method="dialog" class="stack">
      <h2 id="dialog-titre">${esc(titre)}</h2>
      <p>${esc(message)}</p>
      <div class="cluster">
        <button class="btn btn--${danger ? 'danger' : 'primary'}" value="oui">${esc(oui)}</button>
        <button class="btn btn--secondary" value="non" autofocus>${esc(non)}</button>
      </div></form>`;
    document.body.append(d);
    d.addEventListener('close', () => { resolve(d.returnValue === 'oui'); d.remove(); });
    d.showModal();
  });
}

/** Petite fenêtre d'information (définition d'un terme…). */
export function informer({ titre, html, lien = null }) {
  const d = document.createElement('dialog');
  d.className = 'dialog';
  d.setAttribute('aria-labelledby', 'dialog-titre');
  d.innerHTML = `<form method="dialog" class="stack">
    <h2 id="dialog-titre">${esc(titre)}</h2>
    <div class="stack">${html}</div>
    <div class="cluster">${lien ? `<a class="btn btn--secondary" href="${esc(lien.href)}">${esc(lien.texte)}</a>` : ''}
      <button class="btn btn--primary" value="ok" autofocus>Fermer</button></div></form>`;
  document.body.append(d);
  d.addEventListener('close', () => d.remove());
  d.addEventListener('click', e => { if (e.target.closest('a')) d.close(); });
  d.showModal();
}

// ---------- Typographie française, appliquée à l'affichage ----------
/** Espaces insécables (avant ; : ! ? », après «) et apostrophe typographique. */
export const typo = s => s
  .replace(/ ([;!?])/g, '\u202F$1')
  .replace(/ :/g, '\u00A0:')
  .replace(/« /g, '«\u00A0').replace(/ »/g, '\u00A0»')
  .replace(/(\p{L})'(\p{L})/gu, '$1’$2');

const IGNORER = new Set(['SCRIPT', 'STYLE', 'TEXTAREA', 'CODE', 'PRE']);
/** Corrige tous les nœuds texte d'un sous-arbre (ne touche ni aux attributs ni aux champs de saisie). */
export function typographier(racine) {
  if (racine.nodeType === 3) { if (!IGNORER.has(racine.parentNode?.nodeName)) { const t = typo(racine.data); if (t !== racine.data) racine.data = t; } return; }
  if (racine.nodeType !== 1 || IGNORER.has(racine.nodeName)) return;
  const w = document.createTreeWalker(racine, NodeFilter.SHOW_TEXT, { acceptNode: n => n.parentNode.closest?.('script,style,textarea,code,pre') ? 2 : 1 });
  for (let n = w.nextNode(); n; n = w.nextNode()) { const t = typo(n.data); if (t !== n.data) n.data = t; }
}
