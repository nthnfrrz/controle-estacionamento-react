import { NavLink } from 'react-router-dom';

const Header = () => {
  return (
    <header>
      <h1>Residencial Bossa Nova</h1>
      <nav>
        <ul>
          <li><NavLink to="/" end>Vagas cadastradas</NavLink></li>
          <li><NavLink to="/cadastro">Nova reserva</NavLink></li>
          <li><NavLink to="/disponiveis">Vagas disponíveis</NavLink></li>
        </ul>
      </nav>
    </header>
  );
};

export default Header;