import { Link } from 'react-router-dom';

const Contact = () => (
  <main className="info-page">
    <section className="info-hero info-hero--contact">
      <div className="container">
        <span className="eyebrow">Here to help</span>
        <h1>Questions about<br /><span>your next step?</span></h1>
        <p>This project is currently a demo, so there isn’t a connected support inbox yet. You can explore the app and its answers below.</p>
        <div className="info-actions">
          <Link className="button-primary" to="/">Explore the home page <span aria-hidden="true">→</span></Link>
          <Link className="button-text" to="/auth/login">Go to sign in</Link>
        </div>
      </div>
    </section>
    <section className="info-content info-content--contact container">
      <div className="info-content__number">?</div>
      <div>
        <h2>Need a quick answer?</h2>
        <p>Visit the FAQ section on the home page for details about using the task list, mobile browser support, and how demo tasks are stored.</p>
        <Link className="button-text" to="/#faq">Browse the FAQs <span aria-hidden="true">→</span></Link>
      </div>
    </section>
  </main>
);

export default Contact;
