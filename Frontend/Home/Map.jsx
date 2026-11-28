import { Link } from 'react-router-dom';
import { useAuth } from '../../src/context/useAuth';

const Map = () => {
  const { isAuth } = useAuth();

  return (
    <section className="closing-cta">
      <div className="container closing-cta__inner">
        <div className="closing-cta__shape" aria-hidden="true"><span>✳</span></div>
        <div>
          <span className="eyebrow">Start where you are</span>
          <h2>Your next clear day<br />starts with one small step.</h2>
        </div>
        <Link className="button-primary button-primary--light" to={isAuth ? '/dashboard' : '/auth/register'}>
          {isAuth ? 'Go to my workspace' : 'Make a little space'} <span aria-hidden="true">→</span>
        </Link>
      </div>
    </section>
  );
};

export default Map;
