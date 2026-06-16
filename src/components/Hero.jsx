import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Award } from 'lucide-react';
import Owner from "../assets/owner.jpeg";

const Hero = () => {
  const [counters, setCounters] = useState({
    projects: 0,
    workers: 0,
    years: 0,
    satisfaction: 0
  });

  const statsRef = useRef(null);
  const hasAnimated = useRef(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && !hasAnimated.current) {
            hasAnimated.current = true;
            animateCounters();
          }
        });
      },
      { threshold: 0.3 }
    );

    if (statsRef.current) {
      observer.observe(statsRef.current);
    }

    return () => observer.disconnect();
  }, []);

  const animateCounters = () => {
    const targets = {
      projects: 40,
      workers: 50,
      years: 10,
      satisfaction: 100
    };

    const duration = 2000;
    const steps = 60;
    const stepTime = duration / steps;

    let step = 0;
    const timer = setInterval(() => {
      step++;
      const progress = step / steps;
      const easeOut = 1 - Math.pow(1 - progress, 3);

      setCounters({
        projects: Math.round(targets.projects * easeOut),
        workers: Math.round(targets.workers * easeOut),
        years: Math.round(targets.years * easeOut),
        satisfaction: Math.round(targets.satisfaction * easeOut)
      });

      if (step >= steps) {
        clearInterval(timer);
        setCounters(targets);
      }
    }, stepTime);
  };

  const particles = [...Array(10)].map((_, i) => (
    <div key={i} className="hero-particle" style={{ animationDelay: `${i * 0.8}s` }} />
  ));

  return (
    <section className="hero">
      <div className="hero-background">
        <div className="hero-particles">{particles}</div>
        <div className="hero-gradient-orb orb-1"></div>
        <div className="hero-gradient-orb orb-2"></div>
        <div className="hero-blueprint"></div>
        <div className="hero-silhouette"></div>
      </div>

      <div className="hero-content">
        <div className="hero-left">
          <div className="hero-badge" style={{ '--delay': 0 }}>
            <span className="hero-badge-dot"></span>
            <span>Premium Construction Services</span>
          </div>

          <h1 className="hero-title">
            <span className="hero-title-line">
              <span className="hero-title-text" style={{ '--delay': 0 }}>Building </span>
              <span className="hero-title-text accent" style={{ '--delay': 1 }}>Dreams</span>
            </span>
            <span className="hero-title-line">
              <span className="hero-title-text" style={{ '--delay': 2 }}>Into </span>
              <span className="hero-title-text accent" style={{ '--delay': 3 }}>Reality</span>
            </span>
          </h1>

          <div className="hero-tagline">
            <span className="hero-tagline-line"></span>
            <span className="hero-tagline-text">Excellence In Every Structure</span>
          </div>

          <p className="hero-description">
            Professional Construction Services for Residential and Commercial Projects.
            From foundation to housewarming, we bring your vision to life with quality craftsmanship.
          </p>

          <div className="hero-buttons">
            <Link to="/projects" className="hero-btn-primary">
              View Projects
              <ArrowRight size={20} />
            </Link>
            <Link to="/contact" className="hero-btn-secondary">
              Contact Us
            </Link>
          </div>

          <div className="hero-stats" ref={statsRef}>
            <div className="hero-stat">
              <div className="hero-stat-value">{counters.projects}+</div>
              <div className="hero-stat-label">Projects Completed</div>
            </div>
            <div className="hero-stat">
              <div className="hero-stat-value">{counters.workers}+</div>
              <div className="hero-stat-label">Expert Workers</div>
            </div>
            <div className="hero-stat">
              <div className="hero-stat-value">{counters.years}+</div>
              <div className="hero-stat-label">Years Experience</div>
            </div>
            <div className="hero-stat">
              <div className="hero-stat-value">{counters.satisfaction}%</div>
              <div className="hero-stat-label">Customer Satisfaction</div>
            </div>
          </div>
        </div>

        <div className="hero-right">
          <div className="hero-image-wrapper">
            <div className="hero-image-glow"></div>

            {/* Owner Image Container */}
            <div className="owner-image-container">
              <img
                src={Owner}
                alt="Manohar - Owner & Founder"
                className="owner-image"
              />

              {/* Owner Info Badge */}
              <div className="owner-badge">
                <div className="owner-badge-icon">
                  <Award size={16} />
                </div>
                <div className="owner-badge-content">
                  <span className="owner-badge-title">G. Manohar</span>
                  <span className="owner-badge-subtitle">Founder</span>
                </div>
              </div>

              {/* Experience Badge */}
              <div className="owner-exp-badge">
                <span className="owner-exp-number">10+</span>
                <span className="owner-exp-text">Years</span>
              </div>
            </div>

            <div className="hero-image-shadow"></div>

            {/* Decorative Elements */}
            <div className="hero-decor-1"></div>
            <div className="hero-decor-2"></div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
