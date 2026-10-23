import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Projects from './components/Projects';
import Experience from './components/Experience';
import Certifications from './components/Certifications';
import Contact from './components/Contact';

export default function App() {
  return <div className="min-h-screen bg-primary"><Navbar /><main id="main"><Hero /><Projects /><Experience /><Certifications /><Contact /></main></div>;
}
