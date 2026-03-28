import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { MapPinArea, NavigationArrow, Compass, Waves, TreePalm, Sun } from '@phosphor-icons/react'
import { regions, WHATSAPP_NUMBER } from '../data/properties'

const regionIcons = [
  <Sun size={28} weight="duotone" />,
  <Waves size={28} weight="duotone" />,
  <NavigationArrow size={28} weight="duotone" />,
  <Compass size={28} weight="duotone" />,
  <TreePalm size={28} weight="duotone" />,
  <MapPinArea size={28} weight="duotone" />,
]

export default function Regions() {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0 })
  const [activeRegion, setActiveRegion] = useState(0)

  const styles = {
    section: {
      padding: '100px 24px',
      background: 'linear-gradient(180deg, #0F1923 0%, #1A3A5C 100%)',
      position: 'relative',
      overflow: 'hidden',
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
    desc: {
      fontSize: '1.05rem',
      color: 'rgba(232,213,176,0.7)',
      maxWidth: '600px',
      margin: '0 auto',
      fontFamily: "'Lato', sans-serif",
    },
    layout: {
      display: 'grid',
      gridTemplateColumns: '320px 1fr',
      gap: '48px',
      alignItems: 'start',
    },
    tabs: {
      display: 'flex',
      flexDirection: 'column',
      gap: '8px',
    },
    tab: (isActive) => ({
      display: 'flex',
      alignItems: 'center',
      gap: '14px',
      padding: '16px 20px',
      borderRadius: '12px',
      background: isActive ? 'rgba(200,150,62,0.15)' : 'transparent',
      border: isActive ? '1px solid rgba(200,150,62,0.3)' : '1px solid transparent',
      cursor: 'pointer',
      transition: 'all 0.3s ease',
      color: isActive ? '#C8963E' : 'rgba(232,213,176,0.6)',
      fontFamily: "'Lato', sans-serif",
      fontSize: '15px',
      fontWeight: isActive ? 700 : 400,
      textAlign: 'left',
    }),
    detailCard: {
      background: 'rgba(255,255,255,0.04)',
      border: '1px solid rgba(200,150,62,0.15)',
      borderRadius: '20px',
      padding: '48px',
      position: 'relative',
      overflow: 'hidden',
    },
    detailGlow: {
      position: 'absolute',
      top: '-50%',
      right: '-50%',
      width: '400px',
      height: '400px',
      borderRadius: '50%',
      background: 'radial-gradient(circle, rgba(200,150,62,0.08) 0%, transparent 70%)',
      pointerEvents: 'none',
    },
    detailTitle: {
      fontFamily: "'Playfair Display', serif",
      fontSize: '2rem',
      color: '#E8D5B0',
      marginBottom: '16px',
      position: 'relative',
    },
    detailDesc: {
      fontSize: '1.05rem',
      color: 'rgba(232,213,176,0.7)',
      lineHeight: 1.8,
      marginBottom: '32px',
      fontFamily: "'Lato', sans-serif",
      position: 'relative',
    },
    highlights: {
      display: 'flex',
      gap: '12px',
      flexWrap: 'wrap',
      marginBottom: '36px',
      position: 'relative',
    },
    highlight: {
      display: 'inline-flex',
      alignItems: 'center',
      gap: '6px',
      background: 'rgba(200,150,62,0.1)',
      border: '1px solid rgba(200,150,62,0.2)',
      borderRadius: '24px',
      padding: '8px 18px',
      color: '#C8963E',
      fontSize: '13px',
      fontWeight: 600,
      fontFamily: "'Lato', sans-serif",
    },
    ctaBtn: {
      display: 'inline-flex',
      alignItems: 'center',
      gap: '10px',
      background: '#C8963E',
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
      position: 'relative',
    },
  }

  const region = regions[activeRegion]

  return (
    <section id="regioes" style={styles.section} ref={ref}>
      <div style={styles.container}>
        <motion.div
          style={styles.header}
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
        >
          <div style={styles.label}>Onde Atuamos</div>
          <h2 style={styles.h2}>Regiões do Norte da Ilha</h2>
          <p style={styles.desc}>
            Conhecemos cada canto do Norte de Florianópolis. Escolha a região dos seus sonhos.
          </p>
        </motion.div>

        <motion.div
          style={styles.layout}
          className="regions-layout"
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, delay: 0.2 }}
        >
          <div style={styles.tabs} className="regions-tabs">
            {regions.map((r, i) => (
              <motion.button
                key={r.name}
                style={styles.tab(activeRegion === i)}
                onClick={() => setActiveRegion(i)}
                whileHover={{ x: 4 }}
                transition={{ duration: 0.2 }}
              >
                <span style={{ color: activeRegion === i ? '#C8963E' : 'rgba(232,213,176,0.4)' }}>
                  {regionIcons[i]}
                </span>
                {r.name}
              </motion.button>
            ))}
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={activeRegion}
              style={styles.detailCard}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.4 }}
            >
              <div style={styles.detailGlow} />
              <h3 style={styles.detailTitle}>{region.name}</h3>
              <p style={styles.detailDesc}>{region.description}</p>
              <div style={styles.highlights}>
                {region.highlights.map((h) => (
                  <span key={h} style={styles.highlight}>
                    <MapPinArea size={14} weight="fill" />
                    {h}
                  </span>
                ))}
              </div>
              <a
                href={`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(`Olá! Tenho interesse em imóveis na região de ${region.name}. Podemos conversar?`)}`}
                target="_blank"
                rel="noopener noreferrer"
              >
                <button style={styles.ctaBtn}>
                  Ver imóveis em {region.name}
                </button>
              </a>
            </motion.div>
          </AnimatePresence>
        </motion.div>
      </div>

      <style>{`
        @media (max-width: 800px) {
          .regions-layout {
            grid-template-columns: 1fr !important;
          }
          .regions-tabs {
            flex-direction: row !important;
            overflow-x: auto;
            gap: 4px !important;
            padding-bottom: 8px;
          }
          .regions-tabs button {
            white-space: nowrap;
            font-size: 13px !important;
            padding: 10px 14px !important;
          }
        }
      `}</style>
    </section>
  )
}
