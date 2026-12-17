export type Lang = 'es' | 'en';
export type Text = Record<Lang, string>;

export interface Photo {
  /** File inside public/projects. */
  file: string;
  caption: Text;
}

export interface Project {
  id: string;
  name: string;
  bg: string;
  ink: string;
  description: Text;
  stack: string;
  inProgress?: boolean;
  url?: string;
  photos?: Photo[];
}

export interface System {
  id: string;
  name: string;
  description: Text;
  /** What Patricio did on it. */
  work: Text;
  stack: string;
}

export interface Job {
  role: Text;
  company: string;
  dates: Text;
  points: Text[];
  stack: string;
}

export const email = 'pazpatricio028@gmail.com';
export const linkedin = 'https://www.linkedin.com/in/patricio-paz-344507270/';
export const whatsapp = 'https://wa.me/5493875018511';
export const cv: Text = { es: 'Patricio-Paz-CV-ES.pdf', en: 'Patricio-Paz-CV-EN.pdf' };

export const ui = {
  navProjects: { es: 'Proyectos', en: 'Projects' },
  navExperience: { es: 'Experiencia', en: 'Experience' },
  navContact: { es: 'Contacto', en: 'Contact' },
  summary: {
    es: 'Más de 5 años construyendo aplicaciones web y móviles con Angular, React, React Native, NestJS y .NET. Trabajo el producto completo: planificación, base de datos, API, interfaz y puesta en producción.',
    en: '5+ years building web and mobile applications with Angular, React, React Native, NestJS and .NET. I work on the whole product: planning, database, API, interface and production deployment.',
  },
  place: { es: 'Salta, Argentina. Inglés C1.', en: 'Salta, Argentina. English C1.' },
  write: { es: 'Escribirme', en: 'Email me' },
  downloadCv: { es: 'Descargar CV', en: 'Download CV' },
  projects: { es: 'Proyectos freelance', en: 'Freelance projects' },
  inProgress: { es: 'En proceso', en: 'In progress' },
  photos: { es: 'Fotos', en: 'Photos' },
  previous: { es: 'Anterior', en: 'Previous' },
  next: { es: 'Siguiente', en: 'Next' },
  close: { es: 'Cerrar', en: 'Close' },
  newTab: { es: '(se abre en otra pestaña)', en: '(opens in a new tab)' },
  systems: { es: 'Sistemas para empresas', en: 'Enterprise systems' },
  experience: { es: 'Experiencia', en: 'Experience' },
  skills: { es: 'Con qué trabajo', en: 'What I work with' },
  contact: {
    es: '¿Tenés un proyecto o un puesto abierto?',
    en: 'Have a project or an open role?',
  },
} satisfies Record<string, Text>;

