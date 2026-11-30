import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  FaArrowUp,
  FaCheck,
  FaCopy,
  FaFacebook,
  FaGithub,
  FaInstagram,
  FaPaperPlane,
  FaTiktok,
} from 'react-icons/fa';

const EMAIL_ADDRESS = 'alfidianxannov@gmail.com';
const WEB3FORMS_ACCESS_KEY = '223210b7-46a6-4c22-b5c3-b15491fa3adc';

const SOCIAL_LINKS = [
  {
    name: 'Instagram',
    handle: '@alfdnaqlmr_',
    href: 'https://www.instagram.com/alfdnaqlmr_',
    icon: <FaInstagram />,
  },
  {
    name: 'TikTok',
    handle: '@didiioi',
    href: 'https://tiktok.com/@didiioi',
    icon: <FaTiktok />,
  },
  {
    name: 'Facebook',
    handle: 'Muhammad Alfidian',
    href: 'https://www.facebook.com/muhammad.alfidian29',
    icon: <FaFacebook />,
  },
  {
    name: 'GitHub',
    handle: 'Didi29-04',
    href: 'https://github.com/Didi29-04',
    icon: <FaGithub />,
  },
];

const Contact = () => {
  const [status, setStatus] = useState({ type: 'idle', message: '' });
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL_ADDRESS);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${EMAIL_ADDRESS}`;
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const formElement = e.currentTarget;
    setStatus({ type: 'sending', message: 'Mengirim pesan...' });

    try {
      const formData = new FormData(formElement);
      formData.append('access_key', WEB3FORMS_ACCESS_KEY);
      formData.append('subject', 'Pesan Baru dari Portofolio Web');
      formData.append('from_name', 'Portofolio Alfidian');

      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        body: formData,
      });

      const data = await response.json();

      if (data.success) {
        setStatus({ type: 'success', message: 'Pesan berhasil terkirim!' });
        formElement.reset();
      } else {
        console.error('WEB3FORMS ERROR:', data);
        setStatus({
          type: 'error',
          message: data.message || 'Gagal mengirim pesan. Coba lagi nanti.',
        });
      }
    } catch (error) {
      console.error('NETWORK ERROR:', error);
      setStatus({ type: 'error', message: 'Koneksi bermasalah. Coba lagi nanti.' });
    }
  };

  return (
    <section id="contact" className="editorial-section">
      <div className="container">
        <div className="section-header-grid">
          <div>
            <span className="section-kicker">03 / Kontak</span>
            <h2 className="section-display-title">
              Mari <span className="serif-italic">berkolaborasi</span>
            </h2>
          </div>
          <p className="section-meta-note">Terbuka untuk Magang &amp; Proyek</p>
        </div>

        <div className="contact-editorial-grid">
          {/* Left Directory */}
          <motion.div
            className="contact-directory"
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
            viewport={{ once: true, amount: 0.2 }}
          >
            <p className="contact-intro">
              Punya peluang magang, diskusi proyek web, atau sekadar ingin berkenalan? Hubungi saya
              melalui saluran langsung di bawah ini atau kirim pesan lewat formulir di samping.
            </p>

            <div className="contact-direct-list">
              <div className="contact-direct-row">
                <div className="contact-row-left">
                  <span className="contact-row-label">Email</span>
                  <a href={`mailto:${EMAIL_ADDRESS}`} className="contact-row-value">
                    {EMAIL_ADDRESS}
                  </a>
                </div>
                <button
                  type="button"
                  className="copy-email-btn"
                  onClick={handleCopyEmail}
                  aria-label="Salin alamat email"
                >
                  {copied ? <FaCheck size={11} /> : <FaCopy size={11} />}
                  <span>{copied ? 'Tersalin' : 'Salin'}</span>
                </button>
              </div>

              <a
                href="https://wa.me/6285895818001"
                target="_blank"
                rel="noreferrer"
                className="contact-direct-row"
              >
                <div className="contact-row-left">
                  <span className="contact-row-label">WhatsApp</span>
                  <span className="contact-row-value">+62 858-9581-8001</span>
                </div>
                <span className="contact-row-action">
                  Chat <FaArrowUp style={{ transform: 'rotate(45deg)' }} size={10} />
                </span>
              </a>

              <div className="contact-direct-row">
                <div className="contact-row-left">
                  <span className="contact-row-label">Lokasi</span>
                  <span className="contact-row-value">Sidoarjo, Jawa Timur</span>
                </div>
                <span className="contact-row-action">WIB / UTC+7</span>
              </div>
            </div>

            <div>
              <span className="mono-label" style={{ display: 'block', marginBottom: '0.9rem' }}>
                Media Sosial
              </span>
              <div className="social-editorial-grid">
                {SOCIAL_LINKS.map((item) => (
                  <a
                    key={item.name}
                    href={item.href}
                    target="_blank"
                    rel="noreferrer"
                    className="social-pill-link"
                  >
                    <span className="social-pill-left">
                      {item.icon}
                      <span className="social-pill-handle">{item.handle}</span>
                    </span>
                    <FaArrowUp style={{ transform: 'rotate(45deg)', flexShrink: 0 }} size={11} />
                  </a>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Right Editorial Form (Web3Forms) */}
          <motion.div
            className="editorial-form-card"
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
            viewport={{ once: true, amount: 0.2 }}
          >
            <div className="form-card-header">
              <h3 className="form-card-title">Kirim Pesan</h3>
              <span className="mono-label">DIRECT MAIL</span>
            </div>

            <form onSubmit={handleSubmit} className="editorial-form">
              <input
                type="checkbox"
                name="botcheck"
                style={{ display: 'none' }}
                tabIndex={-1}
                autoComplete="off"
                aria-hidden="true"
              />

              <div className="field-group">
                <label htmlFor="contact-name" className="field-label">
                  01 / Nama Lengkap
                </label>
                <input
                  id="contact-name"
                  type="text"
                  name="name"
                  placeholder="Tulis nama kamu"
                  required
                  className="field-input"
                />
              </div>

              <div className="field-group">
                <label htmlFor="contact-email" className="field-label">
                  02 / Alamat Email
                </label>
                <input
                  id="contact-email"
                  type="email"
                  name="email"
                  placeholder="nama@email.com"
                  required
                  className="field-input"
                />
              </div>

              <div className="field-group">
                <label htmlFor="contact-message" className="field-label">
                  03 / Pesan
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows="4"
                  placeholder="Ceritakan singkat tentang proyek, kesempatan magang, atau hal yang ingin didiskusikan..."
                  required
                  className="field-textarea"
                />
              </div>

              <div className="form-submit-row">
                <button
                  type="submit"
                  className="btn-primary"
                  disabled={status.type === 'sending'}
                >
                  <FaPaperPlane size={13} />
                  <span>{status.type === 'sending' ? 'Mengirim...' : 'Kirim Pesan'}</span>
                </button>

                {status.message && (
                  <p
                    className={`form-status-msg${status.type === 'success' ? ' is-success' : ''}`}
                    role="status"
                  >
                    {status.message}
                  </p>
                )}
              </div>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
