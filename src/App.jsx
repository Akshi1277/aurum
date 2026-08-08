import React, { useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';
import Builders from './pages/Builders';
import BuilderDetail from './pages/BuilderDetail';
import ProjectDetail from './pages/ProjectDetail';
import Portfolio from './pages/Portfolio';
import Cities from './pages/Cities';
import Advisory from './pages/Advisory';
import { BriefingModal } from './components/BriefingModal';
import { LoadingScreen } from './components/LoadingScreen';

// Trigger hot reload

// Intersection Observer for scroll animations
export const useScrollReveal = () => {
  const location = useLocation();
  
  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
        }
      });
    }, { threshold: 0.1 });

    // Small timeout to allow DOM to render after route change
    setTimeout(() => {
      const elements = document.querySelectorAll('.reveal-up');
      elements.forEach((el) => observer.observe(el));
    }, 100);

    return () => observer.disconnect();
  }, [location.pathname]);
};

const ScrollToTop = () => {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
};

const AppContent = () => {
  useScrollReveal();
  const location = useLocation();
  const [isModalOpen, setIsModalOpen] = React.useState(false);
  const [modalInterest, setModalInterest] = React.useState('');

  const openBriefingModal = (interest = '') => {
    setModalInterest(interest);
    setIsModalOpen(true);
  };

  const isHome = location.pathname === '/';

  return (
    <>
      <LoadingScreen />
      <ScrollToTop />
      <Navbar onOpenModal={openBriefingModal} />
      <div style={{ paddingTop: isHome ? 0 : '5rem', backgroundColor: isHome ? 'transparent' : 'var(--text-primary)' }}>
        <Routes>
          <Route path="/" element={<Home onOpenModal={openBriefingModal} />} />
          <Route path="/builders" element={<Builders />} />
          <Route path="/builders/:id" element={<BuilderDetail onOpenModal={openBriefingModal} />} />
          <Route path="/builders/:id/projects/:projectId" element={<ProjectDetail onOpenModal={openBriefingModal} />} />
          <Route path="/portfolio" element={<Portfolio />} />
          <Route path="/cities" element={<Cities />} />
          <Route path="/cities/:cityId" element={<Cities />} />
          <Route path="/advisory" element={<Advisory />} />
        </Routes>
      </div>
      <Footer onOpenModal={openBriefingModal} />
      <BriefingModal 
        isOpen={isModalOpen} 
        onClose={() => setIsModalOpen(false)} 
        defaultInterest={modalInterest} 
      />
    </>
  );
};

function App() {
  return (
    <Router>
      <AppContent />
    </Router>
  );
}

export default App;
