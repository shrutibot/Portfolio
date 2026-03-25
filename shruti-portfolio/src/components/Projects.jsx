import './Projects.css';

const projects = [
  {
    num: 'One', emoji: '🎨', thumbClass: 'pt1',
    title: 'UI Design Portfolio',
    desc: 'A collection of UI/UX concepts and mockups — mobile apps, dashboards, and interfaces built with a focus on clean, user-first design thinking.',
    tags: ['Figma', 'HTML/CSS'],
    github: 'https://github.com/shrutibot/',
  },
  {
    num: 'Two', emoji: '🤖', thumbClass: 'pt2',
    title: 'ML Sentiment Analyser',
    desc: 'A text classification model that reads sentiment from user reviews — built with NLP techniques and deployed through a clean web interface.',
    tags: ['Python', 'scikit-learn'],
    github: 'https://github.com/shrutibot/',
  },
  {
    num: 'Three', emoji: '✦', thumbClass: 'pt3',
    title: 'Personal Portfolio',
    desc: 'This very site — designed and built from scratch. Soft, elegant, and every detail intentional. A little corner of the internet that feels like me.',
    tags: ['React', 'JavaScript'],
    github: 'https://github.com/shrutibot/',
  },
];

export default function Projects() {
  return (
    <section id="projects" className="projects">
      <div className="projects-inner">
        <div className="projects-header reveal">
          <p className="section-eyebrow">My work</p>
          <h2 className="section-title">Featured <em>Projects</em></h2>
          <div className="s-line" style={{ margin: '1.2rem auto 0' }} />
        </div>
        <div className="projects-grid">
          {projects.map((p) => (
            <div className="proj-card reveal" key={p.title}>
              <div className={`proj-thumb ${p.thumbClass}`}>{p.emoji}</div>
              <div className="proj-body">
                <div className="proj-num">{p.num}</div>
                <div className="proj-title">{p.title}</div>
                <p className="proj-desc">{p.desc}</p>
                <div className="proj-footer">
                  <div className="proj-tags">
                    {p.tags.map((t) => <span className="ptag" key={t}>{t}</span>)}
                  </div>
                  <a href={p.github} target="_blank" rel="noreferrer" className="proj-link">GitHub ↗</a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
