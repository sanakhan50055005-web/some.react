import { Link } from 'react-router-dom';

const Footer = () => (
  <footer className="app-footer">
    <div className="container app-footer__inner">
      <Link to="/" className="app-brand" aria-label="Daymark home">
        <span className="app-brand__mark" aria-hidden="true">d</span>
        <span>daymark<span className="app-brand__period">.</span></span>
      </Link>
      <p>A little more focus, every day.</p>
      <span className="app-footer__copyright">© {new Date().getFullYear()} Daymark</span>
    </div>
  </footer>
);

export default Footer;
