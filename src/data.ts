export const perfil = {
    nombre: "Carlos Baiter",
    profesion: "Ingeniero de Software",
    ubicacion: "Colombia",
    disponibilidad: "Disponible para oportunidades laborales",

    presentacion:
        "Desarrollo soluciones de software enfocadas en resolver problemas reales mediante tecnología.",

    sobreMi:
        "Soy Ingeniero de Software interesado en el desarrollo de aplicaciones, la construcción de soluciones backend y frontend, y el aprendizaje continuo de nuevas tecnologías. Me gusta explorar diferentes herramientas y trabajar en proyectos que representen nuevos retos.",

    correo: "baitercarlos674@gmail.com",
    github: "https://github.com/Baiter-Carlos",
    linkedin: "https://www.linkedin.com/in/carlos-alfredo-baiter-navas-064741431/",
    cv: "CV/Hoja de Vida - Carlos Alfredo Baiter Navas-v2.pdf",
};

export const tecnologias = [
    {
        categoria: "Lenguajes",
        elementos: ["Python", "TypeScript", "JavaScript", "Ruby", "Dlang", "HTML", "CSS"],
    },
    {
        categoria: "Frameworks y herramientas",
        elementos: ["Django", "Svelte", "Vite", "Electron", "Evolution-Api", "Docker", "sentence-transform"],
    },
    {
        categoria: "Bases de datos",
        elementos: ["PostgreSQL", "MongoDB", "CouchDB"],
    },
    {
        categoria: "Herramientas y metodologías",
        elementos: ["Git", "GitHub", "Kanban"],
    },
];

export interface Proyecto {
  nombre: string;
  descripcion: string;
  imagenes: string[];
  tecnologias: string[];
  github?: string;
  demo?: string;
  destacado?: boolean;
}


