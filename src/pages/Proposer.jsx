import { useState } from "react";
import { useNavigate } from "react-router";
import { categories, jours } from "../outils.js";
// import { creerEvenement } from "../api.js"; // pour l'étape 6

const VIDE = {
  titre: "",
  categorie: "Concert",
  jour: "Vendredi",
  heure: "",
  lieu: "",
  prix: "",
  description: "",
};

// ÉTAPE 5 : renvoie un objet { champ: message } avec une erreur par champ invalide,
// ou un objet vide si tout est correct. Les règles :
// - titre : au moins 5 caractères (sans compter les espaces au début et à la fin) ;
// - heure : au format 20h ou 15h30 (indice : /^\d{1,2}h(\d{2})?$/.test(…)) ;
// - lieu : obligatoire ;
// - prix : vide, ou un nombre positif.
function valider(valeurs) {
  const erreurs = {};
  return erreurs;
}

export default function Proposer() {
  const navigate = useNavigate(); // pour l'étape 6
  const [valeurs, setValeurs] = useState(VIDE);
  const [erreurs, setErreurs] = useState({});
  const [envoi, setEnvoi] = useState("repos"); // "repos" | "en-cours" | "echec"

  // ÉTAPE 5 : un seul gestionnaire pour tous les champs.
  // Lis name et value dans e.target, puis remplace seulement ce champ dans une copie de valeurs.
  function changer(e) {}

  async function envoyer(e) {
    e.preventDefault();
    // ÉTAPE 5 : valide les valeurs, enregistre les erreurs, et arrête-toi s'il y en a.
    // ÉTAPE 6 : passe envoi à "en-cours", appelle creerEvenement avec les valeurs nettoyées
    // (trim, prix converti en nombre ou undefined s'il est vide, tags: []),
    // puis redirige vers la page du nouvel événement. En cas d'erreur, passe envoi à "echec".
  }

  return (
    <>
      <h1>Proposer un événement</h1>
      <form className="formulaire" onSubmit={envoyer} noValidate>
        <Champ nom="titre" libelle="Titre" erreur={erreurs.titre}>
          <input id="titre" name="titre" value={valeurs.titre} onChange={changer} />
        </Champ>
        <Champ nom="categorie" libelle="Catégorie">
          <select id="categorie" name="categorie" value={valeurs.categorie} onChange={changer}>
            {categories
              .filter((nom) => nom !== "Tous")
              .map((nom) => (
                <option key={nom}>{nom}</option>
              ))}
          </select>
        </Champ>
        <Champ nom="jour" libelle="Jour">
          <select id="jour" name="jour" value={valeurs.jour} onChange={changer}>
            {jours.map((jour) => (
              <option key={jour}>{jour}</option>
            ))}
          </select>
        </Champ>
        <Champ nom="heure" libelle="Heure (ex. 20h)" erreur={erreurs.heure}>
          <input id="heure" name="heure" value={valeurs.heure} onChange={changer} />
        </Champ>
        <Champ nom="lieu" libelle="Lieu" erreur={erreurs.lieu}>
          <input id="lieu" name="lieu" value={valeurs.lieu} onChange={changer} />
        </Champ>
        <Champ nom="prix" libelle="Prix en FC (vide si inconnu)" erreur={erreurs.prix}>
          <input id="prix" name="prix" type="number" min="0" value={valeurs.prix} onChange={changer} />
        </Champ>
        <Champ nom="description" libelle="Description">
          <textarea id="description" name="description" rows="3" value={valeurs.description} onChange={changer} />
        </Champ>
        {envoi === "echec" && (
          <p className="erreur" role="alert">
            L'envoi a échoué. Vérifie que l'API est lancée, puis réessaie.
          </p>
        )}
        <button className="bouton" disabled={envoi === "en-cours"}>
          {envoi === "en-cours" ? "Envoi en cours…" : "Envoyer ma proposition"}
        </button>
      </form>
    </>
  );
}

// Un label, le champ reçu en children, et le message d'erreur s'il y en a un.
function Champ({ nom, libelle, erreur, children }) {
  return (
    <div className="champ-groupe">
      <label htmlFor={nom}>{libelle}</label>
      {children}
      {erreur && <p className="erreur-champ">{erreur}</p>}
    </div>
  );
}
