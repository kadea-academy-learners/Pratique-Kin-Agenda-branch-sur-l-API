import { Routes, Route } from "react-router";
import Layout from "./components/Layout.jsx";
import Accueil from "./pages/Accueil.jsx";
import DetailEvenement from "./pages/DetailEvenement.jsx";
import Proposer from "./pages/Proposer.jsx";
import MesSorties from "./pages/MesSorties.jsx";
import APropos from "./pages/APropos.jsx";
import PageIntrouvable from "./pages/PageIntrouvable.jsx";

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<Accueil />} />
        <Route path="evenement/:id" element={<DetailEvenement />} />
        <Route path="proposer" element={<Proposer />} />
        <Route path="mes-sorties" element={<MesSorties />} />
        <Route path="a-propos" element={<APropos />} />
        <Route path="*" element={<PageIntrouvable />} />
      </Route>
    </Routes>
  );
}
