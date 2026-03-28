export const WHATSAPP_NUMBER = '5548999321086'
export const WHATSAPP_URL = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent('Olá! Gostaria de agendar uma visita a um imóvel.')}`
export const INSTAGRAM_URL = 'https://www.instagram.com/brianiimoveis/'
export const FACEBOOK_URL = 'https://www.facebook.com/brianiimoveis'

export const regions = [
  {
    name: 'Jurerê Internacional',
    description: 'A região mais exclusiva de Florianópolis, com infraestrutura de classe mundial, beach clubs e empreendimentos de altíssimo padrão.',
    highlights: ['Beach clubs', 'Gastronomia premium', 'Segurança 24h'],
  },
  {
    name: 'Ingleses',
    description: 'Praia com infraestrutura completa, ideal para famílias. Crescimento acelerado e excelente custo-benefício para investidores.',
    highlights: ['Praias extensas', 'Comércio completo', 'Valorização constante'],
  },
  {
    name: 'Ponta das Canas',
    description: 'Tranquilidade e natureza preservada com vista privilegiada. A nova fronteira do alto padrão no Norte da Ilha.',
    highlights: ['Natureza preservada', 'Vista mar', 'Novos empreendimentos'],
  },
  {
    name: 'Cachoeira do Bom Jesus',
    description: 'Localização estratégica entre Ingleses e Jurerê, com acesso rápido a todas as praias do Norte e infraestrutura em expansão.',
    highlights: ['Localização central', 'Praias próximas', 'Infraestrutura crescente'],
  },
  {
    name: 'Canasvieiras',
    description: 'Uma das praias mais tradicionais do Norte, com águas calmas e infraestrutura turística consolidada.',
    highlights: ['Águas calmas', 'Turismo consolidado', 'Vida noturna'],
  },
  {
    name: 'Santinho',
    description: 'Praia preservada com ondas perfeitas e o icônico Costão. Região de empreendimentos sofisticados integrados à natureza.',
    highlights: ['Costão do Santinho', 'Surf', 'Resort'],
  },
]

export const properties = [
  {
    id: 1,
    title: 'Apartamento Alto Padrão',
    location: 'Jurerê Internacional',
    type: 'Apartamento',
    bedrooms: 3,
    bathrooms: 4,
    parking: 3,
    area: 180,
    price: 'R$ 4.200.000',
    image: './images/imovel1.jpg',
    tag: 'Exclusivo',
  },
  {
    id: 2,
    title: 'Cobertura Duplex Vista Mar',
    location: 'Jurerê',
    type: 'Cobertura',
    bedrooms: 4,
    bathrooms: 3,
    parking: 2,
    area: 220,
    price: 'R$ 5.800.000',
    image: './images/imovel2.jpg',
    tag: 'Vista Mar',
  },
  {
    id: 3,
    title: 'Casa em Condomínio Fechado',
    location: 'Ingleses',
    type: 'Casa',
    bedrooms: 4,
    bathrooms: 3,
    parking: 3,
    area: 280,
    price: 'R$ 2.900.000',
    image: './images/imovel3.jpeg',
    tag: 'Condomínio',
  },
  {
    id: 4,
    title: 'Penthouse com Terraço',
    location: 'Ponta das Canas',
    type: 'Penthouse',
    bedrooms: 3,
    bathrooms: 2,
    parking: 2,
    area: 160,
    price: 'R$ 3.500.000',
    image: './images/imovel4.jpg',
    tag: 'Lançamento',
  },
  {
    id: 5,
    title: 'Studio Mobiliado',
    location: 'Jurerê',
    type: 'Studio',
    bedrooms: 1,
    bathrooms: 1,
    parking: 1,
    area: 45,
    price: 'R$ 890.000',
    image: './images/imovel5.jpeg',
    tag: 'Mobiliado',
  },
  {
    id: 6,
    title: 'Apartamento Garden',
    location: 'Ingleses',
    type: 'Apartamento',
    bedrooms: 2,
    bathrooms: 2,
    parking: 1,
    area: 95,
    price: 'R$ 1.200.000',
    image: './images/imovel6.jpeg',
    tag: 'Garden',
  },
]

export const differentials = [
  {
    title: '18 Anos de Experiência',
    description: 'Quase duas décadas de atuação no mercado imobiliário do Norte da Ilha, com profundo conhecimento de cada região.',
  },
  {
    title: 'Tour Virtual 3D',
    description: 'Visite o imóvel dos seus sonhos sem sair de casa. Tecnologia de ponta com fotos em drone e navegação virtual imersiva.',
  },
  {
    title: 'Curadoria Premium',
    description: 'Cada imóvel do nosso portfólio passa por uma seleção criteriosa. Só apresentamos oportunidades que realmente valem seu investimento.',
  },
  {
    title: 'Atendimento Personalizado',
    description: 'Do primeiro contato à assinatura da escritura, você tem um consultor dedicado que entende suas necessidades e preferências.',
  },
  {
    title: 'Duas Unidades Estratégicas',
    description: 'Escritórios em Jurerê e Ingleses para atendê-lo onde você estiver. Presença local que faz toda a diferença.',
  },
  {
    title: 'Fotos com Drone',
    description: 'Imagens aéreas profissionais que revelam toda a beleza da localização e da vista privilegiada de cada imóvel.',
  },
]

export const testimonials = [
  {
    name: 'Cliente Verificado',
    text: 'Profissionalismo, seriedade, gentileza e disponibilidade do proprietário Geovany e dos corretores Fabiano e Alessandra.',
    rating: 5,
  },
  {
    name: 'Cliente Verificado',
    text: 'Atendimento excepcional do primeiro contato até a assinatura da escritura, com muita atenção, credibilidade e serviço excelente.',
    rating: 5,
  },
  {
    name: 'Cliente Verificado',
    text: 'Empresa se destaca pelas fotos com drone e navegação virtual 3D dos imóveis. Tecnologia que facilita muito a decisão.',
    rating: 5,
  },
  {
    name: 'Cliente Verificado',
    text: '100% recomendada — tratam bem os clientes e oferecem ótimo serviço. Encontraram exatamente o que eu procurava.',
    rating: 5,
  },
]
