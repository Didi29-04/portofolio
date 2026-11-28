import { FaFacebook, FaGithub, FaInstagram, FaTiktok, FaWhatsapp } from 'react-icons/fa';

const FOOTER_SOCIALS = [
  { label: 'GitHub', href: 'https://github.com/Didi29-04', icon: <FaGithub /> },
  { label: 'Instagram', href: 'https://www.instagram.com/alfdnaqlmr_', icon: <FaInstagram /> },
  { label: 'TikTok', href: 'https://tiktok.com/@didiioi', icon: <FaTiktok /> },
  {
    label: 'Facebook',
    href: 'https://www.facebook.com/muhammad.alfidian29',
    icon: <FaFacebook />,
  },
  { label: 'WhatsApp', href: 'https://wa.me/6285895818001', icon: <FaWhatsapp /> },
];

const Footer = () => {
  return (
    <footer className="studio-footer">
      <div className="container">
        <div className="footer-grid">
          {/* Column 1: Identity */}
          <div>
            <h2 className="footer-wordmark">
              Muhammad Alfidian<span className="brand-dot">.</span>
            </h2>
            <p className="footer-tagline">
              Mahasiswa Sistem Informasi Telkom University yang fokus membangun aplikasi web modern
              dengan Laravel dan React JS.
            </p>
            <div className="footer-meta-lines">
              <span>SIDOARJO, JAWA TIMUR — INDONESIA</span>
              <span>ALFIDIANXANNOV@GMAIL.COM</span>
            </div>
          </div>

          {/* Column 2: Navigation */}
          <div>
            <h3 className="footer-col-title">Navigasi</h3>
            <ul className="footer-list">
              <li>
                <a href="#home">Beranda</a>
              </li>
              <li>
                <a href="#about">Tentang Saya</a>
              </li>
              <li>
                <a href="#projects">Portofolio</a>
              </li>
              <li>
                <a href="#contact">Kontak</a>
              </li>
            </ul>
          </div>

          {/* Column 3: Core Expertise */}
          <div>
            <h3 className="footer-col-title">Keahlian Utama</h3>
            <ul className="footer-list">
              <li>Laravel Framework</li>
              <li>React JS Frontend</li>
              <li>Fullstack Development</li>
              <li>Manajemen Database</li>
            </ul>
          </div>
        </div>

        <div className="footer-bottom-bar">
          <p className="footer-copyright">
            &copy; {new Date().getFullYear()} Dibuat oleh <strong>Muhammad Alfidian</strong>.
          </p>

          <div className="footer-social-row">
            {FOOTER_SOCIALS.map((social) => (
              <a
                key={social.label}
                href={social.href}
                target="_blank"
                rel="noreferrer"
                className="footer-social-btn"
                aria-label={social.label}
                title={social.label}
              >
                {social.icon}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
