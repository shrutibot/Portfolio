import photo from '../assets/photo.jpg';
import './About.css';

const interests = [
  { icon: '🎵', text: 'Music — always on, always loud' },
  { icon: '🌿', text: 'Exploring nature & slow walks' },
  { icon: '🎨', text: 'UI/UX design & interface ideas' },
  { icon: '🔭', text: 'Picking up new tools & tech' },
];

export default function About() {
  return (
    <section id="about" className="about">
      <div className="about-inner">
        <div className="reveal">
          <p className="section-eyebrow">About me</p>
          <h2 className="section-title">A little bit<br />about <em>me</em></h2>
          <div className="s-line" />
          <p className="about-text">
            I'm a 3rd year Computer Engineering student with a genuine love for UI design.
            I enjoy making digital things that feel as good as they look — clean layouts,
            thoughtful interactions, and designs that actually make sense to the people using them.
          </p>
          <p className="about-text">
            When I'm not studying or designing, I'm probably listening to music, wandering somewhere
            in nature, or down a rabbit hole of design trends I never planned to explore.
            I'm always learning something new, whether it's a tool, a concept, or just a better way to think.
          </p>
          <div className="about-interests">
            {interests.map((item) => (
              <div className="interest-item" key={item.text}>
                <span className="interest-icon">{item.icon}</span>
                <span className="interest-text">{item.text}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="about-right-wrap reveal">
          <div className="about-deco-blob" />
          <div className="about-photo-card">
            <img src={photo} alt="Shruti Thapa" />
            <div className="about-photo-caption">Shruti Thapa</div>
          </div>
        </div>
      </div>
    </section>
  );
}
