import { useState, useEffect } from 'react';
import Navbar from './components/Navbar/Navbar';
import Hero from './components/Hero/Hero';
import ArchitectureMap from './components/ArchitectureMap/ArchitectureMap';
import PRReview from './components/PRReview/PRReview';
import DependencyGraph from './components/DependencyGraph/DependencyGraph';
import QuestionsSection from './components/QuestionsSection/QuestionsSection';
import FileToSystem from './components/FileToSystem/FileToSystem';
import Metrics from './components/Metrics/Metrics';
import ProductDemo from './components/ProductDemo/ProductDemo';
import Capabilities from './components/Capabilities/Capabilities';
import CodeShowcase from './components/CodeShowcase/CodeShowcase';
import Workflow from './components/Workflow/Workflow';
import FinalCTA from './components/FinalCTA/FinalCTA';
import Footer from './components/Footer/Footer';
import LoginModal from './components/LoginModal/LoginModal';
import CommandPalette from './components/CommandPalette/CommandPalette';
import VisualizerPage from './components/Visualizer/VisualizerPage';

// Global scroll-reveal hook
function useScrollReveal() {
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08, rootMargin: '0px 0px -30px 0px' }
    );

    const targets = document.querySelectorAll('.reveal:not(.visible)');
    targets.forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  });
}

export default function App() {
  const [loginModal, setLoginModal] = useState({ isOpen: false, reason: 'general' });
  const [isCommandOpen, setIsCommandOpen] = useState(false);

  // Hash / Path routing for /visualize/:algorithm
  const [route, setRoute] = useState(() => {
    const hash = window.location.hash.replace(/^#\/?/, '');
    if (hash.startsWith('visualize/')) return hash;
    const path = window.location.pathname.replace(/^\//, '');
    if (path.startsWith('visualize/')) return path;
    return '';
  });

  useEffect(() => {
    const handleHashChange = () => {
      const hash = window.location.hash.replace(/^#\/?/, '');
      if (hash.startsWith('visualize/')) {
        setRoute(hash);
      } else {
        setRoute('');
      }
    };
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  // Theme Management
  const [theme, setTheme] = useState(() => {
    const saved = localStorage.getItem('forgeai-theme');
    if (saved === 'light' || saved === 'dark') return saved;
    return window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
  });

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('forgeai-theme', theme);
  }, [theme]);

  const handleToggleTheme = (targetTheme) => {
    if (targetTheme === 'light' || targetTheme === 'dark') {
      setTheme(targetTheme);
    } else {
      setTheme(prev => (prev === 'light' ? 'dark' : 'light'));
    }
  };

  const openLoginModal = (reason = 'general') => {
    setLoginModal({ isOpen: true, reason });
  };

  const closeLoginModal = () => {
    setLoginModal(prev => ({ ...prev, isOpen: false }));
  };

  // Activate scroll reveal
  useScrollReveal();

  // Ctrl+K / Cmd+K listener
  useEffect(() => {
    const handleKeyDown = (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setIsCommandOpen(prev => !prev);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const scrollToDemo = () => {
    window.location.hash = 'visualize/binary-search';
  };

  // Check if currently on visualizer laboratory route
  if (route.startsWith('visualize/')) {
    const algoId = route.replace('visualize/', '') || 'binary-search';
    return (
      <VisualizerPage
        algorithmId={algoId}
        onExit={() => { window.location.hash = ''; setRoute(''); }}
        currentTheme={theme}
        onToggleTheme={handleToggleTheme}
      />
    );
  }

  return (
    <div className="app">
      <a href="#main-content" className="skip-link">
        Skip to main content
      </a>

      <Navbar
        onSignInClick={() => openLoginModal('welcome')}
        onCommandOpen={() => setIsCommandOpen(true)}
        currentTheme={theme}
        onToggleTheme={handleToggleTheme}
      />

      <main id="main-content">
        <Hero onDemoClick={scrollToDemo} />
        <ArchitectureMap />
        <PRReview />
        <DependencyGraph />
        <QuestionsSection />
        <FileToSystem />
        <Metrics />
        <ProductDemo onRequireSignIn={(reason) => openLoginModal(reason)} />
        <Capabilities />
        <CodeShowcase />
        <Workflow />
        <FinalCTA onDemoClick={scrollToDemo} />
      </main>

      <Footer />

      <LoginModal
        isOpen={loginModal.isOpen}
        reason={loginModal.reason}
        onClose={closeLoginModal}
        onStartDemo={scrollToDemo}
      />

      <CommandPalette
        isOpen={isCommandOpen}
        onClose={() => setIsCommandOpen(false)}
        currentTheme={theme}
        onToggleTheme={handleToggleTheme}
      />
    </div>
  );
}
