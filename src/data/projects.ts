export type Lang = 'es' | 'en';

export interface Localized {
  es: string;
  en: string;
}

export function t(value: Localized, lang: Lang): string {
  return value[lang];
}

export type ProjectCategory = 'web' | 'branding' | 'grafico';
export type PlateFormat = 'web' | 'square' | 'portrait';

export interface ProjectGalleryImage {
  src: string;
  alt: Localized;
  caption?: Localized;
}

export interface Project {
  id: string;
  index: string;
  title: string;
  client: Localized;
  category: ProjectCategory;
  categoryLabel: Localized;
  location: Localized;
  periodLabel: Localized;
  role: Localized;
  summary: Localized;
  deliverables: Localized[];
  image: string;
  imageAlt: Localized;
  galleryImages?: ProjectGalleryImage[];
  format: PlateFormat;
  imagePresentation: 'cover-top' | 'cover-center' | 'contain-light' | 'contain-dark';
  externalUrl?: string;
  externalLabel?: Localized;
  externalBadge?: string;
  externalKind?: 'live' | 'live-redesigned' | 'archive';
  externalNote?: Localized;
}

export const PROJECTS: Project[] = [
  {
    id: 'sound-of-muzak',
    index: '01',
    title: 'Sound of Muzak',
    client: {
      es: 'Sound of Muzak — Proyecto Editorial Personal',
      en: 'Sound of Muzak — Personal Editorial Project',
    },
    category: 'web',
    categoryLabel: { es: 'Desarrollo web', en: 'Web Development' },
    location: { es: 'Proyecto personal', en: 'Personal project' },
    periodLabel: { es: '2026–2027', en: '2026–2027' },
    role: {
      es: 'Dirección de Arte, Diseño UI & Desarrollo Web',
      en: 'Art Direction, UI Design & Web Development',
    },
    summary: {
      es: 'Archivo musical mensual y curaduría editorial construida contra la música de fondo: seis discos elegidos a mano cada mes en una interfaz oscura con selector cronológico interactivo y fichas de escucha.',
      en: 'Monthly music archive and editorial curation built against background music: six hand-picked albums every month inside a dark interactive timeline selector and listening showcase.',
    },
    deliverables: [
      {
        es: 'Concepto editorial, identidad visual oscura y selector mensual interactivo',
        en: 'Editorial concept, dark visual identity, and interactive monthly selector',
      },
      {
        es: 'Interfaz web en Next.js / React desplegada en Vercel con dominio propio',
        en: 'Next.js / React web interface deployed on Vercel with custom domain',
      },
      {
        es: 'Curaduría mensual y diseño responsivo para escritorio y móvil',
        en: 'Monthly curation experience with responsive desktop and mobile layouts',
      },
    ],
    image: '/assets/muzak.png',
    imageAlt: {
      es: 'Interfaz web de Sound of Muzak — Archivo musical mensual',
      en: 'Sound of Muzak web interface — Monthly music archive',
    },
    format: 'web',
    imagePresentation: 'cover-top',
    externalUrl: 'https://muzak.gianspinali.com/',
    externalLabel: { es: 'Visitar Sound of Muzak', en: 'Visit Sound of Muzak' },
    externalBadge: 'Live',
    externalKind: 'live',
    externalNote: {
      es: 'Sitio en producción diseñado, curado y desarrollado por mí.',
      en: 'Live production site designed, curated, and built by me.',
    },
  },
  {
    id: 'grupo-matjer',
    index: '02',
    title: 'Grupo MATJER',
    client: {
      es: 'Grupo MATJER — Pintura Industrial, Civil y Demarcaciones',
      en: 'Grupo MATJER — Industrial, Architectural Painting & Markings',
    },
    category: 'grafico',
    categoryLabel: { es: 'Diseño gráfico', en: 'Graphic Design' },
    location: { es: 'Bahía Blanca, AR', en: 'Bahía Blanca, AR' },
    periodLabel: { es: 'Reciente', en: 'Recent' },
    role: {
      es: 'Director de Arte',
      en: 'Art Director',
    },
    summary: {
      es: 'Dirección de arte integral de la campaña y comunicación visual de Grupo MATJER. Defino, dirijo y superviso el concepto creativo, la identidad visual (colores, tipografías, composiciones y estilo), la coherencia de marca y la calidad de cada pieza antes de su publicación — decidiendo qué debe transmitir cada mensaje y cómo comunicarlo visualmente.',
      en: 'End-to-end art direction for Grupo MATJER’s B2B campaign and visual communication. I define, direct, and oversee the creative concept, visual identity (color, typography, composition, and style), brand coherence, and final quality approval before publication — deciding what each piece should communicate and how to express it visually.',
    },
    deliverables: [
      {
        es: 'Dirección creativa y conceptos visuales alineados con objetivos comerciales',
        en: 'Creative direction and visual concepts aligned with commercial goals',
      },
      {
        es: 'Identidad visual (colores, tipografías, composiciones y estilo gráfico) y coherencia de marca',
        en: 'Visual identity (color, typography, composition & graphic style) and brand coherence',
      },
      {
        es: 'Supervisión creativa, dirección estética, innovación visual y control de calidad final',
        en: 'Creative supervision, aesthetic direction, visual innovation & final quality control',
      },
    ],
    image: '/assets/matjer-v2-1.jpg',
    imageAlt: {
      es: 'Campaña Grupo MATJER: Recuperamos tu piso sin demolerlo',
      en: 'Grupo MATJER campaign: Industrial floor restoration without demolition',
    },
    galleryImages: [
      {
        src: '/assets/matjer-v2-1.jpg',
        alt: {
          es: 'Campaña Grupo MATJER: Recuperamos tu piso sin demolerlo',
          en: 'Grupo MATJER campaign: Industrial floor restoration without demolition',
        },
        caption: {
          es: 'Recuperación de pisos industriales sin demoler ni frenar la operación',
          en: 'Industrial floor restoration without demolition or operational downtime',
        },
      },
      {
        src: '/assets/matjer-v2-2.jpg',
        alt: {
          es: 'Campaña Grupo MATJER: Servicio industrial y demarcación airless',
          en: 'Grupo MATJER campaign: Industrial service and airless marking',
        },
        caption: {
          es: 'Servicio industrial — demarcación de plantas, playas y calles con tecnología airless',
          en: 'Industrial service — plant, lot, and roadway markings with airless tech',
        },
      },
      {
        src: '/assets/matjer-v2-3.jpg',
        alt: {
          es: 'Campaña Grupo MATJER: ¿Tenés una obra en marcha?',
          en: 'Grupo MATJER campaign: Do you have a project underway?',
        },
        caption: {
          es: 'Pintura civil y de obra junto a Sherwin-Williams, Alba, Sika, Hempel e International',
          en: 'Civil and architectural painting with Sherwin-Williams, Alba, Sika, Hempel & International',
        },
      },
    ],
    format: 'portrait',
    imagePresentation: 'cover-center',
  },
  {
    id: 'ezequiel-cortes',
    index: '03',
    title: 'Ezequiel Cortés',
    client: {
      es: 'Ezequiel Cortés — Abogado Laboral',
      en: 'Ezequiel Cortés — Labor Law Attorney',
    },
    category: 'grafico',
    categoryLabel: { es: 'Diseño gráfico', en: 'Graphic Design' },
    location: { es: 'Bahía Blanca, AR', en: 'Bahía Blanca, AR' },
    periodLabel: { es: 'Reciente', en: 'Recent' },
    role: {
      es: 'Director de Arte',
      en: 'Art Director',
    },
    summary: {
      es: 'Dirección de arte de la comunicación visual y los carruseles educativos de Ezequiel Cortés. Defino, dirijo y superviso el concepto creativo, la identidad visual (colores, tipografías, composiciones y tratamiento fotográfico), la coherencia de marca y el control de calidad de cada pieza antes de su publicación — transformando una estrategia legal en comunicación clara y profesional.',
      en: 'Art direction for Ezequiel Cortés’s visual communication and educational carousels. I define, direct, and oversee the creative concept, visual identity (color, typography, composition, and photo direction), brand coherence, and quality approval before publication — turning a legal communication strategy into clear, trustworthy visuals.',
    },
    deliverables: [
      {
        es: 'Dirección creativa y conceptos visuales alineados con objetivos de comunicación',
        en: 'Creative direction and visual concepts aligned with communication goals',
      },
      {
        es: 'Identidad visual editorial, dirección estética de fotografía y coherencia de marca',
        en: 'Editorial visual identity, photography aesthetic direction & brand coherence',
      },
      {
        es: 'Supervisión creativa, innovación visual y control de calidad previo a publicación',
        en: 'Creative supervision, visual innovation & pre-publication quality control',
      },
    ],
    image: '/assets/ezequiel-1.jpg.png',
    imageAlt: {
      es: 'Portada de carrusel para Ezequiel Cortés: ¿Vas a iniciar un reclamo laboral?',
      en: 'Carousel cover for Ezequiel Cortés: Starting a labor claim?',
    },
    galleryImages: [
      {
        src: '/assets/ezequiel-1.jpg.png',
        alt: {
          es: 'Portada de carrusel para Ezequiel Cortés: ¿Vas a iniciar un reclamo laboral?',
          en: 'Carousel cover for Ezequiel Cortés: Starting a labor claim?',
        },
        caption: {
          es: 'Portada de carrusel educativo — reclamo laboral y telegrama',
          en: 'Educational carousel cover — labor claim & formal notice',
        },
      },
      {
        src: '/assets/ezequiel-2.jpg.png',
        alt: {
          es: 'Pieza editorial con retrato de Ezequiel Cortés: Cada caso tiene su camino',
          en: 'Editorial portrait piece for Ezequiel Cortés: Every case has its path',
        },
        caption: {
          es: 'Retrato editorial y consulta directa por trabajo no registrado',
          en: 'Editorial portrait and consultation CTA for unregistered work',
        },
      },
      {
        src: '/assets/ezequiel-3.jpg.png',
        alt: {
          es: 'Publicación de Ezequiel Cortés: Mi consejo, tratar de conciliar',
          en: 'Post for Ezequiel Cortés: My advice, try to mediate',
        },
        caption: {
          es: 'Línea de autoridad profesional — estrategia de conciliación',
          en: 'Professional authority series — negotiation and mediation strategy',
        },
      },
    ],
    format: 'portrait',
    imagePresentation: 'cover-center',
  },
  {
    id: 'pina-bistro',
    index: '04',
    title: 'Piña Bistro',
    client: {
      es: 'Piña Bistro — Venezuelan Street Food',
      en: 'Piña Bistro — Venezuelan Street Food',
    },
    category: 'branding',
    categoryLabel: { es: 'Branding', en: 'Branding' },
    location: { es: 'Buenos Aires, AR', en: 'Buenos Aires, AR' },
    periodLabel: { es: 'Identidad & Impresos', en: 'Brand & Print' },
    role: {
      es: 'Identidad de Marca, Menú & Material Promocional',
      en: 'Brand Identity, Menu & Promotional Collateral',
    },
    summary: {
      es: 'Identidad gráfica vibrante para propuesta gastronómica venezolana en Caseros, Buenos Aires. Incluyó logotipo emblema, ilustración de producto, folleto promocional con cupón y diseño de menú impreso.',
      en: 'Vibrant brand identity for a Venezuelan street-food spot in Caseros, Buenos Aires. Delivered badge logo, custom food illustration, promotional discount flyer, and print menu layout.',
    },
    deliverables: [
      {
        es: 'Logotipo emblema y sistema de color naranja, negro y blanco',
        en: 'Badge wordmark and high-contrast orange/black brand palette',
      },
      {
        es: 'Folleto promocional ilustrado con cupón de descuento',
        en: 'Illustrated promotional flyer with in-store discount coupon',
      },
      {
        es: 'Diseño editorial de menú impreso y piezas para redes',
        en: 'Print menu layout and social media brand assets',
      },
    ],
    image: '/assets/pina-flyer.png',
    imageAlt: {
      es: 'Folleto promocional ilustrado y logotipo de Piña Bistro en Buenos Aires',
      en: 'Illustrated promotional flyer and logo for Piña Bistro in Buenos Aires',
    },
    galleryImages: [
      {
        src: '/assets/pina-flyer.png',
        alt: {
          es: 'Folleto promocional ilustrado y logotipo de Piña Bistro en Buenos Aires',
          en: 'Illustrated promotional flyer and logo for Piña Bistro in Buenos Aires',
        },
        caption: {
          es: 'Folleto promocional impreso con ilustración original y cupón',
          en: 'Printed promotional flyer with custom illustration & coupon',
        },
      },
      {
        src: '/assets/pina-logo.jpg',
        alt: {
          es: 'Logotipo emblema en alta resolución de Piña Bistro',
          en: 'High-resolution badge logo for Piña Bistro',
        },
        caption: {
          es: 'Logotipo principal en versión emblema',
          en: 'Primary badge logo mark',
        },
      },
      {
        src: '/assets/pina-menu.jpg',
        alt: {
          es: 'Diseño de menú impreso para Piña Bistro',
          en: 'Print menu design for Piña Bistro',
        },
        caption: {
          es: 'Diseño de carta/menú impreso para el local',
          en: 'In-store printed menu design',
        },
      },
    ],
    format: 'web',
    imagePresentation: 'cover-center',
  },
  {
    id: 'hotel-los-bordones',
    index: '05',
    title: 'Hotel Los Bordones',
    client: {
      es: 'Hotel Los Bordones (4 Estrellas)',
      en: 'Hotel Los Bordones (4-Star Resort)',
    },
    category: 'web',
    categoryLabel: { es: 'Desarrollo web', en: 'Web Development' },
    location: { es: 'Cumaná, VE', en: 'Cumaná, VE' },
    periodLabel: { es: 'Web Corporativa', en: 'Corporate Web' },
    role: {
      es: 'Diseño & Desarrollo Web Institucional',
      en: 'Corporate Web Design & Development',
    },
    summary: {
      es: 'Sitio web institucional y turístico para uno de los hoteles emblemáticos de Cumaná. Enfoque fotográfico y editorial para destacar el acceso directo a la playa, categorías de habitaciones, instalaciones y guía turística del Estado Sucre.',
      en: 'Institutional hospitality website for one of Cumaná’s landmark hotels. Photography-led editorial layout showcasing direct beach access, room categories, hotel facilities, and a local Sucre State destination guide.',
    },
    deliverables: [
      {
        es: 'Diseño web corporativo y turístico con acceso directo a reservas',
        en: 'Hospitality corporate website with direct booking prompts',
      },
      {
        es: 'Catálogo visual de habitaciones, restaurante e instalaciones',
        en: 'Visual showcase of rooms, dining, and resort facilities',
      },
      {
        es: 'Guía editorial de destinos turísticos del Estado Sucre',
        en: 'Editorial local tourism guide for Sucre State',
      },
    ],
    image: '/assets/hotellosbordones.png',
    imageAlt: {
      es: 'Sitio web del Hotel Los Bordones frente a la playa',
      en: 'Hotel Los Bordones beachfront website',
    },
    format: 'web',
    imagePresentation: 'cover-top',
    externalUrl: 'https://hotellosbordones.com.ve/',
    externalLabel: {
      es: 'Ver dominio actual (rediseño posterior)',
      en: 'View current domain (later redesigned)',
    },
    externalBadge: 'Live',
    externalKind: 'live-redesigned',
    externalNote: {
      es: 'Las capturas corresponden a la versión original diseñada y desarrollada por mí; el sitio actual fue remodelado posteriormente por otro equipo.',
      en: 'Screenshots show the original version I designed and built; the live domain was later redesigned by another team.',
    },
  },
  {
    id: 'rimale',
    index: '06',
    title: 'RIMALE Brasil',
    client: {
      es: 'RIMALE — Componentes para Esquadrias',
      en: 'RIMALE — Architectural Aluminum Components',
    },
    category: 'web',
    categoryLabel: { es: 'Desarrollo web', en: 'Web Development' },
    location: { es: 'Brasil · TECH4Web', en: 'Brazil · TECH4Web' },
    periodLabel: { es: 'Archivo 2018', en: 'Archive 2018' },
    role: {
      es: 'Desarrollo Web & Catálogo Online Industrial',
      en: 'Web Development & Industrial Online Catalog',
    },
    summary: {
      es: 'Sitio institucional y catálogo online para fabricante brasileño de componentes de carpintería de aluminio, con estética industrial sobria, buscador directo y grilla limpia de herrajes y piezas técnicas.',
      en: 'Corporate site and online catalog for a Brazilian manufacturer of aluminum frame components, pairing clean industrial branding with direct catalog search and a structured hardware grid.',
    },
    deliverables: [
      {
        es: 'Sitio web institucional con buscador de catálogo integrado',
        en: 'Corporate website with integrated catalog search',
      },
      {
        es: 'Grilla limpia de componentes técnicos y herrajes industriales',
        en: 'Clean technical component and industrial hardware grid',
      },
      {
        es: 'Jerarquía visual corporativa sobria para clientes B2B',
        en: 'Restrained corporate visual hierarchy for B2B buyers',
      },
    ],
    image: '/assets/rimale.png',
    imageAlt: {
      es: 'Vista de escritorio del sitio web y catálogo industrial RIMALE Brasil',
      en: 'Desktop view of RIMALE Brasil corporate website and catalog',
    },
    format: 'web',
    imagePresentation: 'cover-top',
    externalUrl: 'https://web.archive.org/web/20181231042124/http://rimale.ind.br/site/',
    externalLabel: {
      es: 'Ver versión original (Internet Archive 2018)',
      en: 'View original build (Internet Archive 2018)',
    },
    externalBadge: 'Archive 2018',
    externalKind: 'archive',
    externalNote: {
      es: 'Versión original desarrollada por mí en TECH4Web, verificable en Internet Archive (el dominio fue rediseñado posteriormente).',
      en: 'Original version built by me at TECH4Web, verifiable on Internet Archive (the live domain was later redesigned).',
    },
  },
  {
    id: 'ion-fit',
    index: '07',
    title: 'ION FIT',
    client: {
      es: 'Centro Integral de Acondicionamiento ION FIT',
      en: 'ION FIT Functional Training Center',
    },
    category: 'web',
    categoryLabel: { es: 'Desarrollo web', en: 'Web Development' },
    location: { es: 'Cumaná, VE', en: 'Cumaná, VE' },
    periodLabel: { es: 'Web Corporativa', en: 'Corporate Web' },
    role: {
      es: 'Diseño UI & Desarrollo Web',
      en: 'UI Design & Web Development',
    },
    summary: {
      es: 'Sitio web comercial de alto contraste diseñado para convertir visitantes en miembros del centro de entrenamiento funcional, integrando disciplinas, equipo de instructores certificados, tabla comparativa de planes y testimonios.',
      en: 'High-contrast commercial website built to convert visitors into gym members, combining training disciplines, certified coach profiles, a structured pricing comparison table, and member testimonials.',
    },
    deliverables: [
      {
        es: 'Arquitectura visual web y dirección fotográfica de portada',
        en: 'Web visual architecture and high-contrast hero composition',
      },
      {
        es: 'Sección de disciplinas, perfiles de entrenadores y testimonios',
        en: 'Disciplines showcase, certified coaches, and testimonials',
      },
      {
        es: 'Tabla comparativa de membresías y precios orientada a conversión',
        en: 'Conversion-focused membership plans and pricing matrix',
      },
    ],
    image: '/assets/ionfit.jpg',
    imageAlt: {
      es: 'Sitio web de ION FIT',
      en: 'ION FIT website',
    },
    format: 'web',
    imagePresentation: 'cover-top',
  },
  {
    id: 'ferrecumana',
    index: '08',
    title: 'Ferrecumaná',
    client: {
      es: 'Ferrecumaná — Ferretería & Tienda Online',
      en: 'Ferrecumaná — Hardware Store & E-Commerce',
    },
    category: 'branding',
    categoryLabel: { es: 'Branding', en: 'Branding' },
    location: { es: 'Cumaná, VE', en: 'Cumaná, VE' },
    periodLabel: { es: 'Identidad', en: 'Identity' },
    role: {
      es: 'Logotipo & Sistema Visual para Redes',
      en: 'Logo & Social Visual System',
    },
    summary: {
      es: 'Diseño de logotipo e identidad visual para redes sociales de esta ferretería con tienda online, priorizando legibilidad en formato digital, señalética comercial y catálogos promocionales.',
      en: 'Logo design and social media brand identity for a hardware retailer with an online storefront, built for crisp legibility across digital ads, catalogs, and signage.',
    },
    deliverables: [
      {
        es: 'Logotipo principal y variantes de aplicación',
        en: 'Primary logo mark and usage variants',
      },
      {
        es: 'Identidad visual para redes sociales y piezas promocionales',
        en: 'Social media identity and promotional templates',
      },
    ],
    image: '/assets/ferrecumana.png',
    imageAlt: {
      es: 'Identidad de marca de Ferrecumaná',
      en: 'Ferrecumaná brand identity',
    },
    format: 'square',
    imagePresentation: 'contain-light',
  },
  {
    id: 'arepas-cochiporki',
    index: '09',
    title: 'Arepas Cochiporki',
    client: {
      es: 'Arepas Cochiporki — Gastronomía',
      en: 'Arepas Cochiporki — Food Brand',
    },
    category: 'branding',
    categoryLabel: { es: 'Branding', en: 'Branding' },
    location: { es: 'Venezuela', en: 'Venezuela' },
    periodLabel: { es: 'Identidad', en: 'Identity' },
    role: {
      es: 'Ilustración de Marca, Logo & Redes Sociales',
      en: 'Brand Illustration, Logo & Social Assets',
    },
    summary: {
      es: 'Logotipo ilustrado y piezas para redes sociales de esta arepera, con una estética desenfadada, cálida y reconocible a primera vista.',
      en: 'Illustrated mascot logo and social media assets for an arepa eatery, crafted with a playful, warm, and instantly recognizable visual character.',
    },
    deliverables: [
      {
        es: 'Ilustración original de personaje y logotipo emblema',
        en: 'Custom character illustration and badge logo',
      },
      {
        es: 'Piezas promocionales y gráficas para redes sociales',
        en: 'Promotional social media visuals and brand graphics',
      },
    ],
    image: '/assets/cochiporki.jpg',
    imageAlt: {
      es: 'Identidad de marca de Arepas Cochiporki',
      en: 'Arepas Cochiporki brand identity',
    },
    format: 'square',
    imagePresentation: 'cover-center',
  },
  {
    id: 'german-bartender',
    index: '10',
    title: 'Germán Bartender',
    client: {
      es: 'Germán Bartender — Marca Personal',
      en: 'Germán Bartender — Personal Brand',
    },
    category: 'branding',
    categoryLabel: { es: 'Branding', en: 'Branding' },
    location: { es: 'Venezuela', en: 'Venezuela' },
    periodLabel: { es: 'Identidad', en: 'Identity' },
    role: {
      es: 'Diseño de Logotipo Personal',
      en: 'Personal Logo Design',
    },
    summary: {
      es: 'Diseño de logotipo personal para un bartender profesional, integrando sus iniciales y la silueta de una coctelera en un monograma limpio y versátil sobre fondos oscuros.',
      en: 'Personal logo mark for a professional bartender, combining initials and a cocktail shaker silhouette into a crisp, versatile monogram tailored for dark surfaces.',
    },
    deliverables: [
      {
        es: 'Monograma vectorial e isotipo de marca personal',
        en: 'Vector monogram and personal brand mark',
      },
      {
        es: 'Versiones en negativo para indumentaria, eventos y redes',
        en: 'Negative variants for apparel, events, and social channels',
      },
    ],
    image: '/assets/germanbartender.png',
    imageAlt: {
      es: 'Logo de Germán Bartender',
      en: 'Germán Bartender logo',
    },
    format: 'square',
    imagePresentation: 'contain-dark',
  },
  {
    id: 'dona-arepa',
    index: '11',
    title: 'Doña Arepa',
    client: {
      es: 'Doña Arepa — Gastronomía Venezolana',
      en: 'Doña Arepa — Venezuelan Food Brand',
    },
    category: 'grafico',
    categoryLabel: { es: 'Diseño gráfico', en: 'Graphic Design' },
    location: { es: 'Argentina', en: 'Argentina' },
    periodLabel: { es: 'Redes Sociales', en: 'Social Media' },
    role: {
      es: 'Diseño Gráfico & Campañas para Redes',
      en: 'Graphic Design & Social Campaigns',
    },
    summary: {
      es: 'Serie de piezas gráficas para redes sociales de este emprendimiento de comida venezolana en Argentina, con foco en apetito visual y ofertas directas.',
      en: 'Social media visual series for a Venezuelan food venture in Argentina, combining appetizing product framing with clear promotional calls to action.',
    },
    deliverables: [
      {
        es: 'Piezas de feed y promos para Instagram y Facebook',
        en: 'Feed creatives and promotional graphics for Instagram & Facebook',
      },
      {
        es: 'Coherencia cromática y tipográfica de marca',
        en: 'Consistent brand color and typographic system',
      },
    ],
    image: '/assets/donaarepa.jpg',
    imageAlt: {
      es: 'Pieza gráfica de Doña Arepa',
      en: 'Doña Arepa graphic asset',
    },
    format: 'square',
    imagePresentation: 'cover-center',
  },
  {
    id: 'cicco-dental',
    index: '12',
    title: 'Cicco Dental Service',
    client: {
      es: 'Cicco Dental Service — Clínica Odontológica',
      en: 'Cicco Dental Service — Dental Clinic',
    },
    category: 'grafico',
    categoryLabel: { es: 'Diseño gráfico', en: 'Graphic Design' },
    location: { es: 'Venezuela', en: 'Venezuela' },
    periodLabel: { es: 'Redes Sociales', en: 'Social Media' },
    role: {
      es: 'Comunicación Visual & Publicaciones Educativas',
      en: 'Visual Communication & Educational Posts',
    },
    summary: {
      es: 'Serie de publicaciones educativas y de prevención para redes sociales de una clínica odontológica, priorizando claridad informativa y cercanía con pacientes.',
      en: 'Educational and preventive social media post series for a dental clinic, prioritizing clean visual hierarchy and approachable patient communication.',
    },
    deliverables: [
      {
        es: 'Plantillas editoriales para contenido educativo de salud dental',
        en: 'Editorial templates for patient-facing dental education',
      },
      {
        es: 'Sistema limpio de iconografía y jerarquía tipográfica',
        en: 'Clean iconography and typographic hierarchy system',
      },
    ],
    image: '/assets/cicco.jpg',
    imageAlt: {
      es: 'Piezas de redes sociales de Cicco Dental Service',
      en: 'Cicco Dental Service social media creatives',
    },
    format: 'square',
    imagePresentation: 'cover-center',
  },
  {
    id: 'abge',
    index: '13',
    title: 'ABGE Brasil',
    client: {
      es: 'Associação Brasileira de Geologia de Engenharia e Ambiental',
      en: 'Brazilian Association of Engineering & Environmental Geology (ABGE)',
    },
    category: 'web',
    categoryLabel: { es: 'Desarrollo web', en: 'Web Development' },
    location: { es: 'Brasil · TECH4Web', en: 'Brazil · TECH4Web' },
    periodLabel: { es: 'Archivo 2018', en: 'Archive 2018' },
    role: {
      es: 'Desarrollo Web Corporativo & Tienda Online',
      en: 'Corporate Web Development & Online Store',
    },
    summary: {
      es: 'Portal institucional y tienda editorial desarrollado junto a TECH4Web para la asociación brasileña de geología de ingeniería, integrando difusión del congreso nacional (CBGE), noticias y venta online de publicaciones técnicas.',
      en: 'Institutional portal and technical bookstore built with TECH4Web for Brazil’s engineering geology association, integrating national congress coverage (CBGE), membership onboarding, and online book sales.',
    },
    deliverables: [
      {
        es: 'Portal institucional con agenda de congresos y captación de asociados',
        en: 'Institutional portal with congress agenda and member onboarding',
      },
      {
        es: 'Tienda online de publicaciones técnicas (Loja da ABGE)',
        en: 'Technical publications e-commerce store (Loja da ABGE)',
      },
      {
        es: 'Arquitectura de información para gran volumen de contenido técnico',
        en: 'Information architecture for dense technical content',
      },
    ],
    image: '/assets/abge.jpg',
    imageAlt: {
      es: 'Vista de escritorio del portal institucional y tienda de ABGE Brasil',
      en: 'Desktop view of ABGE Brasil institutional portal and store',
    },
    format: 'web',
    imagePresentation: 'cover-top',
    externalUrl: 'https://web.archive.org/web/20180506081400/http://www.abge.org.br/site',
    externalLabel: {
      es: 'Ver versión original (Internet Archive 2018)',
      en: 'View original build (Internet Archive 2018)',
    },
    externalBadge: 'Archive 2018',
    externalKind: 'archive',
    externalNote: {
      es: 'Versión original diseñada y desarrollada por mí en TECH4Web, preservada en Internet Archive (el sitio actual fue rediseñado posteriormente).',
      en: 'Original version built by me at TECH4Web, preserved on Internet Archive (the live site was later redesigned).',
    },
  },
  {
    id: 'shopping-aloserralheiro',
    index: '14',
    title: 'Shopping Aloserralheiro',
    client: {
      es: 'Aloserralheiro — Marketplace de Herrería y Aluminio',
      en: 'Aloserralheiro — Metalwork & Aluminum Marketplace',
    },
    category: 'web',
    categoryLabel: { es: 'Desarrollo web', en: 'Web Development' },
    location: { es: 'Brasil · TECH4Web', en: 'Brazil · TECH4Web' },
    periodLabel: { es: 'Archivo 2018', en: 'Archive 2018' },
    role: {
      es: 'Desarrollo Web E-Commerce Multi-Tienda',
      en: 'Multi-Vendor E-Commerce Development',
    },
    summary: {
      es: 'Plataforma e-commerce multi-tienda orientada al sector de herrería y aluminio en Brasil, estructurada con navegación por filtros técnicos (tipología, rango de precio, marcas, medidas y líneas de producto).',
      en: 'Multi-vendor e-commerce platform built for Brazil’s aluminum and metalwork sector, structured around technical faceted filtering by typology, price range, brand, measurement, and product line.',
    },
    deliverables: [
      {
        es: 'Interfaz e-commerce multi-tienda orientada a compra B2B y minorista',
        en: 'Multi-vendor storefront UI for B2B and retail buyers',
      },
      {
        es: 'Barra lateral de filtros técnicos por tipología, precio, marca y medida',
        en: 'Faceted technical filter sidebar by typology, price, brand & sizing',
      },
      {
        es: 'Grilla de catálogo clara con fichas de SKU y productos destacados',
        en: 'Clean SKU catalog grid with featured product highlights',
      },
    ],
    image: '/assets/aloserralheiro.jpg',
    imageAlt: {
      es: 'Catálogo multi-tienda y filtros técnicos de Shopping Aloserralheiro',
      en: 'Multi-vendor catalog and technical filters for Shopping Aloserralheiro',
    },
    format: 'web',
    imagePresentation: 'cover-top',
    externalUrl: 'https://web.archive.org/web/20180109001105/https://aloserralheiro.com.br/',
    externalLabel: {
      es: 'Ver versión original (Internet Archive 2018)',
      en: 'View original build (Internet Archive 2018)',
    },
    externalBadge: 'Archive 2018',
    externalKind: 'archive',
    externalNote: {
      es: 'Captura histórica de la tienda original desarrollada por mí en TECH4Web, conservada en Internet Archive.',
      en: 'Historical snapshot of the original store built by me at TECH4Web, archived on Internet Archive.',
    },
  },
];

