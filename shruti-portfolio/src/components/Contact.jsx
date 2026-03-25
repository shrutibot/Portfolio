import './Contact.css';

const links = [
  { icon: '✉️', label: 'Email', val: 'shrutithapa010@gmail.com', href: 'mailto:shrutithapa010@gmail.com' },
  { icon: '🐙', label: 'GitHub', val: 'github.com/shrutibot', href: 'https://github.com/shrutibot/' },
  { icon: '💼', label: 'LinkedIn', val: 'Shruti Thapa', href: 'https://www.linkedin.com/in/shruti-thapa-28b48b38b/' },
];

export default function Contact() {
  return (
    <section id="contact" className="contact">
      <div className="contact-inner">
        <div className="reveal">
          <p className="section-eyebrow">Get in touch</p>
          <h2 className="section-title">Let's work<br /><em>together</em></h2>
          <div className="s-line" />
          <a href="mailto:shrutithapa010@gmail.com" className="contact-big-email">
            shrutithapa010@gmail.com ↗
          </a>
          <p className="contact-note">
            Whether it's a collaboration, an opportunity, or just a hello — I'd love to hear from you.
            Always open to new ideas and conversations.
          </p>
        </div>
        <div className="contact-links reveal">
          {links.map((l) => (
            <a href={l.href} target={l.href.startsWith('http') ? '_blank' : undefined}
              rel="noreferrer" className="clink" key={l.label}>
              <span className="clink-icon">{l.icon}</span>
              <div>
                <div className="clink-label">{l.label}</div>
                <div className="clink-val">{l.val}</div>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
