import { Home, Building, Building2, Factory, Wrench, Paintbrush } from 'lucide-react';

const iconMap = {
  'independent-house': Home,
  'g1-building': Building,
  'g2-building': Building2,
  'g3-building': Building2,
  'commercial': Factory,
  'renovation': Wrench,
  'turnkey': Building2,
  'interior': Paintbrush,
  'exterior': Home
};

const ServiceCard = ({ icon, title, description }) => {
  const IconComponent = iconMap[icon] || Home;

  return (
    <div className="service-card">
      <div className="service-icon">
        <IconComponent size={32} />
      </div>
      <h3 className="service-title">{title}</h3>
      <p className="service-description">{description}</p>
    </div>
  );
};

export default ServiceCard;