export const METRICS: { value: Localized; label: Localized }[] = [
  {
    value: { es: '15+ años', en: '15+ yrs' },
    label: {
      es: 'Trayectoria en diseño, web y operación digital (2010–Hoy)',
      en: 'Track record across design, web, and digital ops (2010–Present)',
    },
  },
  {
    value: { es: '5 países', en: '5 countries' },
    label: {
      es: 'Clientes y equipos en Argentina, Brasil, Chile, Colombia y Venezuela',
      en: 'Clients and remote teams in Argentina, Brazil, Chile, Colombia & Venezuela',
    },
  },
  {
    value: { es: '2020–Hoy', en: '2020–Now' },
    label: {
      es: 'Operación comercial remota en inglés y CRM en sym.team',
      en: 'Remote English commercial operations & CRM at sym.team',
    },
  },
  {
    value: { es: '2 idiomas', en: '2 languages' },
    label: {
      es: 'Español nativo · Inglés escrito/técnico (95% diario)',
      en: 'Native Spanish · Fluent written/technical English',
    },
  },
];

export interface ExperienceItem {
  id: string;
  period: Localized;
  role: Localized;
  organization: string;
  location: Localized;
  summary: Localized;
  highlights: Localized[];
}

export const EXPERIENCE: ExperienceItem[] = [
  {
    id: 'sym-team',
    period: { es: 'Oct. 2020 – Presente', en: 'Oct 2020 – Present' },
    role: {
      es: 'Especialista en Ventas Digitales, Copywriting & Operaciones CRM',
      en: 'Digital Sales, Copywriting & CRM Operations Specialist',
    },
    organization: 'sym.team',
    location: { es: 'Colombia · Remoto', en: 'Colombia · Remote' },
    summary: {
      es: 'Operación comercial diaria en entorno digital internacional con comunicación escrita 95% en inglés, orientada a conversión, retención de cuentas, guiones comerciales y gestión operativa en Infloww CRM.',
      en: 'Daily remote commercial operations in an international digital environment with 95% written English communication, focused on conversion, account retention, sales scripts, and Infloww CRM workflows.',
    },
    highlights: [
      {
        es: 'Dominio completo de Infloww CRM para seguimiento operativo, organización de cuentas y flujos comerciales.',
        en: 'Full command of Infloww CRM for operational tracking, account management, and sales workflows.',
      },
      {
        es: 'Redacción y optimización de guiones de venta y mensajería enfocados en retención y cierre.',
        en: 'Creation and optimization of sales scripts and chat messaging built for retention and closing.',
      },
      {
        es: 'Trabajo remoto continuo en inglés escrito con equipos distribuidos de alto ritmo.',
        en: 'Continuous remote collaboration in written English with fast-paced distributed teams.',
      },
    ],
  },
  {
    id: 'qwerty',
    period: { es: '2010 – Presente', en: '2010 – Present' },
    role: {
      es: 'Fundador, Diseñador Gráfico & Desarrollador Web Independiente',
      en: 'Founder, Independent Graphic Designer & Web Developer',
    },
    organization: 'Qwerty · Estudio Digital',
    location: {
      es: 'Argentina, Venezuela y Chile · Remoto',
      en: 'Argentina, Venezuela & Chile · Remote',
    },
    summary: {
      es: 'Dirección y ejecución integral de sistemas gráficos, campañas para redes sociales, sitios web corporativos e identidades de marca para empresas industriales, estudios profesionales, hospitalidad y gastronomía.',
      en: 'End-to-end visual direction, social media campaigns, corporate websites, and brand identities for industrial firms, legal practices, hospitality, and food businesses.',
    },
    highlights: [
      {
        es: 'Campañas recientes en Bahía Blanca, Argentina: sistema visual y piezas comerciales para Grupo MATJER (pintura industrial y civil) y Ezequiel Cortés (estudio jurídico laboral).',
        en: 'Recent campaigns in Bahía Blanca, Argentina: visual systems and commercial assets for Grupo MATJER (industrial & architectural painting) and Ezequiel Cortés (labor law practice).',
      },
      {
        es: 'Desarrollo de sitios corporativos y marcas como Sound of Muzak, ION FIT, Hotel Los Bordones, Piña Bistro (Buenos Aires), Cicco Dental Services, Ferrecumaná, Arepas Cochiporki y Empanadinsky (Chile).',
        en: 'Websites and brand systems for Sound of Muzak, ION FIT, Hotel Los Bordones, Piña Bistro (Buenos Aires), Cicco Dental Services, Ferrecumaná, Arepas Cochiporki, and Empanadinsky (Chile).',
      },
    ],
  },
  {
    id: 'tech4web',
    period: { es: '2016 – 2019', en: '2016 – 2019' },
    role: {
      es: 'Desarrollador Web & Diseñador Gráfico',
      en: 'Web Developer & Graphic Designer',
    },
    organization: 'TECH4Web',
    location: { es: 'Brasil · Remoto', en: 'Brazil · Remote' },
    summary: {
      es: 'Desarrollo de sitios web corporativos, tiendas online B2B/B2C y piezas gráficas digitales para asociaciones y fabricantes del mercado brasileño.',
      en: 'Built corporate websites, B2B/B2C online stores, and digital graphic assets for associations and industrial manufacturers in Brazil.',
    },
    highlights: [
      {
        es: 'Arquitectura y desarrollo de plataformas e-commerce y catálogos técnicos (ABGE Brasil, Shopping Aloserralheiro, RIMALE Brasil) verificables en Internet Archive.',
        en: 'Architected and built e-commerce platforms and technical catalogs (ABGE Brasil, Shopping Aloserralheiro, RIMALE Brasil), verified via Internet Archive.',
      },
      {
        es: 'Estandarización visual y soporte de diseño continuo para cuentas corporativas.',
        en: 'Visual standardization and ongoing design support for recurring corporate clients.',
      },
    ],
  },
];

