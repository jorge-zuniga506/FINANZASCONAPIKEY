import { Link } from "react-router-dom";

const Navbar = () => {
  return (
    <nav>
      <Link to="/">Inicio</Link>
      {/* futuras rutas */}
      {/* <Link to="/reportes">Reportes</Link> */}
    </nav>
  );
};

export default Navbar;