import { useState } from 'react';

const FormularioReserva = (props) => {
  const [placa, setPlaca] = useState('');
  const [modelo, setModelo] = useState('');
  const [cor, setCor] = useState('');
  const [nome, setNome] = useState('');
  const [apartamento, setApartamento] = useState('');
  const [bloco, setBloco] = useState('');
  const [vaga, setVaga] = useState('');

  const enviarFormulario = (evento) => {
    evento.preventDefault();

    const reserva = {
      placa: placa,
      nome: nome,
      apartamento: Number(apartamento),
      bloco: bloco,
      modelo: modelo,
      cor: cor,
      vaga: Number(vaga)
    };

    props.onSalvar(reserva);

    setPlaca('');
    setModelo('');
    setCor('');
    setNome('');
    setApartamento('');
    setBloco('');
    setVaga('');
  };

  return (
    <form onSubmit={enviarFormulario}>
      <fieldset>
        <legend>Dados do veículo</legend>

        <div className="campo">
          <label htmlFor="placa">Placa</label>
          <input type="text" id="placa" name="placa" placeholder="Ex.: ABC1D23" maxLength="7" required
            value={placa} onChange={(evento) => setPlaca(evento.target.value)} />
        </div>

        <div className="campo">
          <label htmlFor="modelo">Modelo</label>
          <input type="text" id="modelo" name="modelo" placeholder="Ex.: Onix" required
            value={modelo} onChange={(evento) => setModelo(evento.target.value)} />
        </div>

        <div className="campo">
          <label htmlFor="cor">Cor</label>
          <input type="text" id="cor" name="cor" placeholder="Ex.: Prata" required
            value={cor} onChange={(evento) => setCor(evento.target.value)} />
        </div>
      </fieldset>

      <fieldset>
        <legend>Dados do proprietário</legend>

        <div className="campo">
          <label htmlFor="nome">Nome do proprietário</label>
          <input type="text" id="nome" name="nome" placeholder="Ex.: Maria Souza" required
            value={nome} onChange={(evento) => setNome(evento.target.value)} />
        </div>

        <div className="campo">
          <label htmlFor="apartamento">Número do apartamento</label>
          <input type="number" id="apartamento" name="apartamento" placeholder="Ex.: 302" min="1" required
            value={apartamento} onChange={(evento) => setApartamento(evento.target.value)} />
        </div>

        <div className="campo">
          <label htmlFor="bloco">Bloco</label>
          <select id="bloco" name="bloco" required
            value={bloco} onChange={(evento) => setBloco(evento.target.value)}>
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
          <input type="number" id="vaga" name="vaga" placeholder="De 1 a 20" min="1" max="20" required
            value={vaga} onChange={(evento) => setVaga(evento.target.value)} />
        </div>
      </fieldset>

      <button type="submit" className="botao-principal">Salvar reserva</button>
    </form>
  );
};

export default FormularioReserva;