export const EDUCATION = [
  {
    period: '2005 – 2010',
    degree: {
      es: 'Estudios Universitarios en Informática',
      en: 'University Studies in Computer Science',
    },
    institution: 'IUT de Cumaná',
  },
] as const;

export const SKILL_GROUPS: { id: string; num: string; title: Localized; items: Localized[] }[] = [
  {
    id: 'design',
    num: '01',
    title: { es: 'Diseño Gráfico & UI', en: 'Graphic Design & UI' },
    items: [
      { es: 'Adobe Illustrator y Adobe Photoshop', en: 'Adobe Illustrator & Adobe Photoshop' },
      { es: 'Figma — interfaces, sistemas y prototipos', en: 'Figma — interfaces, systems & prototypes' },
      { es: 'Campañas visuales y dirección de redes sociales', en: 'Visual campaigns & social media art direction' },
      { es: 'Logotipos, identidad visual y piezas comerciales', en: 'Logos, brand identity & commercial collateral' },
    ],
  },
  {
    id: 'web',
    num: '02',
    title: { es: 'Desarrollo Web & E-Commerce', en: 'Web Development & E-Commerce' },
    items: [
      { es: 'WordPress, sitios corporativos y tiendas online', en: 'WordPress, corporate sites & online stores' },
      { es: 'Catálogos B2B y plataformas multi-tienda', en: 'B2B catalogs & multi-vendor platforms' },
      { es: 'Diseño responsivo (móvil, tablet y escritorio)', en: 'Responsive layouts (mobile, tablet & desktop)' },
      { es: 'React, Vite, HTML / CSS y optimización visual', en: 'React, Vite, HTML / CSS & conversion-focused UI' },
    ],
  },
  {
    id: 'ops',
    num: '03',
    title: { es: 'CRM, Ventas Digitales & IA', en: 'CRM, Digital Sales & AI' },
    items: [
      { es: 'Infloww CRM — dominio completo', en: 'Infloww CRM — full operational mastery' },
      { es: 'Copywriting comercial y ventas digitales por chat', en: 'Conversion copywriting & chat-based digital sales' },
      { es: 'Ingeniería de prompts e integración de IA', en: 'Prompt engineering & AI workflow integration' },
      { es: 'Automatización y documentación operativa', en: 'Workflow automation & operational documentation' },
    ],
  },
];

