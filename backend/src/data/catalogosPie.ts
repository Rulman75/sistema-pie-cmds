import { CodigoDiagnosticoD170, EspecialidadPIE, TipoNEE } from '@prisma/client';

export interface IndicadorPauta {
  id: string;
  texto: string;
}

export const ESCALA_PAUTA_DOCENTE = [
  { codigo: '1', label: 'En inicio', descripcion: 'El/la estudiante aún no cumple el indicador de forma independiente y requiere apoyo permanente.' },
  { codigo: '2', label: 'En desarrollo', descripcion: 'El/la estudiante cumple el indicador en algunas ocasiones o requiere apoyo frecuente.' },
  { codigo: '3', label: 'Logrado', descripcion: 'El/la estudiante cumple el indicador de manera constante y autónoma, o con los apoyos necesarios.' },
  { codigo: 'NO', label: 'No Observado', descripcion: 'No se dispone de evidencia observable durante el período evaluado.' },
] as const;

export const PAUTA_PEDAGOGICA_INDICADORES: IndicadorPauta[] = [
  { id: 'ped_1', texto: 'Demuestra comprensión de instrucciones orales, escritas o en lengua de señas, respondiendo a ellas de acuerdo con sus posibilidades comunicativas y utilizando los apoyos necesarios.' },
  { id: 'ped_2', texto: 'Manifiesta disposición para el aprendizaje, prestando atención a quien conduce la actividad y mostrando interés por las tareas.' },
  { id: 'ped_3', texto: 'Mantiene la atención en las actividades, con o sin apoyo, durante períodos adecuados a su edad, características y necesidades educativas.' },
  { id: 'ped_4', texto: 'Organiza su tiempo y materiales para iniciar, desarrollar y concluir una actividad, demostrando progresiva autonomía en función de los apoyos que requiere.' },
  { id: 'ped_5', texto: 'Utiliza estrategias personales o apoyos disponibles para resolver dificultades, solicitando colaboración cuando lo necesita o respondiendo positivamente al acompañamiento del adulto.' },
  { id: 'ped_6', texto: 'Participa en actividades grupales, colaborando según sus posibilidades, respetando turnos, aportando ideas o interactuando con sus pares con apoyo si es necesario.' },
  { id: 'ped_7', texto: 'Muestra iniciativa en el desarrollo de tareas, proponiendo ideas, alternativas o formas propias de realizar una actividad, con o sin mediación del adulto.' },
  { id: 'ped_8', texto: 'Expresa ideas, emociones o experiencias a través de diversos lenguajes (oral, escrito, gestual, plástico o tecnológico), utilizando los apoyos comunicativos pertinentes.' },
  { id: 'ped_9', texto: 'Evidencia avances en la ejecución de tareas escolares, mostrando esfuerzo, persistencia y sentido de logro, considerando su punto de partida y los apoyos recibidos.' },
  { id: 'ped_10', texto: 'Reflexiona sobre su propio proceso de aprendizaje, reconociendo sus logros y desafíos con apoyo del adulto o mediante estrategias de autorreflexión adaptadas a sus necesidades.' },
];

