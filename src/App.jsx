import { BrowserRouter, Routes, Route } from "react-router-dom";

import TotenMenu from "./pages/TotenMenu";
import KumiteSelection from "./pages/KumiteSelection";
import NaoPraticante from "./pages/NaoPraticante";
import MkSelection from "./pages/MkSelection";
import VisitanteRegistro from "./pages/VisitanteRegistro";
import ConfirmadoPage from "./pages/ConfirmadoPage";
import PraticanteCampoGrande from "./pages/PraticanteCampoGrande";
import PraticanteExterno from "./pages/PraticanteExterno";
import './index.css';
import './App.css';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<TotenMenu />} />
        <Route path="/tipo" element={<KumiteSelection/>} />
        <Route path="/praticante-cg" element={<PraticanteCampoGrande />} />
        <Route path="/praticante-externo" element={<PraticanteExterno />} />

        <Route path="/nao-praticante" element={<NaoPraticante />} />
        <Route path="/visitante/selecionar" element={<MkSelection />} />
        <Route path="/visitante/primeira-vez" element={<VisitanteRegistro />}/>

        {/* futura */}
        <Route path="/confirmado" element={<ConfirmadoPage/>} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
