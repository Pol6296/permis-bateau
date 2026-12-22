// Moteur pédagogique : correction, maîtrise, révision espacée, composition des séries et des examens.
// Fonctions pures autant que possible : l'aléatoire et l'heure sont injectables pour les tests.

export const NIVEAUX = {
  1: { nom: 'Débutant', melange: { 1: 0.6, 2: 0.3, 3: 0.1 },
       conseil: 'Lisez chaque leçon avant ses exercices. Prenez votre temps : la régularité compte plus que la vitesse.' },
  2: { nom: 'Initié', melange: { 1: 0.25, 2: 0.5, 3: 0.25 },
       conseil: 'Alternez exercices et révisions. Revenez à la leçon dès qu\'un thème résiste.' },
  3: { nom: 'Expert', melange: { 1: 0.1, 2: 0.3, 3: 0.6 },
       conseil: 'Travaillez vos points faibles et passez des examens blancs chronométrés.' }
};

export const JOUR = 86_400_000;
// Intervalles de la révision espacée (boîtes de Leitner 0 à 4), en jours.
export const INTERVALLES = [0, 1, 3, 7, 16];
export const TAILLE_SERIE = 10;
export const TAILLE_REVISION = 15;
export const TYPES_EXAMEN = new Set(['choix', 'multi', 'visuel']);

// ---------- Utilitaires ----------
export function melanger(items, random = Math.random) {
  const r = [...items];
  for (let i = r.length - 1; i > 0; i--) {
    const j = Math.floor(random() * (i + 1));
    [r[i], r[j]] = [r[j], r[i]];
  }
  return r;
}

const memeEnsemble = (a, b) => Array.isArray(a) && Array.isArray(b) && a.length === b.length
  && new Set(a).size === a.length && b.every(x => a.includes(x));

export const estEligibleExamen = q => q.examen !== false && TYPES_EXAMEN.has(q.type);

// ---------- Correction ----------
/**
 * Réponse attendue selon le type :
 * - choix / multi / visuel : tableau d'indices cochés
 * - association : tableau r où r[i] = indice (dans q.paires) de l'élément de droite associé à la paire i
 * - scenario : tableau de réponses, une par étape (tableau d'indices)
 */
export function estJuste(q, reponse) {
  if (!q) return false;
  switch (q.type) {
    case 'association':
      return Array.isArray(reponse) && reponse.length === q.paires.length && reponse.every((v, i) => v === i);
    case 'scenario':
      return Array.isArray(reponse) && q.etapes.every((e, i) => memeEnsemble(reponse[i], e.correct));
    default:
      return memeEnsemble(reponse, q.correct);
  }
}

/** Nombre d'étapes justes d'un scénario (pour un retour détaillé). */
export function etapesJustes(q, reponse) {
  if (q.type !== 'scenario') return estJuste(q, reponse) ? 1 : 0;
  return q.etapes.filter((e, i) => memeEnsemble(reponse?.[i], e.correct)).length;
}

export function estRepondue(q, reponse) {
  if (!Array.isArray(reponse)) return false;
  if (q.type === 'association') return reponse.length === q.paires.length && reponse.every(v => Number.isInteger(v) && v >= 0);
  if (q.type === 'scenario') return reponse.length === q.etapes.length && reponse.every(r => Array.isArray(r) && r.length > 0);
  return reponse.length > 0;
}

// ---------- Mémoire des réponses ----------
export function enregistrerReponse(etat, q, juste, maintenant = Date.now()) {
  const avant = etat.reponses[q.id] || { essais: 0, justes: 0, boite: 0 };
  const boite = juste ? Math.min((avant.essais ? avant.boite : 0) + 1, 4) : 0;
  etat.reponses[q.id] = {
    essais: avant.essais + 1,
    justes: avant.justes + (juste ? 1 : 0),
    dernier: juste,
    boite,
    date: maintenant,
    prochaine: maintenant + INTERVALLES[boite] * JOUR,
    module: q.module,
    theme: q.theme
  };
  return juste;
}

/** Valeur de maîtrise d'une question entre 0 et 1. */
function valeurQuestion(r) {
  if (!r) return 0;
  if (!r.dernier) return 0;
  return Math.min(1, 0.6 + 0.1 * r.boite);
}