export const PAUTA_SOCIAL_INDICADORES: IndicadorPauta[] = [
  { id: 'soc_1', texto: 'Atiende y muestra interés ante las interacciones comunicativas (conversaciones, exposiciones o gestos) utilizando los medios de comunicación que le resultan accesibles.' },
  { id: 'soc_2', texto: 'Participa en intercambios comunicativos, respetando turnos e interviniendo mediante lenguaje oral, señas, gestos, apoyos visuales o sistemas aumentativos y alternativos de comunicación.' },
  { id: 'soc_3', texto: 'Colabora y participa en actividades grupales o de juego colectivo, de acuerdo con sus intereses, posibilidades y utilizando los apoyos necesarios.' },
  { id: 'soc_4', texto: 'Inicia interacciones sociales (conversaciones, juegos o gestos de acercamiento) y propone ideas o acciones en actividades compartidas, mostrando disposición e iniciativa para participar con otros.' },
  { id: 'soc_5', texto: 'Participa en la organización de juegos o tareas, expresando sus ideas, escuchando a otros y negociando acuerdos, con o sin apoyo según sus necesidades.' },
  { id: 'soc_6', texto: 'Recibe y responde a comentarios, críticas o sugerencias de sus pares o adultos, adaptando su conducta o expresando su punto de vista de forma respetuosa.' },
  { id: 'soc_7', texto: 'Solicita ayuda o colaboración cuando la necesita, utilizando las formas de comunicación disponibles y adecuadas a su contexto.' },
  { id: 'soc_8', texto: 'Acepta ayuda o acompañamiento de sus pares o adultos, mostrando disposición para el trabajo colaborativo y la interacción positiva.' },
  { id: 'soc_9', texto: 'Establece y mantiene vínculos positivos con sus compañeros, participando en interacciones sociales significativas y desarrollando sentido de pertenencia al grupo.' },
  { id: 'soc_10', texto: 'Reconoce y expresa emociones propias y de otros durante las interacciones, mostrando empatía y ajustando su conducta de manera respetuosa.' },
];

export const CHECKLIST_EXPEDIENTE_ITEMS = [
  { key: 'autorizacionFamilia', label: 'Autorización de Evaluación (Familia)', obligatorio: true },
  { key: 'poderSimple', label: 'Poder Simple Apoderado Suplente (si aplica)', obligatorio: false },
  { key: 'anamnesis', label: 'Anamnesis Completa', obligatorio: true },
  { key: 'evaluacionSalud', label: 'Valoración de Salud (FU Salud 2024)', obligatorio: true },
  { key: 'informePsicopedagogico', label: 'Informe Evaluación Psicopedagógica 2026 + Pauta Docente', obligatorio: true },
  { key: 'informesEspecialistas', label: 'Informes de Especialistas según Diagnóstico', obligatorio: true },
  { key: 'informeFamilia', label: 'Informe para la Familia 2026 (Firmado)', obligatorio: true },
  { key: 'fuReevaluacion', label: 'Formulario Único de Síntesis de Reevaluación (Cierre D° 170)', obligatorio: true },
] as const;

export const INSTRUMENTOS_SUGERIDOS = [
  'Batería Psicopedagógica EVALÚA (0 a 10)',
  'Batería Psicopedagógica EVALEC',
  'Escala de Inteligencia de Wechsler para Niños (WISC-V)',
  'Escala de Inteligencia de Wechsler para Preescolar (WPPSI-IV)',
  'Escala de Conducta Adaptativa Vineland-3 / ICAP',
  'Escala de Observación para el Diagnóstico del Autismo (ADOS-2)',
  'Entrevista para el Diagnóstico del Autismo (ADI-R)',
  'Test para la Comprensión Auditiva del Lenguaje (TECAL)',
  'Test Exploratorio de Gramática Española (STSG)',
  'Test para Evaluar Procesos de Simplificación Fonológica (TEPROSIF-R)',
  'Evaluación del Lenguaje IDTEL / CELF-5',
  'Escala de Conners (Docentes y Padres)',
  'Pauta de Evaluación y Observación Pedagógica en Contexto Escolar 2026',
  'Evaluación Perfil Sensorial (Winnie Dunn)',
  'Evaluación Funcional Motora / Kinesiológica',
];

export interface FuFieldDef {
  key: string;
  label: string;
  type: 'textarea' | 'text' | 'select' | 'date' | 'checkbox_group';
  placeholder?: string;
  options?: string[];
  required?: boolean;
}

export interface FuSectionDef {
  id: string;
  titulo: string;
  descripcion: string;
  especialidadesSugeridas: EspecialidadPIE[];
  campos: FuFieldDef[];
}

export interface DiagnosticoD170Def {
  codigo: CodigoDiagnosticoD170;
  tipoNee: TipoNEE;
  nombreCorto: string;
  nombreOficialSinSiglas: string;
  normativa: string;
  especialidadesClave: EspecialidadPIE[];
  seccionesEspecificas: FuSectionDef[];
}

