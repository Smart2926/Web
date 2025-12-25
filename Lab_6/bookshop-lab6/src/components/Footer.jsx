export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="footer">
      <div className="container footer__top">
        <div className="footer__branding">
          <h4>Branding stuff</h4>
          <p>
            BookShop — your online space for discovering, collecting, and sharing books.  
            Whether you’re into fiction, science, or art — we help you find your next favorite read.
          </p>
        </div>

        <div className="footer__logo">
          <div className="logo"><span className="logo__dot" /> BookShop</div>
        </div>

        <nav className="footer__social" aria-label="social links">
          <a href="https://www.facebook.com" target="_blank" rel="noreferrer" aria-label="Facebook" className="social">
            <svg viewBox="0 0 24 24"><path d="M22 12a10 10 0 1 0-11.6 9.9v-7h-2v-3h2V9.6c0-2 1.2-3.1 3-3.1.9 0 1.8.1 2 .1v2.3h-1.1c-1 0-1.3.6-1.3 1.2V12h2.4l-.4 3h-2v7A10 10 0 0 0 22 12z"/></svg>
          </a>
          <a href="https://twitter.com" target="_blank" rel="noreferrer" aria-label="Twitter" className="social">
            <svg viewBox="0 0 24 24"><path d="M18 2h3l-7.5 8.6L22 22h-6.9l-5.1-6.6L4.2 22H1l8-9.2L2 2h7l4.6 6.1L18 2z"/></svg>
          </a>
          <a href="https://www.linkedin.com" target="_blank" rel="noreferrer" aria-label="LinkedIn" className="social">
            <svg viewBox="0 0 24 24"><path d="M6.94 8.5H4V20h2.94V8.5zM5.47 7.2A1.73 1.73 0 1 1 5.48 3.7a1.73 1.73 0 0 1-.01 3.5zM21 20h-2.94v-5.8c0-1.38-.5-2.33-1.73-2.33-.94 0-1.5.63-1.75 1.24-.09.2-.11.49-.11.77V20H11.5s.04-9.92 0-10.95h2.94v1.55c.39-.6 1.1-1.46 2.67-1.46 1.95 0 3.89 1.27 3.89 4.01V20z"/></svg>
          </a>
          <a href="https://www.google.com" target="_blank" rel="noreferrer" aria-label="Google" className="social">
            <svg viewBox="0 0 24 24"><path d="M21.8 10.2H12v3.6h5.6a4.8 4.8 0 1 1-1.8-5.2l2.6-2.5A8.5 8.5 0 1 0 12 20.5c4.1 0 8.2-3 8.2-8.6 0-.6 0-1.1-.4-1.7z"/></svg>
          </a>
        </nav>
      </div>

      <hr className="footer__line" />

      <div className="container footer__bottom">
        <p>2020 IoT © Copyright — all rights reserved</p>
      </div>
    </footer>
  );
}
