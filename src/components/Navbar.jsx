import { useState, useEffect } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { List, X, WhatsappLogo } from '@phosphor-icons/react'
import { WHATSAPP_URL } from '../data/properties'

const navLinks = [
  { label: 'Início', href: '#inicio' },
  { label: 'Imóveis', href: '#imoveis' },
  { label: 'Regiões', href: '#regioes' },
  { label: 'Diferenciais', href: '#diferenciais' },
  { label: 'Depoimentos', href: '#depoimentos' },
  { label: 'Contato', href: '#contato' },
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const location = useLocation()
  const isHome = location.pathname === '/'

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = 'hidden'
    } else {
      document.body.style.overflow = ''
    }
  }, [mobileOpen])

  const handleNavClick = (href) => {
    setMobileOpen(false)
    if (!isHome) return
    const el = document.querySelector(href)
    if (el) el.scrollIntoView({ behavior: 'smooth' })
  }

  const styles = {
    nav: {
      position: 'fixed',
      top: 0,
      left: 0,
      right: 0,
      zIndex: 1000,
      transition: 'all 0.4s ease',
      background: scrolled ? 'rgba(15, 25, 35, 0.95)' : 'rgba(15, 25, 35, 0.6)',
      backdropFilter: 'blur(20px)',
      borderBottom: scrolled ? '1px solid rgba(200,150,62,0.2)' : '1px solid transparent',
    },
    container: {
      maxWidth: '1280px',
      margin: '0 auto',
      padding: scrolled ? '12px 24px' : '18px 24px',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      transition: 'padding 0.4s ease',
    },
    logoWrap: {
      display: 'flex',
      alignItems: 'center',
      gap: '12px',
    },
    logoImg: {
      height: scrolled ? '36px' : '44px',
      width: 'auto',
      transition: 'height 0.4s ease',
    },
    links: {
      display: 'flex',
      alignItems: 'center',
      gap: '28px',
      listStyle: 'none',
    },
    link: {
      color: '#E8D5B0',
      fontSize: '14px',
      fontWeight: 400,
      letterSpacing: '0.5px',
      textTransform: 'uppercase',
      fontFamily: "'Lato', sans-serif",
      cursor: 'pointer',
      transition: 'color 0.3s ease',
      background: 'none',
      border: 'none',
      padding: 0,
    },
    ctaBtn: {
      display: 'flex',
      alignItems: 'center',
      gap: '8px',
      background: '#C8963E',
      color: '#fff',
      padding: '10px 20px',
      borderRadius: '6px',
      fontSize: '13px',
      fontWeight: 700,
      textTransform: 'uppercase',
      letterSpacing: '1px',
      fontFamily: "'Lato', sans-serif",
      transition: 'all 0.3s ease',
      border: 'none',
    },
    hamburger: {
      display: 'none',
      background: 'none',
      border: 'none',
      color: '#E8D5B0',
      padding: '4px',
    },
    mobileOverlay: {
      position: 'fixed',
      inset: 0,
      background: 'rgba(15, 25, 35, 0.97)',
      zIndex: 999,
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      gap: '32px',
    },
    mobileLink: {
      color: '#E8D5B0',
      fontSize: '20px',
      fontFamily: "'Playfair Display', serif",
      fontWeight: 500,
      letterSpacing: '2px',
      textTransform: 'uppercase',
      cursor: 'pointer',
      background: 'none',
      border: 'none',
    },
    closeBtn: {
      position: 'absolute',
      top: '20px',
      right: '24px',
      background: 'none',
      border: 'none',
      color: '#E8D5B0',
    },
  }

  return (
    <>
      <nav style={styles.nav}>
        <div style={styles.container}>
          <Link to="/" style={styles.logoWrap}>
            <img src="./images/logo.svg" alt="Briani Imóveis" style={styles.logoImg} />
          </Link>

          <ul style={styles.links} className="nav-desktop">
            {navLinks.map((link) => (
              <li key={link.href}>
                <button
                  style={styles.link}
                  onClick={() => handleNavClick(link.href)}
                  onMouseEnter={(e) => e.target.style.color = '#C8963E'}
                  onMouseLeave={(e) => e.target.style.color = '#E8D5B0'}
                >
                  {link.label}
                </button>
              </li>
            ))}
          </ul>

          <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" className="nav-cta-desktop">
            <button
              style={styles.ctaBtn}
              onMouseEnter={(e) => { e.target.style.background = '#8B6914'; e.target.style.transform = 'translateY(-2px)' }}
              onMouseLeave={(e) => { e.target.style.background = '#C8963E'; e.target.style.transform = 'translateY(0)' }}
            >
              <WhatsappLogo size={18} weight="fill" />
              Agendar Visita
            </button>
          </a>

          <button
            style={styles.hamburger}
            className="nav-hamburger"
            onClick={() => setMobileOpen(true)}
            aria-label="Menu"
          >
            <List size={28} weight="bold" />
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            style={styles.mobileOverlay}
          >
            <button style={styles.closeBtn} onClick={() => setMobileOpen(false)}>
              <X size={32} weight="bold" />
            </button>
            {navLinks.map((link, i) => (
              <motion.button
                key={link.href}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.08 }}
                style={styles.mobileLink}
                onClick={() => handleNavClick(link.href)}
                onMouseEnter={(e) => e.target.style.color = '#C8963E'}
                onMouseLeave={(e) => e.target.style.color = '#E8D5B0'}
              >
                {link.label}
              </motion.button>
            ))}
            <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" style={{ marginTop: '16px' }}>
              <button style={{ ...styles.ctaBtn, padding: '14px 32px', fontSize: '15px' }}>
                <WhatsappLogo size={22} weight="fill" />
                Agendar Visita
              </button>
            </a>
          </motion.div>
        )}
      </AnimatePresence>

      <style>{`
        @media (max-width: 900px) {
          .nav-desktop { display: none !important; }
          .nav-cta-desktop { display: none !important; }
          .nav-hamburger { display: block !important; }
        }
      `}</style>
    </>
  )
}
