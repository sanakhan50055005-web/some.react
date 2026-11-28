import { useEffect, useState } from 'react';
import { Alert, message } from 'antd';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/useAuth';

const Navbar = () => {
  const { isAuth, handleLogout } = useAuth();
  const navigate = useNavigate();
  const [logoutNotice, setLogoutNotice] = useState(false);

  useEffect(() => {
    if (!logoutNotice) return undefined;

    const timeoutId = window.setTimeout(() => setLogoutNotice(false), 3000);
    return () => window.clearTimeout(timeoutId);
  }, [logoutNotice]);

  const handleLogoutClick = async () => {
    try {
      await handleLogout();
      setLogoutNotice(true);
      navigate('/auth/login', { replace: true });
    } catch (error) {
      console.error('Unable to sign out.', error);
      message.error('Unable to sign out. Please try again.');
    }
  };

  return (
    <>
      {logoutNotice && (
        <Alert
          className="app-auth-notice"
          type="success"
          showIcon
          closable
          message="Signed out successfully."
          onClose={() => setLogoutNotice(false)}
        />
      )}
      <nav className="navbar navbar-expand-lg navbar-light app-navbar">
        <div className="container">
          <Link to="/" className="navbar-brand app-brand" aria-label="Daymark home">
            <span className="app-brand__mark" aria-hidden="true">d</span>
            <span>daymark<span className="app-brand__period">.</span></span>
          </Link>
          <button
            className="navbar-toggler app-navbar__toggle"
            type="button"
            data-bs-toggle="collapse"
            data-bs-target="#navbarNav"
            aria-controls="navbarNav"
            aria-expanded="false"
            aria-label="Toggle navigation"
          >
            <span className="navbar-toggler-icon" />
          </button>
          <div className="collapse navbar-collapse" id="navbarNav">
            <ul className="navbar-nav mx-auto">
              <li className="nav-item">
                <NavLink to="/" end className={({ isActive }) => `nav-link${isActive ? ' active' : ''}`}>Home</NavLink>
              </li>
              <li className="nav-item">
                <NavLink to="/about" className={({ isActive }) => `nav-link${isActive ? ' active' : ''}`}>About</NavLink>
              </li>
              <li className="nav-item">
                <NavLink to="/contact" className={({ isActive }) => `nav-link${isActive ? ' active' : ''}`}>Contact</NavLink>
              </li>
            </ul>
            <div className="app-navbar__actions">
              {isAuth ? (
                <>
                  <Link className="navbar-workspace" to="/dashboard">My workspace <span aria-hidden="true">↗</span></Link>
                  <button className="navbar-login" type="button" onClick={handleLogoutClick}>Sign out</button>
                </>
              ) : (
                <>
                  <Link className="navbar-login" to="/auth/login">Log in</Link>
                  <Link className="button-primary button-primary--small" to="/auth/register">Get started <span aria-hidden="true">→</span></Link>
                </>
              )}
            </div>
          </div>
        </div>
      </nav>
    </>
  );
};

export default Navbar;