export const projects: Project[] = [
  {
    id: 'carniapp',
    photos: [
      {
        file: 'carniapp-1.webp',
        caption: {
          es: 'Ingreso de una media res: según el peso y el sexo, calcula cuánto rinde cada corte',
          en: 'Receiving a half carcass: weight and sex determine the expected yield of each cut',
        },
      },
      {
        file: 'carniapp-2.webp',
        caption: {
          es: 'Planilla diaria con gastos, compras y boletas pendientes',
          en: 'Daily sheet with expenses, purchases and pending bills',
        },
      },
      {
        file: 'carniapp-3.webp',
        caption: {
          es: 'Panel con ventas, kilos, ingresos y stock',
          en: 'Dashboard with sales, kilos, income and stock',
        },
      },
    ],
    name: 'CarniApp',
    bg: '#b3202a',
    ink: '#fff1ee',
    stack: 'Angular, NestJS, PostgreSQL',
    inProgress: true,
    description: {
      es: 'Gestión completa para carnicerías: stock, clientes y finanzas en un mismo sistema. Estima cuántos kilos va a rendir cada media res, predice precios y proyecta el stock probable con distintos algoritmos.',
      en: 'Complete management for butcher shops: stock, customers and finances in one system. It estimates how many kilos each half carcass will yield, predicts prices and projects likely stock using several algorithms.',
    },
  },
  {
    id: 'tutalleronline',
    photos: [
      {
        file: 'tutalleronline-1.webp',
        caption: {
          es: 'Nuevo presupuesto, con repuestos, mano de obra y ganancia estimada',
          en: 'New quote, with parts, labour and estimated profit',
        },
      },
      {
        file: 'tutalleronline-2.webp',
        caption: {
          es: 'Listado de presupuestos por número, patente o cliente',
          en: 'Quotes listed by number, licence plate or customer',
        },
      },
      {
        file: 'tutalleronline-3.webp',
        caption: {
          es: 'Configuración del taller, con logo, IVA y numeración',
          en: 'Workshop settings, with logo, tax and numbering',
        },
      },
    ],
    name: 'TuTallerOnline',
    bg: '#f5b700',
    ink: '#1b1600',
    stack: 'Angular, NestJS, PostgreSQL',
    inProgress: true,
    description: {
      es: 'Gestión para talleres mecánicos y repuestos de autos. Cada cliente tiene sus vehículos cargados, y el taller factura en ARCA desde el mismo sistema.',
      en: 'Management for car repair shops and spare parts. Each customer has their vehicles on file, and the shop issues invoices through ARCA, Argentina’s tax agency, from the same system.',
    },
  },
  {
    id: 'geoelectric',
    name: 'GeoElectric Salta',
    bg: '#5a2e12',
    ink: '#fbeadb',
    stack: 'Python, PostgreSQL',
    description: {
      es: 'Programa instalable para prospección geoeléctrica. Lee e interpreta los datos de los resistivímetros, los equipos que envían corriente al suelo con electrodos y miden cómo responde para saber qué hay debajo.',
      en: 'Installable desktop software for geoelectrical surveys. It reads and interprets data from resistivity meters, the instruments that send current into the ground through electrodes and measure the response to learn what lies below.',
    },
  },
  {
    id: 'amarras',
    photos: [
      { file: 'amarras-1.webp', caption: { es: 'Página de las cabañas', en: 'Cabins page' } },
      { file: 'amarras-2.webp', caption: { es: 'Portada del sitio', en: 'Home page' } },
      {
        file: 'amarras-3.webp',
        caption: { es: 'Guía de Villa Pehuenia', en: 'Guide to Villa Pehuenia' },
      },
    ],
    name: 'Amarras',
    bg: '#17557f',
    ink: '#eef7fc',
    stack: 'Angular, NestJS, PostgreSQL, Cloudbeds',
    url: 'https://www.amarraspehuenia.com.ar/home',
    description: {
      es: 'Sitio de una hostería con cabañas frente al lago Aluminé, en Villa Pehuenia, Neuquén. Muestra habitaciones, cabañas y gastronomía en varios idiomas, y toma las reservas con el motor externo de Cloudbeds.',
      en: 'Website for an inn with cabins on Lake Aluminé in Villa Pehuenia, Argentine Patagonia. It presents rooms, cabins and dining in several languages, and takes bookings through the external Cloudbeds engine.',
    },
  },
  {
    id: 'vitalcer',
    photos: [
      { file: 'vitalcer-1.webp', caption: { es: 'Portada de la tienda', en: 'Store home page' } },
      {
        file: 'vitalcer-2.webp',
        caption: {
          es: 'Recomendador: se completa una frase y sugiere productos',
          en: 'Product finder: complete a sentence and it suggests products',
        },
      },
      {
        file: 'vitalcer-3.webp',
        caption: {
          es: 'Ficha de producto, que se puede girar en 3D',
          en: 'Product page, which can be rotated in 3D',
        },
      },
    ],
    name: 'Vitalcer',
    bg: '#cfc0f5',
    ink: '#15101f',
    stack: 'Angular, NestJS, PostgreSQL',
    inProgress: true,
    url: 'https://vitalcer.vercel.app/',
    description: {
      es: 'Tienda online de un local de suplementos deportivos y almacén natural, con retiro en el local o envío a todo el país. Quien no sabe qué comprar completa una frase sobre cómo entrena y recibe una recomendación.',
      en: 'Online store for a local sports supplement and natural food shop, with in-store pickup or nationwide delivery. Shoppers who don’t know what to buy complete a sentence about how they train and get a recommendation.',
    },
  },
  {
    id: 'padimartin',
    photos: [
      {
        file: 'padimartin-1.webp',
        caption: { es: 'Portada con los tres oficios', en: 'Home page with the three crafts' },
      },
      { file: 'padimartin-2.webp', caption: { es: 'Galería de tatuajes', en: 'Tattoo gallery' } },
      { file: 'padimartin-3.webp', caption: { es: 'Galería de cuadros', en: 'Painting gallery' } },
    ],
    name: 'Martin Padi',
    bg: '#ff3dab',
    ink: '#1c0011',
    stack: 'Angular, NestJS, PostgreSQL',
    inProgress: true,
    url: 'https://padimartin.vercel.app/',
    description: {
      es: 'Sitio de un artista local que tatúa, pinta cuadros y hace ropa. Cada oficio tiene su propia galería y explica qué mandarle para pedir un trabajo.',
      en: 'Website for a local artist who tattoos, paints and makes clothing. Each craft has its own gallery and explains what to send when asking for a piece.',
    },
  },
  {
    id: 'tailoring',
    photos: [
      {
        file: 'tailoring-1.webp',
        caption: {
          es: 'Editor con vista previa del CV en tiempo real',
          en: 'Editor with a live preview of the CV',
        },
      },
      {
        file: 'tailoring-2.webp',
        caption: { es: 'Plantillas, colores y espaciado', en: 'Templates, colours and spacing' },
      },
    ],
    name: 'Tailoring Online',
    bg: '#d9e0e8',
    ink: '#1d2733',
    stack: 'Angular, NestJS, PostgreSQL',
    inProgress: true,
    url: 'https://cv-tailoring-front.vercel.app/',
    description: {
      es: 'Proyecto personal. Pegás una oferta laboral y tu CV, y la app lo adapta a ese puesto y lo exporta en PDF. Pensado para quien no sabe cómo mejorar el suyo y para desarrolladores.',
      en: 'Personal project. Paste a job posting and your CV, and the app adapts it to that role and exports it as a PDF. Made for people who don’t know how to improve theirs, and for developers.',
    },
  },
  {
    id: 'biohogar',
    photos: [
      {
        file: 'biohogar-1.webp',
        caption: {
          es: 'Portada con el corte del sistema',
          en: 'Home page with the system cross-section',
        },
      },
      {
        file: 'biohogar-2.webp',
        caption: {
          es: 'Explicación interactiva de las siete partes',
          en: 'Interactive explanation of the seven parts',
        },
      },
      {
        file: 'biohogar-3.webp',
        caption: {
          es: 'Asistente que arma la consulta para WhatsApp',
          en: 'Assistant that writes the WhatsApp enquiry',
        },
      },
    ],
    name: 'BioHogar Salta',
    bg: '#114b4b',
    ink: '#f3f1e7',
    stack: 'Angular, NestJS, PostgreSQL',
    url: 'https://biohogar.vercel.app/',
    description: {
      es: 'Sitio de una empresa que instala y mantiene biodigestores domiciliarios en Salta. Explica con un corte ilustrado cómo se trata el agua de una casa sin cloacas y lleva cada consulta a WhatsApp.',
      en: 'Website for a company that installs and maintains home biodigesters in Salta. An illustrated cross-section explains how water is treated in a house with no sewer connection, and each enquiry goes to WhatsApp.',
    },
  },
];

