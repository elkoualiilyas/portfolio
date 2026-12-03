import { profile } from '../data/portfolioData';

export default function Contact() {
  return <section id="contact" tabIndex={-1} className="section-padding"><div className="max-w-7xl mx-auto">
    <p className="eyebrow">CONTACT / STAGE DE FIN D’ÉTUDES</p><div className="section-intro"><h2 className="heading">Construisons la suite.<br /><span className="text-secondary">Côté défense.</span></h2><p>Je recherche un stage PFE en cybersécurité, avec un intérêt pour les opérations SOC, le blue teaming et la GRC.</p></div>
    <div className="contact-grid"><a className="contact-card" href={`mailto:${profile.email}`}><span>Email</span><strong>{profile.email}</strong><span aria-hidden="true">↗</span></a><a className="contact-card" href={profile.phoneHref}><span>Téléphone</span><strong>{profile.phone}</strong><span aria-hidden="true">↗</span></a><a className="contact-card" href={profile.linkedin} target="_blank" rel="noopener noreferrer"><span>Échangeons</span><strong>LinkedIn</strong><span aria-hidden="true">↗</span></a></div>
    <form action="https://formspree.io/f/mqabklow" method="POST" className="contact-form"><h3>Un projet, une opportunité ?</h3><div className="form-row"><div><label htmlFor="name">Nom</label><input type="text" id="name" name="name" autoComplete="name" required /></div><div><label htmlFor="email">Email</label><input type="email" id="email" name="email" autoComplete="email" required /></div></div><label htmlFor="message">Message</label><textarea id="message" name="message" rows="5" required /><button type="submit" className="primary-button">Envoyer le message ↗</button></form>
    <footer className="site-footer"><span>© {new Date().getFullYear()} {profile.name} · Casablanca, Maroc</span><span>Arabe · Français · Anglais</span><a href={profile.github} target="_blank" rel="noopener noreferrer">GitHub ↗</a></footer>
  </div></section>;
}
