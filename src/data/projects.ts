export type ProjectCategory = 'web' | 'branding' | 'grafico';

export type PlateFormat = 'web' | 'square' | 'portrait';

export interface Project {
  id: string;
  index: string;
  title: string;
  category: ProjectCategory;
  categoryLabel: string;
  location: string;
  description: string;
  image: string;
  imageAlt: string;
  format: PlateFormat;
  /** How the artwork should be framed inside the uniform-height plate */
  imagePresentation: 'cover-top' | 'cover-center' | 'contain-light' | 'contain-dark';
  externalUrl?: string;
  externalLabel?: string;
  externalBadge?: string;
}

export const PROJECTS: Project[] = [
  {
    id: 'sound-of-muzak',
    index: '01',
    title: 'Sound of Muzak',
    category: 'web',
    categoryLabel: 'Desarrollo web',
    location: 'Proyecto personal',
    description:
      'Archivo musical mensual y curaduría editorial: discos elegidos a mano cada mes contra la música de fondo.',
    image: '/assets/muzak.png',
    imageAlt: 'Interfaz web de Sound of Muzak — Archivo musical mensual',
    format: 'web',
    imagePresentation: 'cover-top',
    externalUrl: 'https://muzak.gianspinali.com/',
    externalLabel: 'Visitar Sound of Muzak',
    externalBadge: 'Live',
  },
  {
    id: 'grupo-matjer',
    index: '02',
    title: 'Grupo MATJER',
    category: 'branding',
    categoryLabel: 'Branding',
    location: 'Bahía Blanca, AR',
    description:
      'Dirección visual y campaña comercial B2B para protección anticorrosiva y estructuras metálicas.',
    image: '/assets/matjer-1.jpg',
    imageAlt: 'Campaña Grupo MATJER: Protegé tus estructuras de la corrosión',
    format: 'portrait',
    imagePresentation: 'cover-center',
  },
  {
    id: 'ezequiel-cortes',
    index: '03',
    title: 'Ezequiel Cortés',
    category: 'branding',
    categoryLabel: 'Branding',
    location: 'Bahía Blanca, AR',
    description:
      'Identidad visual editorial y sistema de contenido jurídico para redes sociales.',
    image: '/assets/ezequiel-1.jpg',
    imageAlt: 'Portada de carrusel para Ezequiel Cortés: ¿Vas a iniciar un reclamo laboral?',
    format: 'portrait',
    imagePresentation: 'cover-center',
  },
  {
    id: 'hotel-los-bordones',
    index: '04',
    title: 'Hotel Los Bordones',
    category: 'web',
    categoryLabel: 'Desarrollo web',
    location: 'Cumaná, VE',
    description:
      'Sitio web corporativo para el hotel, con secciones de habitaciones, servicios e instalaciones frente a la playa.',
    image: '/assets/hotellosbordones.png',
    imageAlt: 'Sitio web del Hotel Los Bordones',
    format: 'web',
    imagePresentation: 'cover-top',
    externalUrl: 'https://hotellosbordones.com.ve/',
    externalLabel: 'Ver sitio actual (con rediseño posterior)',
    externalBadge: 'Live',
  },
  {
    id: 'rimale',
    index: '05',
    title: 'Rimale',
    category: 'web',
    categoryLabel: 'Desarrollo web',
    location: 'Brasil',
    description:
      'Tienda online para Rimale, fabricante brasileña de componentes para esquadrías, con catálogo de productos.',
    image: '/assets/rimale.png',
    imageAlt: 'Tienda online de Rimale',
    format: 'web',
    imagePresentation: 'cover-top',
    externalUrl: 'https://web.archive.org/web/20181231042124/http://rimale.ind.br/site/',
    externalLabel: 'Ver captura de archivo (2018)',
    externalBadge: 'Archive 2018',
  },
  {
    id: 'ion-fit',
    index: '06',
    title: 'Ion Fit',
    category: 'web',
    categoryLabel: 'Desarrollo web',
    location: 'Cumaná, VE',
    description:
      'Web para un centro de acondicionamiento físico: planes, instructores y disciplinas del gimnasio.',
    image: '/assets/ionfit.jpg',
    imageAlt: 'Sitio web de Ion Fit',
    format: 'web',
    imagePresentation: 'cover-top',
  },
  {
    id: 'ferrecumana',
    index: '07',
    title: 'Ferrecumaná',
    category: 'branding',
    categoryLabel: 'Branding',
    location: 'Cumaná, VE',
    description:
      'Diseño de logo e identidad para redes sociales de esta ferretería con tienda online.',
    image: '/assets/ferrecumana.png',
    imageAlt: 'Identidad de marca de Ferrecumaná',
    format: 'square',
    imagePresentation: 'contain-light',
  },
  {
    id: 'arepas-cochiporki',
    index: '08',
    title: 'Arepas Cochiporki',
    category: 'branding',
    categoryLabel: 'Branding',
    location: 'Venezuela',
    description:
      'Logo y piezas para redes sociales de esta arepera, con un estilo ilustrado y desenfadado.',
    image: '/assets/cochiporki.jpg',
    imageAlt: 'Identidad de marca de Arepas Cochiporki',
    format: 'square',
    imagePresentation: 'cover-center',
  },
  {
    id: 'german-bartender',
    index: '09',
    title: 'Germán Bartender',
    category: 'branding',
    categoryLabel: 'Branding',
    location: 'Venezuela',
    description:
      'Diseño de logo personal para un bartender profesional, combinando iniciales y coctelera.',
    image: '/assets/germanbartender.png',
    imageAlt: 'Logo de Germán Bartender',
    format: 'square',
    imagePresentation: 'contain-dark',
  },
  {
    id: 'dona-arepa',
    index: '10',
    title: 'Doña Arepa',
    category: 'grafico',
    categoryLabel: 'Diseño gráfico',
    location: 'Argentina',
    description:
      'Piezas para redes sociales de este emprendimiento de comida venezolana en Argentina.',
    image: '/assets/donaarepa.jpg',
    imageAlt: 'Identidad de marca de Doña Arepa',
    format: 'square',
    imagePresentation: 'cover-center',
  },
  {
    id: 'cicco-dental',
    index: '11',
    title: 'Cicco Dental Service',
    category: 'grafico',
    categoryLabel: 'Diseño gráfico',
    location: 'Venezuela',
    description:
      'Serie de publicaciones educativas para redes sociales de una clínica odontológica.',
    image: '/assets/cicco.jpg',
    imageAlt: 'Piezas de redes sociales de Cicco Dental Service',
    format: 'square',
    imagePresentation: 'cover-center',
  },
  {
    id: 'abge',
    index: '12',
    title: 'ABGE',
    category: 'web',
    categoryLabel: 'Desarrollo web',
    location: 'Brasil',
    description:
      'Sitio web corporativo y tienda online para la Asociación Brasileña de Geología de Ingeniería y Ambiental.',
    image: '/assets/abge.jpg',
    imageAlt: 'Sitio web de ABGE Brasil',
    format: 'web',
    imagePresentation: 'cover-top',
    externalUrl: 'https://web.archive.org/web/20180506081400/http://www.abge.org.br/site',
    externalLabel: 'Ver captura de archivo (2018)',
    externalBadge: 'Archive 2018',
  },
  {
    id: 'shopping-aloserralheiro',
    index: '13',
    title: 'Shopping Aloserralheiro',
    category: 'web',
    categoryLabel: 'Desarrollo web',
    location: 'Brasil',
    description:
      'Tienda online multi-marca para la empresa brasileña Aloserralheiro.',
    image: '/assets/aloserralheiro.jpg',
    imageAlt: 'Tienda online de Shopping Aloserralheiro',
    format: 'web',
    imagePresentation: 'cover-top',
    externalUrl: 'https://web.archive.org/web/20180109001105/https://aloserralheiro.com.br/',
    externalLabel: 'Ver captura de archivo (2018)',
    externalBadge: 'Archive 2018',
  },
];

