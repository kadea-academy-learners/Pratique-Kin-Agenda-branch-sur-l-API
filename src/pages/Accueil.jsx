import { useSearchParams } from "react-router";
import Filtres from "../components/Filtres.jsx";
import ListeEvenements from "../components/ListeEvenements.jsx";
// Ces deux composants sont prêts pour l'étape 3.
// import Chargement from "../components/Chargement.jsx";
// import MessageErreur from "../components/MessageErreur.jsx";
import { filtrerEvenements } from "../outils.js";

export default function Accueil() {
  // ÉTAPE 3 : les événements doivent venir de l'API.
  // 1. Un état pour les événements (tableau vide au départ) et un état pour le statut :
  //    "chargement", "erreur" ou "succes".
  // 2. Un useEffect qui appelle chargerEvenements() au premier affichage, avec une variable
  //    ignorer et une fonction de nettoyage.
  // 3. Un affichage pour chaque statut : <Chargement />, <MessageErreur onReessayer={…} />, la liste.
  const evenements = [];

  // Le filtre et la recherche dans l'adresse : déjà fait au J2.
  const [searchParams, setSearchParams] = useSearchParams();
  const categorie = searchParams.get("categorie") ?? "Tous";
  const recherche = searchParams.get("q") ?? "";

  function mettreAJour(cle, valeur, options) {
    const params = new URLSearchParams(searchParams);
    if (valeur === "" || valeur === "Tous") {
      params.delete(cle);
    } else {
      params.set(cle, valeur);
    }
    setSearchParams(params, options);
  }

  return (
    <>
      <h1>Les sorties de la semaine</h1>
      <Filtres
        categorie={categorie}
        recherche={recherche}
        onChoisirCategorie={(nom) => mettreAJour("categorie", nom)}
        onChangerRecherche={(texte) => mettreAJour("q", texte, { replace: true })}
      />
      <ListeEvenements
        evenements={filtrerEvenements(evenements, categorie, recherche)}
        messageVide="Aucun événement ne correspond à ta recherche."
      />
    </>
  );
}
