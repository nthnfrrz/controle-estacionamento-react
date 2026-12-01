import { useState } from 'react';
import TabelaReservas from '../components/TabelaReservas';
import { listarReservas, removerReserva } from '../models/reservaModel';

const ListaVagas = () => {
  const [reservas, setReservas] = useState(listarReservas());

  const remover = (indice) => {
    const confirmou = confirm(`Deseja remover a reserva da vaga ${reservas[indice].vaga}?`);

    if (confirmou) {
      removerReserva(indice);
      setReservas(listarReservas());
    }
  };

  return (
    <main className="conteudo-largo">
      <h2>Vagas cadastradas</h2>
      <TabelaReservas reservas={reservas} onRemover={remover} />
    </main>
  );
};

export default ListaVagas;