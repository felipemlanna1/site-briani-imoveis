import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { WhatsappLogo, InstagramLogo, FacebookLogo, MapPin, Phone, EnvelopeSimple, Clock } from '@phosphor-icons/react'
import { WHATSAPP_URL, WHATSAPP_NUMBER, INSTAGRAM_URL, FACEBOOK_URL } from '../data/properties'

export default function Contact() {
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
      gridTemplateColumns: '1fr 1fr',
      gap: '40px',
    },
    unitCard: {
      background: '#fff',
      borderRadius: '16px',
      padding: '40px',
      boxShadow: '0 2px 16px rgba(0,0,0,0.04)',
      border: '1px solid rgba(200,150,62,0.08)',
      transition: 'all 0.3s ease',
    },
    unitLabel: {
      display: 'inline-flex',
      alignItems: 'center',
      gap: '6px',
      background: 'rgba(200,150,62,0.1)',
      color: '#C8963E',
      padding: '6px 16px',
      borderRadius: '20px',
      fontSize: '12px',
      fontWeight: 700,
      textTransform: 'uppercase',
      letterSpacing: '1.5px',
      fontFamily: "'Lato', sans-serif",
      marginBottom: '20px',
    },
    unitTitle: {
      fontFamily: "'Playfair Display', serif",
      fontSize: '1.5rem',
      color: '#1A3A5C',
      marginBottom: '20px',
    },
    infoList: {
      listStyle: 'none',
      display: 'flex',
      flexDirection: 'column',
      gap: '14px',
      marginBottom: '28px',
    },
    infoItem: {
      display: 'flex',
      alignItems: 'flex-start',
      gap: '12px',
      fontSize: '0.95rem',
      color: '#4B5563',
      fontFamily: "'Lato', sans-serif",
      lineHeight: 1.5,
    },
    infoIcon: {
      flexShrink: 0,
      marginTop: '2px',
      color: '#C8963E',
    },
    socialRow: {
      display: 'flex',
      gap: '12px',
      marginBottom: '24px',
    },
    socialBtn: (bg) => ({
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      width: '44px',
      height: '44px',
      borderRadius: '10px',
      background: bg,
      color: '#fff',
      transition: 'all 0.3s ease',
      border: 'none',
    }),
    visitBtn: {
      display: 'inline-flex',
      alignItems: 'center',
      gap: '10px',
      background: '#25D366',
      color: '#fff',
      padding: '14px 32px',
      borderRadius: '8px',
      fontSize: '14px',
      fontWeight: 700,
      textTransform: 'uppercase',
      letterSpacing: '1px',
      fontFamily: "'Lato', sans-serif",
      border: 'none',
      transition: 'all 0.3s ease',
      width: '100%',
      justifyContent: 'center',
    },
  }

  return (
    <section id="contato" style={styles.section} ref={ref}>
      <div style={styles.container}>
        <motion.div
          style={styles.header}
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
        >
          <div style={styles.label}>Fale Conosco</div>
          <h2 style={styles.h2}>Nossas Unidades</h2>
          <p style={styles.desc}>
            Duas unidades estratégicas no Norte da Ilha para atender você da melhor forma.
          </p>
        </motion.div>

        <div style={styles.grid} className="contact-grid">
          {/* Jurerê */}
          <motion.div
            style={styles.unitCard}
            initial={{ opacity: 0, x: -30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.1 }}
            onMouseEnter={(e) => {
              e.currentTarget.style.boxShadow = '0 8px 32px rgba(200,150,62,0.12)'
              e.currentTarget.style.borderColor = 'rgba(200,150,62,0.2)'
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.boxShadow = '0 2px 16px rgba(0,0,0,0.04)'
              e.currentTarget.style.borderColor = 'rgba(200,150,62,0.08)'
            }}
          >
            <div style={styles.unitLabel}>
              <MapPin size={14} weight="fill" />
              Unidade Jurerê
            </div>
            <h3 style={styles.unitTitle}>Jurerê Internacional</h3>
            <ul style={styles.infoList}>
              <li style={styles.infoItem}>
                <MapPin size={20} weight="duotone" style={styles.infoIcon} />
                <span>R. Professor Renato Barbosa, 227, Loja 03 - Jurerê, Florianópolis - SC</span>
              </li>
              <li style={styles.infoItem}>
                <Phone size={20} weight="duotone" style={styles.infoIcon} />
                <span>(48) 99932-1086</span>
              </li>
              <li style={styles.infoItem}>
                <Clock size={20} weight="duotone" style={styles.infoIcon} />
                <span>Seg a Sex: 9h - 18h | Sáb: 9h - 13h</span>
              </li>
            </ul>
            <div style={styles.socialRow}>
              <a href={INSTAGRAM_URL} target="_blank" rel="noopener noreferrer">
                <button style={styles.socialBtn('linear-gradient(45deg, #f09433, #e6683c, #dc2743, #cc2366, #bc1888)')}
                  onMouseEnter={(e) => e.target.style.transform = 'translateY(-3px)'}
                  onMouseLeave={(e) => e.target.style.transform = 'translateY(0)'}
                >
                  <InstagramLogo size={22} weight="fill" />
                </button>
              </a>
              <a href={FACEBOOK_URL} target="_blank" rel="noopener noreferrer">
                <button style={styles.socialBtn('#1877F2')}
                  onMouseEnter={(e) => e.target.style.transform = 'translateY(-3px)'}
                  onMouseLeave={(e) => e.target.style.transform = 'translateY(0)'}
                >
                  <FacebookLogo size={22} weight="fill" />
                </button>
              </a>
            </div>
            <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer">
              <button style={styles.visitBtn}
                onMouseEnter={(e) => { e.target.style.background = '#128C7E'; e.target.style.transform = 'translateY(-2px)' }}
                onMouseLeave={(e) => { e.target.style.background = '#25D366'; e.target.style.transform = 'translateY(0)' }}
              >
                <WhatsappLogo size={20} weight="fill" />
                Agendar Visita
              </button>
            </a>
          </motion.div>

          {/* Ingleses */}
          <motion.div
            style={styles.unitCard}
            initial={{ opacity: 0, x: 30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.2 }}
            onMouseEnter={(e) => {
              e.currentTarget.style.boxShadow = '0 8px 32px rgba(200,150,62,0.12)'
              e.currentTarget.style.borderColor = 'rgba(200,150,62,0.2)'
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.boxShadow = '0 2px 16px rgba(0,0,0,0.04)'
              e.currentTarget.style.borderColor = 'rgba(200,150,62,0.08)'
            }}
          >
            <div style={styles.unitLabel}>
              <MapPin size={14} weight="fill" />
              Unidade Ingleses
            </div>
            <h3 style={styles.unitTitle}>Ingleses do Rio Vermelho</h3>
            <ul style={styles.infoList}>
              <li style={styles.infoItem}>
                <MapPin size={20} weight="duotone" style={styles.infoIcon} />
                <span>R. Luiz Elias Daux, 675, Sala 216 - Ingleses do Rio Vermelho, Florianópolis - SC, 88058-512</span>
              </li>
              <li style={styles.infoItem}>
                <Phone size={20} weight="duotone" style={styles.infoIcon} />
                <span>(48) 99975-2892</span>
              </li>
              <li style={styles.infoItem}>
                <Clock size={20} weight="duotone" style={styles.infoIcon} />
                <span>Seg a Sex: 9h - 18h | Sáb: 9h - 13h</span>
              </li>
            </ul>
            <div style={styles.socialRow}>
              <a href={INSTAGRAM_URL} target="_blank" rel="noopener noreferrer">
                <button style={styles.socialBtn('linear-gradient(45deg, #f09433, #e6683c, #dc2743, #cc2366, #bc1888)')}
                  onMouseEnter={(e) => e.target.style.transform = 'translateY(-3px)'}
                  onMouseLeave={(e) => e.target.style.transform = 'translateY(0)'}
                >
                  <InstagramLogo size={22} weight="fill" />
                </button>
              </a>
              <a href={FACEBOOK_URL} target="_blank" rel="noopener noreferrer">
                <button style={styles.socialBtn('#1877F2')}
                  onMouseEnter={(e) => e.target.style.transform = 'translateY(-3px)'}
                  onMouseLeave={(e) => e.target.style.transform = 'translateY(0)'}
                >
                  <FacebookLogo size={22} weight="fill" />
                </button>
              </a>
            </div>
            <a href={`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent('Olá! Gostaria de agendar uma visita na unidade Ingleses.')}`} target="_blank" rel="noopener noreferrer">
              <button style={styles.visitBtn}
                onMouseEnter={(e) => { e.target.style.background = '#128C7E'; e.target.style.transform = 'translateY(-2px)' }}
                onMouseLeave={(e) => { e.target.style.background = '#25D366'; e.target.style.transform = 'translateY(0)' }}
              >
                <WhatsappLogo size={20} weight="fill" />
                Agendar Visita
              </button>
            </a>
          </motion.div>
        </div>
      </div>

      <style>{`
        @media (max-width: 700px) {
          .contact-grid {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </section>
  )
}
