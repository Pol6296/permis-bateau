import { esc, icone, bouton, sansAccent } from '../dom.js';

export function glossaire(ctx, [cible]) {
  const { etat, donnees, index } = ctx;
  const termes = donnees.glossaire;
  const favoris = new Set(etat.favoris);
  const lettres = [...new Set(termes.map(g => sansAccent(g.terme)[0].toUpperCase()))];
  const parLettre = lettres.map(L => [L, termes.filter(g => sansAccent(g.terme)[0].toUpperCase() === L)]);

  const entree = g => {
    const fav = favoris.has(g.terme);
    const lecons = (g.lecons || []).map(id => index.lecons.get(id)).filter(Boolean);
    const voir = (g.voirAussi || []).map(t => donnees.glossaire.find(x => sansAccent(x.terme) === sansAccent(t))).filter(Boolean);
    return `<div class="glossary-entry ${g.slug === cible ? 'is-target' : ''}" id="terme-${g.slug}" data-recherche="${esc(sansAccent(g.terme + ' ' + g.definition))}" data-fav="${fav ? 1 : 0}" tabindex="-1">
      <dt><h3>${esc(g.terme)}</h3></dt>
      <dd class="stack">
        ${ctx.texte(g.definition)}
        ${g.visuel && ctx.visuelExiste(g.visuel) ? `<details class="glossary-visual"><summary>Voir le schéma</summary>${ctx.visuel(g.visuel)}</details>` : ''}
        ${lecons.length ? `<p class="muted">Vu dans : ${lecons.map(({ lecon }) => `<a href="#/lecon/${lecon.id}">${esc(lecon.titre)}</a>`).join(', ')}</p>` : ''}
        ${voir.length ? `<p class="muted">Voir aussi : ${voir.map(v => `<a href="#/glossaire/${v.slug}">${esc(v.terme)}</a>`).join(', ')}</p>` : ''}
        <p><button type="button" class="btn btn--quiet btn--small" data-action="favori" data-terme="${esc(g.terme)}" aria-pressed="${fav}">${icone(fav ? 'etoilePleine' : 'etoile')}<span>${fav ? 'Retirer de mes favoris' : 'Ajouter à mes favoris'}</span></button></p>
      </dd></div>`;
  };

  const html = `
    <header class="page-head">
      <h1>Glossaire</h1>
      <p class="lede">${termes.length} mots du bord expliqués simplement. Ajoutez en favori ceux que vous voulez réviser.</p>
    </header>
    <div class="glossary-tools stack">
      <div class="field">
        <label for="recherche">Rechercher un mot</label>
        <input id="recherche" type="search" autocomplete="off" placeholder="Par exemple : tribord, cardinale, CROSS" aria-describedby="nb-resultats">
        <p class="hint" id="nb-resultats" aria-live="polite"></p>
      </div>
      <div class="cluster">
        <label class="toggle"><input type="checkbox" id="favoris-seuls"> Mes favoris uniquement (${favoris.size})</label>
        ${bouton(favoris.size ? `Réviser mes favoris (${favoris.size})` : 'Réviser 10 mots au hasard', 'reviser', { style: 'secondary', icon: 'reprendre' })}
      </div>
      <nav aria-label="Lettres" class="alphabet">${lettres.map(L => `<a href="#/glossaire/lettre-${L}" data-lettre="${L}">${L}</a>`).join('')}</nav>
    </div>
    <section id="flash" class="flashcard" hidden aria-live="polite"></section>
    <div class="glossary">
      ${parLettre.map(([L, gs]) => `<section class="glossary-letter" id="lettre-${L}" aria-labelledby="h-${L}"><h2 id="h-${L}">${L}</h2><dl>${gs.map(entree).join('')}</dl></section>`).join('')}
    </div>
    <p class="empty-state" id="aucun" hidden>Aucun mot ne correspond. Essayez un autre mot ou retirez le filtre des favoris.</p>`;

  const ancre = cible?.startsWith('lettre-') ? `#${cible}` : cible ? `#terme-${cible}` : null;
  return {
    titre: 'Glossaire', nav: 'glossaire', html, ancre,
    apres(page) {
      const champ = page.querySelector('#recherche');
      const favSeuls = page.querySelector('#favoris-seuls');
      const nb = page.querySelector('#nb-resultats');
      const filtrer = () => {
        const v = sansAccent(champ.value.trim());
        let total = 0;
        for (const s of page.querySelectorAll('.glossary-letter')) {
          let visibles = 0;
          for (const e of s.querySelectorAll('.glossary-entry')) {
            const ok = (!v || e.dataset.recherche.includes(v)) && (!favSeuls.checked || e.dataset.fav === '1');
            e.hidden = !ok; if (ok) visibles++;
          }
          s.hidden = !visibles; total += visibles;
        }
        page.querySelector('#aucun').hidden = total > 0;
        nb.textContent = v || favSeuls.checked ? `${total} mot${total > 1 ? 's' : ''} trouvé${total > 1 ? 's' : ''}` : '';
      };
      champ.addEventListener('input', filtrer);
      favSeuls.addEventListener('change', filtrer);
      page.querySelector('.alphabet').addEventListener('click', e => {
        const a = e.target.closest('[data-lettre]');
        if (!a) return;
        e.preventDefault();
        const s = page.querySelector('#lettre-' + a.dataset.lettre);
        s?.scrollIntoView({ block: 'start' }); s?.querySelector('h2')?.setAttribute('tabindex', '-1'); s?.querySelector('h2')?.focus({ preventScroll: true });
      });

      // Révision par cartes : le mot, puis la définition, puis « je savais » / « à revoir ».
      const flash = page.querySelector('#flash');
      let paquet = [], i = 0, sues = 0;
      const carte = () => {
        if (i >= paquet.length) {
          flash.innerHTML = `<h2>Révision terminée</h2><p>Vous connaissiez ${sues} mot${sues > 1 ? 's' : ''} sur ${paquet.length}. Les mots « à revoir » sont gardés dans vos favoris.</p>${bouton('Fermer la révision', 'fermer', { style: 'secondary' })}`;
          flash.querySelector('button').focus();
          return;
        }
        const g = paquet[i];
        flash.innerHTML = `<p class="eyebrow">Mot ${i + 1} sur ${paquet.length}</p><h2 tabindex="-1">${esc(g.terme)}</h2>
          <p class="muted">Rappelez-vous la définition, puis vérifiez.</p>
          <details class="reveal"><summary>Afficher la définition</summary>${ctx.texte(g.definition)}
            <div class="cluster">${bouton('Je savais', 'su', { style: 'primary', icon: 'ok' })}${bouton('À revoir', 'pas-su', { style: 'secondary' })}</div></details>
          ${bouton('Arrêter', 'fermer', { style: 'quiet' })}`;
        flash.querySelector('h2').focus();
      };
      page.addEventListener('click', e => {
        const b = e.target.closest('[data-action]');
        if (!b) return;
        const a = b.dataset.action;
        if (a === 'favori') {
          const t = b.dataset.terme;
          const k = etat.favoris.indexOf(t);
          if (k >= 0) etat.favoris.splice(k, 1); else etat.favoris.push(t);
          ctx.sauver();
          const fav = k < 0;
          b.setAttribute('aria-pressed', String(fav));
          b.innerHTML = `${icone(fav ? 'etoilePleine' : 'etoile')}<span>${fav ? 'Retirer de mes favoris' : 'Ajouter à mes favoris'}</span>`;
          b.closest('.glossary-entry').dataset.fav = fav ? '1' : '0';
          page.querySelector('label.toggle').lastChild.textContent = ` Mes favoris uniquement (${etat.favoris.length})`;
          ctx.annoncer(fav ? `${t} ajouté aux favoris.` : `${t} retiré des favoris.`);
        }
        if (a === 'reviser') {
          const base = etat.favoris.length ? donnees.glossaire.filter(g => etat.favoris.includes(g.terme)) : [...donnees.glossaire].sort(() => Math.random() - 0.5).slice(0, 10);
          paquet = base.sort((x, y) => (etat.revuGlossaire[x.terme] || 0) - (etat.revuGlossaire[y.terme] || 0)); i = 0; sues = 0;
          flash.hidden = false; flash.scrollIntoView({ block: 'start' }); carte();
        }
        if (a === 'su' || a === 'pas-su') {
          const g = paquet[i];
          etat.revuGlossaire[g.terme] = Date.now();
          if (a === 'su') sues++;
          else if (!etat.favoris.includes(g.terme)) etat.favoris.push(g.terme);
          ctx.sauver(); i++; carte();
        }
        if (a === 'fermer') { flash.hidden = true; flash.innerHTML = ''; page.querySelector('[data-action="reviser"]').focus(); }
      });
    }
  };
}