function statut(pourcent, repondues) {
  if (!repondues) return 'nouveau';
  if (pourcent < 50) return 'fragile';
  if (pourcent < 80) return 'en-cours';
  return 'acquis';
}
export const LIBELLES_STATUT = { nouveau: 'Pas encore travaillé', fragile: 'À consolider', 'en-cours': 'En progrès', acquis: 'Acquis' };

/** Maîtrise d'un ensemble de questions : il faut avoir couvert assez de questions pour atteindre 100 %. */
export function maitrise(etat, questions, minimum = 8) {
  const repondues = questions.filter(q => etat.reponses[q.id]);
  const somme = repondues.reduce((s, q) => s + valeurQuestion(etat.reponses[q.id]), 0);
  const base = Math.max(repondues.length, Math.min(minimum, questions.length));
  const pourcent = base ? Math.round((somme / base) * 100) : 0;
  const erreurs = repondues.filter(q => etat.reponses[q.id].dernier === false).length;
  return { pourcent, repondues: repondues.length, total: questions.length, erreurs, statut: statut(pourcent, repondues.length) };
}

export function maitriseParModule(etat, modules, questions) {
  return modules.map(m => ({ module: m, ...maitrise(etat, questions.filter(q => q.module === m.id), 12) }));
}

export function maitriseParTheme(etat, programme, questions) {
  return programme
    .map(t => ({ theme: t, ...maitrise(etat, questions.filter(q => q.theme === t.id), 6) }))
    .filter(x => x.total > 0);
}

/** Questions à revoir : erreurs d'abord, puis questions dont la date de révision est passée. */
export function questionsAReviser(etat, questions, maintenant = Date.now()) {
  const erreurs = [], echues = [];
  for (const q of questions) {
    const r = etat.reponses[q.id];
    if (!r) continue;
    if (r.dernier === false) erreurs.push(q);
    else if (r.boite < 4 && r.prochaine <= maintenant) echues.push(q);
  }
  erreurs.sort((a, b) => etat.reponses[a.id].date - etat.reponses[b.id].date);
  echues.sort((a, b) => etat.reponses[a.id].prochaine - etat.reponses[b.id].prochaine);
  return { erreurs, echues, toutes: [...erreurs, ...echues] };
}

// ---------- Composition des séries ----------
/** Répartit `total` selon des poids (méthode du plus fort reste). */
export function repartir(total, poids) {
  const cles = Object.keys(poids).filter(k => poids[k] > 0);
  const somme = cles.reduce((s, k) => s + poids[k], 0);
  if (!somme) return {};
  const brut = cles.map(k => ({ k, v: (total * poids[k]) / somme }));
  const res = Object.fromEntries(brut.map(({ k, v }) => [k, Math.floor(v)]));
  let reste = total - Object.values(res).reduce((s, v) => s + v, 0);
  brut.sort((a, b) => (b.v - Math.floor(b.v)) - (a.v - Math.floor(a.v)));
  for (let i = 0; reste > 0; i = (i + 1) % brut.length, reste--) res[brut[i].k]++;
  return res;
}

/** Priorité d'entraînement : jamais vue > erreur > à revoir > bien sue. */
function priorite(etat, q, maintenant) {
  const r = etat.reponses[q.id];
  if (!r) return 0;
  if (r.dernier === false) return 1;
  if (r.prochaine <= maintenant) return 2;
  return 3 + r.boite;
}

function tirerParDifficulte(pool, melange, taille, etat, random, maintenant) {
  const parts = repartir(taille, melange);
  const choisies = [];
  const trier = liste => melanger(liste, random).sort((a, b) => priorite(etat, a, maintenant) - priorite(etat, b, maintenant));
  for (const d of [1, 2, 3]) {
    const candidates = trier(pool.filter(q => q.difficulte === d));
    choisies.push(...candidates.slice(0, parts[d] || 0));
  }
  // Compléter si une difficulté manque de questions.
  if (choisies.length < taille) {
    const reste = trier(pool.filter(q => !choisies.includes(q)));
    choisies.push(...reste.slice(0, taille - choisies.length));
  }
  return choisies;
}

/**
 * Compose une série de questions.
 * modes : 'entrainement' | 'revision' | 'diagnostic' | 'examen' | 'final'
 */
