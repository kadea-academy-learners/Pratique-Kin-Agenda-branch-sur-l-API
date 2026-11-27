// Outils prêts à l'emploi : listes de choix, filtre et format du prix.

export const categories = ["Tous", "Concert", "Sport", "Exposition", "Humour"];
export const jours = ["Vendredi", "Samedi", "Dimanche"];

// Renvoie les événements de la catégorie choisie dont le titre contient la recherche.
export function filtrerEvenements(liste, categorie, recherche) {
  const texte = recherche.trim().toLowerCase();
  return liste.filter((evenement) => {
    const bonneCategorie = categorie === "Tous" || evenement.categorie === categorie;
    const bonTitre = evenement.titre.toLowerCase().includes(texte);
    return bonneCategorie && bonTitre;
  });
}

// 10000 → "10 000 FC", 0 → "Gratuit", undefined → "Prix à venir".
export function formaterPrix(prix) {
  if (prix === undefined || prix === null) return "Prix à venir";
  if (prix === 0) return "Gratuit";
  return `${prix.toLocaleString("fr-FR")} FC`;
}
