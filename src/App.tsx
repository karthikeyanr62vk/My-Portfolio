import { useEffect, useState } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import About from './components/About';
import KeyStrengths from './components/KeyStrengths';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Contact from './components/Contact';
import Footer from './components/Footer';
import ResumeModal from './components/ResumeModal';

export default function App() {
  const [darkMode, setDarkMode] = useState(() => {
    try {
      return localStorage.getItem('portfolio-theme') === 'dark';
    } catch {
      return false;
    }
  });
  const [resumeOpen, setResumeOpen] = useState(false);

  useEffect(() => {
    document.documentElement.classList.toggle('dark', darkMode);
    try {
      localStorage.setItem('portfolio-theme', darkMode ? 'dark' : 'light');
    } catch {
      // Storage unavailable
    }
  }, [darkMode]);

  return (
    <div className="relative min-h-screen text-slate-900 dark:text-slate-100 overflow-x-clip">
      {/* Background gradient with dots */}
      <div className="no-print fixed inset-0 -z-20 bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50 dark:from-slate-950 dark:via-slate-900 dark:to-slate-950 transition-colors duration-300">
        <div
          className="absolute inset-0 opacity-30 dark:opacity-20"
          style={{
            backgroundImage: 'radial-gradient(circle at 2px 2px, rgba(59, 130, 246, 0.18) 1px, transparent 0)',
            backgroundSize: '40px 40px',
          }}
        />
      </div>

      <Header
        darkMode={darkMode}
        onToggleDarkMode={() => setDarkMode((d) => !d)}
        onOpenResume={() => setResumeOpen(true)}
      />

      <main className="no-print">
        <Hero onOpenResume={() => setResumeOpen(true)} />
        <About />
        <KeyStrengths />
        <Skills />
        <Projects />
        <Contact />
      </main>

      <Footer />

      <ResumeModal open={resumeOpen} onClose={() => setResumeOpen(false)} />
    </div>
  );
}
