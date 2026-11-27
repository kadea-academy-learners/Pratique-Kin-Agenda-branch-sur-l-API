import CarteEvenement from "./CarteEvenement.jsx";

export default function ListeEvenements({ evenements, messageVide }) {
  if (evenements.length === 0) {
    return <p className="vide">{messageVide}</p>;
  }
  return (
    <ul className="grille">
      {evenements.map((evenement) => (
        <li key={evenement.id}>
          <CarteEvenement evenement={evenement} />
        </li>
      ))}
    </ul>
  );
}
