// Datos generales del sitio. Cambia estos valores por los tuyos.
export const sitio = {
  nombre: 'Dilan Escobar',
  nombreCompleto: 'Dilan René Escobar Rodríguez',
  iniciales: 'DE',
  rol: 'Desarrollador web',
  // Deja vacío ('') para no mostrarla.
  ubicacion: '',
  email: 'cliffbuth@gmail.com',
  disponible: true,
  descripcion:
    'Desarrollo sitios web para empresas y sistemas a la medida: rápidos, claros y hechos para resolver problemas reales de negocio.',
  redes: [
    { nombre: 'Instagram', url: 'https://www.instagram.com/_drer_/' },
    { nombre: 'GitHub', url: 'https://github.com/cliffbuth' },
  ],
};

export const servicios = [
  {
    numero: '01',
    titulo: 'Sitios web para empresas',
    texto:
      'Páginas corporativas y landing pages que cargan rápido, se ven bien en cualquier pantalla y convierten visitas en clientes.',
    puntos: ['Diseño a medida', 'SEO técnico', 'Formularios y WhatsApp'],
  },
  {
    numero: '02',
    titulo: 'Sistemas a la medida',
    texto:
      'Aplicaciones web para inventario, ventas, citas, reportes o cualquier proceso que hoy vive en hojas de cálculo.',
    puntos: ['Paneles de administración', 'Roles y permisos', 'Reportes'],
  },
  {
    numero: '03',
    titulo: 'Integraciones y APIs',
    texto:
      'Conecto tu sistema con pagos, facturación, correo o servicios externos para automatizar el trabajo repetitivo.',
    puntos: ['APIs REST', 'Pasarelas de pago', 'Automatizaciones'],
  },
  {
    numero: '04',
    titulo: 'Mantenimiento y soporte',
    texto:
      'Actualizaciones, respaldos, mejoras y monitoreo para que tu sitio o sistema siga funcionando sin sorpresas.',
    puntos: ['Hosting y dominio', 'Respaldos', 'Mejoras continuas'],
  },
];

export const proceso = [
  { paso: 'Descubrir', texto: 'Entiendo tu negocio, tus procesos y qué problema hay que resolver.' },
  { paso: 'Diseñar', texto: 'Propongo la estructura y el diseño antes de escribir una línea de código.' },
  { paso: 'Desarrollar', texto: 'Construyo por etapas y te muestro avances que puedes probar.' },
  { paso: 'Lanzar', texto: 'Publico, capacito a tu equipo y acompaño los primeros días.' },
];

export const tecnologias = {
  Frontend: ['HTML', 'CSS', 'JavaScript', 'TypeScript', 'React', 'Astro'],
  Backend: ['Node.js', 'Express', 'REST APIs'],
  'Datos y nube': ['PostgreSQL', 'Supabase', 'Vercel', 'Git y GitHub'],
};
