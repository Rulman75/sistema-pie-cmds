export interface SubpruebaPlantilla {
  nombre: string;
  puntajeMaximo: number;
}

export interface BateriaPlantilla {
  codigo: string;
  nombre: string;
  areaEvaluada: 'PSICOPEDAGOGICA' | 'COGNITIVA' | 'LENGUAJE' | 'SENSORIAL_MOTORA' | 'SOCIOEMOCIONAL';
  tipoEscala: 'PORCENTAJE' | 'ESTANDAR_100';
  descripcion: string;
  subpruebas: SubpruebaPlantilla[];
}

export const PLANTILLAS_BATERIAS: BateriaPlantilla[] = [
  {
    codigo: 'EVALUA',
    nombre: 'Batería Psicopedagógica EVALÚA (Registro de Subtests)',
    areaEvaluada: 'PSICOPEDAGOGICA',
    tipoEscala: 'PORCENTAJE',
    descripcion: 'Registro estructurado de bases del razonamiento, lectura, escritura y aprendizajes matemáticos.',
    subpruebas: [
      { nombre: 'Memoria y Atención', puntajeMaximo: 100 },
      { nombre: 'Bases del Razonamiento (Reflexividad / Analogías / Org. Perceptiva)', puntajeMaximo: 100 },
      { nombre: 'Comprensión Lectora', puntajeMaximo: 100 },
      { nombre: 'Exactitud y Velocidad Lectora', puntajeMaximo: 100 },
      { nombre: 'Escritura (Ortografía y Expresión Escrita)', puntajeMaximo: 100 },
      { nombre: 'Cálculo y Numeración', puntajeMaximo: 100 },
      { nombre: 'Resolución de Problemas Matemáticos', puntajeMaximo: 100 },
    ],
  },
  {
    codigo: 'WISC_V',
    nombre: 'Escala de Inteligencia Wechsler (WISC-V — Índices Compuestos)',
    areaEvaluada: 'COGNITIVA',
    tipoEscala: 'ESTANDAR_100',
    descripcion: 'Tabulación de puntajes compuestos estándar (Media 100, DE 15) para perfil cognitivo.',
    subpruebas: [
      { nombre: 'Comprensión Verbal (ICV)', puntajeMaximo: 160 },
      { nombre: 'Visoespacial (IVE)', puntajeMaximo: 160 },
      { nombre: 'Razonamiento Fluido (IRF)', puntajeMaximo: 160 },
      { nombre: 'Memoria de Trabajo (IMT)', puntajeMaximo: 160 },
      { nombre: 'Velocidad de Procesamiento (IVP)', puntajeMaximo: 160 },
      { nombre: 'Coeficiente Intelectual Total (CIT)', puntajeMaximo: 160 },
    ],
  },
  {
    codigo: 'LENGUAJE_FONO',
    nombre: 'Batería Fonoaudiológica Integral (TECAL / STSG / TEPROSIF-R)',
    areaEvaluada: 'LENGUAJE',
    tipoEscala: 'PORCENTAJE',
    descripcion: 'Perfil de desempeño en niveles fonológico, morfosintáctico, léxico-semántico y pragmático.',
    subpruebas: [
      { nombre: 'Nivel Fonológico (TEPROSIF-R / Discriminación)', puntajeMaximo: 100 },
      { nombre: 'Comprensión Auditiva del Lenguaje (TECAL)', puntajeMaximo: 100 },
      { nombre: 'Morfosintaxis Receptiva (STSG-R)', puntajeMaximo: 100 },
      { nombre: 'Morfosintaxis Expresiva (STSG-E)', puntajeMaximo: 100 },
      { nombre: 'Nivel Léxico-Semántico', puntajeMaximo: 100 },
      { nombre: 'Nivel Pragmático y Comunicación Social', puntajeMaximo: 100 },
    ],
  },
  {
    codigo: 'LECTURA_INFORMAL',
    nombre: 'Pauta Informal de Lectura y Escritura (CMDS)',
    areaEvaluada: 'PSICOPEDAGOGICA',
    tipoEscala: 'PORCENTAJE',
    descripcion: 'Evaluación informal de acceso al código lector, fluidez, comprensión y producción escrita.',
    subpruebas: [
      { nombre: 'Conciencia Fonológica y Decodificación', puntajeMaximo: 20 },
      { nombre: 'Fluidez y Prosodia Lectora', puntajeMaximo: 20 },
      { nombre: 'Comprensión Literal', puntajeMaximo: 20 },
      { nombre: 'Comprensión Inferencial y Crítica', puntajeMaximo: 20 },
      { nombre: 'Producción Escrita y Coherencia', puntajeMaximo: 20 },
    ],
  },
  {
    codigo: 'CALCULO_INFORMAL',
    nombre: 'Pauta Informal de Cálculo y Resolución de Problemas (CMDS)',
    areaEvaluada: 'PSICOPEDAGOGICA',
    tipoEscala: 'PORCENTAJE',
    descripcion: 'Evaluación informal de numeración, operatoria básica y resolución de problemas cotidianos.',
    subpruebas: [
      { nombre: 'Numeración y Valor Posicional', puntajeMaximo: 20 },
      { nombre: 'Cálculo Mental y Operatoria Aditiva', puntajeMaximo: 20 },
      { nombre: 'Operatoria Multiplicativa / Fracciones', puntajeMaximo: 20 },
      { nombre: 'Resolución de Problemas Matemáticos', puntajeMaximo: 20 },
      { nombre: 'Geometría y Medición', puntajeMaximo: 20 },
    ],
  },
  {
    codigo: 'PERFIL_SENSORIAL',
    nombre: 'Evaluación Funcional y Perfil Sensorial (Terapia Ocupacional)',
    areaEvaluada: 'SENSORIAL_MOTORA',
    tipoEscala: 'PORCENTAJE',
    descripcion: 'Perfil de procesamiento sensorial, motricidad fina/gruesa y autonomía escolar.',
    subpruebas: [
      { nombre: 'Procesamiento Auditivo y Visual', puntajeMaximo: 100 },
      { nombre: 'Procesamiento Táctil y Propioceptivo', puntajeMaximo: 100 },
      { nombre: 'Motricidad Fina y Grafomotricidad', puntajeMaximo: 100 },
      { nombre: 'Motricidad Gruesa y Equilibrio', puntajeMaximo: 100 },
      { nombre: 'Autonomía Funcional y Rutinas Escolares', puntajeMaximo: 100 },
    ],
  },
];

