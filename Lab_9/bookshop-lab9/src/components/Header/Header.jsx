import "./Header.css";
import Logo from "../Logo/Logo";
import Nav from "../Nav/Nav";


export default function Header(){
  return (
   

    <header className="header">
    
      <div className="container header__bar">
        <Logo />
        <div className="header__spacer" />
        <Nav />
      </div>
    </header>
  
  );
}
