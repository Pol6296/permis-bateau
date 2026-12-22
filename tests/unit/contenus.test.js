// Contrôles des contenus réels : références, couverture du programme, richesse de la banque, visuels.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import * as donnees from '../../src/data/index.js';
import { catalogue, rendreVisuel } from '../../src/visuals/index.js';
import { interactifs } from '../../src/interactifs/index.js';
import { validerContenus, composerSerie, estEligibleExamen } from '../../src/core/engine.js';
import { etatInitial } from '../../src/core/store.js';

const { modules, questions, glossaire, programme, sources } = donnees;
const base = c => String(c).split('?')[0];

test('toutes les références internes sont valides', () => {
  const erreurs = validerContenus({ ...donnees, visuels: c => catalogue[base(c)], interactifs: Object.keys(interactifs) });
  assert.deepEqual(erreurs, []);
});

test('chaque visuel se dessine, en version normale et masquée, avec une description accessible', () => {
  for (const [cle, info] of Object.entries(catalogue)) {
    assert.ok(info.titre && info.alt, `${cle} : titre et alt`);
    for (const masque of [false, true]) {
      const svg = rendreVisuel(cle, { masque });
      assert.match(svg, /^<svg[\s>]/, `${cle} commence par <svg`);
      assert.match(svg, /viewBox=/, `${cle} a un viewBox`);
      assert.match(svg, /role="img"/, `${cle} a role=img`);
    }
  }
});

test('la banque de questions est riche et variée', () => {
  assert.ok(questions.length >= 380, `${questions.length} questions (380 attendues)`);
  const types = t => questions.filter(q => q.type === t).length;
  assert.ok(types('visuel') >= 50, `visuel : ${types('visuel')}`);
  assert.ok(types('association') >= 20, `association : ${types('association')}`);
  assert.ok(types('scenario') >= 15, `scenario : ${types('scenario')}`);
  for (const d of [1, 2, 3]) assert.ok(questions.filter(q => q.difficulte === d).length >= 60, `difficulté ${d}`);
  for (const m of modules) assert.ok(questions.filter(q => q.module === m.id).length >= 15, `module ${m.id}`);
  assert.ok(glossaire.length >= 150, `${glossaire.length} termes`);
});

test('chaque thème du programme est enseigné et évalué', () => {
  for (const t of programme) {
    const enseigne = modules.some(m => m.lecons.some(l => (l.themes || []).includes(t.id)));
    const evalue = questions.some(q => q.theme === t.id);
    if (t.horsProgramme) continue;
    assert.ok(enseigne, `thème ${t.id} sans leçon`);
    assert.ok(evalue, `thème ${t.id} sans question`);
  }
});

test('chaque réponse est justifiée et sourcée ; pas de doublon d\'énoncé', () => {
  const vus = new Map();
  for (const q of questions) {
    assert.ok([].concat(q.sources || []).length, `${q.id} : source`);
    if (q.type === 'scenario') q.etapes.forEach((e, i) => assert.ok(e.explication.length > 20, `${q.id} étape ${i + 1}`));
    else assert.ok(q.explication.length > 30, `${q.id} : explication trop courte`);
    if (q.options) assert.equal(new Set(q.options).size, q.options.length, `${q.id} : options en double`);
    const cle = (q.enonce || q.contexte).toLowerCase().trim();
    assert.ok(!vus.has(cle) || q.visuel !== parId(vus.get(cle)).visuel, `${q.id} : même énoncé que ${vus.get(cle)}`);
    vus.set(cle, q.id);
  }
  function parId(id) { return questions.find(x => x.id === id); }
});

test('chaque leçon a des objectifs, des points clés et des sources', () => {
  for (const m of modules) for (const l of m.lecons) {
    assert.ok(l.objectifs?.length, `${l.id} : objectifs`);
    assert.ok(l.pointsCles?.length, `${l.id} : points clés`);
    assert.ok([].concat(l.sources || []).length, `${l.id} : sources`);
  }
});

test('les sources ont une URL https et une date de consultation', () => {
  for (const [k, s] of Object.entries(sources)) {
    assert.match(s.url, /^https:\/\//, k);
    assert.match(String(s.consulte), /^\d{4}-\d{2}-\d{2}$/, `${k} : date`);
  }
});

test('on peut composer de nombreux examens blancs différents', () => {
  const eligibles = questions.filter(estEligibleExamen);
  assert.ok(eligibles.length >= 300, `${eligibles.length} questions au format de l'examen`);
  const etat = etatInitial(0);
  const vus = new Set();
  for (let i = 0; i < 5; i++) {
    const serie = composerSerie({ questions, programme, modules, etat, mode: 'examen' });
    assert.equal(serie.length, 40);
    serie.forEach(q => vus.add(q.id));
    etat.historique.push({ mode: 'examen', ids: serie.map(q => q.id) });
  }
  assert.ok(vus.size >= 150, `${vus.size} questions différentes sur 5 examens`);
});
