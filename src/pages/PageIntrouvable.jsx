import { Link } from "react-router";

export default function PageIntrouvable() {
  return (
    <section className="detail">
      <h1>Page introuvable</h1>
      <p>Cette adresse ne correspond à aucune page de Kin Agenda.</p>
      <Link to="/" className="bouton">
        Retour à l'agenda
      </Link>
    </section>
  );
}
