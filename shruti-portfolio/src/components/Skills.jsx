import { useEffect, useRef } from 'react';
import './Skills.css';

const skillCards = [
  { icon: '💻', name: 'Languages', tags: ['Python', 'JavaScript', 'C', 'HTML', 'CSS'] },
  { icon: '🌐', name: 'Web Development', tags: ['React', 'Node.js', 'Tailwind', 'REST APIs'] },
  { icon: '🎨', name: 'Design & Tools', tags: ['Figma', 'Git', 'VS Code', 'Linux'] },
  { icon: '🧠', name: 'Currently Exploring', tags: ['Machine Learning', 'TypeScript', 'Next.js', 'NLP'] },
];

export default function Skills() {
  return (
    <section id="skills" className="skills">
      <div className="skills-inner">
        <div className="skills-header reveal">
          <p className="section-eyebrow">What I know</p>
          <h2 className="section-title">Skills &amp; <em>Tools</em></h2>
          <div className="s-line" style={{ margin: '1.2rem auto 0' }} />
        </div>
        <div className="skills-grid">
          {skillCards.map((card) => (
            <div className="skill-card reveal" key={card.name}>
              <div className="skill-card-icon">{card.icon}</div>
              <div className="skill-card-name">{card.name}</div>
              <div className="skill-tags">
                {card.tags.map((t) => <span className="stag" key={t}>{t}</span>)}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