/** The first two take half the width each. */
export const systems: System[] = [
  {
    id: 'horus',
    name: 'Fichas Horus',
    stack: 'Angular, TypeScript, Power BI',
    description: {
      es: 'Sistema de censo para gobiernos. Releva índices de pobreza, embarazos, hospitales, calles y el estado de los edificios, y presenta la información en fichas con filtros y tableros de Power BI.',
      en: 'Census system for governments. It records poverty rates, pregnancies, hospitals, streets and the condition of buildings, and presents the information in filterable records and Power BI dashboards.',
    },
    work: {
      es: 'Fui el único responsable del frontend: desarrollé más de 10 versiones, adaptadas a los requerimientos de cada gobierno, y los tableros de Power BI.',
      en: 'I was solely responsible for the frontend, delivering more than 10 versions tailored to each government’s requirements, along with the Power BI dashboards.',
    },
  },
  {
    id: 'cardioapp',
    name: 'CardioApp',
    stack: 'React Native, .NET 7+, C#, SQL Server',
    description: {
      es: 'App por suscripción que conecta a los pacientes con su cardiólogo. Clasifica cada consulta por nivel de emergencia según los síntomas, para que el profesional priorice los casos más urgentes.',
      en: 'Subscription app that connects patients with their cardiologist. It classifies each query by emergency level based on symptoms, so the doctor can prioritize the most urgent cases.',
    },
    work: {
      es: 'Fui responsable del desarrollo completo: aplicación móvil, backend y base de datos.',
      en: 'I was responsible for the entire development: mobile app, backend and database.',
    },
  },
  {
    id: 'circulo',
    name: 'Círculo Billetera',
    stack: 'React Native, Expo, .NET 7, C#, SQL Server',
    description: {
      es: 'Billetera móvil para Android e iOS. Las empresas otorgan crédito a sus empleados, que lo utilizan en comercios adheridos mediante pagos con QR.',
      en: 'Mobile wallet for Android and iOS. Companies grant credit to their employees, who spend it at member shops through QR payments.',
    },
    work: {
      es: 'Fui el único responsable del frontend y participé en el desarrollo del backend.',
      en: 'I was solely responsible for the frontend and contributed to backend development.',
    },
  },
  {
    id: 'cuida',
    name: 'Cuida',
    stack: 'React Native',
    description: {
      es: 'App para el acompañamiento de mujeres embarazadas, en iOS y Android. Centraliza el registro de los turnos médicos y el seguimiento de cada embarazo.',
      en: 'App that supports women through pregnancy, on iOS and Android. It centralizes medical appointments and the follow-up of each pregnancy.',
    },
    work: {
      es: 'Desarrollé la aplicación móvil en React Native para ambas plataformas.',
      en: 'I developed the React Native mobile app for both platforms.',
    },
  },
  {
    id: 'physis',
    name: 'Physis Acopio',
    stack: 'Angular, TypeScript',
    description: {
      es: 'Sistema de gestión para empresas acopiadoras de granos: contratos, stock en silos, pesaje y liquidaciones.',
      en: 'Management system for grain storage companies: contracts, silo stock, weighing and settlements.',
    },
    work: {
      es: 'Desarrollé el frontend, con datos en tiempo real y reglas de negocio complejas.',
      en: 'I developed the frontend, with real-time data and complex business rules.',
    },
  },
  {
    id: 'integra',
    name: 'Integra / DelAgro',
    stack: 'Angular, TypeScript',
    description: {
      es: 'Sistema financiero para el sector agropecuario.',
      en: 'Financial system for the agricultural sector.',
    },
    work: {
      es: 'Desarrollé el frontend: pantallas con gran volumen de información, manejo de estado complejo e integración con la API.',
      en: 'I developed the frontend: data-intensive screens, complex state management and API integration.',
    },
  },
  {
    id: 'dataxprt',
    name: 'DataXPRT',
    stack: 'Angular, TypeScript',
    description: {
      es: 'Plataforma de procesamiento de facturas integrada con sistemas externos.',
      en: 'Invoice processing platform integrated with external systems.',
    },
    work: {
      es: 'Desarrollé el frontend, con foco en la confiabilidad y el rendimiento.',
      en: 'I developed the frontend, with a focus on reliability and performance.',
    },
  },
  {
    id: 'simsa',
    name: 'SIMSA',
    stack: 'Angular, TypeScript',
    description: {
      es: 'Sistema de la provincia de Salta para que las empresas mineras declaren su producción y paguen sus regalías.',
      en: 'System run by the province of Salta for mining companies to declare their production and pay royalties.',
    },
    work: {
      es: 'Desarrollé el frontend para la carga y presentación de las declaraciones.',
      en: 'I developed the frontend for preparing and submitting those declarations.',
    },
  },
];

