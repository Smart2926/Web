import "./Nav.css";
import { NavLink } from "react-router-dom";

export default function Nav(){
  return (
    <nav className="nav">
      <ul>
        <li><NavLink to="/" end>Home</NavLink></li>
        <li><NavLink to="/catalog">Catalog</NavLink></li>
        <li><NavLink to="/cart">Cart</NavLink></li>
      </ul>
    </nav>
  );
}
