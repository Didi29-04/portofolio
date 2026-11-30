import { motion } from 'framer-motion';
import { FaArrowRight, FaWhatsapp } from 'react-icons/fa';
import Typewriter from 'typewriter-effect';

const MARQUEE_ITEMS = [
  'FULLSTACK DEVELOPMENT',
  'LARAVEL ECOSYSTEM',
  'REACT JS',
  'RESTFUL API',
  'MYSQL & POSTGRESQL',
  'RESPONSIVE UI',
  'TELKOM UNIVERSITY',
];

const Hero = () => {
  return (
    <section id="home" className="hero-editorial">
      <div className="container">
        {/* Top Editorial Studio Metadata Rail */}
        <motion.div
          className="hero-meta-bar"
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        >
          <span>SIDOARJO, ID — JAWA TIMUR</span>
          <span className="availability-pill">
            <span className="pulse-dot" aria-hidden="true" />
            TERSEDIA UNTUK MAGANG
          </span>
          <span>SISTEM INFORMASI • TELKOM UNIVERSITY</span>
        </motion.div>

        {/* Oversized Editorial Masthead */}
        <motion.div
          className="hero-masthead"
          initial={{ opacity: 0, y: 28 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
        >
          <span className="hero-eyebrow">Halo, Saya — Web Developer</span>
          <h1 className="hero-headline">
            <span className="hero-headline-row">Muhammad</span>
            <span className="hero-headline-row offset-row">
              <span className="hero-serif-name">Alfidian</span>
              <span>Aqilamir</span>
            </span>
          </h1>
        </motion.div>

        {/* Asymmetrical Lower Grid */}
        <div className="hero-asymmetric-grid">
          <motion.div
            className="hero-left-col"
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="hero-typewriter-row">
              <span className="hero-role-dash" aria-hidden="true" />
              <div className="hero-typewriter-text">
                <Typewriter
                  options={{
                    strings: [
                      'Aspiring Web Developer',
                      'Laravel Enthusiast',
                      'React Learner',
                      'Mahasiswa Telkom University',
                      'Sistem Informasi',
                    ],
                    autoStart: true,
                    loop: true,
                    delay: 65,
                    deleteSpeed: 38,
                  }}
                />
              </div>
            </div>

            <p className="hero-lead">
              Merancang dan membangun aplikasi web modern yang terstruktur dari{' '}
              <strong>arsitektur backend Laravel</strong> hingga{' '}
              <strong>antarmuka interaktif berbasis React</strong>.
            </p>

            <div className="hero-cta-row">
              <a href="#contact" className="btn-primary">
                <FaWhatsapp />
                <span>Hubungi Saya</span>
                <FaArrowRight className="btn-arrow" size={13} />
              </a>
              <a href="#projects" className="btn-outline">
                <span>Lihat Portofolio</span>
              </a>
            </div>

            <div className="hero-stats-strip">
              <div>
                <span className="hero-stat-label">Spesialisasi</span>
                <span className="hero-stat-value">Laravel &amp; React</span>
              </div>
              <div>
                <span className="hero-stat-label">Institusi</span>
                <span className="hero-stat-value">Telkom University</span>
              </div>
              <div>
                <span className="hero-stat-label">Fokus</span>
                <span className="hero-stat-value">Fullstack Web</span>
              </div>
            </div>
          </motion.div>

          {/* Editorial Vertical Portrait Plate */}
          <motion.div
            className="hero-portrait-col"
            initial={{ opacity: 0, y: 36, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.85, delay: 0.28, ease: [0.22, 1, 0.36, 1] }}
          >
            <figure className="portrait-figure">
              <div className="portrait-frame">
                <img
                  src="/images/formal%20(2).png"
                  alt="Foto profil Muhammad Alfidian Aqilamir"
                  className="portrait-img"
                />
                <span className="portrait-plate-tag">FIG. 01 — PORTRAIT</span>
              </div>
              <figcaption className="portrait-caption">
                <span>M. ALFIDIAN AQILAMIR</span>
                <span>ID / FULLSTACK</span>
              </figcaption>
            </figure>
          </motion.div>
        </div>
      </div>

      {/* Editorial Infinite Marquee Strip */}
      <div className="editorial-marquee" aria-hidden="true">
        <div className="marquee-track">
          {[0, 1].map((dup) => (
            <div className="marquee-group" key={dup}>
              {MARQUEE_ITEMS.map((item) => (
                <span
                  key={`${dup}-${item}`}
                  style={{ display: 'inline-flex', alignItems: 'center', gap: '2.25rem' }}
                >
                  <span className="marquee-word">{item}</span>
                  <span className="marquee-sep">✦</span>
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Hero;
