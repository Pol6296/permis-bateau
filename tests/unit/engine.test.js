// Tests du moteur sur un jeu de données synthétique (indépendant des contenus rédigés).
import { test } from 'node:test';
import assert from 'node:assert/strict';
import {
  estJuste, etapesJustes, estRepondue, enregistrerReponse, maitrise, questionsAReviser, repartir, composerSerie,
  creerSession, terminerSession, noterSession, niveauDiagnostic, suggestionNiveau, prochaineEtape, validerContenus, JOUR
} from '../../src/core/engine.js';
import { etatInitial, charger, sauvegarder, importer, exporter, nettoyer, stockageMemoire, CLE } from '../../src/core/store.js';

// --- Jeu de données synthétique ---
const programme = [
  { id: 't1', poidsExamen: 3, sources: ['s'] }, { id: 't2', poidsExamen: 2, sources: ['s'] },
  { id: 't3', poidsExamen: 1, sources: ['s'] }, { id: 't4', poidsExamen: 1, sources: ['s'] }
];
const modules = ['m1', 'm2', 'm3'].map((id, i) => ({ id, titre: 'Module ' + id, lecons: [1, 2].map(n => ({ id: `${id}-l${n}`, niveau: 1, blocs: [{ type: 'texte', texte: 'x' }], sources: ['s'], themes: [] })) }));
const questions = [];
let k = 0;
for (const m of modules) for (const t of programme) for (const d of [1, 2, 3]) for (let r = 0; r < 4; r++) {
  questions.push({ id: `q${k++}`, module: m.id, theme: t.id, difficulte: d, type: r === 3 ? 'multi' : 'choix', options: ['a', 'b', 'c', 'd'], correct: r === 3 ? [0, 2] : [1], explication: 'e', sources: ['s'], lecon: `${m.id}-l1` });
}
questions.push({ id: 'qa', module: 'm1', theme: 't1', difficulte: 2, type: 'association', paires: [['a', '1'], ['b', '2'], ['c', '3']], explication: 'e', sources: ['s'] });
questions.push({ id: 'qs', module: 'm1', theme: 't1', difficulte: 3, type: 'scenario', contexte: 'c', etapes: [{ enonce: 'e1', options: ['x', 'y'], correct: [0], explication: 'e' }, { enonce: 'e2', options: ['x', 'y'], correct: [1], explication: 'e' }], sources: ['s'] });
const parId = new Map(questions.map(q => [q.id, q]));
const seq = (() => { let s = 7; return () => (s = (s * 16807) % 2147483647) / 2147483647; })();
const bonne = q => q.type === 'association' ? q.paires.map((_, i) => i) : q.type === 'scenario' ? q.etapes.map(e => e.correct) : q.correct;
const mauvaise = q => q.type === 'association' ? [1, 0, 2] : q.type === 'scenario' ? [[1], [1]] : [q.options.findIndex((_, i) => !q.correct.includes(i))];

test('correction stricte de chaque type de question', () => {
  const [choix, multi] = [questions[0], questions[3]];
  assert.equal(estJuste(choix, [1]), true);
  assert.equal(estJuste(choix, [0]), false);
  assert.equal(estJuste(choix, [1, 0]), false);
  assert.equal(estJuste(multi, [2, 0]), true);
  assert.equal(estJuste(multi, [0]), false, 'une réponse incomplète est fausse');
  assert.equal(estJuste(multi, [0, 2, 3]), false, 'une case de trop est fausse');
  assert.equal(estJuste(multi, [0, 0]), false);
  assert.equal(estJuste(choix, undefined), false);
  const qa = parId.get('qa'), qs = parId.get('qs');
  assert.equal(estJuste(qa, [0, 1, 2]), true);
  assert.equal(estJuste(qa, [1, 0, 2]), false);
  assert.equal(estRepondue(qa, [0, -1, 2]), false);
  assert.equal(estJuste(qs, [[0], [1]]), true);
  assert.equal(estJuste(qs, [[0], [0]]), false);
  assert.equal(etapesJustes(qs, [[0], [0]]), 1);
});

