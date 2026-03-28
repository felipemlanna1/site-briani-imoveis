import { Link } from 'react-router-dom'
import { Helmet } from 'react-helmet-async'
import { ArrowLeft } from '@phosphor-icons/react'

export default function ManualDaMarca() {
  const styles = {
    page: {
      minHeight: '100vh',
      background: '#FAF8F5',
    },
    header: {
      background: 'linear-gradient(135deg, #0F1923, #1A3A5C)',
      padding: '40px 24px',
    },
    headerContent: {
      maxWidth: '900px',
      margin: '0 auto',
      display: 'flex',
      alignItems: 'center',
      gap: '16px',
    },
    backBtn: {
      display: 'flex',
      alignItems: 'center',
      gap: '8px',
      color: '#E8D5B0',
      fontSize: '14px',
      fontFamily: "'Lato', sans-serif",
      background: 'none',
      border: 'none',
      cursor: 'pointer',
    },
    headerTitle: {
      fontFamily: "'Playfair Display', serif",
      fontSize: '2rem',
      color: '#E8D5B0',
    },
    container: {
      maxWidth: '900px',
      margin: '0 auto',
      padding: '48px 24px',
    },
    section: {
      marginBottom: '48px',
    },
    sectionTitle: {
      fontFamily: "'Playfair Display', serif",
      fontSize: '1.5rem',
      color: '#1A3A5C',
      marginBottom: '24px',
      paddingBottom: '12px',
      borderBottom: '2px solid #C8963E',
    },
    logoBox: {
      display: 'flex',
      justifyContent: 'center',
      gap: '40px',
      flexWrap: 'wrap',
      marginBottom: '24px',
    },
    logoVariant: {
      padding: '32px 48px',
      borderRadius: '12px',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
    },
    colorsGrid: {
      display: 'grid',
      gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))',
      gap: '16px',
    },
    colorCard: (bg, text) => ({
      background: bg,
      color: text,
      padding: '24px',
      borderRadius: '12px',
      fontFamily: "'Lato', sans-serif",
    }),
    colorName: {
      fontSize: '14px',
      fontWeight: 700,
      marginBottom: '4px',
    },
    colorHex: {
      fontSize: '12px',
      opacity: 0.8,
    },
    fontSample: {
      marginBottom: '16px',
    },
    fontName: {
      fontSize: '14px',
      color: '#6B7280',
      fontFamily: "'Lato', sans-serif",
      marginBottom: '4px',
    },
    toneCard: {
      background: '#fff',
      border: '1px solid rgba(200,150,62,0.1)',
      borderRadius: '12px',
      padding: '24px',
      marginBottom: '12px',
    },
    toneTitle: {
      fontFamily: "'Playfair Display', serif",
      fontSize: '1.1rem',
      color: '#1A3A5C',
      marginBottom: '8px',
    },
    toneText: {
      fontSize: '0.95rem',
      color: '#6B7280',
      lineHeight: 1.7,
      fontFamily: "'Lato', sans-serif",
    },
    list: {
      paddingLeft: '20px',
      color: '#6B7280',
      fontFamily: "'Lato', sans-serif",
      lineHeight: 2,
    },
  }

  return (
    <div style={styles.page}>
      <Helmet>
        <title>Manual da Marca | Briani Imóveis</title>
      </Helmet>

      <div style={styles.header}>
        <div style={styles.headerContent}>
          <Link to="/">
            <button style={styles.backBtn}>
              <ArrowLeft size={20} weight="bold" />
              Voltar
            </button>
          </Link>
          <h1 style={styles.headerTitle}>Manual da Marca</h1>
        </div>
      </div>

      <div style={styles.container}>
        {/* Logo */}
        <div style={styles.section}>
          <h2 style={styles.sectionTitle}>Logotipo</h2>
          <div style={styles.logoBox}>
            <div style={{ ...styles.logoVariant, background: '#fff', border: '1px solid #eee' }}>
              <img src="./images/logo.svg" alt="Logo fundo claro" style={{ height: '64px' }} />
            </div>
            <div style={{ ...styles.logoVariant, background: '#0F1923' }}>
              <img src="./images/logo.svg" alt="Logo fundo escuro" style={{ height: '64px', filter: 'brightness(1.3)' }} />
            </div>
          </div>
          <p style={styles.toneText}>
            O logotipo da Briani Imóveis combina a letra "B" estilizada com um elemento
            arquitetônico (telhado/casa), representando a expertise no mercado imobiliário.
            O degradê dourado transmite sofisticação e alto padrão.
          </p>
        </div>

        {/* Cores */}
        <div style={styles.section}>
          <h2 style={styles.sectionTitle}>Paleta de Cores</h2>
          <div style={styles.colorsGrid}>
            <div style={styles.colorCard('#1A3A5C', '#fff')}>
              <div style={styles.colorName}>Azul Naval</div>
              <div style={styles.colorHex}>#1A3A5C — Primária</div>
            </div>
            <div style={styles.colorCard('#C8963E', '#fff')}>
              <div style={styles.colorName}>Dourado</div>
              <div style={styles.colorHex}>#C8963E — Secundária</div>
            </div>
            <div style={styles.colorCard('#2E86AB', '#fff')}>
              <div style={styles.colorName}>Azul Litoral</div>
              <div style={styles.colorHex}>#2E86AB — Accent</div>
            </div>
            <div style={styles.colorCard('#0F1923', '#E8D5B0')}>
              <div style={styles.colorName}>Azul Profundo</div>
              <div style={styles.colorHex}>#0F1923 — Dark BG</div>
            </div>
            <div style={styles.colorCard('#FAF8F5', '#1B1B1B')}>
              <div style={styles.colorName}>Off-White</div>
              <div style={styles.colorHex}>#FAF8F5 — Light BG</div>
            </div>
            <div style={styles.colorCard('#E8D5B0', '#1B1B1B')}>
              <div style={styles.colorName}>Dourado Claro</div>
              <div style={styles.colorHex}>#E8D5B0 — Texto claro</div>
            </div>
          </div>
        </div>

        {/* Tipografia */}
        <div style={styles.section}>
          <h2 style={styles.sectionTitle}>Tipografia</h2>
          <div style={styles.fontSample}>
            <div style={styles.fontName}>Playfair Display — Títulos</div>
            <div style={{ fontFamily: "'Playfair Display', serif", fontSize: '2rem', color: '#1A3A5C' }}>
              Alto Padrão no Norte da Ilha
            </div>
          </div>
          <div style={styles.fontSample}>
            <div style={styles.fontName}>Lato — Corpo de texto</div>
            <div style={{ fontFamily: "'Lato', sans-serif", fontSize: '1rem', color: '#4B5563', lineHeight: 1.7 }}>
              Imobiliária especializada em imóveis de médio e alto padrão no Norte da Ilha
              de Florianópolis, com foco nas regiões de Jurerê Internacional e Ingleses.
            </div>
          </div>
        </div>

        {/* Tom de Voz */}
        <div style={styles.section}>
          <h2 style={styles.sectionTitle}>Tom de Voz</h2>
          <div style={styles.toneCard}>
            <div style={styles.toneTitle}>Estilo: Sofisticado, confiável e próximo</div>
            <p style={styles.toneText}>
              Tom que equilibra sofisticação com acessibilidade. Linguagem que transmite
              expertise no mercado premium, mas com proximidade e calor humano.
            </p>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
            <div style={styles.toneCard}>
              <div style={styles.toneTitle}>Fazer</div>
              <ul style={styles.list}>
                <li>Destacar exclusividade e curadoria</li>
                <li>Valorizar localização privilegiada</li>
                <li>Mencionar 18 anos de experiência</li>
                <li>Usar linguagem sofisticada acessível</li>
              </ul>
            </div>
            <div style={styles.toneCard}>
              <div style={styles.toneTitle}>Evitar</div>
              <ul style={styles.list}>
                <li>Linguagem técnica ou fria</li>
                <li>Abordagem invasiva ou agressiva</li>
                <li>Desvalorizar outras regiões</li>
                <li>Prometer valorização sem embasamento</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
