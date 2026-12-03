import { useEffect, useRef } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Projects from './components/Projects';
import Experience from './components/Experience';
import Certifications from './components/Certifications';
import Contact from './components/Contact';
import './Portfolio.css';

const revealGroups = [
  '.about-layout', '.skills-grid > article', '.section-intro',
  '.timeline > article', '.education-column > article', '.cert-card',
  '.contact-grid > a', '.contact-form',
].join(', ');

export default function App() {
  const content = useRef(null);

  useEffect(() => {
    if (!('IntersectionObserver' in window)) return;
    const observer = new IntersectionObserver(entries => {
      for (const { isIntersecting, target } of entries) {
        if (!isIntersecting) continue;
        target.classList.add('portfolio-revealed');
        observer.unobserve(target);
      }
    }, { threshold: 0.12 });

    content.current.querySelectorAll(revealGroups).forEach(element => observer.observe(element));
    return () => observer.disconnect();
  }, []);

  return (
    <div className="portfolio">
      <Navbar />
      <main id="main" ref={content} tabIndex={-1}>
        <Hero />
        <Projects />
        <Experience />
        <Certifications />
        <Contact />
      </main>
    </div>
  );
}
