import { useState } from "react";

// ÉTAPE 8 : ce bouton garde son propre état. Le choix est perdu dès qu'on change de page,
// et l'en-tête ne peut pas compter les sorties. Remplace useState par useMesSorties() :
// choisi = ids.includes(id), et le clic appelle basculer(id).
export default function BoutonParticiper({ id }) {
  const [choisi, setChoisi] = useState(false);
  return (
    <button
      type="button"
      className={choisi ? "bouton" : "bouton bouton-secondaire"}
      aria-pressed={choisi}
      data-id={id}
      onClick={() => setChoisi(!choisi)}
    >
      {choisi ? "Je participe ✓" : "Je participe"}
    </button>
  );
}
