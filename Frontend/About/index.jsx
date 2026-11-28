import { Link } from 'react-router-dom';

const About = () => (
  <main className="info-page">
    <section className="info-hero">
      <div className="container">
        <span className="eyebrow">A little about daymark</span>
        <h1>Make the everyday<br /><span>feel more manageable.</span></h1>
        <p>Daymark is a simple personal task list built to help you keep track of what matters, without adding more noise to your day.</p>
        <Link className="button-primary" to="/auth/register">Try the workspace <span aria-hidden="true">→</span></Link>
      </div>
    </section>
    <section className="info-content container">
      <div className="info-content__number">01</div>
      <div>
        <h2>Start with a clear next step.</h2>
        <p>Add tasks, set due dates, and choose a priority when it helps. Your workspace is intentionally simple, so it’s easy to spend less time organizing and more time doing.</p>
      </div>
      <div className="info-content__note">
        <span className="eyebrow">Built for everyday use</span>
        <p>Sign in to keep your personal tasks separate from other demo accounts.</p>
      </div>
    </section>
  </main>
);

export default About;
