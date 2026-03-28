import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { Star, GoogleLogo, Quotes } from '@phosphor-icons/react'
import { testimonials, WHATSAPP_URL } from '../data/properties'

export default function Testimonials() {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0 })

  const styles = {
    section: {
      padding: '100px 24px',
      background: 'linear-gradient(180deg, #1A3A5C 0%, #0F1923 100%)',
      position: 'relative',
    },
    container: {
      maxWidth: '1200px',
      margin: '0 auto',
    },
    header: {
      textAlign: 'center',
      marginBottom: '64px',
    },
    label: {
      fontSize: '13px',
      fontWeight: 700,
      textTransform: 'uppercase',
      letterSpacing: '3px',
      color: '#C8963E',
      fontFamily: "'Lato', sans-serif",
      marginBottom: '12px',
    },
    h2: {
      fontFamily: "'Playfair Display', serif",
      fontSize: 'clamp(1.8rem, 4vw, 2.8rem)',
      color: '#FFFFFF',
      marginBottom: '16px',
    },
    googleBadge: {
      display: 'inline-flex',
      alignItems: 'center',
      gap: '10px',
      background: 'rgba(255,255,255,0.08)',
      border: '1px solid rgba(255,255,255,0.1)',
      borderRadius: '40px',
      padding: '10px 24px',
      marginBottom: '16px',
    },
    googleRating: {
      fontFamily: "'Playfair Display', serif",
      fontSize: '1.8rem',
      fontWeight: 700,
      color: '#C8963E',
    },
    googleText: {
      fontSize: '14px',
      color: 'rgba(232,213,176,0.7)',
      fontFamily: "'Lato', sans-serif",
    },
    grid: {
      display: 'grid',
      gridTemplateColumns: 'repeat(2, 1fr)',
      gap: '24px',
    },
    card: {
      background: 'rgba(255,255,255,0.04)',
      border: '1px solid rgba(200,150,62,0.12)',
      borderRadius: '16px',
      padding: '36px',
      position: 'relative',
    },
    quoteIcon: {
      position: 'absolute',
      top: '20px',
      right: '24px',
      color: 'rgba(200,150,62,0.15)',
    },
    stars: {
      display: 'flex',
      gap: '4px',
      marginBottom: '16px',
    },
    text: {
      fontFamily: "'Lato', sans-serif",
      fontSize: '1rem',
      color: 'rgba(232,213,176,0.8)',
      lineHeight: 1.7,
      marginBottom: '20px',
      fontStyle: 'italic',
    },
    name: {
      fontSize: '14px',
      color: '#C8963E',
      fontWeight: 700,
      fontFamily: "'Lato', sans-serif",
    },
    ctaSection: {
      textAlign: 'center',
      marginTop: '64px',
    },
    ctaText: {
      fontFamily: "'Playfair Display', serif",
      fontSize: '1.5rem',
      color: '#E8D5B0',
      marginBottom: '24px',
    },
    ctaBtn: {
      display: 'inline-flex',
      alignItems: 'center',
      gap: '10px',
      background: '#C8963E',
      color: '#fff',
      padding: '16px 40px',
      borderRadius: '8px',
      fontSize: '15px',
      fontWeight: 700,
      textTransform: 'uppercase',
      letterSpacing: '1.5px',
      fontFamily: "'Lato', sans-serif",
      border: 'none',
      transition: 'all 0.3s ease',
      animation: 'pulse-gold 2s infinite',
    },
  }

  return (
    <section id="depoimentos" style={styles.section} ref={ref}>
      <div style={styles.container}>
        <motion.div
          style={styles.header}
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
        >
          <div style={styles.label}>O Que Dizem Nossos Clientes</div>
          <h2 style={styles.h2}>Depoimentos Reais</h2>
          <div style={styles.googleBadge}>
            <GoogleLogo size={24} weight="bold" color="#4285F4" />
            <span style={styles.googleRating}>4.7</span>
            <div>
              <div style={{ display: 'flex', gap: '2px' }}>
                {[...Array(5)].map((_, i) => (
                  <Star key={i} size={14} weight="fill" color="#FBBC05" />
                ))}
              </div>
              <span style={styles.googleText}>73 avaliações</span>
            </div>
          </div>
        </motion.div>

        <div style={styles.grid} className="testimonials-grid">
          {testimonials.map((t, i) => (
            <motion.div
              key={i}
              style={styles.card}
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: i * 0.1 }}
              onMouseEnter={(e) => {
                e.currentTarget.style.borderColor = 'rgba(200,150,62,0.3)'
                e.currentTarget.style.background = 'rgba(255,255,255,0.07)'
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.borderColor = 'rgba(200,150,62,0.12)'
                e.currentTarget.style.background = 'rgba(255,255,255,0.04)'
              }}
            >
              <Quotes size={36} weight="fill" style={styles.quoteIcon} />
              <div style={styles.stars}>
                {[...Array(t.rating)].map((_, j) => (
                  <Star key={j} size={18} weight="fill" color="#C8963E" />
                ))}
              </div>
              <p style={styles.text}>"{t.text}"</p>
              <div style={styles.name}>{t.name}</div>
            </motion.div>
          ))}
        </div>

        <motion.div
          style={styles.ctaSection}
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, delay: 0.5 }}
        >
          <p style={styles.ctaText}>
            Faça parte dos nossos clientes satisfeitos
          </p>
          <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer">
            <button
              style={styles.ctaBtn}
              onMouseEnter={(e) => { e.target.style.background = '#8B6914'; e.target.style.transform = 'translateY(-3px)' }}
              onMouseLeave={(e) => { e.target.style.background = '#C8963E'; e.target.style.transform = 'translateY(0)' }}
            >
              Agendar Visita Agora
            </button>
          </a>
        </motion.div>
      </div>

      <style>{`
        @media (max-width: 700px) {
          .testimonials-grid {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </section>
  )
}
