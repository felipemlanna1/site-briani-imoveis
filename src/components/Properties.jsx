import { useState } from 'react'
import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { Bed, Bathtub, Car, Ruler, WhatsappLogo, CubeFocus } from '@phosphor-icons/react'
import { properties, WHATSAPP_NUMBER } from '../data/properties'

export default function Properties() {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0 })
  const [hoveredId, setHoveredId] = useState(null)
  const [flippedId, setFlippedId] = useState(null)

  const getWhatsAppUrl = (prop) =>
    `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(`Olá! Tenho interesse no imóvel: ${prop.title} em ${prop.location} (${prop.price}). Gostaria de agendar uma visita.`)}`

  const styles = {
    section: {
      padding: '100px 24px',
      background: '#FAF8F5',
    },
    container: {
      maxWidth: '1280px',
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
      gridTemplateColumns: 'repeat(auto-fill, minmax(380px, 1fr))',
      gap: '32px',
    },
    card: {
      position: 'relative',
      perspective: '1000px',
      height: '480px',
      cursor: 'pointer',
    },
    cardInner: (isFlipped) => ({
      position: 'relative',
      width: '100%',
      height: '100%',
      transition: 'transform 0.6s cubic-bezier(0.4, 0, 0.2, 1)',
      transformStyle: 'preserve-3d',
      transform: isFlipped ? 'rotateY(180deg)' : 'rotateY(0)',
    }),
    cardFace: {
      position: 'absolute',
      width: '100%',
      height: '100%',
      backfaceVisibility: 'hidden',
      borderRadius: '16px',
      overflow: 'hidden',
    },
    cardFront: {
      background: '#fff',
      boxShadow: '0 4px 24px rgba(0,0,0,0.08)',
    },
    cardBack: {
      background: 'linear-gradient(135deg, #1A3A5C 0%, #0F1923 100%)',
      transform: 'rotateY(180deg)',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      padding: '40px 32px',
      textAlign: 'center',
    },
    imgWrap: {
      position: 'relative',
      height: '260px',
      overflow: 'hidden',
    },
    img: (isHovered) => ({
      width: '100%',
      height: '100%',
      objectFit: 'cover',
      transition: 'transform 0.6s ease',
      transform: isHovered ? 'scale(1.08)' : 'scale(1)',
    }),
    tag: {
      position: 'absolute',
      top: '16px',
      left: '16px',
      background: '#C8963E',
      color: '#fff',
      padding: '6px 16px',
      borderRadius: '20px',
      fontSize: '12px',
      fontWeight: 700,
      textTransform: 'uppercase',
      letterSpacing: '1px',
      fontFamily: "'Lato', sans-serif",
    },
    threeDIcon: {
      position: 'absolute',
      top: '16px',
      right: '16px',
      background: 'rgba(26,58,92,0.85)',
      color: '#E8D5B0',
      padding: '8px',
      borderRadius: '8px',
      display: 'flex',
      alignItems: 'center',
      gap: '4px',
      fontSize: '11px',
      fontWeight: 700,
      fontFamily: "'Lato', sans-serif",
    },
    cardContent: {
      padding: '24px',
    },
    location: {
      fontSize: '12px',
      color: '#C8963E',
      fontWeight: 700,
      textTransform: 'uppercase',
      letterSpacing: '1.5px',
      fontFamily: "'Lato', sans-serif",
      marginBottom: '4px',
    },
    title: {
      fontFamily: "'Playfair Display', serif",
      fontSize: '1.3rem',
      color: '#1A3A5C',
      marginBottom: '16px',
    },
    specs: {
      display: 'flex',
      gap: '16px',
      marginBottom: '20px',
      flexWrap: 'wrap',
    },
    spec: {
      display: 'flex',
      alignItems: 'center',
      gap: '6px',
      fontSize: '13px',
      color: '#6B7280',
      fontFamily: "'Lato', sans-serif",
    },
    priceRow: {
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
    },
    price: {
      fontFamily: "'Playfair Display', serif",
      fontSize: '1.4rem',
      fontWeight: 700,
      color: '#1A3A5C',
    },
    flipHint: {
      fontSize: '11px',
      color: '#C8963E',
      fontFamily: "'Lato', sans-serif",
      fontStyle: 'italic',
    },
    backTitle: {
      fontFamily: "'Playfair Display', serif",
      fontSize: '1.5rem',
      color: '#E8D5B0',
      marginBottom: '16px',
    },
    backDesc: {
      color: 'rgba(232,213,176,0.7)',
      fontSize: '0.95rem',
      lineHeight: 1.7,
      marginBottom: '32px',
      fontFamily: "'Lato', sans-serif",
    },
    backBtn: {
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
    },
    backFlipHint: {
      marginTop: '20px',
      fontSize: '12px',
      color: 'rgba(232,213,176,0.4)',
      fontFamily: "'Lato', sans-serif",
    },
  }

  return (
    <section id="imoveis" style={styles.section} ref={ref}>
      <div style={styles.container}>
        <motion.div
          style={styles.header}
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
        >
          <div style={styles.label}>Portfólio Exclusivo</div>
          <h2 style={styles.h2}>Imóveis Selecionados</h2>
          <p style={styles.desc}>
            Cada imóvel do nosso portfólio passa por uma curadoria rigorosa.
            Clique para ver detalhes e agendar sua visita.
          </p>
        </motion.div>

        <div style={styles.grid}>
          {properties.map((prop, i) => (
            <motion.div
              key={prop.id}
              style={styles.card}
              initial={{ opacity: 0, y: 40 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: i * 0.1 }}
              onMouseEnter={() => setHoveredId(prop.id)}
              onMouseLeave={() => setHoveredId(null)}
              onClick={() => setFlippedId(flippedId === prop.id ? null : prop.id)}
            >
              <div style={styles.cardInner(flippedId === prop.id)}>
                {/* Front */}
                <div style={{ ...styles.cardFace, ...styles.cardFront }}>
                  <div style={styles.imgWrap}>
                    <img
                      src={prop.image}
                      alt={prop.title}
                      style={styles.img(hoveredId === prop.id)}
                      loading="lazy"
                    />
                    <div style={styles.tag}>{prop.tag}</div>
                    <div style={styles.threeDIcon}>
                      <CubeFocus size={16} weight="duotone" />
                      3D
                    </div>
                  </div>
                  <div style={styles.cardContent}>
                    <div style={styles.location}>{prop.location}</div>
                    <h3 style={styles.title}>{prop.title}</h3>
                    <div style={styles.specs}>
                      <span style={styles.spec}><Bed size={18} weight="duotone" color="#C8963E" /> {prop.bedrooms} quartos</span>
                      <span style={styles.spec}><Bathtub size={18} weight="duotone" color="#C8963E" /> {prop.bathrooms} banheiros</span>
                      <span style={styles.spec}><Car size={18} weight="duotone" color="#C8963E" /> {prop.parking} vagas</span>
                      <span style={styles.spec}><Ruler size={18} weight="duotone" color="#C8963E" /> {prop.area}m²</span>
                    </div>
                    <div style={styles.priceRow}>
                      <div style={styles.price}>{prop.price}</div>
                      <div style={styles.flipHint}>Clique para detalhes</div>
                    </div>
                  </div>
                </div>
                {/* Back */}
                <div style={{ ...styles.cardFace, ...styles.cardBack }}>
                  <CubeFocus size={48} weight="duotone" color="#C8963E" style={{ marginBottom: '16px' }} />
                  <h3 style={styles.backTitle}>{prop.title}</h3>
                  <p style={styles.backDesc}>
                    {prop.type} de {prop.area}m² em {prop.location} com {prop.bedrooms} dormitórios,
                    {' '}{prop.bathrooms} banheiros e {prop.parking} vagas. Tour virtual 3D disponível.
                    Agende uma visita presencial e conheça cada detalhe deste imóvel exclusivo.
                  </p>
                  <a href={getWhatsAppUrl(prop)} target="_blank" rel="noopener noreferrer" onClick={(e) => e.stopPropagation()}>
                    <button style={styles.backBtn}>
                      <WhatsappLogo size={20} weight="fill" />
                      Agendar Visita
                    </button>
                  </a>
                  <div style={styles.backFlipHint}>Clique para voltar</div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      <style>{`
        @media (max-width: 440px) {
          #imoveis > div > div:last-child {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </section>
  )
}