const SECCION_PROCESO_REEVALUACION: FuSectionDef = {
  id: 'sintesis_reevaluacion',
  titulo: 'I. Síntesis del Proceso de Reevaluación y Progresos del Período',
  descripcion: 'Evaluación global de los avances logrados respecto a los objetivos planteados en el período escolar.',
  especialidadesSugeridas: ['EDUCADOR_DIFERENCIAL', 'PSICOPEDAGOGO', 'COORDINACION_PIE'],
  campos: [
    { key: 'fechaEvaluacionAnterior', label: 'Fecha de evaluación diagnóstica anterior', type: 'date' },
    { key: 'instrumentosReevaluacion', label: 'Instrumentos, pruebas y procedimientos aplicados en la reevaluación', type: 'textarea', placeholder: 'Indique pruebas estandarizadas, pautas pedagógicas, entrevistas y observaciones clínicas utilizadas.' },
    { key: 'avancesCurriculares', label: 'Progresos en el aprendizaje curricular y respuesta a las estrategias diversificadas', type: 'textarea' },
    { key: 'factoresContextuales', label: 'Factores del contexto escolar y familiar que favorecieron o dificultaron los avances', type: 'textarea' },
  ],
};

const SECCION_APOYOS_Y_PROYECCION: FuSectionDef = {
  id: 'apoyos_proyeccion',
  titulo: 'III. Efectividad de los Apoyos Entregados y Proyección para el Próximo Período',
  descripcion: 'Evaluación del impacto de los apoyos PIE y determinación interdisciplinaria de continuidad o egreso.',
  especialidadesSugeridas: ['COORDINACION_PIE', 'EDUCADOR_DIFERENCIAL', 'PSICOLOGO'],
  campos: [
    { key: 'efectividadApoyos', label: 'Evaluación de la efectividad de los apoyos entregados durante el año (aula común, aula de recursos, especialistas)', type: 'textarea' },
    { key: 'requiereAdecuacionCurricular', label: '¿Requiere Plan de Adecuación Curricular Individual (PACI) próximo período?', type: 'select', options: ['No requiere PACI (solo estrategias DUA/PAI)', 'Sí — Adecuación de Acceso', 'Sí — Adecuación en Objetivos de Aprendizaje (OA)'] },
    { key: 'apoyosProximoPeriodo', label: 'Apoyos especializados, horas y estrategias sugeridas para el próximo año escolar', type: 'textarea' },
    { key: 'fundamentoDecision', label: 'Fundamento técnico interdisciplinario de la decisión (Continuidad / Egreso / Cambio de diagnóstico)', type: 'textarea', required: true },
  ],
};

