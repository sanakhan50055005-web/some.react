import { Link } from 'react-router-dom';
import { useAuth } from '../../src/context/useAuth';

const Hero = () => {
  const { isAuth } = useAuth();

  return (
    <section className="landing-hero">
      <div className="container landing-hero__inner">
        <div className="landing-hero__copy">
          <span className="eyebrow"><span /> A little more focus, every day</span>
          <h1>Make room for<br /><span>what matters.</span></h1>
          <p>
            A calmer way to keep track of your plans. Capture the to-dos,
            set a priority, and give your day a little more direction.
          </p>
          <div className="landing-hero__actions">
            <Link className="button-primary" to={isAuth ? '/dashboard' : '/auth/register'}>
              {isAuth ? 'Open my workspace' : 'Get started'} <span aria-hidden="true">→</span>
            </Link>
            <Link className="button-text" to="/about">Discover the app</Link>
          </div>
          <div className="landing-hero__note">
            <span className="note-check" aria-hidden="true">✓</span>
            <span>Simple to start. Easy to come back to.</span>
          </div>
        </div>

        <div className="focus-card" aria-label="Preview of a task list">
          <div className="focus-card__top">
            <div>
              <span className="focus-card__date">YOUR DAY, IN FOCUS</span>
              <h2>A good place to start</h2>
            </div>
            <span className="focus-card__sun" aria-hidden="true">✳</span>
          </div>
          <div className="focus-progress">
            <div className="focus-progress__label"><span>Today’s focus</span><strong>2 of 3</strong></div>
            <div className="focus-progress__track"><span /></div>
          </div>
          <ul className="focus-list">
            <li className="focus-list__item is-done">
              <span className="focus-list__check" aria-hidden="true">✓</span>
              <span><strong>Plan the week ahead</strong><small>Personal</small></span>
              <span className="focus-tag focus-tag--green">Done</span>
            </li>
            <li className="focus-list__item">
              <span className="focus-list__check" aria-hidden="true" />
              <span><strong>Make time for a deep-work block</strong><small>Today · 10:30 am</small></span>
              <span className="focus-tag focus-tag--blue">Focus</span>
            </li>
            <li className="focus-list__item">
              <span className="focus-list__check" aria-hidden="true" />
              <span><strong>Take a proper lunch break</strong><small>Today · 12:30 pm</small></span>
              <span className="focus-tag focus-tag--gold">Later</span>
            </li>
          </ul>
          <div className="focus-card__footer"><span className="focus-avatar">A</span><span>Your plans, all in one place</span><span aria-hidden="true">↗</span></div>
        </div>
      </div>
      <div className="hero-orb hero-orb--one" />
      <div className="hero-orb hero-orb--two" />
    </section>
  );
};

export default Hero;
