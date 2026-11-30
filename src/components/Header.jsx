import { Link } from "react-router-dom";

function Header() {
  return (
    <header className="header">
      <Link to="/" className="logo">ULTRA<span>FLIX</span></Link>
      <nav>
        <Link to="/">Início</Link>
        <Link to="/catalogo">Catálogo</Link>
      </nav>
    </header>
  );
}

export default Header;