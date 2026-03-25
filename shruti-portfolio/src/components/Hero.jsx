import photo from '../assets/photo.jpg';
import './Hero.css';

export default function Hero() {
  return (
    <section id="hero" className="hero">
      <div className="hero-blob hb1" />
      <div className="hero-blob hb2" />
      <div className="hero-blob hb3" />

      {/* LEFT */}
      <div className="hero-left">
        <p className="hero-greeting">Hello, I'm</p>
        <h1 className="hero-name">
          Shruti
          <span className="hero-name-italic">Thapa</span>
        </h1>
        <p className="hero-tagline">Where design meets technology</p>
        <p className="hero-desc">
          A Computer Engineering student who loves turning simple ideas into clean,
          beautiful digital experiences. UI design is where my heart is.
        </p>
        <div className="hero-actions">
          <a href="#projects" className="btn btn-rose">View my work</a>
          <a href="#contact" className="btn btn-outline">Say hello ✉</a>
        </div>
        <div className="hero-socials">
          <a href="https://github.com/shrutibot/" target="_blank" rel="noreferrer" className="hero-social">GitHub</a>
          <a href="https://www.linkedin.com/in/shruti-thapa-28b48b38b/" target="_blank" rel="noreferrer" className="hero-social">LinkedIn</a>
          <a href="mailto:shrutithapa010@gmail.com" className="hero-social">Email</a>
        </div>
      </div>

      {/* RIGHT — PHOTO */}
      <div className="hero-right">
        <div className="photo-wrap">
          <div className="photo-deco-circle pdc1" />
          <div className="photo-deco-circle pdc2" />
          <div className="photo-corner-deco pcd-tl" />
          <div className="photo-corner-deco pcd-br" />
          <div className="photo-frame">
            <img src={photo} alt="Shruti Thapa" />
          </div>
          <span className="floral fl1">🌸</span>
          <span className="floral fl2">✿</span>
          <span className="floral fl3">❀</span>
        </div>
      </div>

      <div className="scroll-hint">
        <div className="scroll-bar" />
        <span>scroll</span>
      </div>
    </section>
  );
}
