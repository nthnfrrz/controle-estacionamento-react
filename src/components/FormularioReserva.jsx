const FormularioReserva = () => {
  return (
    <form>
      <fieldset>
        <legend>Dados do veículo</legend>

        <div className="campo">
          <label htmlFor="placa">Placa</label>
          <input type="text" id="placa" name="placa" placeholder="Ex.: ABC1D23" maxLength="7" required />
        </div>

        <div className="campo">
          <label htmlFor="modelo">Modelo</label>
          <input type="text" id="modelo" name="modelo" placeholder="Ex.: Onix" required />
        </div>

        <div className="campo">
          <label htmlFor="cor">Cor</label>
          <input type="text" id="cor" name="cor" placeholder="Ex.: Prata" required />
        </div>
      </fieldset>

      <fieldset>
        <legend>Dados do proprietário</legend>

        <div className="campo">
          <label htmlFor="nome">Nome do proprietário</label>
          <input type="text" id="nome" name="nome" placeholder="Ex.: Maria Souza" required />
        </div>

        <div className="campo">
          <label htmlFor="apartamento">Número do apartamento</label>
          <input type="number" id="apartamento" name="apartamento" placeholder="Ex.: 302" min="1" required />
        </div>

        <div className="campo">
          <label htmlFor="bloco">Bloco</label>
          <select id="bloco" name="bloco" required>
            <option value="">Selecione o bloco</option>
            <option value="A">Bloco A</option>
            <option value="B">Bloco B</option>
            <option value="C">Bloco C</option>
          </select>
        </div>
      </fieldset>

      <fieldset>
        <legend>Dados da vaga</legend>

        <div className="campo">
          <label htmlFor="vaga">Número da vaga</label>
          <input type="number" id="vaga" name="vaga" placeholder="De 1 a 20" min="1" max="20" required />
        </div>
      </fieldset>

      <button type="submit" className="botao-principal">Salvar reserva</button>
    </form>
  );
};

export default FormularioReserva;