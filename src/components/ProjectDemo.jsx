import { useEffect, useState } from 'react';
import demos from '../data/projectDemos.json';
import './ProjectDemo.css';

const STEP_DURATION = 3000;

function DemoPlayer({ demo }) {
  const [active, setActive] = useState(-1);
  const [playing, setPlaying] = useState(false);
  const last = demo.steps.length - 1;
  const step = demo.steps[active];

  useEffect(() => {
    if (!playing || active === last) return;
    const timer = window.setTimeout(() => {
      const next = active + 1;
      setActive(next);
      if (next === last) setPlaying(false);
    }, STEP_DURATION);
    return () => window.clearTimeout(timer);
  }, [active, last, playing]);

  function select(index) {
    setPlaying(false);
    setActive(index);
  }

  function togglePlayback() {
    if (!playing && (active === -1 || active === last)) setActive(0);
    setPlaying(!playing);
  }

  function replay() {
    setActive(0);
    setPlaying(true);
  }

  return (
    <section className="project-demo" aria-labelledby="project-demo-title" style={{ '--demo-accent': demo.accent }}>
      <p className="project-demo-label">Démonstration interactive · Données fictives</p>
      <h3 id="project-demo-title">{demo.hook}</h3>
      <p>{demo.scenario}</p>

      <div className="project-demo-steps" role="group" aria-label="Étapes de la démonstration">
        {demo.steps.map((item, index) => (
          <button type="button" key={item.label} onClick={() => select(index)} aria-current={active === index ? 'step' : undefined} data-completed={active > index}>
            <span className="project-demo-number" aria-hidden="true">{index + 1}</span>
            <span><strong>{item.label}</strong><small>{item.tech}</small></span>
          </button>
        ))}
      </div>
      <progress className="project-demo-progress" aria-label="Progression de la démonstration" max={demo.steps.length} value={active + 1} />

      <div className="project-demo-event" aria-live={playing ? 'off' : 'polite'} aria-atomic="true">
        {step ? (
          <div key={active} className="project-demo-sample">
            <strong>{step.signal}</strong>
            <code>{step.sample}</code>
            <p>{step.detail}</p>
          </div>
        ) : <p>Lancez la lecture ou sélectionnez une étape pour voir son résultat.</p>}
      </div>

      <div className="project-demo-controls" role="group" aria-label="Contrôles de lecture">
        <button type="button" onClick={togglePlayback}>{playing ? 'Pause' : active < 0 ? 'Lire' : active === last ? 'Relancer' : 'Reprendre'}</button>
        <button type="button" onClick={replay} disabled={active < 0 || (playing && active === 0)}>Rejouer</button>
        <button type="button" onClick={() => select(active + 1)} disabled={active === last}>Étape suivante</button>
      </div>
      <p className="project-demo-outcome" hidden={active !== last}><strong>Résultat simulé</strong> · {demo.outcome}</p>
    </section>
  );
}

export default function ProjectDemo({ projectId }) {
  const demo = demos[projectId];
  return demo ? <DemoPlayer key={projectId} demo={demo} /> : null;
}