export const jobs: Job[] = [
  {
    role: { es: 'Desarrollador Full Stack', en: 'Full Stack Developer' },
    company: 'Freelance',
    dates: { es: 'Feb 2026 – actualidad', en: 'Feb 2026 – present' },
    points: [
      {
        es: 'Desarrollo productos completos, para clientes y propios: base de datos, API, frontend y publicación.',
        en: 'I develop complete products, for clients and my own: database, API, frontend and deployment.',
      },
      {
        es: 'Sistemas de gestión para carnicerías y talleres mecánicos, con predicción de precios y stock y facturación en ARCA.',
        en: 'Management systems for butcher shops and car repair shops, with price and stock prediction and invoicing through ARCA, Argentina’s tax agency.',
      },
      {
        es: 'Sitios para una hostería, una tienda de suplementos, un artista y una empresa de biodigestores.',
        en: 'Websites for an inn, a supplement store, an artist and a biodigester company.',
      },
      {
        es: 'Un programa instalable en Python que lee e interpreta datos de equipos geoeléctricos.',
        en: 'An installable Python program that reads and interprets data from geoelectrical instruments.',
      },
    ],
    stack:
      'TypeScript, JavaScript, Python, SQL, Angular, RxJS, Tailwind CSS, SCSS, HTML5, NestJS, Node.js, PostgreSQL, Git, Vercel',
  },
  {
    role: {
      es: 'Frontend Lead / Desarrollador Frontend Semi-Senior',
      en: 'Frontend Lead / Semi-Senior Frontend Developer',
    },
    company: 'Tecnología BI',
    dates: { es: 'Ago 2025 – Feb 2026', en: 'Aug 2025 – Feb 2026' },
    points: [
      {
        es: 'Lideré el frontend de todos los proyectos de la empresa: arquitectura modular en Angular, estándares de UI y librerías de componentes reutilizables.',
        en: 'Led frontend development across all company projects: modular Angular architecture, UI standards and reusable component libraries.',
      },
      {
        es: 'Construí y optimicé flujos de usuario complejos con RxJS y Tailwind CSS.',
        en: 'Built and optimized complex user journeys with RxJS and Tailwind CSS.',
      },
      {
        es: 'Coordiné los contratos de las API REST con backend y resolví problemas en producción.',
        en: 'Coordinated REST API contracts with backend services and resolved production issues.',
      },
      {
        es: 'Incorporé herramientas de IA al trabajo diario para desarrollar, refactorizar y depurar más rápido.',
        en: 'Brought AI-assisted workflows into daily development to speed up delivery, refactoring and debugging.',
      },
    ],
    stack: 'Angular, TypeScript, RxJS, Node.js, SCSS, Tailwind CSS',
  },
  {
    role: { es: 'Team Lead y Desarrollador Full Stack', en: 'Team Lead & Full Stack Developer' },
    company: 'LCH (LikeChuck)',
    dates: { es: 'Dic 2021 – Ago 2025', en: 'Dec 2021 – Aug 2025' },
    points: [
      {
        es: 'Lideré el equipo y el ciclo completo de plataformas web empresariales: planificación, base de datos, API y frontend.',
        en: 'Led the team and owned enterprise web platforms end to end: planning, database, APIs and frontend.',
      },
      {
        es: 'Diseñé esquemas en SQL Server, lógica de negocio en .NET y Node.js, y frontends en Angular y React.',
        en: 'Designed SQL Server schemas, business logic in .NET and Node.js, and frontends in Angular and React.',
      },
      {
        es: 'Dirigí migraciones y refactorizaciones de sistemas heredados.',
        en: 'Led legacy system migrations and refactoring efforts.',
      },
      {
        es: 'Di soporte a sistemas en producción con mucho tráfico: diagnóstico de cuellos de botella y correcciones rápidas.',
        en: 'Supported live, high-traffic production systems by diagnosing bottlenecks and delivering rapid fixes.',
      },
    ],
    stack: 'React, Angular, TypeScript, Node.js, C#, .NET, SQL Server, SCSS, Tailwind CSS',
  },
];