export const proyectos: Proyecto[] = [
  {
    nombre: "LUMEN AI",
    descripcion:
      "Proyecto enfocado en la búsqueda semántica y el procesamiento de información mediante inteligencia artificial.",
    imagenes: [
      "images/LUMEN IA/WhatsApp Image 2026-06-01 at 22.00.08.jpeg",
      "images/LUMEN IA/WhatsApp Image 2026-06-01 at 22.00.37.jpeg",
      "images/LUMEN IA/WhatsApp Image 2026-06-01 at 22.02.24.jpeg",
      "images/LUMEN IA/WhatsApp Image 2026-06-01 at 22.03.00.jpeg",
      "images/LUMEN IA/WhatsApp Image 2026-06-01 at 22.03.29.jpeg",
      "images/LUMEN IA/WhatsApp Image 2026-06-01 at 22.04.01.jpeg",
      "images/LUMEN IA/WhatsApp Image 2026-06-01 at 22.08.02.jpeg",
      "images/LUMEN IA/WhatsApp Image 2026-06-01 at 22.11.17.jpeg",
      "images/LUMEN IA/WhatsApp Image 2026-06-01 at 22.12.00.jpeg",
      "images/LUMEN IA/WhatsApp Image 2026-06-18 at 21.39.02.jpeg",
      "images/LUMEN IA/WhatsApp Image 2026-06-19 at 00.46.51.jpeg",
    ],
    tecnologias: [
      "Python",
      "Django",
      "PostgreSQL",
      "Sentence Transformers",
    ],
    github: "https://github.com/Baiter-Carlos/LUMEN.git",
    demo: "",
    destacado: true,
  },
  {
    nombre: "Convenios Universidad–Empresa",
    descripcion:
      "Plataforma orientada a la gestión y consulta de información relacionada con convenios.",
    imagenes: [
      "/images/CONVENIO/Captura desde 2025-12-12 21-36-41.png",
      "/images/CONVENIO/Captura desde 2025-12-12 21-37-17.png",
      "/images/CONVENIO/Captura desde 2025-12-12 21-37-25.png",
      "/images/CONVENIO/Captura desde 2025-12-12 21-37-31.png",
      "/images/CONVENIO/Captura desde 2025-12-12 21-37-43.png",
      "/images/CONVENIO/Captura desde 2025-12-12 21-37-50.png",
      "/images/CONVENIO/Captura desde 2025-12-12 21-38-00.png",
      "/images/CONVENIO/Captura desde 2025-12-12 21-38-05.png",
      "/images/CONVENIO/Captura desde 2025-12-12 21-38-15.png",
      "/images/CONVENIO/Captura desde 2025-12-12 21-39-48.png",
      "/images/CONVENIO/Captura desde 2025-12-12 21-39-53.png",
      "/images/CONVENIO/Captura desde 2025-12-12 21-40-03.png",
      "/images/CONVENIO/Captura desde 2025-12-12 21-40-13.png",
      "/images/CONVENIO/Captura desde 2025-12-12 21-40-24.png",
      "/images/CONVENIO/Captura desde 2025-12-12 21-40-35.png",
      "/images/CONVENIO/Captura desde 2025-12-12 21-40-52.png",
      "/images/CONVENIO/Captura desde 2025-12-12 21-41-05.png",
      "/images/CONVENIO/Captura desde 2025-12-12 21-41-13.png",
      "/images/CONVENIO/Captura desde 2025-12-12 21-41-20.png",
    ],
    tecnologias: ["Python", "Django", "PostgreSQL"],
    github: "https://github.com/Baiter-Carlos/CONVENIO.git",
    demo: "",
  },
  {
    nombre: "FLOFY HOME",
    descripcion:
      "Es una tienda digital desarrollada para una salsamentaria, enfocada en facilitar la gestión y visualización de productos mediante una interfaz web moderna e intuitiva.",
    imagenes: [
      "images/FLOFY-HOME/Captura de pantalla_20260708_160609.png",
      "images/FLOFY-HOME/Captura de pantalla_20260708_160641.png",
      "images/FLOFY-HOME/Captura de pantalla_20260708_160700.png",
      "images/FLOFY-HOME/Captura de pantalla_20260708_160716.png",
      "images/FLOFY-HOME/Captura de pantalla_20260708_160739.png",
      "images/FLOFY-HOME/Captura de pantalla_20260708_160802.png",
      "images/FLOFY-HOME/Captura de pantalla_20260708_160827.png",
      "images/FLOFY-HOME/Captura de pantalla_20260708_160911.png",
      "images/FLOFY-HOME/Captura de pantalla_20260708_160934.png",
      "images/FLOFY-HOME/Captura de pantalla_20260708_161001.png",
      "images/FLOFY-HOME/Captura de pantalla_20260708_161026.png",
    ],
    tecnologias: [
      "Python",
      "Django",
      "PostgreSQL",
    ],
    github: "https://github.com/Baiter-Carlos/FLOFY-HOME.git",
    demo: "",
    destacado: true,
  },
  {
    nombre: "ALUMGLASSBOT",
    descripcion:
      "Es un proyecto de automatización desarrollado para facilitar la atención y gestión de consultas relacionadas con productos y servicios de AlumGlass, optimizando la comunicación con los usuarios mediante un asistente conversacional.",
    imagenes: [
      "images/ALUMGLASSBOT/Captura desde 2026-06-10 09-53-35.png",
      "images/ALUMGLASSBOT/Captura desde 2026-06-10 09-58-42.png",
      "images/ALUMGLASSBOT/Captura desde 2026-06-10 09-58-49.png",
      "images/ALUMGLASSBOT/Captura desde 2026-06-10 09-59-02.png",
      "images/ALUMGLASSBOT/Captura desde 2026-06-10 09-59-12.png",
      "images/ALUMGLASSBOT/Captura desde 2026-06-10 09-59-20.png",
      "images/ALUMGLASSBOT/Captura desde 2026-06-10 10-00-59.png",
      "images/ALUMGLASSBOT/Captura desde 2026-06-10 10-01-30.png",
      "images/ALUMGLASSBOT/Captura desde 2026-06-10 10-01-59.png",
      "images/ALUMGLASSBOT/Captura desde 2026-06-10 10-03-52.png",
    ],
    tecnologias: [
      "Python",
      "Django",
      "PostgreSQL",
      "Docker",
      "Evolution-api"
    ],
    github: "https://github.com/Baiter-Carlos/ALUMGLASSBOT.git",
    demo: "",
    destacado: true,
  },
];


export const experiencia = [
    {
        puesto: "Practicante de Soporte Tecnico y Asistencia al Usuario",
        empresa: "Alupar",
        periodo: "10-06-2023 -> 10-12-2023",
        descripcion:
        "Ayudaba en la atencion y gestion de soporte tecnico mediante la resolucion de tickets. Instalacion y soporte de software para los colaboradores de la empresa",
    },
    {
        puesto: "Practicante Asistente Administrativo y Gestión de Convenios",
        empresa: "Universidad Iberoamericana",
        periodo: "20-02-2026 -> 20-06-2026",
        descripcion:
        "Asistente de apoyo en la gestion de archivos en relacion a los convenios entre los estudiantes y las empresas para sus practicas",
    },
];

export const formacion = [
    {
        titulo: "Tecnólogo",
        institucion: "SENA",
        periodo: "18-11-2020 -> 23-02-2024",
    },
    {
        titulo: "Ingeniería de Software",
        institucion: "Universidad Iberoamericana",
        periodo: "20-11-2023 -> 16-09-2026",
    },
];
