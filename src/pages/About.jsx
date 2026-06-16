import { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import {
  Target,
  Eye,
  Heart,
  Users,
  Shield,
  Award,
  CheckCircle,
  ArrowRight,
  HardHat,
  Leaf,
  Lightbulb,
  Handshake,
  ThumbsUp,
  Star
} from 'lucide-react';
import aboutimg from "../assets/aboutimg.jpeg";
import Expertise from "../assets/expertise.jpeg";

const About = () => {
  const missionRef = useRef(null);
  const valuesRef = useRef(null);
  const trustRef = useRef(null);

  useEffect(() => {
    const observerOptions = {
      threshold: 0.1,
      rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const cards = entry.target.querySelectorAll('.mission-card, .value-card, .why-card');
          cards.forEach((card, index) => {
            setTimeout(() => {
              card.classList.add('visible');
            }, index * 100);
          });
        }
      });
    }, observerOptions);

    if (missionRef.current) observer.observe(missionRef.current);
    if (valuesRef.current) observer.observe(valuesRef.current);
    if (trustRef.current) observer.observe(trustRef.current);

    return () => observer.disconnect();
  }, []);

  const values = [
    { icon: <Shield size={24} />, title: 'Integrity' },
    { icon: <Star size={24} />, title: 'Excellence' },
    { icon: <Users size={24} />, title: 'Teamwork' },
    { icon: <Leaf size={24} />, title: 'Sustainability' },
    { icon: <Lightbulb size={24} />, title: 'Innovation' },
    { icon: <Handshake size={24} />, title: 'Trust' },
    { icon: <HardHat size={24} />, title: 'Safety' },
    { icon: <ThumbsUp size={24} />, title: 'Quality' }
  ];

  const expertise = [
    'Independent House Construction',
    'G+1, G+2, G+3 Residential Buildings',
    'Commercial Complex Construction',
    'Turnkey Project Solutions',
    'Interior Design & Execution',
    'Exterior Development Works',
  ];

  const trustReasons = [
    {
      icon: <Award size={28} />,
      title: 'Industry Recognition',
      description: 'Multiple awards for construction excellence and innovation in building techniques.'
    },
    {
      icon: <CheckCircle size={28} />,
      title: 'Transparent Process',
      description: 'Clear communication and documentation throughout the project lifecycle.'
    },
    {
      icon: <HardHat size={28} />,
      title: 'Expert Team',
      description: 'Skilled engineers, architects, and workers dedicated to quality construction.'
    },
    {
      icon: <Heart size={28} />,
      title: 'Customer Focus',
      description: 'Your satisfaction drives everything we do. We listen, adapt, and deliver.'
    }
  ];

  return (
    <>
      {/* Page Header */}
      <section className="page-header">
        <div className="page-header-content">
          <h1 className="page-title">About Us</h1>
          <div className="page-breadcrumb">
            <Link to="/" className="page-breadcrumb-link">Home</Link>
            <span>/</span>
            <span>About Us</span>
          </div>
        </div>
      </section>

      {/* Company Introduction */}
      <section className="section about-section">
        <div className="container">
          <div className="about-grid">
            <div className="about-image">
              <img
                src={aboutimg}
                alt="MANOHAR Constructions Building"
              />
            </div>

            <div className="about-content">
              <span className="about-label">Our Story</span>
              <h2 className="about-title">Building Dreams, Creating Trust Since 2016</h2>
              <p className="about-text">
                Every strong building begins with a strong foundation. For Manohar Constructions, that foundation was laid in 2016 with a simple vision — to build homes and structures that families could trust for generations.
                </p>
              <p className="about-text">
                What started as a small construction venture gradually grew through dedication, honesty, and hard work. Project after project, satisfied clients became our greatest ambassadors. Their trust helped us expand across Kadapa and the surrounding regions, turning a local construction business into a respected name in the industry.
                </p>
              <p className="about-text">
               With over 10 years of experience and more than 40 successfully completed residential and commercial projects, Manohar Constructions has built more than just buildings — we have built relationships, confidence, and countless dreams.
               </p>
              <p className="about-text">
               We understand that every home represents years of savings, hopes, and aspirations for a family. That is why we treat every project as if it were our own. From planning and design to execution and completion, our commitment remains the same: quality workmanship, transparent communication, and on-time delivery.
               </p>
              <p className="about-text">
               Honesty has always been our strongest pillar. Every project is executed through clear agreements with complete transparency. No hidden charges. No unexpected surprises. Just a promise that what we commit is exactly what we deliver.
               </p>
              <p className="about-text">
              Today, our reputation is built not through advertisements, but through the recommendations of happy clients who have trusted us with their dreams. Their confidence continues to inspire us to raise our standards and deliver excellence in every project.
              </p>
              <p className="about-text">
               As we look toward the future, our mission remains unchanged — to build spaces that bring families together, support businesses, and stand strong for generations to come.
               </p>
            </div>
          </div>
        </div>
      </section>

      {/* Expertise Section */}
      <section className="section why-section">
        <div className="container">
          <h2 className="section-title">Our Expertise</h2>
          <p className="section-subtitle">
            With diverse experience across construction domains, we bring specialized knowledge to every project.
          </p>

          <div className="about-grid" style={{ marginTop: '40px' }}>
            <div className="about-content">
              <h3 style={{ fontSize: '1.75rem', color: 'var(--white)', marginBottom: '20px', fontFamily: 'var(--font-heading)' }}>
                Comprehensive Construction Solutions
              </h3>
              <p style={{ color: 'rgba(255, 255, 255, 0.75)', marginBottom: '30px', lineHeight: 1.8 }}>
                Our expertise spans across residential, commercial, and industrial construction. We have successfully delivered projects ranging from cozy independent houses to sprawling commercial complexes. Our team stays updated with the latest construction technologies and building codes.
              </p>
              <div className="about-features" style={{ gap: '12px 20px' }}>
                {expertise.map((item, index) => (
                  <div className="about-feature" key={index} style={{ background: 'rgba(255, 255, 255, 0.05)' }}>
                    <div className="about-feature-icon" style={{ background: 'rgba(245, 158, 11, 0.2)' }}>
                      <CheckCircle size={18} style={{ color: 'var(--accent)' }} />
                    </div>
                    <span className="about-feature-text" style={{ color: 'var(--white)' }}>{item}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="about-image">
              <img
                src={Expertise}
                alt="Construction Site"
                style={{ height: '450px', borderRadius: '20px' }}
              />
              <div className="about-image-overlay"></div>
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
            <h2 className="cta-title">Ready to Start Your Project?</h2>
            <p className="cta-text">
              Let's discuss how we can bring your construction vision to life.
            </p>
            <Link to="/contact" className="cta-btn">
              Contact Us Today
              <ArrowRight size={20} />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
};

export default About;
