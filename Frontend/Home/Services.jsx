const features = [
  {
    number: '01',
    title: 'Get it out of your head',
    description: 'Add a task in seconds, so you can stop carrying it around and get back to what you were doing.',
    mark: '↗',
    tone: 'lavender',
  },
  {
    number: '02',
    title: 'Know what comes first',
    description: 'Set a priority and a due date to turn a long list into a clear, manageable next step.',
    mark: '◎',
    tone: 'mint',
  },
  {
    number: '03',
    title: 'Keep your momentum',
    description: 'Your personal workspace keeps everything together and ready whenever you need it.',
    mark: '✳',
    tone: 'peach',
  },
];

const Services = () => (
  <section className="feature-section" id="features">
    <div className="container">
      <div className="section-heading">
        <span className="eyebrow">A simpler way to stay on top of it</span>
        <h2>Less juggling.<br /><span>More getting there.</span></h2>
        <p>Thoughtful tools for the everyday things that deserve your attention.</p>
      </div>
      <div className="feature-grid">
        {features.map((feature) => (
          <article className="feature-card" key={feature.number}>
            <div className={`feature-card__mark feature-card__mark--${feature.tone}`} aria-hidden="true">
              {feature.mark}
            </div>
            <span className="feature-card__number">{feature.number}</span>
            <h3>{feature.title}</h3>
            <p>{feature.description}</p>
            <span className="feature-card__arrow" aria-hidden="true">↗</span>
          </article>
        ))}
      </div>
    </div>
  </section>
);

export default Services;