export function clasificarPorcentaje(pct: number): string {
  if (pct >= 80) return 'Logrado';
  if (pct >= 60) return 'Medianamente Logrado';
  if (pct >= 40) return 'En Desarrollo';
  return 'Por Lograr';
}

export function clasificarEstandar100(score: number): string {
  if (score >= 130) return 'Muy Superior';
  if (score >= 120) return 'Superior';
  if (score >= 110) return 'Promedio Alto';
  if (score >= 90) return 'Promedio';
  if (score >= 80) return 'Promedio Bajo';
  if (score >= 70) return 'Rango Límite';
  return 'Muy Bajo';
}

export interface SubpruebaInput {
  nombre: string;
  puntajeBruto: number;
  puntajeMaximo: number;
}

export interface SubpruebaTabulada extends SubpruebaInput {
  porcentajeLogro: number;
  categoria: string;
}

export function tabularSubpruebas(
  subpruebas: SubpruebaInput[],
  tipoEscala: 'PORCENTAJE' | 'ESTANDAR_100'
): { subpruebas: SubpruebaTabulada[]; puntajeGlobal: number; categoriaGlobal: string } {
  const tabuladas: SubpruebaTabulada[] = subpruebas.map((sp) => {
    const bruto = Number(sp.puntajeBruto) || 0;
    const max = Number(sp.puntajeMaximo) || 100;
    if (tipoEscala === 'ESTANDAR_100') {
      return {
        nombre: sp.nombre,
        puntajeBruto: bruto,
        puntajeMaximo: max,
        porcentajeLogro: Math.round(bruto),
        categoria: clasificarEstandar100(bruto),
      };
    }
    const pct = max > 0 ? Math.min(100, Math.max(0, Math.round((bruto / max) * 1000) / 10)) : 0;
    return {
      nombre: sp.nombre,
      puntajeBruto: bruto,
      puntajeMaximo: max,
      porcentajeLogro: pct,
      categoria: clasificarPorcentaje(pct),
    };
  });

  const valid = tabuladas.filter((t) => t.puntajeBruto > 0 || t.puntajeMaximo > 0);
  const avg =
    valid.length > 0
      ? Math.round((valid.reduce((acc, item) => acc + item.porcentajeLogro, 0) / valid.length) * 10) / 10
      : 0;

  return {
    subpruebas: tabuladas,
    puntajeGlobal: avg,
    categoriaGlobal: tipoEscala === 'ESTANDAR_100' ? clasificarEstandar100(avg) : clasificarPorcentaje(avg),
  };
}