test('révision espacée : une erreur revient tout de suite, une réussite s\'espace', () => {
  const etat = etatInitial(0), q = questions[0];
  enregistrerReponse(etat, q, false, 0);
  assert.equal(etat.reponses[q.id].boite, 0);
  assert.deepEqual(questionsAReviser(etat, questions, 0).erreurs.map(x => x.id), [q.id]);
  enregistrerReponse(etat, q, true, 0);
  assert.equal(etat.reponses[q.id].boite, 1);
  assert.equal(etat.reponses[q.id].prochaine, JOUR);
  assert.equal(questionsAReviser(etat, questions, 0).toutes.length, 0);
  assert.equal(questionsAReviser(etat, questions, JOUR).echues.length, 1, 'elle revient à échéance');
  for (let i = 0; i < 6; i++) enregistrerReponse(etat, q, true, 0);
  assert.equal(etat.reponses[q.id].boite, 4, 'la boîte plafonne à 4');
});

test('maîtrise : exige une couverture suffisante et chute après une erreur', () => {
  const etat = etatInitial(0), qs = questions.filter(q => q.theme === 't1' && q.module === 'm1');
  assert.equal(maitrise(etat, qs).statut, 'nouveau');
  enregistrerReponse(etat, qs[0], true, 0);
  const une = maitrise(etat, qs, 8);
  assert.ok(une.pourcent < 20, 'une seule bonne réponse ne suffit pas à maîtriser un thème');
  for (const q of qs.slice(0, 8)) for (let i = 0; i < 4; i++) enregistrerReponse(etat, q, true, 0);
  assert.equal(maitrise(etat, qs, 8).pourcent, 100);
  assert.equal(maitrise(etat, qs, 8).statut, 'acquis');
  enregistrerReponse(etat, qs[0], false, 0);
  assert.ok(maitrise(etat, qs, 8).pourcent < 100);
  assert.equal(maitrise(etat, qs, 8).erreurs, 1);
});

test('répartition au plus fort reste', () => {
  assert.deepEqual(repartir(10, { 1: 0.6, 2: 0.3, 3: 0.1 }), { 1: 6, 2: 3, 3: 1 });
  const r = repartir(40, { a: 3, b: 2, c: 1, d: 1 });
  assert.equal(Object.values(r).reduce((s, v) => s + v, 0), 40);
});

test('les niveaux modifient réellement la difficulté des séries', () => {
  const moyenne = niveau => {
    const etat = etatInitial(0); etat.profil.niveau = niveau;
    const serie = composerSerie({ questions, programme, modules, etat, mode: 'entrainement', random: seq, maintenant: 0 });
    assert.equal(serie.length, 10);
    assert.equal(new Set(serie.map(q => q.id)).size, 10);
    return serie.reduce((s, q) => s + q.difficulte, 0) / serie.length;
  };
  const [d, i, e] = [1, 2, 3].map(moyenne);
  assert.ok(d < i && i < e, `moyennes ${d} < ${i} < ${e}`);
  const etat = etatInitial(0);
  assert.ok(composerSerie({ questions, etat, mode: 'entrainement', difficulte: 3, random: seq }).every(q => q.difficulte === 3));
  assert.ok(composerSerie({ questions, etat, mode: 'entrainement', module: 'm2', random: seq }).every(q => q.module === 'm2'));
});

test('l\'entraînement privilégie les questions jamais vues et les erreurs', () => {
  const etat = etatInitial(0);
  const pool = questions.filter(q => q.module === 'm1' && q.difficulte === 1);
  for (const q of pool.slice(0, 10)) for (let i = 0; i < 3; i++) enregistrerReponse(etat, q, true, 0);
  enregistrerReponse(etat, pool[0], false, 0);
  const serie = composerSerie({ questions, etat, mode: 'entrainement', module: 'm1', difficulte: 1, random: seq, maintenant: 0 });
  assert.ok(serie.some(q => q.id === pool[0].id), 'l\'erreur revient');
  assert.ok(serie.filter(q => !etat.reponses[q.id]).length >= 5, 'les questions nouvelles sont prioritaires');
});

