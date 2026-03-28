import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { MagnifyingGlass, MapPin, Buildings } from '@phosphor-icons/react'
import { WHATSAPP_URL } from '../data/properties'

export default function Hero() {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0 })

  const styles = {
    section: {
      position: 'relative',
      minHeight: '100vh',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      overflow: 'hidden',
      background: 'linear-gradient(135deg, #0F1923 0%, #1A3A5C 40%, #0F1923 100%)',
    },
    bgPattern: {
      position: 'absolute',
      inset: 0,
      opacity: 0.06,
      backgroundImage: `repeating-linear-gradient(45deg, transparent, transparent 35px, rgba(200,150,62,0.3) 35px, rgba(200,150,62,0.3) 36px)`,
    },
    goldLine: {
      position: 'absolute',
      bottom: 0,
      left: 0,
      right: 0,
      height: '3px',
      background: 'linear-gradient(90deg, transparent, #C8963E, transparent)',
    },
    container: {
      position: 'relative',
      zIndex: 2,
      maxWidth: '1100px',
      margin: '0 auto',
      padding: '120px 24px 80px',
      textAlign: 'center',
    },
    badge: {
      display: 'inline-flex',
      alignItems: 'center',
      gap: '8px',
      background: 'rgba(200,150,62,0.15)',
      border: '1px solid rgba(200,150,62,0.3)',
      borderRadius: '40px',
      padding: '8px 20px',
      color: '#C8963E',
      fontSize: '13px',
      fontWeight: 700,
      textTransform: 'uppercase',
      letterSpacing: '2px',
      fontFamily: "'Lato', sans-serif",
      marginBottom: '32px',
    },
    h1: {
      fontFamily: "'Playfair Display', serif",
      fontSize: 'clamp(2.2rem, 5vw, 4rem)',
      fontWeight: 600,
      color: '#FFFFFF',
      lineHeight: 1.15,
      marginBottom: '24px',
      maxWidth: '900px',
      marginLeft: 'auto',
      marginRight: 'auto',
    },
    gold: {
      color: '#C8963E',
      fontStyle: 'italic',
    },
    subtitle: {
      fontSize: 'clamp(1rem, 2vw, 1.2rem)',
      color: 'rgba(232,213,176,0.8)',
      maxWidth: '680px',
      margin: '0 auto 48px',
      lineHeight: 1.7,
      fontFamily: "'Lato', sans-serif",
      fontWeight: 300,
    },
    buttons: {
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      gap: '16px',
      flexWrap: 'wrap',
    },
    btnPrimary: {
      display: 'inline-flex',
      alignItems: 'center',
      gap: '10px',
      background: '#C8963E',
      color: '#fff',
      padding: '16px 36px',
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
    btnSecondary: {
      display: 'inline-flex',
      alignItems: 'center',
      gap: '10px',
      background: 'transparent',
      color: '#E8D5B0',
      padding: '16px 36px',
      borderRadius: '8px',
      fontSize: '15px',
      fontWeight: 600,
      letterSpacing: '1px',
      fontFamily: "'Lato', sans-serif",
      border: '2px solid rgba(200,150,62,0.4)',
      transition: 'all 0.3s ease',
    },
    stats: {
      display: 'flex',
      justifyContent: 'center',
      gap: '48px',
      marginTop: '64px',
      flexWrap: 'wrap',
    },
    stat: {
      textAlign: 'center',
    },
    statNumber: {
      fontFamily: "'Playfair Display', serif",
      fontSize: '2.5rem',
      fontWeight: 700,
      color: '#C8963E',
      lineHeight: 1,
    },
    statLabel: {
      fontSize: '13px',
      color: 'rgba(232,213,176,0.6)',
      textTransform: 'uppercase',
      letterSpacing: '2px',
      marginTop: '8px',
      fontFamily: "'Lato', sans-serif",
    },
    scrollIndicator: {
      position: 'absolute',
      bottom: '30px',
      left: '50%',
      transform: 'translateX(-50%)',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      gap: '8px',
      color: 'rgba(232,213,176,0.4)',
      fontSize: '11px',
      letterSpacing: '3px',
      textTransform: 'uppercase',
      fontFamily: "'Lato', sans-serif",
    },
    scrollDot: {
      width: '2px',
      height: '24px',
      background: 'linear-gradient(to bottom, #C8963E, transparent)',
      borderRadius: '2px',
    },
  }

  return (
    <section id="inicio" style={styles.section}>
      <div style={styles.bgPattern} />
      <div style={styles.goldLine} />

      <div style={styles.container} ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
        >
          <div style={styles.badge}>
            <MapPin size={16} weight="fill" />
            Norte da Ilha de Florianópolis
          </div>
        </motion.div>

        <motion.h1
          style={styles.h1}
          initial={{ opacity: 0, y: 40 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.15 }}
        >
          Seu imóvel de <span style={styles.gold}>alto padrão</span> no
          paraíso do Sul do Brasil
        </motion.h1>

        <motion.p
          style={styles.subtitle}
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.3 }}
        >
          Há 18 anos encontrando o imóvel ideal para quem busca exclusividade
          em Jurerê Internacional, Ingleses e todo o Norte da Ilha.
        </motion.p>

        <motion.div
          style={styles.buttons}
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.45 }}
        >
          <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer">
            <button
              style={styles.btnPrimary}
              onMouseEnter={(e) => { e.target.style.background = '#8B6914'; e.target.style.transform = 'translateY(-3px)' }}
              onMouseLeave={(e) => { e.target.style.background = '#C8963E'; e.target.style.transform = 'translateY(0)' }}
            >
              <Buildings size={20} weight="duotone" />
              Agendar Visita
            </button>
          </a>
          <a href="#imoveis">
            <button
              style={styles.btnSecondary}
              onMouseEnter={(e) => { e.target.style.borderColor = '#C8963E'; e.target.style.background = 'rgba(200,150,62,0.1)' }}
              onMouseLeave={(e) => { e.target.style.borderColor = 'rgba(200,150,62,0.4)'; e.target.style.background = 'transparent' }}
            >
              <MagnifyingGlass size={20} weight="bold" />
              Ver Imóveis
            </button>
          </a>
        </motion.div>

        <motion.div
          style={styles.stats}
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.6 }}
        >
          <div style={styles.stat}>
            <div style={styles.statNumber}>18</div>
            <div style={styles.statLabel}>Anos de experiência</div>
          </div>
          <div style={styles.stat}>
            <div style={styles.statNumber}>4.7</div>
            <div style={styles.statLabel}>Nota no Google</div>
          </div>
          <div style={styles.stat}>
            <div style={styles.statNumber}>73</div>
            <div style={styles.statLabel}>Avaliações</div>
          </div>
          <div style={styles.stat}>
            <div style={styles.statNumber}>2</div>
            <div style={styles.statLabel}>Unidades</div>
          </div>
        </motion.div>
      </div>

      <motion.div
        style={styles.scrollIndicator}
        animate={{ y: [0, 8, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
      >
        <span>Scroll</span>
        <div style={styles.scrollDot} />
      </motion.div>
    </section>
  )
}