export function composerSerie({ questions, programme = [], modules = [], etat, mode, module = null, theme = null,
  difficulte = null, taille = null, random = Math.random, maintenant = Date.now(), config = {} }) {
  let pool = questions;
  if (module) pool = pool.filter(q => q.module === module);
  if (theme) pool = pool.filter(q => q.theme === theme);

  if (mode === 'revision') {
    return questionsAReviser(etat, pool, maintenant).toutes.slice(0, taille || TAILLE_REVISION);
  }

  if (mode === 'entrainement') {
    const n = taille || TAILLE_SERIE;
    const melange = difficulte ? { [difficulte]: 1 } : NIVEAUX[etat.profil.niveau].melange;
    const serie = tirerParDifficulte(pool, melange, n, etat, random, maintenant);
    return melanger(serie, random);
  }

  if (mode === 'diagnostic') {
    // Une question par module, difficultés alternées, puis compléments plus difficiles.
    const n = taille || 16;
    const choisies = [];
    const cycle = [1, 2, 2, 1, 3, 2];
    modules.forEach((m, i) => {
      const cible = cycle[i % cycle.length];
      const cands = melanger(pool.filter(q => q.module === m.id && q.type !== 'scenario' && q.type !== 'association'), random)
        .sort((a, b) => Math.abs(a.difficulte - cible) - Math.abs(b.difficulte - cible));
      if (cands[0]) choisies.push(cands[0]);
    });
    const reste = melanger(pool.filter(q => !choisies.includes(q) && q.difficulte >= 2 && TYPES_EXAMEN.has(q.type)), random);
    choisies.push(...reste.slice(0, Math.max(0, n - choisies.length)));
    return choisies.slice(0, n);
  }

  // Examens : uniquement des questions au format de l'épreuve.
  const n = taille || config.nbQuestions || 40;
  pool = pool.filter(estEligibleExamen);
  const melange = mode === 'final' ? { 1: 0.2, 2: 0.45, 3: 0.35 } : { 1: 0.3, 2: 0.45, 3: 0.25 };
  // Les questions les moins vues dans les examens précédents passent en premier (les plus récents comptent davantage).
  const dejaVues = new Map();
  const passes = etat.historique.filter(h => h.mode === 'examen' || h.mode === 'final');
  passes.forEach((h, i) => { const p = i >= passes.length - 2 ? 10 : 1; for (const id of h.ids || []) dejaVues.set(id, (dejaVues.get(id) || 0) + p); });
  const poids = {};
  const themesPresents = new Set(pool.map(q => q.theme));
  for (const t of programme) if (themesPresents.has(t.id)) poids[t.id] = t.poidsExamen ?? 1;
  for (const id of themesPresents) if (!(id in poids)) poids[id] = 1;
  if (mode === 'final') {
    // Le bilan final insiste un peu sur les thèmes fragiles.
    for (const t of maitriseParTheme(etat, programme, questions)) if (t.statut === 'fragile' && poids[t.theme.id]) poids[t.theme.id] += 1;
  }
  const parTheme = repartir(n, poids);
  const choisies = [];
  const ordre = liste => melanger(liste, random).sort((a, b) => (dejaVues.get(a.id) || 0) - (dejaVues.get(b.id) || 0));
  for (const [themeId, nb] of Object.entries(parTheme)) {
    const cands = ordre(pool.filter(q => q.theme === themeId));
    // Dans chaque thème, on respecte autant que possible le mélange de difficultés.
    const parDiff = repartir(nb, melange);
    const pris = [];
    for (const d of [1, 2, 3]) pris.push(...cands.filter(q => q.difficulte === d).slice(0, parDiff[d] || 0));
    for (const q of cands) { if (pris.length >= nb) break; if (!pris.includes(q)) pris.push(q); }
    choisies.push(...pris.slice(0, nb));
  }
  if (choisies.length < n) choisies.push(...ordre(pool.filter(q => !choisies.includes(q))).slice(0, n - choisies.length));
  return melanger(choisies.slice(0, n), random);
}

// ---------- Sessions ----------
export function creerSession({ mode, questions, module = null, theme = null, difficulte = null, chrono = null, maintenant = Date.now() }) {
  return {
    id: 's' + maintenant.toString(36),
    mode, module, theme, difficulte,
    ids: questions.map(q => q.id),
    position: 0,
    reponses: {},
    verifiees: {},
    debut: maintenant,
    tempsEcoule: 0,          // secondes, mis à jour pendant la session (reprise fiable)
    chrono                   // null | { type: 'global', secondes } | { type: 'question', secondes }
  };
}

