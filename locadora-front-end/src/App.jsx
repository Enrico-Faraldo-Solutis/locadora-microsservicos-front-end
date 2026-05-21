import { BrowserRouter, Routes, Route } from "react-router-dom";
import ResumoReserva from "./pages_4/ResumoReserva";
import ConfirmacaoAluguel from "./pages_4/ConfirmacaoAluguel";

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Suas rotas anteriores aqui... */}
        <Route path="/resumo" element={<ResumoReserva />} />
        <Route path="/confirmacao" element={<ConfirmacaoAluguel />} />
      </Routes>
    </BrowserRouter>
  );
}