export const skills: { group: Text; items: Text }[] = [
  {
    group: { es: 'Lenguajes', en: 'Languages' },
    items: same('TypeScript, JavaScript, C#, Python, SQL'),
  },
  {
    group: same('Frontend'),
    items: same(
      'Angular, React, Next.js, RxJS, Signals, NgRx, Redux, Angular Material, Tailwind CSS, SCSS, GSAP, Three.js',
    ),
  },
  { group: { es: 'Móvil', en: 'Mobile' }, items: same('React Native, Expo (iOS, Android)') },
  {
    group: same('Backend'),
    items: {
      es: '.NET 7+, ASP.NET Core, Entity Framework Core, Node.js, Express, API REST, WebSockets',
      en: '.NET 7+, ASP.NET Core, Entity Framework Core, Node.js, Express, REST APIs, WebSockets',
    },
  },
  {
    group: { es: 'NestJS y su ecosistema', en: 'NestJS and its ecosystem' },
    items: {
      es: 'NestJS, TypeORM, Prisma, Passport, JWT con cookies HttpOnly, guards e interceptores, Swagger, microservicios',
      en: 'NestJS, TypeORM, Prisma, Passport, JWT with HttpOnly cookies, guards and interceptors, Swagger, microservices',
    },
  },
  {
    group: { es: 'Bases de datos', en: 'Databases' },
    items: {
      es: 'PostgreSQL, SQL Server, MySQL, Redis, Firebase, diseño de esquemas',
      en: 'PostgreSQL, SQL Server, MySQL, Redis, Firebase, schema design',
    },
  },
  {
    group: { es: 'Arquitectura', en: 'Architecture' },
    items: {
      es: 'Microfrontends, diseño modular, SOLID, Clean Code, Scrum y Kanban',
      en: 'Microfrontends, modular design, SOLID, Clean Code, Scrum and Kanban',
    },
  },
  {
    group: { es: 'Entrega e infraestructura', en: 'Delivery and infrastructure' },
    items: same('Git, GitHub, GitLab, CI/CD, Docker, Vercel, Firebase Hosting'),
  },
  {
    group: { es: 'Testing y diseño', en: 'Testing and design' },
    items: same('Jest, Jasmine, Karma, Vitest, Postman, Figma'),
  },
  {
    group: { es: 'Datos e IA', en: 'Data and AI' },
    items: {
      es: 'Tableros de Power BI, integración de API de LLM (Claude, ChatGPT), desarrollo asistido por IA',
      en: 'Power BI dashboards, LLM API integrations (Claude, ChatGPT), AI-assisted development',
    },
  },
  {
    group: { es: 'Integraciones', en: 'Integrations' },
    items: {
      es: 'Facturación en ARCA, Cloudbeds, Tango, WhatsApp',
      en: 'ARCA invoicing, Cloudbeds, Tango, WhatsApp',
    },
  },
  {
    group: { es: 'Cursos e idiomas', en: 'Courses and languages' },
    items: {
      es: 'Platzi: Advanced Angular, Angular + Tailwind CSS, React with TypeScript, React Projects from Scratch. Español nativo, inglés C1.',
      en: 'Platzi: Advanced Angular, Angular + Tailwind CSS, React with TypeScript, React Projects from Scratch. Native Spanish, English C1.',
    },
  },
];

function same(text: string): Text {
  return { es: text, en: text };
}