export const MODES = {
  entrainement: { nom: 'Entraînement', correctionImmediate: true },
  revision: { nom: 'Révision ciblée', correctionImmediate: true },
  diagnostic: { nom: 'Diagnostic', correctionImmediate: false },
  examen: { nom: 'Examen blanc', correctionImmediate: false },
  final: { nom: 'Examen final d\'entraînement', correctionImmediate: false }
};

export function noterSession(session, questionsParId, seuil = null) {
  const resultats = session.ids.map(id => {
    const q = questionsParId.get(id);
    const reponse = session.reponses[id];
    return { id, juste: estJuste(q, reponse), repondue: estRepondue(q, reponse), theme: q.theme, module: q.module, difficulte: q.difficulte };
  });
  const juste = resultats.filter(r => r.juste).length;
  const parTheme = {};
  for (const r of resultats) {
    parTheme[r.theme] ??= { juste: 0, total: 0 };
    parTheme[r.theme].total++;
    if (r.juste) parTheme[r.theme].juste++;
  }
  const aRevoir = Object.entries(parTheme)
    .filter(([, v]) => v.juste < v.total)
    .sort((a, b) => (a[1].juste / a[1].total) - (b[1].juste / b[1].total) || b[1].total - a[1].total)
    .map(([theme, v]) => ({ theme, ...v }));
  return { juste, total: resultats.length, erreurs: resultats.length - juste, reussi: seuil == null ? null : juste >= seuil, resultats, parTheme, aRevoir };
}

/** Niveau conseillé après le diagnostic : score pondéré par la difficulté. */
export function niveauDiagnostic(resultats) {
  const total = resultats.reduce((s, r) => s + r.difficulte, 0);
  const obtenu = resultats.filter(r => r.juste).reduce((s, r) => s + r.difficulte, 0);
  const ratio = total ? obtenu / total : 0;
  return ratio >= 0.75 ? 3 : ratio >= 0.45 ? 2 : 1;
}

/**
 * Clôt la session courante : enregistre les réponses non encore comptées, l'historique,
 * met à jour le niveau (diagnostic) ou propose un changement de niveau (entraînement).
 */
export function terminerSession(etat, questionsParId, { seuil = 35, maintenant = Date.now() } = {}) {
  const session = etat.session;
  if (!session) return null;
  const estExamen = session.mode === 'examen' || session.mode === 'final';
  const note = noterSession(session, questionsParId, estExamen ? seuil : null);
  for (const id of session.ids) {
    if (!session.verifiees[id]) enregistrerReponse(etat, questionsParId.get(id), note.resultats.find(r => r.id === id).juste, maintenant);
  }
  const entree = {
    n: (etat.historique.at(-1)?.n || 0) + 1,
    mode: session.mode, module: session.module, theme: session.theme,
    date: maintenant,
    duree: Math.round(session.tempsEcoule || (maintenant - session.debut) / 1000),
    juste: note.juste, total: note.total, reussi: note.reussi,
    parTheme: note.parTheme, aRevoir: note.aRevoir,
    ids: [...session.ids], reponses: structuredClone(session.reponses),
    niveau: etat.profil.niveau, chrono: session.chrono
  };
  etat.historique.push(entree);
  if (etat.historique.length > 60) etat.historique.splice(0, etat.historique.length - 60);

  if (session.mode === 'diagnostic') {
    const niveau = niveauDiagnostic(note.resultats);
    etat.profil.niveau = niveau;
    etat.profil.niveauChoisi = true;
    etat.profil.diagnosticFait = true;
    entree.niveauConseille = niveau;
  }
  if (session.mode === 'entrainement' && !session.difficulte && note.total >= 5) {
    etat.suggestionNiveau = suggestionNiveau(etat);
  }
  etat.session = null;
  return entree;
}

