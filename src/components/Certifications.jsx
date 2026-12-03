import { certifications, profile } from '../data/portfolioData';

export default function Certifications() {
  return <section id="certifications" tabIndex={-1} className="section-padding"><div className="max-w-7xl mx-auto">
    <p className="eyebrow">CERTIFICATIONS & ATTESTATIONS / FORMATION CONTINUE</p><div className="section-intro"><h2 className="heading">Consolider les bases.<br /><span className="text-secondary">Continuer à apprendre.</span></h2><p>Systèmes Unix, Python, ingénierie logicielle et communication : des acquis transversaux qui accompagnent mon parcours cyber.</p></div>
    <div className="cert-grid">{certifications.map(cert => <article className="cert-card" key={cert.title}><div className="cert-top"><span className="cert-seal" aria-hidden="true">✧</span><span>{cert.category}</span></div><h3>{cert.title}</h3><p className="cert-issuer">{cert.issuer}</p><p className="cert-date">{cert.date}</p>{cert.id && <p className="cert-id">Identifiant : {cert.id}</p>}<a href={`${profile.linkedin}/details/certifications/`} target="_blank" rel="noopener noreferrer" aria-label={`Voir ${cert.title} sur LinkedIn`}>Voir sur LinkedIn ↗</a></article>)}</div>
    <p className="cert-source">Titres, organismes, dates et identifiants repris du <a href={profile.linkedin} target="_blank" rel="noopener noreferrer">profil LinkedIn public ↗</a>. Les formations sont présentées sous leur intitulé d’origine.</p>
  </div></section>;
}
