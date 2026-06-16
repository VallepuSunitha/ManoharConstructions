import { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import {
  Home,
  Building,
  Building2,
  Factory,
  Wrench,
  Paintbrush,
  Layers,
  ArrowRight,
  CheckCircle
} from 'lucide-react';

const Services = () => {
  const servicesRef = useRef(null);
  const processRef = useRef(null);

  useEffect(() => {
    const observerOptions = {
      threshold: 0.1,
      rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const cards = entry.target.querySelectorAll('.service-detail-card, .why-card');
          cards.forEach((card, index) => {
            setTimeout(() => {
              card.classList.add('visible');
            }, index * 100);
          });
        }
      });
    }, observerOptions);

    if (servicesRef.current) observer.observe(servicesRef.current);
    if (processRef.current) observer.observe(processRef.current);

    return () => observer.disconnect();
  }, []);

  const services = [
    {
      icon: <Home size={70} />,
      title: 'Independent House Construction',
      description: 'Build your dream home from scratch with our comprehensive independent house construction services. We handle everything from architectural design to final handover, ensuring your vision becomes a reality.',
      features: ['Custom architectural design', 'Quality material sourcing', 'Complete project management', 'Foundation to finishing work']
    },
    {
      icon: <Building2 size={70} />,
      title: 'G+1 Construction',
      description: 'Two-story residential buildings designed for modern families. Our G+1 construction services deliver spacious homes with optimal use of space and contemporary amenities.',
      features: ['Modern architectural plans', 'Structural engineering', 'Interior design services', 'Landscaping solutions']
    },
    {
      icon: <Building2 size={70} />,
      title: 'G+2 Construction',
      description: 'Three-story buildings for growing families and rental income. Our G+2 projects balance functionality, aesthetics, and durability.',
      features: ['Multi-unit planning', 'Parking space design', 'Water supply systems', 'Electrical planning']
    },
    {
      icon: <Building2 size={70} />,
      title: 'G+3 Construction',
      description: 'Four-story construction projects requiring advanced engineering. Our expertise in G+3 buildings ensures structural stability while maximizing usable space.',
      features: ['Advanced structural design', 'Lift installation', 'Modern amenities']
    },
     {
  icon: <Layers size={70} />,
  title: 'Cellar Houses',
  description: 'Specialized construction of cellar houses with proper structural planning, ventilation, waterproofing, and safety standards for long-lasting durability.',
  features: [
    'Cellar excavation',
    'Waterproofing solutions',
    'Structural reinforcement',
    'Parking & storage spaces'
  ]
},
    {
      icon: <Building size={70} />,
      title: 'Duplex Houses',
      description: 'We design and construct modern duplex homes that combine functionality, aesthetics, and durability. Our team ensures quality construction from foundation to finishing.',
      features: [    'Modern duplex designs','Premium construction quality','Custom floor planning','Turnkey project execution']
    },
{
  icon: <Building size={70} />,
  title: 'Villas',
  description: 'Luxury villa construction tailored to your lifestyle. We create elegant, spacious, and modern villas with premium materials and superior craftsmanship.',
  features: [
    'Luxury villa design',
    'Premium materials',
    'Landscape planning',
    'Complete turnkey delivery'
  ]
},
{
  icon: <Building2 size={70} />,
  title: 'Apartments',
  description: 'Professional apartment construction services for residential and rental projects, ensuring quality, safety, and timely completion.',
  features: [
    'Multi-floor apartments',
    'Structural engineering',
    'Quality construction standards',
    'On-time project delivery'
  ]
},
    {
      icon: <Factory size={70} />,
      title: 'Commercial Construction',
      description: 'Professional commercial spaces built to meet business requirements. From office complexes to shopping centers, we deliver structures that work for your business.',
      features: ['Commercial space planning', 'Energy-efficient designs', 'Accessibility compliance', 'Modern facades']
    }

  ];

  const process = [
    { number: '1', title: 'Consultation', description: 'Understanding your requirements, budget, and timeline for the perfect project plan.' },
    { number: '2', title: 'Design & Planning', description: 'Creating detailed architectural designs and project schedules.' },
    { number: '3', title: 'Execution', description: 'Professional construction with quality materials and skilled workforce.' },
    { number: '4', title: 'Handover', description: 'Final inspection and seamless handover of your property.' }
  ];

  return (
    <>
      {/* Page Header */}
      <section className="page-header">
        <div className="page-header-content">
          <h1 className="page-title">Our Services</h1>
          <div className="page-breadcrumb">
            <Link to="/" className="page-breadcrumb-link">Home</Link>
            <span>/</span>
            <span>Services</span>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="section about-section">
        <div className="container">
          <h2 className="section-title">What We Offer</h2>
          <p className="section-subtitle">
            Comprehensive construction services designed to meet all your building needs - from residential homes to commercial complexes.
          </p>

          <div className="services-page-grid" ref={servicesRef}>
            {services.map((service, index) => (
              <div className="service-detail-card" key={index}>
                <div className="service-detail-icon">
                  {service.icon}
                </div>
                <div className="service-detail-content">
                  <h3 className="service-detail-title">{service.title}</h3>
                  <p className="service-detail-text">{service.description}</p>
                  <ul style={{ marginBottom: '20px' }}>
                    {service.features.map((feature, idx) => (
                      <li key={idx} style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '8px', color: 'var(--text-secondary)', fontSize: '0.9rem' }}>
                        <CheckCircle size={16} style={{ color: 'var(--accent)', flexShrink: 0 }} />
                        {feature}
                      </li>
                    ))}
                  </ul>
                  <Link to="/contact" className="service-detail-link">
                    Get Quote
                    <ArrowRight size={18} />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section className="section why-section">
        <div className="container">
          <h2 className="section-title">Our Process</h2>
          <p className="section-subtitle">
            A streamlined construction process designed to deliver quality results while keeping you informed at every step.
          </p>

          <div className="why-grid" style={{ gridTemplateColumns: 'repeat(4, 1fr)' }} ref={processRef}>
            {process.map((step, index) => (
              <div className="why-card" key={index}>
                <div className="why-icon" style={{ fontFamily: 'var(--font-heading)', fontWeight: 700, fontSize: '1.5rem' }}>
                  {step.number}
                </div>
                <h3 className="why-title">{step.title}</h3>
                <p className="why-description">{step.description}</p>
              </div>
            ))}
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
            <h2 className="cta-title">Need a Custom Solution?</h2>
            <p className="cta-text">
              Tell us about your project requirements and get a free consultation with our experts.
            </p>
            <Link to="/contact" className="cta-btn">
              Get Free Quote
              <ArrowRight size={20} />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
};

export default Services;
