import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { WhatsappLogo } from '@phosphor-icons/react'
import { WHATSAPP_URL } from '../data/properties'

export default function WhatsAppFloat() {
  const [visible, setVisible] = useState(false)
  const [tooltip, setTooltip] = useState(false)

  useEffect(() => {
    const timer = setTimeout(() => setVisible(true), 2000)
    return () => clearTimeout(timer)
  }, [])

  useEffect(() => {
    if (visible) {
      const t = setTimeout(() => setTooltip(true), 3000)
      const t2 = setTimeout(() => setTooltip(false), 8000)
      return () => { clearTimeout(t); clearTimeout(t2) }
    }
  }, [visible])

  const styles = {
    wrap: {
      position: 'fixed',
      bottom: '28px',
      right: '28px',
      zIndex: 900,
      display: 'flex',
      alignItems: 'center',
      gap: '12px',
    },
    tooltip: {
      background: '#fff',
      color: '#1B1B1B',
      padding: '10px 18px',
      borderRadius: '12px',
      fontSize: '14px',
      fontWeight: 600,
      fontFamily: "'Lato', sans-serif",
      boxShadow: '0 4px 20px rgba(0,0,0,0.15)',
      whiteSpace: 'nowrap',
    },
    btn: {
      width: '60px',
      height: '60px',
      borderRadius: '50%',
      background: '#25D366',
      color: '#fff',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      border: 'none',
      boxShadow: '0 4px 20px rgba(37,211,102,0.4)',
      transition: 'all 0.3s ease',
    },
  }

  if (!visible) return null

  return (
    <div style={styles.wrap}>
      <AnimatePresence>
        {tooltip && (
          <motion.div
            initial={{ opacity: 0, x: 20, scale: 0.9 }}
            animate={{ opacity: 1, x: 0, scale: 1 }}
            exit={{ opacity: 0, x: 20, scale: 0.9 }}
            style={styles.tooltip}
          >
            Agende sua visita!
          </motion.div>
        )}
      </AnimatePresence>
      <motion.a
        href={WHATSAPP_URL}
        target="_blank"
        rel="noopener noreferrer"
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ type: 'spring', stiffness: 260, damping: 20 }}
      >
        <button
          style={styles.btn}
          onMouseEnter={(e) => { e.target.style.transform = 'scale(1.1)'; e.target.style.boxShadow = '0 6px 28px rgba(37,211,102,0.5)' }}
          onMouseLeave={(e) => { e.target.style.transform = 'scale(1)'; e.target.style.boxShadow = '0 4px 20px rgba(37,211,102,0.4)' }}
          aria-label="WhatsApp"
        >
          <WhatsappLogo size={32} weight="fill" />
        </button>
      </motion.a>
    </div>
  )
}
