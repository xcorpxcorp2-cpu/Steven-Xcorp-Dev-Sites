import { Service, Project, Testimonial, FAQItem, ComparisonItem } from '../types';

export const SERVICES: Service[] = [
  {
    id: 'site-institucional',
    category: 'sites',
    title: 'Sites Institucionais de Alto Padrão',
    subtitle: 'Posicionamento de mercado imponente e credibilidade imediata',
    iconName: 'Building2',
    description: 'Desenvolvimento de sites corporativos sob medida para empresas que precisam transmitir liderança, robustez e inovação. Estrutura limpa, navegação fluida e arquitetura otimizada para captar grandes contas.',
    deliverables: [
      'Design UI/UX 100% autoral e exclusivo',
      'Até 10 páginas institucionais estratégicas',
      'Painel de gestão de conteúdo simples e intuitivo',
      'Otimização Core Web Vitals (Speed score 95+)',
      'Certificado de Segurança SSL & Proteção LGPD',
      'Integração direta com CRM, WhatsApp e Formulários'
    ],
    idealFor: 'Empresas consolidadas, consultorias, clínicas, escritórios e B2B.',
    badge: 'Mais Solicitado',
    featured: true
  },
  {
    id: 'landing-page',
    category: 'landing',
    title: 'Landing Pages de Alta Conversão',
    subtitle: 'Páginas cirúrgicas criadas para transformar cliques em leads qualificados',
    iconName: 'Zap',
    description: 'Páginas focadas em um único objetivo: converter. Unimos neuropersuasão, copywriting autoral, velocidade instantânea e hierarquia visual estratégica para maximizar o ROI de suas campanhas no Google e Meta Ads.',
    deliverables: [
      'Copywriting comercial persuasivo e autoral',
      'Design de alto impacto com foco em conversão (CRO)',
      'Abertura ultrarrápida (< 0.8s)',
      'Rastreamento completo (Pixel Meta, Google Tag Manager, Analytics)',
      'A/B Testing ready & formulário multifase',
      'Conexão direta com automações de e-mail e WhatsApp'
    ],
    idealFor: 'Lançamentos, captação de leads, serviços de alto valor e anúncios pagos.',
    badge: 'Máximo ROI',
    featured: true
  },
  {
    id: 'seo-dominio',
    category: 'seo',
    title: 'SEO On-Page & Domínio do Google',
    subtitle: 'Apareça para clientes que já estão procurando pelo seu serviço no Google',
    iconName: 'Search',
    description: 'Engenharia de busca estratégica para posicionar sua empresa nas primeiras colocações orgânicas. Otimização de palavras-chave de intenção comercial, dados estruturados (Schema.org) e velocidade de carregamento.',
    deliverables: [
      'Pesquisa aprofundada de palavras-chave do seu segmento',
      'Arquitetura de conteúdo e hierarquia semântica de tags (H1-H4)',
      'Otimização de Meta Titles, Meta Descriptions e OpenGraph',
      'Indexação acelerada via Google Search Console',
      'Configuração de Schema Markup para Rich Snippets'
    ],
    idealFor: 'Empresas que desejam tráfego orgânico qualificado sem depender só de anúncios.',
    badge: 'Visibilidade Orgânica',
    featured: true
  }
];