/** Deux séries récentes au niveau courant ≥ 85 % : proposer de monter ; < 50 % : proposer de redescendre. */
export function suggestionNiveau(etat) {
  const niveau = etat.profil.niveau;
  const series = etat.historique.filter(h => h.mode === 'entrainement' && h.niveau === niveau && h.total >= 5).slice(-2);
  if (series.length < 2) return null;
  const ratios = series.map(h => h.juste / h.total);
  if (niveau < 3 && ratios.every(r => r >= 0.85)) return { vers: niveau + 1, raison: 'Vos deux dernières séries dépassent 85 % de bonnes réponses.' };
  if (niveau > 1 && ratios.every(r => r < 0.5)) return { vers: niveau - 1, raison: 'Vos deux dernières séries sont sous 50 % : un niveau plus progressif vous aidera à consolider.' };
  return null;
}

// ---------- Parcours guidé ----------
/**
 * Prochaine étape conseillée, selon le niveau et les résultats.
 * Retourne { type: 'lecon'|'exercice'|'revision'|'examen'|'diagnostic', ... , raison }.
 */
export function prochaineEtape(etat, modules, questions, maintenant = Date.now()) {
  const revision = questionsAReviser(etat, questions, maintenant);
  const niveau = etat.profil.niveau;
  const lecons = m => m.lecons.filter(l => niveau >= 2 || (l.niveau ?? 1) <= 2);
  const moduleValide = m => maitrise(etat, questions.filter(q => q.module === m.id), 12).pourcent >= 70;
  const examens = etat.historique.filter(h => h.mode === 'examen' || h.mode === 'final');

  if (revision.erreurs.length >= (niveau === 1 ? 6 : 10)) {
    return { type: 'revision', nb: revision.toutes.length, raison: `${revision.erreurs.length} erreurs attendent une révision : les reprendre maintenant les fixe durablement.` };
  }

  if (niveau === 1) {
    for (const m of modules) {
      const l = lecons(m).find(l => !etat.lecons[l.id]?.terminee);
      if (l) return { type: 'lecon', module: m, lecon: l, raison: `Prochaine leçon du module « ${m.titre} ».` };
      if (!moduleValide(m)) return { type: 'exercice', module: m, raison: `Vous avez lu les leçons de « ${m.titre} » : place à l'entraînement pour valider le module (objectif 70 %).` };
    }
  } else {
    const faibles = maitriseParModule(etat, modules, questions).filter(x => x.repondues && x.pourcent < 70).sort((a, b) => a.pourcent - b.pourcent);
    if (niveau === 3 && examens.length === 0) return { type: 'examen', raison: 'Mesurez-vous d\'abord à un examen blanc complet : il révélera vos points faibles.' };
    if (faibles[0]) return { type: 'exercice', module: faibles[0].module, raison: `« ${faibles[0].module.titre} » est votre module le plus fragile (${faibles[0].pourcent} %).` };
    const nonVu = modules.find(m => !questions.some(q => q.module === m.id && etat.reponses[q.id]));
    if (nonVu) {
      const l = lecons(nonVu).find(l => !etat.lecons[l.id]?.terminee);
      if (niveau === 2 && l) return { type: 'lecon', module: nonVu, lecon: l, raison: `Vous n'avez pas encore abordé « ${nonVu.titre} ».` };
      return { type: 'exercice', module: nonVu, raison: `Testez-vous sur « ${nonVu.titre} », pas encore travaillé.` };
    }
  }
  if (revision.toutes.length >= 5) return { type: 'revision', nb: revision.toutes.length, raison: 'Des questions arrivent à échéance de révision.' };
  const dernier = examens.at(-1);
  if (dernier?.reussi && examens.slice(-3).filter(h => h.reussi).length >= 3 && !examens.some(h => h.mode === 'final' && h.reussi)) {
    return { type: 'final', raison: 'Trois examens blancs réussis : vous êtes prêt pour l\'examen final d\'entraînement.' };
  }
  return { type: 'examen', raison: 'Tous les modules sont travaillés : enchaînez les examens blancs pour gagner en régularité.' };
}

