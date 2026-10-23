import avatar from '../assets/avatar.png';
import { profile } from '../data/portfolioData';

export default function Hero() {
  return (
    <>
      <section id="home" className="hero section-padding">
        <div className="hero-layout max-w-7xl mx-auto">
          <div>
            <p className="eyebrow">ILYAS ELKOUALI / RÉSEAUX & CYBERSÉCURITÉ</p>
            <h1>Comprendre.<br /><span>Détecter.</span><br />Protéger.</h1>
            <p className="hero-description">Élève ingénieur en 5e année à l’EMSI Casablanca, orienté <strong>blue team et opérations SOC</strong>. Je relie supervision, investigation et automatisation, avec un intérêt pour la gouvernance, les risques et la conformité.</p>
            <div className="hero-actions"><a className="primary-button" href="#projects">Explorer mes projets ↗</a><a className="secondary-button" href={`${import.meta.env.BASE_URL}cv-ilyas-elkouali.pdf`} download>Télécharger mon CV ↓</a></div>
            <div className="hero-links"><a href={profile.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn ↗</a><a href={profile.github} target="_blank" rel="noopener noreferrer">GitHub ↗</a></div>
            <p className="hero-location"><span className="status-dot" /> RECHERCHE DE STAGE PFE EN CYBERSÉCURITÉ · CASABLANCA</p>
          </div>
          <div className="hero-portrait"><div className="portrait-orbit" aria-hidden="true" /><img src={avatar} alt="Avatar illustré d’Ilyas Elkouali" /><div className="portrait-caption"><span>Mon terrain de pratique</span><strong>Blue team / SOC</strong></div><span className="portrait-symbol" aria-hidden="true">{'{ }'}</span><span className="portrait-tag">SIEM · DÉTECTION · RÉPONSE</span></div>
        </div>
        <div className="hero-bottom max-w-7xl mx-auto"><span>01 / SÉCURITÉ OPÉRATIONNELLE</span><span>02 / SÉCURISATION DES ACCÈS</span><span>03 / INTÉRÊT POUR LA GRC</span></div>
      </section>
      <section id="about" className="about-strip section-padding">
        <div className="max-w-7xl mx-auto about-layout"><p className="eyebrow">À PROPOS / MON APPROCHE</p><div><h2>Une pratique défensive.<br />Une vision attentive aux risques.</h2><p>Mon parcours combine des projets SIEM, la détection d’intrusions, la sécurisation des accès et la protection de données bancaires. Ma maîtrise du blue teaming s’appuie sur l’analyse de logs, la qualification d’événements et la mise en place de réponses automatisées dans mes projets.</p><p>Je souhaite approfondir la GRC pour mieux relier les contrôles techniques aux risques métier : gouvernance, contrôle d’accès, traçabilité et conformité. Mes projets KYC et Teleport me donnent des points d’appui concrets pour cette orientation.</p><div className="tech-list"><span>Blue team & SOC</span><span>Investigation & automatisation</span><span>GRC : intérêt et notions</span></div></div></div>
        <div className="skills-grid max-w-7xl mx-auto">
          <article><span className="skill-index">01 / BLUE TEAM</span><h3>Observer et qualifier</h3><p>Supervision SIEM, analyse de logs, détection d’intrusions, investigation et gestion des incidents.</p><div className="tech-list"><span>Wazuh</span><span>ELK</span><span>Sysmon</span><span>pfSense</span></div></article>
          <article><span className="skill-index">02 / SYSTÈMES & ACCÈS</span><h3>Renforcer les contrôles</h3><p>Systèmes Linux/Windows, réseaux TCP/IP, accès SSH centralisés, authentification et audit.</p><div className="tech-list"><span>Teleport</span><span>RBAC / MFA</span><span>Docker</span><span>VMware</span></div></article>
          <article><span className="skill-index">03 / GRC</span><h3>Relier technique et risque</h3><p>Notions de gouvernance, analyse de risques, traçabilité et sensibilisation aux enjeux de conformité et de LCB-FT.</p><div className="tech-list"><span>Contrôle d’accès</span><span>Consentement</span><span>Audit</span></div></article>
        </div>
      </section>
    </>
  );
}