test('révision ciblée : les erreurs d\'abord, rien si tout est su', () => {
  const etat = etatInitial(0);
  assert.equal(composerSerie({ questions, etat, mode: 'revision' }).length, 0);
  enregistrerReponse(etat, questions[5], false, 0);
  enregistrerReponse(etat, questions[9], false, 10);
  assert.deepEqual(composerSerie({ questions, etat, mode: 'revision', maintenant: 20 }).map(q => q.id), [questions[5].id, questions[9].id]);
});

test('examen blanc : 40 questions au format de l\'épreuve, tous les thèmes, renouvelées', () => {
  const etat = etatInitial(0);
  const serie = composerSerie({ questions, programme, modules, etat, mode: 'examen', random: seq, config: { nbQuestions: 40 } });
  assert.equal(serie.length, 40);
  assert.equal(new Set(serie.map(q => q.id)).size, 40);
  assert.ok(serie.every(q => ['choix', 'multi', 'visuel'].includes(q.type)), 'ni association ni scénario en examen');
  assert.equal(new Set(serie.map(q => q.theme)).size, programme.length);
  const parTheme = t => serie.filter(q => q.theme === t).length;
  assert.ok(parTheme('t1') > parTheme('t4'), 'les poids du programme sont respectés');
  etat.historique.push({ mode: 'examen', ids: serie.map(q => q.id) });
  const suivante = composerSerie({ questions, programme, modules, etat, mode: 'examen', random: seq });
  const communes = suivante.filter(q => serie.some(s => s.id === q.id)).length;
  assert.ok(communes < 20, `le second examen se renouvelle (${communes} communes)`);
});

test('score, seuil de 35/40 et thèmes à revoir après remise', () => {
  const etat = etatInitial(0);
  const serie = composerSerie({ questions, programme, modules, etat, mode: 'examen', random: seq });
  etat.session = creerSession({ mode: 'examen', questions: serie, maintenant: 0 });
  serie.forEach((q, i) => { etat.session.reponses[q.id] = i < 35 ? bonne(q) : mauvaise(q); });
  const entree = terminerSession(etat, parId, { seuil: 35, maintenant: 1000 });
  assert.equal(entree.juste, 35);
  assert.equal(entree.total, 40);
  assert.equal(entree.reussi, true);
  assert.ok(entree.aRevoir.length >= 1);
  assert.equal(etat.session, null);
  assert.equal(Object.keys(etat.reponses).length, 40, 'les réponses d\'examen alimentent la maîtrise');
  etat.session = creerSession({ mode: 'final', questions: serie, maintenant: 0 });
  serie.forEach((q, i) => { if (i < 34) etat.session.reponses[q.id] = bonne(q); });
  const echec = terminerSession(etat, parId, { seuil: 35 });
  assert.equal(echec.juste, 34);
  assert.equal(echec.reussi, false, '34/40 est un échec');
  assert.equal(etat.historique.length, 2);
});

test('diagnostic : une question par module et niveau conseillé', () => {
  for (const [part, attendu] of [[0, 1], [0.6, 2], [1, 3]]) {
    const etat = etatInitial(0);
    const serie = composerSerie({ questions, programme, modules, etat, mode: 'diagnostic', random: seq });
    assert.ok(serie.length >= modules.length);
    for (const m of modules) assert.ok(serie.some(q => q.module === m.id));
    etat.session = creerSession({ mode: 'diagnostic', questions: serie });
    const tries = [...serie].sort((a, b) => b.difficulte - a.difficulte);
    tries.slice(0, Math.round(serie.length * part)).forEach(q => { etat.session.reponses[q.id] = bonne(q); });
    const entree = terminerSession(etat, parId);
    assert.equal(etat.profil.niveau, attendu, `part ${part}`);
    assert.equal(entree.niveauConseille, attendu);
    assert.equal(etat.profil.diagnosticFait, true);
  }
  assert.equal(niveauDiagnostic([]), 1);
});

