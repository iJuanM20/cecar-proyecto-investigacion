// Datos de proyectos basados en la estructura real de CECAR
// Según entrevista: evaluación por pares ciegos (mínimo 70 puntos)
// Criterios: ODS, sostenibilidad, impacto institucional y social

export const PRESUPUESTO_TOTAL = 150000000; // $150 millones COP por convocatoria

// Facultades reales de CECAR
export const FACULTADES = {
  CIENCIAS_BASICAS: "Ciencias Básicas, Ingeniería y Arquitectura",
  DERECHO: "Derecho y Ciencias Políticas",
  ECONOMIA: "Ciencias Económicas y Administrativas",
  HUMANIDADES: "Humanidades y Educación"
};

// PROYECTOS EN ORDEN ALEATORIO (desordenados intencionalmente)
const projectsDataOrdenados = [
  // FACULTAD DE CIENCIAS BÁSICAS, INGENIERÍA Y ARQUITECTURA
  {
    id: 1,
    nombre: "Diseño Sostenible de Viviendas con Materiales Regionales",
    descripcion: "Desarrollo de prototipos de vivienda sostenible utilizando materiales de la región del Caribe colombiano, reduciendo costos y huella ambiental.",
    area: "Arquitectura",
    facultad: FACULTADES.CIENCIAS_BASICAS,
    programa: "Arquitectura",
    costo: 18000000,
    beneficio: 45000000, // Alto impacto social y ambiental
    duracion: "12 meses",
    investigadorPrincipal: "Arq. María González",
    ods: ["ODS 11: Ciudades Sostenibles", "ODS 13: Acción por el Clima"],
    puntuacionPares: 85,
    enfoqueSostenibilidad: true,
    impactoSocial: "Alto"
  },
  {
    id: 2,
    nombre: "Optimización de Procesos Industriales en PYMES de Sucre",
    descripcion: "Implementación de metodologías lean manufacturing en pequeñas y medianas empresas del departamento de Sucre para mejorar productividad.",
    area: "Ingeniería Industrial",
    facultad: FACULTADES.CIENCIAS_BASICAS,
    programa: "Ingeniería Industrial",
    costo: 22000000,
    beneficio: 50000000,
    duracion: "18 meses",
    investigadorPrincipal: "Ing. Carlos Martínez",
    ods: ["ODS 8: Trabajo Decente", "ODS 9: Industria e Innovación"],
    puntuacionPares: 82,
    enfoqueSostenibilidad: true,
    impactoSocial: "Alto"
  },
  {
    id: 3,
    nombre: "Sistema IoT para Gestión Inteligente de Recursos Hídricos",
    descripcion: "Desarrollo de plataforma con sensores IoT para monitoreo y optimización del uso del agua en comunidades rurales.",
    area: "Ingeniería de Sistemas",
    facultad: FACULTADES.CIENCIAS_BASICAS,
    programa: "Ingeniería de Sistemas",
    costo: 28000000,
    beneficio: 52000000,
    duracion: "15 meses",
    investigadorPrincipal: "Ing. Andrea López",
    ods: ["ODS 6: Agua Limpia", "ODS 9: Innovación"],
    puntuacionPares: 88,
    enfoqueSostenibilidad: true,
    impactoSocial: "Muy Alto"
  },
  {
    id: 4,
    nombre: "Análisis Ergonómico en Sectores Productivos de Sincelejo",
    descripcion: "Estudio de condiciones ergonómicas y diseño de mejoras para prevenir enfermedades laborales en trabajadores.",
    area: "Diseño Industrial",
    facultad: FACULTADES.CIENCIAS_BASICAS,
    programa: "Diseño Industrial",
    costo: 15000000,
    beneficio: 32000000,
    duracion: "10 meses",
    investigadorPrincipal: "Dis. Juan Pérez",
    ods: ["ODS 3: Salud y Bienestar", "ODS 8: Trabajo Decente"],
    puntuacionPares: 76,
    enfoqueSostenibilidad: false,
    impactoSocial: "Medio"
  },

  // FACULTAD DE HUMANIDADES Y EDUCACIÓN
  {
    id: 5,
    nombre: "Actividad Física y Salud Mental en Adultos Mayores",
    descripcion: "Programa de intervención con ejercicio físico para mejorar calidad de vida y salud mental en población de tercera edad.",
    area: "Ciencias del Deporte",
    facultad: FACULTADES.HUMANIDADES,
    programa: "Ciencias del Deporte y la Actividad Física",
    costo: 12000000,
    beneficio: 35000000,
    duracion: "12 meses",
    investigadorPrincipal: "Dr. Luis Rojas",
    ods: ["ODS 3: Salud y Bienestar", "ODS 10: Reducción de Desigualdades"],
    puntuacionPares: 79,
    enfoqueSostenibilidad: true,
    impactoSocial: "Alto"
  },
  {
    id: 6,
    nombre: "Intervención Psicosocial en Víctimas del Conflicto Armado",
    descripcion: "Programa de atención psicológica y acompañamiento a víctimas del conflicto en comunidades de Sucre.",
    area: "Psicología",
    facultad: FACULTADES.HUMANIDADES,
    programa: "Psicología",
    costo: 16000000,
    beneficio: 42000000,
    duracion: "18 meses",
    investigadorPrincipal: "Psic. Ana Martínez",
    ods: ["ODS 3: Salud", "ODS 16: Paz y Justicia"],
    puntuacionPares: 91,
    enfoqueSostenibilidad: true,
    impactoSocial: "Muy Alto"
  },
  {
    id: 7,
    nombre: "Fortalecimiento de Competencias Docentes en Ruralidad",
    descripcion: "Capacitación y seguimiento a docentes de zonas rurales para mejorar prácticas pedagógicas inclusivas.",
    area: "Educación",
    facultad: FACULTADES.HUMANIDADES,
    programa: "Trabajo Social",
    costo: 14000000,
    beneficio: 38000000,
    duracion: "14 meses",
    investigadorPrincipal: "Lic. Carmen Díaz",
    ods: ["ODS 4: Educación de Calidad", "ODS 10: Reducción de Desigualdades"],
    puntuacionPares: 84,
    enfoqueSostenibilidad: true,
    impactoSocial: "Alto"
  },
  {
    id: 8,
    nombre: "Rescate y Preservación del Patrimonio Oral del Caribe",
    descripcion: "Documentación y digitalización de tradiciones orales, cuentos y leyendas de comunidades afrocolombianas.",
    area: "Literatura",
    facultad: FACULTADES.HUMANIDADES,
    programa: "Licenciatura en Literatura y Lengua Castellana",
    costo: 10000000,
    beneficio: 22000000,
    duracion: "16 meses",
    investigadorPrincipal: "Lic. Roberto Silva",
    ods: ["ODS 11: Ciudades Sostenibles", "ODS 16: Instituciones Sólidas"],
    puntuacionPares: 73,
    enfoqueSostenibilidad: false,
    impactoSocial: "Medio"
  },
  {
    id: 9,
    nombre: "Primera Infancia: Desarrollo Cognitivo a través del Juego",
    descripcion: "Diseño de estrategias lúdicas para potenciar habilidades cognitivas en niños de 0-5 años en contextos vulnerables.",
    area: "Educación Infantil",
    facultad: FACULTADES.HUMANIDADES,
    programa: "Licenciatura en Educación Infantil",
    costo: 11000000,
    beneficio: 30000000,
    duracion: "12 meses",
    investigadorPrincipal: "Lic. Patricia Gómez",
    ods: ["ODS 4: Educación de Calidad", "ODS 1: Fin de la Pobreza"],
    puntuacionPares: 80,
    enfoqueSostenibilidad: true,
    impactoSocial: "Alto"
  },

  // FACULTAD DE DERECHO Y CIENCIAS POLÍTICAS
  {
    id: 10,
    nombre: "Acceso a la Justicia en Comunidades Rurales de Sucre",
    descripcion: "Creación de consultorios jurídicos móviles para garantizar asesoría legal gratuita en zonas apartadas.",
    area: "Derecho",
    facultad: FACULTADES.DERECHO,
    programa: "Derecho",
    costo: 19000000,
    beneficio: 48000000,
    duracion: "20 meses",
    investigadorPrincipal: "Abog. Diego Hernández",
    ods: ["ODS 16: Paz y Justicia", "ODS 10: Reducción de Desigualdades"],
    puntuacionPares: 87,
    enfoqueSostenibilidad: true,
    impactoSocial: "Muy Alto"
  },
  {
    id: 11,
    nombre: "Participación Ciudadana y Gobernanza Local",
    descripcion: "Fortalecimiento de mecanismos de participación ciudadana en la toma de decisiones municipales.",
    area: "Ciencias Políticas",
    facultad: FACULTADES.DERECHO,
    programa: "Derecho",
    costo: 13000000,
    beneficio: 28000000,
    duracion: "12 meses",
    investigadorPrincipal: "Dr. Miguel Ángel Torres",
    ods: ["ODS 16: Instituciones Sólidas", "ODS 11: Ciudades Sostenibles"],
    puntuacionPares: 75,
    enfoqueSostenibilidad: false,
    impactoSocial: "Medio"
  },

  // FACULTAD DE CIENCIAS ECONÓMICAS Y ADMINISTRATIVAS
  {
    id: 12,
    nombre: "Emprendimiento Social en Mujeres Cabeza de Familia",
    descripcion: "Programa de formación y acompañamiento para crear unidades productivas lideradas por mujeres en situación de vulnerabilidad.",
    area: "Administración",
    facultad: FACULTADES.ECONOMIA,
    programa: "Administración de Empresas",
    costo: 17000000,
    beneficio: 44000000,
    duracion: "15 meses",
    investigadorPrincipal: "Adm. Laura Ramírez",
    ods: ["ODS 5: Igualdad de Género", "ODS 8: Trabajo Decente", "ODS 1: Fin de la Pobreza"],
    puntuacionPares: 89,
    enfoqueSostenibilidad: true,
    impactoSocial: "Muy Alto"
  },
  {
    id: 13,
    nombre: "Transparencia en la Gestión Pública Municipal",
    descripcion: "Desarrollo de herramientas digitales para rendición de cuentas y control ciudadano en municipios de Sucre.",
    area: "Contaduría Pública",
    facultad: FACULTADES.ECONOMIA,
    programa: "Contaduría Pública",
    costo: 20000000,
    beneficio: 40000000,
    duracion: "16 meses",
    investigadorPrincipal: "Cont. Sergio Mendoza",
    ods: ["ODS 16: Instituciones Sólidas", "ODS 17: Alianzas"],
    puntuacionPares: 81,
    enfoqueSostenibilidad: true,
    impactoSocial: "Alto"
  },
  {
    id: 14,
    nombre: "Impacto Económico del Turismo Sostenible en el Golfo de Morrosquillo",
    descripcion: "Análisis económico y propuesta de modelo de turismo sostenible que beneficie a comunidades locales.",
    area: "Economía",
    facultad: FACULTADES.ECONOMIA,
    programa: "Economía",
    costo: 16000000,
    beneficio: 38000000,
    duracion: "14 meses",
    investigadorPrincipal: "Econ. Mónica Castro",
    ods: ["ODS 8: Trabajo Decente", "ODS 12: Producción Responsable", "ODS 14: Vida Submarina"],
    puntuacionPares: 83,
    enfoqueSostenibilidad: true,
    impactoSocial: "Alto"
  },
  {
    id: 15,
    nombre: "Modelo de Gestión Financiera para Microempresas",
    descripcion: "Diseño de herramientas de gestión financiera adaptadas a las necesidades de microempresarios locales.",
    area: "Administración",
    facultad: FACULTADES.ECONOMIA,
    programa: "Administración de Empresas",
    costo: 12000000,
    beneficio: 26000000,
    duracion: "10 meses",
    investigadorPrincipal: "Adm. Felipe Vargas",
    ods: ["ODS 8: Trabajo Decente", "ODS 9: Industria"],
    puntuacionPares: 72,
    enfoqueSostenibilidad: false,
    impactoSocial: "Medio"
  }
];

// Función para desordenar array (algoritmo Fisher-Yates)
function desordenarArray(array) {
  const arr = [...array];
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

// Exportar proyectos DESORDENADOS
export const projectsData = desordenarArray(projectsDataOrdenados);

// Función para calcular el ratio beneficio/costo
export const calcularRatio = (proyecto) => {
  return proyecto.beneficio / proyecto.costo;
};

// Función para filtrar proyectos por criterio de puntuación mínima (70 puntos)
export const proyectosElegibles = projectsData.filter(p => p.puntuacionPares >= 70);

// Estadísticas por facultad
export const getEstadisticasPorFacultad = () => {
  const stats = {};
  
  Object.values(FACULTADES).forEach(facultad => {
    const proyectosFacultad = projectsData.filter(p => p.facultad === facultad);
    stats[facultad] = {
      total: proyectosFacultad.length,
      costoTotal: proyectosFacultad.reduce((sum, p) => sum + p.costo, 0),
      promedioRatio: proyectosFacultad.reduce((sum, p) => sum + calcularRatio(p), 0) / proyectosFacultad.length
    };
  });
  
  return stats;
};