const ProjectCard = ({ image, title, type, location }) => {
  return (
    <div className="project-card">
      <span className="project-tag">{type}</span>
      <img src={image} alt={title} className="project-image" loading="lazy" />
      <div className="project-overlay">
        <h3 className="project-title">{title}</h3>
        <div className="project-location">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path>
            <circle cx="12" cy="10" r="3"></circle>
          </svg>
          <span>{location}</span>
        </div>
      </div>
    </div>
  );
};

export default ProjectCard;
