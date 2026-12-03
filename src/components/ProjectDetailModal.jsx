import { useEffect, useRef } from 'react';
import { createPortal } from 'react-dom';
import ProjectDemo from './ProjectDemo';

export default function ProjectDetailModal({ project, onClose }) {
  const dialogRef = useRef(null);
  useEffect(() => {
    const dialog = dialogRef.current;
    const previousFocus = document.activeElement;
    const previousOverflow = document.body.style.overflow;
    dialog.showModal();
    document.body.style.overflow = 'hidden';
    return () => {
      dialog.close();
      document.body.style.overflow = previousOverflow;
      previousFocus?.focus();
    };
  }, []);

  function closeFromBackdrop(event) {
    if (event.target !== event.currentTarget) return;
    const rect = event.currentTarget.getBoundingClientRect();
    if (event.clientX < rect.left || event.clientX > rect.right || event.clientY < rect.top || event.clientY > rect.bottom) onClose();
  }

  return createPortal(
    <dialog ref={dialogRef} className="project-dialog" aria-labelledby="project-title" aria-describedby="project-summary" onCancel={event => { event.preventDefault(); onClose(); }} onClick={closeFromBackdrop}>
      <div className="dialog-header"><span className="eyebrow">ÉTUDE DE PROJET / {project.year}</span><button type="button" onClick={onClose} className="dialog-close" aria-label="Fermer les détails du projet" autoFocus>✕</button></div>
      <div className="dialog-content">
        <p className="eyebrow">{project.category}</p><h2 id="project-title">{project.title}</h2><p className="dialog-subtitle">{project.subtitle}</p>
        <div className="project-context"><p>{project.context}</p><p><strong>Ma contribution : </strong>{project.role}</p></div>
        <p id="project-summary">{project.overview}</p>
        <div className="tech-list">{project.technologies.map(tech => <span key={tech}>{tech}</span>)}</div>
        <ProjectDemo projectId={project.id} />
        <section><h3>Le besoin</h3><p>{project.challenge}</p></section>
        <section><h3>Les réalisations</h3><ul>{project.features.map(feature => <li key={feature}>{feature}</li>)}</ul></section>
        <section><h3>L’architecture</h3><div className="architecture">{project.architecture.map((step, index) => <p key={step}><span>0{index + 1}</span>{step}</p>)}</div></section>
        <section><h3>Les résultats</h3><p>{project.outcome}</p></section>
        {project.security && <section className="security-insight"><h3>Ce que ce projet apporte à ma pratique cyber</h3><p>{project.security}</p></section>}
        {project.limitations && <section><h3>Périmètre et perspectives</h3><p>{project.limitations}</p></section>}
        {(project.githubLink || project.demoLink) && <div className="dialog-links">{project.githubLink && <a className="primary-button" href={project.githubLink} target="_blank" rel="noopener noreferrer">Voir le code sur GitHub ↗</a>}{project.demoLink && <a className="primary-button" href={project.demoLink} target="_blank" rel="noopener noreferrer">Ouvrir la démo ↗</a>}{project.alternateLink && <a className="secondary-button" href={project.alternateLink} target="_blank" rel="noopener noreferrer">Démo GitHub Pages ↗</a>}</div>}
      </div>
    </dialog>, document.body,
  );
}
