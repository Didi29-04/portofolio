import { useEffect, useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import ProjectCard from './components/ProjectCard';
import Contact from './components/Contact';
import Footer from './components/Footer';
import Cursor from './components/Cursor';
import ScrollToTop from './components/ScrollToTop';
import { projects } from './data/projects';
import './App.css';

function getInitialTheme() {
  if (typeof document !== 'undefined') {
    const attr = document.documentElement.getAttribute('data-theme');
    if (attr === 'light' || attr === 'dark') {
      return attr;
    }
  }
  return 'dark';
}

function App() {
  const [theme, setTheme] = useState(getInitialTheme);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    try {
      localStorage.setItem('portfolio-theme', theme);
    } catch {
      // Ignore storage restrictions
    }
  }, [theme]);

  const toggleTheme = () => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
  };

  return (
    <div className="site-shell">
      <Navbar theme={theme} onToggleTheme={toggleTheme} />
      <Cursor />
      <ScrollToTop />

      <main>
        <Hero />
        <About />

        <section id="projects" className="editorial-section">
          <div className="container">
            <div className="section-header-grid">
              <div>
                <span className="section-kicker">02 / Karya Terpilih</span>
                <h2 className="section-display-title">
                  Portofolio <span className="serif-italic">Project</span>
                </h2>
              </div>
              <p className="section-meta-note">
                {String(projects.length).padStart(2, '0')} Studi Kasus Pilihan
              </p>
            </div>

            <div className="projects-showcase-list">
              {projects.map((project, index) => (
                <ProjectCard key={project.id} project={project} index={index} />
              ))}
            </div>
          </div>
        </section>

        <Contact />
      </main>

      <Footer />
    </div>
  );
}

export default App;
