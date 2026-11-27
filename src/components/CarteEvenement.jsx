import { Link } from "react-router";
import { formaterPrix } from "../outils.js";
import BoutonParticiper from "./BoutonParticiper.jsx";

export default function CarteEvenement({ evenement }) {
  const { id, titre, categorie, jour, heure, lieu, prix, tags = [] } = evenement;
  return (
    <article className="carte">
      <span className="categorie">{categorie}</span>
      <h3>{titre}</h3>
      <p className="infos">
        {jour} · {heure} · {lieu}
      </p>
      <p className="prix">{formaterPrix(prix)}</p>
      <ul className="tags">
        {tags.map((tag) => (
          <li key={tag} className="tag">
            {tag}
          </li>
        ))}
      </ul>
      <div className="actions">
        <Link to={`/evenement/${id}`} className="lien-detail">
          Voir le détail →
        </Link>
        <BoutonParticiper id={id} />
      </div>
    </article>
  );
}
