export const personalInfo = {
  nombre: "Natalia Cecilia Sigifredo",
  profesion: "Contadora · Analista en Sistemas",
  tagline: "Donde los números se encuentran con la tecnología",
  email: "natalia.sigifredo@gmail.com",
  whatsapp: "5493534014852",
  linkedin: "https://linkedin.com/in/natalia-sigifredo",
  github: "https://github.com/nataliasigifredo",
  descripcionCorta:
    "Técnica universitaria en Contabilidad, próxima Contadora Pública y estudiante de Análisis en Sistemas. Fusiono el rigor de los números con la lógica de la programación.",
  sobreMi: [
    {
      icono: "🌿",
      titulo: "Quién soy",
      texto:
        "Soy una persona que encontró en la intersección entre las finanzas y la tecnología su lugar en el mundo. Técnica universitaria en Contabilidad por la UNVM (2019), a dos materias de recibirme como Contadora Pública y cursando el tercer año de Análisis en Sistemas en el Instituto Leibnitz. Me mueve la curiosidad constante y la convicción de que aprender nunca se detiene.",
    },
    {
      icono: "💼",
      titulo: "Lo que hago",
      texto:
        "Actualmente me desempeño en liquidación de sueldos, un área donde la precisión y el cumplimiento normativo son esenciales. Esta experiencia me dio una visión única: entiendo tanto el proceso contable como las herramientas tecnológicas para optimizarlo.",
    },
    {
      icono: "⚡",
      titulo: "Cómo trabajo",
      texto:
        "Trabajo muy bien en equipos interdisciplinarios; creo que las mejores soluciones nacen del intercambio de perspectivas distintas. Tengo alta capacidad de adaptación, pensamiento crítico y una genuina pasión por los desafíos: cada nuevo obstáculo lo veo como una oportunidad de crecimiento, ya sea trabajando en equipo o de manera individual.",
    },
    {
      icono: "🌞",
      titulo: "Fuera del trabajo",
      texto:
        "Disfruto de las actividades al aire libre, el ejercicio físico y una buena charla con mate de por medio. Valoro crear momentos compartidos, esos que quedan grabados. Creo que el equilibrio entre el esfuerzo y el disfrute es lo que hace sustentable cualquier camino.",
    },
  ],
};

export const tecnologias = [
  { nombre: "React", icono: "⚛️", nivel: 70 },
  { nombre: "JavaScript", icono: "🟨", nivel: 65 },
  { nombre: "Vite", icono: "⚡", nivel: 70 },
  { nombre: "Node.js", icono: "🟢", nivel: 55 },
  { nombre: "SQL / DBeaver", icono: "🗄️", nivel: 60 },
  { nombre: "HTML & CSS", icono: "🎨", nivel: 75 },
  { nombre: "Excel Avanzado", icono: "📊", nivel: 90 },
  { nombre: "Contabilidad", icono: "📒", nivel: 95 },
];

export const proyectos = [
  {
    id: 1,
    titulo: "Máquina de Casino 🎰",
    descripcion:
      "Tragamonedas interactiva con lógica de juego real: giro de rodillos, detección de combinaciones ganadoras y sistema de créditos dinámico. Una introducción al manejo de estado complejo en React.",
    descripcionLarga:
      "Proyecto de entretenimiento donde se implementó una slot machine funcional con animaciones de rodillos, multiplicadores de premio, sonidos y un panel de historial de jugadas. Reforzó el uso de useState, useEffect y renderizado condicional.",
    tecnologias: ["React", "Vite", "JavaScript", "CSS Animations"],
    categoria: "Frontend",
    link: "#",
    repo: "#",
    color: "#f9c6c9",
    emoji: "🎰",
  },
  {
    id: 2,
    titulo: "App Hamburguesería 🍔",
    descripcion:
      "Aplicación full-stack con menú interactivo, carrito de compras y panel de administración. Backend con Node.js conectado a una base de datos en DBeaver, frontend en React.",
    descripcionLarga:
      "Sistema completo de pedidos online para una hamburguesería: creación de productos, gestión de stock, carrito dinámico y proceso de pago simulado. El proyecto integra backend REST API, base de datos relacional y una interfaz de usuario atractiva e intuitiva.",
    tecnologias: ["React", "Node.js", "DBeaver", "SQL", "Vite", "JavaScript"],
    categoria: "Full Stack",
    link: "#",
    repo: "#",
    color: "#ffe0b5",
    emoji: "🍔",
  },
  {
    id: 3,
    titulo: "Chat con Login 💬",
    descripcion:
      "Chat en tiempo real estilo WhatsApp con sistema de login, autenticación de usuarios y visualización en vivo de quién está escribiendo.",
    descripcionLarga:
      "Aplicación de mensajería en tiempo real donde los usuarios se autentican con login y pueden chatear en salas compartidas. Incluye indicador de 'está escribiendo...', historial de mensajes, avatares y notificaciones. Implementado con WebSockets para la comunicación bidireccional instantánea.",
    tecnologias: ["React", "WebSockets", "Node.js", "JavaScript", "CSS"],
    categoria: "Full Stack",
    link: "#",
    repo: "#",
    color: "#c6e8c9",
    emoji: "💬",
  },
];