export const SKILLS = [
  { area: 'Diseño gráfico', detail: 'Illustrator, Photoshop' },
  { area: 'Desarrollo web', detail: 'Dreamweaver, HTML/CSS' },
  { area: 'Motion', detail: 'After Effects' },
  { area: 'Idiomas', detail: 'Español, inglés, italiano' },
] as const;

export const PROFILE = {
  name: 'Gian Spinali',
  location: 'Cumaná, Venezuela',
  status: 'Disponible · Remoto',
  period: 'Proyectos seleccionados · 2010–2027',
  headlineLead: 'Diseño gráfico y desarrollo web',
  headlineEditorial:
    '— diez años armando marcas, tiendas online y sitios corporativos en Venezuela, Brasil, Argentina y Chile.',
  aboutParagraphs: [
    'Soy diseñador y desarrollador web, formado en el Instituto Universitario de Tecnología de Cumaná (IUTC) en la especialidad de Informática. Entre 2010 y 2020 trabajé de forma freelance y como parte del equipo de TECH4Web, una agencia brasileña, diseñando identidades de marca y desarrollando sitios web y tiendas online para clientes en Venezuela, Brasil, Argentina y Chile.',
    'Me interesa tanto la parte visual (branding, piezas para redes) como la técnica (maquetado y desarrollo de sitios). Actualmente busco sumar proyectos nuevos — si tenés algo en mente, escribime.',
  ],
  email: 'gianspinali86@gmail.com',
  cvPath: '/cv.pdf',
} as const;
