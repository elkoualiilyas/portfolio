import { useEffect, useRef, useState } from 'react';

const navItems = [
  { name: 'À propos', href: '#about' },
  { name: 'Projets', href: '#projects' },
  { name: 'Parcours', href: '#experience' },
  { name: 'Certifications', href: '#certifications' },
  { name: 'Contact', href: '#contact' },
];

function SectionLinks({ active, onNavigate }) {
  return navItems.map(({ href, name }) => (
    <a href={href} key={href} aria-current={active === href ? 'location' : undefined} onClick={onNavigate}>{name}</a>
  ));
}

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [active, setActive] = useState('#home');
  const navRef = useRef(null);
  const menuButton = useRef(null);

  useEffect(() => {
    const sections = navItems.map(({ href }) => document.querySelector(href)).reverse();
    let frame = 0;
    let previous;

    function update() {
      frame = 0;
      const sectionLine = navRef.current.querySelector('.nav-inner').offsetHeight + 72;
      const current = sections.find(section => section.getBoundingClientRect().top <= sectionLine);
      const location = current ? '#' + current.id : '#home';
      if (location !== previous) {
        setActive(location);
        previous = location;
      }

      const scrollRange = document.documentElement.scrollHeight - window.innerHeight;
      const progress = scrollRange > 0 ? Math.min(1, Math.max(0, window.scrollY / scrollRange)) : 0;
      navRef.current.style.setProperty('--page-progress', progress);
    }

    function schedule() {
      if (!frame) frame = window.requestAnimationFrame(update);
    }

    schedule();
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule);
    return () => {
      window.cancelAnimationFrame(frame);
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', schedule);
    };
  }, []);

  function closeOnEscape(event) {
    if (event.key !== 'Escape' || !isOpen) return;
    setIsOpen(false);
    menuButton.current.focus();
  }

  return (
    <>
      <a className="skip-link" href="#main">Aller au contenu</a>
      <nav ref={navRef} className="site-nav" aria-label="Navigation principale" onKeyDown={closeOnEscape}>
        <div className="nav-inner max-w-7xl mx-auto">
          <a href="#home" className="nav-brand" aria-label="Ilyas Elkouali, accueil" onClick={() => setIsOpen(false)}>ie<span>.</span><small>ILYAS ELKOUALI</small></a>
          <div className="desktop-nav"><SectionLinks active={active} /></div>
          <button ref={menuButton} type="button" className="menu-toggle" aria-expanded={isOpen} aria-controls="mobile-menu" onClick={() => setIsOpen(open => !open)}>{isOpen ? 'Fermer' : 'Menu'} <span aria-hidden="true">{isOpen ? '×' : '☰'}</span></button>
        </div>
        <div id="mobile-menu" className="mobile-nav-panel" data-open={isOpen} inert={!isOpen}>
          <div className="mobile-nav"><SectionLinks active={active} onNavigate={() => setIsOpen(false)} /></div>
        </div>
      </nav>
    </>
  );
}
