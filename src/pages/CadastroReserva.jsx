import FormularioReserva from '../components/FormularioReserva';
import { salvarReserva } from '../models/reservaModel';

const CadastroReserva = () => {
  const salvar = (reserva) => {
    console.log(reserva);
    salvarReserva(reserva);
    alert('Reserva cadastrada com sucesso!');
  };

  return (
    <main>
      <h2>Cadastro de reserva de vaga</h2>
      <FormularioReserva onSalvar={salvar} />
    </main>
  );
};

export default CadastroReserva;