export const LANGUAGES: { name: Localized; detail: Localized }[] = [
  {
    name: { es: 'Español', en: 'Spanish' },
    detail: { es: 'Nativo', en: 'Native' },
  },
  {
    name: { es: 'Inglés', en: 'English' },
    detail: {
      es: 'Escrito fluido (operación comercial diaria 95% en inglés) e inglés técnico sólido',
      en: 'Fluent written (95% daily commercial operations) & strong technical English',
    },
  },
];

export const ADDITIONAL_CLIENTS = [
  'Cicco Dental Services',
  'Ferrecumaná',
  'Arepas Cochiporki',
  'Empanadinsky (Chile)',
  'Doña Arepa (Argentina)',
  'VenezuelaMedicapp',
  'Mercadito Express Cumaná',
  'Lollipop Design',
  'Creme Caramel',
  'Willians Graziani Fotografía',
  'Manuco C.A.',
] as const;

export const PROFILE = {
  name: 'Gian Spinali',
  location: {
    es: 'Cumaná, Venezuela · Trabajo Remoto',
    en: 'Cumaná, Venezuela · Remote Worldwide',
  },
  status: {
    es: 'Disponible · Remoto',
    en: 'Available · Remote',
  },
  headlineLead: {
    es: 'Diseño web, identidad visual y operaciones digitales',
    en: 'Web design, brand identity, and digital operations',
  },
  headlineEditorial: {
    es: '— 15+ años colaborando en remoto con marcas en Latinoamérica y el mundo.',
    en: '— 15+ years collaborating remotely with brands across Latin America and worldwide.',
  },
  infoEyebrow: {
    es: 'DISEÑO WEB · BRANDING · OPERACIONES DIGITALES',
    en: 'WEB DESIGN · BRANDING · DIGITAL OPERATIONS',
  },
  infoTitleLead: {
    es: 'Diseño web, identidad visual y operaciones digitales',
    en: 'Web design, visual identity, and digital operations',
  },
  infoTitleItalic: {
    es: 'con enfoque comercial.',
    en: 'with a commercial focus.',
  },
  summary: {
    es: 'Más de una década creando sitios web corporativos, tiendas online e identidades visuales para clientes en Argentina, Brasil, Chile y Venezuela, combinada con operación comercial remota diaria en inglés, copywriting de conversión, Infloww CRM e integración de herramientas de IA.',
    en: 'Over a decade building corporate websites, e-commerce stores, and brand visual systems for clients across Argentina, Brazil, Chile, and Venezuela — combined with daily remote commercial operations in English, conversion copywriting, Infloww CRM, and AI workflow tools.',
  },
  email: 'gianspinali86@gmail.com',
  phoneDisplay: '+58 412 249 6225',
  phoneRaw: '584122496225',
} as const;

