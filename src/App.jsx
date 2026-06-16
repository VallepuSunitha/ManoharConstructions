import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { useState, useEffect } from 'react';
import { ArrowUp } from 'lucide-react';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';
import About from './pages/About';
import Services from './pages/Services';
import Projects from './pages/Projects';
import Contact from './pages/Contact';

function App() {
  const [showScrollTop, setShowScrollTop] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [loadingPhase, setLoadingPhase] = useState(1); // 1: image, 2: name, 3: tagline, 4: exit

  useEffect(() => {
    // Phase 1: Show owner image (0-1s)
    const phase1 = setTimeout(() => setLoadingPhase(2), 1000);

    // Phase 2: Show name (1s-2s)
    const phase2 = setTimeout(() => setLoadingPhase(3), 2500);

    // Phase 3: Show tagline and progress (2.5s-4s)
    const phase3 = setTimeout(() => setLoadingPhase(4), 4000);

    // Phase 4: Exit animation (4s-5s)
    const phase4 = setTimeout(() => {
      setIsLoading(false);
    }, 5000);

    return () => {
      clearTimeout(phase1);
      clearTimeout(phase2);
      clearTimeout(phase3);
      clearTimeout(phase4);
    };
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      setShowScrollTop(window.scrollY > 400);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  if (isLoading) {
    return (
      <div className={`loading-screen ${loadingPhase >= 4 ? 'exit' : ''}`}>
        <div className="loading-particles">
          {[...Array(8)].map((_, i) => (
            <div key={i} className="loading-particle" style={{ animationDelay: `${i * 0.5}s` }} />
          ))}
        </div>
        <div className="loading-content">
              {loadingPhase < 3 && (
  <div className="loading-spinner"></div>
)}

          {/* Company Name & Tagline */}
          <div className={`loading-company ${loadingPhase >= 3 ? 'visible' : ''}`}>
            <div className="loading-divider"></div>
            
            <div className="loading-company-name">
              <span className="loading-company-text">MANOHAR</span>
              <span className="loading-company-accent"> CONSTRUCTIONS</span>
            </div>
            <div className="loading-tagline">
              <span className="loading-tagline-text">Building Dreams Into Reality</span>
            </div>
            <div className="loading-bar">
              <div className="loading-progress"></div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <Router>
      <div className="app">
        <Navbar />
        <main>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/services" element={<Services />} />
            <Route path="/projects" element={<Projects />} />
            <Route path="/contact" element={<Contact />} />
          </Routes>
        </main>
        <Footer />
        {showScrollTop && (
          <button className="scroll-to-top" onClick={scrollToTop} aria-label="Scroll to top">
            <ArrowUp size={24} />
          </button>
        )}
      </div>
    </Router>
  );
}

export default App;
