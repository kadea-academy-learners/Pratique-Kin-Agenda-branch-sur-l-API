// ÉTAPE 7 : le fournisseur de Mes sorties.
// - Un état ids : la liste des id choisis, lue dans localStorage au démarrage (clé "kin-agenda-mes-sorties").
// - Un useEffect qui sauvegarde ids dans localStorage à chaque changement.
// - Une fonction basculer(id) qui ajoute l'id s'il est absent, et le retire s'il est présent (sans push).
// - Le rendu : <MesSortiesContext value={{ ids, basculer }}>{children}</MesSortiesContext>
export default function MesSortiesProvider({ children }) {
  return children;
}
