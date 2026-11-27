import { Link, useNavigate, useParams } from "react-router";
import Chargement from "../components/Chargement.jsx";
import MessageErreur from "../components/MessageErreur.jsx";
import BoutonParticiper from "../components/BoutonParticiper.jsx";
import { formaterPrix } from "../outils.js";

export default function DetailEvenement() {
  const { id } = useParams();
  const navigate = useNavigate();

  // ÉTAPE 4 : charge l'événement avec chargerEvenement(id) dans un useEffect.
  // - Le tableau de dépendances contient id : l'effet se relance quand l'adresse change.
  // - Quatre statuts : "chargement", "erreur", "introuvable" (l'API a répondu 404) et "succes".
  // - Une fonction de nettoyage ignore la réponse si l'id a changé entre-temps.
  // Les quatre affichages sont déjà écrits ci-dessous.
  const statut = "chargement";
  const evenement = null;

  if (statut === "chargement") return <Chargement message="Chargement de l'événement…" />;
  if (statut === "erreur") {
    return <MessageErreur message="Impossible de charger cet événement. Vérifie que l'API est lancée." />;
  }
  if (statut === "introuvable") {
    return (
      <section className="detail">
        <h1>Événement introuvable</h1>
        <p>Aucun événement ne porte le numéro « {id} ».</p>
        <Link to="/" className="bouton">
          Retour à l'agenda
        </Link>
      </section>
    );
  }

  const { titre, categorie, jour, heure, lieu, prix, description, tags = [] } = evenement;
  return (
    <section className="detail">
      <button type="button" className="bouton bouton-secondaire" onClick={() => navigate(-1)}>
        ← Retour
      </button>
      <p className="categorie">{categorie}</p>
      <h1>{titre}</h1>
      <p className="infos">
        {jour} · {heure} · {lieu}
      </p>
      <p className="prix">{formaterPrix(prix)}</p>
      {description && <p>{description}</p>}
      <ul className="tags">
        {tags.map((tag) => (
          <li key={tag} className="tag">
            {tag}
          </li>
        ))}
      </ul>
      <BoutonParticiper id={id} />
      <p>
        <Link to={`/?categorie=${categorie}`}>Voir tous les événements « {categorie} »</Link>
      </p>
    </section>
  );
}