// ---------- Validation des données ----------
export function validerContenus({ modules, questions, glossaire, programme, sources, visuels = null, interactifs = null }) {
  const erreurs = [];
  const ids = new Set();
  const unique = (id, quoi) => { if (!id) erreurs.push(`${quoi} sans identifiant`); else if (ids.has(id)) erreurs.push(`Identifiant en double : ${id}`); ids.add(id); };
  const themes = new Set(programme.map(t => t.id));
  const lecons = new Set(modules.flatMap(m => m.lecons.map(l => l.id)));
  const modIds = new Set(modules.map(m => m.id));
  const src = (liste, ou) => { for (const s of [].concat(liste || [])) if (!sources[s]) erreurs.push(`${ou} : source inconnue « ${s} »`); };
  const vis = (cle, ou) => { if (cle && visuels && !visuels(cle)) erreurs.push(`${ou} : visuel inconnu « ${cle} »`); };
  const indices = (opts, correct, ou) => {
    if (!Array.isArray(opts) || opts.length < 2) erreurs.push(`${ou} : options manquantes`);
    if (!Array.isArray(correct) || !correct.length || new Set(correct).size !== correct.length || correct.some(i => !Number.isInteger(i) || i < 0 || i >= (opts?.length || 0))) erreurs.push(`${ou} : réponse attendue invalide`);
  };
  for (const m of modules) {
    unique(m.id, 'Module');
    if (!m.lecons?.length) erreurs.push(`Module sans leçon : ${m.id}`);
    for (const l of m.lecons || []) {
      unique(l.id, 'Leçon');
      if (!l.blocs?.length) erreurs.push(`Leçon vide : ${l.id}`);
      src(l.sources, l.id);
      for (const t of l.themes || []) if (!themes.has(t)) erreurs.push(`${l.id} : thème inconnu « ${t} »`);
      for (const b of l.blocs || []) {
        if (b.type === 'visuel') vis(b.cle, l.id);
        if (b.type === 'interactif' && interactifs && !interactifs.includes(b.cle)) erreurs.push(`${l.id} : interactif inconnu « ${b.cle} »`);
      }
    }
  }
  for (const q of questions) {
    const ou = q.id || '(question sans id)';
    unique(q.id, 'Question');
    if (!modIds.has(q.module)) erreurs.push(`${ou} : module inconnu`);
    if (!themes.has(q.theme)) erreurs.push(`${ou} : thème inconnu « ${q.theme} »`);
    if (q.lecon && !lecons.has(q.lecon)) erreurs.push(`${ou} : leçon inconnue « ${q.lecon} »`);
    if (![1, 2, 3].includes(q.difficulte)) erreurs.push(`${ou} : difficulté invalide`);
    if (!q.explication && q.type !== 'scenario') erreurs.push(`${ou} : explication manquante`);
    src(q.sources, ou);
    vis(q.visuel, ou);
    for (const v of q.optionsVisuels || []) vis(v, ou);
    if (q.optionsVisuels && q.optionsVisuels.length !== q.options?.length) erreurs.push(`${ou} : optionsVisuels et options de longueurs différentes`);
    switch (q.type) {
      case 'choix': case 'visuel': indices(q.options, q.correct, ou); if (q.type === 'choix' && q.correct?.length !== 1) erreurs.push(`${ou} : « choix » doit avoir une seule bonne réponse`); break;
      case 'multi': indices(q.options, q.correct, ou); break;
      case 'association': if (!Array.isArray(q.paires) || q.paires.length < 3 || q.paires.some(p => p.length !== 2 || !p[0] || !p[1])) erreurs.push(`${ou} : paires invalides`); break;
      case 'scenario':
        if (!q.contexte || !Array.isArray(q.etapes) || q.etapes.length < 2) erreurs.push(`${ou} : scénario incomplet`);
        (q.etapes || []).forEach((e, i) => { indices(e.options, e.correct, `${ou} étape ${i + 1}`); if (!e.explication) erreurs.push(`${ou} étape ${i + 1} : explication manquante`); });
        break;
      default: erreurs.push(`${ou} : type inconnu « ${q.type} »`);
    }
  }
  for (const g of glossaire) {
    if (!g.terme || !g.definition) erreurs.push(`Glossaire : entrée incomplète ${g.terme}`);
    if (g.module && !modIds.has(g.module)) erreurs.push(`Glossaire « ${g.terme} » : module inconnu`);
    for (const l of g.lecons || []) if (!lecons.has(l)) erreurs.push(`Glossaire « ${g.terme} » : leçon inconnue ${l}`);
    vis(g.visuel, `Glossaire « ${g.terme} »`);
  }
  for (const t of programme) src(t.sources, `Programme ${t.id}`);
  return erreurs;
}
