import { Link } from "react-router-dom";
import "./Navbar.css";

function Navbar() {
  return (
    <nav className="nav">
      <div className="nav-logo">DEEPAVIMENTOS</div>

      <div className="nav-links">
        <Link to="/">Inicio</Link>
        <Link to="/about">Acerca</Link>
        <Link to="/contact">Contacto</Link>
      </div>
    </nav>
  );
}

export default Navbar;
