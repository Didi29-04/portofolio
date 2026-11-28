import { motion } from 'framer-motion';
import { FaBootstrap, FaFilePdf, FaGitAlt, FaReact } from 'react-icons/fa';
import {
  SiComposer,
  SiLaravel,
  SiMysql,
  SiPhp,
  SiPostgresql,
  SiPostman,
  SiTailwindcss,
  SiVite,
} from 'react-icons/si';

const SKILLS = [
  { name: 'Laravel', group: 'Backend', icon: <SiLaravel />, color: '#FF2D20' },
  { name: 'PHP', group: 'Backend', icon: <SiPhp />, color: '#777BB4' },
  { name: 'MySQL', group: 'Database', icon: <SiMysql />, color: '#4479A1' },
  { name: 'PostgreSQL', group: 'Database', icon: <SiPostgresql />, color: '#4169E1' },
  { name: 'React', group: 'Frontend', icon: <FaReact />, color: '#38BDF8' },
  { name: 'Vite', group: 'Build Tool', icon: <SiVite />, color: '#8B5CF6' },
  { name: 'Tailwind', group: 'Styling', icon: <SiTailwindcss />, color: '#06B6D4' },
  { name: 'Bootstrap', group: 'Styling', icon: <FaBootstrap />, color: '#7952B3' },
  { name: 'Git', group: 'Workflow', icon: <FaGitAlt />, color: '#F05032' },
  { name: 'Postman', group: 'API Tool', icon: <SiPostman />, color: '#FF6C37' },
  { name: 'Composer', group: 'Package', icon: <SiComposer />, color: '#A37044' },
];

const DOSSIER_ITEMS = [
  { label: 'Institusi', value: 'Telkom University' },
  { label: 'Program Studi', value: 'Sistem Informasi' },
  { label: 'Fokus Utama', value: 'Fullstack Web Development' },
  { label: 'Domisili', value: 'Sidoarjo, Jawa Timur' },
  { label: 'Ketersediaan', value: 'Terbuka untuk Magang (Internship)' },
];

const About = () => {
  return (
    <section id="about" className="editorial-section">
      <div className="container">
        <div className="section-header-grid">
          <div>
            <span className="section-kicker">01 / Tentang Saya</span>
            <h2 className="section-display-title">
              Profil &amp; <span className="serif-italic">Keahlian</span>
            </h2>
          </div>
          <p className="section-meta-note">Fullstack Laravel &amp; React</p>
        </div>

        <div className="about-editorial-grid">
          {/* Left Sticky Dossier */}
          <motion.aside
            className="about-dossier"
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
            viewport={{ once: true, amount: 0.2 }}
          >
            <h3 className="dossier-heading">Ringkasan Profil</h3>

            <dl className="dossier-list">
              {DOSSIER_ITEMS.map((item) => (
                <div className="dossier-row" key={item.label}>
                  <dt className="dossier-key">{item.label}</dt>
                  <dd className="dossier-val">{item.value}</dd>
                </div>
              ))}
            </dl>

            <a
              href="https://drive.google.com/file/d/1KcpJyF0nhcjpnVm7EUTwuUGuQ_0eN6sv/view?usp=sharing"
              target="_blank"
              rel="noreferrer"
              className="btn-primary dossier-cv-btn"
            >
              <FaFilePdf />
              <span>Download CV Lengkap</span>
            </a>
          </motion.aside>

          {/* Right Editorial Narrative + Tech Matrix */}
          <motion.div
            className="about-story-col"
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
            viewport={{ once: true, amount: 0.15 }}
          >
            <blockquote className="about-lead-quote">
              Menggabungkan ketelitian <em>arsitektur backend</em> dengan antarmuka web modern yang
              cepat, rapi, dan nyaman digunakan.
            </blockquote>

            <div className="about-paragraphs">
              <p>
                Mahasiswa Sistem Informasi di <strong>Telkom University</strong> dengan minat
                mendalam pada <strong>Fullstack Web Development</strong>. Saya memiliki keahlian
                fleksibel dalam ekosistem <strong>Laravel</strong>, mulai dari perancangan{' '}
                <strong>Backend (RESTful API &amp; Database)</strong> hingga pengembangan{' '}
                <strong>Frontend (PHP/Blade)</strong> yang terintegrasi.
              </p>
              <p>
                Selain itu, saya juga kompeten membangun antarmuka modern berbasis{' '}
                <strong>React JS</strong> untuk kebutuhan aplikasi yang lebih interaktif. Saat ini,
                saya bersemangat mencari kesempatan <strong>Magang (Internship)</strong> untuk
                menyalurkan kemampuan teknis saya dan berkontribusi nyata dalam tim pengembangan
                perangkat lunak profesional.
              </p>
            </div>

            <div className="skills-studio-block">
              <div className="skills-header-row">
                <span className="mono-label">Tech Stack &amp; Tools</span>
                <span className="mono-label">{String(SKILLS.length).padStart(2, '0')} ITEMS</span>
              </div>

              <div className="skills-matrix">
                {SKILLS.map((skill, idx) => (
                  <motion.div
                    key={skill.name}
                    className="skill-tile"
                    initial={{ opacity: 0, y: 12 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.35, delay: idx * 0.03 }}
                    viewport={{ once: true }}
                  >
                    <span className="skill-icon-box" style={{ color: skill.color }}>
                      {skill.icon}
                    </span>
                    <div className="skill-tile-meta">
                      <span className="skill-tile-name">{skill.name}</span>
                      <span className="skill-tile-group">{skill.group}</span>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default About;
