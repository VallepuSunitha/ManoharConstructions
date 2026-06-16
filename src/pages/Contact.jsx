import { Link } from 'react-router-dom';
import {
  Phone,
  Mail,
  MapPin,
  Clock,
  MessageCircle,
  ArrowRight
} from 'lucide-react';
import ContactForm from '../components/ContactForm';

const Contact = () => {
  const contactInfo = [
    {
      icon: <Phone size={24} />,
      label: 'Phone Number',
      value: '+91 8919357024',
      link: 'tel:+918919357024'
    },
    {
      icon: <Mail size={24} />,
      label: 'Email Address',
      value: 'manoharconstructions9@gmail.com',
      link: 'mailto:manoharconstructions9@gmail.com'
    },
    {
      icon: <MapPin size={24} />,
      label: 'Address',
      value: '58/383-5-18, Tilak Nagar,Akkayapalli, Kadapa - 516003',
      link: null
    },
    {
      icon: <Clock size={24} />,
      label: 'Working Hours',
      value: 'Mon - Sun: 8:00 AM - 6:00 PM',
      link: null
    }
  ];

  return (
    <>
      {/* Page Header */}
      <section className="page-header">
        <div className="page-header-content">
          <h1 className="page-title">Contact Us</h1>
          <div className="page-breadcrumb">
            <Link to="/" className="page-breadcrumb-link">Home</Link>
            <span>/</span>
            <span>Contact Us</span>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section className="section contact-section">
        <div className="container">
          <div className="contact-grid">
            {/* Contact Information */}
            <div className="contact-info">
              <h2 className="contact-info-title">Get In Touch</h2>
              <p className="contact-info-text">
                Ready to start your construction journey? Contact us today for a free consultation. Our team is here to answer all your queries and help you plan your dream project.
              </p>

              <div className="contact-info-items">
                {contactInfo.map((item, index) => (
                  <div className="contact-info-item" key={index}>
                    <div className="contact-info-icon">
                      {item.icon}
                    </div>
                    <div>
                      <p className="contact-info-label">{item.label}</p>
                      {item.link ? (
                        <a href={item.link} className="contact-info-value" style={{ color: 'var(--white)', textDecoration: 'none' }}>
                          {item.value}
                        </a>
                      ) : (
                        <p className="contact-info-value">{item.value}</p>
                      )}
                    </div>
                  </div>
                ))}
              </div>

              <a
                href="https://wa.me/918919357024?text=Hello%20MANOHAR%20Constructions!%20I'm%20interested%20in%20your%20construction%20services."
                target="_blank"
                rel="noopener noreferrer"
                className="btn contact-whatsapp"
              >
                <MessageCircle size={20} />
                Chat on WhatsApp
              </a>
            </div>

            {/* Contact Form */}
            <div className="contact-form-container">
              <h2 className="contact-form-title">Send Us a Message</h2>
              <p style={{ color: 'var(--text-secondary)', marginBottom: '30px' }}>
                Fill out the form below and we'll get back to you within 24 hours.
              </p>
              <ContactForm />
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
            <h2 className="cta-title">Ready to Build Your Dream?</h2>
            <p className="cta-text">
              Don't wait any longer. Contact us today for a free consultation and quote.
            </p>
            <a href="tel:+918919357024" className="cta-btn">
              Call Us Now
              <ArrowRight size={20} />
            </a>
          </div>
        </div>
      </section>
    </>
  );
};

export default Contact;
