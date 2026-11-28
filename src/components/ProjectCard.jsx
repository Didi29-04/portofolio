import { motion } from 'framer-motion';
import { FaExternalLinkAlt, FaGithub } from 'react-icons/fa';

const ProjectCard = ({ project, index = 0 }) => {
  const formattedIndex = String(index + 1).padStart(2, '0');
  const isReversed = index % 2 === 1;

  const techItems = project.tech
    ? project.tech
        .split(',')
        .map((item) => item.trim().replace(/\.$/, ''))
        .filter(Boolean)
    : [];

  const primaryHref = project.demoLink || project.repoLink;

  return (
    <motion.article
      className={`project-spread${isReversed ? ' is-reversed' : ''}`}
      initial={{ opacity: 0, y: 32 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
      viewport={{ once: true, amount: 0.18 }}
    >
      {/* Media Column */}
      <div className="project-media-col">
        <a
          href={primaryHref}
          target="_blank"
          rel="noreferrer"
          className="project-media-frame"
          aria-label={`Buka pratinjau ${project.title}`}
        >
          <img
            src={project.image}
            alt={project.title}
            className="project-media-img"
            loading="lazy"
            onError={(e) => {
              console.error('Gagal memuat gambar:', project.image);
              e.target.style.display = 'none';
            }}
          />
          <span className="project-media-bar">CASE {formattedIndex}</span>
        </a>
      </div>

      {/* Editorial Info Column */}
      <div className="project-info-col">
        <div className="project-top-meta">
          <span className="project-big-index">{formattedIndex}</span>
          <span className="project-cat-badge">{project.category || 'Web App'}</span>
        </div>

        <h3 className="project-heading">{project.title}</h3>

        <div className="project-case-blocks">
          <div>
            <span className="case-block-label">Tujuan</span>
            <p className="case-block-text">{project.goal}</p>
          </div>
          <div>
            <span className="case-block-label">Hasil</span>
            <p className="case-block-text">{project.result}</p>
          </div>
        </div>

        {techItems.length > 0 && (
          <ul className="project-tech-list" aria-label="Teknologi yang digunakan">
            {techItems.map((tech) => (
              <li key={tech} className="project-tech-chip">
                {tech}
              </li>
            ))}
          </ul>
        )}

        <div className="project-action-row">
          {project.demoLink && (
            <a
              href={project.demoLink}
              target="_blank"
              rel="noreferrer"
              className="btn-primary"
            >
              <span>Live Demo</span>
              <FaExternalLinkAlt className="btn-arrow" size={12} />
            </a>
          )}

          {project.repoLink && (
            <a
              href={project.repoLink}
              target="_blank"
              rel="noreferrer"
              className="btn-outline"
            >
              <FaGithub size={16} />
              <span>Source Code</span>
            </a>
          )}
        </div>
      </div>
    </motion.article>
  );
};

export default ProjectCard;
