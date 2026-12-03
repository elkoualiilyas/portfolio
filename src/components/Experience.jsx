import { experiences } from '../data/portfolioData';

export default function Experience() {
  return <section id="experience" tabIndex={-1} className="section-padding experience-section"><div className="max-w-7xl mx-auto">
    <p className="eyebrow">PARCOURS / APPRENDRE SUR LE TERRAIN</p><div className="section-intro"><h2 className="heading">Des expériences<br /><span className="text-secondary">qui se complètent.</span></h2><p>Des systèmes et du développement vers la défense des environnements et la protection des données.</p></div>
    <div className="experience-layout"><div className="timeline">{experiences.map(item => <article key={item.company}><p className="timeline-period">{item.period}</p><h3>{item.company}</h3><p className="timeline-role">{item.title}</p><p>{item.description}</p></article>)}</div>
      <div className="education-column"><article className="education-card"><p className="eyebrow">FORMATION</p><h3>EMSI Casablanca</h3><p className="timeline-role">Cycle d’ingénieur en informatique et réseaux</p><p>2024 – présent · 5e année</p><hr /><h3>ISGI Khouribga</h3><p className="timeline-role">Développement digital · applications mobiles</p><p>2022 – 2024</p><hr /><p>Diplôme PIE · OFPPT : entrepreneuriat, résolution de problèmes et apprentissage par action.</p><p>Baccalauréat sciences physiques · Lycée Ibn Abdoun · 2022.</p></article>
      <article className="distinction-card"><p className="eyebrow">DISTINCTION / KASBAH</p><strong>7e place au Maroc</strong><h3>Simulation de crise cyber</h3><p>EMSI × CyberSup · Cellule SOC n° 8</p><p>Analyse de situation, coordination en équipe et gestion des incidents au sein d’une cellule SOC.</p></article></div>
    </div>
  </div></section>;
}
