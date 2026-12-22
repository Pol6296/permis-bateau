import { esc, icone } from '../dom.js';

export function examenOfficiel(ctx) {
  const { demarches, ressources, examen } = ctx.donnees;
  const html = `
    <header class="page-head">
      <h1>Passer le vrai permis</h1>
      <p class="lede">Les démarches, la formation obligatoire et le déroulement de l'épreuve théorique, étape par étape. Les informations sont datées et sourcées ; vérifiez-les auprès de votre bateau-école avant de vous inscrire.</p>
    </header>
    <div class="grid-2 grid-2--wide-left">
      <section aria-labelledby="etapes" class="stack">
        <h2 id="etapes">Les étapes</h2>
        <ol class="steps steps--numbered">${demarches.map(d => `<li class="stack">
          <h3>${esc(d.titre)}</h3>
          ${ctx.texte(d.texte)}
          ${d.conseils?.length ? `<ul class="tips">${d.conseils.map(c => `<li>${ctx.texte(c).replace(/^<p>|<\/p>$/g, '')}</li>`).join('')}</ul>` : ''}
          ${ctx.sources(d.sources)}
        </li>`).join('')}</ol>
      </section>
      <aside class="stack side">
        <section class="exam-facts" aria-labelledby="epreuve">
          <h2 id="epreuve">L'épreuve théorique en bref</h2>
          <dl class="figures">
            <div><dt>Questions</dt><dd>${examen.nbQuestions}</dd></div>
            <div><dt>Pour réussir</dt><dd>${examen.seuil} bonnes réponses <span class="muted">(${examen.erreursMax} erreurs au plus)</span></dd></div>
          </dl>
          ${ctx.sources(examen.sources)}
          <p><a class="link-arrow" href="#/examens">S'entraîner dans ces conditions${icone('fleche')}</a></p>
        </section>
        ${ressources?.length ? `<section aria-labelledby="liens"><h2 id="liens">Liens utiles</h2><ul class="resource-list">${ressources.map(r => `<li>
            <a href="${esc(r.url)}" target="_blank" rel="noopener noreferrer">${esc(r.titre)}${icone('lien')}<span class="visually-hidden"> (nouvelle fenêtre)</span></a>
            ${r.description ? `<p class="muted">${esc(r.description)}</p>` : ''}</li>`).join('')}</ul></section>` : ''}
      </aside>
    </div>`;
  return { titre: 'Passer le vrai permis', nav: 'examen-officiel', html };
}

export function sourcesVue(ctx) {
  const { sources, programme, questions, modules } = ctx.donnees;
  const liste = Object.entries(sources).sort((a, b) => a[1].titre.localeCompare(b[1].titre, 'fr'));
  const html = `
    <header class="page-head">
      <h1>Sources et méthode</h1>
      <p class="lede">Les leçons et les explications s'appuient sur les textes officiels en vigueur et sur les organismes publics compétents. Chaque source indique sa date de consultation.</p>
    </header>
    <section class="stack measure" aria-labelledby="methode">
      <h2 id="methode">Notre méthode</h2>
      <ul>
        <li>Le programme suivi est celui de l'épreuve théorique de l'<strong>option côtière</strong> du permis plaisance (arrêté du 28 septembre 2007 modifié).</li>
        <li>Toutes les questions sont <strong>originales</strong>, rédigées pour ce site. Elles ne reprennent pas la banque officielle, qui n'est pas publique.</li>
        <li>Chaque réponse est expliquée et rattachée à une source. Les schémas sont simplifiés : ne les utilisez jamais pour naviguer.</li>
        <li>Les règles locales (vitesse, zones, pêche) varient selon les préfectures maritimes : consultez les arrêtés de votre zone avant de sortir.</li>
      </ul>
    </section>
    <section aria-labelledby="prog">
      <h2 id="prog">Le programme et sa couverture</h2>
      <div class="table-wrap"><table>
        <thead><tr><th scope="col">Thème du programme</th><th scope="col">Modules du site</th><th scope="col">Questions</th></tr></thead>
        <tbody>${programme.map(t => `<tr><td>${esc(t.intitule || t.id)}${t.notes ? `<br><span class="muted">${esc(t.notes)}</span>` : ''}</td>
          <td>${(t.modules || []).map(id => modules.find(m => m.id === id)).filter(Boolean).map(m => `<a href="#/cours/${m.id}">${esc(m.titre)}</a>`).join(', ')}</td>
          <td>${questions.filter(q => q.theme === t.id).length}</td></tr>`).join('')}</tbody></table></div>
    </section>
    <section aria-labelledby="reg">
      <h2 id="reg">Registre des sources</h2>
      <ul class="source-register">${liste.map(([k, s]) => `<li>
        <a href="${esc(s.url)}" target="_blank" rel="noopener noreferrer">${esc(s.titre)}${icone('lien')}<span class="visually-hidden"> (nouvelle fenêtre)</span></a>
        <p class="muted">${[s.editeur, s.version, s.consulte ? `consulté le ${new Date(s.consulte).toLocaleDateString('fr-FR')}` : '', s.verification].filter(Boolean).map(esc).join(' · ')}</p></li>`).join('')}</ul>
    </section>`;
  return { titre: 'Sources et méthode', nav: 'sources', html };
}
