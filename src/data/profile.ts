// Fuente de verdad: OneDrive\Documents\CV\CONTEXTO_PARA_CV.md (secciones 1, 3, 4, 5, 6, 9).
// Regla: nada de teléfono ni datos [PRIVADO]. Solo cifras verificadas.

export const profile = {
  name: 'Juan Diego Sánchez Sánchez',
  location: 'Lima, Perú',
  email: 'jeydisan@gmail.com',
  github: 'https://github.com/jotabe12',
  // TODO: cambiar cuando Juan personalice la URL a ASCII (pendiente 7 del maestro)
  linkedin: 'https://www.linkedin.com/in/juan-diego-s%C3%A1nchez-s%C3%A1nchez-b9574230a',
};

export const facts = {
  es: ['UPC · egreso previsto 12/2027', 'Tercio Superior 2025-1 y 2026-1', 'Inglés C1', 'Lima, Perú'],
  en: ['UPC · expected graduation 12/2027', 'Top third of class 2025-1 & 2026-1', 'English C1', 'Lima, Peru'],
};

// Cifras de impacto del hero (todas con fuente en CONTEXTO_PARA_CV, secciones 5.1 y 10)
export const highlights = [
  { value: '1.98 M', label: { es: 'denuncias procesadas con un Random Forest distribuido en Go', en: 'police reports processed by a distributed Random Forest in Go' }, href: 'sidpol' },
  { value: '25.18×', label: { es: 'speedup de entrenamiento en 3 nodos', en: 'training speedup across 3 nodes' }, href: 'sidpol' },
  { value: '97 %', label: { es: 'recall de stock crítico para un albergue de niños con cáncer', en: 'critical-stock recall for a children’s cancer shelter' }, href: 'aldimi' },
  { value: '1,000+', label: { es: 'campañas automatizadas para banca y seguros', en: 'automated campaigns for banking and insurance' }, href: null },
];

export const experience = [
  {
    org: 'Enotria S.A.',
    period: '03/2025 – 07/2025',
    role: { es: 'Practicante de Soluciones de Negocios (Área de TI)', en: 'IT Business Solutions Intern' },
    context: {
      es: 'Comunicación masiva digital (correo y SMS) para clientes corporativos de banca y seguros.',
      en: 'Digital mass communication (email and SMS) for corporate banking and insurance clients.',
    },
    bullets: {
      es: [
        'Configuré y ejecuté campañas automatizadas de correo y SMS (HTML, JavaScript): más de 1,000 en 5 meses, con lotes cifrados de estados de cuenta de bancos y aseguradoras y pruebas integrales antes de cada envío.',
        'Escribí consultas SQL y procedimientos almacenados para detectar correos rebotados y reenviar o corregir direcciones, evitando la revisión cliente por cliente.',
        'Diseñé dashboards en Power BI e indicadores de control para el seguimiento operativo del área.',
        'Levanté requerimientos, redacté documentos funcionales y ejecuté QA; audité logs de errores y coordiné incidencias con Operaciones Digitales, Infraestructura y Desarrollo.',
      ],
      en: [
        'Configured and ran automated email and SMS campaigns (HTML, JavaScript): over 1,000 in 5 months, handling encrypted batches of bank and insurer statements with end-to-end tests before each send.',
        'Wrote SQL queries and stored procedures to detect bounced emails and resend or fix addresses, removing client-by-client review.',
        'Designed Power BI dashboards and control indicators for operational monitoring.',
        'Gathered requirements, wrote functional documents and ran QA; audited error logs and handled incidents with Digital Operations, Infrastructure and Development.',
      ],
    },
  },
];

export const education = {
  school: 'Universidad Peruana de Ciencias Aplicadas (UPC)',
  degree: { es: 'Ciencias de la Computación', en: 'Computer Science' },
  period: { es: '2023 – egreso previsto 12/2027', en: '2023 – expected 12/2027' },
  notes: {
    es: [
      'Tercio Superior en 2025-1 (162 de 501) y 2026-1 (157 de 513), promedio ponderado del ciclo 17.48.',
      'Notas destacadas: Aplicaciones de Data Science 19, Algoritmos y Estructuras de Datos 19, Fundamentos de Programación Competitiva 20, Machine Learning 18, Inteligencia Artificial 18.',
    ],
    en: [
      'Top third of class in 2025-1 (162 of 501) and 2026-1 (157 of 513), term GPA 17.48/20.',
      'Highlights: Applied Data Science 19/20, Algorithms & Data Structures 19/20, Competitive Programming Fundamentals 20/20, Machine Learning 18/20, Artificial Intelligence 18/20.',
    ],
  },
  languages: {
    es: 'Inglés C1 — Cambridge B2 First, Grade A (182)',
    en: 'English C1 — Cambridge B2 First, Grade A (182)',
  },
};

export const certifications = [
  { name: 'Diploma de Alta Especialización en Business Intelligence con Power BI (220 h, nota 20/20)', org: 'UNMSM', date: '03/2024' },
  { name: 'Programa especializado Lean Six Sigma (4 cursos)', org: 'Tec de Monterrey · Coursera', date: '12/2026' },
  { name: 'Fintech Startups in Emerging Markets — Specialization (4 courses)', org: 'University of Cape Town · Coursera', date: '06/2025' },
  { name: 'Programa UPC HTB de Ciberseguridad Ofensiva (30 h)', org: 'UPC · ISACA Lima Chapter', date: '11/2024' },
  { name: 'Introduction to MongoDB', org: 'MongoDB University', date: '11/2024' },
  { name: 'Data Science Ethics', org: 'University of Michigan · Coursera', date: '07/2026' },
  { name: 'Inteligencia Artificial Centrada en el Ser Humano', org: 'Tec de Monterrey · Coursera', date: '06/2026' },
  { name: 'Cybersecurity for Everyone', org: 'University of Maryland · Coursera', date: '06/2026' },
  { name: 'Especialización Microsoft Office Expert Specialist (96 h) · Excel Expert Specialist', org: 'Instituto CIBERTEC', date: '12/2019' },
];

export const skills = [
  { group: { es: 'Lenguajes', en: 'Languages' }, items: ['Python', 'SQL', 'Go', 'Java', 'TypeScript', 'JavaScript', 'C/C++'] },
  { group: { es: 'Data e IA', en: 'Data & AI' }, items: ['scikit-learn', 'XGBoost', 'TensorFlow/Keras', 'PyTorch', 'OpenCV', 'MediaPipe', 'spaCy', 'ONNX', 'Power BI', 'Excel'] },
  { group: { es: 'Backend y web', en: 'Backend & web' }, items: ['Spring Boot', 'Next.js', 'Payload CMS', 'FastAPI', 'React', 'Angular', 'REST', 'JWT', 'WebSocket'] },
  { group: { es: 'Datos e infraestructura', en: 'Data & infrastructure' }, items: ['PostgreSQL', 'MongoDB', 'Redis', 'SQLite', 'Docker', 'Docker Compose', 'nginx', 'Git', 'GitHub Actions'] },
];
