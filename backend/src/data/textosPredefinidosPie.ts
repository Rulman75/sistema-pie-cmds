export interface TextoPredefinido {
  id: string;
  titulo: string;
  diagnosticos?: string[]; // vacío o undefined = aplica a todos
  texto: string;
}

export const TEXTOS_PREDEFINIDOS_PIE: Record<string, TextoPredefinido[]> = {
  // === INFORME PSICOPEDAGÓGICO 2026 ===
  historiaEscolar: [
    {
      id: 'hist_continuidad',
      titulo: 'Continuidad PIE con asistencia regular y apoyo familiar',
      texto:
        '{{estudiante}} cursa actualmente {{curso}} en {{establecimiento}}, participando en el Programa de Integración Escolar (PIE) con diagnóstico de {{diagnostico}}. Durante el período escolar ha mantenido asistencia regular y compromiso activo de su familia con las citaciones y estrategias sugeridas.',
    },
    {
      id: 'hist_ingreso',
      titulo: 'Evaluación de Ingreso derivada desde aula regular',
      texto:
        '{{estudiante}}, estudiante de {{curso}} en {{establecimiento}}, es derivado/a por el equipo de aula para evaluación diagnóstica integral debido a barreras observadas en el acceso a los aprendizajes curriculares y en la participación escolar, contando con autorización firmada de su apoderado/a.',
    },
    {
      id: 'hist_asistencia_intermitente',
      titulo: 'Continuidad PIE con asistencia intermitente',
      texto:
        '{{estudiante}} pertenece a {{curso}} de {{establecimiento}}. Durante el año escolar presentó asistencia intermitente, lo que impactó en la continuidad de las intervenciones especializadas; no obstante, responde favorablemente cuando recibe mediación directa y rutinas estructuradas.',
    },
  ],
  analisisCognitivas: [
    {
      id: 'cog_general',
      titulo: 'Comprensión con apoyos visuales y mediación',
      texto:
        '{{estudiante}} logra comprender instrucciones simples y de mediana complejidad cuando se entregan de manera fraccionada y acompañadas de modelado o apoyos visuales. Requiere mediación en tareas de razonamiento inferencial y organización de pasos secuenciales.',
    },
    {
      id: 'cog_tea',
      titulo: 'Perfil TEA — Memoria visual destacada y anticipación',
      diagnosticos: ['TEA'],
      texto:
        'En el área cognitiva y comunicativa, {{estudiante}} presenta una marcada fortaleza en memoria visual y procesamiento concreto. Responde de forma óptima ante rutinas anticipadas y apoyos gráficos, requiriendo mediación en comprensión de lenguaje figurado, inferencias y cambios imprevistos de actividad.',
    },
    {
      id: 'cog_tl',
      titulo: 'Perfil TL — Avances comprensivos y apoyo expresivo',
      diagnosticos: ['TL', 'DISFASIA_SEVERA'],
      texto:
        'Se observan avances en la comprensión de instrucciones cotidianas y vocabulario receptivo. A nivel expresivo y morfosintáctico persisten dificultades en la estructuración de enunciados complejos y narración autónoma, beneficiándose de modelado verbal y claves visuales.',
    },
    {
      id: 'cog_dea',
      titulo: 'Perfil DEA — Lectoescritura y cálculo en desarrollo',
      diagnosticos: ['DEA'],
      texto:
        'En habilidades instrumentales, {{estudiante}} evidencia progreso en decodificación lectora y comprensión literal, presentando aún desafíos en velocidad lectora, ortografía reglada y resolución de problemas matemáticos de más de un paso. Responde positivamente al uso de material concreto y guías estructuradas.',
    },
    {
      id: 'cog_tda',
      titulo: 'Perfil TDA/TDAH — Atención sostenida y funciones ejecutivas',
      diagnosticos: ['TDA'],
      texto:
        'Presenta potencial cognitivo acorde a su nivel escolar; sin embargo, la atención sostenida y la planificación ejecutiva fluctúan frente a tareas extensas o con alta carga de estímulos. Logra mejores resultados cuando las actividades se dividen en metas breves con retroalimentación inmediata.',
    },
  ],
  analisisSocioemocionales: [
    {
      id: 'soc_positivo',
      titulo: 'Buena disposición, autoestima y vínculo con adultos',
      texto:
        '{{estudiante}} manifiesta disposición positiva hacia las actividades escolares cuando se siente acompañado/a y valorado/a. Establece vínculos afectivos respetuosos con docentes y pares, beneficiándose del refuerzo positivo constante para fortalecer su autoconfianza.',
    },
    {
      id: 'soc_regulacion',
      titulo: 'Autorregulación emocional y tolerancia a la frustración',
      texto:
        'Durante el período se observan avances progresivos en el reconocimiento de emociones y manejo de la frustración ante tareas desafiantes. Utiliza estrategias de pausa y solicita ayuda al adulto referente cuando requiere contención o apoyo emocional.',
    },
  ],
  analisisMotoras: [
    {
      id: 'mot_autonomo',
      titulo: 'Autonomía funcional acorde a su edad',
      texto:
        'Presenta adecuado desarrollo motor grueso y fino para su edad escolar, logrando autonomía en rutinas de autocuidado, manejo de útiles escolares y desplazamiento independiente dentro del establecimiento.',
    },
    {
      id: 'mot_sensorial',
      titulo: 'Sensibilidad sensorial y apoyos ambientales',
      texto:
        'Muestra autonomía en actividades cotidianas escolares, evidenciando sensibilidad ante estímulos auditivos intensos o espacios con alta aglomeración. Responde favorablemente al uso de pausas sensoriales planificadas y ubicación preferencial en el aula.',
    },
  ],
  sintesisGeneral: [
    {
      id: 'sint_avances',
      titulo: 'Fortalezas, progresos y desafíos clave del período',
      texto:
        'Fortalezas: disposición al aprendizaje con apoyos visuales, esfuerzo sostenido y vínculos positivos. Progresos: mayor autonomía en rutinas de aula y cumplimiento de metas graduales. Desafíos: consolidar comprensión inferencial, organización del tiempo y transferencia de aprendizajes a contextos nuevos.',
    },
  ],
  conclusion: [
    {
      id: 'conc_continua',
      titulo: 'Sugerencia de Continuidad en PIE próximo año escolar',
      texto:
        'En consideración a los antecedentes recopilados y a la respuesta educativa observada en {{estudiante}} durante el año escolar 2026, se evidencia un progreso favorable con los apoyos recibidos. Se sugiere su continuidad en el Programa de Integración Escolar (PIE) para el próximo período, manteniendo el trabajo colaborativo en aula común, aula de recursos y especialistas.',
    },
    {
      id: 'conc_egreso',
      titulo: 'Sugerencia de Egreso del PIE por logro de objetivos',
      texto:
        '{{estudiante}} ha alcanzado de manera consistente los objetivos planteados en su plan de apoyo, demostrando autonomía en el acceso al currículum común con estrategias diversificadas de aula (DUA). El equipo multidisciplinario sugiere el egreso del Programa de Integración Escolar, manteniendo seguimiento pedagógico preventivo.',
    },
  ],
  sugerenciasEstablecimiento: [
    {
      id: 'sug_est_1',
      titulo: 'Mantener condiciones inclusivas y articulación PIE',
      texto:
        'Asegurar espacios de trabajo colaborativo entre equipo de aula y profesionales PIE, mantener protocolos de acompañamiento emocional/conductual actualizados y resguardar apoyos de acceso en evaluaciones institucionales.',
    },
  ],
  sugerenciasEquipoAula: [
    {
      id: 'sug_aula_1',
      titulo: 'Estrategias DUA, anticipación y evaluación diversificada',
      texto:
        'Entregar instrucciones breves y modeladas, utilizar organizadores gráficos y apoyos visuales, ubicar a {{estudiante}} cerca del docente lejos de distractores, otorgar tiempo adicional en evaluaciones y retroalimentar positivamente los avances parciales.',
    },
  ],
  sugerenciasEstudiante: [
    {
      id: 'sug_estu_1',
      titulo: 'Uso de apoyos, solicitud de ayuda y hábitos de estudio',
      texto:
        'Continuar utilizando sus estrategias personales de organización y pausas cuando lo necesite, pedir ayuda oportunamente al docente o equipo PIE y participar activamente en actividades de su interés.',
    },
  ],
  sugerenciasFamilia: [
    {
      id: 'sug_fam_1',
      titulo: 'Rutinas en el hogar, asistencia y comunicación escuela-familia',
      texto:
        'Mantener rutinas diarias claras de estudio breve y descanso, resguardar asistencia regular a clases, reforzar positivamente los logros de {{estudiante}} y asistir a controles médicos/especialistas y reuniones de seguimiento del establecimiento.',
    },
  ],

  // === INFORME PARA LA FAMILIA 2026 ===
  familiaTrabajoColaborativo: [
    {
      id: 'fam_colab_1',
      titulo: 'Co-docencia, aula de recursos y equipo multidisciplinario',
      texto:
        'Durante el año escolar {{estudiante}} recibirá apoyos en sala de clases mediante co-docencia entre docente de aula regular y educador/a diferencial, sesiones focalizadas en aula de recursos y articulación periódica con el equipo multidisciplinario PIE y la familia.',
    },
  ],
  familiaApoyosHogar: [
    {
      id: 'fam_hogar_1',
      titulo: 'Acompañamiento afectivo, hábitos y asistencia regular',
      texto:
        'Favorecer un ambiente afectivo y positivo que fortalezca la autoestima de {{estudiante}}, mantener horarios estables de descanso y tareas escolares breves, asegurar la asistencia regular a clases y mantener comunicación fluida con el equipo PIE.',
    },
  ],
  familiaAcuerdos: [
    {
      id: 'fam_acuerdos_1',
      titulo: 'Compromisos mutuos escuela y familia',
      texto:
        'La escuela se compromete a implementar las estrategias diversificadas y apoyos PIE informados, comunicando periódicamente los avances. La familia se compromete a apoyar las rutinas en el hogar, resguardar la asistencia regular, asistir a las entrevistas de seguimiento y entregar oportunamente informes médicos o externos.',
    },
  ],

  // === PAI & PACI DECRETO 83 ===
  duaRepresentacion: [
    {
      id: 'dua_rep_1',
      titulo: 'Apoyos visuales, lenguaje claro y material concreto',
      texto:
        'Uso de pictogramas, esquemas visuales, subrayado de palabras clave, lectura guiada de instrucciones y material concreto manipulable para presentar nuevos contenidos.',
    },
  ],
  duaExpresion: [
    {
      id: 'dua_exp_1',
      titulo: 'Múltiples formatos de respuesta y evaluación',
      texto:
        'Permitir respuestas orales complementarias, organizadores gráficos, uso de apoyo tecnológico/calculadora cuando corresponda y evaluaciones con ítems graduados.',
    },
  ],
  duaCompromiso: [
    {
      id: 'dua_comp_1',
      titulo: 'Anticipación de rutinas, metas breves y refuerzo positivo',
      texto:
        'Anticipación visual de la jornada, división de tareas en bloques cortos con metas alcanzables, incorporación de intereses personales del estudiante y refuerzo positivo inmediato.',
    },
  ],
  paciPromocion: [
    {
      id: 'paci_prom_1',
      titulo: 'Criterios Decreto 67 y Decreto 83',
      texto:
        'La evaluación y promoción de {{estudiante}} se regirá por el Decreto N° 67/2018 y Decreto Exento N° 83/2015, considerando los objetivos de aprendizaje adecuados y los logros alcanzados respecto a su Plan de Adecuación Curricular Individual (PACI).',
    },
  ],
};
