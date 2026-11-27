// Toutes les communications avec l'API sont regroupées ici.
// Lance l'API dans un second terminal avec : npm run api
export const URL_API = "http://localhost:3000";

// ÉTAPE 2 : GET /evenements.
// Appelle fetch, vérifie reponse.ok (sinon lance une erreur avec throw),
// puis renvoie le contenu de la réponse avec reponse.json().
export async function chargerEvenements() {}

// ÉTAPE 4 : GET /evenements/:id.
// Même principe, mais si reponse.status vaut 404, renvoie null au lieu de lancer une erreur.
export async function chargerEvenement(id) {}

// ÉTAPE 6 : POST /evenements.
// Envoie l'événement en JSON (method, headers, body), vérifie reponse.ok,
// puis renvoie l'événement enregistré par le serveur : il contient le nouvel id.
export async function creerEvenement(evenement) {}
