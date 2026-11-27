const annee = new Date().getFullYear();

export default function PiedDePage() {
  return (
    <footer className="pied">
      <p>Kin Agenda · Les sorties de la semaine à Kinshasa · {annee}</p>
    </footer>
  );
}
