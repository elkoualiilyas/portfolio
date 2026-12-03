import { useState } from 'react';
import { projects } from '../data/portfolioData';
import ProjectDetailModal from './ProjectDetailModal';
import ProjectDemoScene from './ProjectDemoScene';

const filters = [{ id: 'cyber', label: 'Cybersécurité' }, { id: 'dev', label: 'Web & IA' }, { id: 'all', label: 'Tous les projets' }];

export default function Projects() {
  const [selectedProject, setSelectedProject] = useState(null);
  const [filter, setFilter] = useState('cyber');
  const visibleProjects = projects.filter(project => filter === 'all' || project.group === filter);
  return (
    <section id="projects" className="section-padding">
      <div className="max-w-7xl mx-auto">
        <p className="eyebrow">PROJETS / DU CONTEXTE À LA MISE EN PRATIQUE</p>
        <div className="section-intro"><h2 className="heading">La sécurité,<br /><span className="text-secondary">mise à l’épreuve.</span></h2><p>Des projets académiques et des contributions en stage. Chaque étude présente le contexte, l’architecture, les réalisations et leurs limites.</p></div>
        <div className="project-filters" aria-label="Filtrer les projets">{filters.map(item => <button type="button" key={item.id} aria-pressed={filter === item.id} onClick={() => setFilter(item.id)}>{item.label}<span>{projects.filter(project => item.id === 'all' || project.group === item.id).length}</span></button>)}</div>
        <p className="sr-only" role="status">{visibleProjects.length} projets affichés</p>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {visibleProjects.map((project, index) => (
            <button type="button" className={`project-card project-${index % 3}`} key={project.id} onClick={() => setSelectedProject(project)} aria-haspopup="dialog" aria-label={`Voir le projet ${project.title}`}>
              <div className="project-art" aria-hidden="true"><span className="project-number">{String(index + 1).padStart(2, '0')} / {project.year}</span><ProjectDemoScene projectId={project.id} stage={3} preview /><span className="project-art-label">{project.category}</span></div>
              <div className="project-body"><p className="eyebrow">{project.category}</p><h3>{project.title}</h3><p className="project-subtitle">{project.subtitle}</p><p className="project-description">{project.description}</p><div className="tech-list">{project.technologies.slice(0, 4).map(tech => <span key={tech}>{tech}</span>)}</div><span className="project-cta">Voir l’étude et la démo <span aria-hidden="true">↗</span></span></div>
            </button>
          ))}
        </div>
      </div>
      {selectedProject && <ProjectDetailModal project={selectedProject} onClose={() => setSelectedProject(null)} />}
    </section>
  );
}
