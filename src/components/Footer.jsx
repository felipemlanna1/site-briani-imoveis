import { Link } from 'react-router-dom'
import { WhatsappLogo, InstagramLogo, FacebookLogo, MapPin, Phone, EnvelopeSimple, ArrowUp } from '@phosphor-icons/react'
import { WHATSAPP_URL, INSTAGRAM_URL, FACEBOOK_URL } from '../data/properties'

export default function Footer() {
  const scrollToTop = () => window.scrollTo({ top: 0, behavior: 'smooth' })

  const styles = {
    footer: {
      background: '#0A1118',
      color: '#E8D5B0',
      position: 'relative',
    },
    topBar: {
      height: '3px',
      background: 'linear-gradient(90deg, #8B6914, #C8963E, #E8D5B0, #C8963E, #8B6914)',
    },
    container: {
      maxWidth: '1200px',
      margin: '0 auto',
      padding: '64px 24px 32px',
    },
    grid: {
      display: 'grid',
      gridTemplateColumns: '1.5fr 1fr 1fr 1fr',
      gap: '40px',
      marginBottom: '48px',
    },
    logoSection: {},
    logoImg: {
      height: '48px',
      marginBottom: '16px',
      filter: 'brightness(1.2)',
    },
    brandDesc: {
      fontSize: '0.9rem',
      color: 'rgba(232,213,176,0.6)',
      lineHeight: 1.7,
      fontFamily: "'Lato', sans-serif",
      marginBottom: '20px',
    },
    creci: {
      fontSize: '12px',
      color: '#C8963E',
      fontWeight: 700,
      textTransform: 'uppercase',
      letterSpacing: '2px',
      fontFamily: "'Lato', sans-serif",
    },
    colTitle: {
      fontFamily: "'Playfair Display', serif",
      fontSize: '1.1rem',
      color: '#E8D5B0',
      marginBottom: '20px',
    },
    colList: {
      listStyle: 'none',
      display: 'flex',
      flexDirection: 'column',
      gap: '12px',
    },
    colItem: {
      display: 'flex',
      alignItems: 'flex-start',
      gap: '10px',
      fontSize: '0.9rem',
      color: 'rgba(232,213,176,0.6)',
      fontFamily: "'Lato', sans-serif",
      lineHeight: 1.5,
      transition: 'color 0.3s ease',
    },
    colIcon: {
      flexShrink: 0,
      marginTop: '2px',
      color: '#C8963E',
    },
    socialRow: {
      display: 'flex',
      gap: '12px',
      marginTop: '8px',
    },
    socialLink: {
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      width: '40px',
      height: '40px',
      borderRadius: '10px',
      background: 'rgba(200,150,62,0.12)',
      color: '#C8963E',
      transition: 'all 0.3s ease',
      border: 'none',
    },
    divider: {
      height: '1px',
      background: 'rgba(200,150,62,0.12)',
      marginBottom: '24px',
    },
    bottomRow: {
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      flexWrap: 'wrap',
      gap: '16px',
    },
    copyright: {
      fontSize: '13px',
      color: 'rgba(232,213,176,0.4)',
      fontFamily: "'Lato', sans-serif",
    },
    cnpj: {
      fontSize: '12px',
      color: 'rgba(232,213,176,0.3)',
      fontFamily: "'Lato', sans-serif",
    },
    backToTop: {
      position: 'absolute',
      top: '-24px',
      right: '40px',
      width: '48px',
      height: '48px',
      borderRadius: '12px',
      background: '#C8963E',
      color: '#fff',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      cursor: 'pointer',
      border: 'none',
      boxShadow: '0 4px 16px rgba(200,150,62,0.3)',
      transition: 'all 0.3s ease',
    },
    brandLink: {
      fontSize: '13px',
      color: 'rgba(232,213,176,0.4)',
      fontFamily: "'Lato', sans-serif",
      transition: 'color 0.3s ease',
    },
  }

  return (
    <footer style={styles.footer}>
      <div style={styles.topBar} />
      <button
        style={styles.backToTop}
        onClick={scrollToTop}
        onMouseEnter={(e) => { e.target.style.background = '#8B6914'; e.target.style.transform = 'translateY(-3px)' }}
        onMouseLeave={(e) => { e.target.style.background = '#C8963E'; e.target.style.transform = 'translateY(0)' }}
        aria-label="Voltar ao topo"
      >
        <ArrowUp size={22} weight="bold" />
      </button>

      <div style={styles.container}>
        <div style={styles.grid} className="footer-grid">
          {/* Brand */}
          <div style={styles.logoSection}>
            <img src="./images/logo.svg" alt="Briani Imóveis" style={styles.logoImg} />
            <p style={styles.brandDesc}>
              Há 18 anos encontrando o imóvel ideal no Norte da Ilha de Florianópolis.
              Especialistas em alto padrão com atendimento personalizado.
            </p>
            <div style={styles.creci}>CRECI 4739-J</div>
          </div>

          {/* Jurerê */}
          <div>
            <h4 style={styles.colTitle}>Jurerê</h4>
            <ul style={styles.colList}>
              <li style={styles.colItem}>
                <MapPin size={16} weight="duotone" style={styles.colIcon} />
                <span>R. Prof. Renato Barbosa, 227, Lj 03</span>
              </li>
              <li style={styles.colItem}>
                <Phone size={16} weight="duotone" style={styles.colIcon} />
                <span>(48) 99932-1086</span>
              </li>
            </ul>
          </div>

          {/* Ingleses */}
          <div>
            <h4 style={styles.colTitle}>Ingleses</h4>
            <ul style={styles.colList}>
              <li style={styles.colItem}>
                <MapPin size={16} weight="duotone" style={styles.colIcon} />
                <span>R. Luiz Elias Daux, 675, Sl 216</span>
              </li>
              <li style={styles.colItem}>
                <Phone size={16} weight="duotone" style={styles.colIcon} />
                <span>(48) 99975-2892</span>
              </li>
            </ul>
          </div>

          {/* Social */}
          <div>
            <h4 style={styles.colTitle}>Redes Sociais</h4>
            <div style={styles.socialRow}>
              <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer">
                <button style={styles.socialLink}
                  onMouseEnter={(e) => { e.currentTarget.style.background = '#25D366'; e.currentTarget.style.color = '#fff' }}
                  onMouseLeave={(e) => { e.currentTarget.style.background = 'rgba(200,150,62,0.12)'; e.currentTarget.style.color = '#C8963E' }}
                >
                  <WhatsappLogo size={22} weight="fill" />
                </button>
              </a>
              <a href={INSTAGRAM_URL} target="_blank" rel="noopener noreferrer">
                <button style={styles.socialLink}
                  onMouseEnter={(e) => { e.currentTarget.style.background = '#E1306C'; e.currentTarget.style.color = '#fff' }}
                  onMouseLeave={(e) => { e.currentTarget.style.background = 'rgba(200,150,62,0.12)'; e.currentTarget.style.color = '#C8963E' }}
                >
                  <InstagramLogo size={22} weight="fill" />
                </button>
              </a>
              <a href={FACEBOOK_URL} target="_blank" rel="noopener noreferrer">
                <button style={styles.socialLink}
                  onMouseEnter={(e) => { e.currentTarget.style.background = '#1877F2'; e.currentTarget.style.color = '#fff' }}
                  onMouseLeave={(e) => { e.currentTarget.style.background = 'rgba(200,150,62,0.12)'; e.currentTarget.style.color = '#C8963E' }}
                >
                  <FacebookLogo size={22} weight="fill" />
                </button>
              </a>
            </div>
            <div style={{ marginTop: '20px' }}>
              <Link
                to="/manual-da-marca"
                style={styles.brandLink}
                onMouseEnter={(e) => e.target.style.color = '#C8963E'}
                onMouseLeave={(e) => e.target.style.color = 'rgba(232,213,176,0.4)'}
              >
                Manual da Marca
              </Link>
            </div>
          </div>
        </div>

        <div style={styles.divider} />
        <div style={styles.bottomRow}>
          <div style={styles.copyright}>
            &copy; {new Date().getFullYear()} Briani Imóveis. Todos os direitos reservados.
          </div>
          <div style={styles.cnpj}>
            CNPJ: 26.236.171/0001-08 | BRIANI IMOVEIS LTDA
          </div>
        </div>
      </div>

      <style>{`
        @media (max-width: 800px) {
          .footer-grid {
            grid-template-columns: 1fr 1fr !important;
          }
        }
        @media (max-width: 500px) {
          .footer-grid {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </footer>
  )
}
