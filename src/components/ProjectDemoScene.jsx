import './ProjectDemoScene.css';

function Chip({ children, on = false }) {
  return <span className="scene-chip" data-on={on}>{children}</span>;
}

function Agentic({ stage }) {
  return <>
    <div className="scene-radar"><span className="scene-sweep" /><b className={stage >= 0 ? 'scene-contact' : ''}>LAB-07</b></div>
    <div className="scene-stack">
      <Chip on={stage >= 0}>Wazuh · Zeek · Suricata</Chip>
      <Chip on={stage >= 1}>Contexte · OpenCTI</Chip>
      <Chip on={stage >= 2}>TheHive · SOC-042</Chip>
      <Chip on={stage >= 3}>✓ Revu par l’analyste</Chip>
    </div>
  </>;
}

function Wazuh({ stage }) {
  return <div className="scene-stack">
    <div className="scene-between"><Chip on={stage >= 0}>SSH · LAB-01</Chip><Chip on={stage >= 1}>Wazuh · 192.0.2.42</Chip></div>
    {['Random Forest', 'XGBoost'].map((model, index) => (
      <div className="scene-meter" key={model}><span>{model}</span><i><b style={{ '--level': stage >= 2 ? (index ? '90%' : '82%') : '0%' }} /></i><strong>{stage >= 2 ? (index ? '90 %' : '82 %') : '—'}</strong></div>
    ))}
    <Chip on={stage >= 3}>{stage >= 3 ? '■ pfSense · paquet bloqué (simulé)' : 'pfSense · en attente du verdict'}</Chip>
  </div>;
}

function Kyc({ stage, blocked }) {
  return <div className="scene-stack">
    <div className="scene-transfer" data-blocked={blocked && stage >= 2}>
      <Chip on={stage >= 0}>Banque A</Chip>
      <div className="scene-rail" data-sent={stage >= 3 && !blocked}><b>{stage >= 1 ? 'AES' : 'KYC'}</b></div>
      <Chip on={stage >= 3 && !blocked}>Banque B</Chip>
    </div>
    <div className="scene-between"><Chip on={stage >= 1}>IPFS · fichier chiffré</Chip><Chip on={stage >= 2}>Fabric · {stage >= 2 ? (blocked ? 'consentement refusé' : 'consentement validé') : 'consentement requis'}</Chip></div>
  </div>;
}

function Elk({ stage }) {
  return <>
    <div className="scene-console">
      <span>WINLOGBEAT</span>
      <code>{stage >= 0 ? '4625 · LAB-02' : 'En attente de logs'}</code>
      {stage >= 1 && <code className="scene-reveal">event.outcome: failure</code>}
      {stage >= 2 && <code className="scene-reveal">Elasticsearch · EVT-042</code>}
    </div>
    <div className="scene-chart" role="img" aria-label={stage >= 3 ? 'Kibana : trois échecs fictifs, un par minute' : 'Kibana attend les événements'}>
      {[0, 1, 1, 0, 1].map((value, i) => <i key={i} style={{ '--level': stage >= 3 && value ? '65%' : '4%', '--delay': i * 65 + 'ms' }} />)}
      <small>Kibana · {stage >= 3 ? '3 échecs' : 'en attente'}</small>
    </div>
  </>;
}

function Teleport({ stage }) {
  return <>
    <div className="scene-gate" data-open={stage >= 2}><span /><span /><b>SSH</b></div>
    <div className="scene-stack">
      <Chip on={stage >= 0}>{stage >= 0 ? '✓ MFA validé' : 'MFA requis'}</Chip>
      <Chip on={stage >= 1}>{stage >= 1 ? '✓ Rôle maintenance' : 'Contrôle RBAC'}</Chip>
      <Chip on={stage >= 2}>{stage >= 2 ? 'Session DEMO-042' : 'Session fermée'}</Chip>
      <Chip on={stage >= 3}>Journal d’audit</Chip>
    </div>
  </>;
}

function Mathy({ stage }) {
  return <div className="scene-chat">
    <div className="scene-question" data-on={stage >= 0}>Comment factoriser x² − 9 ?</div>
    {stage >= 1 && <div className="scene-reveal"><Chip on>FAISS · différence de deux carrés</Chip></div>}
    {stage >= 2 && <div className="scene-answer scene-reveal">{stage >= 3 ? 'x² − 9 = (x − 3)(x + 3)' : 'a = x, b = 3 · appliquer a² − b²'}</div>}
  </div>;
}

function Bawabati({ stage }) {
  return <>
    <div className="scene-stack"><Chip on={stage >= 0}>admin-demo</Chip><Chip on={stage >= 1}>Session Django</Chip><Chip on={stage >= 2}>Gestion des utilisateurs</Chip></div>
    <div className="scene-dashboard" data-on={stage >= 3}>
      <span>Tableau de bord</span><strong>{stage >= 3 ? '12' : '—'}</strong><small>{stage >= 3 ? 'Comptes fictifs' : 'Permission requise'}</small>
      <div><i /><i /><i /></div>
    </div>
  </>;
}

function Kouali({ stage }) {
  return <>
    <div className="scene-stack"><Chip on={stage >= 0}>Vendeur</Chip><Chip on={stage >= 1}>Suivi des ventes</Chip><Chip on={stage >= 2}>Avril à juin</Chip></div>
    <div className="scene-chart scene-sales" role="img" aria-label={stage >= 3 ? 'Ventes fictives : avril 6, mai 9, juin 12' : 'Graphique des ventes en attente'}>
      {[6, 9, 12].map((value, i) => <i key={value} style={{ '--level': stage >= 3 ? value * 7 + '%' : '4%', '--delay': i * 100 + 'ms' }}><b>{stage >= 3 && value}</b></i>)}
      <small>Avr. · Mai · Juin</small>
    </div>
  </>;
}

const scenes = {
  'agentic-soc': Agentic,
  'wazuh-ml': Wazuh,
  'kyc-blockchain': Kyc,
  'siem-elk': Elk,
  teleport: Teleport,
  'allo-mathy': Mathy,
  bawabati: Bawabati,
  'kouali-s': Kouali,
};

export default function ProjectDemoScene({ projectId, stage, paused = false, preview = false, blocked = false }) {
  const Scene = scenes[projectId];
  if (!Scene) return null;
  return (
    <div className={`project-demo-scene scene-${projectId}`} data-preview={preview} data-paused={paused} data-finished={stage >= 3} aria-hidden={preview || undefined}>
      <Scene stage={stage} blocked={blocked} />
    </div>
  );
}
