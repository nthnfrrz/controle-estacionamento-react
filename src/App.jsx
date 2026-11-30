import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Header from './components/Header';
import ListaVagas from './pages/ListaVagas';
import CadastroReserva from './pages/CadastroReserva';
import VagasDisponiveis from './pages/VagasDisponiveis';

const App = () => {
  return (
    <BrowserRouter>
      <Header />
      <Routes>
        <Route path="/" element={<ListaVagas />} />
        <Route path="/cadastro" element={<CadastroReserva />} />
        <Route path="/disponiveis" element={<VagasDisponiveis />} />
      </Routes>
    </BrowserRouter>
  );
};

export default App;