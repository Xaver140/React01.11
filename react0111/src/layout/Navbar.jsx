import { NavLink } from "react-router-dom";

function Navbar() {
  return (
    <nav>
      <ul>
        <li><NavLink to="/" end>Főoldal</NavLink></li>
        <li><NavLink to="/felhasznalok">Felhasználók</NavLink></li>
        <li><NavLink to="/termekek">Termékek</NavLink></li>
      </ul>
    </nav>
  );
}

export default Navbar;