export const PROJECTS: Project[] = [
  {
    id: 'nexora-fintech',
    name: 'Nexora Capital',
    category: 'saas',
    categoryLabel: 'Fintech & B2B',
    image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1200&q=80',
    client: 'Nexora Group',
    segment: 'Serviços Financeiros & Gestão de Ativos',
    metrics: {
      primary: '+340% Leads Qualificados',
      secondary: 'Taxa de Rejeição de 18%',
      pagespeed: 99
    },
    objective: 'Criar uma plataforma institucional imponente para atrair investidores institucionais e grandes contas corporativas.',
    solution: 'Desenvolvimento em React + Tailwind com micro-interações elegantes, gráficos dinâmicos e carregamento instantâneo de 0.4s.',
    expectedOutcome: 'Aumento expressivo na autoridade da marca e captação de R$ 14M em propostas nos primeiros 60 dias.',
    technologies: ['React 19', 'Tailwind CSS', 'Framer Motion', 'Google Analytics 4', 'Schema SEO'],
    featured: true
  },
  {
    id: 'lumina-saude',
    name: 'Clínica Dr. Mário Santos',
    category: 'saude_advocacia',
    categoryLabel: 'Saúde & Medicina',
    image: 'https://images.unsplash.com/photo-1629909613654-28e377c37b09?auto=format&fit=crop&w=1200&q=80',
    client: 'Lumina Odontologia & Estética',
    segment: 'Odontologia de Alto Padrão',
    metrics: {
      primary: '+215% Agendamentos Diretos',
      secondary: '1º Lugar no Google para Odonto Premium',
      pagespeed: 98
    },
    objective: 'Reformular a imagem digital da clínica, transmitindo luxo, biossegurança e facilidade no agendamento via WhatsApp.',
    solution: 'Landing page ultra elegante com galeria antes/depois interativa, depoimentos em vídeo e fluxo direto de agendamento.',
    expectedOutcome: 'Agenda lotada com 3 semanas de antecedência e ticket médio das consultas elevado em 45%.',
    technologies: ['Vite', 'Tailwind CSS', 'WhatsApp API', 'SEO Local', 'CDN Cloudflare'],
    featured: true
  },
  {
    id: 'aura-ecommerce',
    name: 'Aura Joias & Acessórios',
    category: 'ecommerce',
    categoryLabel: 'E-Commerce de Luxo',
    image: 'https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?auto=format&fit=crop&w=1200&q=80',
    client: 'Aura Luxury Products',
    segment: 'Varejo de Joias e Moda',
    metrics: {
      primary: 'R$ 480k faturados no 1º mês',
      secondary: 'Checkout convertido em 4.2%',
      pagespeed: 96
    },
    objective: 'Construir uma loja virtual sofisticada com foco em experiência mobile e compra em menos de 3 cliques.',
    solution: 'E-commerce responsivo com visualização de produto em alta definição, cálculo de frete veloz e checkout sem atritos.',
    expectedOutcome: 'Crescimento de 180% nas vendas mobile e redução de abandono de carrinho para menos de 35%.',
    technologies: ['E-Commerce Core', 'Pix Instantâneo', 'Mercado Pago / Stripe', 'Tailwind', 'PWA'],
    featured: true
  },
  {
    id: 'vortex-advocacia',
    name: 'Vortex Advocacia Empresarial',
    category: 'saude_advocacia',
    categoryLabel: 'Direito & Negócios',
    image: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1200&q=80',
    client: 'Vortex Associados',
    segment: 'Direito Corporativo e M&A',
    metrics: {
      primary: '14 Novas Contratações B2B',
      secondary: 'Top 3 Resultados Orgânicos',
      pagespeed: 100
    },
    objective: 'Transmitir solidez e confiabilidade jurídica para empresas de médio e grande porte em busca de assessoria.',
    solution: 'Site institucional corporativo com arquitetura de informação clara, apresentação da banca jurídica e artigos jurídicos otimizados.',
    expectedOutcome: 'Fechamento de contratos recorrentes de assessoria jurídica empresarial.',
    technologies: ['React', 'TypeScript', 'SEO Avançado', 'Tailwind', 'Formspree'],
    featured: false
  }
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: '1',
    name: 'Marcos Toledo',
    role: 'Sócio-Diretor',
    company: 'Toledo & Associados Advocacia',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=300&q=80',
    text: 'Tínhamos um site antigo em WordPress que demorava pra carregar e quase não trazia contatos. A Steven Xcorp refez toda nossa presença digital com entrega garantida no prazo exato de 30 dias. O novo site transmite uma autoridade absurda, abre instantaneamente no celular e os clientes nos chamam direto no WhatsApp.',
    rating: 5,
    projectType: 'Site Institucional • Entregue em 30 Dias',
    verifiedBadge: 'Cliente Verificado',
    date: 'Julho, 2026'
  },
  {
    id: '2',
    name: 'Dra. Vanessa Martins',
    role: 'Proprietária & Cirurgiã-Dentista',
    company: 'Clínica Martins Odontologia',
    avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=300&q=80',
    text: 'Como pequena empresária, eu tinha receio de investir e atrasar. A equipe da Steven Xcorp cumpriu rigorosamente o prazo garantido de 30 dias (entregaram com tudo pronto e testado em menos de 30 dias!). A Landing Page ficou maravilhosa e minha agenda de consultas aumentou mais de 200%.',
    rating: 5,
    projectType: 'Landing Page • Entregue em 30 Dias',
    verifiedBadge: 'Cliente Verificado',
    date: 'Junho, 2026'
  },
  {
    id: '3',
    name: 'Eduardo Ramos',
    role: 'Fundador & Diretor Comercial',
    company: 'Ramos Distribuidora B2B',
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=300&q=80',
    text: 'Atendemos indústrias e atacado em todo o país. Precisávamos de um catálogo online veloz para nossa equipe de vendas. A Steven Xcorp desenvolveu a plataforma completa respeitando o prazo improrrogável de 30 dias combinado no contrato, o que acelerou nosso fechamento de novos negócios.',
    rating: 5,
    projectType: 'Plataforma B2B • Entregue em 30 Dias',
    verifiedBadge: 'Cliente Verificado',
    date: 'Maio, 2026'
  },
  {
    id: '4',
    name: 'Juliana Costa',
    role: 'Fundadora',
    company: 'Studio JC Moda & Atelier',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=300&q=80',
    text: 'Minha loja vendeu 3x mais logo no primeiro mês. A equipe da Steven Xcorp prometeu o projeto pronto em até 30 dias e entregou tudo configurado perfeitamente dentro do prazo de 30 dias. Atendimento humano, rápido e extremamente profissional. Recomendo de olhos fechados!',
    rating: 5,
    projectType: 'E-Commerce Mobile • Entregue em 30 Dias',
    verifiedBadge: 'Cliente Verificado',
    date: 'Abril, 2026'
  }
];

