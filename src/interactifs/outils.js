// Outils communs aux interactifs (Mission 3). Pas de dépendance, pas d'import dynamique.
let compteur = 0;
export const uid = (p = 'ix') => `${p}-${(++compteur).toString(36)}`;

export const esc = (s) => String(s)
  .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

/** Vrai si la personne a demandé à réduire les animations. */
export const mouvementReduit = () => typeof matchMedia === 'function' && matchMedia('(prefers-reduced-motion: reduce)').matches;

/** Enveloppe commune : titre, consigne, puis le contenu. */
export const enveloppe = ({ titre, aide, corps, classe = '' }) => `
  <div class="interactif">
    <h3 class="interactif__titre">${esc(titre)}</h3>
    ${aide ? `<p class="interactif__aide">${esc(aide)}</p>` : ''}
    <div class="ix ${classe}">${corps}</div>
  </div>`;

/**
 * Groupe de boutons radio présentés comme des boutons (clavier : flèches, comme des radios natives).
 * options : [{ valeur, libelle, pastille? }]
 */
export function segmented({ nom, legende, options, choisi }) {
  return `<fieldset class="segmented">
    <legend>${esc(legende)}</legend>
    ${options.map((o) => `<label>${o.pastille ? `<span class="segmented__pastille" style="background:${o.pastille}" aria-hidden="true"></span>` : ''}<input type="radio" name="${nom}" value="${esc(o.valeur)}"${o.valeur === choisi ? ' checked' : ''}><span>${esc(o.libelle)}</span></label>`).join('')}
  </fieldset>`;
}

/** Formatage français d'un nombre. */
export const nombre = (n, decimales = 0) => n.toLocaleString('fr-FR', { minimumFractionDigits: decimales, maximumFractionDigits: decimales });
