import { Link } from 'react-router-dom';

const questions = [
  {
    question: 'What is this app for?',
    answer: 'It is a straightforward personal task list: add what you need to do, give it a due date or priority, and keep your plans in one place.',
  },
  {
    question: 'Can I use it on my phone?',
    answer: 'Yes. The website adapts to mobile screens, so you can use it in your phone browser. A dedicated app can be built later with the same product and account experience.',
  },
  {
    question: 'Where are my tasks saved?',
    answer: 'Right now, tasks are saved in this browser and kept separate for each signed-in demo account. They are not yet synced between devices.',
  },
];

const FAQs = () => (
  <section className="faq-section" id="faq">
    <div className="container faq-section__inner">
      <div className="faq-intro">
        <span className="eyebrow">Good to know</span>
        <h2>A few things<br /><span>you might wonder.</span></h2>
        <p>Want to learn a little more about the app and how it works?</p>
        <Link to="/contact" className="button-text">Get in touch <span aria-hidden="true">→</span></Link>
      </div>
      <div className="faq-list">
        {questions.map(({ question, answer }, index) => (
          <details className="faq-item" key={question} open={index === 0}>
            <summary>{question}<span aria-hidden="true" /></summary>
            <p>{answer}</p>
          </details>
        ))}
      </div>
    </div>
  </section>
);

export default FAQs;
