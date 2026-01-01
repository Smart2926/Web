import "./Footer.css";

export default function Footer(){
  const year = new Date().getFullYear();
  return (
    <footer className="footer">
      <div className="container footer__top">
        <div className="footer__branding">
          <h4>Branding stuff</h4>
          <p>BookShop — your online space for discovering, collecting, and sharing books.</p>
        </div>
        <div className="footer__logo">
          <div className="logo"><span className="logo__dot" /> BookShop</div>
        </div>
        <nav className="footer__social" aria-label="social links">
          <a href="https://www.facebook.com" target="_blank" rel="noreferrer" aria-label="Facebook" className="social">f</a>
          <a href="https://twitter.com" target="_blank" rel="noreferrer" aria-label="Twitter" className="social">x</a>
          <a href="https://www.linkedin.com" target="_blank" rel="noreferrer" aria-label="LinkedIn" className="social">in</a>
        </nav>
      </div>
      <hr className="footer__line" />
      <div className="container footer__bottom">
        <p>{year} IoT © Copyright — all rights reserved</p>
      </div>
    </footer>
  );
}
