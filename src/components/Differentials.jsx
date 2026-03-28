import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { Timer, CubeFocus, Diamond, Handshake, MapTrifold, Drone } from '@phosphor-icons/react'
import { differentials } from '../data/properties'

const icons = [
  <Timer size={36} weight="duotone" />,
  <CubeFocus size={36} weight="duotone" />,
  <Diamond size={36} weight="duotone" />,
  <Handshake size={36} weight="duotone" />,
  <MapTrifold size={36} weight="duotone" />,
  <Drone size={36} weight="duotone" />,
]

export default function Differentials() {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0 })

  const styles = {
    section: {
      padding: '100px 24px',
      background: '#FAF8F5',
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
      color: '#1A3A5C',
      marginBottom: '16px',
    },
    desc: {
      fontSize: '1.05rem',
      color: '#6B7280',
      maxWidth: '600px',
      margin: '0 auto',
      fontFamily: "'Lato', sans-serif",
    },
    grid: {
      display: 'grid',
      gridTemplateColumns: 'repeat(3, 1fr)',
      gap: '32px',
    },
    card: {
      background: '#fff',
      borderRadius: '16px',
      padding: '40px 32px',
      textAlign: 'center',
      boxShadow: '0 2px 16px rgba(0,0,0,0.04)',
      border: '1px solid rgba(200,150,62,0.08)',
      transition: 'all 0.4s ease',
      position: 'relative',
      overflow: 'hidden',
    },
    cardGlow: {
      position: 'absolute',
      top: 0,
      left: 0,
      right: 0,
      height: '3px',
      background: 'linear-gradient(90deg, transparent, #C8963E, transparent)',
      opacity: 0,
      transition: 'opacity 0.4s ease',
    },
    iconWrap: {
      width: '72px',
      height: '72px',
      borderRadius: '16px',
      background: 'linear-gradient(135deg, rgba(200,150,62,0.1), rgba(200,150,62,0.05))',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      margin: '0 auto 24px',
      color: '#C8963E',
    },
    title: {
      fontFamily: "'Playfair Display', serif",
      fontSize: '1.2rem',
      color: '#1A3A5C',
      marginBottom: '12px',
    },
    text: {
      fontSize: '0.95rem',
      color: '#6B7280',
      lineHeight: 1.7,
      fontFamily: "'Lato', sans-serif",
    },
  }

  return (
    <section id="diferenciais" style={styles.section} ref={ref}>
      <div style={styles.container}>
        <motion.div
          style={styles.header}
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
        >
          <div style={styles.label}>Por Que Escolher a Briani</div>
          <h2 style={styles.h2}>Nossos Diferenciais</h2>
          <p style={styles.desc}>
            Experiência, tecnologia e atendimento humanizado para transformar
            seu sonho em realidade.
          </p>
        </motion.div>

        <div style={styles.grid} className="differentials-grid">
          {differentials.map((diff, i) => (
            <motion.div
              key={diff.title}
              style={styles.card}
              initial={{ opacity: 0, y: 40 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: i * 0.1 }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = 'translateY(-8px)'
                e.currentTarget.style.boxShadow = '0 12px 40px rgba(200,150,62,0.15)'
                e.currentTarget.querySelector('.card-glow').style.opacity = '1'
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = 'translateY(0)'
                e.currentTarget.style.boxShadow = '0 2px 16px rgba(0,0,0,0.04)'
                e.currentTarget.querySelector('.card-glow').style.opacity = '0'
              }}
            >
              <div className="card-glow" style={styles.cardGlow} />
              <div style={styles.iconWrap}>
                {icons[i]}
              </div>
              <h3 style={styles.title}>{diff.title}</h3>
              <p style={styles.text}>{diff.description}</p>
            </motion.div>
          ))}
        </div>
      </div>

      <style>{`
        @media (max-width: 900px) {
          .differentials-grid {
            grid-template-columns: repeat(2, 1fr) !important;
          }
        }
        @media (max-width: 600px) {
          .differentials-grid {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </section>
  )
}