export const COMPARISON_ITEMS: ComparisonItem[] = [
  {
    feature: 'Arquitetura de Código Front-End & Back-End',
    stevenXcorp: 'React 19, TypeScript e Node.js ultrarrápido sob medida. Zero peso de plugins.',
    stevenXcorpHighlight: true,
    others: 'Templates pesados de WordPress/Wix repletos de plugins lentos e vulneráveis.'
  },
  {
    feature: 'Velocidade & Pontuação Google PageSpeed',
    stevenXcorp: 'Garantia de pontuação 95 a 100 no Google PageSpeed Insights.',
    stevenXcorpHighlight: true,
    others: 'Média de 30 a 60, causando perda imediata de clientes por lentidão.'
  },
  {
    feature: 'Design UI/UX & Posicionamento de Marca',
    stevenXcorp: 'Design exclusivo alinhado ao posicionamento estratégico do seu negócio.',
    stevenXcorpHighlight: true,
    others: 'Design genérico reutilizado que parece cópia de outros concorrentes.'
  },
  {
    feature: 'SEO Google & Posicionamento Orgânico',
    stevenXcorp: 'Otimização On-Page completa, dados estruturados (Schema) e velocidade.',
    stevenXcorpHighlight: true,
    others: 'Apenas configurações básicas ou plugins automáticos sem estratégia.'
  },
  {
    feature: 'Neuromarketing & Taxa de Conversão (CRO)',
    stevenXcorp: 'Textos persuasivos e fluxo projetado para transformar visitantes em clientes.',
    stevenXcorpHighlight: true,
    others: 'Apenas botões soltos e layouts sem estudo de comportamento de compra.'
  },
  {
    feature: 'Atendimento Humano & Prazos',
    stevenXcorp: 'Acompanhamento direto por especialistas, prazos rigorosos e suporte contínuo.',
    stevenXcorpHighlight: true,
    others: 'Atrasos frequentes, falta de suporte e abandono do projeto pós-lançamento.'
  }
];

export const FAQS: FAQItem[] = [];

export const WHY_US_PILLARS = [
  {
    title: 'Zero Templates Genéricos',
    description: 'Cada linha de código é desenvolvida para transmitir máxima autoridade e destacar seu negócio no Google.',
    icon: 'Sparkles'
  },
  {
    title: 'Velocidade Ultrarrápida',
    description: 'Sites que abrem em menos de 1 segundo. Mais rapidez reduz custo de anúncios no Google e retém visitantes.',
    icon: 'Zap'
  },
  {
    title: 'Arquitetura Neuromarketing',
    description: 'Design e conteúdos estruturados para conduzir a decisão do cliente direto para o botão de contato.',
    icon: 'Target'
  },
  {
    title: 'SEO Google de Alta Performance',
    description: 'Código limpo e indexação acelerada para colocar sua empresa em destaque nas buscas orgânicas do Google.',
    icon: 'TrendingUp'
  }
];

export const COMPANY_DETAILS = {
  name: 'Steven Xcorp',
  tagline: 'Engenharia Digital & Desenvolvimento Web High-End',
  phone: '18-99740-3733',
  whatsappNumber: '5518997403733',
  email: 'xcorpxcorp2@gmail.com',
  coverage: 'Atendimento Digital Global | Projetos 100% Online'
};
