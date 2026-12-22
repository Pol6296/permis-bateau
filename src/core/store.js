// État de l'apprenant et persistance locale (localStorage), versionnée et tolérante aux erreurs.

export const CLE = 'cap-au-large.v2';
export const VERSION = 2;

export function etatInitial(maintenant = Date.now()) {
  return {
    version: VERSION,
    creeLe: maintenant,
    profil: { prenom: '', niveau: 1, niveauChoisi: false, diagnosticFait: false, accueilVu: false, chronoExamen: 'global' },
    lecons: {},          // id -> { terminee, date, vue }
    reponses: {},        // id question -> { essais, justes, dernier, boite, date, prochaine, module, theme }
    favoris: [],         // termes du glossaire
    revuGlossaire: {},   // terme -> date de dernière révision
    historique: [],      // sessions terminées
    session: null,       // session en cours (reprise)
    derniere: null,      // { route, titre, date } dernière page de contenu consultée
    suggestionNiveau: null
  };
}

const estObjet = v => v && typeof v === 'object' && !Array.isArray(v);

/** Contrôle et répare un état chargé ; ce qui est illisible est remplacé par la valeur par défaut. */
export function normaliser(brut, maintenant = Date.now()) {
  const base = etatInitial(maintenant);
  if (!estObjet(brut) || brut.version !== VERSION) return base;
  const etat = { ...base, ...brut, profil: { ...base.profil, ...(estObjet(brut.profil) ? brut.profil : {}) } };
  if (![1, 2, 3].includes(etat.profil.niveau)) etat.profil.niveau = 1;
  if (typeof etat.profil.prenom !== 'string') etat.profil.prenom = '';
  for (const k of ['lecons', 'reponses', 'revuGlossaire']) if (!estObjet(etat[k])) etat[k] = {};
  for (const k of ['favoris', 'historique']) if (!Array.isArray(etat[k])) etat[k] = [];
  if (etat.session && (!estObjet(etat.session) || !Array.isArray(etat.session.ids) || !estObjet(etat.session.reponses))) etat.session = null;
  return etat;
}

/** Retire de l'état les références à des questions disparues (mise à jour des contenus). */
export function nettoyer(etat, idsQuestions) {
  if (etat.session && etat.session.ids.some(id => !idsQuestions.has(id))) {
    const ids = etat.session.ids.filter(id => idsQuestions.has(id));
    if (!ids.length) etat.session = null;
    else { etat.session.ids = ids; etat.session.position = Math.min(etat.session.position, ids.length - 1); }
  }
  for (const id of Object.keys(etat.reponses)) if (!idsQuestions.has(id)) delete etat.reponses[id];
  return etat;
}

export function charger(stockage, maintenant = Date.now()) {
  try {
    const texte = stockage.getItem(CLE);
    if (!texte) return { etat: etatInitial(maintenant), statut: 'nouveau' };
    return { etat: normaliser(JSON.parse(texte), maintenant), statut: 'ok' };
  } catch {
    return { etat: etatInitial(maintenant), statut: 'illisible' };
  }
}

export function sauvegarder(stockage, etat) {
  try { stockage.setItem(CLE, JSON.stringify(etat)); return true; }
  catch { return false; }
}

export function exporter(etat) {
  return JSON.stringify({ application: 'cap-au-large', exporteLe: new Date().toISOString(), etat }, null, 1);
}

export function importer(texte, maintenant = Date.now()) {
  const donnees = JSON.parse(texte);
  if (donnees?.application !== 'cap-au-large' || !estObjet(donnees.etat) || donnees.etat.version !== VERSION) {
    throw new Error('Ce fichier n\'est pas une sauvegarde de Cap au large.');
  }
  return normaliser(donnees.etat, maintenant);
}

/** Stockage de secours en mémoire quand localStorage est indisponible (navigation privée stricte…). */
export function stockageMemoire() {
  const m = new Map();
  return { getItem: k => m.get(k) ?? null, setItem: (k, v) => m.set(k, String(v)), removeItem: k => m.delete(k) };
}
