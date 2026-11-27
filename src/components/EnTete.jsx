import { Link, NavLink } from "react-router";

// ÉTAPE 8 : avec useMesSorties(), affiche le nombre de sorties choisies dans le lien
// « Mes sorties » : <span className="compteur">{ids.length}</span>
export default function EnTete() {
  return (
    <header className="entete">
      <div className="entete-interieur">
        <Link to="/" className="logo">
          Kin<span>Agenda</span>
        </Link>
        <nav className="nav" aria-label="Navigation principale">
          <NavLink to="/" end>
            Agenda
          </NavLink>
          <NavLink to="/proposer">Proposer un événement</NavLink>
          <NavLink to="/mes-sorties">Mes sorties</NavLink>
          <NavLink to="/a-propos">À propos</NavLink>
        </nav>
      </div>
    </header>
  );
}
