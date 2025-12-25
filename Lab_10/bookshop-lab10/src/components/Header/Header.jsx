
import "./Header.css";
import Logo from "../Logo/Logo";
import Nav from "../Nav/Nav";

import { useNavigate } from "react-router-dom";
import { useDispatch } from "react-redux";

import { logoutUser, getAuthUser } from "../../utils/auth";
import { clearCart } from "../../redux/actions";
import { clearUserCart } from "../../utils/cartStorage";

export default function Header() {
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const handleSignOut = () => {
  

    logoutUser();

    navigate("/login");
  };

  return (
    <header className="header">
      <div className="container header__bar">
        <Logo />
        <div className="header__spacer" />
        <Nav />
        <button className="header__signout" onClick={handleSignOut}>
          Sign out
        </button>
      </div>
    </header>
  );
}