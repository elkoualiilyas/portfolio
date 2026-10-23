import { useState } from 'react';
const navItems = [{ name: 'À propos', href: '#about' }, { name: 'Projets', href: '#projects' }, { name: 'Parcours', href: '#experience' }, { name: 'Certifications', href: '#certifications' }, { name: 'Contact', href: '#contact' }];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  return <><a className="skip-link" href="#main">Aller au contenu</a><nav className="site-nav" aria-label="Navigation principale"><div className="nav-inner max-w-7xl mx-auto"><a href="#home" className="nav-brand" aria-label="Ilyas Elkouali, accueil">ie<span>.</span><small>CYBERSÉCURITÉ</small></a><div className="desktop-nav">{navItems.map(item => <a key={item.href} href={item.href}>{item.name}</a>)}</div><button type="button" className="menu-toggle" aria-label={isOpen ? 'Fermer le menu' : 'Ouvrir le menu'} aria-expanded={isOpen} aria-controls="mobile-menu" onClick={() => setIsOpen(!isOpen)}>{isOpen ? 'Fermer ✕' : 'Menu ☰'}</button></div>{isOpen && <div id="mobile-menu" className="mobile-nav">{navItems.map(item => <a key={item.href} href={item.href} onClick={() => setIsOpen(false)}>{item.name}</a>)}</div>}</nav></>;
}
