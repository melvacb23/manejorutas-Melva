import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav>
      <Link to="/">Dashboard</Link> |{" "}
      <Link to="/servicios">Servicios</Link> |{" "}
      <Link to="/portafolio">Portafolio</Link> |{" "}
      <Link to="/soporte">Soporte</Link>
    </nav>
  );
}

export default Navbar;