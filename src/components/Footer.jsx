import { Link } from 'react-router-dom';
import { MapPin, Phone, Mail, Facebook, Instagram } from 'lucide-react';
import Logo from '../assets/logo.png';

const Footer = () => {
  const quickLinks = [
    { path: '/', label: 'Home' },
    { path: '/about', label: 'About Us' },
    { path: '/services', label: 'Services' },
    { path: '/projects', label: 'Projects' },
    { path: '/contact', label: 'Contact Us' }
  ];

  const services = [
    { path: '/services', label: 'Independent House Construction' },
    { path: '/services', label: 'G+1, G+2, G+3 Buildings' },
    { path: '/services', label: 'Commercial Construction' },
    { path: '/services', label: 'Turnkey Projects' }
  ];

  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-main">
          <div className="footer-brand">
            <Link to="/" className="footer-logo">
  <div className="footer-logo-icon">
  <img
    src={Logo}
    alt="Manohar Constructions Logo"
    className="footer-logo-image"
  />
</div>
              <span className="footer-logo-text">
                MANOHAR<span> Constructions</span>
              </span>
            </Link>
            <p className="footer-about">
              MANOHAR Constructions is a professional construction contractor company specializing in residential and commercial building construction. We deliver quality projects from foundation to finishing.
            </p>
            <p className="footer-quote">
              "Building Dreams Into Reality"
            </p>
          </div>

          <div className="footer-column">
            <h4 className="footer-title">Quick Links</h4>
            <ul className="footer-links">
              {quickLinks.map((link) => (
                <li key={link.path}>
                  <Link to={link.path} className="footer-link">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="footer-column">
            <h4 className="footer-title">Our Services</h4>
            <ul className="footer-links">
              {services.map((service, index) => (
                <li key={index}>
                  <Link to={service.path} className="footer-link">
                    {service.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="footer-column">
            <h4 className="footer-title">Contact Info</h4>
            <div className="footer-contact">
              <div className="footer-contact-item">
                <div className="footer-contact-icon">
                  <MapPin size={18} />
                </div>
                <div className="footer-contact-text">
                  <strong>Address</strong>
                  58/383-5-18, Tilak Nagar,<br />
                  Akkayapalli, Kadapa - 516003
                </div>
              </div>
              <div className="footer-contact-item">
                <div className="footer-contact-icon">
                  <Phone size={18} />
                </div>
                <div className="footer-contact-text">
                  <strong>Phone Number</strong>
                  +91 8919357024<br />
                  +91 7702911705
                </div>
              </div>
              <div className="footer-contact-item">
                <div className="footer-contact-icon">
                  <Mail size={18} />
                </div>
                <div className="footer-contact-text">
                  <strong>Email Address</strong>
                  manoharconstructions9@gmail.com
                </div>
              </div>
            </div>
            <div className="footer-social">
              <a href="https://www.facebook.com/share/1Dt8bmi96Z/" target="_blank"  className="footer-social-link" aria-label="Facebook">
                <Facebook size={25} />
              </a>
              <a href="https://www.instagram.com/manoharconstructions?igsh=aXEzdDBzcmV6Y292" target="_blank" rel="noopener noreferrer" className="footer-social-link" aria-label="Instagram">
                <Instagram size={25} />
              </a>
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          <p className="footer-copyright">
            &copy; {new Date().getFullYear()} MANOHAR Constructions. All Rights Reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