export const DIAGNOSTICOS_D170: Record<CodigoDiagnosticoD170, DiagnosticoD170Def> = {
  TL: {
    codigo: 'TL',
    tipoNee: 'NEET',
    nombreCorto: 'Trastorno del Lenguaje (TL)',
    nombreOficialSinSiglas: 'Trastorno del Lenguaje',
    normativa: 'Decreto Supremo N° 170/2009 — Actualización MINEDUC TL (ex TEL)',
    especialidadesClave: ['FONOAUDIOLOGO', 'EDUCADOR_DIFERENCIAL'],
    seccionesEspecificas: [
      {
        id: 'reevaluacion_fonoaudiologica_tl',
        titulo: 'II. Reevaluación Fonoaudiológica — Trastorno del Lenguaje',
        descripcion: 'Resultados actualizados de los niveles del lenguaje y clasificación vigente.',
        especialidadesSugeridas: ['FONOAUDIOLOGO'],
        campos: [
          { key: 'tipoTlActual', label: 'Tipo de Trastorno del Lenguaje en reevaluación', type: 'select', options: ['Trastorno del Lenguaje Expresivo', 'Trastorno del Lenguaje Mixto (Receptivo-Expresivo)', 'Superado / Egreso por criterios lingüísticos'] },
          { key: 'puntajesPruebasLenguaje', label: 'Resultados de pruebas aplicadas (TEPROSIF-R, TECAL, STSG, IDTEL, CELF-5 u otras)', type: 'textarea' },
          { key: 'nivelesLenguaje', label: 'Análisis por niveles: Fonológico, Morfosintáctico, Léxico-Semántico y Pragmático', type: 'textarea' },
          { key: 'criterioContinuidadFono', label: 'Conclusión fonoaudiológica y criterios de continuidad o egreso', type: 'textarea' },
        ],
      },
    ],
  },
  DEA: {
    codigo: 'DEA',
    tipoNee: 'NEET',
    nombreCorto: 'Dificultades Específicas del Aprendizaje (DEA)',
    nombreOficialSinSiglas: 'Dificultades Específicas del Aprendizaje',
    normativa: 'Decreto Supremo N° 170/2009 — NEET',
    especialidadesClave: ['EDUCADOR_DIFERENCIAL', 'PSICOPEDAGOGO'],
    seccionesEspecificas: [
      {
        id: 'reevaluacion_psicopedagogica_dea',
        titulo: 'II. Reevaluación Psicopedagógica — Dificultades Específicas del Aprendizaje',
        descripcion: 'Desempeño actualizado en lectura, escritura y/o cálculo.',
        especialidadesSugeridas: ['EDUCADOR_DIFERENCIAL', 'PSICOPEDAGOGO'],
        campos: [
          { key: 'areasComprometidas', label: 'Áreas comprometidas', type: 'checkbox_group', options: ['Lectura (decodificación / comprensión)', 'Escritura (ortografía / grafomotricidad / composición)', 'Matemáticas / Cálculo y resolución de problemas'] },
          { key: 'resultadosBateriasDea', label: 'Resultados cuantitativos y cualitativos de baterías psicopedagógicas (EVALÚA, EVALEC, etc.)', type: 'textarea' },
          { key: 'desfaseCurricular', label: 'Nivel de desfase curricular observado respecto al curso actual', type: 'textarea' },
        ],
      },
    ],
  },
  TDA: {
    codigo: 'TDA',
    tipoNee: 'NEET',
    nombreCorto: 'Déficit Atencional (TDA / TDAH)',
    nombreOficialSinSiglas: 'Trastorno de Déficit Atencional con o sin Hiperactividad o Trastorno Hipercinético',
    normativa: 'Decreto Supremo N° 170/2009 — NEET',
    especialidadesClave: ['PSICOLOGO', 'EDUCADOR_DIFERENCIAL'],
    seccionesEspecificas: [
      {
        id: 'reevaluacion_tda',
        titulo: 'II. Reevaluación Clínica, Conductual y Pedagógica — TDA / TDAH',
        descripcion: 'Seguimiento médico-neurológico, autorregulación atencional y conducta escolar.',
        especialidadesSugeridas: ['PSICOLOGO', 'EDUCADOR_DIFERENCIAL'],
        campos: [
          { key: 'subtipoTda', label: 'Presentación predominante', type: 'select', options: ['Predominio Déficit de Atención', 'Predominio Hiperactivo-Impulsivo', 'Presentación Combinada', 'En remisión / Egreso'] },
          { key: 'controlMedico', label: 'Control médico/neurológico vigente y tratamiento (si aplica)', type: 'textarea' },
          { key: 'escalasConductuales', label: 'Resultados de escalas conductuales y funciones ejecutivas (Conners, observación de aula)', type: 'textarea' },
        ],
      },
    ],
  },
  FIL_NEET: {
    codigo: 'FIL_NEET',
    tipoNee: 'NEET',
    nombreCorto: 'Capacidad Intelectual y Funcionamiento Adaptativo (NEET)',
    nombreOficialSinSiglas: 'Capacidad Intelectual en Rango Límite con Limitaciones Significativas en la Conducta Adaptativa',
    normativa: 'Decreto Supremo N° 170/2009 — NEET',
    especialidadesClave: ['PSICOLOGO', 'EDUCADOR_DIFERENCIAL'],
    seccionesEspecificas: [
      {
        id: 'reevaluacion_fil_neet',
        titulo: 'II. Reevaluación Psicológica y Adaptativa — Rango Límite (NEET)',
        descripcion: 'Resultados psicométricos de funcionamiento intelectual y conducta adaptativa.',
        especialidadesSugeridas: ['PSICOLOGO'],
        campos: [
          { key: 'fechaEvaluacionPsicometrica', label: 'Fecha última evaluación intelectual (WISC-V / WAIS-IV)', type: 'date' },
          { key: 'resultadosCognitivos', label: 'Síntesis de índices cognitivos y CI Total', type: 'textarea' },
          { key: 'conductaAdaptativa', label: 'Evaluación de conducta adaptativa (conceptual, social y práctica)', type: 'textarea' },
        ],
      },
    ],
  },
  DI_NEEP: {
    codigo: 'DI_NEEP',
    tipoNee: 'NEEP',
    nombreCorto: 'Capacidad Intelectual y Funcionamiento Adaptativo (NEEP)',
    nombreOficialSinSiglas: 'Discapacidad Intelectual',
    normativa: 'Decreto Supremo N° 170/2009 — NEEP',
    especialidadesClave: ['PSICOLOGO', 'EDUCADOR_DIFERENCIAL', 'TERAPEUTA_OCUPACIONAL'],
    seccionesEspecificas: [
      {
        id: 'reevaluacion_di_neep',
        titulo: 'II. Reevaluación Integral — Discapacidad Intelectual (NEEP)',
        descripcion: 'Funcionamiento intelectual, habilidades adaptativas e intensidad de apoyos requeridos.',
        especialidadesSugeridas: ['PSICOLOGO', 'TERAPEUTA_OCUPACIONAL'],
        campos: [
          { key: 'nivelApoyos', label: 'Intensidad de apoyos requeridos', type: 'select', options: ['Intermitente', 'Limitado', 'Extenso', 'Generalizado'] },
          { key: 'evaluacionIntelectual', label: 'Síntesis evaluación psicométrica vigente (vigencia máx. 2 años)', type: 'textarea' },
          { key: 'habilidadesAdaptativas', label: 'Progresos en habilidades conceptuales, sociales y prácticas / autonomía funcional', type: 'textarea' },
        ],
      },
    ],
  },
  DISC_MOTORA: {
    codigo: 'DISC_MOTORA',
    tipoNee: 'NEEP',
    nombreCorto: 'Discapacidad Motora',
    nombreOficialSinSiglas: 'Discapacidad Motora',
    normativa: 'Decreto Supremo N° 170/2009 — NEEP',
    especialidadesClave: ['KINESIOLOGO', 'TERAPEUTA_OCUPACIONAL', 'EDUCADOR_DIFERENCIAL'],
    seccionesEspecificas: [
      {
        id: 'reevaluacion_motora',
        titulo: 'II. Reevaluación Funcional, Kinesiológica y de Accesibilidad — Discapacidad Motora',
        descripcion: 'Movilidad, control postural, ayudas técnicas y accesibilidad del entorno escolar.',
        especialidadesSugeridas: ['KINESIOLOGO', 'TERAPEUTA_OCUPACIONAL'],
        campos: [
          { key: 'evaluacionMotoraFuncional', label: 'Estado motor actual (motricidad gruesa, fina, control postural y desplazamiento)', type: 'textarea' },
          { key: 'ayudasTecnicas', label: 'Ayudas técnicas, órtesis, mobiliario adaptado y adecuaciones de acceso', type: 'textarea' },
          { key: 'autonomiaActividades', label: 'Autonomía en actividades de la vida diaria escolar y participación en aula', type: 'textarea' },
        ],
      },
    ],
  },
  DISC_VISUAL: {
    codigo: 'DISC_VISUAL',
    tipoNee: 'NEEP',
    nombreCorto: 'Discapacidad Visual',
    nombreOficialSinSiglas: 'Discapacidad Visual',
    normativa: 'Decreto Supremo N° 170/2009 — NEEP',
    especialidadesClave: ['EDUCADOR_DIFERENCIAL', 'TERAPEUTA_OCUPACIONAL'],
    seccionesEspecificas: [
      {
        id: 'reevaluacion_visual',
        titulo: 'II. Reevaluación Funcional de la Visión y Accesibilidad — Discapacidad Visual',
        descripcion: 'Grado de visión funcional, uso de Braille/macrotipo y orientación y movilidad.',
        especialidadesSugeridas: ['EDUCADOR_DIFERENCIAL', 'TERAPEUTA_OCUPACIONAL'],
        campos: [
          { key: 'condicionVisual', label: 'Condición visual y control oftalmológico vigente', type: 'select', options: ['Baja Visión', 'Ceguera Total'] },
          { key: 'recursosAccesoVisual', label: 'Uso de apoyos ópticos, macrotipo, Braille, lectores de pantalla o tiflotecnología', type: 'textarea' },
          { key: 'orientacionMovilidad', label: 'Progresos en orientación, movilidad y autonomía en el establecimiento', type: 'textarea' },
        ],
      },
    ],
  },
  DISC_AUDITIVA: {
    codigo: 'DISC_AUDITIVA',
    tipoNee: 'NEEP',
    nombreCorto: 'Discapacidad Auditiva',
    nombreOficialSinSiglas: 'Discapacidad Auditiva',
    normativa: 'Decreto Supremo N° 170/2009 — NEEP',
    especialidadesClave: ['FONOAUDIOLOGO', 'EDUCADOR_DIFERENCIAL'],
    seccionesEspecificas: [
      {
        id: 'reevaluacion_auditiva',
        titulo: 'II. Reevaluación Audiológica y Comunicativa — Discapacidad Auditiva',
        descripcion: 'Seguimiento otorrinolaringológico, uso de audífonos/implante y modalidad comunicativa.',
        especialidadesSugeridas: ['FONOAUDIOLOGO', 'EDUCADOR_DIFERENCIAL'],
        campos: [
          { key: 'modalidadComunicativa', label: 'Modalidad comunicativa principal', type: 'select', options: ['Lengua de Señas Chilena (LSCh)', 'Bilingüe (LSCh + Español escrito/oral)', 'Lenguaje Oral con apoyo auditivo/lectura labial'] },
          { key: 'implementacionAuditiva', label: 'Uso y mantenimiento de audífonos, implante coclear o sistema FM y audiometría vigente', type: 'textarea' },
          { key: 'desarrolloComunicativo', label: 'Avances en comunicación, comprensión y participación con pares', type: 'textarea' },
        ],
      },
    ],
  },
  DISC_MULTIPLE: {
    codigo: 'DISC_MULTIPLE',
    tipoNee: 'NEEP',
    nombreCorto: 'Discapacidad Múltiple',
    nombreOficialSinSiglas: 'Discapacidad Múltiple',
    normativa: 'Decreto Supremo N° 170/2009 — NEEP',
    especialidadesClave: ['EDUCADOR_DIFERENCIAL', 'TERAPEUTA_OCUPACIONAL', 'KINESIOLOGO', 'FONOAUDIOLOGO'],
    seccionesEspecificas: [
      {
        id: 'reevaluacion_multiple',
        titulo: 'II. Reevaluación Ecológico-Funcional Interdisciplinaria — Discapacidad Múltiple',
        descripcion: 'Valoración integral de comunicación alternativa, funcionalidad motora, sensorial y salud.',
        especialidadesSugeridas: ['EDUCADOR_DIFERENCIAL', 'TERAPEUTA_OCUPACIONAL', 'KINESIOLOGO', 'FONOAUDIOLOGO'],
        campos: [
          { key: 'perfilSensorialMotor', label: 'Perfil motor, sensorial y condiciones médicas asociadas relevantes', type: 'textarea' },
          { key: 'comunicacionAumentativa', label: 'Sistemas de comunicación aumentativa y alternativa (SAAC) y respuestas comunicativas', type: 'textarea' },
          { key: 'participacionAutonomia', label: 'Objetivos funcionales de participación, bienestar y calidad de vida alcanzados', type: 'textarea' },
        ],
      },
    ],
  },
  TEA: {
    codigo: 'TEA',
    tipoNee: 'NEEP',
    nombreCorto: 'Trastorno del Espectro Autista (TEA)',
    nombreOficialSinSiglas: 'Trastorno del Espectro Autista',
    normativa: 'Decreto Supremo N° 170/2009 y Ley N° 21.545 (Ley TEA)',
    especialidadesClave: ['PSICOLOGO', 'TERAPEUTA_OCUPACIONAL', 'FONOAUDIOLOGO', 'EDUCADOR_DIFERENCIAL'],
    seccionesEspecificas: [
      {
        id: 'reevaluacion_tea_comunicacion_social',
        titulo: 'II-A. Reevaluación Comunicación Social e Interacción — TEA (Ley 21.545)',
        descripcion: 'Avances en comunicación pragmática, SAAC, reciprocidad socioemocional y vínculos.',
        especialidadesSugeridas: ['FONOAUDIOLOGO', 'PSICOLOGO'],
        campos: [
          { key: 'nivelApoyoTea', label: 'Nivel de apoyo actual requerido', type: 'select', options: ['Grado 1 (Requiere apoyo)', 'Grado 2 (Requiere apoyo notable)', 'Grado 3 (Requiere apoyo muy notable)'] },
          { key: 'comunicacionPragmatica', label: 'Evaluación de comunicación social, lenguaje pragmático y/o uso de SAAC', type: 'textarea' },
          { key: 'interaccionSocioemocional', label: 'Interacción con pares, comprensión social y manejo emocional', type: 'textarea' },
        ],
      },
      {
        id: 'reevaluacion_tea_sensorial_regulacion',
        titulo: 'II-B. Perfil Sensorial, Flexibilidad y Plan de Acompañamiento Emocional y Conductual (PAEC)',
        descripcion: 'Integración sensorial, desregulaciones emocionales/conductuales (DEC) y estrategias efectivas.',
        especialidadesSugeridas: ['TERAPEUTA_OCUPACIONAL', 'PSICOLOGO', 'EDUCADOR_DIFERENCIAL'],
        campos: [
          { key: 'perfilSensorial', label: 'Perfil de procesamiento sensorial y adecuaciones ambientales requeridas', type: 'textarea' },
          { key: 'regulacionPaec', label: 'Evaluación del PAEC, manejo de episodios de desregulación emocional/conductual (DEC) y flexibilidad cognitiva', type: 'textarea' },
        ],
      },
    ],
  },
  DISFASIA_SEVERA: {
    codigo: 'DISFASIA_SEVERA',
    tipoNee: 'NEEP',
    nombreCorto: 'Disfasia Severa / Trastorno Complejo del Lenguaje',
    nombreOficialSinSiglas: 'Disfasia Severa o Trastorno Complejo o Central del Lenguaje',
    normativa: 'Decreto Supremo N° 170/2009 — NEEP',
    especialidadesClave: ['FONOAUDIOLOGO', 'PSICOLOGO', 'EDUCADOR_DIFERENCIAL'],
    seccionesEspecificas: [
      {
        id: 'reevaluacion_disfasia',
        titulo: 'II. Reevaluación Fonoaudiológica y Neuropsicológica — Disfasia Severa',
        descripcion: 'Comprensión y expresión severamente comprometidas, uso de SAAC y acceso curricular.',
        especialidadesSugeridas: ['FONOAUDIOLOGO', 'PSICOLOGO'],
        campos: [
          { key: 'evaluacionLenguajeComplejo', label: 'Resultados evaluación fonoaudiológica especializada (comprensión y expresión)', type: 'textarea' },
          { key: 'estrategiasComunicativas', label: 'Estrategias comunicativas alternativas/aumentativas y apoyos visuales implementados', type: 'textarea' },
          { key: 'impactoAprendizaje', label: 'Impacto en el acceso a la lectoescritura y objetivos curriculares', type: 'textarea' },
        ],
      },
    ],
  },
};

export function getEsquemaFormularioUnico(codigo: CodigoDiagnosticoD170): {
  meta: DiagnosticoD170Def;
  secciones: FuSectionDef[];
} {
  const meta = DIAGNOSTICOS_D170[codigo];
  return {
    meta,
    secciones: [
      SECCION_PROCESO_REEVALUACION,
      ...meta.seccionesEspecificas,
      SECCION_APOYOS_Y_PROYECCION,
    ],
  };
}

export const LISTADO_DIAGNOSTICOS_D170 = Object.values(DIAGNOSTICOS_D170);
