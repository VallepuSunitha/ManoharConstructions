import { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import ProjectCard from '../components/ProjectCard';

import Individual1 from '../assets/individual1.jpeg';
import Individual2 from '../assets/individual2.jpeg';
import Individual3 from '../assets/individual3.jpeg';
import Individual4 from '../assets/individual4.jpeg';
import G11 from '../assets/g+11.jpeg';
import G12 from '../assets/g+12.jpeg';
import G13 from '../assets/g+13.jpeg';
import G14 from '../assets/g+14.jpeg';
import G21 from '../assets/g+21.jpeg';
import G22 from '../assets/g+22.jpeg';
import G31 from '../assets/g+31.jpeg';
import G32 from '../assets/g+32.jpeg'; 
import Commercial from '../assets/commercial.jpeg';




const Projects = () => {
  const [activeFilter, setActiveFilter] = useState('All');
  const projectsRef = useRef(null);

  const filters = [
    'All',
    'Independent Houses',
    'G+1 Buildings',
    'G+2 Buildings',
    'G+3 Buildings',
    'Commercial Buildings'
  ];

  const projects = [
    {
      image: Individual1,
      title: 'Individual Residence',
      type: 'Independent Houses',
      location: 'Kadapa'
    },
    {
      image: G11,
      title: 'G+1 Residential Building',
      type: 'G+1 Buildings',
      location: 'Vempalli'
    },
    {
      image: Individual4,
      title: 'Individual Residence',
      type: 'Independent Houses',
      location: 'Kadapa'
    },
    {
      image: G21,
      title: 'G+2 Residential Building',
      type: 'G+2 Buildings',
      location: 'Kadapa'
    },
    {
      image: G31,
      title: 'G+3 Residential Building',
      type: 'G+3 Buildings',
      location: 'Kadapa'
    },
    {
      image: G13,
      title: 'G+1 Residential Building',
      type: 'G+1 Buildings',
      location: 'Kadapa'
    },
    {
      image: Individual4,
      title: 'Individual Residence',
      type: 'Independent Houses',
      location: 'Kadapa'
    },
      {
      image: G14,
      title: 'G+1 Residential Building',
      type: 'G+1 Buildings',
      location: 'Kadapa'
    },
    {
      image: Individual2,
      title: 'Individual Residence',
      type: 'Independent Houses',
      location: 'Kadapa'
    },
    {
      image: G12,
      title: 'G+1 Residential Building',
      type: 'G+1 Buildings',
      location: 'Kadapa'
    },
    {
      image: G22,
      title: 'G+2 Residential Building',
      type: 'G+2 Buildings',
      location: 'Kadapa'
    },
    {
      image: G32,
      title: 'G+3 Residential Building',
      type: 'G+3 Buildings',
      location: 'Kadapa'
    },
    {
      image: Commercial,
      title: 'Business Center',
      type: 'Commercial Buildings',
      location: 'Kadapa'
    },
    {
      image: Individual3,
      title: 'Individual Residence',
      type: 'Independent Houses',
      location: 'Kadapa'
    }
  ];

  const filteredProjects = activeFilter === 'All'
    ? projects
    : projects.filter(project => project.type === activeFilter);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const cards = entry.target.querySelectorAll('.project-card');
            cards.forEach((card, index) => {
              setTimeout(() => {
                card.classList.add('visible');
              }, index * 100);
            });
          }
        });
      },
      { threshold: 0.1 }
    );

    if (projectsRef.current) {
      observer.observe(projectsRef.current);
    }

    return () => observer.disconnect();
  }, [activeFilter]);

  return (
    <>
      {/* Page Header */}
      <section className="page-header">
        <div className="page-header-content">
          <h1 className="page-title">Our Projects</h1>
          <div className="page-breadcrumb">
            <Link to="/" className="page-breadcrumb-link">Home</Link>
            <span>/</span>
            <span>Projects</span>
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section className="section projects-section">
        <div className="container">
          <h2 className="section-title">Some of Our Works</h2>
          <p className="section-subtitle">
            Explore our completed projects across residential and commercial construction domains.
          </p>

          {/* Filter Buttons */}
          <div className="projects-filters">
            {filters.map((filter) => (
              <button
                key={filter}
                className={`filter-btn ${activeFilter === filter ? 'active' : ''}`}
                onClick={() => setActiveFilter(filter)}
              >
                <span>{filter}</span>
              </button>
            ))}
          </div>

          {/* Projects Grid */}
          <div className="projects-grid" ref={projectsRef}>
            {filteredProjects.map((project, index) => (
              <ProjectCard
                key={`${activeFilter}-${index}`}
                image={project.image}
                title={project.title}
                type={project.type}
                location={project.location}
              />
            ))}
          </div>

          {filteredProjects.length === 0 && (
            <div className="text-center" style={{ padding: '60px 0' }}>
              <p style={{ color: 'var(--text-secondary)', fontSize: '1.1rem' }}>
                No projects found in this category.
              </p>
            </div>
          )}

          {/* Stats */}
          <div style={{
            display: 'flex',
            justifyContent: 'center',
            gap: '30px',
            marginTop: '80px',
            flexWrap: 'wrap'
          }}>
            <div style={{
              background: 'var(--white)',
              padding: '35px 45px',
              borderRadius: '16px',
              boxShadow: 'var(--shadow)',
              textAlign: 'center'
            }}>
              <div style={{
                fontFamily: 'var(--font-heading)',
                fontSize: '2.5rem',
                fontWeight: 700,
                color: 'var(--accent)',
                lineHeight: 1
              }}>40+</div>
              <div style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', marginTop: '8px' }}>Projects Completed</div>
            </div>
            <div style={{
              background: 'var(--white)',
              padding: '35px 45px',
              borderRadius: '16px',
              boxShadow: 'var(--shadow)',
              textAlign: 'center'
            }}>
              <div style={{
                fontFamily: 'var(--font-heading)',
                fontSize: '2.5rem',
                fontWeight: 700,
                color: 'var(--accent)',
                lineHeight: 1
              }}>100%</div>
              <div style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', marginTop: '8px' }}>Client Satisfaction</div>
            </div>
            <div style={{
              background: 'var(--white)',
              padding: '35px 45px',
              borderRadius: '16px',
              boxShadow: 'var(--shadow)',
              textAlign: 'center'
            }}>
              <div style={{
                fontFamily: 'var(--font-heading)',
                fontSize: '2.5rem',
                fontWeight: 700,
                color: 'var(--accent)',
                lineHeight: 1
              }}>10+</div>
              <div style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', marginTop: '8px' }}>Years Experience</div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="cta-section">
        <div className="cta-background"></div>
        <div className="cta-pattern"></div>
        <div className="cta-ornament orb-1"></div>
        <div className="cta-ornament orb-2"></div>
        <div className="container">
          <div className="cta-content">
            <h2 className="cta-title">Want to See Your Project Here?</h2>
            <p className="cta-text">
              Let's discuss your construction requirements and create your dream project.
            </p>
            <Link to="/contact" className="cta-btn">
              Start Your Project
              <ArrowRight size={20} />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
};

export default Projects;