test('proposition de changement de niveau après deux séries', () => {
  const etat = etatInitial(0);
  etat.historique.push({ mode: 'entrainement', niveau: 1, juste: 9, total: 10 }, { mode: 'entrainement', niveau: 1, juste: 10, total: 10 });
  assert.equal(suggestionNiveau(etat).vers, 2);
  etat.profil.niveau = 2;
  etat.historique.push({ mode: 'entrainement', niveau: 2, juste: 3, total: 10 }, { mode: 'entrainement', niveau: 2, juste: 4, total: 10 });
  assert.equal(suggestionNiveau(etat).vers, 1);
  etat.historique.push({ mode: 'entrainement', niveau: 2, juste: 7, total: 10 });
  assert.equal(suggestionNiveau(etat), null);
});

test('parcours guidé : débutant leçon par leçon, puis exercice, révision et examen', () => {
  const etat = etatInitial(0);
  let etape = prochaineEtape(etat, modules, questions, 0);
  assert.equal(etape.type, 'lecon');
  assert.equal(etape.lecon.id, 'm1-l1');
  for (const l of modules[0].lecons) etat.lecons[l.id] = { terminee: true };
  etape = prochaineEtape(etat, modules, questions, 0);
  assert.equal(etape.type, 'exercice');
  assert.equal(etape.module.id, 'm1');
  for (const q of questions.slice(0, 8)) enregistrerReponse(etat, q, false, 0);
  assert.equal(prochaineEtape(etat, modules, questions, 0).type, 'revision');
  const expert = etatInitial(0); expert.profil.niveau = 3;
  assert.equal(prochaineEtape(expert, modules, questions, 0).type, 'examen', 'l\'expert commence par se mesurer');
});

test('persistance : sauvegarde, rechargement, session en cours, état corrompu, export/import', () => {
  const stockage = stockageMemoire();
  const etat = etatInitial(0);
  etat.profil.prenom = 'Jean'; etat.profil.niveau = 2;
  etat.lecons['m1-l1'] = { terminee: true, date: 1 };
  etat.favoris.push('Bâbord');
  etat.session = creerSession({ mode: 'entrainement', questions: questions.slice(0, 10), maintenant: 0 });
  etat.session.position = 3; etat.session.reponses.q0 = [1];
  assert.equal(sauvegarder(stockage, etat), true);
  const { etat: relu, statut } = charger(stockage);
  assert.equal(statut, 'ok');
  assert.deepEqual(relu, etat);
  stockage.setItem(CLE, '{pas du json');
  assert.equal(charger(stockage).statut, 'illisible');
  stockage.setItem(CLE, JSON.stringify({ version: 2, profil: { niveau: 9 }, historique: 'x' }));
  const repare = charger(stockage).etat;
  assert.equal(repare.profil.niveau, 1);
  assert.deepEqual(repare.historique, []);
  assert.deepEqual(importer(exporter(etat)), etat);
  assert.throws(() => importer('{"application":"autre"}'));
  const plein = { getItem: () => null, setItem: () => { throw new Error('quota'); } };
  assert.equal(sauvegarder(plein, etat), false);
  nettoyer(etat, new Set(['q1', 'q2']));
  assert.deepEqual(etat.session.ids, ['q1', 'q2']);
  assert.equal(etat.session.position, 1);
});

test('validation des contenus : détecte les références cassées', () => {
  const sources = { s: {} };
  assert.deepEqual(validerContenus({ modules, questions, glossaire: [], programme, sources }), []);
  const casse = [...questions, { id: 'q0', module: 'mx', theme: 'tx', difficulte: 4, type: 'choix', options: ['a'], correct: [3], sources: ['inconnue'] }];
  const erreurs = validerContenus({ modules, questions: casse, glossaire: [{ terme: 'X', definition: 'y', lecons: ['nope'] }], programme, sources });
  for (const motif of ['double', 'module inconnu', 'thème inconnu', 'difficulté', 'source inconnue', 'réponse attendue', 'leçon inconnue']) {
    assert.ok(erreurs.some(e => e.includes(motif)), motif);
  }
});