export const UI = {
  nav: {
    work: { es: 'Obra', en: 'Work' },
    index: { es: 'Índice', en: 'Index' },
    about: { es: 'Info & Contacto', en: 'Info & Contact' },
    contactCta: { es: 'Hablemos', en: 'Get in touch' },
    cvDisabledTitle: {
      es: 'CV en actualización — próximamente',
      en: 'CV being updated — coming soon',
    },
    cvSoon: { es: 'CV — Próximamente', en: 'CV — Coming soon' },
  },
  filters: {
    all: { es: 'Todos', en: 'All' },
    web: { es: 'Web', en: 'Web' },
    branding: { es: 'Branding', en: 'Branding' },
    grafico: { es: 'Gráfico', en: 'Graphic' },
  },
  gallery: {
    inspect: { es: 'Ver caso', en: 'Inspect' },
    hint: { es: 'Rueda o arrastra →', en: 'Scroll or drag →' },
    viewIndex: { es: 'Ver índice', en: 'View index' },
    prev: { es: 'Proyecto anterior', en: 'Previous project' },
    next: { es: 'Proyecto siguiente', en: 'Next project' },
    nextStepEyebrow: { es: 'SIGUIENTE PASO', en: 'NEXT STEP' },
    nextStepTitle: {
      es: '¿Tienes un proyecto o rol remoto en mente?',
      en: 'Have a project or remote role in mind?',
    },
    nextStepBody: {
      es: 'Disponible para equipos remotos (operaciones digitales, CRM, IA, automatizaciones, diseño o web) y proyectos puntuales de identidad visual, campañas o desarrollo web.',
      en: 'Available for remote teams (digital operations, CRM, AI, automation, design, or web) and select projects in brand identity, campaigns, or web development.',
    },
    nextStepCta: {
      es: 'Ver Info, Trayectoria y Contacto',
      en: 'View Info, Experience & Contact',
    },
  },
  index: {
    heading: { es: 'Índice de proyectos', en: 'Project index' },
    colMeta: { es: 'Disciplina · Ubicación', en: 'Discipline · Location' },
  },
  modal: {
    client: { es: 'Cliente', en: 'Client' },
    role: { es: 'Rol desempeñado', en: 'Role' },
    overview: { es: 'Resumen', en: 'Overview' },
    deliverables: { es: 'Entregables', en: 'Deliverables' },
    close: { es: 'Cerrar vista', en: 'Close modal' },
    liveSiteChip: { es: 'Sitio en vivo', en: 'Live site' },
    liveRedesignedChip: { es: 'Sitio actual', en: 'Live domain' },
    keyboardHint: {
      es: 'Usa las flechas ← → para recorrer el portafolio o Esc para cerrar.',
      en: 'Use ← → arrow keys to browse projects or Esc to close.',
    },
  },
  about: {
    expEyebrow: { es: '02 / TRAYECTORIA', en: '02 / EXPERIENCE' },
    expTitle: {
      es: 'Continuidad remota entre diseño, web y operación comercial',
      en: 'Remote continuity across design, web, and commercial operations',
    },
    expSub: {
      es: 'Más de una década colaborando a distancia con agencias, marcas y equipos en Colombia, Brasil, Argentina, Chile y Venezuela.',
      en: 'Over a decade collaborating remotely with agencies, founders, and distributed teams across Colombia, Brazil, Argentina, Chile, and Venezuela.',
    },
    education: { es: 'Formación académica', en: 'Education' },
    additionalClients: {
      es: 'Otros clientes y colaboraciones',
      en: 'Additional clients & collaborations',
    },
    languagesTitle: { es: 'Idiomas', en: 'Languages' },
    languagesSub: {
      es: 'Comunicación comercial diaria en inglés escrito y documentación técnica.',
      en: 'Daily commercial operations in written English plus technical documentation.',
    },
    contactEyebrow: { es: '04 / CONTACTO & DOSSIER', en: '04 / CONTACT & DOSSIER' },
    contactSub: {
      es: 'Disponible para sumarme a equipos remotos (operaciones digitales, CRM, IA, automatizaciones, diseño o web) y para proyectos puntuales de identidad visual, campañas o desarrollo web.',
      en: 'Available for remote roles (digital operations, CRM, AI, automation, design, or web) and select freelance engagements in brand identity, campaigns, or web development.',
    },
    emailLabel: { es: 'Correo electrónico', en: 'Email address' },
    phoneLabel: { es: 'Teléfono / WhatsApp', en: 'Phone / WhatsApp' },
    locationLabel: { es: 'Ubicación y modalidad', en: 'Location & availability' },
    emailBtn: { es: 'Enviar correo', en: 'Send email' },
    whatsappBtn: { es: 'WhatsApp', en: 'WhatsApp' },
    copy: { es: 'Copiar', en: 'Copy' },
    copied: { es: 'Copiado', en: 'Copied' },
    backToGallery: { es: '← Volver a la galería', en: '← Back to gallery' },
    footerCredit: {
      es: '© 2026 Gian Spinali · Qwerty · Estudio Digital',
      en: '© 2026 Gian Spinali · Qwerty · Digital Studio',
    },
  },
} as const;
