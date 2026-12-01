const TabelaReservas = (props) => {
  return (
    <div className="tabela-rolagem">
      <table>
        <thead>
          <tr>
            <th>Vaga</th>
            <th>Placa</th>
            <th>Modelo</th>
            <th>Cor</th>
            <th>Proprietário</th>
            <th>Apto.</th>
            <th>Bloco</th>
            <th>Ações</th>
          </tr>
        </thead>
        <tbody>
          {props.reservas.map((reserva, indice) => (
            <tr key={indice}>
              <td>{reserva.vaga}</td>
              <td>{reserva.placa}</td>
              <td>{reserva.modelo}</td>
              <td>{reserva.cor}</td>
              <td>{reserva.nome}</td>
              <td>{reserva.apartamento}</td>
              <td>{reserva.bloco}</td>
              <td>
                <button className="botao-remover" onClick={() => props.onRemover(indice)}>
                  Remover
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default TabelaReservas;