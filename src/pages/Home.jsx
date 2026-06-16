import { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import {
  Users,
  Shield,
  CheckCircle,
  Clock,
  HardHat,
  Heart,
  ArrowRight
} from 'lucide-react';
import Hero from '../components/Hero';
import ServiceCard from '../components/ServiceCard';
import ProjectCard from '../components/ProjectCard';

const Home = () => {
  const servicesRef = useRef(null);
  const projectsRef = useRef(null);
  const whyRef = useRef(null);

  useEffect(() => {
    const observerOptions = {
      threshold: 0.1,
      rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const cards = entry.target.querySelectorAll('.service-card, .project-card, .why-card');
          cards.forEach((card, index) => {
            setTimeout(() => {
              card.classList.add('visible');
            }, index * 100);
          });
        }
      });
    }, observerOptions);

    if (servicesRef.current) observer.observe(servicesRef.current);
    if (projectsRef.current) observer.observe(projectsRef.current);
    if (whyRef.current) observer.observe(whyRef.current);

    return () => observer.disconnect();
  }, []);

  const services = [
    {
      icon: 'independent-house',
      title: 'Independent House Construction',
      description: 'Complete construction of individual houses with custom designs and premium quality materials.'
    },
    {
      icon: 'g1-building',
      title: 'G+1 Building Construction',
      description: 'Two-story residential buildings with modern amenities and structural excellence.'
    },
    {
      icon: 'g2-building',
      title: 'G+2 Building Construction',
      description: 'Three-story construction projects designed for comfort and functionality.'
    },
    {
      icon: 'g3-building',
      title: 'G+3 Building Construction',
      description: 'Multi-story buildings with advanced engineering and aesthetic designs.'
    },
    {
      icon: 'commercial',
      title: 'Commercial Buildings',
      description: 'Professional commercial spaces built to meet business requirements.'
    },
    {
      icon: 'renovation',
      title: 'Renovation & Remodeling',
      description: 'Transform your existing property with expert renovation and remodeling services.'
    }
  ];

  const featuredProjects = [
    {
      image: 'https://images.pexels.com/photos/1396122/pexels-photo-1396122.jpeg?auto=compress&cs=tinysrgb&w=800',
      title: 'Modern Villa Residence',
      type: 'Independent House',
      location: 'Banashankari, Bangalore'
    },
    {
      image: 'https://images.pexels.com/photos/259588/pexels-photo-259588.jpeg?auto=compress&cs=tinysrgb&w=800',
      title: 'Sunset Heights',
      type: 'G+2 Building',
      location: 'Whitefield, Bangalore'
    },
    {
      image: 'https://images.pexels.com/photos/323780/pexels-photo-323780.jpeg?auto=compress&cs=tinysrgb&w=800',
      title: 'Business Square Mall',
      type: 'Commercial',
      location: 'Electronic City, Bangalore'
    },
    {
      image: 'https://images.pexels.com/photos/106399/pexels-photo-106399.jpeg?auto=compress&cs=tinysrgb&w=800',
      title: 'Lake View Apartments',
      type: 'G+3 Building',
      location: 'HSR Layout, Bangalore'
    },
    {
      image: 'https://images.pexels.com/photos/1029598/pexels-photo-1029598.jpeg?auto=compress&cs=tinysrgb&w=800',
      title: 'Prestige Enclave',
      type: 'G+1 Building',
      location: 'JP Nagar, Bangalore'
    },
    {
      image: 'https://images.pexels.com/photos/221452/pexels-photo-221452.jpeg?auto=compress&cs=tinysrgb&w=800',
      title: 'Tech Park Complex',
      type: 'Commercial',
      location: 'Outer Ring Road, Bangalore'
    }
  ];

  const whyChooseUs = [
    {
      icon: <Users size={28} />,
      title: 'Experienced Team',
      description: 'Our team brings decades of combined experience in construction and project management.'
    },
    {
      icon: <Shield size={28} />,
      title: 'Quality Materials',
      description: 'We use only premium quality materials to ensure durability and longevity of your structure.'
    },
    {
      icon: <CheckCircle size={28} />,
      title: 'Transparent Pricing',
      description: 'Clear and honest pricing with no hidden costs. What we quote is what you pay.'
    },
    {
      icon: <Clock size={28} />,
      title: 'On-Time Delivery',
      description: 'We value your time and ensure all projects are completed within the agreed timeline.'
    },
    {
      icon: <HardHat size={28} />,
      title: 'Skilled Workforce',
      description: 'Our trained professionals handle every aspect of construction with expertise.'
    },
    {
      icon: <Heart size={28} />,
      title: 'Customer Satisfaction',
      description: 'Your satisfaction is our priority. We go above and beyond to exceed expectations.'
    }
  ];

  return (
    <>
      {/* Hero Section */}
      <Hero />

      {/* Why Choose Us Section */}
      <section className="section why-section" ref={whyRef}>
        <div className="container">
          <h2 className="section-title">Why Choose Us</h2>
          <p className="section-subtitle">
            Here's what sets MANOHAR Constructions apart from the rest and makes us your ideal construction partner.
          </p>

          <div className="why-grid">
            {whyChooseUs.map((item, index) => (
              <div className="why-card" key={index}>
                <div className="why-icon">{item.icon}</div>
                <h3 className="why-title">{item.title}</h3>
                <p className="why-description">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact CTA Section */}
      <section className="cta-section">
        <div className="cta-background"></div>
        <div className="cta-pattern"></div>
        <div className="cta-ornament orb-1"></div>
        <div className="cta-ornament orb-2"></div>
        <div className="container">
          <div className="cta-content">
            <h2 className="cta-title">Let's Build Your Dream Project Together</h2>
            <p className="cta-text">
              Ready to start? Contact us today for a free consultation and let's discuss your construction requirements.
            </p>
            <Link to="/contact" className="cta-btn">
              Get Free Consultation
              <ArrowRight size={20} />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
};

export default Home;
