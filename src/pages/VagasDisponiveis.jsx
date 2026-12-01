import CartaoVaga from '../components/CartaoVaga';
import { listarVagasDisponiveis, obterTotalVagas } from '../models/reservaModel';

const VagasDisponiveis = () => {
  const vagasLivres = listarVagasDisponiveis();
  const total = obterTotalVagas();

  return (
    <main>
      <h2>Vagas disponíveis</h2>

      {vagasLivres.length === 0 ? (
        <p>Todas as vagas estão ocupadas no momento.</p>
      ) : (
        <p><strong>{vagasLivres.length}</strong> de {total} vagas livres</p>
      )}

      <section className="grade-vagas">
        {vagasLivres.map((numero) => (
          <CartaoVaga key={numero} numero={numero} />
        ))}
      </section>
    </main>
  );
};

export default VagasDisponiveis;