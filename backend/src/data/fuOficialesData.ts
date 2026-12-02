// AUTO-GENERATED FROM INFORMES/*.docx OFFICIAL MINEDUC TEMPLATES
// Do not hand-edit generated table structures; regenerate via scratch/generate_fu_ts.py
import { CodigoDiagnosticoD170 } from '@prisma/client';

export interface FuCheckboxDef {
  key: string;
  label: string;
  defaultChecked?: boolean;
}

export interface FuCellDef {
  id: string;
  widthPct: number;
  rowSpan: number;
  vMerge?: 'restart' | 'continue' | null;
  fill: string | null;
  bold: boolean;
  align: 'left' | 'center' | 'right';
  text: string;
  kind: 'banner' | 'label' | 'input' | 'prompt_input' | 'checkbox_only' | 'prompt_checkbox';
  checkboxes?: FuCheckboxDef[];
  fieldKey?: string;
  autoFill?: string;
  placeholder?: string;
  multiline?: boolean;
}

export interface FuTableDef {
  tableIndex: number;
  rows: FuCellDef[][];
}

export interface FuOficialSchema {
  codigo: CodigoDiagnosticoD170;
  tipoNee: 'NEET' | 'NEEP';
  nombreCorto: string;
  tituloOficial: string;
  subtituloNormativo: string;
  footerLegal: string;
  intro: string[];
  palette: { primary: string; secondary: string; tertiary: string };
  tables: FuTableDef[];
}

export const FU_OFICIALES_DATA: Record<CodigoDiagnosticoD170, FuOficialSchema> = {
  "TL": {
    "codigo": "TL",
    "tipoNee": "NEET",
    "nombreCorto": "Trastorno del Lenguaje (TL)",
    "tituloOficial": "FORMULARIO ÚNICO SÍNTESIS REEVALUACIÓN – TRASTORNO DEL LENGUAJE",
    "subtituloNormativo": "Reevaluación Diagnóstica Integral de Necesidades Educativas Especiales (Decreto Supremo 170/09)",
    "footerLegal": "LOS DATOS CONTENIDOS EN ESTE DOCUMENTO SON CONFIDENCIALES, SU DIVULGACIÓN O USO INDEBIDO ES PENADA POR LA LEY",
    "intro": [
      "La evaluación de la efectividad de la respuesta educativa implementada para el/la estudiante debe ser realizada colaborativamente por el equipo de profesionales. Este formulario, debe considerar la información del progreso del alumno/a recogida en el proceso de REEVALUACIÓN."
    ],
    "palette": {
      "primary": "#4C94D8",
      "secondary": "#A5C9EB",
      "tertiary": "#DAE9F7"
    },
    "tables": [
      {
        "tableIndex": 0,
        "rows": [
          [
            {
              "id": "t0_r0_c0",
              "widthPct": 74.87,
              "rowSpan": 1,
              "vMerge": null,
              "fill": "4C94D8",
              "bold": true,
              "align": "left",
              "text": "I  SÍNTESIS GENERAL DE REEVALUACIÓN",
              "kind": "banner"
            },
            {
              "id": "t0_r0_c1",
              "widthPct": 25.13,
              "rowSpan": 1,
              "vMerge": null,
              "fill": "4C94D8",
              "bold": true,
              "align": "left",
              "text": "",
              "kind": "banner"
            }
          ]
        ]
      },
      {
        "tableIndex": 1,
        "rows": [
          [
            {
              "id": "t1_r0_c0",
              "widthPct": 100.0,
              "rowSpan": 1,
              "vMerge": null,
              "fill": "A5C9EB",
              "bold": true,
              "align": "left",
              "text": "1.- DATOS DE IDENTIFICACIÓN (Escriba con letra legible o marque con una equis (X) según corresponda)",
              "kind": "banner"
            }
          ],
          [
            {
              "id": "t1_r1_c0",
              "widthPct": 100.0,
              "rowSpan": 1,
              "vMerge": null,
              "fill": "DAE9F7",
              "bold": true,
              "align": "left",
              "text": "DEL ESTUDIANTE",
              "kind": "banner"
            }
          ],
          [
            {
              "id": "t1_r2_c0",
              "widthPct": 45.95,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "",
              "kind": "input",
              "fieldKey": "t1_r2_c0",
              "autoFill": "estudiante.nombre",
              "placeholder": "Nombres y Apellidos"
            },
            {
              "id": "t1_r2_c1",
              "widthPct": 16.41,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": true,
              "align": "left",
              "text": "",
              "kind": "input",
              "fieldKey": "t1_r2_c1",
              "autoFill": "estudiante.fechaNacimiento",
              "placeholder": "Fecha nac.(dd/mm/aaaa)"
            },
            {
              "id": "t1_r2_c2",
              "widthPct": 16.88,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "",
              "kind": "input",
              "fieldKey": "t1_r2_c2",
              "autoFill": "estudiante.edad",
              "placeholder": "Edad (en años y meses)"
            },
            {
              "id": "t1_r2_c3",
              "widthPct": 20.75,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": true,
              "align": "left",
              "text": "",
              "kind": "input",
              "fieldKey": "t1_r2_c3",
              "autoFill": "estudiante.rut",
              "placeholder": "RUN"
            }
          ],
          [
            {
              "id": "t1_r3_c0",
              "widthPct": 45.95,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": true,
              "align": "left",
              "text": "Nombres y Apellidos",
              "kind": "label"
            },
            {
              "id": "t1_r3_c1",
              "widthPct": 16.41,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": true,
              "align": "left",
              "text": "Fecha nac.(dd/mm/aaaa)",
              "kind": "label"
            },
            {
              "id": "t1_r3_c2",
              "widthPct": 16.88,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "Edad (en años y meses)",
              "kind": "label"
            },
            {
              "id": "t1_r3_c3",
              "widthPct": 20.75,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": true,
              "align": "left",
              "text": "RUN",
              "kind": "label"
            }
          ],
          [
            {
              "id": "t1_r4_c0",
              "widthPct": 38.78,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": true,
              "align": "left",
              "text": "☐ Reevaluación de proceso o avance educativo:",
              "kind": "checkbox_only",
              "checkboxes": [
                {
                  "key": "t1_r4_c0_cb0",
                  "label": "Reevaluación de proceso o avance educativo:"
                }
              ]
            },
            {
              "id": "t1_r4_c1",
              "widthPct": 18.04,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "center",
              "text": "Escuela Lenguaje ☐",
              "kind": "checkbox_only",
              "checkboxes": [
                {
                  "key": "t1_r4_c1_cb0",
                  "label": "Escuela Lenguaje"
                }
              ]
            },
            {
              "id": "t1_r4_c2",
              "widthPct": 8.32,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": true,
              "align": "left",
              "text": "PIE ☐",
              "kind": "checkbox_only",
              "checkboxes": [
                {
                  "key": "t1_r4_c2_cb0",
                  "label": "PIE"
                }
              ]
            },
            {
              "id": "t1_r4_c3",
              "widthPct": 11.1,
              "rowSpan": 2,
              "vMerge": "restart",
              "fill": null,
              "bold": true,
              "align": "left",
              "text": "Participación en PIE",
              "kind": "label"
            },
            {
              "id": "t1_r4_c4",
              "widthPct": 6.94,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": true,
              "align": "left",
              "text": "",
              "kind": "input",
              "fieldKey": "t1_r4_c4",
              "placeholder": "Desde (año)"
            },
            {
              "id": "t1_r4_c5",
              "widthPct": 8.56,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "",
              "kind": "input",
              "fieldKey": "t1_r4_c5",
              "autoFill": "expediente.anioEscolar",
              "placeholder": "Año actual"
            },
            {
              "id": "t1_r4_c6",
              "widthPct": 8.26,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "",
              "kind": "input",
              "fieldKey": "t1_r4_c6",
              "autoFill": "estudiante.cursoActual",
              "placeholder": "Curso actual"
            }
          ],
          [
            {
              "id": "t1_r5_c0",
              "widthPct": 38.78,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": true,
              "align": "left",
              "text": "☐ Fundamentación de egreso o continuidad:",
              "kind": "checkbox_only",
              "checkboxes": [
                {
                  "key": "t1_r5_c0_cb0",
                  "label": "Fundamentación de egreso o continuidad:"
                }
              ]
            },
            {
              "id": "t1_r5_c1",
              "widthPct": 18.04,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "center",
              "text": "Escuela Lenguaje ☐",
              "kind": "checkbox_only",
              "checkboxes": [
                {
                  "key": "t1_r5_c1_cb0",
                  "label": "Escuela Lenguaje"
                }
              ]
            },
            {
              "id": "t1_r5_c2",
              "widthPct": 8.32,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": true,
              "align": "left",
              "text": "PIE ☐",
              "kind": "checkbox_only",
              "checkboxes": [
                {
                  "key": "t1_r5_c2_cb0",
                  "label": "PIE"
                }
              ]
            },
            {
              "id": "t1_r5_c3",
              "widthPct": 11.1,
              "rowSpan": 1,
              "vMerge": "continue",
              "fill": null,
              "bold": true,
              "align": "left",
              "text": "",
              "kind": "label"
            },
            {
              "id": "t1_r5_c4",
              "widthPct": 6.94,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "desde",
              "kind": "label"
            },
            {
              "id": "t1_r5_c5",
              "widthPct": 8.56,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "Año actual",
              "kind": "label"
            },
            {
              "id": "t1_r5_c6",
              "widthPct": 8.26,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "Curso actual",
              "kind": "label"
            }
          ],
          [
            {
              "id": "t1_r6_c0",
              "widthPct": 45.95,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "",
              "kind": "input",
              "fieldKey": "t1_r6_c0",
              "autoFill": "establecimiento.nombre",
              "placeholder": "Nombre del Establecimiento"
            },
            {
              "id": "t1_r6_c1",
              "widthPct": 37.22,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "",
              "kind": "input",
              "fieldKey": "t1_r6_c1",
              "autoFill": "establecimiento.director",
              "placeholder": "Nombre Director/a"
            },
            {
              "id": "t1_r6_c2",
              "widthPct": 16.82,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "",
              "kind": "input",
              "fieldKey": "t1_r6_c2",
              "autoFill": "establecimiento.rbd",
              "placeholder": "RBD"
            }
          ],
          [
            {
              "id": "t1_r7_c0",
              "widthPct": 45.95,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": true,
              "align": "left",
              "text": "Nombre del Establecimiento",
              "kind": "label"
            },
            {
              "id": "t1_r7_c1",
              "widthPct": 37.22,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "Nombre Director/a",
              "kind": "label"
            },
            {
              "id": "t1_r7_c2",
              "widthPct": 16.82,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": true,
              "align": "left",
              "text": "RBD",
              "kind": "label"
            }
          ]
        ]
      },
      {
        "tableIndex": 2,
        "rows": [
          [
            {
              "id": "t2_r0_c0",
              "widthPct": 100.0,
              "rowSpan": 1,
              "vMerge": null,
              "fill": "DAE9F7",
              "bold": true,
              "align": "left",
              "text": "DE LOS PROFESIONALES",
              "kind": "banner"
            }
          ],
          [
            {
              "id": "t2_r1_c0",
              "widthPct": 100.0,
              "rowSpan": 1,
              "vMerge": null,
              "fill": "DAE9F7",
              "bold": true,
              "align": "left",
              "text": "Profesional responsable del proceso de REEVALUACIÓN integral del estudiante.",
              "kind": "banner"
            }
          ],
          [
            {
              "id": "t2_r2_c0",
              "widthPct": 79.07,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "",
              "kind": "input",
              "fieldKey": "t2_r2_c0",
              "autoFill": "profesional.nombre",
              "placeholder": "Nombres y Apellidos",
              "multiline": true
            },
            {
              "id": "t2_r2_c1",
              "widthPct": 20.93,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "",
              "kind": "input",
              "fieldKey": "t2_r2_c1",
              "autoFill": "profesional.rut",
              "placeholder": "RUN"
            }
          ],
          [
            {
              "id": "t2_r3_c0",
              "widthPct": 79.07,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "Nombres y Apellidos",
              "kind": "label"
            },
            {
              "id": "t2_r3_c1",
              "widthPct": 20.93,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "RUN",
              "kind": "label"
            }
          ],
          [
            {
              "id": "t2_r4_c0",
              "widthPct": 44.31,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "",
              "kind": "input",
              "fieldKey": "t2_r4_c0",
              "autoFill": "profesional.profesion",
              "placeholder": "Profesión/ Especialidad"
            },
            {
              "id": "t2_r4_c1",
              "widthPct": 34.76,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "",
              "kind": "input",
              "fieldKey": "t2_r4_c1",
              "autoFill": "profesional.cargo",
              "placeholder": "Cargo"
            },
            {
              "id": "t2_r4_c2",
              "widthPct": 20.93,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "",
              "kind": "input",
              "fieldKey": "t2_r4_c2",
              "autoFill": "profesional.telefono",
              "placeholder": "Fono contacto"
            }
          ],
          [
            {
              "id": "t2_r5_c0",
              "widthPct": 44.31,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "Profesión/ Especialidad",
              "kind": "label"
            },
            {
              "id": "t2_r5_c1",
              "widthPct": 34.76,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "Cargo",
              "kind": "label"
            },
            {
              "id": "t2_r5_c2",
              "widthPct": 20.93,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "Fono contacto",
              "kind": "label"
            }
          ],
          [
            {
              "id": "t2_r6_c0",
              "widthPct": 60.99,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": true,
              "align": "left",
              "text": "",
              "kind": "input",
              "fieldKey": "t2_r6_c0",
              "autoFill": "profesional.email",
              "placeholder": "E-mail contacto"
            },
            {
              "id": "t2_r6_c1",
              "widthPct": 15.29,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "",
              "kind": "input",
              "fieldKey": "t2_r6_c1",
              "autoFill": "profesional.firma",
              "placeholder": "Firma profesional"
            },
            {
              "id": "t2_r6_c2",
              "widthPct": 23.72,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "",
              "kind": "input",
              "fieldKey": "t2_r6_c2",
              "autoFill": "fechaHoy",
              "placeholder": "Fecha de registro de la información"
            }
          ],
          [
            {
              "id": "t2_r7_c0",
              "widthPct": 60.99,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "E-mail contacto",
              "kind": "label"
            },
            {
              "id": "t2_r7_c1",
              "widthPct": 15.29,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "Firma profesional",
              "kind": "label"
            },
            {
              "id": "t2_r7_c2",
              "widthPct": 23.72,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "Fecha de registro de la información",
              "kind": "label"
            }
          ]
        ]
      },
      {
        "tableIndex": 3,
        "rows": [
          [
            {
              "id": "t3_r0_c0",
              "widthPct": 100.0,
              "rowSpan": 1,
              "vMerge": null,
              "fill": "DAE9F7",
              "bold": true,
              "align": "left",
              "text": "Profesional/les que han participado en el proceso de entrega de apoyos al estudiante durante el período que se evalúa (profesores, especialistas, familiares, asistentes, compañeros de curso, el propio estudiante, otros).",
              "kind": "banner"
            }
          ],
          [
            {
              "id": "t3_r1_c0",
              "widthPct": 35.85,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "Profesionales (Nombre completo)",
              "kind": "label"
            },
            {
              "id": "t3_r1_c1",
              "widthPct": 20.86,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "Profesión/ Especialidad/ Cargo",
              "kind": "label"
            },
            {
              "id": "t3_r1_c2",
              "widthPct": 29.21,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "center",
              "text": "Fono/E-mail",
              "kind": "label"
            },
            {
              "id": "t3_r1_c3",
              "widthPct": 14.08,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "Registro profesional",
              "kind": "label"
            }
          ],
          [
            {
              "id": "t3_r2_c0",
              "widthPct": 35.85,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "",
              "kind": "input",
              "fieldKey": "t3_r2_c0",
              "autoFill": "equipo.row0.nombre",
              "placeholder": "Profesionales (Nombre completo)"
            },
            {
              "id": "t3_r2_c1",
              "widthPct": 20.86,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "",
              "kind": "input",
              "fieldKey": "t3_r2_c1",
              "autoFill": "equipo.row0.especialidad",
              "placeholder": "Profesión/ Especialidad/ Cargo"
            },
            {
              "id": "t3_r2_c2",
              "widthPct": 29.21,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "",
              "kind": "input",
              "fieldKey": "t3_r2_c2",
              "autoFill": "equipo.row0.contacto",
              "placeholder": "Fono/E-mail"
            },
            {
              "id": "t3_r2_c3",
              "widthPct": 14.08,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "",
              "kind": "input",
              "fieldKey": "t3_r2_c3",
              "autoFill": "equipo.row0.registro",
              "placeholder": "Registro profesional"
            }
          ],
          [
            {
              "id": "t3_r3_c0",
              "widthPct": 35.85,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "",
              "kind": "input",
              "fieldKey": "t3_r3_c0",
              "autoFill": "equipo.row1.nombre"
            },
            {
              "id": "t3_r3_c1",
              "widthPct": 20.86,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "",
              "kind": "input",
              "fieldKey": "t3_r3_c1",
              "autoFill": "equipo.row1.especialidad"
            },
            {
              "id": "t3_r3_c2",
              "widthPct": 29.21,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "",
              "kind": "input",
              "fieldKey": "t3_r3_c2",
              "autoFill": "equipo.row1.contacto"
            },
            {
              "id": "t3_r3_c3",
              "widthPct": 14.08,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "",
              "kind": "input",
              "fieldKey": "t3_r3_c3",
              "autoFill": "equipo.row1.registro"
            }
          ],
          [
            {
              "id": "t3_r4_c0",
              "widthPct": 35.85,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "",
              "kind": "input",
              "fieldKey": "t3_r4_c0",
              "autoFill": "equipo.row2.nombre"
            },
            {
              "id": "t3_r4_c1",
              "widthPct": 20.86,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "",
              "kind": "input",
              "fieldKey": "t3_r4_c1",
              "autoFill": "equipo.row2.especialidad"
            },
            {
              "id": "t3_r4_c2",
              "widthPct": 29.21,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "",
              "kind": "input",
              "fieldKey": "t3_r4_c2",
              "autoFill": "equipo.row2.contacto"
            },
            {
              "id": "t3_r4_c3",
              "widthPct": 14.08,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "",
              "kind": "input",
              "fieldKey": "t3_r4_c3",
              "autoFill": "equipo.row2.registro"
            }
          ],
          [
            {
              "id": "t3_r5_c0",
              "widthPct": 35.85,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "",
              "kind": "input",
              "fieldKey": "t3_r5_c0",
              "autoFill": "equipo.row3.nombre"
            },
            {
              "id": "t3_r5_c1",
              "widthPct": 20.86,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "",
              "kind": "input",
              "fieldKey": "t3_r5_c1",
              "autoFill": "equipo.row3.especialidad"
            },
            {
              "id": "t3_r5_c2",
              "widthPct": 29.21,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "",
              "kind": "input",
              "fieldKey": "t3_r5_c2",
              "autoFill": "equipo.row3.contacto"
            },
            {
              "id": "t3_r5_c3",
              "widthPct": 14.08,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "",
              "kind": "input",
              "fieldKey": "t3_r5_c3",
              "autoFill": "equipo.row3.registro"
            }
          ],
          [
            {
              "id": "t3_r6_c0",
              "widthPct": 35.85,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "",
              "kind": "input",
              "fieldKey": "t3_r6_c0",
              "autoFill": "equipo.row4.nombre"
            },
            {
              "id": "t3_r6_c1",
              "widthPct": 20.86,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "",
              "kind": "input",
              "fieldKey": "t3_r6_c1",
              "autoFill": "equipo.row4.especialidad"
            },
            {
              "id": "t3_r6_c2",
              "widthPct": 29.21,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "",
              "kind": "input",
              "fieldKey": "t3_r6_c2",
              "autoFill": "equipo.row4.contacto"
            },
            {
              "id": "t3_r6_c3",
              "widthPct": 14.08,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "",
              "kind": "input",
              "fieldKey": "t3_r6_c3",
              "autoFill": "equipo.row4.registro"
            }
          ]
        ]
      },
      {
        "tableIndex": 4,
        "rows": [
          [
            {
              "id": "t4_r0_c0",
              "widthPct": 100.0,
              "rowSpan": 1,
              "vMerge": null,
              "fill": "4C94D8",
              "bold": true,
              "align": "left",
              "text": "2. SÍNTESIS DE LA REEVALUACIÓN DE NEE",
              "kind": "banner"
            }
          ],
          [
            {
              "id": "t4_r1_c0",
              "widthPct": 100.0,
              "rowSpan": 1,
              "vMerge": null,
              "fill": "A5C9EB",
              "bold": true,
              "align": "left",
              "text": "DIAGNÓSTICO:  Indique el diagnóstico del déficit asociado a NEE, actualmente vigente para el/la estudiante y en base al cual el establecimiento educacional recibe la subvención de educación especial",
              "kind": "banner"
            }
          ],
          [
            {
              "id": "t4_r2_c0",
              "widthPct": 42.94,
              "rowSpan": 1,
              "vMerge": null,
              "fill": "D9D9D9",
              "bold": true,
              "align": "left",
              "text": "☐ Trastorno del Lenguaje (TL)",
              "kind": "checkbox_only",
              "checkboxes": [
                {
                  "key": "t4_r2_c0_cb0",
                  "label": "Trastorno del Lenguaje (TL)",
                  "defaultChecked": true
                }
              ]
            },
            {
              "id": "t4_r2_c1",
              "widthPct": 13.87,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "center",
              "text": "Fecha emisión diagnóstico actual",
              "kind": "label"
            },
            {
              "id": "t4_r2_c2",
              "widthPct": 11.09,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "center",
              "text": "",
              "kind": "input",
              "fieldKey": "t4_r2_c2",
              "autoFill": "expediente.fechaEmisionDiagnostico",
              "placeholder": "Fecha emisión diagnóstico actual"
            },
            {
              "id": "t4_r2_c3",
              "widthPct": 23.56,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "center",
              "text": "¿Existen cambios al diagnostico de ingreso actualmente vigente?",
              "kind": "label"
            },
            {
              "id": "t4_r2_c4",
              "widthPct": 4.17,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "center",
              "text": "☐ SI",
              "kind": "checkbox_only",
              "checkboxes": [
                {
                  "key": "t4_r2_c4_cb0",
                  "label": "SI"
                }
              ]
            },
            {
              "id": "t4_r2_c5",
              "widthPct": 4.37,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "☐ NO",
              "kind": "checkbox_only",
              "checkboxes": [
                {
                  "key": "t4_r2_c5_cb0",
                  "label": "NO"
                }
              ]
            }
          ],
          [
            {
              "id": "t4_r3_c0",
              "widthPct": 100.0,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": true,
              "align": "left",
              "text": "Registre nuevas evaluaciones o reevaluaciones realizadas (médica, psicopedagógica, psicológica, fonoaudiológica, etc.) y las modificaciones al diagnóstico si las hubiere. Adjunte evidencias correspondientes. (Registre en punto IV de este formulario, cuando corresponda).",
              "kind": "prompt_input",
              "fieldKey": "t4_r3_c0",
              "multiline": true
            }
          ],
          [
            {
              "id": "t4_r4_c0",
              "widthPct": 40.51,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "Señale datos del profesional(es) que emite(n) el nuevo diagnostico o sus modificaciones (detalle especialidad(es)",
              "kind": "prompt_input",
              "fieldKey": "t4_r4_c0",
              "multiline": true
            },
            {
              "id": "t4_r4_c1",
              "widthPct": 59.49,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "",
              "kind": "input",
              "fieldKey": "t4_r4_c1"
            }
          ],
          [
            {
              "id": "t4_r5_c0",
              "widthPct": 100.0,
              "rowSpan": 1,
              "vMerge": null,
              "fill": "A5C9EB",
              "bold": true,
              "align": "left",
              "text": "AVANCES EDUCATIVOS",
              "kind": "banner"
            }
          ],
          [
            {
              "id": "t4_r6_c0",
              "widthPct": 100.0,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": true,
              "align": "left",
              "text": "Describa los principales progresos del estudiante en su proceso educativo y en la evolución de sus NEE (desarrollo de capacidades, nivel alcanzado en relación a su edad y curso, aspectos de su desarrollo personal y social, estilo y ritmo de aprendizaje, situación de la familia, entre otros).",
              "kind": "prompt_input",
              "fieldKey": "t4_r6_c0",
              "multiline": true
            }
          ],
          [
            {
              "id": "t4_r7_c0",
              "widthPct": 78.98,
              "rowSpan": 2,
              "vMerge": "restart",
              "fill": null,
              "bold": true,
              "align": "left",
              "text": "Resuma las principales áreas en las que el/la estudiante presenta dificultades en su aprendizaje",
              "kind": "prompt_input",
              "fieldKey": "t4_r7_c0",
              "multiline": true
            },
            {
              "id": "t4_r7_c1",
              "widthPct": 21.02,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "center",
              "text": "¿Se mantienen sus NEE?\n☐ SI  ☐  NO",
              "kind": "checkbox_only",
              "checkboxes": [
                {
                  "key": "t4_r7_c1_cb0",
                  "label": "SI"
                },
                {
                  "key": "t4_r7_c1_cb1",
                  "label": "NO"
                }
              ]
            }
          ],
          [
            {
              "id": "t4_r8_c0",
              "widthPct": 78.98,
              "rowSpan": 1,
              "vMerge": "continue",
              "fill": null,
              "bold": true,
              "align": "left",
              "text": "",
              "kind": "label"
            },
            {
              "id": "t4_r8_c1",
              "widthPct": 21.02,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "center",
              "text": "¿Requiere continuar con apoyos especializados?\n☐ SI  ☐  NO",
              "kind": "checkbox_only",
              "checkboxes": [
                {
                  "key": "t4_r8_c1_cb0",
                  "label": "SI"
                },
                {
                  "key": "t4_r8_c1_cb1",
                  "label": "NO"
                }
              ]
            }
          ],
          [
            {
              "id": "t4_r9_c0",
              "widthPct": 100.0,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": true,
              "align": "left",
              "text": "OBSERVACIONES:",
              "kind": "prompt_input",
              "fieldKey": "t4_r9_c0",
              "multiline": true
            }
          ]
        ]
      },
      {
        "tableIndex": 5,
        "rows": [
          [
            {
              "id": "t5_r0_c0",
              "widthPct": 83.02,
              "rowSpan": 1,
              "vMerge": null,
              "fill": "4C94D8",
              "bold": true,
              "align": "left",
              "text": "3. DOCUMENTOS (EVIDENCIAS)  DEL PROCESO DE REEVALUACIÓN QUE SE ADJUNTAN A ESTE FORMULARIO:",
              "kind": "banner"
            },
            {
              "id": "t5_r0_c1",
              "widthPct": 16.98,
              "rowSpan": 1,
              "vMerge": null,
              "fill": "DAE9F7",
              "bold": true,
              "align": "left",
              "text": "N° documentos",
              "kind": "prompt_input",
              "fieldKey": "t5_r0_c1"
            }
          ],
          [
            {
              "id": "t5_r1_c0",
              "widthPct": 100.0,
              "rowSpan": 1,
              "vMerge": null,
              "fill": "F2F2F2",
              "bold": true,
              "align": "left",
              "text": "Informes/ Certificados/ Evaluaciones:\n☐ Anamnesis  ☐ Entrevista a la familia  ☐ Pauta de Observación  ☐ Protocolos de evaluación\n☐ Escolar  ☐  Social  ☐. Psicológica  ☐ Fonoaudiológica  ☐ Pedagógica  ☐ Psicopedagógica  ☐ Evaluación de aprendizaje\n☐ Examen general de salud  ☐ Examen especializado de salud (señale cuál)",
              "kind": "prompt_checkbox",
              "checkboxes": [
                {
                  "key": "t5_r1_c0_cb0",
                  "label": "Anamnesis"
                },
                {
                  "key": "t5_r1_c0_cb1",
                  "label": "Entrevista a la familia"
                },
                {
                  "key": "t5_r1_c0_cb2",
                  "label": "Pauta de Observación"
                },
                {
                  "key": "t5_r1_c0_cb3",
                  "label": "Protocolos de evaluación"
                },
                {
                  "key": "t5_r1_c0_cb4",
                  "label": "Escolar"
                },
                {
                  "key": "t5_r1_c0_cb5",
                  "label": "Social"
                },
                {
                  "key": "t5_r1_c0_cb6",
                  "label": "Psicológica"
                },
                {
                  "key": "t5_r1_c0_cb7",
                  "label": "Fonoaudiológica"
                },
                {
                  "key": "t5_r1_c0_cb8",
                  "label": "Pedagógica"
                },
                {
                  "key": "t5_r1_c0_cb9",
                  "label": "Psicopedagógica"
                },
                {
                  "key": "t5_r1_c0_cb10",
                  "label": "Evaluación de aprendizaje"
                },
                {
                  "key": "t5_r1_c0_cb11",
                  "label": "Examen general de salud"
                },
                {
                  "key": "t5_r1_c0_cb12",
                  "label": "Examen especializado de salud (señale cuál)"
                }
              ],
              "fieldKey": "t5_r1_c0_txt",
              "placeholder": "Especificar..."
            }
          ],
          [
            {
              "id": "t5_r2_c0",
              "widthPct": 100.0,
              "rowSpan": 1,
              "vMerge": null,
              "fill": "F2F2F2",
              "bold": true,
              "align": "left",
              "text": "☐ Otro(s) (especificar):",
              "kind": "prompt_checkbox",
              "checkboxes": [
                {
                  "key": "t5_r2_c0_cb0",
                  "label": "Otro(s) (especificar):"
                }
              ],
              "fieldKey": "t5_r2_c0_txt",
              "placeholder": "Especificar..."
            }
          ]
        ]
      },
      {
        "tableIndex": 6,
        "rows": [
          [
            {
              "id": "t6_r0_c0",
              "widthPct": 76.23,
              "rowSpan": 1,
              "vMerge": null,
              "fill": "4C94D8",
              "bold": true,
              "align": "left",
              "text": "II  REEVALUACIÓN PSICOEDUCATIVA Y ESPECIALIZADA",
              "kind": "banner"
            },
            {
              "id": "t6_r0_c1",
              "widthPct": 23.77,
              "rowSpan": 1,
              "vMerge": null,
              "fill": "4C94D8",
              "bold": true,
              "align": "left",
              "text": "RUN estudiante:",
              "kind": "banner",
              "fieldKey": "t6_r0_c1_run",
              "autoFill": "estudiante.rut"
            }
          ]
        ]
      },
      {
        "tableIndex": 7,
        "rows": [
          [
            {
              "id": "t7_r0_c0",
              "widthPct": 100.0,
              "rowSpan": 1,
              "vMerge": null,
              "fill": "A5C9EB",
              "bold": true,
              "align": "left",
              "text": "AVANCES DEL ESTUDIANTE EN EL CONTEXTO ESCOLAR",
              "kind": "banner"
            }
          ],
          [
            {
              "id": "t7_r1_c0",
              "widthPct": 100.0,
              "rowSpan": 1,
              "vMerge": null,
              "fill": "DAE9F7",
              "bold": true,
              "align": "left",
              "text": "Evolución en su desempeño y participación en los aprendizajes del currículo",
              "kind": "banner"
            }
          ],
          [
            {
              "id": "t7_r2_c0",
              "widthPct": 100.0,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": true,
              "align": "left",
              "text": "Describa brevemente los principales aprendizajes curriculares y de desarrollo logrados por el/la estudiante en el período evaluado:",
              "kind": "label"
            }
          ],
          [
            {
              "id": "t7_r3_c0",
              "widthPct": 100.0,
              "rowSpan": 1,
              "vMerge": null,
              "fill": "EAF1DD",
              "bold": false,
              "align": "left",
              "text": "",
              "kind": "input",
              "fieldKey": "t7_r3_c0",
              "placeholder": "Describa brevemente los aprendizajes curriculares y de desarrollo no logrados o en que mantiene dificultades",
              "multiline": true
            }
          ],
          [
            {
              "id": "t7_r4_c0",
              "widthPct": 100.0,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": true,
              "align": "left",
              "text": "Describa brevemente los aprendizajes curriculares y de desarrollo no logrados o en que mantiene dificultades",
              "kind": "prompt_input",
              "fieldKey": "t7_r4_c0",
              "multiline": true
            }
          ],
          [
            {
              "id": "t7_r5_c0",
              "widthPct": 100.0,
              "rowSpan": 1,
              "vMerge": null,
              "fill": "DAE9F7",
              "bold": true,
              "align": "left",
              "text": "Evolución en habilidades para aprender y participar en la sala de clases, y otros espacios",
              "kind": "banner"
            }
          ],
          [
            {
              "id": "t7_r6_c0",
              "widthPct": 100.0,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "Describa los  logros relevantes o destacados y dificultades que presenta para participar en el contexto escolar (aula, patio, otros) y familiar.",
              "kind": "prompt_input",
              "fieldKey": "t7_r6_c0",
              "multiline": true
            }
          ],
          [
            {
              "id": "t7_r7_c0",
              "widthPct": 100.0,
              "rowSpan": 1,
              "vMerge": null,
              "fill": "DAE9F7",
              "bold": true,
              "align": "left",
              "text": "Señale aquellos aspectos destacados respecto del curso o nivel y del establecimiento escolar (disminución de barreras)",
              "kind": "banner"
            }
          ],
          [
            {
              "id": "t7_r8_c0",
              "widthPct": 100.0,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "",
              "kind": "input",
              "fieldKey": "t7_r8_c0",
              "placeholder": "Escriba aquí su respuesta...",
              "multiline": true
            }
          ]
        ]
      },
      {
        "tableIndex": 8,
        "rows": [
          [
            {
              "id": "t8_r0_c0",
              "widthPct": 100.0,
              "rowSpan": 1,
              "vMerge": null,
              "fill": "A5C9EB",
              "bold": true,
              "align": "left",
              "text": "AVANCES EN EL CONTEXTO FAMILIAR Y SOCIAL",
              "kind": "banner"
            }
          ],
          [
            {
              "id": "t8_r1_c0",
              "widthPct": 100.0,
              "rowSpan": 1,
              "vMerge": null,
              "fill": "DAE9F7",
              "bold": true,
              "align": "left",
              "text": "Describa aquellos aspectos destacados respecto a la participación de la familia en los progresos del/la estudiante",
              "kind": "banner"
            }
          ],
          [
            {
              "id": "t8_r2_c0",
              "widthPct": 100.0,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "",
              "kind": "input",
              "fieldKey": "t8_r2_c0",
              "placeholder": "Describa aquellos aspectos a los cuales dar énfasis en el trabajo con la familia durante el próximo período",
              "multiline": true
            }
          ],
          [
            {
              "id": "t8_r3_c0",
              "widthPct": 100.0,
              "rowSpan": 1,
              "vMerge": null,
              "fill": "DAE9F7",
              "bold": true,
              "align": "left",
              "text": "Describa aquellos aspectos a los cuales dar énfasis en el trabajo con la familia durante el próximo período",
              "kind": "banner"
            }
          ],
          [
            {
              "id": "t8_r4_c0",
              "widthPct": 100.0,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "",
              "kind": "input",
              "fieldKey": "t8_r4_c0",
              "placeholder": "Escriba aquí su respuesta...",
              "multiline": true
            }
          ]
        ]
      },
      {
        "tableIndex": 9,
        "rows": [
          [
            {
              "id": "t9_r0_c0",
              "widthPct": 100.0,
              "rowSpan": 1,
              "vMerge": null,
              "fill": "A5C9EB",
              "bold": true,
              "align": "left",
              "text": "AVANCES ESPECÍFICOS",
              "kind": "banner"
            }
          ],
          [
            {
              "id": "t9_r1_c0",
              "widthPct": 100.0,
              "rowSpan": 1,
              "vMerge": null,
              "fill": "DAE9F7",
              "bold": true,
              "align": "left",
              "text": "A) Describa los progresos del/la estudiante en relación al TL con los apoyos especializados",
              "kind": "banner"
            }
          ],
          [
            {
              "id": "t9_r2_c0",
              "widthPct": 100.0,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "Señalar cambios más relevantes respecto de su proceso de desarrollo del lenguaje",
              "kind": "label"
            }
          ],
          [
            {
              "id": "t9_r3_c0",
              "widthPct": 100.0,
              "rowSpan": 1,
              "vMerge": null,
              "fill": "DAE9F7",
              "bold": true,
              "align": "left",
              "text": "B) Señale aspectos a los cuales dar énfasis durante el próximo periodo académico",
              "kind": "banner"
            }
          ],
          [
            {
              "id": "t9_r4_c0",
              "widthPct": 100.0,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "En el Nivel Expresivo:",
              "kind": "prompt_input",
              "fieldKey": "t9_r4_c0",
              "multiline": true
            }
          ],
          [
            {
              "id": "t9_r5_c0",
              "widthPct": 100.0,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "En el Nivel Comprensivo:",
              "kind": "prompt_input",
              "fieldKey": "t9_r5_c0",
              "multiline": true
            }
          ],
          [
            {
              "id": "t9_r6_c0",
              "widthPct": 100.0,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "En el Nivel Comunicativo ( pragmático):",
              "kind": "prompt_input",
              "fieldKey": "t9_r6_c0",
              "multiline": true
            }
          ],
          [
            {
              "id": "t9_r7_c0",
              "widthPct": 100.0,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "Otros:",
              "kind": "prompt_input",
              "fieldKey": "t9_r7_c0",
              "multiline": true
            }
          ],
          [
            {
              "id": "t9_r8_c0",
              "widthPct": 100.0,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": true,
              "align": "left",
              "text": "OBSERVACIONES:",
              "kind": "prompt_input",
              "fieldKey": "t9_r8_c0",
              "multiline": true
            }
          ]
        ]
      },
      {
        "tableIndex": 10,
        "rows": [
          [
            {
              "id": "t10_r0_c0",
              "widthPct": 76.39,
              "rowSpan": 1,
              "vMerge": null,
              "fill": "4C94D8",
              "bold": true,
              "align": "left",
              "text": "III.  EVALUACIÓN DE LOS APOYOS",
              "kind": "banner"
            },
            {
              "id": "t10_r0_c1",
              "widthPct": 23.61,
              "rowSpan": 1,
              "vMerge": null,
              "fill": "4C94D8",
              "bold": true,
              "align": "left",
              "text": "RUN estudiante:",
              "kind": "banner",
              "fieldKey": "t10_r0_c1_run",
              "autoFill": "estudiante.rut"
            }
          ],
          [
            {
              "id": "t10_r1_c0",
              "widthPct": 100.0,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": true,
              "align": "left",
              "text": "Señale ámbitos generales en los que el/la estudiante requirió  apoyos especializados:\n☐ lenguaje oral  ☐ curricular general  ☐ contenidos específicos  ☐ afectivo social  ☐ funcionamiento adaptativo  ☐ autonomía\n☐ funciones cognitivas  ☐ funciones ejecutivas  ☐ comunicación  ☐ adaptación social  ☐  otro(s)",
              "kind": "checkbox_only",
              "checkboxes": [
                {
                  "key": "t10_r1_c0_cb0",
                  "label": "lenguaje oral"
                },
                {
                  "key": "t10_r1_c0_cb1",
                  "label": "curricular general"
                },
                {
                  "key": "t10_r1_c0_cb2",
                  "label": "contenidos específicos"
                },
                {
                  "key": "t10_r1_c0_cb3",
                  "label": "afectivo social"
                },
                {
                  "key": "t10_r1_c0_cb4",
                  "label": "funcionamiento adaptativo"
                },
                {
                  "key": "t10_r1_c0_cb5",
                  "label": "autonomía"
                },
                {
                  "key": "t10_r1_c0_cb6",
                  "label": "funciones cognitivas"
                },
                {
                  "key": "t10_r1_c0_cb7",
                  "label": "funciones ejecutivas"
                },
                {
                  "key": "t10_r1_c0_cb8",
                  "label": "comunicación"
                },
                {
                  "key": "t10_r1_c0_cb9",
                  "label": "adaptación social"
                },
                {
                  "key": "t10_r1_c0_cb10",
                  "label": "otro(s)"
                }
              ]
            }
          ],
          [
            {
              "id": "t10_r2_c0",
              "widthPct": 100.0,
              "rowSpan": 1,
              "vMerge": null,
              "fill": "A5C9EB",
              "bold": true,
              "align": "left",
              "text": "1.-  Describa la EFECTIVIDAD DE LOS DISTINTOS TIPOS DE APOYOS IMPLEMENTADOS durante el período evaluado, destacando los más relevantes para su aprendizaje y desarrollo de lenguaje.  Señale aquellos apoyos a los que se debe dar continuidad y aquellos que deben ser replanteados.",
              "kind": "banner"
            }
          ],
          [
            {
              "id": "t10_r3_c0",
              "widthPct": 22.22,
              "rowSpan": 2,
              "vMerge": "restart",
              "fill": "DAE9F7",
              "bold": true,
              "align": "center",
              "text": "APOYO ESPECÍFICO",
              "kind": "banner"
            },
            {
              "id": "t10_r3_c1",
              "widthPct": 30.56,
              "rowSpan": 2,
              "vMerge": "restart",
              "fill": "DAE9F7",
              "bold": true,
              "align": "center",
              "text": "EFECTIVIDAD",
              "kind": "banner"
            },
            {
              "id": "t10_r3_c2",
              "widthPct": 12.49,
              "rowSpan": 1,
              "vMerge": null,
              "fill": "DAE9F7",
              "bold": true,
              "align": "center",
              "text": "CONTINUIDAD",
              "kind": "banner"
            },
            {
              "id": "t10_r3_c3",
              "widthPct": 34.72,
              "rowSpan": 2,
              "vMerge": "restart",
              "fill": "DAE9F7",
              "bold": true,
              "align": "center",
              "text": "OBSERVACIONES",
              "kind": "prompt_input",
              "fieldKey": "t10_r3_c3",
              "multiline": true
            }
          ],
          [
            {
              "id": "t10_r4_c0",
              "widthPct": 22.22,
              "rowSpan": 1,
              "vMerge": "continue",
              "fill": null,
              "bold": true,
              "align": "left",
              "text": "",
              "kind": "label"
            },
            {
              "id": "t10_r4_c1",
              "widthPct": 30.56,
              "rowSpan": 1,
              "vMerge": "continue",
              "fill": null,
              "bold": true,
              "align": "left",
              "text": "",
              "kind": "label"
            },
            {
              "id": "t10_r4_c2",
              "widthPct": 6.94,
              "rowSpan": 1,
              "vMerge": null,
              "fill": "DAE9F7",
              "bold": true,
              "align": "center",
              "text": "SI",
              "kind": "banner"
            },
            {
              "id": "t10_r4_c3",
              "widthPct": 5.56,
              "rowSpan": 1,
              "vMerge": null,
              "fill": "DAE9F7",
              "bold": true,
              "align": "center",
              "text": "NO",
              "kind": "banner"
            },
            {
              "id": "t10_r4_c4",
              "widthPct": 34.72,
              "rowSpan": 1,
              "vMerge": "continue",
              "fill": null,
              "bold": true,
              "align": "left",
              "text": "",
              "kind": "label"
            }
          ],
          [
            {
              "id": "t10_r5_c0",
              "widthPct": 22.22,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": true,
              "align": "left",
              "text": "PERSONAL",
              "kind": "label"
            },
            {
              "id": "t10_r5_c1",
              "widthPct": 30.56,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "",
              "kind": "input",
              "fieldKey": "t10_r5_c1",
              "placeholder": "PERSONAL"
            },
            {
              "id": "t10_r5_c2",
              "widthPct": 6.94,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": true,
              "align": "center",
              "text": "☐",
              "kind": "checkbox_only",
              "checkboxes": [
                {
                  "key": "t10_r5_c2_cb0",
                  "label": ""
                }
              ]
            },
            {
              "id": "t10_r5_c3",
              "widthPct": 5.56,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": true,
              "align": "center",
              "text": "☐",
              "kind": "checkbox_only",
              "checkboxes": [
                {
                  "key": "t10_r5_c3_cb0",
                  "label": ""
                }
              ]
            },
            {
              "id": "t10_r5_c4",
              "widthPct": 34.72,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "",
              "kind": "input",
              "fieldKey": "t10_r5_c4"
            }
          ],
          [
            {
              "id": "t10_r6_c0",
              "widthPct": 22.22,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": true,
              "align": "left",
              "text": "CURRICULAR",
              "kind": "label"
            },
            {
              "id": "t10_r6_c1",
              "widthPct": 30.56,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "",
              "kind": "input",
              "fieldKey": "t10_r6_c1",
              "placeholder": "CURRICULAR"
            },
            {
              "id": "t10_r6_c2",
              "widthPct": 6.94,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": true,
              "align": "center",
              "text": "☐",
              "kind": "checkbox_only",
              "checkboxes": [
                {
                  "key": "t10_r6_c2_cb0",
                  "label": ""
                }
              ]
            },
            {
              "id": "t10_r6_c3",
              "widthPct": 5.56,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": true,
              "align": "center",
              "text": "☐",
              "kind": "checkbox_only",
              "checkboxes": [
                {
                  "key": "t10_r6_c3_cb0",
                  "label": ""
                }
              ]
            },
            {
              "id": "t10_r6_c4",
              "widthPct": 34.72,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "",
              "kind": "input",
              "fieldKey": "t10_r6_c4"
            }
          ],
          [
            {
              "id": "t10_r7_c0",
              "widthPct": 22.22,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": true,
              "align": "left",
              "text": "MEDIOS Y RECURSOS MATERIALES",
              "kind": "label"
            },
            {
              "id": "t10_r7_c1",
              "widthPct": 30.56,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "",
              "kind": "input",
              "fieldKey": "t10_r7_c1",
              "autoFill": "estudiante.cursoActual",
              "placeholder": "MEDIOS Y RECURSOS MATERIALES"
            },
            {
              "id": "t10_r7_c2",
              "widthPct": 6.94,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": true,
              "align": "center",
              "text": "☐",
              "kind": "checkbox_only",
              "checkboxes": [
                {
                  "key": "t10_r7_c2_cb0",
                  "label": ""
                }
              ]
            },
            {
              "id": "t10_r7_c3",
              "widthPct": 5.56,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": true,
              "align": "center",
              "text": "☐",
              "kind": "checkbox_only",
              "checkboxes": [
                {
                  "key": "t10_r7_c3_cb0",
                  "label": ""
                }
              ]
            },
            {
              "id": "t10_r7_c4",
              "widthPct": 34.72,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "",
              "kind": "input",
              "fieldKey": "t10_r7_c4"
            }
          ],
          [
            {
              "id": "t10_r8_c0",
              "widthPct": 22.22,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": true,
              "align": "left",
              "text": "ORGANIZATIVO",
              "kind": "label"
            },
            {
              "id": "t10_r8_c1",
              "widthPct": 30.56,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "",
              "kind": "input",
              "fieldKey": "t10_r8_c1",
              "placeholder": "ORGANIZATIVO"
            },
            {
              "id": "t10_r8_c2",
              "widthPct": 6.94,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": true,
              "align": "center",
              "text": "☐",
              "kind": "checkbox_only",
              "checkboxes": [
                {
                  "key": "t10_r8_c2_cb0",
                  "label": ""
                }
              ]
            },
            {
              "id": "t10_r8_c3",
              "widthPct": 5.56,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": true,
              "align": "center",
              "text": "☐",
              "kind": "checkbox_only",
              "checkboxes": [
                {
                  "key": "t10_r8_c3_cb0",
                  "label": ""
                }
              ]
            },
            {
              "id": "t10_r8_c4",
              "widthPct": 34.72,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "",
              "kind": "input",
              "fieldKey": "t10_r8_c4"
            }
          ],
          [
            {
              "id": "t10_r9_c0",
              "widthPct": 22.22,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": true,
              "align": "left",
              "text": "FAMILIAR",
              "kind": "label"
            },
            {
              "id": "t10_r9_c1",
              "widthPct": 30.56,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "",
              "kind": "input",
              "fieldKey": "t10_r9_c1",
              "placeholder": "FAMILIAR"
            },
            {
              "id": "t10_r9_c2",
              "widthPct": 6.94,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": true,
              "align": "center",
              "text": "☐",
              "kind": "checkbox_only",
              "checkboxes": [
                {
                  "key": "t10_r9_c2_cb0",
                  "label": ""
                }
              ]
            },
            {
              "id": "t10_r9_c3",
              "widthPct": 5.56,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": true,
              "align": "center",
              "text": "☐",
              "kind": "checkbox_only",
              "checkboxes": [
                {
                  "key": "t10_r9_c3_cb0",
                  "label": ""
                }
              ]
            },
            {
              "id": "t10_r9_c4",
              "widthPct": 34.72,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "",
              "kind": "input",
              "fieldKey": "t10_r9_c4"
            }
          ],
          [
            {
              "id": "t10_r10_c0",
              "widthPct": 22.22,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": true,
              "align": "left",
              "text": "OTROS APOYOS\n(Señale cuál(es):",
              "kind": "prompt_input",
              "fieldKey": "t10_r10_c0_otro",
              "placeholder": "Indique cuál..."
            },
            {
              "id": "t10_r10_c1",
              "widthPct": 30.56,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "",
              "kind": "input",
              "fieldKey": "t10_r10_c1",
              "placeholder": "OTROS APOYOS\n(Señale cuál(es):"
            },
            {
              "id": "t10_r10_c2",
              "widthPct": 6.94,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": true,
              "align": "center",
              "text": "☐",
              "kind": "checkbox_only",
              "checkboxes": [
                {
                  "key": "t10_r10_c2_cb0",
                  "label": ""
                }
              ]
            },
            {
              "id": "t10_r10_c3",
              "widthPct": 5.56,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": true,
              "align": "center",
              "text": "☐",
              "kind": "checkbox_only",
              "checkboxes": [
                {
                  "key": "t10_r10_c3_cb0",
                  "label": ""
                }
              ]
            },
            {
              "id": "t10_r10_c4",
              "widthPct": 34.72,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "",
              "kind": "input",
              "fieldKey": "t10_r10_c4"
            }
          ]
        ]
      },
      {
        "tableIndex": 11,
        "rows": [
          [
            {
              "id": "t11_r0_c0",
              "widthPct": 100.0,
              "rowSpan": 1,
              "vMerge": null,
              "fill": "A5C9EB",
              "bold": true,
              "align": "left",
              "text": "2. ESTRATEGIAS",
              "kind": "banner"
            }
          ],
          [
            {
              "id": "t11_r1_c0",
              "widthPct": 100.0,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": true,
              "align": "left",
              "text": "Describa brevemente las estrategias de trabajo utilizadas por el equipo de aula  y/o por  otros profesionales y personas de la comunidad escolar que han resultado efectivas para proporcionar los apoyos y ajustar la respuesta educativa a las NEE del  alumno o alumna.",
              "kind": "prompt_input",
              "fieldKey": "t11_r1_c0",
              "multiline": true
            }
          ],
          [
            {
              "id": "t11_r2_c0",
              "widthPct": 100.0,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": true,
              "align": "left",
              "text": "Describa brevemente la efectividad de las estrategias de apoyo implementadas hacia la familia y las recomendaciones para período escolar siguiente",
              "kind": "prompt_input",
              "fieldKey": "t11_r2_c0",
              "multiline": true
            }
          ],
          [
            {
              "id": "t11_r3_c0",
              "widthPct": 100.0,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": true,
              "align": "left",
              "text": "Señale y describa brevemente si el estudiante requiere otros apoyos distintos para favorecer su aprendizaje y participación  en el contexto escolar.",
              "kind": "label"
            }
          ],
          [
            {
              "id": "t11_r4_c0",
              "widthPct": 100.0,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "",
              "kind": "input",
              "fieldKey": "t11_r4_c0",
              "placeholder": "Escriba aquí su respuesta...",
              "multiline": true
            }
          ]
        ]
      },
      {
        "tableIndex": 12,
        "rows": [
          [
            {
              "id": "t12_r0_c0",
              "widthPct": 100.0,
              "rowSpan": 1,
              "vMerge": null,
              "fill": "A5C9EB",
              "bold": true,
              "align": "left",
              "text": "3.- COMENTARIOS, OBSERVACIONES Y SUGERENCIAS GENERALES PARA EL PRÓXIMO PERÍODO (Incluya si el/la estudiante será o no promovido/a de curso/nivel  en consideración a logros y progresos obtenidos, y su continuidad o egreso del PIE* si corresponde.\n(*Registre en punto  IV, en hoja siguiente)",
              "kind": "prompt_input",
              "fieldKey": "t12_r0_c0",
              "multiline": true
            }
          ],
          [
            {
              "id": "t12_r1_c0",
              "widthPct": 100.0,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "",
              "kind": "input",
              "fieldKey": "t12_r1_c0",
              "placeholder": "Escriba aquí su respuesta...",
              "multiline": true
            }
          ]
        ]
      },
      {
        "tableIndex": 13,
        "rows": [
          [
            {
              "id": "t13_r0_c0",
              "widthPct": 100.0,
              "rowSpan": 1,
              "vMerge": null,
              "fill": "4C94D8",
              "bold": true,
              "align": "left",
              "text": "IV.- REEVALUACIÓN DE EGRESO Y/O CONTINUIDAD DEL ESTUDIANTE  ☐  EN EL PIE  ☐ EN LA ESCUELA DE LENGUAJE",
              "kind": "checkbox_only",
              "checkboxes": [
                {
                  "key": "t13_r0_c0_cb0",
                  "label": "EN EL PIE"
                },
                {
                  "key": "t13_r0_c0_cb1",
                  "label": "EN LA ESCUELA DE LENGUAJE"
                }
              ]
            }
          ]
        ]
      },
      {
        "tableIndex": 14,
        "rows": [
          [
            {
              "id": "t14_r0_c0",
              "widthPct": 31.94,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": true,
              "align": "left",
              "text": "Nombres y Apellidos del/la estudiante",
              "kind": "label"
            },
            {
              "id": "t14_r0_c1",
              "widthPct": 45.84,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "",
              "kind": "input",
              "fieldKey": "t14_r0_c1",
              "autoFill": "estudiante.nombre",
              "placeholder": "Nombres y Apellidos del/la estudiante"
            },
            {
              "id": "t14_r0_c2",
              "widthPct": 22.22,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": true,
              "align": "left",
              "text": "RUN",
              "kind": "label"
            }
          ]
        ]
      },
      {
        "tableIndex": 15,
        "rows": [
          [
            {
              "id": "t15_r0_c0",
              "widthPct": 100.0,
              "rowSpan": 1,
              "vMerge": null,
              "fill": "A5C9EB",
              "bold": true,
              "align": "left",
              "text": "PROFESIONAL/LES QUE HAN PARTICIPADO EN EL PROCESO DE REEVALUACIÓN DE NEE",
              "kind": "banner"
            }
          ],
          [
            {
              "id": "t15_r1_c0",
              "widthPct": 33.33,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "Profesionales (Nombre completo)",
              "kind": "label"
            },
            {
              "id": "t15_r1_c1",
              "widthPct": 25.0,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "Profesión/ Especialidad/ Cargo",
              "kind": "label"
            },
            {
              "id": "t15_r1_c2",
              "widthPct": 23.6,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "Fono/E-mail",
              "kind": "label"
            },
            {
              "id": "t15_r1_c3",
              "widthPct": 18.06,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "Registro profesional",
              "kind": "label"
            }
          ],
          [
            {
              "id": "t15_r2_c0",
              "widthPct": 33.33,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "",
              "kind": "input",
              "fieldKey": "t15_r2_c0",
              "autoFill": "equipo.row0.nombre",
              "placeholder": "Profesionales (Nombre completo)"
            },
            {
              "id": "t15_r2_c1",
              "widthPct": 25.0,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "",
              "kind": "input",
              "fieldKey": "t15_r2_c1",
              "autoFill": "equipo.row0.especialidad",
              "placeholder": "Profesión/ Especialidad/ Cargo"
            },
            {
              "id": "t15_r2_c2",
              "widthPct": 23.6,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "",
              "kind": "input",
              "fieldKey": "t15_r2_c2",
              "autoFill": "equipo.row0.contacto",
              "placeholder": "Fono/E-mail"
            },
            {
              "id": "t15_r2_c3",
              "widthPct": 18.06,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "",
              "kind": "input",
              "fieldKey": "t15_r2_c3",
              "autoFill": "equipo.row0.registro",
              "placeholder": "Registro profesional"
            }
          ],
          [
            {
              "id": "t15_r3_c0",
              "widthPct": 33.33,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "",
              "kind": "input",
              "fieldKey": "t15_r3_c0",
              "autoFill": "equipo.row1.nombre"
            },
            {
              "id": "t15_r3_c1",
              "widthPct": 25.0,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "",
              "kind": "input",
              "fieldKey": "t15_r3_c1",
              "autoFill": "equipo.row1.especialidad"
            },
            {
              "id": "t15_r3_c2",
              "widthPct": 23.6,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "",
              "kind": "input",
              "fieldKey": "t15_r3_c2",
              "autoFill": "equipo.row1.contacto"
            },
            {
              "id": "t15_r3_c3",
              "widthPct": 18.06,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "",
              "kind": "input",
              "fieldKey": "t15_r3_c3",
              "autoFill": "equipo.row1.registro"
            }
          ],
          [
            {
              "id": "t15_r4_c0",
              "widthPct": 33.33,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "",
              "kind": "input",
              "fieldKey": "t15_r4_c0",
              "autoFill": "equipo.row2.nombre"
            },
            {
              "id": "t15_r4_c1",
              "widthPct": 25.0,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "",
              "kind": "input",
              "fieldKey": "t15_r4_c1",
              "autoFill": "equipo.row2.especialidad"
            },
            {
              "id": "t15_r4_c2",
              "widthPct": 23.6,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "",
              "kind": "input",
              "fieldKey": "t15_r4_c2",
              "autoFill": "equipo.row2.contacto"
            },
            {
              "id": "t15_r4_c3",
              "widthPct": 18.06,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "",
              "kind": "input",
              "fieldKey": "t15_r4_c3",
              "autoFill": "equipo.row2.registro"
            }
          ],
          [
            {
              "id": "t15_r5_c0",
              "widthPct": 33.33,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "",
              "kind": "input",
              "fieldKey": "t15_r5_c0",
              "autoFill": "equipo.row3.nombre"
            },
            {
              "id": "t15_r5_c1",
              "widthPct": 25.0,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "",
              "kind": "input",
              "fieldKey": "t15_r5_c1",
              "autoFill": "equipo.row3.especialidad"
            },
            {
              "id": "t15_r5_c2",
              "widthPct": 23.6,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "",
              "kind": "input",
              "fieldKey": "t15_r5_c2",
              "autoFill": "equipo.row3.contacto"
            },
            {
              "id": "t15_r5_c3",
              "widthPct": 18.06,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "",
              "kind": "input",
              "fieldKey": "t15_r5_c3",
              "autoFill": "equipo.row3.registro"
            }
          ],
          [
            {
              "id": "t15_r6_c0",
              "widthPct": 33.33,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "",
              "kind": "input",
              "fieldKey": "t15_r6_c0",
              "autoFill": "equipo.row4.nombre"
            },
            {
              "id": "t15_r6_c1",
              "widthPct": 25.0,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "",
              "kind": "input",
              "fieldKey": "t15_r6_c1",
              "autoFill": "equipo.row4.especialidad"
            },
            {
              "id": "t15_r6_c2",
              "widthPct": 23.6,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "",
              "kind": "input",
              "fieldKey": "t15_r6_c2",
              "autoFill": "equipo.row4.contacto"
            },
            {
              "id": "t15_r6_c3",
              "widthPct": 18.06,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "",
              "kind": "input",
              "fieldKey": "t15_r6_c3",
              "autoFill": "equipo.row4.registro"
            }
          ]
        ]
      },
      {
        "tableIndex": 16,
        "rows": [
          [
            {
              "id": "t16_r0_c0",
              "widthPct": 100.0,
              "rowSpan": 1,
              "vMerge": null,
              "fill": "DAE9F7",
              "bold": true,
              "align": "left",
              "text": "EVALUACIÓN DEL DÉFICIT (TL) ASOCIADO A LAS NEE",
              "kind": "banner"
            }
          ],
          [
            {
              "id": "t16_r1_c0",
              "widthPct": 100.0,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": true,
              "align": "left",
              "text": "Registre fecha, resultados, procedimientos, exámenes  y pruebas utilizadas (Adjunte evidencias).",
              "kind": "prompt_input",
              "fieldKey": "t16_r1_c0",
              "multiline": true
            }
          ],
          [
            {
              "id": "t16_r2_c0",
              "widthPct": 51.39,
              "rowSpan": 1,
              "vMerge": null,
              "fill": "4C94D8",
              "bold": true,
              "align": "left",
              "text": "DECISIÓN DEL EQUIPO QUE REEVALÚA",
              "kind": "banner"
            },
            {
              "id": "t16_r2_c1",
              "widthPct": 48.61,
              "rowSpan": 1,
              "vMerge": null,
              "fill": "4C94D8",
              "bold": true,
              "align": "right",
              "text": "AÑO ESCOLAR 20",
              "kind": "prompt_input",
              "fieldKey": "t16_r2_c1",
              "autoFill": "expediente.anioEscolar"
            }
          ],
          [
            {
              "id": "t16_r3_c0",
              "widthPct": 100.0,
              "rowSpan": 1,
              "vMerge": null,
              "fill": "A5C9EB",
              "bold": true,
              "align": "left",
              "text": "Considerando los progresos en el aprendizaje y en la evolución del TL del estudiante durante el período evaluado (anual) la decisión del equipo es la siguiente:\n☐ El/la estudiante debe egresar  ☐ del PIE  ☐ de la escuela de lenguaje\n☐ El/la estudiante debe continuar  ☐ en el PIE  ☐ en la escuela de lenguaje  Fecha:",
              "kind": "prompt_checkbox",
              "checkboxes": [
                {
                  "key": "t16_r3_c0_cb0",
                  "label": "El/la estudiante debe egresar"
                },
                {
                  "key": "t16_r3_c0_cb1",
                  "label": "del PIE"
                },
                {
                  "key": "t16_r3_c0_cb2",
                  "label": "de la escuela de lenguaje"
                },
                {
                  "key": "t16_r3_c0_cb3",
                  "label": "El/la estudiante debe continuar"
                },
                {
                  "key": "t16_r3_c0_cb4",
                  "label": "en el PIE"
                },
                {
                  "key": "t16_r3_c0_cb5",
                  "label": "en la escuela de lenguaje  Fecha:"
                }
              ],
              "fieldKey": "t16_r3_c0_txt",
              "placeholder": "Especificar..."
            }
          ],
          [
            {
              "id": "t16_r4_c0",
              "widthPct": 100.0,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": true,
              "align": "left",
              "text": "Fundamentos de la decisión (adjunte evidencias)",
              "kind": "prompt_input",
              "fieldKey": "t16_r4_c0",
              "multiline": true
            }
          ],
          [
            {
              "id": "t16_r5_c0",
              "widthPct": 100.0,
              "rowSpan": 1,
              "vMerge": null,
              "fill": "DAE9F7",
              "bold": true,
              "align": "left",
              "text": "COMENTARIOS, RECOMENDACIONES, OBSERVACIONES:",
              "kind": "prompt_input",
              "fieldKey": "t16_r5_c0",
              "multiline": true
            }
          ],
          [
            {
              "id": "t16_r6_c0",
              "widthPct": 100.0,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "",
              "kind": "input",
              "fieldKey": "t16_r6_c0",
              "placeholder": "Escriba aquí su respuesta...",
              "multiline": true
            }
          ]
        ]
      }
    ]
  },
  "DEA": {
    "codigo": "DEA",
    "tipoNee": "NEET",
    "nombreCorto": "Dificultades Específicas del Aprendizaje (DEA)",
    "tituloOficial": "FORMULARIO ÚNICO SÍNTESIS REEVALUACIÓN - DIFICULTADES ESPECÍFICAS DEL APRENDIZAJE (DEA)",
    "subtituloNormativo": "Reevaluación Diagnóstica Integral de Necesidades Educativas Especiales (Decreto Supremo 170/09)",
    "footerLegal": "LOS DATOS CONTENIDOS EN ESTE DOCUMENTO SON CONFIDENCIALES, SU DIVULGACIÓN O USO INDEBIDO ES PENADA POR LA LEY",
    "intro": [
      "La evaluación de la efectividad de la respuesta educativa implementada para el/la estudiante debe ser realizada colaborativamente por el equipo de profesionales. Este formulario debe considerar la información del progreso del alumno/a recogida en el proceso de REEVALUACIÓN."
    ],
    "palette": {
      "primary": "#9BBB59",
      "secondary": "#C2D69B",
      "tertiary": "#EAF1DD"
    },
    "tables": [
      {
        "tableIndex": 0,
        "rows": [
          [
            {
              "id": "t0_r0_c0",
              "widthPct": 74.87,
              "rowSpan": 1,
              "vMerge": null,
              "fill": "9BBB59",
              "bold": true,
              "align": "left",
              "text": "I  SÍNTESIS GENERAL DE REEVALUACIÓN",
              "kind": "banner"
            },
            {
              "id": "t0_r0_c1",
              "widthPct": 25.13,
              "rowSpan": 1,
              "vMerge": null,
              "fill": "9BBB59",
              "bold": true,
              "align": "left",
              "text": "",
              "kind": "banner"
            }
          ]
        ]
      },
      {
        "tableIndex": 1,
        "rows": [
          [
            {
              "id": "t1_r0_c0",
              "widthPct": 100.0,
              "rowSpan": 1,
              "vMerge": null,
              "fill": "C2D69B",
              "bold": true,
              "align": "left",
              "text": "1.- DATOS DE IDENTIFICACIÓN (Escriba con letra legible o marque con una equis (X) según corresponda)",
              "kind": "banner"
            }
          ],
          [
            {
              "id": "t1_r1_c0",
              "widthPct": 100.0,
              "rowSpan": 1,
              "vMerge": null,
              "fill": "D6E3BC",
              "bold": true,
              "align": "left",
              "text": "DEL ESTUDIANTE",
              "kind": "banner"
            }
          ],
          [
            {
              "id": "t1_r2_c0",
              "widthPct": 45.94,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "",
              "kind": "input",
              "fieldKey": "t1_r2_c0",
              "autoFill": "estudiante.nombre",
              "placeholder": "Nombres y Apellidos"
            },
            {
              "id": "t1_r2_c1",
              "widthPct": 16.42,
              "rowSpan": 2,
              "vMerge": "restart",
              "fill": null,
              "bold": true,
              "align": "left",
              "text": "Fecha nac. (dd/mm/aaaa)",
              "kind": "label"
            },
            {
              "id": "t1_r2_c2",
              "widthPct": 18.02,
              "rowSpan": 2,
              "vMerge": "restart",
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "Edad (en años y meses)",
              "kind": "label"
            },
            {
              "id": "t1_r2_c3",
              "widthPct": 19.61,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": true,
              "align": "left",
              "text": "",
              "kind": "input",
              "fieldKey": "t1_r2_c3",
              "autoFill": "estudiante.rut",
              "placeholder": "RUN"
            }
          ],
          [
            {
              "id": "t1_r3_c0",
              "widthPct": 45.94,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": true,
              "align": "left",
              "text": "Nombres y Apellidos",
              "kind": "label"
            },
            {
              "id": "t1_r3_c1",
              "widthPct": 16.42,
              "rowSpan": 1,
              "vMerge": "continue",
              "fill": null,
              "bold": false,
              "align": "center",
              "text": "",
              "kind": "label"
            },
            {
              "id": "t1_r3_c2",
              "widthPct": 18.02,
              "rowSpan": 1,
              "vMerge": "continue",
              "fill": null,
              "bold": false,
              "align": "center",
              "text": "",
              "kind": "label"
            },
            {
              "id": "t1_r3_c3",
              "widthPct": 19.61,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": true,
              "align": "left",
              "text": "RUN",
              "kind": "label"
            }
          ],
          [
            {
              "id": "t1_r4_c0",
              "widthPct": 16.8,
              "rowSpan": 2,
              "vMerge": "restart",
              "fill": null,
              "bold": true,
              "align": "left",
              "text": "Participación en PIE",
              "kind": "label"
            },
            {
              "id": "t1_r4_c1",
              "widthPct": 9.71,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": true,
              "align": "center",
              "text": "",
              "kind": "input",
              "fieldKey": "t1_r4_c1",
              "placeholder": "Desde (año)"
            },
            {
              "id": "t1_r4_c2",
              "widthPct": 9.72,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "center",
              "text": "",
              "kind": "input",
              "fieldKey": "t1_r4_c2",
              "autoFill": "expediente.anioEscolar",
              "placeholder": "Año actual"
            },
            {
              "id": "t1_r4_c3",
              "widthPct": 9.72,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "center",
              "text": "",
              "kind": "input",
              "fieldKey": "t1_r4_c3",
              "autoFill": "estudiante.cursoActual",
              "placeholder": "Curso actual"
            },
            {
              "id": "t1_r4_c4",
              "widthPct": 45.79,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": true,
              "align": "left",
              "text": "Reevaluación de proceso o avance educativo en el PIE",
              "kind": "prompt_input",
              "fieldKey": "t1_r4_c4",
              "multiline": true
            },
            {
              "id": "t1_r4_c5",
              "widthPct": 8.27,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": true,
              "align": "center",
              "text": "☐",
              "kind": "checkbox_only",
              "checkboxes": [
                {
                  "key": "t1_r4_c5_cb0",
                  "label": ""
                }
              ]
            }
          ],
          [
            {
              "id": "t1_r5_c0",
              "widthPct": 16.8,
              "rowSpan": 1,
              "vMerge": "continue",
              "fill": null,
              "bold": true,
              "align": "left",
              "text": "",
              "kind": "label"
            },
            {
              "id": "t1_r5_c1",
              "widthPct": 9.71,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "desde",
              "kind": "label"
            },
            {
              "id": "t1_r5_c2",
              "widthPct": 9.72,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "Año actual",
              "kind": "label"
            },
            {
              "id": "t1_r5_c3",
              "widthPct": 9.72,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "Curso actual",
              "kind": "label"
            },
            {
              "id": "t1_r5_c4",
              "widthPct": 45.79,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": true,
              "align": "left",
              "text": "Fundamentación de egreso o continuidad en el PIE",
              "kind": "label"
            },
            {
              "id": "t1_r5_c5",
              "widthPct": 8.27,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": true,
              "align": "center",
              "text": "☐",
              "kind": "checkbox_only",
              "checkboxes": [
                {
                  "key": "t1_r5_c5_cb0",
                  "label": ""
                }
              ]
            }
          ],
          [
            {
              "id": "t1_r6_c0",
              "widthPct": 45.94,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "",
              "kind": "input",
              "fieldKey": "t1_r6_c0",
              "autoFill": "establecimiento.nombre",
              "placeholder": "Nombre del Establecimiento"
            },
            {
              "id": "t1_r6_c1",
              "widthPct": 37.23,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "",
              "kind": "input",
              "fieldKey": "t1_r6_c1",
              "autoFill": "establecimiento.director",
              "placeholder": "Nombre director/a"
            },
            {
              "id": "t1_r6_c2",
              "widthPct": 16.82,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "",
              "kind": "input",
              "fieldKey": "t1_r6_c2",
              "autoFill": "establecimiento.rbd",
              "placeholder": "RBD"
            }
          ],
          [
            {
              "id": "t1_r7_c0",
              "widthPct": 45.94,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": true,
              "align": "left",
              "text": "Nombre del Establecimiento",
              "kind": "label"
            },
            {
              "id": "t1_r7_c1",
              "widthPct": 37.23,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "Nombre director/a",
              "kind": "label"
            },
            {
              "id": "t1_r7_c2",
              "widthPct": 16.82,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": true,
              "align": "left",
              "text": "RBD",
              "kind": "label"
            }
          ]
        ]
      },
      {
        "tableIndex": 2,
        "rows": [
          [
            {
              "id": "t2_r0_c0",
              "widthPct": 100.0,
              "rowSpan": 1,
              "vMerge": null,
              "fill": "D6E3BC",
              "bold": true,
              "align": "left",
              "text": "DE LOS PROFESIONALES",
              "kind": "banner"
            }
          ],
          [
            {
              "id": "t2_r1_c0",
              "widthPct": 100.0,
              "rowSpan": 1,
              "vMerge": null,
              "fill": "EAF1DD",
              "bold": true,
              "align": "left",
              "text": "Profesional responsable del proceso de REEVALUACIÓN integral del estudiante.",
              "kind": "prompt_input",
              "fieldKey": "t2_r1_c0",
              "multiline": true
            }
          ],
          [
            {
              "id": "t2_r2_c0",
              "widthPct": 81.85,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "",
              "kind": "input",
              "fieldKey": "t2_r2_c0",
              "autoFill": "profesional.nombre",
              "placeholder": "Nombres y Apellidos",
              "multiline": true
            },
            {
              "id": "t2_r2_c1",
              "widthPct": 18.15,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "",
              "kind": "input",
              "fieldKey": "t2_r2_c1",
              "autoFill": "profesional.rut",
              "placeholder": "RUN"
            }
          ],
          [
            {
              "id": "t2_r3_c0",
              "widthPct": 81.85,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "Nombres y Apellidos",
              "kind": "label"
            },
            {
              "id": "t2_r3_c1",
              "widthPct": 18.15,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "RUN",
              "kind": "label"
            }
          ],
          [
            {
              "id": "t2_r4_c0",
              "widthPct": 42.92,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "",
              "kind": "input",
              "fieldKey": "t2_r4_c0",
              "autoFill": "profesional.profesion",
              "placeholder": "Profesión/ Especialidad"
            },
            {
              "id": "t2_r4_c1",
              "widthPct": 38.93,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "",
              "kind": "input",
              "fieldKey": "t2_r4_c1",
              "autoFill": "profesional.cargo",
              "placeholder": "Cargo"
            },
            {
              "id": "t2_r4_c2",
              "widthPct": 18.15,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "",
              "kind": "input",
              "fieldKey": "t2_r4_c2",
              "autoFill": "profesional.telefono",
              "placeholder": "Fono contacto"
            }
          ],
          [
            {
              "id": "t2_r5_c0",
              "widthPct": 42.92,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "Profesión/ Especialidad",
              "kind": "label"
            },
            {
              "id": "t2_r5_c1",
              "widthPct": 38.93,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "Cargo",
              "kind": "label"
            },
            {
              "id": "t2_r5_c2",
              "widthPct": 18.15,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "Fono contacto",
              "kind": "label"
            }
          ],
          [
            {
              "id": "t2_r6_c0",
              "widthPct": 58.21,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "",
              "kind": "input",
              "fieldKey": "t2_r6_c0",
              "autoFill": "profesional.email",
              "placeholder": "E-mail contacto"
            },
            {
              "id": "t2_r6_c1",
              "widthPct": 18.08,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "",
              "kind": "input",
              "fieldKey": "t2_r6_c1",
              "autoFill": "profesional.firma",
              "placeholder": "Firma profesional"
            },
            {
              "id": "t2_r6_c2",
              "widthPct": 23.72,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "",
              "kind": "input",
              "fieldKey": "t2_r6_c2",
              "autoFill": "fechaHoy",
              "placeholder": "Fecha de registro de la información"
            }
          ],
          [
            {
              "id": "t2_r7_c0",
              "widthPct": 58.21,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "E-mail contacto",
              "kind": "label"
            },
            {
              "id": "t2_r7_c1",
              "widthPct": 18.08,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "Firma profesional",
              "kind": "label"
            },
            {
              "id": "t2_r7_c2",
              "widthPct": 23.72,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "Fecha de registro de la información",
              "kind": "label"
            }
          ]
        ]
      },
      {
        "tableIndex": 3,
        "rows": [
          [
            {
              "id": "t3_r0_c0",
              "widthPct": 100.0,
              "rowSpan": 1,
              "vMerge": null,
              "fill": "EAF1DD",
              "bold": true,
              "align": "left",
              "text": "Profesional/les que han participado en el proceso de entrega de apoyos al estudiante durante el período que se evalúa (profesores, especialistas, familiares, asistentes, compañeros de curso, el propio estudiante, otros).",
              "kind": "label"
            }
          ],
          [
            {
              "id": "t3_r1_c0",
              "widthPct": 35.85,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "Profesionales (Nombre completo)",
              "kind": "label"
            },
            {
              "id": "t3_r1_c1",
              "widthPct": 20.86,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "Profesión/ Especialidad/ Cargo",
              "kind": "label"
            },
            {
              "id": "t3_r1_c2",
              "widthPct": 29.21,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "center",
              "text": "Fono/E-mail",
              "kind": "label"
            },
            {
              "id": "t3_r1_c3",
              "widthPct": 14.08,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "Registro profesional",
              "kind": "label"
            }
          ],
          [
            {
              "id": "t3_r2_c0",
              "widthPct": 35.85,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "",
              "kind": "input",
              "fieldKey": "t3_r2_c0",
              "autoFill": "equipo.row0.nombre",
              "placeholder": "Profesionales (Nombre completo)"
            },
            {
              "id": "t3_r2_c1",
              "widthPct": 20.86,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "",
              "kind": "input",
              "fieldKey": "t3_r2_c1",
              "autoFill": "equipo.row0.especialidad",
              "placeholder": "Profesión/ Especialidad/ Cargo"
            },
            {
              "id": "t3_r2_c2",
              "widthPct": 29.21,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "",
              "kind": "input",
              "fieldKey": "t3_r2_c2",
              "autoFill": "equipo.row0.contacto",
              "placeholder": "Fono/E-mail"
            },
            {
              "id": "t3_r2_c3",
              "widthPct": 14.08,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "",
              "kind": "input",
              "fieldKey": "t3_r2_c3",
              "autoFill": "equipo.row0.registro",
              "placeholder": "Registro profesional"
            }
          ],
          [
            {
              "id": "t3_r3_c0",
              "widthPct": 35.85,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "",
              "kind": "input",
              "fieldKey": "t3_r3_c0",
              "autoFill": "equipo.row1.nombre"
            },
            {
              "id": "t3_r3_c1",
              "widthPct": 20.86,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "",
              "kind": "input",
              "fieldKey": "t3_r3_c1",
              "autoFill": "equipo.row1.especialidad"
            },
            {
              "id": "t3_r3_c2",
              "widthPct": 29.21,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "",
              "kind": "input",
              "fieldKey": "t3_r3_c2",
              "autoFill": "equipo.row1.contacto"
            },
            {
              "id": "t3_r3_c3",
              "widthPct": 14.08,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "",
              "kind": "input",
              "fieldKey": "t3_r3_c3",
              "autoFill": "equipo.row1.registro"
            }
          ],
          [
            {
              "id": "t3_r4_c0",
              "widthPct": 35.85,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "",
              "kind": "input",
              "fieldKey": "t3_r4_c0",
              "autoFill": "equipo.row2.nombre"
            },
            {
              "id": "t3_r4_c1",
              "widthPct": 20.86,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "",
              "kind": "input",
              "fieldKey": "t3_r4_c1",
              "autoFill": "equipo.row2.especialidad"
            },
            {
              "id": "t3_r4_c2",
              "widthPct": 29.21,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "",
              "kind": "input",
              "fieldKey": "t3_r4_c2",
              "autoFill": "equipo.row2.contacto"
            },
            {
              "id": "t3_r4_c3",
              "widthPct": 14.08,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "",
              "kind": "input",
              "fieldKey": "t3_r4_c3",
              "autoFill": "equipo.row2.registro"
            }
          ],
          [
            {
              "id": "t3_r5_c0",
              "widthPct": 35.85,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "",
              "kind": "input",
              "fieldKey": "t3_r5_c0",
              "autoFill": "equipo.row3.nombre"
            },
            {
              "id": "t3_r5_c1",
              "widthPct": 20.86,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "",
              "kind": "input",
              "fieldKey": "t3_r5_c1",
              "autoFill": "equipo.row3.especialidad"
            },
            {
              "id": "t3_r5_c2",
              "widthPct": 29.21,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "",
              "kind": "input",
              "fieldKey": "t3_r5_c2",
              "autoFill": "equipo.row3.contacto"
            },
            {
              "id": "t3_r5_c3",
              "widthPct": 14.08,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "",
              "kind": "input",
              "fieldKey": "t3_r5_c3",
              "autoFill": "equipo.row3.registro"
            }
          ],
          [
            {
              "id": "t3_r6_c0",
              "widthPct": 35.85,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "",
              "kind": "input",
              "fieldKey": "t3_r6_c0",
              "autoFill": "equipo.row4.nombre"
            },
            {
              "id": "t3_r6_c1",
              "widthPct": 20.86,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "",
              "kind": "input",
              "fieldKey": "t3_r6_c1",
              "autoFill": "equipo.row4.especialidad"
            },
            {
              "id": "t3_r6_c2",
              "widthPct": 29.21,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "",
              "kind": "input",
              "fieldKey": "t3_r6_c2",
              "autoFill": "equipo.row4.contacto"
            },
            {
              "id": "t3_r6_c3",
              "widthPct": 14.08,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "",
              "kind": "input",
              "fieldKey": "t3_r6_c3",
              "autoFill": "equipo.row4.registro"
            }
          ]
        ]
      },
      {
        "tableIndex": 4,
        "rows": [
          [
            {
              "id": "t4_r0_c0",
              "widthPct": 100.0,
              "rowSpan": 1,
              "vMerge": null,
              "fill": "C2D69B",
              "bold": true,
              "align": "left",
              "text": "2. SÍNTESIS DE LA REEVALUACIÓN DE NEE",
              "kind": "banner"
            }
          ],
          [
            {
              "id": "t4_r1_c0",
              "widthPct": 100.0,
              "rowSpan": 1,
              "vMerge": null,
              "fill": "D6E3BC",
              "bold": true,
              "align": "left",
              "text": "DIAGNÓSTICO:  Indique el diagnóstico del déficit asociado a NEE, actualmente  vigente para el/la estudiante y en base al cual el establecimiento educacional recibe la subvención de educación especial",
              "kind": "banner"
            }
          ],
          [
            {
              "id": "t4_r2_c0",
              "widthPct": 38.77,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": true,
              "align": "left",
              "text": "☐  Dificultad Específica del  Aprendizaje (DEA)",
              "kind": "checkbox_only",
              "checkboxes": [
                {
                  "key": "t4_r2_c0_cb0",
                  "label": "Dificultad Específica del  Aprendizaje (DEA)"
                }
              ]
            },
            {
              "id": "t4_r2_c1",
              "widthPct": 15.27,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": true,
              "align": "center",
              "text": "Fecha emisión diagnóstico actual",
              "kind": "label"
            },
            {
              "id": "t4_r2_c2",
              "widthPct": 11.1,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "center",
              "text": "",
              "kind": "input",
              "fieldKey": "t4_r2_c2",
              "autoFill": "expediente.fechaEmisionDiagnostico",
              "placeholder": "Fecha emisión diagnóstico actual"
            },
            {
              "id": "t4_r2_c3",
              "widthPct": 23.6,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "center",
              "text": "¿Existen cambios al diagnostico de ingreso actualmente vigente?",
              "kind": "label"
            },
            {
              "id": "t4_r2_c4",
              "widthPct": 5.55,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "center",
              "text": "☐ SI",
              "kind": "checkbox_only",
              "checkboxes": [
                {
                  "key": "t4_r2_c4_cb0",
                  "label": "SI"
                }
              ]
            },
            {
              "id": "t4_r2_c5",
              "widthPct": 5.71,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "center",
              "text": "☐ NO",
              "kind": "checkbox_only",
              "checkboxes": [
                {
                  "key": "t4_r2_c5_cb0",
                  "label": "NO"
                }
              ]
            }
          ],
          [
            {
              "id": "t4_r3_c0",
              "widthPct": 100.0,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": true,
              "align": "center",
              "text": "Registre nuevas evaluaciones o reevaluaciones realizadas (médica, psicopedagógica, psicológica, fonoaudiológica, etc.) y las modificaciones al diagnóstico si las hubiere. Adjunte evidencias correspondientes. (Registre en punto IV de este formulario, cuando corresponda).",
              "kind": "prompt_input",
              "fieldKey": "t4_r3_c0",
              "multiline": true
            }
          ],
          [
            {
              "id": "t4_r4_c0",
              "widthPct": 40.4,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "Señale datos del profesional(es) que emite(n) el nuevo diagnostico o sus modificaciones (detalle especialidad(es)",
              "kind": "prompt_input",
              "fieldKey": "t4_r4_c0",
              "multiline": true
            },
            {
              "id": "t4_r4_c1",
              "widthPct": 59.6,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "",
              "kind": "input",
              "fieldKey": "t4_r4_c1"
            }
          ],
          [
            {
              "id": "t4_r5_c0",
              "widthPct": 100.0,
              "rowSpan": 1,
              "vMerge": null,
              "fill": "D6E3BC",
              "bold": true,
              "align": "left",
              "text": "AVANCES EDUCATIVOS",
              "kind": "banner"
            }
          ],
          [
            {
              "id": "t4_r6_c0",
              "widthPct": 100.0,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": true,
              "align": "left",
              "text": "Describa los  principales progresos del estudiante en su proceso educativo y en la evolución de sus NEE (desarrollo de capacidades, nivel alcanzado en relación a su edad y curso, aspectos de su desarrollo personal y social, estilo y ritmo  de aprendizaje, situación de la familia, entre otros).",
              "kind": "prompt_input",
              "fieldKey": "t4_r6_c0",
              "multiline": true
            }
          ],
          [
            {
              "id": "t4_r7_c0",
              "widthPct": 82.04,
              "rowSpan": 2,
              "vMerge": "restart",
              "fill": null,
              "bold": true,
              "align": "left",
              "text": "Resuma las principales áreas en las que el/la estudiante presenta dificultades en su aprendizaje",
              "kind": "prompt_input",
              "fieldKey": "t4_r7_c0",
              "multiline": true
            },
            {
              "id": "t4_r7_c1",
              "widthPct": 17.96,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "center",
              "text": "¿Se mantienen sus NEE?\n☐ SI  ☐  NO",
              "kind": "checkbox_only",
              "checkboxes": [
                {
                  "key": "t4_r7_c1_cb0",
                  "label": "SI"
                },
                {
                  "key": "t4_r7_c1_cb1",
                  "label": "NO"
                }
              ]
            }
          ],
          [
            {
              "id": "t4_r8_c0",
              "widthPct": 82.04,
              "rowSpan": 1,
              "vMerge": "continue",
              "fill": null,
              "bold": true,
              "align": "left",
              "text": "",
              "kind": "label"
            },
            {
              "id": "t4_r8_c1",
              "widthPct": 17.96,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "center",
              "text": "¿Requiere continuar con apoyos especializados?\n☐ SI  ☐  NO",
              "kind": "checkbox_only",
              "checkboxes": [
                {
                  "key": "t4_r8_c1_cb0",
                  "label": "SI"
                },
                {
                  "key": "t4_r8_c1_cb1",
                  "label": "NO"
                }
              ]
            }
          ],
          [
            {
              "id": "t4_r9_c0",
              "widthPct": 100.0,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": true,
              "align": "left",
              "text": "OBSERVACIONES:",
              "kind": "prompt_input",
              "fieldKey": "t4_r9_c0",
              "multiline": true
            }
          ]
        ]
      },
      {
        "tableIndex": 5,
        "rows": [
          [
            {
              "id": "t5_r0_c0",
              "widthPct": 83.1,
              "rowSpan": 1,
              "vMerge": null,
              "fill": "C2D69B",
              "bold": true,
              "align": "left",
              "text": "3. DOCUMENTOS (EVIDENCIAS)  DEL PROCESO DE REEVALUACIÓN QUE SE ADJUNTAN A ESTE FORMULARIO:",
              "kind": "banner"
            },
            {
              "id": "t5_r0_c1",
              "widthPct": 16.9,
              "rowSpan": 1,
              "vMerge": null,
              "fill": "C2D69B",
              "bold": true,
              "align": "left",
              "text": "N° documentos",
              "kind": "prompt_input",
              "fieldKey": "t5_r0_c1"
            }
          ],
          [
            {
              "id": "t5_r1_c0",
              "widthPct": 100.0,
              "rowSpan": 1,
              "vMerge": null,
              "fill": "F2F2F2",
              "bold": true,
              "align": "left",
              "text": "Informes/ Certificados/ Evaluaciones:\n☐ Anamnesis  ☐ Entrevista a la familia  ☐ Pauta de Observación  ☐ Protocolos de evaluación\n☐ Escolar  ☐  Social  ☐. Psicológica  ☐ Fonoaudiológica  ☐ Pedagógica  ☐ Psicopedagógica  ☐ Evaluación de aprendizaje\n☐ Examen general de salud  ☐ Examen especializado de salud (señale cuál)",
              "kind": "prompt_checkbox",
              "checkboxes": [
                {
                  "key": "t5_r1_c0_cb0",
                  "label": "Anamnesis"
                },
                {
                  "key": "t5_r1_c0_cb1",
                  "label": "Entrevista a la familia"
                },
                {
                  "key": "t5_r1_c0_cb2",
                  "label": "Pauta de Observación"
                },
                {
                  "key": "t5_r1_c0_cb3",
                  "label": "Protocolos de evaluación"
                },
                {
                  "key": "t5_r1_c0_cb4",
                  "label": "Escolar"
                },
                {
                  "key": "t5_r1_c0_cb5",
                  "label": "Social"
                },
                {
                  "key": "t5_r1_c0_cb6",
                  "label": "Psicológica"
                },
                {
                  "key": "t5_r1_c0_cb7",
                  "label": "Fonoaudiológica"
                },
                {
                  "key": "t5_r1_c0_cb8",
                  "label": "Pedagógica"
                },
                {
                  "key": "t5_r1_c0_cb9",
                  "label": "Psicopedagógica"
                },
                {
                  "key": "t5_r1_c0_cb10",
                  "label": "Evaluación de aprendizaje"
                },
                {
                  "key": "t5_r1_c0_cb11",
                  "label": "Examen general de salud"
                },
                {
                  "key": "t5_r1_c0_cb12",
                  "label": "Examen especializado de salud (señale cuál)"
                }
              ],
              "fieldKey": "t5_r1_c0_txt",
              "placeholder": "Especificar..."
            }
          ],
          [
            {
              "id": "t5_r2_c0",
              "widthPct": 100.0,
              "rowSpan": 1,
              "vMerge": null,
              "fill": "F2F2F2",
              "bold": true,
              "align": "left",
              "text": "☐ Otro(s) (especificar):",
              "kind": "prompt_checkbox",
              "checkboxes": [
                {
                  "key": "t5_r2_c0_cb0",
                  "label": "Otro(s) (especificar):"
                }
              ],
              "fieldKey": "t5_r2_c0_txt",
              "placeholder": "Especificar..."
            }
          ],
          [
            {
              "id": "t5_r3_c0",
              "widthPct": 100.0,
              "rowSpan": 1,
              "vMerge": null,
              "fill": "9BBB59",
              "bold": true,
              "align": "left",
              "text": "",
              "kind": "input",
              "fieldKey": "t5_r3_c0",
              "placeholder": "Escriba aquí su respuesta...",
              "multiline": true
            }
          ]
        ]
      },
      {
        "tableIndex": 6,
        "rows": [
          [
            {
              "id": "t6_r0_c0",
              "widthPct": 69.29,
              "rowSpan": 1,
              "vMerge": null,
              "fill": "9BBB59",
              "bold": true,
              "align": "left",
              "text": "II  REEVALUACIÓN PSICOEDUCATIVA Y ESPECIALIZADA",
              "kind": "banner"
            },
            {
              "id": "t6_r0_c1",
              "widthPct": 30.71,
              "rowSpan": 1,
              "vMerge": null,
              "fill": "C2D69B",
              "bold": true,
              "align": "left",
              "text": "RUN estudiante:",
              "kind": "banner",
              "fieldKey": "t6_r0_c1_run",
              "autoFill": "estudiante.rut"
            }
          ]
        ]
      },
      {
        "tableIndex": 7,
        "rows": [
          [
            {
              "id": "t7_r0_c0",
              "widthPct": 100.0,
              "rowSpan": 1,
              "vMerge": null,
              "fill": "C2D69B",
              "bold": true,
              "align": "left",
              "text": "AVANCES DEL/ LA ESTUDIANTE  EN EL CONTEXTO ESCOLAR",
              "kind": "banner"
            }
          ],
          [
            {
              "id": "t7_r1_c0",
              "widthPct": 100.0,
              "rowSpan": 1,
              "vMerge": null,
              "fill": "EAF1DD",
              "bold": true,
              "align": "left",
              "text": "Describa brevemente la evolución observada en su desempeño  y participación en el currículo",
              "kind": "prompt_input",
              "fieldKey": "t7_r1_c0",
              "multiline": true
            }
          ],
          [
            {
              "id": "t7_r2_c0",
              "widthPct": 100.0,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "Describa los principales aprendizajes curriculares logrados por el/la estudiante en el período evaluado :",
              "kind": "label"
            }
          ],
          [
            {
              "id": "t7_r3_c0",
              "widthPct": 100.0,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "",
              "kind": "input",
              "fieldKey": "t7_r3_c0",
              "placeholder": "Describa los aprendizajes curriculares no logrados y principales asignaturas en las que mantiene dificultades",
              "multiline": true
            }
          ],
          [
            {
              "id": "t7_r4_c0",
              "widthPct": 100.0,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "Describa los aprendizajes curriculares no logrados y principales asignaturas en las que mantiene dificultades",
              "kind": "prompt_input",
              "fieldKey": "t7_r4_c0",
              "multiline": true
            }
          ],
          [
            {
              "id": "t7_r5_c0",
              "widthPct": 100.0,
              "rowSpan": 1,
              "vMerge": null,
              "fill": "EAF1DD",
              "bold": true,
              "align": "left",
              "text": "Describa brevemente los progresos en sus habilidades para aprender y participar en la sala de clases, y otros espacios",
              "kind": "prompt_input",
              "fieldKey": "t7_r5_c0",
              "multiline": true
            }
          ],
          [
            {
              "id": "t7_r6_c0",
              "widthPct": 100.0,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "Señale logros relevantes o destacados y dificultades que presenta para participar en el contexto escolar (aula, patio, otros) y familiar.",
              "kind": "prompt_input",
              "fieldKey": "t7_r6_c0",
              "multiline": true
            }
          ],
          [
            {
              "id": "t7_r7_c0",
              "widthPct": 100.0,
              "rowSpan": 1,
              "vMerge": null,
              "fill": "EAF1DD",
              "bold": true,
              "align": "left",
              "text": "Señale aquellos aspectos destacados respecto del curso y del establecimiento (disminución de barreras)",
              "kind": "label"
            }
          ],
          [
            {
              "id": "t7_r8_c0",
              "widthPct": 100.0,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "",
              "kind": "input",
              "fieldKey": "t7_r8_c0",
              "placeholder": "Escriba aquí su respuesta...",
              "multiline": true
            }
          ]
        ]
      },
      {
        "tableIndex": 8,
        "rows": [
          [
            {
              "id": "t8_r0_c0",
              "widthPct": 100.0,
              "rowSpan": 1,
              "vMerge": null,
              "fill": "D6E3BC",
              "bold": true,
              "align": "left",
              "text": "AVANCES EN EL CONTEXTO FAMILIAR Y SOCIAL",
              "kind": "banner"
            }
          ],
          [
            {
              "id": "t8_r1_c0",
              "widthPct": 100.0,
              "rowSpan": 1,
              "vMerge": null,
              "fill": "EAF1DD",
              "bold": true,
              "align": "left",
              "text": "Describa aquellos aspectos destacados respecto a la participación de la familia en los progresos del estudiante",
              "kind": "label"
            }
          ],
          [
            {
              "id": "t8_r2_c0",
              "widthPct": 100.0,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "",
              "kind": "input",
              "fieldKey": "t8_r2_c0",
              "placeholder": "Señale aquellos aspectos a los cuales dar énfasis en el próximo período",
              "multiline": true
            }
          ],
          [
            {
              "id": "t8_r3_c0",
              "widthPct": 100.0,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": true,
              "align": "left",
              "text": "Señale aquellos aspectos a los cuales dar énfasis en el próximo período",
              "kind": "label"
            }
          ],
          [
            {
              "id": "t8_r4_c0",
              "widthPct": 100.0,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "",
              "kind": "input",
              "fieldKey": "t8_r4_c0",
              "placeholder": "Escriba aquí su respuesta...",
              "multiline": true
            }
          ]
        ]
      },
      {
        "tableIndex": 9,
        "rows": [
          [
            {
              "id": "t9_r0_c0",
              "widthPct": 100.0,
              "rowSpan": 1,
              "vMerge": null,
              "fill": "D6E3BC",
              "bold": true,
              "align": "left",
              "text": "AVANCES ESPECÍFICOS",
              "kind": "banner"
            }
          ],
          [
            {
              "id": "t9_r1_c0",
              "widthPct": 100.0,
              "rowSpan": 1,
              "vMerge": null,
              "fill": "EAF1DD",
              "bold": true,
              "align": "left",
              "text": "A) Describa los progresos del/la estudiante en relación al DEA con los apoyos especializados",
              "kind": "prompt_input",
              "fieldKey": "t9_r1_c0",
              "multiline": true
            }
          ],
          [
            {
              "id": "t9_r2_c0",
              "widthPct": 100.0,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "Señalar cambios más relevantes respecto de su proceso en la lectura, escritura, aprendizajes matemáticos (comprensión, escritura, nivel lector, otros)",
              "kind": "label"
            }
          ],
          [
            {
              "id": "t9_r3_c0",
              "widthPct": 100.0,
              "rowSpan": 1,
              "vMerge": null,
              "fill": "EAF1DD",
              "bold": true,
              "align": "left",
              "text": "B) Señale aquellos aspectos y/ habilidades en estas áreas a los cuales dar énfasis durante el próximo periodo académico",
              "kind": "prompt_input",
              "fieldKey": "t9_r3_c0",
              "multiline": true
            }
          ],
          [
            {
              "id": "t9_r4_c0",
              "widthPct": 100.0,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "En la lectura:",
              "kind": "prompt_input",
              "fieldKey": "t9_r4_c0",
              "multiline": true
            }
          ],
          [
            {
              "id": "t9_r5_c0",
              "widthPct": 100.0,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "En la escritura:",
              "kind": "prompt_input",
              "fieldKey": "t9_r5_c0",
              "multiline": true
            }
          ],
          [
            {
              "id": "t9_r6_c0",
              "widthPct": 100.0,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "En sus aprendizajes matemáticos",
              "kind": "label"
            }
          ],
          [
            {
              "id": "t9_r7_c0",
              "widthPct": 100.0,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "Otros",
              "kind": "label"
            }
          ],
          [
            {
              "id": "t9_r8_c0",
              "widthPct": 100.0,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "OBSERVACIONES:",
              "kind": "label"
            }
          ],
          [
            {
              "id": "t9_r9_c0",
              "widthPct": 100.0,
              "rowSpan": 1,
              "vMerge": null,
              "fill": "9BBB59",
              "bold": false,
              "align": "left",
              "text": "",
              "kind": "input",
              "fieldKey": "t9_r9_c0",
              "placeholder": "Escriba aquí su respuesta...",
              "multiline": true
            }
          ]
        ]
      },
      {
        "tableIndex": 10,
        "rows": [
          [
            {
              "id": "t10_r0_c0",
              "widthPct": 73.61,
              "rowSpan": 1,
              "vMerge": null,
              "fill": "9BBB59",
              "bold": true,
              "align": "left",
              "text": "III.  EVALUACIÓN DE LOS APOYOS",
              "kind": "banner"
            },
            {
              "id": "t10_r0_c1",
              "widthPct": 26.39,
              "rowSpan": 1,
              "vMerge": null,
              "fill": "C2D69B",
              "bold": true,
              "align": "left",
              "text": "RUN estudiante:",
              "kind": "banner",
              "fieldKey": "t10_r0_c1_run",
              "autoFill": "estudiante.rut"
            }
          ],
          [
            {
              "id": "t10_r1_c0",
              "widthPct": 100.0,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": true,
              "align": "left",
              "text": "Señale ámbitos generales en los que el/la estudiante requirió apoyos especializados:\n☐ curricular general  ☐ asignaturas específicas  ☐ lenguaje oral  ☐ afectivo social  ☐ funcionamiento adaptativo  ☐ autonomía\n☐ funciones cognitivas  ☐ funciones ejecutivas  ☐ comunicación  ☐ adaptación social  ☐  otro(s)",
              "kind": "checkbox_only",
              "checkboxes": [
                {
                  "key": "t10_r1_c0_cb0",
                  "label": "curricular general"
                },
                {
                  "key": "t10_r1_c0_cb1",
                  "label": "asignaturas específicas"
                },
                {
                  "key": "t10_r1_c0_cb2",
                  "label": "lenguaje oral"
                },
                {
                  "key": "t10_r1_c0_cb3",
                  "label": "afectivo social"
                },
                {
                  "key": "t10_r1_c0_cb4",
                  "label": "funcionamiento adaptativo"
                },
                {
                  "key": "t10_r1_c0_cb5",
                  "label": "autonomía"
                },
                {
                  "key": "t10_r1_c0_cb6",
                  "label": "funciones cognitivas"
                },
                {
                  "key": "t10_r1_c0_cb7",
                  "label": "funciones ejecutivas"
                },
                {
                  "key": "t10_r1_c0_cb8",
                  "label": "comunicación"
                },
                {
                  "key": "t10_r1_c0_cb9",
                  "label": "adaptación social"
                },
                {
                  "key": "t10_r1_c0_cb10",
                  "label": "otro(s)"
                }
              ]
            }
          ],
          [
            {
              "id": "t10_r2_c0",
              "widthPct": 100.0,
              "rowSpan": 1,
              "vMerge": null,
              "fill": "D6E3BC",
              "bold": true,
              "align": "left",
              "text": "1. Describa la EFECTIVIDAD DE LOS DISTINTOS TIPOS DE APOYOS IMPLEMENTADOS durante el período evaluado, destacando los más relevantes para el aprendizaje.  Señale aquellos apoyos a los que se debe dar continuidad y aquellos que deben ser replanteados.",
              "kind": "banner"
            }
          ],
          [
            {
              "id": "t10_r3_c0",
              "widthPct": 26.39,
              "rowSpan": 2,
              "vMerge": "restart",
              "fill": "EAF1DD",
              "bold": true,
              "align": "center",
              "text": "APOYO ESPECÍFICO",
              "kind": "label"
            },
            {
              "id": "t10_r3_c1",
              "widthPct": 26.4,
              "rowSpan": 2,
              "vMerge": "restart",
              "fill": "EAF1DD",
              "bold": true,
              "align": "center",
              "text": "EFECTIVIDAD",
              "kind": "label"
            },
            {
              "id": "t10_r3_c2",
              "widthPct": 12.49,
              "rowSpan": 1,
              "vMerge": null,
              "fill": "EAF1DD",
              "bold": true,
              "align": "center",
              "text": "CONTINUIDAD",
              "kind": "label"
            },
            {
              "id": "t10_r3_c3",
              "widthPct": 34.72,
              "rowSpan": 2,
              "vMerge": "restart",
              "fill": "EAF1DD",
              "bold": true,
              "align": "center",
              "text": "OBSERVACIONES",
              "kind": "label"
            }
          ],
          [
            {
              "id": "t10_r4_c0",
              "widthPct": 26.39,
              "rowSpan": 1,
              "vMerge": "continue",
              "fill": null,
              "bold": true,
              "align": "left",
              "text": "",
              "kind": "label"
            },
            {
              "id": "t10_r4_c1",
              "widthPct": 26.4,
              "rowSpan": 1,
              "vMerge": "continue",
              "fill": null,
              "bold": true,
              "align": "left",
              "text": "",
              "kind": "label"
            },
            {
              "id": "t10_r4_c2",
              "widthPct": 6.94,
              "rowSpan": 1,
              "vMerge": null,
              "fill": "EAF1DD",
              "bold": true,
              "align": "center",
              "text": "SI",
              "kind": "label"
            },
            {
              "id": "t10_r4_c3",
              "widthPct": 5.56,
              "rowSpan": 1,
              "vMerge": null,
              "fill": "EAF1DD",
              "bold": true,
              "align": "center",
              "text": "NO",
              "kind": "label"
            },
            {
              "id": "t10_r4_c4",
              "widthPct": 34.72,
              "rowSpan": 1,
              "vMerge": "continue",
              "fill": null,
              "bold": true,
              "align": "left",
              "text": "",
              "kind": "label"
            }
          ],
          [
            {
              "id": "t10_r5_c0",
              "widthPct": 26.39,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": true,
              "align": "left",
              "text": "PERSONAL",
              "kind": "label"
            },
            {
              "id": "t10_r5_c1",
              "widthPct": 26.4,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "",
              "kind": "input",
              "fieldKey": "t10_r5_c1",
              "placeholder": "PERSONAL"
            },
            {
              "id": "t10_r5_c2",
              "widthPct": 6.94,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": true,
              "align": "center",
              "text": "☐",
              "kind": "checkbox_only",
              "checkboxes": [
                {
                  "key": "t10_r5_c2_cb0",
                  "label": ""
                }
              ]
            },
            {
              "id": "t10_r5_c3",
              "widthPct": 5.56,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": true,
              "align": "center",
              "text": "☐",
              "kind": "checkbox_only",
              "checkboxes": [
                {
                  "key": "t10_r5_c3_cb0",
                  "label": ""
                }
              ]
            },
            {
              "id": "t10_r5_c4",
              "widthPct": 34.72,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "",
              "kind": "input",
              "fieldKey": "t10_r5_c4"
            }
          ],
          [
            {
              "id": "t10_r6_c0",
              "widthPct": 26.39,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": true,
              "align": "left",
              "text": "CURRICULAR",
              "kind": "label"
            },
            {
              "id": "t10_r6_c1",
              "widthPct": 26.4,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "",
              "kind": "input",
              "fieldKey": "t10_r6_c1",
              "placeholder": "CURRICULAR"
            },
            {
              "id": "t10_r6_c2",
              "widthPct": 6.94,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": true,
              "align": "center",
              "text": "☐",
              "kind": "checkbox_only",
              "checkboxes": [
                {
                  "key": "t10_r6_c2_cb0",
                  "label": ""
                }
              ]
            },
            {
              "id": "t10_r6_c3",
              "widthPct": 5.56,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": true,
              "align": "center",
              "text": "☐",
              "kind": "checkbox_only",
              "checkboxes": [
                {
                  "key": "t10_r6_c3_cb0",
                  "label": ""
                }
              ]
            },
            {
              "id": "t10_r6_c4",
              "widthPct": 34.72,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "",
              "kind": "input",
              "fieldKey": "t10_r6_c4"
            }
          ],
          [
            {
              "id": "t10_r7_c0",
              "widthPct": 26.39,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": true,
              "align": "left",
              "text": "MEDIOS Y RECURSOS MATERIALES",
              "kind": "label"
            },
            {
              "id": "t10_r7_c1",
              "widthPct": 26.4,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "",
              "kind": "input",
              "fieldKey": "t10_r7_c1",
              "autoFill": "estudiante.cursoActual",
              "placeholder": "MEDIOS Y RECURSOS MATERIALES"
            },
            {
              "id": "t10_r7_c2",
              "widthPct": 6.94,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": true,
              "align": "center",
              "text": "☐",
              "kind": "checkbox_only",
              "checkboxes": [
                {
                  "key": "t10_r7_c2_cb0",
                  "label": ""
                }
              ]
            },
            {
              "id": "t10_r7_c3",
              "widthPct": 5.56,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": true,
              "align": "center",
              "text": "☐",
              "kind": "checkbox_only",
              "checkboxes": [
                {
                  "key": "t10_r7_c3_cb0",
                  "label": ""
                }
              ]
            },
            {
              "id": "t10_r7_c4",
              "widthPct": 34.72,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "",
              "kind": "input",
              "fieldKey": "t10_r7_c4"
            }
          ],
          [
            {
              "id": "t10_r8_c0",
              "widthPct": 26.39,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": true,
              "align": "left",
              "text": "ORGANIZATIVO",
              "kind": "label"
            },
            {
              "id": "t10_r8_c1",
              "widthPct": 26.4,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "",
              "kind": "input",
              "fieldKey": "t10_r8_c1",
              "placeholder": "ORGANIZATIVO"
            },
            {
              "id": "t10_r8_c2",
              "widthPct": 6.94,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": true,
              "align": "center",
              "text": "☐",
              "kind": "checkbox_only",
              "checkboxes": [
                {
                  "key": "t10_r8_c2_cb0",
                  "label": ""
                }
              ]
            },
            {
              "id": "t10_r8_c3",
              "widthPct": 5.56,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": true,
              "align": "center",
              "text": "☐",
              "kind": "checkbox_only",
              "checkboxes": [
                {
                  "key": "t10_r8_c3_cb0",
                  "label": ""
                }
              ]
            },
            {
              "id": "t10_r8_c4",
              "widthPct": 34.72,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "",
              "kind": "input",
              "fieldKey": "t10_r8_c4"
            }
          ],
          [
            {
              "id": "t10_r9_c0",
              "widthPct": 26.39,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": true,
              "align": "left",
              "text": "FAMILIAR",
              "kind": "label"
            },
            {
              "id": "t10_r9_c1",
              "widthPct": 26.4,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "",
              "kind": "input",
              "fieldKey": "t10_r9_c1",
              "placeholder": "FAMILIAR"
            },
            {
              "id": "t10_r9_c2",
              "widthPct": 6.94,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": true,
              "align": "center",
              "text": "☐",
              "kind": "checkbox_only",
              "checkboxes": [
                {
                  "key": "t10_r9_c2_cb0",
                  "label": ""
                }
              ]
            },
            {
              "id": "t10_r9_c3",
              "widthPct": 5.56,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": true,
              "align": "center",
              "text": "☐",
              "kind": "checkbox_only",
              "checkboxes": [
                {
                  "key": "t10_r9_c3_cb0",
                  "label": ""
                }
              ]
            },
            {
              "id": "t10_r9_c4",
              "widthPct": 34.72,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "",
              "kind": "input",
              "fieldKey": "t10_r9_c4"
            }
          ],
          [
            {
              "id": "t10_r10_c0",
              "widthPct": 26.39,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": true,
              "align": "left",
              "text": "OTROS APOYOS\n(Señale cuál(es):",
              "kind": "prompt_input",
              "fieldKey": "t10_r10_c0_otro",
              "placeholder": "Indique cuál..."
            },
            {
              "id": "t10_r10_c1",
              "widthPct": 26.4,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "",
              "kind": "input",
              "fieldKey": "t10_r10_c1",
              "placeholder": "OTROS APOYOS\n(Señale cuál(es):"
            },
            {
              "id": "t10_r10_c2",
              "widthPct": 6.94,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": true,
              "align": "center",
              "text": "☐",
              "kind": "checkbox_only",
              "checkboxes": [
                {
                  "key": "t10_r10_c2_cb0",
                  "label": ""
                }
              ]
            },
            {
              "id": "t10_r10_c3",
              "widthPct": 5.56,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": true,
              "align": "center",
              "text": "☐",
              "kind": "checkbox_only",
              "checkboxes": [
                {
                  "key": "t10_r10_c3_cb0",
                  "label": ""
                }
              ]
            },
            {
              "id": "t10_r10_c4",
              "widthPct": 34.72,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "",
              "kind": "input",
              "fieldKey": "t10_r10_c4"
            }
          ]
        ]
      },
      {
        "tableIndex": 11,
        "rows": [
          [
            {
              "id": "t11_r0_c0",
              "widthPct": 100.0,
              "rowSpan": 1,
              "vMerge": null,
              "fill": "C2D69B",
              "bold": true,
              "align": "left",
              "text": "2. ESTRATEGIAS",
              "kind": "banner"
            }
          ],
          [
            {
              "id": "t11_r1_c0",
              "widthPct": 100.0,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": true,
              "align": "left",
              "text": "Describa brevemente las estrategias de trabajo utilizadas por el equipo de aula  y otros profesionales y personas de la comunidad escolar que han resultado efectivas para proporcionar los apoyos y ajustar la respuesta educativa a las NEE del  alumno o alumna.",
              "kind": "prompt_input",
              "fieldKey": "t11_r1_c0",
              "multiline": true
            }
          ],
          [
            {
              "id": "t11_r2_c0",
              "widthPct": 100.0,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": true,
              "align": "left",
              "text": "Describa brevemente la efectividad de las estrategias de apoyo implementadas hacia la familia y las recomendaciones para período escolar siguiente",
              "kind": "prompt_input",
              "fieldKey": "t11_r2_c0",
              "multiline": true
            }
          ],
          [
            {
              "id": "t11_r3_c0",
              "widthPct": 100.0,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": true,
              "align": "left",
              "text": "Señale y describa brevemente si el estudiante requiere nuevos apoyos para favorecer su aprendizaje y participación  en el contexto escolar.",
              "kind": "prompt_input",
              "fieldKey": "t11_r3_c0",
              "multiline": true
            }
          ]
        ]
      },
      {
        "tableIndex": 12,
        "rows": [
          [
            {
              "id": "t12_r0_c0",
              "widthPct": 100.0,
              "rowSpan": 1,
              "vMerge": null,
              "fill": "D6E3BC",
              "bold": true,
              "align": "left",
              "text": "COMENTARIOS, OBSERVACIONES Y SUGERENCIAS GENERALES PARA EL PRÓXIMO PERÍODO\nIncluya si el/la estudiante será o no promovido/a de curso/nivel  en consideración a logros y progresos obtenidos, y su continuidad o egreso del PIE* si corresponde. * (Registre en punto  IV, en hoja siguiente )",
              "kind": "prompt_input",
              "fieldKey": "t12_r0_c0",
              "multiline": true
            }
          ],
          [
            {
              "id": "t12_r1_c0",
              "widthPct": 100.0,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "",
              "kind": "input",
              "fieldKey": "t12_r1_c0",
              "placeholder": "Escriba aquí su respuesta...",
              "multiline": true
            }
          ],
          [
            {
              "id": "t12_r2_c0",
              "widthPct": 100.0,
              "rowSpan": 1,
              "vMerge": null,
              "fill": "D6E3BC",
              "bold": false,
              "align": "left",
              "text": "",
              "kind": "input",
              "fieldKey": "t12_r2_c0",
              "placeholder": "Escriba aquí su respuesta...",
              "multiline": true
            }
          ]
        ]
      },
      {
        "tableIndex": 13,
        "rows": [
          [
            {
              "id": "t13_r0_c0",
              "widthPct": 100.0,
              "rowSpan": 1,
              "vMerge": null,
              "fill": "9BBB59",
              "bold": true,
              "align": "left",
              "text": "IV.- REEVALUACIÓN DE EGRESO Y/O CONTINUIDAD DEL ESTUDIANTE EN EL PIE",
              "kind": "banner"
            }
          ]
        ]
      },
      {
        "tableIndex": 14,
        "rows": [
          [
            {
              "id": "t14_r0_c0",
              "widthPct": 31.94,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": true,
              "align": "left",
              "text": "Nombres y Apellidos del/la estudiante",
              "kind": "label"
            },
            {
              "id": "t14_r0_c1",
              "widthPct": 45.84,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "",
              "kind": "input",
              "fieldKey": "t14_r0_c1",
              "autoFill": "estudiante.nombre",
              "placeholder": "Nombres y Apellidos del/la estudiante"
            },
            {
              "id": "t14_r0_c2",
              "widthPct": 22.22,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": true,
              "align": "left",
              "text": "RUN",
              "kind": "label"
            }
          ]
        ]
      },
      {
        "tableIndex": 15,
        "rows": [
          [
            {
              "id": "t15_r0_c0",
              "widthPct": 100.0,
              "rowSpan": 1,
              "vMerge": null,
              "fill": "D6E3BC",
              "bold": true,
              "align": "left",
              "text": "PROFESIONAL/LES QUE HAN PARTICIPADO EN EL PROCESO DE REEVALUACIÓN DE NEE",
              "kind": "banner"
            }
          ],
          [
            {
              "id": "t15_r1_c0",
              "widthPct": 33.33,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "Profesionales (Nombre completo)",
              "kind": "label"
            },
            {
              "id": "t15_r1_c1",
              "widthPct": 25.0,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "Profesión/ Especialidad/ Cargo",
              "kind": "label"
            },
            {
              "id": "t15_r1_c2",
              "widthPct": 27.78,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "Fono/E-mail",
              "kind": "label"
            },
            {
              "id": "t15_r1_c3",
              "widthPct": 13.88,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "Registro profesional",
              "kind": "label"
            }
          ],
          [
            {
              "id": "t15_r2_c0",
              "widthPct": 33.33,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "",
              "kind": "input",
              "fieldKey": "t15_r2_c0",
              "autoFill": "equipo.row0.nombre",
              "placeholder": "Profesionales (Nombre completo)"
            },
            {
              "id": "t15_r2_c1",
              "widthPct": 25.0,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "",
              "kind": "input",
              "fieldKey": "t15_r2_c1",
              "autoFill": "equipo.row0.especialidad",
              "placeholder": "Profesión/ Especialidad/ Cargo"
            },
            {
              "id": "t15_r2_c2",
              "widthPct": 27.78,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "",
              "kind": "input",
              "fieldKey": "t15_r2_c2",
              "autoFill": "equipo.row0.contacto",
              "placeholder": "Fono/E-mail"
            },
            {
              "id": "t15_r2_c3",
              "widthPct": 13.88,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "",
              "kind": "input",
              "fieldKey": "t15_r2_c3",
              "autoFill": "equipo.row0.registro",
              "placeholder": "Registro profesional"
            }
          ],
          [
            {
              "id": "t15_r3_c0",
              "widthPct": 33.33,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "",
              "kind": "input",
              "fieldKey": "t15_r3_c0",
              "autoFill": "equipo.row1.nombre"
            },
            {
              "id": "t15_r3_c1",
              "widthPct": 25.0,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "",
              "kind": "input",
              "fieldKey": "t15_r3_c1",
              "autoFill": "equipo.row1.especialidad"
            },
            {
              "id": "t15_r3_c2",
              "widthPct": 27.78,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "",
              "kind": "input",
              "fieldKey": "t15_r3_c2",
              "autoFill": "equipo.row1.contacto"
            },
            {
              "id": "t15_r3_c3",
              "widthPct": 13.88,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "",
              "kind": "input",
              "fieldKey": "t15_r3_c3",
              "autoFill": "equipo.row1.registro"
            }
          ],
          [
            {
              "id": "t15_r4_c0",
              "widthPct": 33.33,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "",
              "kind": "input",
              "fieldKey": "t15_r4_c0",
              "autoFill": "equipo.row2.nombre"
            },
            {
              "id": "t15_r4_c1",
              "widthPct": 25.0,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "",
              "kind": "input",
              "fieldKey": "t15_r4_c1",
              "autoFill": "equipo.row2.especialidad"
            },
            {
              "id": "t15_r4_c2",
              "widthPct": 27.78,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "",
              "kind": "input",
              "fieldKey": "t15_r4_c2",
              "autoFill": "equipo.row2.contacto"
            },
            {
              "id": "t15_r4_c3",
              "widthPct": 13.88,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "",
              "kind": "input",
              "fieldKey": "t15_r4_c3",
              "autoFill": "equipo.row2.registro"
            }
          ],
          [
            {
              "id": "t15_r5_c0",
              "widthPct": 33.33,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "",
              "kind": "input",
              "fieldKey": "t15_r5_c0",
              "autoFill": "equipo.row3.nombre"
            },
            {
              "id": "t15_r5_c1",
              "widthPct": 25.0,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "",
              "kind": "input",
              "fieldKey": "t15_r5_c1",
              "autoFill": "equipo.row3.especialidad"
            },
            {
              "id": "t15_r5_c2",
              "widthPct": 27.78,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "",
              "kind": "input",
              "fieldKey": "t15_r5_c2",
              "autoFill": "equipo.row3.contacto"
            },
            {
              "id": "t15_r5_c3",
              "widthPct": 13.88,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "",
              "kind": "input",
              "fieldKey": "t15_r5_c3",
              "autoFill": "equipo.row3.registro"
            }
          ],
          [
            {
              "id": "t15_r6_c0",
              "widthPct": 33.33,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "",
              "kind": "input",
              "fieldKey": "t15_r6_c0",
              "autoFill": "equipo.row4.nombre"
            },
            {
              "id": "t15_r6_c1",
              "widthPct": 25.0,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "",
              "kind": "input",
              "fieldKey": "t15_r6_c1",
              "autoFill": "equipo.row4.especialidad"
            },
            {
              "id": "t15_r6_c2",
              "widthPct": 27.78,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "",
              "kind": "input",
              "fieldKey": "t15_r6_c2",
              "autoFill": "equipo.row4.contacto"
            },
            {
              "id": "t15_r6_c3",
              "widthPct": 13.88,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "",
              "kind": "input",
              "fieldKey": "t15_r6_c3",
              "autoFill": "equipo.row4.registro"
            }
          ]
        ]
      },
      {
        "tableIndex": 16,
        "rows": [
          [
            {
              "id": "t16_r0_c0",
              "widthPct": 100.0,
              "rowSpan": 1,
              "vMerge": null,
              "fill": "D6E3BC",
              "bold": true,
              "align": "left",
              "text": "EVALUACIÓN DEL DÉFICIT (DEA) ASOCIADO A LAS NEE",
              "kind": "banner"
            }
          ],
          [
            {
              "id": "t16_r1_c0",
              "widthPct": 100.0,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": true,
              "align": "left",
              "text": "Registre resultados, procedimientos, exámenes  y pruebas utilizadas (Adjunte evidencias).",
              "kind": "prompt_input",
              "fieldKey": "t16_r1_c0",
              "multiline": true
            }
          ]
        ]
      },
      {
        "tableIndex": 17,
        "rows": [
          [
            {
              "id": "t17_r0_c0",
              "widthPct": 51.39,
              "rowSpan": 1,
              "vMerge": null,
              "fill": "9BBB59",
              "bold": true,
              "align": "left",
              "text": "DECISIÓN DEL EQUIPO QUE REEVALÚA",
              "kind": "banner"
            },
            {
              "id": "t17_r0_c1",
              "widthPct": 48.61,
              "rowSpan": 1,
              "vMerge": null,
              "fill": "9BBB59",
              "bold": true,
              "align": "right",
              "text": "AÑO ESCOLAR 20",
              "kind": "prompt_input",
              "fieldKey": "t17_r0_c1",
              "autoFill": "expediente.anioEscolar"
            }
          ],
          [
            {
              "id": "t17_r1_c0",
              "widthPct": 100.0,
              "rowSpan": 1,
              "vMerge": null,
              "fill": "C2D69B",
              "bold": true,
              "align": "left",
              "text": "Considerando los progresos en el aprendizaje y en la evolución del déficit asociado a NEE, alcanzados por el estudiante durante el período evaluado: ☐ anual; ☐ dos años, la decisión del equipo es la siguiente:\n☐ El/la estudiante debe egresar del PIE  ☐ El/la estudiante debe  continuar en el PIE  Fecha:",
              "kind": "prompt_checkbox",
              "checkboxes": [
                {
                  "key": "t17_r1_c0_cb0",
                  "label": "anual;"
                },
                {
                  "key": "t17_r1_c0_cb1",
                  "label": "dos años, la decisión del equipo es la siguiente:"
                },
                {
                  "key": "t17_r1_c0_cb2",
                  "label": "El/la estudiante debe egresar del PIE"
                },
                {
                  "key": "t17_r1_c0_cb3",
                  "label": "El/la estudiante debe  continuar en el PIE  Fecha:"
                }
              ],
              "fieldKey": "t17_r1_c0_txt",
              "placeholder": "Especificar..."
            }
          ],
          [
            {
              "id": "t17_r2_c0",
              "widthPct": 100.0,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": true,
              "align": "left",
              "text": "Fundamentos de la decisión (adjunte evidencias)",
              "kind": "prompt_input",
              "fieldKey": "t17_r2_c0",
              "multiline": true
            }
          ]
        ]
      },
      {
        "tableIndex": 18,
        "rows": [
          [
            {
              "id": "t18_r0_c0",
              "widthPct": 100.0,
              "rowSpan": 1,
              "vMerge": null,
              "fill": "D6E3BC",
              "bold": true,
              "align": "left",
              "text": "COMENTARIOS, RECOMENDACIONES, OBSERVACIONES:",
              "kind": "prompt_input",
              "fieldKey": "t18_r0_c0",
              "multiline": true
            }
          ],
          [
            {
              "id": "t18_r1_c0",
              "widthPct": 100.0,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "",
              "kind": "input",
              "fieldKey": "t18_r1_c0",
              "placeholder": "Escriba aquí su respuesta...",
              "multiline": true
            }
          ],
          [
            {
              "id": "t18_r2_c0",
              "widthPct": 100.0,
              "rowSpan": 1,
              "vMerge": null,
              "fill": "92D050",
              "bold": false,
              "align": "left",
              "text": "",
              "kind": "input",
              "fieldKey": "t18_r2_c0",
              "placeholder": "Escriba aquí su respuesta...",
              "multiline": true
            }
          ]
        ]
      }
    ]
  },
  "TDA": {
    "codigo": "TDA",
    "tipoNee": "NEET",
    "nombreCorto": "Trastorno de Déficit Atencional (TDA / TDAH)",
    "tituloOficial": "FORMULARIO ÚNICO SÍNTESIS REEVALUACIÓN – TRASTORNO DE DÉFICIT ATENCIONAL (TDA)",
    "subtituloNormativo": "Reevaluación Diagnóstica Integral de Necesidades Educativas Especiales (Decreto Supremo 170/09)",
    "footerLegal": "LOS DATOS CONTENIDOS EN ESTE DOCUMENTO SON CONFIDENCIALES, SU DIVULGACIÓN O USO INDEBIDO ES PENADA POR LA LEY",
    "intro": [
      "La evaluación de la efectividad de la respuesta educativa implementada para el/la estudiante debe ser realizada colaborativamente por el equipo de profesionales. Este formulario, debe considerar la información del progreso del alumno/a recogida en el proceso de REEVALUACIÓN."
    ],
    "palette": {
      "primary": "#9BBB59",
      "secondary": "#C2D69B",
      "tertiary": "#EAF1DD"
    },
    "tables": [
      {
        "tableIndex": 0,
        "rows": [
          [
            {
              "id": "t0_r0_c0",
              "widthPct": 74.87,
              "rowSpan": 1,
              "vMerge": null,
              "fill": "9BBB59",
              "bold": true,
              "align": "left",
              "text": "I  SÍNTESIS GENERAL DE REEVALUACIÓN",
              "kind": "banner"
            },
            {
              "id": "t0_r0_c1",
              "widthPct": 25.13,
              "rowSpan": 1,
              "vMerge": null,
              "fill": "9BBB59",
              "bold": true,
              "align": "left",
              "text": "",
              "kind": "banner"
            }
          ]
        ]
      },
      {
        "tableIndex": 1,
        "rows": [
          [
            {
              "id": "t1_r0_c0",
              "widthPct": 100.0,
              "rowSpan": 1,
              "vMerge": null,
              "fill": "C2D69B",
              "bold": true,
              "align": "left",
              "text": "1.- DATOS DE IDENTIFICACIÓN (Escriba con letra legible o marque con una equis (X) según corresponda)",
              "kind": "banner"
            }
          ],
          [
            {
              "id": "t1_r1_c0",
              "widthPct": 100.0,
              "rowSpan": 1,
              "vMerge": null,
              "fill": "D6E3BC",
              "bold": true,
              "align": "left",
              "text": "DEL ESTUDIANTE",
              "kind": "banner"
            }
          ],
          [
            {
              "id": "t1_r2_c0",
              "widthPct": 45.94,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "",
              "kind": "input",
              "fieldKey": "t1_r2_c0",
              "autoFill": "estudiante.nombre",
              "placeholder": "Nombres y Apellidos"
            },
            {
              "id": "t1_r2_c1",
              "widthPct": 17.8,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": true,
              "align": "left",
              "text": "",
              "kind": "input",
              "fieldKey": "t1_r2_c1",
              "autoFill": "estudiante.fechaNacimiento",
              "placeholder": "Fecha nac. (dd/mm/aaaa)"
            },
            {
              "id": "t1_r2_c2",
              "widthPct": 20.82,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "",
              "kind": "input",
              "fieldKey": "t1_r2_c2",
              "autoFill": "estudiante.edad",
              "placeholder": "Edad (en años y meses)"
            },
            {
              "id": "t1_r2_c3",
              "widthPct": 15.44,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "",
              "kind": "input",
              "fieldKey": "t1_r2_c3",
              "autoFill": "estudiante.rut",
              "placeholder": "RUN"
            }
          ],
          [
            {
              "id": "t1_r3_c0",
              "widthPct": 45.94,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": true,
              "align": "left",
              "text": "Nombres y Apellidos",
              "kind": "label"
            },
            {
              "id": "t1_r3_c1",
              "widthPct": 17.8,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": true,
              "align": "left",
              "text": "Fecha nac. (dd/mm/aaaa)",
              "kind": "label"
            },
            {
              "id": "t1_r3_c2",
              "widthPct": 20.82,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "Edad (en años y meses)",
              "kind": "label"
            },
            {
              "id": "t1_r3_c3",
              "widthPct": 15.44,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": true,
              "align": "left",
              "text": "RUN",
              "kind": "label"
            }
          ],
          [
            {
              "id": "t1_r4_c0",
              "widthPct": 16.8,
              "rowSpan": 2,
              "vMerge": "restart",
              "fill": null,
              "bold": true,
              "align": "left",
              "text": "Participación en PIE",
              "kind": "label"
            },
            {
              "id": "t1_r4_c1",
              "widthPct": 9.71,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": true,
              "align": "center",
              "text": "",
              "kind": "input",
              "fieldKey": "t1_r4_c1",
              "placeholder": "Desde (año)"
            },
            {
              "id": "t1_r4_c2",
              "widthPct": 9.72,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "center",
              "text": "",
              "kind": "input",
              "fieldKey": "t1_r4_c2",
              "autoFill": "expediente.anioEscolar",
              "placeholder": "Año actual"
            },
            {
              "id": "t1_r4_c3",
              "widthPct": 9.72,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "center",
              "text": "",
              "kind": "input",
              "fieldKey": "t1_r4_c3",
              "autoFill": "estudiante.cursoActual",
              "placeholder": "Curso actual"
            },
            {
              "id": "t1_r4_c4",
              "widthPct": 45.79,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": true,
              "align": "left",
              "text": "Reevaluación de proceso o avance educativo en el PIE",
              "kind": "prompt_input",
              "fieldKey": "t1_r4_c4",
              "multiline": true
            },
            {
              "id": "t1_r4_c5",
              "widthPct": 8.27,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": true,
              "align": "center",
              "text": "☐",
              "kind": "checkbox_only",
              "checkboxes": [
                {
                  "key": "t1_r4_c5_cb0",
                  "label": ""
                }
              ]
            }
          ],
          [
            {
              "id": "t1_r5_c0",
              "widthPct": 16.8,
              "rowSpan": 1,
              "vMerge": "continue",
              "fill": null,
              "bold": true,
              "align": "left",
              "text": "",
              "kind": "label"
            },
            {
              "id": "t1_r5_c1",
              "widthPct": 9.71,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "center",
              "text": "desde",
              "kind": "label"
            },
            {
              "id": "t1_r5_c2",
              "widthPct": 9.72,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "Año actual",
              "kind": "label"
            },
            {
              "id": "t1_r5_c3",
              "widthPct": 9.72,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "Curso actual",
              "kind": "label"
            },
            {
              "id": "t1_r5_c4",
              "widthPct": 45.79,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": true,
              "align": "left",
              "text": "Fundamentación de egreso o continuidad en el PIE",
              "kind": "label"
            },
            {
              "id": "t1_r5_c5",
              "widthPct": 8.27,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": true,
              "align": "center",
              "text": "☐",
              "kind": "checkbox_only",
              "checkboxes": [
                {
                  "key": "t1_r5_c5_cb0",
                  "label": ""
                }
              ]
            }
          ],
          [
            {
              "id": "t1_r6_c0",
              "widthPct": 45.94,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "",
              "kind": "input",
              "fieldKey": "t1_r6_c0",
              "autoFill": "establecimiento.nombre",
              "placeholder": "Nombre del Establecimiento"
            },
            {
              "id": "t1_r6_c1",
              "widthPct": 38.62,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "",
              "kind": "input",
              "fieldKey": "t1_r6_c1",
              "autoFill": "establecimiento.director",
              "placeholder": "Nombre Director/a"
            },
            {
              "id": "t1_r6_c2",
              "widthPct": 15.44,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "",
              "kind": "input",
              "fieldKey": "t1_r6_c2",
              "autoFill": "establecimiento.rbd",
              "placeholder": "RBD"
            }
          ],
          [
            {
              "id": "t1_r7_c0",
              "widthPct": 45.94,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": true,
              "align": "left",
              "text": "Nombre del Establecimiento",
              "kind": "label"
            },
            {
              "id": "t1_r7_c1",
              "widthPct": 38.62,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "Nombre Director/a",
              "kind": "label"
            },
            {
              "id": "t1_r7_c2",
              "widthPct": 15.44,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": true,
              "align": "left",
              "text": "RBD",
              "kind": "label"
            }
          ]
        ]
      },
      {
        "tableIndex": 2,
        "rows": [
          [
            {
              "id": "t2_r0_c0",
              "widthPct": 100.0,
              "rowSpan": 1,
              "vMerge": null,
              "fill": "D6E3BC",
              "bold": true,
              "align": "left",
              "text": "DE LOS PROFESIONALES",
              "kind": "banner"
            }
          ],
          [
            {
              "id": "t2_r1_c0",
              "widthPct": 100.0,
              "rowSpan": 1,
              "vMerge": null,
              "fill": "EAF1DD",
              "bold": true,
              "align": "left",
              "text": "Profesional responsable del proceso de REEVALUACIÓN integral del estudiante.",
              "kind": "prompt_input",
              "fieldKey": "t2_r1_c0",
              "multiline": true
            }
          ],
          [
            {
              "id": "t2_r2_c0",
              "widthPct": 80.4,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "",
              "kind": "input",
              "fieldKey": "t2_r2_c0",
              "autoFill": "profesional.nombre",
              "placeholder": "Nombres y Apellidos",
              "multiline": true
            },
            {
              "id": "t2_r2_c1",
              "widthPct": 19.6,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "",
              "kind": "input",
              "fieldKey": "t2_r2_c1",
              "autoFill": "profesional.rut",
              "placeholder": "RUN"
            }
          ],
          [
            {
              "id": "t2_r3_c0",
              "widthPct": 80.4,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "Nombres y Apellidos",
              "kind": "label"
            },
            {
              "id": "t2_r3_c1",
              "widthPct": 19.6,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "RUN",
              "kind": "label"
            }
          ],
          [
            {
              "id": "t2_r4_c0",
              "widthPct": 45.71,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "",
              "kind": "input",
              "fieldKey": "t2_r4_c0",
              "autoFill": "profesional.profesion",
              "placeholder": "Profesión/ Especialidad"
            },
            {
              "id": "t2_r4_c1",
              "widthPct": 34.69,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "",
              "kind": "input",
              "fieldKey": "t2_r4_c1",
              "autoFill": "profesional.cargo",
              "placeholder": "Cargo"
            },
            {
              "id": "t2_r4_c2",
              "widthPct": 19.6,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "",
              "kind": "input",
              "fieldKey": "t2_r4_c2",
              "autoFill": "profesional.telefono",
              "placeholder": "Fono contacto"
            }
          ],
          [
            {
              "id": "t2_r5_c0",
              "widthPct": 45.71,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "Profesión/ Especialidad",
              "kind": "label"
            },
            {
              "id": "t2_r5_c1",
              "widthPct": 34.69,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "Cargo",
              "kind": "label"
            },
            {
              "id": "t2_r5_c2",
              "widthPct": 19.6,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "Fono contacto",
              "kind": "label"
            }
          ],
          [
            {
              "id": "t2_r6_c0",
              "widthPct": 62.37,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "",
              "kind": "input",
              "fieldKey": "t2_r6_c0",
              "autoFill": "profesional.email",
              "placeholder": "E-mail contacto"
            },
            {
              "id": "t2_r6_c1",
              "widthPct": 15.26,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "",
              "kind": "input",
              "fieldKey": "t2_r6_c1",
              "autoFill": "profesional.firma",
              "placeholder": "Firma profesional"
            },
            {
              "id": "t2_r6_c2",
              "widthPct": 22.37,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "",
              "kind": "input",
              "fieldKey": "t2_r6_c2",
              "autoFill": "fechaHoy",
              "placeholder": "Fecha de registro de la información"
            }
          ],
          [
            {
              "id": "t2_r7_c0",
              "widthPct": 62.37,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "E-mail contacto",
              "kind": "label"
            },
            {
              "id": "t2_r7_c1",
              "widthPct": 15.26,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "Firma profesional",
              "kind": "label"
            },
            {
              "id": "t2_r7_c2",
              "widthPct": 22.37,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "Fecha de registro de la información",
              "kind": "label"
            }
          ]
        ]
      },
      {
        "tableIndex": 3,
        "rows": [
          [
            {
              "id": "t3_r0_c0",
              "widthPct": 100.0,
              "rowSpan": 1,
              "vMerge": null,
              "fill": "EAF1DD",
              "bold": true,
              "align": "left",
              "text": "Profesional/les que han participado en el proceso de entrega de apoyos al estudiante durante el período que se evalúa (profesores, especialistas, familiares, asistentes, compañeros de curso, el propio estudiante, otros).",
              "kind": "label"
            }
          ],
          [
            {
              "id": "t3_r1_c0",
              "widthPct": 35.85,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "Profesionales (Nombre completo)",
              "kind": "label"
            },
            {
              "id": "t3_r1_c1",
              "widthPct": 20.86,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "Profesión/ Especialidad/ Cargo",
              "kind": "label"
            },
            {
              "id": "t3_r1_c2",
              "widthPct": 29.32,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "center",
              "text": "Fono/E-mail",
              "kind": "label"
            },
            {
              "id": "t3_r1_c3",
              "widthPct": 13.96,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "Registro profesional",
              "kind": "label"
            }
          ],
          [
            {
              "id": "t3_r2_c0",
              "widthPct": 35.85,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "",
              "kind": "input",
              "fieldKey": "t3_r2_c0",
              "autoFill": "equipo.row0.nombre",
              "placeholder": "Profesionales (Nombre completo)"
            },
            {
              "id": "t3_r2_c1",
              "widthPct": 20.86,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "",
              "kind": "input",
              "fieldKey": "t3_r2_c1",
              "autoFill": "equipo.row0.especialidad",
              "placeholder": "Profesión/ Especialidad/ Cargo"
            },
            {
              "id": "t3_r2_c2",
              "widthPct": 29.32,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "",
              "kind": "input",
              "fieldKey": "t3_r2_c2",
              "autoFill": "equipo.row0.contacto",
              "placeholder": "Fono/E-mail"
            },
            {
              "id": "t3_r2_c3",
              "widthPct": 13.96,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "",
              "kind": "input",
              "fieldKey": "t3_r2_c3",
              "autoFill": "equipo.row0.registro",
              "placeholder": "Registro profesional"
            }
          ],
          [
            {
              "id": "t3_r3_c0",
              "widthPct": 35.85,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "",
              "kind": "input",
              "fieldKey": "t3_r3_c0",
              "autoFill": "equipo.row1.nombre"
            },
            {
              "id": "t3_r3_c1",
              "widthPct": 20.86,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "",
              "kind": "input",
              "fieldKey": "t3_r3_c1",
              "autoFill": "equipo.row1.especialidad"
            },
            {
              "id": "t3_r3_c2",
              "widthPct": 29.32,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "",
              "kind": "input",
              "fieldKey": "t3_r3_c2",
              "autoFill": "equipo.row1.contacto"
            },
            {
              "id": "t3_r3_c3",
              "widthPct": 13.96,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "",
              "kind": "input",
              "fieldKey": "t3_r3_c3",
              "autoFill": "equipo.row1.registro"
            }
          ],
          [
            {
              "id": "t3_r4_c0",
              "widthPct": 35.85,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "",
              "kind": "input",
              "fieldKey": "t3_r4_c0",
              "autoFill": "equipo.row2.nombre"
            },
            {
              "id": "t3_r4_c1",
              "widthPct": 20.86,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "",
              "kind": "input",
              "fieldKey": "t3_r4_c1",
              "autoFill": "equipo.row2.especialidad"
            },
            {
              "id": "t3_r4_c2",
              "widthPct": 29.32,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "",
              "kind": "input",
              "fieldKey": "t3_r4_c2",
              "autoFill": "equipo.row2.contacto"
            },
            {
              "id": "t3_r4_c3",
              "widthPct": 13.96,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "",
              "kind": "input",
              "fieldKey": "t3_r4_c3",
              "autoFill": "equipo.row2.registro"
            }
          ],
          [
            {
              "id": "t3_r5_c0",
              "widthPct": 35.85,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "",
              "kind": "input",
              "fieldKey": "t3_r5_c0",
              "autoFill": "equipo.row3.nombre"
            },
            {
              "id": "t3_r5_c1",
              "widthPct": 20.86,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "",
              "kind": "input",
              "fieldKey": "t3_r5_c1",
              "autoFill": "equipo.row3.especialidad"
            },
            {
              "id": "t3_r5_c2",
              "widthPct": 29.32,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "",
              "kind": "input",
              "fieldKey": "t3_r5_c2",
              "autoFill": "equipo.row3.contacto"
            },
            {
              "id": "t3_r5_c3",
              "widthPct": 13.96,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "",
              "kind": "input",
              "fieldKey": "t3_r5_c3",
              "autoFill": "equipo.row3.registro"
            }
          ],
          [
            {
              "id": "t3_r6_c0",
              "widthPct": 35.85,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "",
              "kind": "input",
              "fieldKey": "t3_r6_c0",
              "autoFill": "equipo.row4.nombre"
            },
            {
              "id": "t3_r6_c1",
              "widthPct": 20.86,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "",
              "kind": "input",
              "fieldKey": "t3_r6_c1",
              "autoFill": "equipo.row4.especialidad"
            },
            {
              "id": "t3_r6_c2",
              "widthPct": 29.32,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "",
              "kind": "input",
              "fieldKey": "t3_r6_c2",
              "autoFill": "equipo.row4.contacto"
            },
            {
              "id": "t3_r6_c3",
              "widthPct": 13.96,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "",
              "kind": "input",
              "fieldKey": "t3_r6_c3",
              "autoFill": "equipo.row4.registro"
            }
          ]
        ]
      },
      {
        "tableIndex": 4,
        "rows": [
          [
            {
              "id": "t4_r0_c0",
              "widthPct": 100.0,
              "rowSpan": 1,
              "vMerge": null,
              "fill": "D6E3BC",
              "bold": true,
              "align": "left",
              "text": "2. SÍNTESIS DE LA REEVALUACIÓN DE NEE",
              "kind": "banner"
            }
          ],
          [
            {
              "id": "t4_r1_c0",
              "widthPct": 100.0,
              "rowSpan": 1,
              "vMerge": null,
              "fill": "EAF1DD",
              "bold": true,
              "align": "left",
              "text": "DIAGNÓSTICO:  Indique el diagnóstico del déficit asociado a NEE, actualmente  vigente para el/la estudiante y en base al cual el establecimiento educacional recibe la subvención de educación especial",
              "kind": "prompt_input",
              "fieldKey": "t4_r1_c0",
              "multiline": true
            }
          ],
          [
            {
              "id": "t4_r2_c0",
              "widthPct": 48.73,
              "rowSpan": 1,
              "vMerge": null,
              "fill": "D9D9D9",
              "bold": true,
              "align": "left",
              "text": "☐  Trastorno de Déficit Atencional sin Hiperkinesia (TDA)\n☐ Trastorno de Déficit Atencional con Hiperkinesia (TDA-H)",
              "kind": "checkbox_only",
              "checkboxes": [
                {
                  "key": "t4_r2_c0_cb0",
                  "label": "Trastorno de Déficit Atencional sin Hiperkinesia (TDA)"
                },
                {
                  "key": "t4_r2_c0_cb1",
                  "label": "Trastorno de Déficit Atencional con Hiperkinesia (TDA-H)"
                }
              ]
            },
            {
              "id": "t4_r2_c1",
              "widthPct": 12.25,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "center",
              "text": "Fecha emisión diagnóstico actual",
              "kind": "label"
            },
            {
              "id": "t4_r2_c2",
              "widthPct": 13.88,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "center",
              "text": "",
              "kind": "input",
              "fieldKey": "t4_r2_c2",
              "autoFill": "expediente.fechaEmisionDiagnostico",
              "placeholder": "Fecha emisión diagnóstico actual"
            },
            {
              "id": "t4_r2_c3",
              "widthPct": 16.91,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "¿Existen cambios al diagnostico de ingreso actualmente vigente?",
              "kind": "label"
            },
            {
              "id": "t4_r2_c4",
              "widthPct": 4.16,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "☐\nsi",
              "kind": "checkbox_only",
              "checkboxes": [
                {
                  "key": "t4_r2_c4_cb0",
                  "label": "si"
                }
              ]
            },
            {
              "id": "t4_r2_c5",
              "widthPct": 4.07,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "☐\nno",
              "kind": "checkbox_only",
              "checkboxes": [
                {
                  "key": "t4_r2_c5_cb0",
                  "label": "no"
                }
              ]
            }
          ],
          [
            {
              "id": "t4_r3_c0",
              "widthPct": 100.0,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": true,
              "align": "left",
              "text": "Registre nuevas evaluaciones o reevaluaciones realizadas (médica, psicopedagógica, psicológica, fonoaudiológica, etc.) y las modificaciones al diagnóstico si las hubiere. Adjunte evidencias correspondientes. (Registre en punto IV de este formulario, cuando corresponda).",
              "kind": "prompt_input",
              "fieldKey": "t4_r3_c0",
              "multiline": true
            }
          ],
          [
            {
              "id": "t4_r4_c0",
              "widthPct": 40.4,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "Señale datos del profesional(es) que emite(n) el nuevo diagnostico o sus modificaciones (detalle especialidad(es)",
              "kind": "prompt_input",
              "fieldKey": "t4_r4_c0",
              "multiline": true
            },
            {
              "id": "t4_r4_c1",
              "widthPct": 59.6,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "",
              "kind": "input",
              "fieldKey": "t4_r4_c1"
            }
          ],
          [
            {
              "id": "t4_r5_c0",
              "widthPct": 100.0,
              "rowSpan": 1,
              "vMerge": null,
              "fill": "C2D69B",
              "bold": true,
              "align": "left",
              "text": "AVANCES EDUCATIVOS",
              "kind": "banner"
            }
          ],
          [
            {
              "id": "t4_r6_c0",
              "widthPct": 100.0,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": true,
              "align": "left",
              "text": "Describa los  principales progresos del estudiante en su proceso educativo y en la evolución de sus NEE (desarrollo de capacidades, nivel alcanzado en relación a su edad y curso, aspectos de su desarrollo personal y social, estilo y ritmo  de aprendizaje, situación de la familia, entre otros).",
              "kind": "prompt_input",
              "fieldKey": "t4_r6_c0",
              "multiline": true
            }
          ],
          [
            {
              "id": "t4_r7_c0",
              "widthPct": 79.27,
              "rowSpan": 2,
              "vMerge": "restart",
              "fill": null,
              "bold": true,
              "align": "left",
              "text": "Resuma las principales áreas en las que el/la estudiante presenta dificultades y necesita continuar con apoyos especializados para progresar en su aprendizaje.",
              "kind": "prompt_input",
              "fieldKey": "t4_r7_c0",
              "multiline": true
            },
            {
              "id": "t4_r7_c1",
              "widthPct": 20.73,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "center",
              "text": "¿Se mantienen sus NEE?\n☐ SI  ☐  NO",
              "kind": "checkbox_only",
              "checkboxes": [
                {
                  "key": "t4_r7_c1_cb0",
                  "label": "SI"
                },
                {
                  "key": "t4_r7_c1_cb1",
                  "label": "NO"
                }
              ]
            }
          ],
          [
            {
              "id": "t4_r8_c0",
              "widthPct": 79.27,
              "rowSpan": 1,
              "vMerge": "continue",
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "",
              "kind": "label"
            },
            {
              "id": "t4_r8_c1",
              "widthPct": 20.73,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "center",
              "text": "¿Requiere continuar con apoyos especializados?\n☐ SI  ☐  NO",
              "kind": "checkbox_only",
              "checkboxes": [
                {
                  "key": "t4_r8_c1_cb0",
                  "label": "SI"
                },
                {
                  "key": "t4_r8_c1_cb1",
                  "label": "NO"
                }
              ]
            }
          ]
        ]
      },
      {
        "tableIndex": 5,
        "rows": [
          [
            {
              "id": "t5_r0_c0",
              "widthPct": 82.86,
              "rowSpan": 1,
              "vMerge": null,
              "fill": "C2D69B",
              "bold": true,
              "align": "left",
              "text": "3. DOCUMENTOS (EVIDENCIAS)  DEL PROCESO DE REEVALUACIÓN QUE SE ADJUNTAN A ESTE FORMULARIO:",
              "kind": "banner"
            },
            {
              "id": "t5_r0_c1",
              "widthPct": 17.14,
              "rowSpan": 1,
              "vMerge": null,
              "fill": "C2D69B",
              "bold": true,
              "align": "left",
              "text": "N° documentos",
              "kind": "prompt_input",
              "fieldKey": "t5_r0_c1"
            }
          ],
          [
            {
              "id": "t5_r1_c0",
              "widthPct": 100.0,
              "rowSpan": 1,
              "vMerge": null,
              "fill": "F2F2F2",
              "bold": true,
              "align": "left",
              "text": "Informes/ Certificados/ Evaluaciones:\n☐ Anamnesis  ☐ Entrevista a la familia  ☐ Pauta de Observación  ☐  Protocolos de evaluación\n☐ Escolar  ☐ Social  ☐. Psicológica  ☐ Fonoaudiológica  ☐ Pedagógica  ☐ Psicopedagógica  ☐ Evaluación de aprendizaje\n☐ Examen general de salud  ☐ Examen especializado de salud (señale cuál)",
              "kind": "prompt_checkbox",
              "checkboxes": [
                {
                  "key": "t5_r1_c0_cb0",
                  "label": "Anamnesis"
                },
                {
                  "key": "t5_r1_c0_cb1",
                  "label": "Entrevista a la familia"
                },
                {
                  "key": "t5_r1_c0_cb2",
                  "label": "Pauta de Observación"
                },
                {
                  "key": "t5_r1_c0_cb3",
                  "label": "Protocolos de evaluación"
                },
                {
                  "key": "t5_r1_c0_cb4",
                  "label": "Escolar"
                },
                {
                  "key": "t5_r1_c0_cb5",
                  "label": "Social"
                },
                {
                  "key": "t5_r1_c0_cb6",
                  "label": "Psicológica"
                },
                {
                  "key": "t5_r1_c0_cb7",
                  "label": "Fonoaudiológica"
                },
                {
                  "key": "t5_r1_c0_cb8",
                  "label": "Pedagógica"
                },
                {
                  "key": "t5_r1_c0_cb9",
                  "label": "Psicopedagógica"
                },
                {
                  "key": "t5_r1_c0_cb10",
                  "label": "Evaluación de aprendizaje"
                },
                {
                  "key": "t5_r1_c0_cb11",
                  "label": "Examen general de salud"
                },
                {
                  "key": "t5_r1_c0_cb12",
                  "label": "Examen especializado de salud (señale cuál)"
                }
              ],
              "fieldKey": "t5_r1_c0_txt",
              "placeholder": "Especificar..."
            }
          ],
          [
            {
              "id": "t5_r2_c0",
              "widthPct": 100.0,
              "rowSpan": 1,
              "vMerge": null,
              "fill": "F2F2F2",
              "bold": true,
              "align": "left",
              "text": "☐ Otro(s) (especificar):",
              "kind": "prompt_checkbox",
              "checkboxes": [
                {
                  "key": "t5_r2_c0_cb0",
                  "label": "Otro(s) (especificar):"
                }
              ],
              "fieldKey": "t5_r2_c0_txt",
              "placeholder": "Especificar..."
            }
          ],
          [
            {
              "id": "t5_r3_c0",
              "widthPct": 100.0,
              "rowSpan": 1,
              "vMerge": null,
              "fill": "9BBB59",
              "bold": true,
              "align": "left",
              "text": "",
              "kind": "input",
              "fieldKey": "t5_r3_c0",
              "placeholder": "Escriba aquí su respuesta...",
              "multiline": true
            }
          ]
        ]
      },
      {
        "tableIndex": 6,
        "rows": [
          [
            {
              "id": "t6_r0_c0",
              "widthPct": 77.62,
              "rowSpan": 1,
              "vMerge": null,
              "fill": "9BBB59",
              "bold": true,
              "align": "left",
              "text": "II  REEVALUACIÓN PSICOEDUCATIVA Y ESPECIALIZADA",
              "kind": "banner"
            },
            {
              "id": "t6_r0_c1",
              "widthPct": 22.38,
              "rowSpan": 1,
              "vMerge": null,
              "fill": "C2D69B",
              "bold": true,
              "align": "left",
              "text": "RUN estudiante:",
              "kind": "banner",
              "fieldKey": "t6_r0_c1_run",
              "autoFill": "estudiante.rut"
            }
          ]
        ]
      },
      {
        "tableIndex": 7,
        "rows": [
          [
            {
              "id": "t7_r0_c0",
              "widthPct": 100.0,
              "rowSpan": 1,
              "vMerge": null,
              "fill": "D6E3BC",
              "bold": true,
              "align": "left",
              "text": "AVANCES DEL/LA ESTUDIANTE EN EL CONTEXTO ESCOLAR",
              "kind": "banner"
            }
          ],
          [
            {
              "id": "t7_r1_c0",
              "widthPct": 100.0,
              "rowSpan": 1,
              "vMerge": null,
              "fill": "EAF1DD",
              "bold": true,
              "align": "left",
              "text": "Describa brevemente la evolución observada en su desempeño y participación en el currículo",
              "kind": "prompt_input",
              "fieldKey": "t7_r1_c0",
              "multiline": true
            }
          ],
          [
            {
              "id": "t7_r2_c0",
              "widthPct": 100.0,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "Describa los principales aprendizajes curriculares logrados por el/la estudiante en el período evaluado:",
              "kind": "label"
            }
          ],
          [
            {
              "id": "t7_r3_c0",
              "widthPct": 100.0,
              "rowSpan": 1,
              "vMerge": null,
              "fill": "EAF1DD",
              "bold": false,
              "align": "left",
              "text": "",
              "kind": "input",
              "fieldKey": "t7_r3_c0",
              "placeholder": "Describa los aprendizajes curriculares no logrados y principales asignaturas en las que mantiene dificultades",
              "multiline": true
            }
          ],
          [
            {
              "id": "t7_r4_c0",
              "widthPct": 100.0,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "Describa los aprendizajes curriculares no logrados y principales asignaturas en las que mantiene dificultades",
              "kind": "prompt_input",
              "fieldKey": "t7_r4_c0",
              "multiline": true
            }
          ],
          [
            {
              "id": "t7_r5_c0",
              "widthPct": 100.0,
              "rowSpan": 1,
              "vMerge": null,
              "fill": "EAF1DD",
              "bold": true,
              "align": "left",
              "text": "Describa brevemente los progresos en sus habilidades para aprender y participar en la sala de clases, y otros espacios",
              "kind": "prompt_input",
              "fieldKey": "t7_r5_c0",
              "multiline": true
            }
          ],
          [
            {
              "id": "t7_r6_c0",
              "widthPct": 100.0,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "Señale logros relevantes o destacados y dificultades que presenta para participar en el contexto escolar (aula, patio, otros) y familiar.",
              "kind": "prompt_input",
              "fieldKey": "t7_r6_c0",
              "multiline": true
            }
          ],
          [
            {
              "id": "t7_r7_c0",
              "widthPct": 100.0,
              "rowSpan": 1,
              "vMerge": null,
              "fill": "EAF1DD",
              "bold": true,
              "align": "left",
              "text": "Señale aquellos aspectos destacados respecto del curso y del establecimiento (disminución de barreras)",
              "kind": "label"
            }
          ],
          [
            {
              "id": "t7_r8_c0",
              "widthPct": 100.0,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "",
              "kind": "input",
              "fieldKey": "t7_r8_c0",
              "placeholder": "Escriba aquí su respuesta...",
              "multiline": true
            }
          ]
        ]
      },
      {
        "tableIndex": 8,
        "rows": [
          [
            {
              "id": "t8_r0_c0",
              "widthPct": 100.0,
              "rowSpan": 1,
              "vMerge": null,
              "fill": "D6E3BC",
              "bold": true,
              "align": "left",
              "text": "AVANCES EN EL CONTEXTO FAMILIAR Y SOCIAL",
              "kind": "banner"
            }
          ],
          [
            {
              "id": "t8_r1_c0",
              "widthPct": 100.0,
              "rowSpan": 1,
              "vMerge": null,
              "fill": "EAF1DD",
              "bold": true,
              "align": "left",
              "text": "Describa aquellos aspectos destacados respecto a la participación de la familia en los progresos del estudiante",
              "kind": "label"
            }
          ],
          [
            {
              "id": "t8_r2_c0",
              "widthPct": 100.0,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "",
              "kind": "input",
              "fieldKey": "t8_r2_c0",
              "placeholder": "Señale aquellos aspectos a los cuales dar énfasis en el próximo período",
              "multiline": true
            }
          ],
          [
            {
              "id": "t8_r3_c0",
              "widthPct": 100.0,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": true,
              "align": "left",
              "text": "Señale aquellos aspectos a los cuales dar énfasis en el próximo período",
              "kind": "label"
            }
          ],
          [
            {
              "id": "t8_r4_c0",
              "widthPct": 100.0,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "",
              "kind": "input",
              "fieldKey": "t8_r4_c0",
              "placeholder": "Escriba aquí su respuesta...",
              "multiline": true
            }
          ]
        ]
      },
      {
        "tableIndex": 9,
        "rows": [
          [
            {
              "id": "t9_r0_c0",
              "widthPct": 100.0,
              "rowSpan": 1,
              "vMerge": null,
              "fill": "D6E3BC",
              "bold": true,
              "align": "left",
              "text": "AVANCES ESPECÍFICOS",
              "kind": "banner"
            }
          ],
          [
            {
              "id": "t9_r1_c0",
              "widthPct": 100.0,
              "rowSpan": 1,
              "vMerge": null,
              "fill": "EAF1DD",
              "bold": true,
              "align": "left",
              "text": "A) Describa los progresos del/la estudiante en relación al TDA con los apoyos especializados",
              "kind": "prompt_input",
              "fieldKey": "t9_r1_c0",
              "multiline": true
            }
          ],
          [
            {
              "id": "t9_r2_c0",
              "widthPct": 100.0,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "Señalar cambios más relevantes en el aprendizaje, comportamiento en aula e interacción con pares  relacionadas con los apoyos a sus dificultades de atención, impulsividad y/o  inquietud/hiperactividad",
              "kind": "label"
            }
          ],
          [
            {
              "id": "t9_r3_c0",
              "widthPct": 100.0,
              "rowSpan": 1,
              "vMerge": null,
              "fill": "EAF1DD",
              "bold": true,
              "align": "left",
              "text": "B) Señale aquellos aspectos a los cuales es necesario dar énfasis durante el próximo periodo académico",
              "kind": "prompt_input",
              "fieldKey": "t9_r3_c0",
              "multiline": true
            }
          ],
          [
            {
              "id": "t9_r4_c0",
              "widthPct": 100.0,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "Atención:",
              "kind": "prompt_input",
              "fieldKey": "t9_r4_c0",
              "multiline": true
            }
          ],
          [
            {
              "id": "t9_r5_c0",
              "widthPct": 100.0,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "Impulsividad:",
              "kind": "prompt_input",
              "fieldKey": "t9_r5_c0",
              "multiline": true
            }
          ],
          [
            {
              "id": "t9_r6_c0",
              "widthPct": 100.0,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "Inquietud/ Hiperactividad",
              "kind": "label"
            }
          ],
          [
            {
              "id": "t9_r7_c0",
              "widthPct": 100.0,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "Otros:",
              "kind": "prompt_input",
              "fieldKey": "t9_r7_c0",
              "multiline": true
            }
          ],
          [
            {
              "id": "t9_r8_c0",
              "widthPct": 100.0,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "OBSERVACIONES:",
              "kind": "prompt_input",
              "fieldKey": "t9_r8_c0",
              "multiline": true
            }
          ]
        ]
      },
      {
        "tableIndex": 10,
        "rows": [
          [
            {
              "id": "t10_r0_c0",
              "widthPct": 66.67,
              "rowSpan": 1,
              "vMerge": null,
              "fill": "9BBB59",
              "bold": true,
              "align": "left",
              "text": "III  EVALUACIÓN DE LOS APOYOS",
              "kind": "banner"
            },
            {
              "id": "t10_r0_c1",
              "widthPct": 33.33,
              "rowSpan": 1,
              "vMerge": null,
              "fill": "C2D69B",
              "bold": true,
              "align": "left",
              "text": "RUN estudiante:",
              "kind": "banner",
              "fieldKey": "t10_r0_c1_run",
              "autoFill": "estudiante.rut"
            }
          ],
          [
            {
              "id": "t10_r1_c0",
              "widthPct": 100.0,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": true,
              "align": "left",
              "text": "Señale ámbitos generales en los que el/la estudiante requirió apoyos especializados:\n☐ curricular general  ☐ asignaturas específicas  ☐ lenguaje oral  ☐ afectivo social  ☐ funcionamiento adaptativo  ☐ autonomía\n☐ funciones cognitivas  ☐ funciones ejecutivas  ☐ comunicación  ☐ adaptación social  ☐  otro(s) (especifíque)",
              "kind": "checkbox_only",
              "checkboxes": [
                {
                  "key": "t10_r1_c0_cb0",
                  "label": "curricular general"
                },
                {
                  "key": "t10_r1_c0_cb1",
                  "label": "asignaturas específicas"
                },
                {
                  "key": "t10_r1_c0_cb2",
                  "label": "lenguaje oral"
                },
                {
                  "key": "t10_r1_c0_cb3",
                  "label": "afectivo social"
                },
                {
                  "key": "t10_r1_c0_cb4",
                  "label": "funcionamiento adaptativo"
                },
                {
                  "key": "t10_r1_c0_cb5",
                  "label": "autonomía"
                },
                {
                  "key": "t10_r1_c0_cb6",
                  "label": "funciones cognitivas"
                },
                {
                  "key": "t10_r1_c0_cb7",
                  "label": "funciones ejecutivas"
                },
                {
                  "key": "t10_r1_c0_cb8",
                  "label": "comunicación"
                },
                {
                  "key": "t10_r1_c0_cb9",
                  "label": "adaptación social"
                },
                {
                  "key": "t10_r1_c0_cb10",
                  "label": "otro(s) (especifíque)"
                }
              ]
            }
          ],
          [
            {
              "id": "t10_r2_c0",
              "widthPct": 100.0,
              "rowSpan": 1,
              "vMerge": null,
              "fill": "D6E3BC",
              "bold": true,
              "align": "left",
              "text": "1. Describa la EFECTIVIDAD DE LOS DISTINTOS TIPOS DE APOYOS IMPLEMENTADOS durante el período evaluado, destacando los más relevantes para el aprendizaje.  Señale aquellos apoyos a los que se debe dar continuidad y aquellos que deben ser replanteados.",
              "kind": "banner"
            }
          ],
          [
            {
              "id": "t10_r3_c0",
              "widthPct": 23.61,
              "rowSpan": 2,
              "vMerge": "restart",
              "fill": "EAF1DD",
              "bold": true,
              "align": "center",
              "text": "APOYO ESPECÍFICO",
              "kind": "label"
            },
            {
              "id": "t10_r3_c1",
              "widthPct": 29.17,
              "rowSpan": 2,
              "vMerge": "restart",
              "fill": "EAF1DD",
              "bold": true,
              "align": "center",
              "text": "EFECTIVIDAD",
              "kind": "label"
            },
            {
              "id": "t10_r3_c2",
              "widthPct": 12.49,
              "rowSpan": 1,
              "vMerge": null,
              "fill": "EAF1DD",
              "bold": true,
              "align": "center",
              "text": "CONTINUIDAD",
              "kind": "label"
            },
            {
              "id": "t10_r3_c3",
              "widthPct": 34.72,
              "rowSpan": 2,
              "vMerge": "restart",
              "fill": "EAF1DD",
              "bold": true,
              "align": "center",
              "text": "OBSERVACIONES",
              "kind": "label"
            }
          ],
          [
            {
              "id": "t10_r4_c0",
              "widthPct": 23.61,
              "rowSpan": 1,
              "vMerge": "continue",
              "fill": null,
              "bold": true,
              "align": "left",
              "text": "",
              "kind": "label"
            },
            {
              "id": "t10_r4_c1",
              "widthPct": 29.17,
              "rowSpan": 1,
              "vMerge": "continue",
              "fill": null,
              "bold": true,
              "align": "left",
              "text": "",
              "kind": "label"
            },
            {
              "id": "t10_r4_c2",
              "widthPct": 6.94,
              "rowSpan": 1,
              "vMerge": null,
              "fill": "EAF1DD",
              "bold": true,
              "align": "center",
              "text": "SI",
              "kind": "label"
            },
            {
              "id": "t10_r4_c3",
              "widthPct": 5.56,
              "rowSpan": 1,
              "vMerge": null,
              "fill": "EAF1DD",
              "bold": true,
              "align": "center",
              "text": "NO",
              "kind": "label"
            },
            {
              "id": "t10_r4_c4",
              "widthPct": 34.72,
              "rowSpan": 1,
              "vMerge": "continue",
              "fill": null,
              "bold": true,
              "align": "left",
              "text": "",
              "kind": "label"
            }
          ],
          [
            {
              "id": "t10_r5_c0",
              "widthPct": 23.61,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": true,
              "align": "left",
              "text": "PERSONAL",
              "kind": "label"
            },
            {
              "id": "t10_r5_c1",
              "widthPct": 29.17,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "",
              "kind": "input",
              "fieldKey": "t10_r5_c1",
              "placeholder": "PERSONAL"
            },
            {
              "id": "t10_r5_c2",
              "widthPct": 6.94,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": true,
              "align": "center",
              "text": "☐",
              "kind": "checkbox_only",
              "checkboxes": [
                {
                  "key": "t10_r5_c2_cb0",
                  "label": ""
                }
              ]
            },
            {
              "id": "t10_r5_c3",
              "widthPct": 5.56,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": true,
              "align": "center",
              "text": "☐",
              "kind": "checkbox_only",
              "checkboxes": [
                {
                  "key": "t10_r5_c3_cb0",
                  "label": ""
                }
              ]
            },
            {
              "id": "t10_r5_c4",
              "widthPct": 34.72,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "",
              "kind": "input",
              "fieldKey": "t10_r5_c4"
            }
          ],
          [
            {
              "id": "t10_r6_c0",
              "widthPct": 23.61,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": true,
              "align": "left",
              "text": "CURRICULAR",
              "kind": "label"
            },
            {
              "id": "t10_r6_c1",
              "widthPct": 29.17,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "",
              "kind": "input",
              "fieldKey": "t10_r6_c1",
              "placeholder": "CURRICULAR"
            },
            {
              "id": "t10_r6_c2",
              "widthPct": 6.94,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": true,
              "align": "center",
              "text": "☐",
              "kind": "checkbox_only",
              "checkboxes": [
                {
                  "key": "t10_r6_c2_cb0",
                  "label": ""
                }
              ]
            },
            {
              "id": "t10_r6_c3",
              "widthPct": 5.56,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": true,
              "align": "center",
              "text": "☐",
              "kind": "checkbox_only",
              "checkboxes": [
                {
                  "key": "t10_r6_c3_cb0",
                  "label": ""
                }
              ]
            },
            {
              "id": "t10_r6_c4",
              "widthPct": 34.72,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "",
              "kind": "input",
              "fieldKey": "t10_r6_c4"
            }
          ],
          [
            {
              "id": "t10_r7_c0",
              "widthPct": 23.61,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": true,
              "align": "left",
              "text": "MEDIOS Y RECURSOS MATERIALES",
              "kind": "label"
            },
            {
              "id": "t10_r7_c1",
              "widthPct": 29.17,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "",
              "kind": "input",
              "fieldKey": "t10_r7_c1",
              "autoFill": "estudiante.cursoActual",
              "placeholder": "MEDIOS Y RECURSOS MATERIALES"
            },
            {
              "id": "t10_r7_c2",
              "widthPct": 6.94,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": true,
              "align": "center",
              "text": "☐",
              "kind": "checkbox_only",
              "checkboxes": [
                {
                  "key": "t10_r7_c2_cb0",
                  "label": ""
                }
              ]
            },
            {
              "id": "t10_r7_c3",
              "widthPct": 5.56,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": true,
              "align": "center",
              "text": "☐",
              "kind": "checkbox_only",
              "checkboxes": [
                {
                  "key": "t10_r7_c3_cb0",
                  "label": ""
                }
              ]
            },
            {
              "id": "t10_r7_c4",
              "widthPct": 34.72,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "",
              "kind": "input",
              "fieldKey": "t10_r7_c4"
            }
          ],
          [
            {
              "id": "t10_r8_c0",
              "widthPct": 23.61,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": true,
              "align": "left",
              "text": "ORGANIZATIVO",
              "kind": "label"
            },
            {
              "id": "t10_r8_c1",
              "widthPct": 29.17,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "",
              "kind": "input",
              "fieldKey": "t10_r8_c1",
              "placeholder": "ORGANIZATIVO"
            },
            {
              "id": "t10_r8_c2",
              "widthPct": 6.94,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": true,
              "align": "center",
              "text": "☐",
              "kind": "checkbox_only",
              "checkboxes": [
                {
                  "key": "t10_r8_c2_cb0",
                  "label": ""
                }
              ]
            },
            {
              "id": "t10_r8_c3",
              "widthPct": 5.56,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": true,
              "align": "center",
              "text": "☐",
              "kind": "checkbox_only",
              "checkboxes": [
                {
                  "key": "t10_r8_c3_cb0",
                  "label": ""
                }
              ]
            },
            {
              "id": "t10_r8_c4",
              "widthPct": 34.72,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "",
              "kind": "input",
              "fieldKey": "t10_r8_c4"
            }
          ],
          [
            {
              "id": "t10_r9_c0",
              "widthPct": 23.61,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": true,
              "align": "left",
              "text": "FAMILIAR",
              "kind": "label"
            },
            {
              "id": "t10_r9_c1",
              "widthPct": 29.17,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "",
              "kind": "input",
              "fieldKey": "t10_r9_c1",
              "placeholder": "FAMILIAR"
            },
            {
              "id": "t10_r9_c2",
              "widthPct": 6.94,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": true,
              "align": "center",
              "text": "☐",
              "kind": "checkbox_only",
              "checkboxes": [
                {
                  "key": "t10_r9_c2_cb0",
                  "label": ""
                }
              ]
            },
            {
              "id": "t10_r9_c3",
              "widthPct": 5.56,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": true,
              "align": "center",
              "text": "☐",
              "kind": "checkbox_only",
              "checkboxes": [
                {
                  "key": "t10_r9_c3_cb0",
                  "label": ""
                }
              ]
            },
            {
              "id": "t10_r9_c4",
              "widthPct": 34.72,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "",
              "kind": "input",
              "fieldKey": "t10_r9_c4"
            }
          ],
          [
            {
              "id": "t10_r10_c0",
              "widthPct": 23.61,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": true,
              "align": "left",
              "text": "OTROS APOYOS\n(Señale cuál(es):",
              "kind": "prompt_input",
              "fieldKey": "t10_r10_c0_otro",
              "placeholder": "Indique cuál..."
            },
            {
              "id": "t10_r10_c1",
              "widthPct": 29.17,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "",
              "kind": "input",
              "fieldKey": "t10_r10_c1",
              "placeholder": "OTROS APOYOS\n(Señale cuál(es):"
            },
            {
              "id": "t10_r10_c2",
              "widthPct": 6.94,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": true,
              "align": "center",
              "text": "☐",
              "kind": "checkbox_only",
              "checkboxes": [
                {
                  "key": "t10_r10_c2_cb0",
                  "label": ""
                }
              ]
            },
            {
              "id": "t10_r10_c3",
              "widthPct": 5.56,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": true,
              "align": "center",
              "text": "☐",
              "kind": "checkbox_only",
              "checkboxes": [
                {
                  "key": "t10_r10_c3_cb0",
                  "label": ""
                }
              ]
            },
            {
              "id": "t10_r10_c4",
              "widthPct": 34.72,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "",
              "kind": "input",
              "fieldKey": "t10_r10_c4"
            }
          ]
        ]
      },
      {
        "tableIndex": 11,
        "rows": [
          [
            {
              "id": "t11_r0_c0",
              "widthPct": 100.0,
              "rowSpan": 1,
              "vMerge": null,
              "fill": "C2D69B",
              "bold": true,
              "align": "left",
              "text": "2. ESTRATEGIAS",
              "kind": "banner"
            }
          ],
          [
            {
              "id": "t11_r1_c0",
              "widthPct": 100.0,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": true,
              "align": "left",
              "text": "Describa brevemente las estrategias de trabajo utilizadas por el equipo de aula  y otros profesionales y personas de la comunidad escolar que han resultado efectivas para proporcionar los apoyos y ajustar la respuesta educativa a las NEE del  alumno o alumna.",
              "kind": "prompt_input",
              "fieldKey": "t11_r1_c0",
              "multiline": true
            }
          ],
          [
            {
              "id": "t11_r2_c0",
              "widthPct": 100.0,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": true,
              "align": "left",
              "text": "Describa brevemente la efectividad de las estrategias de apoyo implementadas hacia la familia y las recomendaciones para período escolar siguiente",
              "kind": "prompt_input",
              "fieldKey": "t11_r2_c0",
              "multiline": true
            }
          ],
          [
            {
              "id": "t11_r3_c0",
              "widthPct": 100.0,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": true,
              "align": "left",
              "text": "Señale y describa brevemente si el estudiante requiere nuevos apoyos para favorecer su aprendizaje y participación en el contexto escolar.",
              "kind": "label"
            }
          ],
          [
            {
              "id": "t11_r4_c0",
              "widthPct": 100.0,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "",
              "kind": "input",
              "fieldKey": "t11_r4_c0",
              "placeholder": "Escriba aquí su respuesta...",
              "multiline": true
            }
          ]
        ]
      },
      {
        "tableIndex": 12,
        "rows": [
          [
            {
              "id": "t12_r0_c0",
              "widthPct": 100.0,
              "rowSpan": 1,
              "vMerge": null,
              "fill": "D6E3BC",
              "bold": true,
              "align": "left",
              "text": "COMENTARIOS, OBSERVACIONES Y SUGERENCIAS GENERALES PARA EL PRÓXIMO PERÍODO\nIncluya si el/la estudiante será o no promovido/a de curso/nivel en consideración a logros y progresos obtenidos, y su continuidad o egreso del PIE* si corresponde. * (Registre en punto IV, en hoja siguiente )",
              "kind": "prompt_input",
              "fieldKey": "t12_r0_c0",
              "multiline": true
            }
          ],
          [
            {
              "id": "t12_r1_c0",
              "widthPct": 100.0,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "",
              "kind": "input",
              "fieldKey": "t12_r1_c0",
              "placeholder": "Escriba aquí su respuesta...",
              "multiline": true
            }
          ],
          [
            {
              "id": "t12_r2_c0",
              "widthPct": 100.0,
              "rowSpan": 1,
              "vMerge": null,
              "fill": "D6E3BC",
              "bold": false,
              "align": "left",
              "text": "",
              "kind": "input",
              "fieldKey": "t12_r2_c0",
              "placeholder": "Escriba aquí su respuesta...",
              "multiline": true
            }
          ]
        ]
      },
      {
        "tableIndex": 13,
        "rows": [
          [
            {
              "id": "t13_r0_c0",
              "widthPct": 100.0,
              "rowSpan": 1,
              "vMerge": null,
              "fill": "9BBB59",
              "bold": true,
              "align": "left",
              "text": "IV.- REEVALUACIÓN DE EGRESO Y/O CONTINUIDAD DEL ESTUDIANTE EN EL PIE",
              "kind": "banner"
            }
          ]
        ]
      },
      {
        "tableIndex": 14,
        "rows": [
          [
            {
              "id": "t14_r0_c0",
              "widthPct": 31.94,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": true,
              "align": "left",
              "text": "Nombres y Apellidos del/la estudiante",
              "kind": "label"
            },
            {
              "id": "t14_r0_c1",
              "widthPct": 45.84,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "",
              "kind": "input",
              "fieldKey": "t14_r0_c1",
              "autoFill": "estudiante.nombre",
              "placeholder": "Nombres y Apellidos del/la estudiante"
            },
            {
              "id": "t14_r0_c2",
              "widthPct": 22.22,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": true,
              "align": "left",
              "text": "RUN",
              "kind": "label"
            }
          ]
        ]
      },
      {
        "tableIndex": 15,
        "rows": [
          [
            {
              "id": "t15_r0_c0",
              "widthPct": 100.0,
              "rowSpan": 1,
              "vMerge": null,
              "fill": "D6E3BC",
              "bold": true,
              "align": "left",
              "text": "PROFESIONAL/LES QUE HAN PARTICIPADO EN EL PROCESO DE REEVALUACIÓN DE NEE",
              "kind": "banner"
            }
          ],
          [
            {
              "id": "t15_r1_c0",
              "widthPct": 33.33,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "Profesionales (Nombre completo)",
              "kind": "label"
            },
            {
              "id": "t15_r1_c1",
              "widthPct": 25.0,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "Profesión/ Especialidad/ Cargo",
              "kind": "label"
            },
            {
              "id": "t15_r1_c2",
              "widthPct": 23.6,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "Fono/E-mail",
              "kind": "label"
            },
            {
              "id": "t15_r1_c3",
              "widthPct": 18.06,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "Registro profesional",
              "kind": "label"
            }
          ],
          [
            {
              "id": "t15_r2_c0",
              "widthPct": 33.33,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "",
              "kind": "input",
              "fieldKey": "t15_r2_c0",
              "autoFill": "equipo.row0.nombre",
              "placeholder": "Profesionales (Nombre completo)"
            },
            {
              "id": "t15_r2_c1",
              "widthPct": 25.0,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "",
              "kind": "input",
              "fieldKey": "t15_r2_c1",
              "autoFill": "equipo.row0.especialidad",
              "placeholder": "Profesión/ Especialidad/ Cargo"
            },
            {
              "id": "t15_r2_c2",
              "widthPct": 23.6,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "",
              "kind": "input",
              "fieldKey": "t15_r2_c2",
              "autoFill": "equipo.row0.contacto",
              "placeholder": "Fono/E-mail"
            },
            {
              "id": "t15_r2_c3",
              "widthPct": 18.06,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "",
              "kind": "input",
              "fieldKey": "t15_r2_c3",
              "autoFill": "equipo.row0.registro",
              "placeholder": "Registro profesional"
            }
          ],
          [
            {
              "id": "t15_r3_c0",
              "widthPct": 33.33,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "",
              "kind": "input",
              "fieldKey": "t15_r3_c0",
              "autoFill": "equipo.row1.nombre"
            },
            {
              "id": "t15_r3_c1",
              "widthPct": 25.0,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "",
              "kind": "input",
              "fieldKey": "t15_r3_c1",
              "autoFill": "equipo.row1.especialidad"
            },
            {
              "id": "t15_r3_c2",
              "widthPct": 23.6,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "",
              "kind": "input",
              "fieldKey": "t15_r3_c2",
              "autoFill": "equipo.row1.contacto"
            },
            {
              "id": "t15_r3_c3",
              "widthPct": 18.06,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "",
              "kind": "input",
              "fieldKey": "t15_r3_c3",
              "autoFill": "equipo.row1.registro"
            }
          ],
          [
            {
              "id": "t15_r4_c0",
              "widthPct": 33.33,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "",
              "kind": "input",
              "fieldKey": "t15_r4_c0",
              "autoFill": "equipo.row2.nombre"
            },
            {
              "id": "t15_r4_c1",
              "widthPct": 25.0,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "",
              "kind": "input",
              "fieldKey": "t15_r4_c1",
              "autoFill": "equipo.row2.especialidad"
            },
            {
              "id": "t15_r4_c2",
              "widthPct": 23.6,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "",
              "kind": "input",
              "fieldKey": "t15_r4_c2",
              "autoFill": "equipo.row2.contacto"
            },
            {
              "id": "t15_r4_c3",
              "widthPct": 18.06,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "",
              "kind": "input",
              "fieldKey": "t15_r4_c3",
              "autoFill": "equipo.row2.registro"
            }
          ],
          [
            {
              "id": "t15_r5_c0",
              "widthPct": 33.33,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "",
              "kind": "input",
              "fieldKey": "t15_r5_c0",
              "autoFill": "equipo.row3.nombre"
            },
            {
              "id": "t15_r5_c1",
              "widthPct": 25.0,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "",
              "kind": "input",
              "fieldKey": "t15_r5_c1",
              "autoFill": "equipo.row3.especialidad"
            },
            {
              "id": "t15_r5_c2",
              "widthPct": 23.6,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "",
              "kind": "input",
              "fieldKey": "t15_r5_c2",
              "autoFill": "equipo.row3.contacto"
            },
            {
              "id": "t15_r5_c3",
              "widthPct": 18.06,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "",
              "kind": "input",
              "fieldKey": "t15_r5_c3",
              "autoFill": "equipo.row3.registro"
            }
          ],
          [
            {
              "id": "t15_r6_c0",
              "widthPct": 33.33,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "",
              "kind": "input",
              "fieldKey": "t15_r6_c0",
              "autoFill": "equipo.row4.nombre"
            },
            {
              "id": "t15_r6_c1",
              "widthPct": 25.0,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "",
              "kind": "input",
              "fieldKey": "t15_r6_c1",
              "autoFill": "equipo.row4.especialidad"
            },
            {
              "id": "t15_r6_c2",
              "widthPct": 23.6,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "",
              "kind": "input",
              "fieldKey": "t15_r6_c2",
              "autoFill": "equipo.row4.contacto"
            },
            {
              "id": "t15_r6_c3",
              "widthPct": 18.06,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "",
              "kind": "input",
              "fieldKey": "t15_r6_c3",
              "autoFill": "equipo.row4.registro"
            }
          ]
        ]
      },
      {
        "tableIndex": 16,
        "rows": [
          [
            {
              "id": "t16_r0_c0",
              "widthPct": 100.0,
              "rowSpan": 1,
              "vMerge": null,
              "fill": "D6E3BC",
              "bold": true,
              "align": "left",
              "text": "EVALUACIÓN DEL DÉFICIT (TDA) ASOCIADO A LAS NEE",
              "kind": "banner"
            }
          ],
          [
            {
              "id": "t16_r1_c0",
              "widthPct": 100.0,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": true,
              "align": "left",
              "text": "Registre resultados, procedimientos, exámenes y pruebas utilizadas (Adjunte evidencias).",
              "kind": "prompt_input",
              "fieldKey": "t16_r1_c0",
              "multiline": true
            }
          ]
        ]
      },
      {
        "tableIndex": 17,
        "rows": [
          [
            {
              "id": "t17_r0_c0",
              "widthPct": 51.39,
              "rowSpan": 1,
              "vMerge": null,
              "fill": "9BBB59",
              "bold": true,
              "align": "left",
              "text": "DECISIÓN DEL EQUIPO QUE REEVALÚA",
              "kind": "banner"
            },
            {
              "id": "t17_r0_c1",
              "widthPct": 48.61,
              "rowSpan": 1,
              "vMerge": null,
              "fill": "9BBB59",
              "bold": true,
              "align": "right",
              "text": "AÑO ESCOLAR 20",
              "kind": "prompt_input",
              "fieldKey": "t17_r0_c1",
              "autoFill": "expediente.anioEscolar"
            }
          ],
          [
            {
              "id": "t17_r1_c0",
              "widthPct": 100.0,
              "rowSpan": 1,
              "vMerge": null,
              "fill": "C2D69B",
              "bold": true,
              "align": "left",
              "text": "Considerando los progresos en el aprendizaje y en la evolución del déficit asociado a NEE, alcanzados por el estudiante durante el período evaluad, la decisión del equipo es la siguiente:\n☐ El/la estudiante debe egresar del PIE  ☐ El/la estudiante debe continuar en el PIE  Fecha:",
              "kind": "prompt_checkbox",
              "checkboxes": [
                {
                  "key": "t17_r1_c0_cb0",
                  "label": "El/la estudiante debe egresar del PIE"
                },
                {
                  "key": "t17_r1_c0_cb1",
                  "label": "El/la estudiante debe continuar en el PIE  Fecha:"
                }
              ],
              "fieldKey": "t17_r1_c0_txt",
              "placeholder": "Especificar..."
            }
          ],
          [
            {
              "id": "t17_r2_c0",
              "widthPct": 100.0,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": true,
              "align": "left",
              "text": "Fundamentos de la decisión (adjunte evidencias)",
              "kind": "prompt_input",
              "fieldKey": "t17_r2_c0",
              "multiline": true
            }
          ]
        ]
      },
      {
        "tableIndex": 18,
        "rows": [
          [
            {
              "id": "t18_r0_c0",
              "widthPct": 100.0,
              "rowSpan": 1,
              "vMerge": null,
              "fill": "D6E3BC",
              "bold": true,
              "align": "left",
              "text": "COMENTARIOS, RECOMENDACIONES, OBSERVACIONES:",
              "kind": "prompt_input",
              "fieldKey": "t18_r0_c0",
              "multiline": true
            }
          ],
          [
            {
              "id": "t18_r1_c0",
              "widthPct": 100.0,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "",
              "kind": "input",
              "fieldKey": "t18_r1_c0",
              "placeholder": "Escriba aquí su respuesta...",
              "multiline": true
            }
          ],
          [
            {
              "id": "t18_r2_c0",
              "widthPct": 100.0,
              "rowSpan": 1,
              "vMerge": null,
              "fill": "92D050",
              "bold": false,
              "align": "left",
              "text": "",
              "kind": "input",
              "fieldKey": "t18_r2_c0",
              "placeholder": "Escriba aquí su respuesta...",
              "multiline": true
            }
          ]
        ]
      }
    ]
  },
  "FIL_NEET": {
    "codigo": "FIL_NEET",
    "tipoNee": "NEET",
    "nombreCorto": "Funcionamiento Intelectual Limítrofe (FIL - NEET)",
    "tituloOficial": "FORMULARIO ÚNICO SÍNTESIS REEVALUACIÓN CAPACIDAD INTELECTUAL Y FUNCIONAMIENTO ADAPTATIVO - NEET",
    "subtituloNormativo": "Reevaluación Diagnóstica Integral de Necesidades Educativas Especiales (Decreto Supremo 170/09)",
    "footerLegal": "LOS DATOS CONTENIDOS EN ESTE DOCUMENTO SON CONFIDENCIALES, SU DIVULGACIÓN O USO INDEBIDO ES PENADA POR LA LEY",
    "intro": [
      "La evaluación de la efectividad de la respuesta educativa implementada para el/la estudiante debe ser realizada colaborativamente por el equipo de profesionales. Este formulario, debe considerar la información del progreso del alumno/a recogida en el proceso de REEVALUACIÓN."
    ],
    "palette": {
      "primary": "#9BBB59",
      "secondary": "#C2D69B",
      "tertiary": "#EAF1DD"
    },
    "tables": [
      {
        "tableIndex": 0,
        "rows": [
          [
            {
              "id": "t0_r0_c0",
              "widthPct": 70.71,
              "rowSpan": 1,
              "vMerge": null,
              "fill": "9BBB59",
              "bold": true,
              "align": "left",
              "text": "I  SÍNTESIS GENERAL DE REEVALUACIÓN",
              "kind": "banner"
            },
            {
              "id": "t0_r0_c1",
              "widthPct": 29.29,
              "rowSpan": 1,
              "vMerge": null,
              "fill": "9BBB59",
              "bold": true,
              "align": "left",
              "text": "",
              "kind": "banner"
            }
          ]
        ]
      },
      {
        "tableIndex": 1,
        "rows": [
          [
            {
              "id": "t1_r0_c0",
              "widthPct": 100.0,
              "rowSpan": 1,
              "vMerge": null,
              "fill": "C2D69B",
              "bold": true,
              "align": "left",
              "text": "1.- DATOS DE  IDENTIFICACIÓN (Escriba con letra legible o marque con una equis (X) según corresponda)",
              "kind": "banner"
            }
          ],
          [
            {
              "id": "t1_r1_c0",
              "widthPct": 100.0,
              "rowSpan": 1,
              "vMerge": null,
              "fill": "D6E3BC",
              "bold": true,
              "align": "left",
              "text": "DEL ESTUDIANTE",
              "kind": "banner"
            }
          ],
          [
            {
              "id": "t1_r2_c0",
              "widthPct": 45.94,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "",
              "kind": "input",
              "fieldKey": "t1_r2_c0",
              "autoFill": "estudiante.nombre",
              "placeholder": "Nombres y Apellidos"
            },
            {
              "id": "t1_r2_c1",
              "widthPct": 16.42,
              "rowSpan": 2,
              "vMerge": "restart",
              "fill": null,
              "bold": true,
              "align": "left",
              "text": "Fecha nac. (dd/mm/aaaa)",
              "kind": "label"
            },
            {
              "id": "t1_r2_c2",
              "widthPct": 22.2,
              "rowSpan": 2,
              "vMerge": "restart",
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "Edad (en años y meses)",
              "kind": "label"
            },
            {
              "id": "t1_r2_c3",
              "widthPct": 15.44,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": true,
              "align": "left",
              "text": "",
              "kind": "input",
              "fieldKey": "t1_r2_c3",
              "autoFill": "estudiante.rut",
              "placeholder": "RUN"
            }
          ],
          [
            {
              "id": "t1_r3_c0",
              "widthPct": 45.94,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": true,
              "align": "left",
              "text": "Nombres y Apellidos",
              "kind": "label"
            },
            {
              "id": "t1_r3_c1",
              "widthPct": 16.42,
              "rowSpan": 1,
              "vMerge": "continue",
              "fill": null,
              "bold": false,
              "align": "center",
              "text": "",
              "kind": "label"
            },
            {
              "id": "t1_r3_c2",
              "widthPct": 22.2,
              "rowSpan": 1,
              "vMerge": "continue",
              "fill": null,
              "bold": false,
              "align": "center",
              "text": "",
              "kind": "label"
            },
            {
              "id": "t1_r3_c3",
              "widthPct": 15.44,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": true,
              "align": "left",
              "text": "RUN",
              "kind": "label"
            }
          ],
          [
            {
              "id": "t1_r4_c0",
              "widthPct": 16.8,
              "rowSpan": 2,
              "vMerge": "restart",
              "fill": null,
              "bold": true,
              "align": "left",
              "text": "Participación  en PIE",
              "kind": "label"
            },
            {
              "id": "t1_r4_c1",
              "widthPct": 9.71,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "",
              "kind": "input",
              "fieldKey": "t1_r4_c1",
              "placeholder": "Desde (año)"
            },
            {
              "id": "t1_r4_c2",
              "widthPct": 9.72,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "",
              "kind": "input",
              "fieldKey": "t1_r4_c2",
              "autoFill": "expediente.anioEscolar",
              "placeholder": "Año actual"
            },
            {
              "id": "t1_r4_c3",
              "widthPct": 9.72,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "",
              "kind": "input",
              "fieldKey": "t1_r4_c3",
              "autoFill": "estudiante.cursoActual",
              "placeholder": "Curso actual"
            },
            {
              "id": "t1_r4_c4",
              "widthPct": 45.79,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": true,
              "align": "left",
              "text": "Reevaluación de proceso o avance educativo en el PIE",
              "kind": "prompt_input",
              "fieldKey": "t1_r4_c4",
              "multiline": true
            },
            {
              "id": "t1_r4_c5",
              "widthPct": 8.27,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": true,
              "align": "center",
              "text": "☐",
              "kind": "checkbox_only",
              "checkboxes": [
                {
                  "key": "t1_r4_c5_cb0",
                  "label": ""
                }
              ]
            }
          ],
          [
            {
              "id": "t1_r5_c0",
              "widthPct": 16.8,
              "rowSpan": 1,
              "vMerge": "continue",
              "fill": null,
              "bold": true,
              "align": "left",
              "text": "",
              "kind": "label"
            },
            {
              "id": "t1_r5_c1",
              "widthPct": 9.71,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "desde",
              "kind": "label"
            },
            {
              "id": "t1_r5_c2",
              "widthPct": 9.72,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "Año actual",
              "kind": "label"
            },
            {
              "id": "t1_r5_c3",
              "widthPct": 9.72,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "Curso actual",
              "kind": "label"
            },
            {
              "id": "t1_r5_c4",
              "widthPct": 45.79,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": true,
              "align": "left",
              "text": "Fundamentación de egreso o continuidad en el PIE",
              "kind": "label"
            },
            {
              "id": "t1_r5_c5",
              "widthPct": 8.27,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": true,
              "align": "center",
              "text": "☐",
              "kind": "checkbox_only",
              "checkboxes": [
                {
                  "key": "t1_r5_c5_cb0",
                  "label": ""
                }
              ]
            }
          ],
          [
            {
              "id": "t1_r6_c0",
              "widthPct": 45.94,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "",
              "kind": "input",
              "fieldKey": "t1_r6_c0",
              "autoFill": "establecimiento.nombre",
              "placeholder": "Nombre del Establecimiento"
            },
            {
              "id": "t1_r6_c1",
              "widthPct": 38.62,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "",
              "kind": "input",
              "fieldKey": "t1_r6_c1",
              "autoFill": "establecimiento.director",
              "placeholder": "Nombre Director/a"
            },
            {
              "id": "t1_r6_c2",
              "widthPct": 15.44,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "",
              "kind": "input",
              "fieldKey": "t1_r6_c2",
              "autoFill": "establecimiento.rbd",
              "placeholder": "RBD"
            }
          ],
          [
            {
              "id": "t1_r7_c0",
              "widthPct": 45.94,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": true,
              "align": "left",
              "text": "Nombre del Establecimiento",
              "kind": "label"
            },
            {
              "id": "t1_r7_c1",
              "widthPct": 38.62,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "Nombre Director/a",
              "kind": "label"
            },
            {
              "id": "t1_r7_c2",
              "widthPct": 15.44,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": true,
              "align": "left",
              "text": "RBD",
              "kind": "label"
            }
          ]
        ]
      },
      {
        "tableIndex": 2,
        "rows": [
          [
            {
              "id": "t2_r0_c0",
              "widthPct": 100.0,
              "rowSpan": 1,
              "vMerge": null,
              "fill": "D6E3BC",
              "bold": true,
              "align": "left",
              "text": "DE LOS PROFESIONALES",
              "kind": "banner"
            }
          ],
          [
            {
              "id": "t2_r1_c0",
              "widthPct": 100.0,
              "rowSpan": 1,
              "vMerge": null,
              "fill": "EAF1DD",
              "bold": true,
              "align": "left",
              "text": "Profesional responsable del proceso de REEVALUACIÓN integral del estudiante.",
              "kind": "prompt_input",
              "fieldKey": "t2_r1_c0",
              "multiline": true
            }
          ],
          [
            {
              "id": "t2_r2_c0",
              "widthPct": 80.4,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "",
              "kind": "input",
              "fieldKey": "t2_r2_c0",
              "autoFill": "profesional.nombre",
              "placeholder": "Nombres y Apellidos",
              "multiline": true
            },
            {
              "id": "t2_r2_c1",
              "widthPct": 19.6,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "",
              "kind": "input",
              "fieldKey": "t2_r2_c1",
              "autoFill": "profesional.rut",
              "placeholder": "RUN"
            }
          ],
          [
            {
              "id": "t2_r3_c0",
              "widthPct": 80.4,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "Nombres y Apellidos",
              "kind": "label"
            },
            {
              "id": "t2_r3_c1",
              "widthPct": 19.6,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "RUN",
              "kind": "label"
            }
          ],
          [
            {
              "id": "t2_r4_c0",
              "widthPct": 42.93,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "",
              "kind": "input",
              "fieldKey": "t2_r4_c0",
              "autoFill": "profesional.profesion",
              "placeholder": "Profesión/ Especialidad"
            },
            {
              "id": "t2_r4_c1",
              "widthPct": 37.47,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "",
              "kind": "input",
              "fieldKey": "t2_r4_c1",
              "autoFill": "profesional.cargo",
              "placeholder": "Cargo"
            },
            {
              "id": "t2_r4_c2",
              "widthPct": 19.6,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "",
              "kind": "input",
              "fieldKey": "t2_r4_c2",
              "autoFill": "profesional.telefono",
              "placeholder": "Fono contacto"
            }
          ],
          [
            {
              "id": "t2_r5_c0",
              "widthPct": 42.93,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "Profesión/ Especialidad",
              "kind": "label"
            },
            {
              "id": "t2_r5_c1",
              "widthPct": 37.47,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "Cargo",
              "kind": "label"
            },
            {
              "id": "t2_r5_c2",
              "widthPct": 19.6,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "Fono contacto",
              "kind": "label"
            }
          ],
          [
            {
              "id": "t2_r6_c0",
              "widthPct": 56.81,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "",
              "kind": "input",
              "fieldKey": "t2_r6_c0",
              "autoFill": "profesional.email",
              "placeholder": "E-mail contacto"
            },
            {
              "id": "t2_r6_c1",
              "widthPct": 19.07,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "",
              "kind": "input",
              "fieldKey": "t2_r6_c1",
              "autoFill": "profesional.firma",
              "placeholder": "Firma profesional"
            },
            {
              "id": "t2_r6_c2",
              "widthPct": 24.11,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "",
              "kind": "input",
              "fieldKey": "t2_r6_c2",
              "autoFill": "fechaHoy",
              "placeholder": "Fecha de registro de la información"
            }
          ],
          [
            {
              "id": "t2_r7_c0",
              "widthPct": 56.81,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "E-mail contacto",
              "kind": "label"
            },
            {
              "id": "t2_r7_c1",
              "widthPct": 19.07,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "Firma profesional",
              "kind": "label"
            },
            {
              "id": "t2_r7_c2",
              "widthPct": 24.11,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "Fecha de registro de la información",
              "kind": "label"
            }
          ]
        ]
      },
      {
        "tableIndex": 3,
        "rows": [
          [
            {
              "id": "t3_r0_c0",
              "widthPct": 100.0,
              "rowSpan": 1,
              "vMerge": null,
              "fill": "EAF1DD",
              "bold": true,
              "align": "left",
              "text": "Profesional/les que han participado en el proceso de entrega de apoyos al estudiante durante el período que se evalúa (profesores, especialistas, familiares, asistentes, compañeros de curso, el propio estudiante, otros).",
              "kind": "label"
            }
          ],
          [
            {
              "id": "t3_r1_c0",
              "widthPct": 35.85,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "Profesionales (Nombre completo)",
              "kind": "label"
            },
            {
              "id": "t3_r1_c1",
              "widthPct": 20.86,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "Profesión/ Especialidad/ Cargo",
              "kind": "label"
            },
            {
              "id": "t3_r1_c2",
              "widthPct": 29.32,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "center",
              "text": "Fono/E-mail",
              "kind": "label"
            },
            {
              "id": "t3_r1_c3",
              "widthPct": 13.96,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "Registro profesional",
              "kind": "label"
            }
          ],
          [
            {
              "id": "t3_r2_c0",
              "widthPct": 35.85,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "",
              "kind": "input",
              "fieldKey": "t3_r2_c0",
              "autoFill": "equipo.row0.nombre",
              "placeholder": "Profesionales (Nombre completo)"
            },
            {
              "id": "t3_r2_c1",
              "widthPct": 20.86,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "",
              "kind": "input",
              "fieldKey": "t3_r2_c1",
              "autoFill": "equipo.row0.especialidad",
              "placeholder": "Profesión/ Especialidad/ Cargo"
            },
            {
              "id": "t3_r2_c2",
              "widthPct": 29.32,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "",
              "kind": "input",
              "fieldKey": "t3_r2_c2",
              "autoFill": "equipo.row0.contacto",
              "placeholder": "Fono/E-mail"
            },
            {
              "id": "t3_r2_c3",
              "widthPct": 13.96,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "",
              "kind": "input",
              "fieldKey": "t3_r2_c3",
              "autoFill": "equipo.row0.registro",
              "placeholder": "Registro profesional"
            }
          ],
          [
            {
              "id": "t3_r3_c0",
              "widthPct": 35.85,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "",
              "kind": "input",
              "fieldKey": "t3_r3_c0",
              "autoFill": "equipo.row1.nombre"
            },
            {
              "id": "t3_r3_c1",
              "widthPct": 20.86,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "",
              "kind": "input",
              "fieldKey": "t3_r3_c1",
              "autoFill": "equipo.row1.especialidad"
            },
            {
              "id": "t3_r3_c2",
              "widthPct": 29.32,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "",
              "kind": "input",
              "fieldKey": "t3_r3_c2",
              "autoFill": "equipo.row1.contacto"
            },
            {
              "id": "t3_r3_c3",
              "widthPct": 13.96,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "",
              "kind": "input",
              "fieldKey": "t3_r3_c3",
              "autoFill": "equipo.row1.registro"
            }
          ],
          [
            {
              "id": "t3_r4_c0",
              "widthPct": 35.85,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "",
              "kind": "input",
              "fieldKey": "t3_r4_c0",
              "autoFill": "equipo.row2.nombre"
            },
            {
              "id": "t3_r4_c1",
              "widthPct": 20.86,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "",
              "kind": "input",
              "fieldKey": "t3_r4_c1",
              "autoFill": "equipo.row2.especialidad"
            },
            {
              "id": "t3_r4_c2",
              "widthPct": 29.32,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "",
              "kind": "input",
              "fieldKey": "t3_r4_c2",
              "autoFill": "equipo.row2.contacto"
            },
            {
              "id": "t3_r4_c3",
              "widthPct": 13.96,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "",
              "kind": "input",
              "fieldKey": "t3_r4_c3",
              "autoFill": "equipo.row2.registro"
            }
          ],
          [
            {
              "id": "t3_r5_c0",
              "widthPct": 35.85,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "",
              "kind": "input",
              "fieldKey": "t3_r5_c0",
              "autoFill": "equipo.row3.nombre"
            },
            {
              "id": "t3_r5_c1",
              "widthPct": 20.86,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "",
              "kind": "input",
              "fieldKey": "t3_r5_c1",
              "autoFill": "equipo.row3.especialidad"
            },
            {
              "id": "t3_r5_c2",
              "widthPct": 29.32,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "",
              "kind": "input",
              "fieldKey": "t3_r5_c2",
              "autoFill": "equipo.row3.contacto"
            },
            {
              "id": "t3_r5_c3",
              "widthPct": 13.96,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "",
              "kind": "input",
              "fieldKey": "t3_r5_c3",
              "autoFill": "equipo.row3.registro"
            }
          ],
          [
            {
              "id": "t3_r6_c0",
              "widthPct": 35.85,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "",
              "kind": "input",
              "fieldKey": "t3_r6_c0",
              "autoFill": "equipo.row4.nombre"
            },
            {
              "id": "t3_r6_c1",
              "widthPct": 20.86,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "",
              "kind": "input",
              "fieldKey": "t3_r6_c1",
              "autoFill": "equipo.row4.especialidad"
            },
            {
              "id": "t3_r6_c2",
              "widthPct": 29.32,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "",
              "kind": "input",
              "fieldKey": "t3_r6_c2",
              "autoFill": "equipo.row4.contacto"
            },
            {
              "id": "t3_r6_c3",
              "widthPct": 13.96,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "",
              "kind": "input",
              "fieldKey": "t3_r6_c3",
              "autoFill": "equipo.row4.registro"
            }
          ]
        ]
      },
      {
        "tableIndex": 4,
        "rows": [
          [
            {
              "id": "t4_r0_c0",
              "widthPct": 100.0,
              "rowSpan": 1,
              "vMerge": null,
              "fill": "D6E3BC",
              "bold": true,
              "align": "left",
              "text": "2. SÍNTESIS DE LA REEVALUACIÓN DE NEE",
              "kind": "banner"
            }
          ],
          [
            {
              "id": "t4_r1_c0",
              "widthPct": 100.0,
              "rowSpan": 1,
              "vMerge": null,
              "fill": "EAF1DD",
              "bold": true,
              "align": "left",
              "text": "DIAGNÓSTICO:  Indique el diagnóstico del déficit asociado a NEE, actualmente vigente para el/la estudiante y en base al cual el establecimiento educacional recibe la subvención de educación especial",
              "kind": "prompt_input",
              "fieldKey": "t4_r1_c0",
              "multiline": true
            }
          ],
          [
            {
              "id": "t4_r2_c0",
              "widthPct": 38.77,
              "rowSpan": 1,
              "vMerge": null,
              "fill": "D9D9D9",
              "bold": true,
              "align": "left",
              "text": "☐  Funcionamiento intelectual limítrofe (FIL)",
              "kind": "checkbox_only",
              "checkboxes": [
                {
                  "key": "t4_r2_c0_cb0",
                  "label": "Funcionamiento intelectual limítrofe (FIL)",
                  "defaultChecked": true
                }
              ]
            },
            {
              "id": "t4_r2_c1",
              "widthPct": 15.27,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "center",
              "text": "Fecha emisión diagnóstico de ingreso",
              "kind": "label"
            },
            {
              "id": "t4_r2_c2",
              "widthPct": 13.89,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "center",
              "text": "",
              "kind": "input",
              "fieldKey": "t4_r2_c2",
              "autoFill": "expediente.fechaEmisionDiagnostico",
              "placeholder": "Fecha emisión diagnóstico de ingreso"
            },
            {
              "id": "t4_r2_c3",
              "widthPct": 23.84,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "¿Existen cambios al diagnostico de ingreso actualmente vigente?",
              "kind": "label"
            },
            {
              "id": "t4_r2_c4",
              "widthPct": 4.16,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "☐\nsi",
              "kind": "checkbox_only",
              "checkboxes": [
                {
                  "key": "t4_r2_c4_cb0",
                  "label": "si"
                }
              ]
            },
            {
              "id": "t4_r2_c5",
              "widthPct": 4.07,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "☐\nno",
              "kind": "checkbox_only",
              "checkboxes": [
                {
                  "key": "t4_r2_c5_cb0",
                  "label": "no"
                }
              ]
            }
          ],
          [
            {
              "id": "t4_r3_c0",
              "widthPct": 100.0,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "Registre nuevas evaluaciones o reevaluaciones realizadas (psicológica, médica, psicopedagógica, fonoaudiológica, etc.) y las modificaciones al diagnóstico si las hubiere. Adjunte evidencias correspondientes. (Registre en punto IV de este formulario, cuando corresponda).",
              "kind": "prompt_input",
              "fieldKey": "t4_r3_c0",
              "multiline": true
            }
          ],
          [
            {
              "id": "t4_r4_c0",
              "widthPct": 38.77,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "Señale datos del profesional(es) que emite(n) el nuevo diagnostico o sus modificaciones (detalle especialidad(es)",
              "kind": "prompt_input",
              "fieldKey": "t4_r4_c0",
              "multiline": true
            },
            {
              "id": "t4_r4_c1",
              "widthPct": 61.23,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "",
              "kind": "input",
              "fieldKey": "t4_r4_c1"
            }
          ],
          [
            {
              "id": "t4_r5_c0",
              "widthPct": 100.0,
              "rowSpan": 1,
              "vMerge": null,
              "fill": "C2D69B",
              "bold": true,
              "align": "left",
              "text": "AVANCES EDUCATIVOS",
              "kind": "banner"
            }
          ],
          [
            {
              "id": "t4_r6_c0",
              "widthPct": 100.0,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": true,
              "align": "left",
              "text": "Describa los  principales progresos del estudiante en su proceso educativo y en la evolución de sus NEE (desarrollo de capacidades, nivel alcanzado en relación a su edad y curso, aspectos de su desarrollo personal y social, estilo y ritmo  de aprendizaje, situación de la familia, entre otros).",
              "kind": "prompt_input",
              "fieldKey": "t4_r6_c0",
              "multiline": true
            }
          ],
          [
            {
              "id": "t4_r7_c0",
              "widthPct": 79.27,
              "rowSpan": 2,
              "vMerge": "restart",
              "fill": null,
              "bold": true,
              "align": "left",
              "text": "Resuma las principales áreas en las que el/la estudiante presenta dificultades y necesita continuar con apoyos especializados para progresar en su aprendizaje.",
              "kind": "prompt_input",
              "fieldKey": "t4_r7_c0",
              "multiline": true
            },
            {
              "id": "t4_r7_c1",
              "widthPct": 20.73,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "center",
              "text": "¿Se mantienen sus NEE?\n☐ SI  ☐  NO",
              "kind": "checkbox_only",
              "checkboxes": [
                {
                  "key": "t4_r7_c1_cb0",
                  "label": "SI"
                },
                {
                  "key": "t4_r7_c1_cb1",
                  "label": "NO"
                }
              ]
            }
          ],
          [
            {
              "id": "t4_r8_c0",
              "widthPct": 79.27,
              "rowSpan": 1,
              "vMerge": "continue",
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "",
              "kind": "label"
            },
            {
              "id": "t4_r8_c1",
              "widthPct": 20.73,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "center",
              "text": "¿Requiere continuar con apoyos especializados?\n☐ SI  ☐  NO",
              "kind": "checkbox_only",
              "checkboxes": [
                {
                  "key": "t4_r8_c1_cb0",
                  "label": "SI"
                },
                {
                  "key": "t4_r8_c1_cb1",
                  "label": "NO"
                }
              ]
            }
          ]
        ]
      },
      {
        "tableIndex": 5,
        "rows": [
          [
            {
              "id": "t5_r0_c0",
              "widthPct": 82.86,
              "rowSpan": 1,
              "vMerge": null,
              "fill": "C2D69B",
              "bold": true,
              "align": "left",
              "text": "3. DOCUMENTOS (EVIDENCIAS)  DEL PROCESO DE REEVALUACIÓN QUE SE ADJUNTAN A ESTE FORMULARIO:",
              "kind": "banner"
            },
            {
              "id": "t5_r0_c1",
              "widthPct": 17.14,
              "rowSpan": 1,
              "vMerge": null,
              "fill": "C2D69B",
              "bold": true,
              "align": "left",
              "text": "N° documentos",
              "kind": "prompt_input",
              "fieldKey": "t5_r0_c1"
            }
          ],
          [
            {
              "id": "t5_r1_c0",
              "widthPct": 100.0,
              "rowSpan": 1,
              "vMerge": null,
              "fill": "F2F2F2",
              "bold": true,
              "align": "left",
              "text": "Informes/ Certificados/ Evaluaciones:\n☐ Anamnesis  ☐ Entrevista a la familia  ☐ Pauta de Observación  ☐  Protocolos de evaluación\n☐ Escolar  ☐ Social  ☐. Psicológica  ☐ Fonoaudiológica  ☐ Pedagógica  ☐ Psicopedagógica  ☐ Evaluación de aprendizaje\n☐ Examen general de salud  ☐ Examen especializado de salud (señale cuál)",
              "kind": "prompt_checkbox",
              "checkboxes": [
                {
                  "key": "t5_r1_c0_cb0",
                  "label": "Anamnesis"
                },
                {
                  "key": "t5_r1_c0_cb1",
                  "label": "Entrevista a la familia"
                },
                {
                  "key": "t5_r1_c0_cb2",
                  "label": "Pauta de Observación"
                },
                {
                  "key": "t5_r1_c0_cb3",
                  "label": "Protocolos de evaluación"
                },
                {
                  "key": "t5_r1_c0_cb4",
                  "label": "Escolar"
                },
                {
                  "key": "t5_r1_c0_cb5",
                  "label": "Social"
                },
                {
                  "key": "t5_r1_c0_cb6",
                  "label": "Psicológica"
                },
                {
                  "key": "t5_r1_c0_cb7",
                  "label": "Fonoaudiológica"
                },
                {
                  "key": "t5_r1_c0_cb8",
                  "label": "Pedagógica"
                },
                {
                  "key": "t5_r1_c0_cb9",
                  "label": "Psicopedagógica"
                },
                {
                  "key": "t5_r1_c0_cb10",
                  "label": "Evaluación de aprendizaje"
                },
                {
                  "key": "t5_r1_c0_cb11",
                  "label": "Examen general de salud"
                },
                {
                  "key": "t5_r1_c0_cb12",
                  "label": "Examen especializado de salud (señale cuál)"
                }
              ],
              "fieldKey": "t5_r1_c0_txt",
              "placeholder": "Especificar..."
            }
          ],
          [
            {
              "id": "t5_r2_c0",
              "widthPct": 100.0,
              "rowSpan": 1,
              "vMerge": null,
              "fill": "F2F2F2",
              "bold": true,
              "align": "left",
              "text": "☐ Otro(s) (especificar):",
              "kind": "prompt_checkbox",
              "checkboxes": [
                {
                  "key": "t5_r2_c0_cb0",
                  "label": "Otro(s) (especificar):"
                }
              ],
              "fieldKey": "t5_r2_c0_txt",
              "placeholder": "Especificar..."
            }
          ],
          [
            {
              "id": "t5_r3_c0",
              "widthPct": 100.0,
              "rowSpan": 1,
              "vMerge": null,
              "fill": "9BBB59",
              "bold": true,
              "align": "left",
              "text": "",
              "kind": "input",
              "fieldKey": "t5_r3_c0",
              "placeholder": "Escriba aquí su respuesta...",
              "multiline": true
            }
          ]
        ]
      },
      {
        "tableIndex": 6,
        "rows": [
          [
            {
              "id": "t6_r0_c0",
              "widthPct": 73.46,
              "rowSpan": 1,
              "vMerge": null,
              "fill": "9BBB59",
              "bold": true,
              "align": "left",
              "text": "II  REEVALUACIÓN PSICOEDUCATIVA Y ESPECIALIZADA",
              "kind": "banner"
            },
            {
              "id": "t6_r0_c1",
              "widthPct": 26.54,
              "rowSpan": 1,
              "vMerge": null,
              "fill": "C2D69B",
              "bold": true,
              "align": "left",
              "text": "RUN estudiante:",
              "kind": "banner",
              "fieldKey": "t6_r0_c1_run",
              "autoFill": "estudiante.rut"
            }
          ]
        ]
      },
      {
        "tableIndex": 7,
        "rows": [
          [
            {
              "id": "t7_r0_c0",
              "widthPct": 100.0,
              "rowSpan": 1,
              "vMerge": null,
              "fill": "D6E3BC",
              "bold": true,
              "align": "left",
              "text": "AVANCES DEL/LA ESTUDIANTE  EN EL CONTEXTO ESCOLAR",
              "kind": "banner"
            }
          ],
          [
            {
              "id": "t7_r1_c0",
              "widthPct": 100.0,
              "rowSpan": 1,
              "vMerge": null,
              "fill": "EAF1DD",
              "bold": true,
              "align": "left",
              "text": "Describa brevemente la evolución observada en su desempeño  y participación en el currículo",
              "kind": "prompt_input",
              "fieldKey": "t7_r1_c0",
              "multiline": true
            }
          ],
          [
            {
              "id": "t7_r2_c0",
              "widthPct": 100.0,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "Describa los principales aprendizajes curriculares logrados por el/la estudiante en el período evaluado:",
              "kind": "label"
            }
          ],
          [
            {
              "id": "t7_r3_c0",
              "widthPct": 100.0,
              "rowSpan": 1,
              "vMerge": null,
              "fill": "EAF1DD",
              "bold": false,
              "align": "left",
              "text": "",
              "kind": "input",
              "fieldKey": "t7_r3_c0",
              "placeholder": "Describa los aprendizajes curriculares no logrados y principales asignaturas en las que mantiene dificultades",
              "multiline": true
            }
          ],
          [
            {
              "id": "t7_r4_c0",
              "widthPct": 100.0,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "Describa los aprendizajes curriculares no logrados y principales asignaturas en las que mantiene dificultades",
              "kind": "prompt_input",
              "fieldKey": "t7_r4_c0",
              "multiline": true
            }
          ],
          [
            {
              "id": "t7_r5_c0",
              "widthPct": 100.0,
              "rowSpan": 1,
              "vMerge": null,
              "fill": "EAF1DD",
              "bold": true,
              "align": "left",
              "text": "Describa brevemente los progresos en sus habilidades para aprender y participar en la sala de clases, y otros espacios",
              "kind": "prompt_input",
              "fieldKey": "t7_r5_c0",
              "multiline": true
            }
          ],
          [
            {
              "id": "t7_r6_c0",
              "widthPct": 100.0,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "Señale logros relevantes o destacados y dificultades que presenta para participar en el contexto escolar (aula, patio, otros) y familiar.",
              "kind": "prompt_input",
              "fieldKey": "t7_r6_c0",
              "multiline": true
            }
          ],
          [
            {
              "id": "t7_r7_c0",
              "widthPct": 100.0,
              "rowSpan": 1,
              "vMerge": null,
              "fill": "EAF1DD",
              "bold": true,
              "align": "left",
              "text": "Señale aquellos aspectos destacados respecto del curso y del establecimiento (disminución de barreras)",
              "kind": "label"
            }
          ],
          [
            {
              "id": "t7_r8_c0",
              "widthPct": 100.0,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "",
              "kind": "input",
              "fieldKey": "t7_r8_c0",
              "placeholder": "Escriba aquí su respuesta...",
              "multiline": true
            }
          ]
        ]
      },
      {
        "tableIndex": 8,
        "rows": [
          [
            {
              "id": "t8_r0_c0",
              "widthPct": 100.0,
              "rowSpan": 1,
              "vMerge": null,
              "fill": "D6E3BC",
              "bold": true,
              "align": "left",
              "text": "AVANCES EN EL CONTEXTO FAMILIAR Y SOCIAL",
              "kind": "banner"
            }
          ],
          [
            {
              "id": "t8_r1_c0",
              "widthPct": 100.0,
              "rowSpan": 1,
              "vMerge": null,
              "fill": "EAF1DD",
              "bold": true,
              "align": "left",
              "text": "Describa aquellos aspectos destacados respecto a la participación de la familia en los progresos del estudiante",
              "kind": "label"
            }
          ],
          [
            {
              "id": "t8_r2_c0",
              "widthPct": 100.0,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "",
              "kind": "input",
              "fieldKey": "t8_r2_c0",
              "placeholder": "Señale aquellos aspectos a los cuales dar énfasis en el próximo período",
              "multiline": true
            }
          ],
          [
            {
              "id": "t8_r3_c0",
              "widthPct": 100.0,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": true,
              "align": "left",
              "text": "Señale aquellos aspectos a los cuales dar énfasis en el próximo período",
              "kind": "label"
            }
          ],
          [
            {
              "id": "t8_r4_c0",
              "widthPct": 100.0,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "",
              "kind": "input",
              "fieldKey": "t8_r4_c0",
              "placeholder": "Escriba aquí su respuesta...",
              "multiline": true
            }
          ]
        ]
      },
      {
        "tableIndex": 9,
        "rows": [
          [
            {
              "id": "t9_r0_c0",
              "widthPct": 100.0,
              "rowSpan": 1,
              "vMerge": null,
              "fill": "D6E3BC",
              "bold": true,
              "align": "left",
              "text": "AVANCES ESPECÍFICOS",
              "kind": "banner"
            }
          ],
          [
            {
              "id": "t9_r1_c0",
              "widthPct": 100.0,
              "rowSpan": 1,
              "vMerge": null,
              "fill": "EAF1DD",
              "bold": true,
              "align": "left",
              "text": "A) Describa los progresos del/la estudiante con NEE asociadas a FIL con los apoyos especializados",
              "kind": "prompt_input",
              "fieldKey": "t9_r1_c0",
              "multiline": true
            }
          ],
          [
            {
              "id": "t9_r2_c0",
              "widthPct": 100.0,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "Señalar cambios más relevantes en el aprendizaje y desempeño personal y social con los apoyos entregados.",
              "kind": "label"
            }
          ],
          [
            {
              "id": "t9_r3_c0",
              "widthPct": 100.0,
              "rowSpan": 1,
              "vMerge": null,
              "fill": "EAF1DD",
              "bold": true,
              "align": "left",
              "text": "B) Señale aquellos aspectos a los cuales es necesario dar énfasis durante el próximo periodo académico",
              "kind": "prompt_input",
              "fieldKey": "t9_r3_c0",
              "multiline": true
            }
          ],
          [
            {
              "id": "t9_r4_c0",
              "widthPct": 100.0,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "(Autonomía, Participación, Comunicación, Autocuidado, Habilidades Académicas Funcionales, otras)",
              "kind": "label"
            }
          ],
          [
            {
              "id": "t9_r5_c0",
              "widthPct": 100.0,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": true,
              "align": "left",
              "text": "OBSERVACIONES:",
              "kind": "prompt_input",
              "fieldKey": "t9_r5_c0",
              "multiline": true
            }
          ]
        ]
      },
      {
        "tableIndex": 10,
        "rows": [
          [
            {
              "id": "t10_r0_c0",
              "widthPct": 66.67,
              "rowSpan": 1,
              "vMerge": null,
              "fill": "9BBB59",
              "bold": true,
              "align": "left",
              "text": "III  EVALUACIÓN DE LOS APOYOS",
              "kind": "banner"
            },
            {
              "id": "t10_r0_c1",
              "widthPct": 33.33,
              "rowSpan": 1,
              "vMerge": null,
              "fill": "C2D69B",
              "bold": true,
              "align": "left",
              "text": "RUN estudiante:",
              "kind": "banner",
              "fieldKey": "t10_r0_c1_run",
              "autoFill": "estudiante.rut"
            }
          ],
          [
            {
              "id": "t10_r1_c0",
              "widthPct": 100.0,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": true,
              "align": "left",
              "text": "Señale ámbitos generales en los que el/la estudiante requirió  apoyos especializados:\n☐ curricular general  ☐ asignaturas específicas  ☐ lenguaje oral  ☐ afectivo social  ☐ funcionamiento adaptativo  ☐ autonomía\n☐ funciones cognitivas  ☐ funciones ejecutivas  ☐ comunicación  ☐ adaptación social  ☐  otro(s) (especifíque)",
              "kind": "checkbox_only",
              "checkboxes": [
                {
                  "key": "t10_r1_c0_cb0",
                  "label": "curricular general"
                },
                {
                  "key": "t10_r1_c0_cb1",
                  "label": "asignaturas específicas"
                },
                {
                  "key": "t10_r1_c0_cb2",
                  "label": "lenguaje oral"
                },
                {
                  "key": "t10_r1_c0_cb3",
                  "label": "afectivo social"
                },
                {
                  "key": "t10_r1_c0_cb4",
                  "label": "funcionamiento adaptativo"
                },
                {
                  "key": "t10_r1_c0_cb5",
                  "label": "autonomía"
                },
                {
                  "key": "t10_r1_c0_cb6",
                  "label": "funciones cognitivas"
                },
                {
                  "key": "t10_r1_c0_cb7",
                  "label": "funciones ejecutivas"
                },
                {
                  "key": "t10_r1_c0_cb8",
                  "label": "comunicación"
                },
                {
                  "key": "t10_r1_c0_cb9",
                  "label": "adaptación social"
                },
                {
                  "key": "t10_r1_c0_cb10",
                  "label": "otro(s) (especifíque)"
                }
              ]
            }
          ],
          [
            {
              "id": "t10_r2_c0",
              "widthPct": 100.0,
              "rowSpan": 1,
              "vMerge": null,
              "fill": "D6E3BC",
              "bold": true,
              "align": "left",
              "text": "1. Describa la EFECTIVIDAD DE LOS DISTINTOS TIPOS DE APOYOS IMPLEMENTADOS durante el período evaluado, destacando los más relevantes para el aprendizaje.  Señale aquellos apoyos a los que se debe dar continuidad y aquellos que deben ser replanteados.",
              "kind": "banner"
            }
          ],
          [
            {
              "id": "t10_r3_c0",
              "widthPct": 23.61,
              "rowSpan": 2,
              "vMerge": "restart",
              "fill": "EAF1DD",
              "bold": true,
              "align": "center",
              "text": "APOYO ESPECÍFICO",
              "kind": "label"
            },
            {
              "id": "t10_r3_c1",
              "widthPct": 29.17,
              "rowSpan": 2,
              "vMerge": "restart",
              "fill": "EAF1DD",
              "bold": true,
              "align": "center",
              "text": "EFECTIVIDAD",
              "kind": "label"
            },
            {
              "id": "t10_r3_c2",
              "widthPct": 12.49,
              "rowSpan": 1,
              "vMerge": null,
              "fill": "EAF1DD",
              "bold": true,
              "align": "center",
              "text": "CONTINUIDAD",
              "kind": "label"
            },
            {
              "id": "t10_r3_c3",
              "widthPct": 34.72,
              "rowSpan": 2,
              "vMerge": "restart",
              "fill": "EAF1DD",
              "bold": true,
              "align": "center",
              "text": "OBSERVACIONES",
              "kind": "label"
            }
          ],
          [
            {
              "id": "t10_r4_c0",
              "widthPct": 23.61,
              "rowSpan": 1,
              "vMerge": "continue",
              "fill": null,
              "bold": true,
              "align": "left",
              "text": "",
              "kind": "label"
            },
            {
              "id": "t10_r4_c1",
              "widthPct": 29.17,
              "rowSpan": 1,
              "vMerge": "continue",
              "fill": null,
              "bold": true,
              "align": "left",
              "text": "",
              "kind": "label"
            },
            {
              "id": "t10_r4_c2",
              "widthPct": 6.94,
              "rowSpan": 1,
              "vMerge": null,
              "fill": "EAF1DD",
              "bold": true,
              "align": "center",
              "text": "SI",
              "kind": "label"
            },
            {
              "id": "t10_r4_c3",
              "widthPct": 5.56,
              "rowSpan": 1,
              "vMerge": null,
              "fill": "EAF1DD",
              "bold": true,
              "align": "center",
              "text": "NO",
              "kind": "label"
            },
            {
              "id": "t10_r4_c4",
              "widthPct": 34.72,
              "rowSpan": 1,
              "vMerge": "continue",
              "fill": null,
              "bold": true,
              "align": "left",
              "text": "",
              "kind": "label"
            }
          ],
          [
            {
              "id": "t10_r5_c0",
              "widthPct": 23.61,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": true,
              "align": "left",
              "text": "PERSONAL",
              "kind": "label"
            },
            {
              "id": "t10_r5_c1",
              "widthPct": 29.17,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "",
              "kind": "input",
              "fieldKey": "t10_r5_c1",
              "placeholder": "PERSONAL"
            },
            {
              "id": "t10_r5_c2",
              "widthPct": 6.94,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": true,
              "align": "center",
              "text": "☐",
              "kind": "checkbox_only",
              "checkboxes": [
                {
                  "key": "t10_r5_c2_cb0",
                  "label": ""
                }
              ]
            },
            {
              "id": "t10_r5_c3",
              "widthPct": 5.56,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": true,
              "align": "center",
              "text": "☐",
              "kind": "checkbox_only",
              "checkboxes": [
                {
                  "key": "t10_r5_c3_cb0",
                  "label": ""
                }
              ]
            },
            {
              "id": "t10_r5_c4",
              "widthPct": 34.72,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "",
              "kind": "input",
              "fieldKey": "t10_r5_c4"
            }
          ],
          [
            {
              "id": "t10_r6_c0",
              "widthPct": 23.61,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": true,
              "align": "left",
              "text": "CURRICULAR",
              "kind": "label"
            },
            {
              "id": "t10_r6_c1",
              "widthPct": 29.17,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "",
              "kind": "input",
              "fieldKey": "t10_r6_c1",
              "placeholder": "CURRICULAR"
            },
            {
              "id": "t10_r6_c2",
              "widthPct": 6.94,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": true,
              "align": "center",
              "text": "☐",
              "kind": "checkbox_only",
              "checkboxes": [
                {
                  "key": "t10_r6_c2_cb0",
                  "label": ""
                }
              ]
            },
            {
              "id": "t10_r6_c3",
              "widthPct": 5.56,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": true,
              "align": "center",
              "text": "☐",
              "kind": "checkbox_only",
              "checkboxes": [
                {
                  "key": "t10_r6_c3_cb0",
                  "label": ""
                }
              ]
            },
            {
              "id": "t10_r6_c4",
              "widthPct": 34.72,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "",
              "kind": "input",
              "fieldKey": "t10_r6_c4"
            }
          ],
          [
            {
              "id": "t10_r7_c0",
              "widthPct": 23.61,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": true,
              "align": "left",
              "text": "MEDIOS Y RECURSOS MATERIALES",
              "kind": "label"
            },
            {
              "id": "t10_r7_c1",
              "widthPct": 29.17,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "",
              "kind": "input",
              "fieldKey": "t10_r7_c1",
              "autoFill": "estudiante.cursoActual",
              "placeholder": "MEDIOS Y RECURSOS MATERIALES"
            },
            {
              "id": "t10_r7_c2",
              "widthPct": 6.94,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": true,
              "align": "center",
              "text": "☐",
              "kind": "checkbox_only",
              "checkboxes": [
                {
                  "key": "t10_r7_c2_cb0",
                  "label": ""
                }
              ]
            },
            {
              "id": "t10_r7_c3",
              "widthPct": 5.56,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": true,
              "align": "center",
              "text": "☐",
              "kind": "checkbox_only",
              "checkboxes": [
                {
                  "key": "t10_r7_c3_cb0",
                  "label": ""
                }
              ]
            },
            {
              "id": "t10_r7_c4",
              "widthPct": 34.72,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "",
              "kind": "input",
              "fieldKey": "t10_r7_c4"
            }
          ],
          [
            {
              "id": "t10_r8_c0",
              "widthPct": 23.61,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": true,
              "align": "left",
              "text": "ORGANIZATIVO",
              "kind": "label"
            },
            {
              "id": "t10_r8_c1",
              "widthPct": 29.17,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "",
              "kind": "input",
              "fieldKey": "t10_r8_c1",
              "placeholder": "ORGANIZATIVO"
            },
            {
              "id": "t10_r8_c2",
              "widthPct": 6.94,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": true,
              "align": "center",
              "text": "☐",
              "kind": "checkbox_only",
              "checkboxes": [
                {
                  "key": "t10_r8_c2_cb0",
                  "label": ""
                }
              ]
            },
            {
              "id": "t10_r8_c3",
              "widthPct": 5.56,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": true,
              "align": "center",
              "text": "☐",
              "kind": "checkbox_only",
              "checkboxes": [
                {
                  "key": "t10_r8_c3_cb0",
                  "label": ""
                }
              ]
            },
            {
              "id": "t10_r8_c4",
              "widthPct": 34.72,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "",
              "kind": "input",
              "fieldKey": "t10_r8_c4"
            }
          ],
          [
            {
              "id": "t10_r9_c0",
              "widthPct": 23.61,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": true,
              "align": "left",
              "text": "FAMILIAR",
              "kind": "label"
            },
            {
              "id": "t10_r9_c1",
              "widthPct": 29.17,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "",
              "kind": "input",
              "fieldKey": "t10_r9_c1",
              "placeholder": "FAMILIAR"
            },
            {
              "id": "t10_r9_c2",
              "widthPct": 6.94,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": true,
              "align": "center",
              "text": "☐",
              "kind": "checkbox_only",
              "checkboxes": [
                {
                  "key": "t10_r9_c2_cb0",
                  "label": ""
                }
              ]
            },
            {
              "id": "t10_r9_c3",
              "widthPct": 5.56,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": true,
              "align": "center",
              "text": "☐",
              "kind": "checkbox_only",
              "checkboxes": [
                {
                  "key": "t10_r9_c3_cb0",
                  "label": ""
                }
              ]
            },
            {
              "id": "t10_r9_c4",
              "widthPct": 34.72,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "",
              "kind": "input",
              "fieldKey": "t10_r9_c4"
            }
          ],
          [
            {
              "id": "t10_r10_c0",
              "widthPct": 23.61,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": true,
              "align": "left",
              "text": "SOCIAL",
              "kind": "label"
            },
            {
              "id": "t10_r10_c1",
              "widthPct": 29.17,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "",
              "kind": "input",
              "fieldKey": "t10_r10_c1",
              "placeholder": "SOCIAL"
            },
            {
              "id": "t10_r10_c2",
              "widthPct": 6.94,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": true,
              "align": "center",
              "text": "☐",
              "kind": "checkbox_only",
              "checkboxes": [
                {
                  "key": "t10_r10_c2_cb0",
                  "label": ""
                }
              ]
            },
            {
              "id": "t10_r10_c3",
              "widthPct": 5.56,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": true,
              "align": "center",
              "text": "☐",
              "kind": "checkbox_only",
              "checkboxes": [
                {
                  "key": "t10_r10_c3_cb0",
                  "label": ""
                }
              ]
            },
            {
              "id": "t10_r10_c4",
              "widthPct": 34.72,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "",
              "kind": "input",
              "fieldKey": "t10_r10_c4"
            }
          ],
          [
            {
              "id": "t10_r11_c0",
              "widthPct": 23.61,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": true,
              "align": "left",
              "text": "OTROS APOYOS\n(Señale cuál(es):",
              "kind": "prompt_input",
              "fieldKey": "t10_r11_c0_otro",
              "placeholder": "Indique cuál..."
            },
            {
              "id": "t10_r11_c1",
              "widthPct": 29.17,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "",
              "kind": "input",
              "fieldKey": "t10_r11_c1",
              "placeholder": "OTROS APOYOS\n(Señale cuál(es):"
            },
            {
              "id": "t10_r11_c2",
              "widthPct": 6.94,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": true,
              "align": "center",
              "text": "☐",
              "kind": "checkbox_only",
              "checkboxes": [
                {
                  "key": "t10_r11_c2_cb0",
                  "label": ""
                }
              ]
            },
            {
              "id": "t10_r11_c3",
              "widthPct": 5.56,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": true,
              "align": "center",
              "text": "☐",
              "kind": "checkbox_only",
              "checkboxes": [
                {
                  "key": "t10_r11_c3_cb0",
                  "label": ""
                }
              ]
            },
            {
              "id": "t10_r11_c4",
              "widthPct": 34.72,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "",
              "kind": "input",
              "fieldKey": "t10_r11_c4"
            }
          ]
        ]
      },
      {
        "tableIndex": 11,
        "rows": [
          [
            {
              "id": "t11_r0_c0",
              "widthPct": 100.0,
              "rowSpan": 1,
              "vMerge": null,
              "fill": "C2D69B",
              "bold": true,
              "align": "left",
              "text": "2. ESTRATEGIAS",
              "kind": "banner"
            }
          ],
          [
            {
              "id": "t11_r1_c0",
              "widthPct": 100.0,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": true,
              "align": "left",
              "text": "Describa brevemente las estrategias de trabajo utilizadas por el equipo de aula  y otros profesionales y personas de la comunidad escolar que han resultado efectivas para proporcionar los apoyos y ajustar la respuesta educativa a las NEE del  alumno o alumna.",
              "kind": "prompt_input",
              "fieldKey": "t11_r1_c0",
              "multiline": true
            }
          ],
          [
            {
              "id": "t11_r2_c0",
              "widthPct": 100.0,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": true,
              "align": "left",
              "text": "Describa brevemente la efectividad de las estrategias de apoyo implementadas hacia la familia y las recomendaciones para período escolar siguiente",
              "kind": "prompt_input",
              "fieldKey": "t11_r2_c0",
              "multiline": true
            }
          ],
          [
            {
              "id": "t11_r3_c0",
              "widthPct": 100.0,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": true,
              "align": "left",
              "text": "Señale y describa brevemente si el estudiante requiere nuevos apoyos para favorecer su aprendizaje y participación  en el contexto escolar.",
              "kind": "label"
            }
          ],
          [
            {
              "id": "t11_r4_c0",
              "widthPct": 100.0,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "",
              "kind": "input",
              "fieldKey": "t11_r4_c0",
              "placeholder": "Escriba aquí su respuesta...",
              "multiline": true
            }
          ]
        ]
      },
      {
        "tableIndex": 12,
        "rows": [
          [
            {
              "id": "t12_r0_c0",
              "widthPct": 100.0,
              "rowSpan": 1,
              "vMerge": null,
              "fill": "D6E3BC",
              "bold": true,
              "align": "left",
              "text": "COMENTARIOS, OBSERVACIONES Y SUGERENCIAS GENERALES PARA EL PRÓXIMO PERÍODO\nIncluya si el/la estudiante será o no promovido/a de curso/nivel  en consideración a logros y progresos obtenidos, y su continuidad o egreso del PIE* si corresponde. * (Registre en punto  IV, en hoja siguiente )",
              "kind": "prompt_input",
              "fieldKey": "t12_r0_c0",
              "multiline": true
            }
          ],
          [
            {
              "id": "t12_r1_c0",
              "widthPct": 100.0,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "",
              "kind": "input",
              "fieldKey": "t12_r1_c0",
              "placeholder": "Escriba aquí su respuesta...",
              "multiline": true
            }
          ],
          [
            {
              "id": "t12_r2_c0",
              "widthPct": 100.0,
              "rowSpan": 1,
              "vMerge": null,
              "fill": "D6E3BC",
              "bold": false,
              "align": "left",
              "text": "",
              "kind": "input",
              "fieldKey": "t12_r2_c0",
              "placeholder": "Escriba aquí su respuesta...",
              "multiline": true
            }
          ]
        ]
      },
      {
        "tableIndex": 13,
        "rows": [
          [
            {
              "id": "t13_r0_c0",
              "widthPct": 100.0,
              "rowSpan": 1,
              "vMerge": null,
              "fill": "9BBB59",
              "bold": true,
              "align": "left",
              "text": "IV.- REEVALUACIÓN DE EGRESO Y/O CONTINUIDAD DEL ESTUDIANTE EN EL PIE",
              "kind": "banner"
            }
          ]
        ]
      },
      {
        "tableIndex": 14,
        "rows": [
          [
            {
              "id": "t14_r0_c0",
              "widthPct": 31.94,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": true,
              "align": "left",
              "text": "Nombres y Apellidos del/la estudiante",
              "kind": "label"
            },
            {
              "id": "t14_r0_c1",
              "widthPct": 45.84,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "",
              "kind": "input",
              "fieldKey": "t14_r0_c1",
              "autoFill": "estudiante.nombre",
              "placeholder": "Nombres y Apellidos del/la estudiante"
            },
            {
              "id": "t14_r0_c2",
              "widthPct": 22.22,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": true,
              "align": "left",
              "text": "RUN",
              "kind": "label"
            }
          ]
        ]
      },
      {
        "tableIndex": 15,
        "rows": [
          [
            {
              "id": "t15_r0_c0",
              "widthPct": 100.0,
              "rowSpan": 1,
              "vMerge": null,
              "fill": "D6E3BC",
              "bold": true,
              "align": "left",
              "text": "PROFESIONAL/LES QUE HAN PARTICIPADO EN EL PROCESO DE REEVALUACIÓN DE NEE",
              "kind": "banner"
            }
          ],
          [
            {
              "id": "t15_r1_c0",
              "widthPct": 33.33,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "Profesionales (Nombre completo)",
              "kind": "label"
            },
            {
              "id": "t15_r1_c1",
              "widthPct": 25.0,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "Profesión/ Especialidad/ Cargo",
              "kind": "label"
            },
            {
              "id": "t15_r1_c2",
              "widthPct": 27.78,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "Fono/E-mail",
              "kind": "label"
            },
            {
              "id": "t15_r1_c3",
              "widthPct": 13.88,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "Registro profesional",
              "kind": "label"
            }
          ],
          [
            {
              "id": "t15_r2_c0",
              "widthPct": 33.33,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "",
              "kind": "input",
              "fieldKey": "t15_r2_c0",
              "autoFill": "equipo.row0.nombre",
              "placeholder": "Profesionales (Nombre completo)"
            },
            {
              "id": "t15_r2_c1",
              "widthPct": 25.0,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "",
              "kind": "input",
              "fieldKey": "t15_r2_c1",
              "autoFill": "equipo.row0.especialidad",
              "placeholder": "Profesión/ Especialidad/ Cargo"
            },
            {
              "id": "t15_r2_c2",
              "widthPct": 27.78,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "",
              "kind": "input",
              "fieldKey": "t15_r2_c2",
              "autoFill": "equipo.row0.contacto",
              "placeholder": "Fono/E-mail"
            },
            {
              "id": "t15_r2_c3",
              "widthPct": 13.88,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "",
              "kind": "input",
              "fieldKey": "t15_r2_c3",
              "autoFill": "equipo.row0.registro",
              "placeholder": "Registro profesional"
            }
          ],
          [
            {
              "id": "t15_r3_c0",
              "widthPct": 33.33,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "",
              "kind": "input",
              "fieldKey": "t15_r3_c0",
              "autoFill": "equipo.row1.nombre"
            },
            {
              "id": "t15_r3_c1",
              "widthPct": 25.0,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "",
              "kind": "input",
              "fieldKey": "t15_r3_c1",
              "autoFill": "equipo.row1.especialidad"
            },
            {
              "id": "t15_r3_c2",
              "widthPct": 27.78,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "",
              "kind": "input",
              "fieldKey": "t15_r3_c2",
              "autoFill": "equipo.row1.contacto"
            },
            {
              "id": "t15_r3_c3",
              "widthPct": 13.88,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "",
              "kind": "input",
              "fieldKey": "t15_r3_c3",
              "autoFill": "equipo.row1.registro"
            }
          ],
          [
            {
              "id": "t15_r4_c0",
              "widthPct": 33.33,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "",
              "kind": "input",
              "fieldKey": "t15_r4_c0",
              "autoFill": "equipo.row2.nombre"
            },
            {
              "id": "t15_r4_c1",
              "widthPct": 25.0,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "",
              "kind": "input",
              "fieldKey": "t15_r4_c1",
              "autoFill": "equipo.row2.especialidad"
            },
            {
              "id": "t15_r4_c2",
              "widthPct": 27.78,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "",
              "kind": "input",
              "fieldKey": "t15_r4_c2",
              "autoFill": "equipo.row2.contacto"
            },
            {
              "id": "t15_r4_c3",
              "widthPct": 13.88,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "",
              "kind": "input",
              "fieldKey": "t15_r4_c3",
              "autoFill": "equipo.row2.registro"
            }
          ],
          [
            {
              "id": "t15_r5_c0",
              "widthPct": 33.33,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "",
              "kind": "input",
              "fieldKey": "t15_r5_c0",
              "autoFill": "equipo.row3.nombre"
            },
            {
              "id": "t15_r5_c1",
              "widthPct": 25.0,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "",
              "kind": "input",
              "fieldKey": "t15_r5_c1",
              "autoFill": "equipo.row3.especialidad"
            },
            {
              "id": "t15_r5_c2",
              "widthPct": 27.78,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "",
              "kind": "input",
              "fieldKey": "t15_r5_c2",
              "autoFill": "equipo.row3.contacto"
            },
            {
              "id": "t15_r5_c3",
              "widthPct": 13.88,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "",
              "kind": "input",
              "fieldKey": "t15_r5_c3",
              "autoFill": "equipo.row3.registro"
            }
          ],
          [
            {
              "id": "t15_r6_c0",
              "widthPct": 33.33,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "",
              "kind": "input",
              "fieldKey": "t15_r6_c0",
              "autoFill": "equipo.row4.nombre"
            },
            {
              "id": "t15_r6_c1",
              "widthPct": 25.0,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "",
              "kind": "input",
              "fieldKey": "t15_r6_c1",
              "autoFill": "equipo.row4.especialidad"
            },
            {
              "id": "t15_r6_c2",
              "widthPct": 27.78,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "",
              "kind": "input",
              "fieldKey": "t15_r6_c2",
              "autoFill": "equipo.row4.contacto"
            },
            {
              "id": "t15_r6_c3",
              "widthPct": 13.88,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "",
              "kind": "input",
              "fieldKey": "t15_r6_c3",
              "autoFill": "equipo.row4.registro"
            }
          ]
        ]
      },
      {
        "tableIndex": 16,
        "rows": [
          [
            {
              "id": "t16_r0_c0",
              "widthPct": 100.0,
              "rowSpan": 1,
              "vMerge": null,
              "fill": "D6E3BC",
              "bold": true,
              "align": "left",
              "text": "EVALUACIÓN DEL DÉFICIT (FIL) ASOCIADO A LAS NEE",
              "kind": "banner"
            }
          ],
          [
            {
              "id": "t16_r1_c0",
              "widthPct": 100.0,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": true,
              "align": "left",
              "text": "Registre resultados, procedimientos, exámenes  y pruebas utilizadas (Adjunte evidencias).",
              "kind": "prompt_input",
              "fieldKey": "t16_r1_c0",
              "multiline": true
            }
          ]
        ]
      },
      {
        "tableIndex": 17,
        "rows": [
          [
            {
              "id": "t17_r0_c0",
              "widthPct": 51.39,
              "rowSpan": 1,
              "vMerge": null,
              "fill": "9BBB59",
              "bold": true,
              "align": "left",
              "text": "DECISIÓN DEL EQUIPO QUE REEVALÚA",
              "kind": "banner"
            },
            {
              "id": "t17_r0_c1",
              "widthPct": 48.61,
              "rowSpan": 1,
              "vMerge": null,
              "fill": "9BBB59",
              "bold": true,
              "align": "right",
              "text": "AÑO ESCOLAR 20",
              "kind": "prompt_input",
              "fieldKey": "t17_r0_c1",
              "autoFill": "expediente.anioEscolar"
            }
          ],
          [
            {
              "id": "t17_r1_c0",
              "widthPct": 100.0,
              "rowSpan": 1,
              "vMerge": null,
              "fill": "C2D69B",
              "bold": true,
              "align": "left",
              "text": "Considerando los progresos en el aprendizaje y en la evolución del déficit asociado a NEE, alcanzados por el estudiante durante el período evaluado, la decisión del equipo es la siguiente:\n☐ El/la estudiante debe egresar del PIE  ☐ El/la estudiante debe  continuar en el PIE  Fecha:",
              "kind": "prompt_checkbox",
              "checkboxes": [
                {
                  "key": "t17_r1_c0_cb0",
                  "label": "El/la estudiante debe egresar del PIE"
                },
                {
                  "key": "t17_r1_c0_cb1",
                  "label": "El/la estudiante debe  continuar en el PIE  Fecha:"
                }
              ],
              "fieldKey": "t17_r1_c0_txt",
              "placeholder": "Especificar..."
            }
          ],
          [
            {
              "id": "t17_r2_c0",
              "widthPct": 100.0,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": true,
              "align": "left",
              "text": "Fundamentos de la decisión (adjunte evidencias)",
              "kind": "prompt_input",
              "fieldKey": "t17_r2_c0",
              "multiline": true
            }
          ]
        ]
      },
      {
        "tableIndex": 18,
        "rows": [
          [
            {
              "id": "t18_r0_c0",
              "widthPct": 100.0,
              "rowSpan": 1,
              "vMerge": null,
              "fill": "D6E3BC",
              "bold": true,
              "align": "left",
              "text": "COMENTARIOS, RECOMENDACIONES, OBSERVACIONES:",
              "kind": "prompt_input",
              "fieldKey": "t18_r0_c0",
              "multiline": true
            }
          ],
          [
            {
              "id": "t18_r1_c0",
              "widthPct": 100.0,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "",
              "kind": "input",
              "fieldKey": "t18_r1_c0",
              "placeholder": "Escriba aquí su respuesta...",
              "multiline": true
            }
          ],
          [
            {
              "id": "t18_r2_c0",
              "widthPct": 100.0,
              "rowSpan": 1,
              "vMerge": null,
              "fill": "92D050",
              "bold": false,
              "align": "left",
              "text": "",
              "kind": "input",
              "fieldKey": "t18_r2_c0",
              "placeholder": "Escriba aquí su respuesta...",
              "multiline": true
            }
          ]
        ]
      }
    ]
  },
  "DI_NEEP": {
    "codigo": "DI_NEEP",
    "tipoNee": "NEEP",
    "nombreCorto": "Discapacidad Intelectual (NEEP)",
    "tituloOficial": "FORMULARIO ÚNICO SÍNTESIS REEVALUACIÓN – CAPACIDAD INTELECTUAL Y FUNCIONAMIENTO ADAPTATIVO (NEEP)",
    "subtituloNormativo": "Reevaluación Diagnóstica Integral de Necesidades Educativas Especiales (Decreto Supremo 170/09)",
    "footerLegal": "LOS DATOS CONTENIDOS EN ESTE DOCUMENTO SON CONFIDENCIALES, SU DIVULGACIÓN O USO INDEBIDO ES PENADA POR LA LEY",
    "intro": [
      "La evaluación de la efectividad de la respuesta educativa implementada para el/la estudiante debe ser realizada colaborativamente por el equipo de profesionales. Este formulario, debe considerar la información del progreso del alumno/a recogida en el proceso de REEVALUACIÓN."
    ],
    "palette": {
      "primary": "#9BBB59",
      "secondary": "#C2D69B",
      "tertiary": "#EAF1DD"
    },
    "tables": [
      {
        "tableIndex": 0,
        "rows": [
          [
            {
              "id": "t0_r0_c0",
              "widthPct": 100.0,
              "rowSpan": 1,
              "vMerge": null,
              "fill": "9BBB59",
              "bold": true,
              "align": "left",
              "text": "I  SÍNTESIS GENERAL DE REEVALUACIÓN",
              "kind": "banner"
            }
          ],
          [
            {
              "id": "t0_r1_c0",
              "widthPct": 100.0,
              "rowSpan": 1,
              "vMerge": null,
              "fill": "D6E3BC",
              "bold": true,
              "align": "left",
              "text": "1. DATOS DE INDENTIFICACIÓN (Escriba con letra legible o marque con una equis (X) según corresponda)",
              "kind": "banner"
            }
          ],
          [
            {
              "id": "t0_r2_c0",
              "widthPct": 100.0,
              "rowSpan": 1,
              "vMerge": null,
              "fill": "EAF1DD",
              "bold": true,
              "align": "left",
              "text": "A) DEL ESTUDIANTE",
              "kind": "label"
            }
          ],
          [
            {
              "id": "t0_r3_c0",
              "widthPct": 43.83,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "",
              "kind": "input",
              "fieldKey": "t0_r3_c0",
              "autoFill": "estudiante.nombre",
              "placeholder": "Nombres y Apellidos"
            },
            {
              "id": "t0_r3_c1",
              "widthPct": 20.52,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "",
              "kind": "input",
              "fieldKey": "t0_r3_c1",
              "autoFill": "estudiante.fechaNacimiento",
              "placeholder": "Fecha nacimiento (dd/mm/aaaa)"
            },
            {
              "id": "t0_r3_c2",
              "widthPct": 16.34,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "",
              "kind": "input",
              "fieldKey": "t0_r3_c2",
              "autoFill": "estudiante.edad",
              "placeholder": "Edad (en años y meses)"
            },
            {
              "id": "t0_r3_c3",
              "widthPct": 19.3,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "",
              "kind": "input",
              "fieldKey": "t0_r3_c3",
              "autoFill": "estudiante.rut",
              "placeholder": "RUN"
            }
          ],
          [
            {
              "id": "t0_r4_c0",
              "widthPct": 43.83,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "Nombres y Apellidos",
              "kind": "label"
            },
            {
              "id": "t0_r4_c1",
              "widthPct": 20.52,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "Fecha nacimiento (dd/mm/aaaa)",
              "kind": "label"
            },
            {
              "id": "t0_r4_c2",
              "widthPct": 16.34,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "Edad (en años y meses)",
              "kind": "label"
            },
            {
              "id": "t0_r4_c3",
              "widthPct": 19.3,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "RUN",
              "kind": "label"
            }
          ],
          [
            {
              "id": "t0_r5_c0",
              "widthPct": 10.09,
              "rowSpan": 2,
              "vMerge": "restart",
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "Opción Educativa",
              "kind": "label"
            },
            {
              "id": "t0_r5_c1",
              "widthPct": 27.07,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "☐ Escuela Especial  ☐PIE",
              "kind": "checkbox_only",
              "checkboxes": [
                {
                  "key": "t0_r5_c1_cb0",
                  "label": "Escuela Especial"
                },
                {
                  "key": "t0_r5_c1_cb1",
                  "label": "PIE"
                }
              ]
            },
            {
              "id": "t0_r5_c2",
              "widthPct": 16.89,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "",
              "kind": "input",
              "fieldKey": "t0_r5_c2",
              "autoFill": "estudiante.cursoActual",
              "placeholder": "Curso / Nivel educativo"
            },
            {
              "id": "t0_r5_c3",
              "widthPct": 45.95,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "Vía  comunicación:",
              "kind": "prompt_input",
              "fieldKey": "t0_r5_c3"
            }
          ],
          [
            {
              "id": "t0_r6_c0",
              "widthPct": 10.09,
              "rowSpan": 1,
              "vMerge": "continue",
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "",
              "kind": "label"
            },
            {
              "id": "t0_r6_c1",
              "widthPct": 27.07,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "Otra:",
              "kind": "prompt_input",
              "fieldKey": "t0_r6_c1_otra"
            },
            {
              "id": "t0_r6_c2",
              "widthPct": 16.89,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "Curso / Nivel educativo",
              "kind": "label"
            },
            {
              "id": "t0_r6_c3",
              "widthPct": 45.95,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "☐ Oral  ☐ lengua señas  ☐ otra",
              "kind": "checkbox_only",
              "checkboxes": [
                {
                  "key": "t0_r6_c3_cb0",
                  "label": "Oral"
                },
                {
                  "key": "t0_r6_c3_cb1",
                  "label": "lengua señas"
                },
                {
                  "key": "t0_r6_c3_cb2",
                  "label": "otra"
                }
              ]
            }
          ],
          [
            {
              "id": "t0_r7_c0",
              "widthPct": 42.57,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "",
              "kind": "input",
              "fieldKey": "t0_r7_c0",
              "autoFill": "establecimiento.nombre",
              "placeholder": "Establecimiento Educacional al que asiste"
            },
            {
              "id": "t0_r7_c1",
              "widthPct": 11.48,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "",
              "kind": "input",
              "fieldKey": "t0_r7_c1",
              "autoFill": "establecimiento.rbd",
              "placeholder": "RBD"
            },
            {
              "id": "t0_r7_c2",
              "widthPct": 45.95,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "",
              "kind": "input",
              "fieldKey": "t0_r7_c2",
              "autoFill": "establecimiento.director",
              "placeholder": "Nombre y firma Director/a"
            }
          ],
          [
            {
              "id": "t0_r8_c0",
              "widthPct": 42.57,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "Establecimiento Educacional al que asiste",
              "kind": "label"
            },
            {
              "id": "t0_r8_c1",
              "widthPct": 11.48,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "RBD",
              "kind": "label"
            },
            {
              "id": "t0_r8_c2",
              "widthPct": 45.95,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "Nombre y firma Director/a",
              "kind": "label"
            }
          ]
        ]
      },
      {
        "tableIndex": 1,
        "rows": [
          [
            {
              "id": "t1_r0_c0",
              "widthPct": 100.0,
              "rowSpan": 1,
              "vMerge": null,
              "fill": "D6E3BC",
              "bold": true,
              "align": "left",
              "text": "B) DE LOS PROFESIONALES",
              "kind": "banner"
            }
          ],
          [
            {
              "id": "t1_r1_c0",
              "widthPct": 100.0,
              "rowSpan": 1,
              "vMerge": null,
              "fill": "EAF1DD",
              "bold": true,
              "align": "left",
              "text": "Profesional responsable del proceso de REEVALUACIÓN integral del estudiante.",
              "kind": "prompt_input",
              "fieldKey": "t1_r1_c0",
              "multiline": true
            }
          ],
          [
            {
              "id": "t1_r2_c0",
              "widthPct": 80.29,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "",
              "kind": "input",
              "fieldKey": "t1_r2_c0",
              "autoFill": "profesional.nombre",
              "placeholder": "Nombres y Apellidos",
              "multiline": true
            },
            {
              "id": "t1_r2_c1",
              "widthPct": 19.71,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "",
              "kind": "input",
              "fieldKey": "t1_r2_c1",
              "autoFill": "profesional.rut",
              "placeholder": "RUN"
            }
          ],
          [
            {
              "id": "t1_r3_c0",
              "widthPct": 80.29,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "Nombres y Apellidos",
              "kind": "label"
            },
            {
              "id": "t1_r3_c1",
              "widthPct": 19.71,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "RUN",
              "kind": "label"
            }
          ],
          [
            {
              "id": "t1_r4_c0",
              "widthPct": 42.61,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "",
              "kind": "input",
              "fieldKey": "t1_r4_c0",
              "autoFill": "profesional.profesion",
              "placeholder": "Profesión/ Especialidad"
            },
            {
              "id": "t1_r4_c1",
              "widthPct": 37.68,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "",
              "kind": "input",
              "fieldKey": "t1_r4_c1",
              "autoFill": "profesional.cargo",
              "placeholder": "Cargo"
            },
            {
              "id": "t1_r4_c2",
              "widthPct": 19.71,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "",
              "kind": "input",
              "fieldKey": "t1_r4_c2",
              "autoFill": "profesional.telefono",
              "placeholder": "Fono contacto"
            }
          ],
          [
            {
              "id": "t1_r5_c0",
              "widthPct": 42.61,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "Profesión/ Especialidad",
              "kind": "label"
            },
            {
              "id": "t1_r5_c1",
              "widthPct": 37.68,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "Cargo",
              "kind": "label"
            },
            {
              "id": "t1_r5_c2",
              "widthPct": 19.71,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "Fono contacto",
              "kind": "label"
            }
          ],
          [
            {
              "id": "t1_r6_c0",
              "widthPct": 56.57,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "",
              "kind": "input",
              "fieldKey": "t1_r6_c0",
              "autoFill": "profesional.email",
              "placeholder": "E-mail contacto"
            },
            {
              "id": "t1_r6_c1",
              "widthPct": 18.67,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "",
              "kind": "input",
              "fieldKey": "t1_r6_c1",
              "autoFill": "profesional.firma",
              "placeholder": "Firma profesional"
            },
            {
              "id": "t1_r6_c2",
              "widthPct": 24.76,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "",
              "kind": "input",
              "fieldKey": "t1_r6_c2",
              "autoFill": "fechaHoy",
              "placeholder": "Fecha de registro de la información"
            }
          ],
          [
            {
              "id": "t1_r7_c0",
              "widthPct": 56.57,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "E-mail contacto",
              "kind": "label"
            },
            {
              "id": "t1_r7_c1",
              "widthPct": 18.67,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "Firma profesional",
              "kind": "label"
            },
            {
              "id": "t1_r7_c2",
              "widthPct": 24.76,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "Fecha de registro de la información",
              "kind": "label"
            }
          ]
        ]
      },
      {
        "tableIndex": 2,
        "rows": [
          [
            {
              "id": "t2_r0_c0",
              "widthPct": 100.0,
              "rowSpan": 1,
              "vMerge": null,
              "fill": "EAF1DD",
              "bold": true,
              "align": "left",
              "text": "Profesionales que han participado en el proceso de entrega de apoyos al estudiante durante el período que se evalúa (profesores, especialistas, familiares, asistentes, compañeros de curso, el propio estudiante, otros).",
              "kind": "label"
            }
          ],
          [
            {
              "id": "t2_r1_c0",
              "widthPct": 35.85,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "Profesionales (Nombre completo)",
              "kind": "label"
            },
            {
              "id": "t2_r1_c1",
              "widthPct": 20.86,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "Profesión/ Especialidad/ Cargo",
              "kind": "label"
            },
            {
              "id": "t2_r1_c2",
              "widthPct": 29.32,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "center",
              "text": "Fono/E-mail",
              "kind": "label"
            },
            {
              "id": "t2_r1_c3",
              "widthPct": 13.96,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "Registro profesional",
              "kind": "label"
            }
          ],
          [
            {
              "id": "t2_r2_c0",
              "widthPct": 35.85,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "",
              "kind": "input",
              "fieldKey": "t2_r2_c0",
              "autoFill": "equipo.row0.nombre",
              "placeholder": "Profesionales (Nombre completo)"
            },
            {
              "id": "t2_r2_c1",
              "widthPct": 20.86,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "",
              "kind": "input",
              "fieldKey": "t2_r2_c1",
              "autoFill": "equipo.row0.especialidad",
              "placeholder": "Profesión/ Especialidad/ Cargo"
            },
            {
              "id": "t2_r2_c2",
              "widthPct": 29.32,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "",
              "kind": "input",
              "fieldKey": "t2_r2_c2",
              "autoFill": "equipo.row0.contacto",
              "placeholder": "Fono/E-mail"
            },
            {
              "id": "t2_r2_c3",
              "widthPct": 13.96,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "",
              "kind": "input",
              "fieldKey": "t2_r2_c3",
              "autoFill": "equipo.row0.registro",
              "placeholder": "Registro profesional"
            }
          ],
          [
            {
              "id": "t2_r3_c0",
              "widthPct": 35.85,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "",
              "kind": "input",
              "fieldKey": "t2_r3_c0",
              "autoFill": "equipo.row1.nombre"
            },
            {
              "id": "t2_r3_c1",
              "widthPct": 20.86,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "",
              "kind": "input",
              "fieldKey": "t2_r3_c1",
              "autoFill": "equipo.row1.especialidad"
            },
            {
              "id": "t2_r3_c2",
              "widthPct": 29.32,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "",
              "kind": "input",
              "fieldKey": "t2_r3_c2",
              "autoFill": "equipo.row1.contacto"
            },
            {
              "id": "t2_r3_c3",
              "widthPct": 13.96,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "",
              "kind": "input",
              "fieldKey": "t2_r3_c3",
              "autoFill": "equipo.row1.registro"
            }
          ],
          [
            {
              "id": "t2_r4_c0",
              "widthPct": 35.85,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "",
              "kind": "input",
              "fieldKey": "t2_r4_c0",
              "autoFill": "equipo.row2.nombre"
            },
            {
              "id": "t2_r4_c1",
              "widthPct": 20.86,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "",
              "kind": "input",
              "fieldKey": "t2_r4_c1",
              "autoFill": "equipo.row2.especialidad"
            },
            {
              "id": "t2_r4_c2",
              "widthPct": 29.32,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "",
              "kind": "input",
              "fieldKey": "t2_r4_c2",
              "autoFill": "equipo.row2.contacto"
            },
            {
              "id": "t2_r4_c3",
              "widthPct": 13.96,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "",
              "kind": "input",
              "fieldKey": "t2_r4_c3",
              "autoFill": "equipo.row2.registro"
            }
          ],
          [
            {
              "id": "t2_r5_c0",
              "widthPct": 35.85,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "",
              "kind": "input",
              "fieldKey": "t2_r5_c0",
              "autoFill": "equipo.row3.nombre"
            },
            {
              "id": "t2_r5_c1",
              "widthPct": 20.86,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "",
              "kind": "input",
              "fieldKey": "t2_r5_c1",
              "autoFill": "equipo.row3.especialidad"
            },
            {
              "id": "t2_r5_c2",
              "widthPct": 29.32,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "",
              "kind": "input",
              "fieldKey": "t2_r5_c2",
              "autoFill": "equipo.row3.contacto"
            },
            {
              "id": "t2_r5_c3",
              "widthPct": 13.96,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "",
              "kind": "input",
              "fieldKey": "t2_r5_c3",
              "autoFill": "equipo.row3.registro"
            }
          ],
          [
            {
              "id": "t2_r6_c0",
              "widthPct": 35.85,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "",
              "kind": "input",
              "fieldKey": "t2_r6_c0",
              "autoFill": "equipo.row4.nombre"
            },
            {
              "id": "t2_r6_c1",
              "widthPct": 20.86,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "",
              "kind": "input",
              "fieldKey": "t2_r6_c1",
              "autoFill": "equipo.row4.especialidad"
            },
            {
              "id": "t2_r6_c2",
              "widthPct": 29.32,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "",
              "kind": "input",
              "fieldKey": "t2_r6_c2",
              "autoFill": "equipo.row4.contacto"
            },
            {
              "id": "t2_r6_c3",
              "widthPct": 13.96,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "",
              "kind": "input",
              "fieldKey": "t2_r6_c3",
              "autoFill": "equipo.row4.registro"
            }
          ]
        ]
      },
      {
        "tableIndex": 3,
        "rows": [
          [
            {
              "id": "t3_r0_c0",
              "widthPct": 100.0,
              "rowSpan": 1,
              "vMerge": null,
              "fill": "D6E3BC",
              "bold": true,
              "align": "left",
              "text": "2. SÍNTESIS DE LA REEVALUACIÓN DE NEE",
              "kind": "banner"
            }
          ],
          [
            {
              "id": "t3_r1_c0",
              "widthPct": 100.0,
              "rowSpan": 1,
              "vMerge": null,
              "fill": "EAF1DD",
              "bold": true,
              "align": "left",
              "text": "DIAGNÓSTICO:  Indique el diagnóstico del déficit asociado a NEE, actualmente  vigente para el/la estudiante y en base al cual el establecimiento educacional recibe la subvención de educación especial",
              "kind": "prompt_input",
              "fieldKey": "t3_r1_c0",
              "multiline": true
            }
          ],
          [
            {
              "id": "t3_r2_c0",
              "widthPct": 27.88,
              "rowSpan": 2,
              "vMerge": "restart",
              "fill": null,
              "bold": true,
              "align": "left",
              "text": "☐  Discapacidad Intelectual",
              "kind": "checkbox_only",
              "checkboxes": [
                {
                  "key": "t3_r2_c0_cb0",
                  "label": "Discapacidad Intelectual",
                  "defaultChecked": true
                }
              ]
            },
            {
              "id": "t3_r2_c1",
              "widthPct": 38.92,
              "rowSpan": 2,
              "vMerge": "restart",
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "En Grado: ☐ Leve\n☐ Moderado\n☐ Grave\n☐ Profundo",
              "kind": "checkbox_only",
              "checkboxes": [
                {
                  "key": "t3_r2_c1_cb0",
                  "label": "Leve"
                },
                {
                  "key": "t3_r2_c1_cb1",
                  "label": "Moderado"
                },
                {
                  "key": "t3_r2_c1_cb2",
                  "label": "Grave"
                },
                {
                  "key": "t3_r2_c1_cb3",
                  "label": "Profundo"
                }
              ]
            },
            {
              "id": "t3_r2_c2",
              "widthPct": 26.41,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "center",
              "text": "Fecha emisión diagnóstico ingreso",
              "kind": "label"
            },
            {
              "id": "t3_r2_c3",
              "widthPct": 6.8,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "center",
              "text": "",
              "kind": "input",
              "fieldKey": "t3_r2_c3",
              "autoFill": "expediente.fechaEmisionDiagnostico",
              "placeholder": "Fecha emisión diagnóstico ingreso"
            }
          ],
          [
            {
              "id": "t3_r3_c0",
              "widthPct": 27.88,
              "rowSpan": 1,
              "vMerge": "continue",
              "fill": null,
              "bold": true,
              "align": "left",
              "text": "",
              "kind": "label"
            },
            {
              "id": "t3_r3_c1",
              "widthPct": 38.92,
              "rowSpan": 1,
              "vMerge": "continue",
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "",
              "kind": "label"
            },
            {
              "id": "t3_r3_c2",
              "widthPct": 26.41,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "center",
              "text": "Fecha reevaluación actual",
              "kind": "label"
            },
            {
              "id": "t3_r3_c3",
              "widthPct": 6.8,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "center",
              "text": "",
              "kind": "input",
              "fieldKey": "t3_r3_c3",
              "placeholder": "Fecha reevaluación actual"
            }
          ],
          [
            {
              "id": "t3_r4_c0",
              "widthPct": 66.66,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "Registre nuevas evaluaciones o reevaluaciones realizadas: psicológica, médica, psicopedagógica, etc. ( adjunte evidencias correspondientes)",
              "kind": "prompt_input",
              "fieldKey": "t3_r4_c0",
              "multiline": true
            },
            {
              "id": "t3_r4_c1",
              "widthPct": 23.77,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "center",
              "text": "¿Existen cambios al diagnostico de ingreso actualmente vigente?",
              "kind": "label"
            },
            {
              "id": "t3_r4_c2",
              "widthPct": 4.17,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "center",
              "text": "☐\nSI",
              "kind": "checkbox_only",
              "checkboxes": [
                {
                  "key": "t3_r4_c2_cb0",
                  "label": "SI"
                }
              ]
            },
            {
              "id": "t3_r4_c3",
              "widthPct": 5.4,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "center",
              "text": "☐\nNO",
              "kind": "checkbox_only",
              "checkboxes": [
                {
                  "key": "t3_r4_c3_cb0",
                  "label": "NO"
                }
              ]
            }
          ],
          [
            {
              "id": "t3_r5_c0",
              "widthPct": 47.34,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "Indique modificaciones o nuevo diagnóstico:",
              "kind": "prompt_input",
              "fieldKey": "t3_r5_c0",
              "multiline": true
            },
            {
              "id": "t3_r5_c1",
              "widthPct": 52.66,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "Profesional(es) que emite el nuevo diagnostico o sus modificaciones (especificar especialidad)",
              "kind": "prompt_input",
              "fieldKey": "t3_r5_c1",
              "multiline": true
            }
          ],
          [
            {
              "id": "t3_r6_c0",
              "widthPct": 100.0,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "Señale algún aspecto importante de enfatizar respecto del cambio en el diagnóstico en relación a  los progresos, avances y apoyos entregados.",
              "kind": "prompt_input",
              "fieldKey": "t3_r6_c0",
              "multiline": true
            }
          ],
          [
            {
              "id": "t3_r7_c0",
              "widthPct": 100.0,
              "rowSpan": 1,
              "vMerge": null,
              "fill": "C2D69B",
              "bold": true,
              "align": "left",
              "text": "AVANCES EDUCATIVOS",
              "kind": "banner"
            }
          ],
          [
            {
              "id": "t3_r8_c0",
              "widthPct": 100.0,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": true,
              "align": "left",
              "text": "Describa los  principales progresos del estudiante en su proceso educativo y en la evolución de sus NEE.",
              "kind": "prompt_input",
              "fieldKey": "t3_r8_c0",
              "multiline": true
            }
          ],
          [
            {
              "id": "t3_r9_c0",
              "widthPct": 100.0,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": true,
              "align": "left",
              "text": "Resuma las principales áreas en las que el/la estudiante requiere continuar con apoyos especializados para progresar en su aprendizaje y participación.",
              "kind": "prompt_input",
              "fieldKey": "t3_r9_c0",
              "multiline": true
            }
          ]
        ]
      },
      {
        "tableIndex": 4,
        "rows": [
          [
            {
              "id": "t4_r0_c0",
              "widthPct": 80.7,
              "rowSpan": 1,
              "vMerge": null,
              "fill": "C2D69B",
              "bold": true,
              "align": "left",
              "text": "3. DOCUMENTOS (EVIDENCIAS)  DEL PROCESO DE REEVALUACIÓN QUE SE ADJUNTAN A ESTE FORMULARIO:",
              "kind": "banner"
            },
            {
              "id": "t4_r0_c1",
              "widthPct": 19.3,
              "rowSpan": 1,
              "vMerge": null,
              "fill": "EAF1DD",
              "bold": true,
              "align": "left",
              "text": "N° documentos",
              "kind": "label"
            }
          ],
          [
            {
              "id": "t4_r1_c0",
              "widthPct": 100.0,
              "rowSpan": 1,
              "vMerge": null,
              "fill": "F2F2F2",
              "bold": true,
              "align": "left",
              "text": "Informes/ Certificados/ Evaluaciones:\n☐ Anamnesis  ☐ Entrevista a la familia  ☐ Pauta de Observación  ☐  Protocolos de evaluación  ☐ Evaluación de aprendizaje\n☐ Escolar  ☐ Social  ☐ Psicológica  ☐ Fonoaudiológica  ☐ Pedagógica  ☐ Psicopedagógica\n☐ Examen general de salud  ☐ Examen especializado de salud (señale cuál)  ☐ Otro(s) (especificar):",
              "kind": "prompt_checkbox",
              "checkboxes": [
                {
                  "key": "t4_r1_c0_cb0",
                  "label": "Anamnesis"
                },
                {
                  "key": "t4_r1_c0_cb1",
                  "label": "Entrevista a la familia"
                },
                {
                  "key": "t4_r1_c0_cb2",
                  "label": "Pauta de Observación"
                },
                {
                  "key": "t4_r1_c0_cb3",
                  "label": "Protocolos de evaluación"
                },
                {
                  "key": "t4_r1_c0_cb4",
                  "label": "Evaluación de aprendizaje"
                },
                {
                  "key": "t4_r1_c0_cb5",
                  "label": "Escolar"
                },
                {
                  "key": "t4_r1_c0_cb6",
                  "label": "Social"
                },
                {
                  "key": "t4_r1_c0_cb7",
                  "label": "Psicológica"
                },
                {
                  "key": "t4_r1_c0_cb8",
                  "label": "Fonoaudiológica"
                },
                {
                  "key": "t4_r1_c0_cb9",
                  "label": "Pedagógica"
                },
                {
                  "key": "t4_r1_c0_cb10",
                  "label": "Psicopedagógica"
                },
                {
                  "key": "t4_r1_c0_cb11",
                  "label": "Examen general de salud"
                },
                {
                  "key": "t4_r1_c0_cb12",
                  "label": "Examen especializado de salud (señale cuál)"
                },
                {
                  "key": "t4_r1_c0_cb13",
                  "label": "Otro(s) (especificar):"
                }
              ],
              "fieldKey": "t4_r1_c0_txt",
              "placeholder": "Especificar..."
            }
          ],
          [
            {
              "id": "t4_r2_c0",
              "widthPct": 100.0,
              "rowSpan": 1,
              "vMerge": null,
              "fill": "F2F2F2",
              "bold": true,
              "align": "left",
              "text": "",
              "kind": "input",
              "fieldKey": "t4_r2_c0",
              "placeholder": "Escriba aquí su respuesta...",
              "multiline": true
            }
          ],
          [
            {
              "id": "t4_r3_c0",
              "widthPct": 100.0,
              "rowSpan": 1,
              "vMerge": null,
              "fill": "9BBB59",
              "bold": true,
              "align": "left",
              "text": "",
              "kind": "input",
              "fieldKey": "t4_r3_c0",
              "placeholder": "Escriba aquí su respuesta...",
              "multiline": true
            }
          ]
        ]
      },
      {
        "tableIndex": 5,
        "rows": [
          [
            {
              "id": "t5_r0_c0",
              "widthPct": 79.01,
              "rowSpan": 1,
              "vMerge": null,
              "fill": "9BBB59",
              "bold": true,
              "align": "left",
              "text": "II  REEVALUACIÓN PSICOEDUCATIVA Y ESPECIALIZADA",
              "kind": "banner"
            },
            {
              "id": "t5_r0_c1",
              "widthPct": 20.99,
              "rowSpan": 1,
              "vMerge": null,
              "fill": "C2D69B",
              "bold": true,
              "align": "left",
              "text": "RUN estudiante:",
              "kind": "banner",
              "fieldKey": "t5_r0_c1_run",
              "autoFill": "estudiante.rut"
            }
          ]
        ]
      },
      {
        "tableIndex": 6,
        "rows": [
          [
            {
              "id": "t6_r0_c0",
              "widthPct": 100.0,
              "rowSpan": 1,
              "vMerge": null,
              "fill": "C2D69B",
              "bold": true,
              "align": "left",
              "text": "AVANCES DEL/LA ESTUDIANTE  EN EL CONTEXTO ESCOLAR",
              "kind": "banner"
            }
          ],
          [
            {
              "id": "t6_r1_c0",
              "widthPct": 100.0,
              "rowSpan": 1,
              "vMerge": null,
              "fill": "EAF1DD",
              "bold": true,
              "align": "left",
              "text": "Describa brevemente la evolución observada en su desempeño  y participación en el currículo",
              "kind": "prompt_input",
              "fieldKey": "t6_r1_c0",
              "multiline": true
            }
          ],
          [
            {
              "id": "t6_r2_c0",
              "widthPct": 100.0,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "Describa los principales aprendizajes curriculares y de desarrollo logrados por el/la estudiante en el período evaluado.",
              "kind": "label"
            }
          ],
          [
            {
              "id": "t6_r3_c0",
              "widthPct": 100.0,
              "rowSpan": 1,
              "vMerge": null,
              "fill": "EAF1DD",
              "bold": false,
              "align": "left",
              "text": "",
              "kind": "input",
              "fieldKey": "t6_r3_c0",
              "placeholder": "Describa aprendizajes no logrados y principales áreas en las que se requiere mantener apoyos especializados.",
              "multiline": true
            }
          ],
          [
            {
              "id": "t6_r4_c0",
              "widthPct": 100.0,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "Describa aprendizajes no logrados y principales áreas en las que se requiere mantener apoyos especializados.",
              "kind": "prompt_input",
              "fieldKey": "t6_r4_c0",
              "multiline": true
            }
          ],
          [
            {
              "id": "t6_r5_c0",
              "widthPct": 100.0,
              "rowSpan": 1,
              "vMerge": null,
              "fill": "EAF1DD",
              "bold": false,
              "align": "left",
              "text": "Describa brevemente los progresos en sus habilidades para aprender y para participar en la sala de clases, y en otros espacios",
              "kind": "label"
            }
          ],
          [
            {
              "id": "t6_r6_c0",
              "widthPct": 100.0,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "",
              "kind": "input",
              "fieldKey": "t6_r6_c0",
              "autoFill": "estudiante.cursoActual",
              "placeholder": "Señale aspectos destacados implementados durante el período respecto del curso y del establecimiento para la disminución de barreras, tales como: planificación diversificada,  estrategias de trabajo y de evaluación adaptadas, trabajo con pares, entre otras.",
              "multiline": true
            }
          ],
          [
            {
              "id": "t6_r7_c0",
              "widthPct": 100.0,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "Señale aspectos destacados implementados durante el período respecto del curso y del establecimiento para la disminución de barreras, tales como: planificación diversificada,  estrategias de trabajo y de evaluación adaptadas, trabajo con pares, entre otras.",
              "kind": "label"
            }
          ],
          [
            {
              "id": "t6_r8_c0",
              "widthPct": 100.0,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "",
              "kind": "input",
              "fieldKey": "t6_r8_c0",
              "placeholder": "Escriba aquí su respuesta...",
              "multiline": true
            }
          ]
        ]
      },
      {
        "tableIndex": 7,
        "rows": [
          [
            {
              "id": "t7_r0_c0",
              "widthPct": 100.0,
              "rowSpan": 1,
              "vMerge": null,
              "fill": "C2D69B",
              "bold": true,
              "align": "left",
              "text": "AVANCES EN EL CONTEXTO FAMILIAR Y SOCIAL",
              "kind": "banner"
            }
          ],
          [
            {
              "id": "t7_r1_c0",
              "widthPct": 100.0,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "Describa aquellos aspectos destacados respecto a la participación de la familia en los progresos del estudiante",
              "kind": "label"
            }
          ],
          [
            {
              "id": "t7_r2_c0",
              "widthPct": 100.0,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "",
              "kind": "input",
              "fieldKey": "t7_r2_c0",
              "placeholder": "Señale aquellos aspectos en el apoyo a la familia a los cuales dar énfasis en el próximo período",
              "multiline": true
            }
          ],
          [
            {
              "id": "t7_r3_c0",
              "widthPct": 100.0,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "Señale aquellos aspectos en el apoyo a la familia a los cuales dar énfasis en el próximo período",
              "kind": "label"
            }
          ],
          [
            {
              "id": "t7_r4_c0",
              "widthPct": 100.0,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "",
              "kind": "input",
              "fieldKey": "t7_r4_c0",
              "placeholder": "Escriba aquí su respuesta...",
              "multiline": true
            }
          ]
        ]
      },
      {
        "tableIndex": 8,
        "rows": [
          [
            {
              "id": "t8_r0_c0",
              "widthPct": 100.0,
              "rowSpan": 1,
              "vMerge": null,
              "fill": "C2D69B",
              "bold": true,
              "align": "left",
              "text": "AVANCES ESPECÍFICOS",
              "kind": "banner"
            }
          ],
          [
            {
              "id": "t8_r1_c0",
              "widthPct": 100.0,
              "rowSpan": 1,
              "vMerge": null,
              "fill": "EAF1DD",
              "bold": true,
              "align": "left",
              "text": "Describa cambios más relevantes en el aprendizaje y desempeño personal y social en diferentes contextos (escolar, familiar, social, laboral cuando corresponda). Especifique principales logros en su conducta adaptativa actual (habilidades conceptuales, sociales, prácticas).",
              "kind": "label"
            }
          ],
          [
            {
              "id": "t8_r2_c0",
              "widthPct": 100.0,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "",
              "kind": "input",
              "fieldKey": "t8_r2_c0",
              "placeholder": "Señale aquellos aspectos a los cuales es necesario dar énfasis durante el próximo periodo académico (habilidades conceptuales, sociales, prácticas).",
              "multiline": true
            }
          ],
          [
            {
              "id": "t8_r3_c0",
              "widthPct": 100.0,
              "rowSpan": 1,
              "vMerge": null,
              "fill": "EAF1DD",
              "bold": false,
              "align": "left",
              "text": "Señale aquellos aspectos a los cuales es necesario dar énfasis durante el próximo periodo académico (habilidades conceptuales, sociales, prácticas).",
              "kind": "label"
            }
          ],
          [
            {
              "id": "t8_r4_c0",
              "widthPct": 100.0,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "",
              "kind": "input",
              "fieldKey": "t8_r4_c0",
              "placeholder": "OBSERVACIONES:",
              "multiline": true
            }
          ],
          [
            {
              "id": "t8_r5_c0",
              "widthPct": 100.0,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "OBSERVACIONES:",
              "kind": "label"
            }
          ]
        ]
      },
      {
        "tableIndex": 9,
        "rows": [
          [
            {
              "id": "t9_r0_c0",
              "widthPct": 78.88,
              "rowSpan": 1,
              "vMerge": null,
              "fill": "9BBB59",
              "bold": true,
              "align": "left",
              "text": "III  EVALUACIÓN DE LOS APOYOS",
              "kind": "banner"
            },
            {
              "id": "t9_r0_c1",
              "widthPct": 21.12,
              "rowSpan": 1,
              "vMerge": null,
              "fill": "C2D69B",
              "bold": true,
              "align": "left",
              "text": "RUN estudiante:",
              "kind": "banner",
              "fieldKey": "t9_r0_c1_run",
              "autoFill": "estudiante.rut"
            }
          ],
          [
            {
              "id": "t9_r1_c0",
              "widthPct": 100.0,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": true,
              "align": "left",
              "text": "Señale áreas y ámbitos generales en los que el/la estudiante requirió  apoyos especializados:",
              "kind": "prompt_input",
              "fieldKey": "t9_r1_c0",
              "multiline": true
            }
          ],
          [
            {
              "id": "t9_r2_c0",
              "widthPct": 29.58,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": true,
              "align": "left",
              "text": "☐ Comunicación\n☐ Autocuidado\n☐ Actividades de la vida doméstica\n☐ Habilidades sociales\n☐ Habilidades académicas funcionales",
              "kind": "checkbox_only",
              "checkboxes": [
                {
                  "key": "t9_r2_c0_cb0",
                  "label": "Comunicación"
                },
                {
                  "key": "t9_r2_c0_cb1",
                  "label": "Autocuidado"
                },
                {
                  "key": "t9_r2_c0_cb2",
                  "label": "Actividades de la vida doméstica"
                },
                {
                  "key": "t9_r2_c0_cb3",
                  "label": "Habilidades sociales"
                },
                {
                  "key": "t9_r2_c0_cb4",
                  "label": "Habilidades académicas funcionales"
                }
              ]
            },
            {
              "id": "t9_r2_c1",
              "widthPct": 26.76,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": true,
              "align": "left",
              "text": "☐ Uso de la comunidad\n☐ Autodirección\n☐ Cuidado de su salud y seguridad\n☐ Actividades de ocio y recreación\n☐ Trabajo",
              "kind": "checkbox_only",
              "checkboxes": [
                {
                  "key": "t9_r2_c1_cb0",
                  "label": "Uso de la comunidad"
                },
                {
                  "key": "t9_r2_c1_cb1",
                  "label": "Autodirección"
                },
                {
                  "key": "t9_r2_c1_cb2",
                  "label": "Cuidado de su salud y seguridad"
                },
                {
                  "key": "t9_r2_c1_cb3",
                  "label": "Actividades de ocio y recreación"
                },
                {
                  "key": "t9_r2_c1_cb4",
                  "label": "Trabajo"
                }
              ]
            },
            {
              "id": "t9_r2_c2",
              "widthPct": 43.66,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": true,
              "align": "left",
              "text": "☐ Curricular general\n☐ Asignaturas específicas\n☐ Afectivo social\n☐ otro(s) (especifíque)",
              "kind": "checkbox_only",
              "checkboxes": [
                {
                  "key": "t9_r2_c2_cb0",
                  "label": "Curricular general"
                },
                {
                  "key": "t9_r2_c2_cb1",
                  "label": "Asignaturas específicas"
                },
                {
                  "key": "t9_r2_c2_cb2",
                  "label": "Afectivo social"
                },
                {
                  "key": "t9_r2_c2_cb3",
                  "label": "otro(s) (especifíque)"
                }
              ]
            }
          ],
          [
            {
              "id": "t9_r3_c0",
              "widthPct": 100.0,
              "rowSpan": 1,
              "vMerge": null,
              "fill": "D6E3BC",
              "bold": true,
              "align": "left",
              "text": "",
              "kind": "input",
              "fieldKey": "t9_r3_c0",
              "placeholder": "APOYO ESPECÍFICO",
              "multiline": true
            }
          ],
          [
            {
              "id": "t9_r4_c0",
              "widthPct": 22.54,
              "rowSpan": 2,
              "vMerge": "restart",
              "fill": "EAF1DD",
              "bold": true,
              "align": "center",
              "text": "APOYO ESPECÍFICO",
              "kind": "label"
            },
            {
              "id": "t9_r4_c1",
              "widthPct": 30.98,
              "rowSpan": 2,
              "vMerge": "restart",
              "fill": "EAF1DD",
              "bold": true,
              "align": "center",
              "text": "EFECTIVIDAD",
              "kind": "label"
            },
            {
              "id": "t9_r4_c2",
              "widthPct": 12.68,
              "rowSpan": 1,
              "vMerge": null,
              "fill": "EAF1DD",
              "bold": true,
              "align": "center",
              "text": "CONTINUIDAD",
              "kind": "label"
            },
            {
              "id": "t9_r4_c3",
              "widthPct": 33.8,
              "rowSpan": 2,
              "vMerge": "restart",
              "fill": "EAF1DD",
              "bold": true,
              "align": "center",
              "text": "OBSERVACIONES\n(señale intensidad de apoyos, modificaciones u otros)",
              "kind": "prompt_input",
              "fieldKey": "t9_r4_c3",
              "multiline": true
            }
          ],
          [
            {
              "id": "t9_r5_c0",
              "widthPct": 22.54,
              "rowSpan": 1,
              "vMerge": "continue",
              "fill": null,
              "bold": true,
              "align": "left",
              "text": "",
              "kind": "label"
            },
            {
              "id": "t9_r5_c1",
              "widthPct": 30.98,
              "rowSpan": 1,
              "vMerge": "continue",
              "fill": null,
              "bold": true,
              "align": "left",
              "text": "",
              "kind": "label"
            },
            {
              "id": "t9_r5_c2",
              "widthPct": 5.63,
              "rowSpan": 1,
              "vMerge": null,
              "fill": "EAF1DD",
              "bold": true,
              "align": "center",
              "text": "SI",
              "kind": "label"
            },
            {
              "id": "t9_r5_c3",
              "widthPct": 7.04,
              "rowSpan": 1,
              "vMerge": null,
              "fill": "EAF1DD",
              "bold": true,
              "align": "center",
              "text": "NO",
              "kind": "label"
            },
            {
              "id": "t9_r5_c4",
              "widthPct": 33.8,
              "rowSpan": 1,
              "vMerge": "continue",
              "fill": null,
              "bold": true,
              "align": "left",
              "text": "",
              "kind": "label"
            }
          ],
          [
            {
              "id": "t9_r6_c0",
              "widthPct": 22.54,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": true,
              "align": "left",
              "text": "PERSONAL",
              "kind": "label"
            },
            {
              "id": "t9_r6_c1",
              "widthPct": 30.98,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "",
              "kind": "input",
              "fieldKey": "t9_r6_c1",
              "placeholder": "PERSONAL"
            },
            {
              "id": "t9_r6_c2",
              "widthPct": 5.63,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": true,
              "align": "center",
              "text": "☐",
              "kind": "checkbox_only",
              "checkboxes": [
                {
                  "key": "t9_r6_c2_cb0",
                  "label": ""
                }
              ]
            },
            {
              "id": "t9_r6_c3",
              "widthPct": 7.04,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": true,
              "align": "center",
              "text": "☐",
              "kind": "checkbox_only",
              "checkboxes": [
                {
                  "key": "t9_r6_c3_cb0",
                  "label": ""
                }
              ]
            },
            {
              "id": "t9_r6_c4",
              "widthPct": 33.8,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "",
              "kind": "input",
              "fieldKey": "t9_r6_c4"
            }
          ],
          [
            {
              "id": "t9_r7_c0",
              "widthPct": 22.54,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": true,
              "align": "left",
              "text": "CURRICULAR",
              "kind": "label"
            },
            {
              "id": "t9_r7_c1",
              "widthPct": 30.98,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "",
              "kind": "input",
              "fieldKey": "t9_r7_c1",
              "placeholder": "CURRICULAR"
            },
            {
              "id": "t9_r7_c2",
              "widthPct": 5.63,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": true,
              "align": "center",
              "text": "☐",
              "kind": "checkbox_only",
              "checkboxes": [
                {
                  "key": "t9_r7_c2_cb0",
                  "label": ""
                }
              ]
            },
            {
              "id": "t9_r7_c3",
              "widthPct": 7.04,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": true,
              "align": "center",
              "text": "☐",
              "kind": "checkbox_only",
              "checkboxes": [
                {
                  "key": "t9_r7_c3_cb0",
                  "label": ""
                }
              ]
            },
            {
              "id": "t9_r7_c4",
              "widthPct": 33.8,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "",
              "kind": "input",
              "fieldKey": "t9_r7_c4"
            }
          ],
          [
            {
              "id": "t9_r8_c0",
              "widthPct": 22.54,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": true,
              "align": "left",
              "text": "MEDIOS Y RECURSOS MATERIALES",
              "kind": "label"
            },
            {
              "id": "t9_r8_c1",
              "widthPct": 30.98,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "",
              "kind": "input",
              "fieldKey": "t9_r8_c1",
              "autoFill": "estudiante.cursoActual",
              "placeholder": "MEDIOS Y RECURSOS MATERIALES"
            },
            {
              "id": "t9_r8_c2",
              "widthPct": 5.63,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": true,
              "align": "center",
              "text": "☐",
              "kind": "checkbox_only",
              "checkboxes": [
                {
                  "key": "t9_r8_c2_cb0",
                  "label": ""
                }
              ]
            },
            {
              "id": "t9_r8_c3",
              "widthPct": 7.04,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": true,
              "align": "center",
              "text": "☐",
              "kind": "checkbox_only",
              "checkboxes": [
                {
                  "key": "t9_r8_c3_cb0",
                  "label": ""
                }
              ]
            },
            {
              "id": "t9_r8_c4",
              "widthPct": 33.8,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "",
              "kind": "input",
              "fieldKey": "t9_r8_c4"
            }
          ],
          [
            {
              "id": "t9_r9_c0",
              "widthPct": 22.54,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": true,
              "align": "left",
              "text": "ORGANIZATIVO",
              "kind": "label"
            },
            {
              "id": "t9_r9_c1",
              "widthPct": 30.98,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "",
              "kind": "input",
              "fieldKey": "t9_r9_c1",
              "placeholder": "ORGANIZATIVO"
            },
            {
              "id": "t9_r9_c2",
              "widthPct": 5.63,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": true,
              "align": "center",
              "text": "☐",
              "kind": "checkbox_only",
              "checkboxes": [
                {
                  "key": "t9_r9_c2_cb0",
                  "label": ""
                }
              ]
            },
            {
              "id": "t9_r9_c3",
              "widthPct": 7.04,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": true,
              "align": "center",
              "text": "☐",
              "kind": "checkbox_only",
              "checkboxes": [
                {
                  "key": "t9_r9_c3_cb0",
                  "label": ""
                }
              ]
            },
            {
              "id": "t9_r9_c4",
              "widthPct": 33.8,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "",
              "kind": "input",
              "fieldKey": "t9_r9_c4"
            }
          ],
          [
            {
              "id": "t9_r10_c0",
              "widthPct": 22.54,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": true,
              "align": "left",
              "text": "FAMILIAR",
              "kind": "label"
            },
            {
              "id": "t9_r10_c1",
              "widthPct": 30.98,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "",
              "kind": "input",
              "fieldKey": "t9_r10_c1",
              "placeholder": "FAMILIAR"
            },
            {
              "id": "t9_r10_c2",
              "widthPct": 5.63,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": true,
              "align": "center",
              "text": "☐",
              "kind": "checkbox_only",
              "checkboxes": [
                {
                  "key": "t9_r10_c2_cb0",
                  "label": ""
                }
              ]
            },
            {
              "id": "t9_r10_c3",
              "widthPct": 7.04,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": true,
              "align": "center",
              "text": "☐",
              "kind": "checkbox_only",
              "checkboxes": [
                {
                  "key": "t9_r10_c3_cb0",
                  "label": ""
                }
              ]
            },
            {
              "id": "t9_r10_c4",
              "widthPct": 33.8,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "",
              "kind": "input",
              "fieldKey": "t9_r10_c4"
            }
          ],
          [
            {
              "id": "t9_r11_c0",
              "widthPct": 22.54,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": true,
              "align": "left",
              "text": "SOCIAL",
              "kind": "label"
            },
            {
              "id": "t9_r11_c1",
              "widthPct": 30.98,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "",
              "kind": "input",
              "fieldKey": "t9_r11_c1",
              "placeholder": "SOCIAL"
            },
            {
              "id": "t9_r11_c2",
              "widthPct": 5.63,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": true,
              "align": "center",
              "text": "☐",
              "kind": "checkbox_only",
              "checkboxes": [
                {
                  "key": "t9_r11_c2_cb0",
                  "label": ""
                }
              ]
            },
            {
              "id": "t9_r11_c3",
              "widthPct": 7.04,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": true,
              "align": "center",
              "text": "☐",
              "kind": "checkbox_only",
              "checkboxes": [
                {
                  "key": "t9_r11_c3_cb0",
                  "label": ""
                }
              ]
            },
            {
              "id": "t9_r11_c4",
              "widthPct": 33.8,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "",
              "kind": "input",
              "fieldKey": "t9_r11_c4"
            }
          ],
          [
            {
              "id": "t9_r12_c0",
              "widthPct": 22.54,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": true,
              "align": "left",
              "text": "OTROS APOYOS\n(Señale cuál(es):",
              "kind": "prompt_input",
              "fieldKey": "t9_r12_c0_otro",
              "placeholder": "Indique cuál..."
            },
            {
              "id": "t9_r12_c1",
              "widthPct": 30.98,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "",
              "kind": "input",
              "fieldKey": "t9_r12_c1",
              "placeholder": "OTROS APOYOS\n(Señale cuál(es):"
            },
            {
              "id": "t9_r12_c2",
              "widthPct": 5.63,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": true,
              "align": "center",
              "text": "☐",
              "kind": "checkbox_only",
              "checkboxes": [
                {
                  "key": "t9_r12_c2_cb0",
                  "label": ""
                }
              ]
            },
            {
              "id": "t9_r12_c3",
              "widthPct": 7.04,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": true,
              "align": "center",
              "text": "☐",
              "kind": "checkbox_only",
              "checkboxes": [
                {
                  "key": "t9_r12_c3_cb0",
                  "label": ""
                }
              ]
            },
            {
              "id": "t9_r12_c4",
              "widthPct": 33.8,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "",
              "kind": "input",
              "fieldKey": "t9_r12_c4"
            }
          ],
          [
            {
              "id": "t9_r13_c0",
              "widthPct": 100.0,
              "rowSpan": 1,
              "vMerge": null,
              "fill": "C2D69B",
              "bold": true,
              "align": "left",
              "text": "2. ESTRATEGIAS",
              "kind": "banner"
            }
          ],
          [
            {
              "id": "t9_r14_c0",
              "widthPct": 100.0,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": true,
              "align": "left",
              "text": "Describa brevemente las estrategias de trabajo utilizadas por el equipo de aula  y otros profesionales y personas de la comunidad escolar que han resultado efectivas para proporcionar los apoyos y ajustar la respuesta educativa a las NEE del  alumno o alumna.",
              "kind": "prompt_input",
              "fieldKey": "t9_r14_c0",
              "multiline": true
            }
          ],
          [
            {
              "id": "t9_r15_c0",
              "widthPct": 100.0,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": true,
              "align": "left",
              "text": "Describa brevemente la efectividad de las estrategias de apoyo implementadas hacia la familia y las recomendaciones para período escolar siguiente",
              "kind": "prompt_input",
              "fieldKey": "t9_r15_c0",
              "multiline": true
            }
          ],
          [
            {
              "id": "t9_r16_c0",
              "widthPct": 100.0,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": true,
              "align": "left",
              "text": "Señale y describa brevemente si el estudiante requiere nuevos apoyos para favorecer su aprendizaje y participación  en el contexto escolar.",
              "kind": "label"
            }
          ],
          [
            {
              "id": "t9_r17_c0",
              "widthPct": 100.0,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "",
              "kind": "input",
              "fieldKey": "t9_r17_c0",
              "placeholder": "COMENTARIOS, OBSERVACIONES Y SUGERENCIAS GENERALES PARA EL PRÓXIMO PERÍODO",
              "multiline": true
            }
          ],
          [
            {
              "id": "t9_r18_c0",
              "widthPct": 100.0,
              "rowSpan": 1,
              "vMerge": null,
              "fill": "D6E3BC",
              "bold": true,
              "align": "left",
              "text": "COMENTARIOS, OBSERVACIONES Y SUGERENCIAS GENERALES PARA EL PRÓXIMO PERÍODO",
              "kind": "prompt_input",
              "fieldKey": "t9_r18_c0",
              "multiline": true
            }
          ],
          [
            {
              "id": "t9_r19_c0",
              "widthPct": 100.0,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "",
              "kind": "input",
              "fieldKey": "t9_r19_c0",
              "placeholder": "Escriba aquí su respuesta...",
              "multiline": true
            }
          ],
          [
            {
              "id": "t9_r20_c0",
              "widthPct": 100.0,
              "rowSpan": 1,
              "vMerge": null,
              "fill": "D6E3BC",
              "bold": false,
              "align": "left",
              "text": "",
              "kind": "input",
              "fieldKey": "t9_r20_c0",
              "placeholder": "Escriba aquí su respuesta...",
              "multiline": true
            }
          ]
        ]
      }
    ]
  },
  "DISC_MOTORA": {
    "codigo": "DISC_MOTORA",
    "tipoNee": "NEEP",
    "nombreCorto": "Discapacidad Motora",
    "tituloOficial": "FORMULARIO ÚNICO DE REEVALUACIÓN – DISCAPACIDAD MOTORA",
    "subtituloNormativo": "Reevaluación Diagnóstica Integral de Necesidades Educativas Especiales. Decreto Supremo Nº 170/2009",
    "footerLegal": "LOS DATOS DE ESTE DOCUMENTO SON CONFIDENCIALES SU DIVULGACIÓN O USO INDEBIDO SERÁ PENADO POR LEY",
    "intro": [
      "La evaluación de la efectividad de la respuesta educativa implementada para el/la estudiante debe ser realizada colaborativamente por el equipo de profesionales. Este formulario debe considerar la información del progreso del alumno/a recogida en el proceso de REEVALUACIÓN."
    ],
    "palette": {
      "primary": "#9BBB59",
      "secondary": "#C2D69B",
      "tertiary": "#EAF1DD"
    },
    "tables": [
      {
        "tableIndex": 0,
        "rows": [
          [
            {
              "id": "t0_r0_c0",
              "widthPct": 100.0,
              "rowSpan": 1,
              "vMerge": null,
              "fill": "9BBB59",
              "bold": true,
              "align": "left",
              "text": "1. DATOS DE INDENTIFICACIÓN (Escriba con letra legible o marque con una equis (X) según corresponda)",
              "kind": "banner"
            }
          ],
          [
            {
              "id": "t0_r1_c0",
              "widthPct": 100.0,
              "rowSpan": 1,
              "vMerge": null,
              "fill": "C2D69B",
              "bold": true,
              "align": "left",
              "text": "DEL ESTUDIANTE",
              "kind": "banner"
            }
          ],
          [
            {
              "id": "t0_r2_c0",
              "widthPct": 73.87,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "",
              "kind": "input",
              "fieldKey": "t0_r2_c0",
              "autoFill": "estudiante.nombre",
              "placeholder": "Nombres y Apellidos",
              "multiline": true
            },
            {
              "id": "t0_r2_c1",
              "widthPct": 26.13,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "",
              "kind": "input",
              "fieldKey": "t0_r2_c1",
              "autoFill": "estudiante.rut",
              "placeholder": "RUN"
            }
          ],
          [
            {
              "id": "t0_r3_c0",
              "widthPct": 73.87,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "Nombres y Apellidos",
              "kind": "label"
            },
            {
              "id": "t0_r3_c1",
              "widthPct": 26.13,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "RUN",
              "kind": "label"
            }
          ],
          [
            {
              "id": "t0_r4_c0",
              "widthPct": 21.7,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "",
              "kind": "input",
              "fieldKey": "t0_r4_c0",
              "autoFill": "estudiante.fechaNacimiento",
              "placeholder": "Fecha nacimiento (dd/mm/aaaa)"
            },
            {
              "id": "t0_r4_c1",
              "widthPct": 17.85,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "",
              "kind": "input",
              "fieldKey": "t0_r4_c1",
              "autoFill": "estudiante.edad",
              "placeholder": "Edad (en años y meses)"
            },
            {
              "id": "t0_r4_c2",
              "widthPct": 39.84,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "Vía  de comunicación:",
              "kind": "prompt_input",
              "fieldKey": "t0_r4_c2"
            },
            {
              "id": "t0_r4_c3",
              "widthPct": 20.6,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "",
              "kind": "input",
              "fieldKey": "t0_r4_c3",
              "autoFill": "estudiante.cursoActual",
              "placeholder": "Curso / Nivel educativo"
            }
          ],
          [
            {
              "id": "t0_r5_c0",
              "widthPct": 21.7,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "Fecha nacimiento (dd/mm/aaaa)",
              "kind": "label"
            },
            {
              "id": "t0_r5_c1",
              "widthPct": 17.85,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "Edad (en años y meses)",
              "kind": "label"
            },
            {
              "id": "t0_r5_c2",
              "widthPct": 39.84,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "☐ Oral  ☐ lengua señas  ☐ otra",
              "kind": "checkbox_only",
              "checkboxes": [
                {
                  "key": "t0_r5_c2_cb0",
                  "label": "Oral"
                },
                {
                  "key": "t0_r5_c2_cb1",
                  "label": "lengua señas"
                },
                {
                  "key": "t0_r5_c2_cb2",
                  "label": "otra"
                }
              ]
            },
            {
              "id": "t0_r5_c3",
              "widthPct": 20.6,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "Curso / Nivel educativo",
              "kind": "label"
            }
          ],
          [
            {
              "id": "t0_r6_c0",
              "widthPct": 45.05,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "",
              "kind": "input",
              "fieldKey": "t0_r6_c0",
              "autoFill": "establecimiento.nombre",
              "placeholder": "Establecimiento Educacional al que asiste"
            },
            {
              "id": "t0_r6_c1",
              "widthPct": 12.37,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "",
              "kind": "input",
              "fieldKey": "t0_r6_c1",
              "autoFill": "establecimiento.rbd",
              "placeholder": "RBD"
            },
            {
              "id": "t0_r6_c2",
              "widthPct": 42.59,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "",
              "kind": "input",
              "fieldKey": "t0_r6_c2",
              "autoFill": "establecimiento.director",
              "placeholder": "Nombre Director"
            }
          ],
          [
            {
              "id": "t0_r7_c0",
              "widthPct": 45.05,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "Establecimiento Educacional al que asiste",
              "kind": "label"
            },
            {
              "id": "t0_r7_c1",
              "widthPct": 12.37,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "RBD",
              "kind": "label"
            },
            {
              "id": "t0_r7_c2",
              "widthPct": 42.59,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "Nombre Director",
              "kind": "label"
            }
          ]
        ]
      },
      {
        "tableIndex": 1,
        "rows": [
          [
            {
              "id": "t1_r0_c0",
              "widthPct": 100.0,
              "rowSpan": 1,
              "vMerge": null,
              "fill": "C2D69B",
              "bold": true,
              "align": "left",
              "text": "DE LOS PROFESIONALES",
              "kind": "banner"
            }
          ],
          [
            {
              "id": "t1_r1_c0",
              "widthPct": 100.0,
              "rowSpan": 1,
              "vMerge": null,
              "fill": "EAF1DD",
              "bold": true,
              "align": "left",
              "text": "Profesional responsable del proceso de REEVALUACIÓN integral del estudiante.",
              "kind": "prompt_input",
              "fieldKey": "t1_r1_c0",
              "multiline": true
            }
          ],
          [
            {
              "id": "t1_r2_c0",
              "widthPct": 73.9,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "",
              "kind": "input",
              "fieldKey": "t1_r2_c0",
              "autoFill": "profesional.nombre",
              "placeholder": "Nombres y Apellidos",
              "multiline": true
            },
            {
              "id": "t1_r2_c1",
              "widthPct": 26.1,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "",
              "kind": "input",
              "fieldKey": "t1_r2_c1",
              "autoFill": "profesional.rut",
              "placeholder": "RUN"
            }
          ],
          [
            {
              "id": "t1_r3_c0",
              "widthPct": 73.9,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "Nombres y Apellidos",
              "kind": "label"
            },
            {
              "id": "t1_r3_c1",
              "widthPct": 26.1,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "RUN",
              "kind": "label"
            }
          ],
          [
            {
              "id": "t1_r4_c0",
              "widthPct": 33.21,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "",
              "kind": "input",
              "fieldKey": "t1_r4_c0",
              "autoFill": "profesional.profesion",
              "placeholder": "Profesión/ Especialidad"
            },
            {
              "id": "t1_r4_c1",
              "widthPct": 36.57,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "",
              "kind": "input",
              "fieldKey": "t1_r4_c1",
              "autoFill": "profesional.cargo",
              "placeholder": "Cargo"
            },
            {
              "id": "t1_r4_c2",
              "widthPct": 30.22,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "",
              "kind": "input",
              "fieldKey": "t1_r4_c2",
              "autoFill": "profesional.telefono",
              "placeholder": "Fono contacto"
            }
          ],
          [
            {
              "id": "t1_r5_c0",
              "widthPct": 33.21,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "Profesión/ Especialidad",
              "kind": "label"
            },
            {
              "id": "t1_r5_c1",
              "widthPct": 36.57,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "Cargo",
              "kind": "label"
            },
            {
              "id": "t1_r5_c2",
              "widthPct": 30.22,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "Fono contacto",
              "kind": "label"
            }
          ],
          [
            {
              "id": "t1_r6_c0",
              "widthPct": 47.79,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "",
              "kind": "input",
              "fieldKey": "t1_r6_c0",
              "autoFill": "profesional.email",
              "placeholder": "E-mail contacto"
            },
            {
              "id": "t1_r6_c1",
              "widthPct": 25.72,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "",
              "kind": "input",
              "fieldKey": "t1_r6_c1",
              "autoFill": "profesional.firma",
              "placeholder": "Firma profesional"
            },
            {
              "id": "t1_r6_c2",
              "widthPct": 26.48,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "",
              "kind": "input",
              "fieldKey": "t1_r6_c2",
              "autoFill": "fechaHoy",
              "placeholder": "Fecha de registro de la información"
            }
          ],
          [
            {
              "id": "t1_r7_c0",
              "widthPct": 47.79,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "E-mail contacto",
              "kind": "label"
            },
            {
              "id": "t1_r7_c1",
              "widthPct": 25.72,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "Firma profesional",
              "kind": "label"
            },
            {
              "id": "t1_r7_c2",
              "widthPct": 26.48,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "Fecha de registro de la información",
              "kind": "label"
            }
          ]
        ]
      },
      {
        "tableIndex": 2,
        "rows": [
          [
            {
              "id": "t2_r0_c0",
              "widthPct": 100.0,
              "rowSpan": 1,
              "vMerge": null,
              "fill": "EAF1DD",
              "bold": true,
              "align": "left",
              "text": "Profesional/les que han participado en el proceso de entrega de apoyos al estudiante durante el período que se evalúa (profesores, profesionales asistentes de la educación, otros).",
              "kind": "label"
            }
          ],
          [
            {
              "id": "t2_r1_c0",
              "widthPct": 35.42,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "Profesionales (Nombre completo)",
              "kind": "label"
            },
            {
              "id": "t2_r1_c1",
              "widthPct": 20.61,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "Profesión/ Especialidad/ Cargo",
              "kind": "label"
            },
            {
              "id": "t2_r1_c2",
              "widthPct": 28.85,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "center",
              "text": "Fono/E-mail",
              "kind": "label"
            },
            {
              "id": "t2_r1_c3",
              "widthPct": 15.12,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "Registro profesional",
              "kind": "label"
            }
          ],
          [
            {
              "id": "t2_r2_c0",
              "widthPct": 35.42,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "",
              "kind": "input",
              "fieldKey": "t2_r2_c0",
              "autoFill": "equipo.row0.nombre",
              "placeholder": "Profesionales (Nombre completo)"
            },
            {
              "id": "t2_r2_c1",
              "widthPct": 20.61,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "",
              "kind": "input",
              "fieldKey": "t2_r2_c1",
              "autoFill": "equipo.row0.especialidad",
              "placeholder": "Profesión/ Especialidad/ Cargo"
            },
            {
              "id": "t2_r2_c2",
              "widthPct": 28.85,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "",
              "kind": "input",
              "fieldKey": "t2_r2_c2",
              "autoFill": "equipo.row0.contacto",
              "placeholder": "Fono/E-mail"
            },
            {
              "id": "t2_r2_c3",
              "widthPct": 15.12,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "",
              "kind": "input",
              "fieldKey": "t2_r2_c3",
              "autoFill": "equipo.row0.registro",
              "placeholder": "Registro profesional"
            }
          ],
          [
            {
              "id": "t2_r3_c0",
              "widthPct": 35.42,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "",
              "kind": "input",
              "fieldKey": "t2_r3_c0",
              "autoFill": "equipo.row1.nombre"
            },
            {
              "id": "t2_r3_c1",
              "widthPct": 20.61,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "",
              "kind": "input",
              "fieldKey": "t2_r3_c1",
              "autoFill": "equipo.row1.especialidad"
            },
            {
              "id": "t2_r3_c2",
              "widthPct": 28.85,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "",
              "kind": "input",
              "fieldKey": "t2_r3_c2",
              "autoFill": "equipo.row1.contacto"
            },
            {
              "id": "t2_r3_c3",
              "widthPct": 15.12,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "",
              "kind": "input",
              "fieldKey": "t2_r3_c3",
              "autoFill": "equipo.row1.registro"
            }
          ],
          [
            {
              "id": "t2_r4_c0",
              "widthPct": 35.42,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "",
              "kind": "input",
              "fieldKey": "t2_r4_c0",
              "autoFill": "equipo.row2.nombre"
            },
            {
              "id": "t2_r4_c1",
              "widthPct": 20.61,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "",
              "kind": "input",
              "fieldKey": "t2_r4_c1",
              "autoFill": "equipo.row2.especialidad"
            },
            {
              "id": "t2_r4_c2",
              "widthPct": 28.85,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "",
              "kind": "input",
              "fieldKey": "t2_r4_c2",
              "autoFill": "equipo.row2.contacto"
            },
            {
              "id": "t2_r4_c3",
              "widthPct": 15.12,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "",
              "kind": "input",
              "fieldKey": "t2_r4_c3",
              "autoFill": "equipo.row2.registro"
            }
          ],
          [
            {
              "id": "t2_r5_c0",
              "widthPct": 35.42,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "",
              "kind": "input",
              "fieldKey": "t2_r5_c0",
              "autoFill": "equipo.row3.nombre"
            },
            {
              "id": "t2_r5_c1",
              "widthPct": 20.61,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "",
              "kind": "input",
              "fieldKey": "t2_r5_c1",
              "autoFill": "equipo.row3.especialidad"
            },
            {
              "id": "t2_r5_c2",
              "widthPct": 28.85,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "",
              "kind": "input",
              "fieldKey": "t2_r5_c2",
              "autoFill": "equipo.row3.contacto"
            },
            {
              "id": "t2_r5_c3",
              "widthPct": 15.12,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "",
              "kind": "input",
              "fieldKey": "t2_r5_c3",
              "autoFill": "equipo.row3.registro"
            }
          ],
          [
            {
              "id": "t2_r6_c0",
              "widthPct": 35.42,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "",
              "kind": "input",
              "fieldKey": "t2_r6_c0",
              "autoFill": "equipo.row4.nombre"
            },
            {
              "id": "t2_r6_c1",
              "widthPct": 20.61,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "",
              "kind": "input",
              "fieldKey": "t2_r6_c1",
              "autoFill": "equipo.row4.especialidad"
            },
            {
              "id": "t2_r6_c2",
              "widthPct": 28.85,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "",
              "kind": "input",
              "fieldKey": "t2_r6_c2",
              "autoFill": "equipo.row4.contacto"
            },
            {
              "id": "t2_r6_c3",
              "widthPct": 15.12,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "",
              "kind": "input",
              "fieldKey": "t2_r6_c3",
              "autoFill": "equipo.row4.registro"
            }
          ]
        ]
      },
      {
        "tableIndex": 3,
        "rows": [
          [
            {
              "id": "t3_r0_c0",
              "widthPct": 100.0,
              "rowSpan": 1,
              "vMerge": null,
              "fill": "C2D69B",
              "bold": true,
              "align": "left",
              "text": "2-. SINTESIS DE LA REEVALUACIÓN DIAGNOSTICA",
              "kind": "banner"
            }
          ],
          [
            {
              "id": "t3_r1_c0",
              "widthPct": 100.0,
              "rowSpan": 1,
              "vMerge": null,
              "fill": "D6E3BC",
              "bold": true,
              "align": "left",
              "text": "DIAGNÓSTICO  este recuadro debe ser completado por un profesional competente, Art.16/Decreto Nº170, sin embargo debe contar con  el respaldo y la información de  un médico especialista.",
              "kind": "banner"
            }
          ],
          [
            {
              "id": "t3_r2_c0",
              "widthPct": 18.21,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": true,
              "align": "center",
              "text": "Diagnóstico de ingreso del estudiante",
              "kind": "label"
            },
            {
              "id": "t3_r2_c1",
              "widthPct": 81.79,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "center",
              "text": "",
              "kind": "input",
              "fieldKey": "t3_r2_c1",
              "placeholder": "Diagnóstico de ingreso del estudiante",
              "multiline": true
            }
          ],
          [
            {
              "id": "t3_r3_c0",
              "widthPct": 24.97,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "¿Existen cambios en el diagnostico inicial?",
              "kind": "label"
            },
            {
              "id": "t3_r3_c1",
              "widthPct": 4.53,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "☐\nsi",
              "kind": "checkbox_only",
              "checkboxes": [
                {
                  "key": "t3_r3_c1_cb0",
                  "label": "si"
                }
              ]
            },
            {
              "id": "t3_r3_c2",
              "widthPct": 4.53,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "☐\nno",
              "kind": "checkbox_only",
              "checkboxes": [
                {
                  "key": "t3_r3_c2_cb0",
                  "label": "no"
                }
              ]
            },
            {
              "id": "t3_r3_c3",
              "widthPct": 48.82,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "Indique modificaciones o un nuevo diagnostico:",
              "kind": "prompt_input",
              "fieldKey": "t3_r3_c3",
              "multiline": true
            },
            {
              "id": "t3_r3_c4",
              "widthPct": 17.15,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "center",
              "text": "Fecha emisión\nDiagnostico actual",
              "kind": "label"
            }
          ],
          [
            {
              "id": "t3_r4_c0",
              "widthPct": 100.0,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "Profesional (es) que emite (n) el nuevo diagnostico o sus modificaciones (especificar su (s)  especialidad (es):\nEs necesario adjuntar certificado (s) del (los) profesional (es) de la salud.",
              "kind": "prompt_input",
              "fieldKey": "t3_r4_c0",
              "multiline": true
            }
          ]
        ]
      },
      {
        "tableIndex": 4,
        "rows": [
          [
            {
              "id": "t4_r0_c0",
              "widthPct": 100.0,
              "rowSpan": 1,
              "vMerge": null,
              "fill": "EAF1DD",
              "bold": true,
              "align": "left",
              "text": "OBSERVACIONES",
              "kind": "label"
            }
          ],
          [
            {
              "id": "t4_r1_c0",
              "widthPct": 100.0,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "Señale algún aspecto importante de enfatizar respecto de los cambios en el diagnóstico y respecto a los progresos, avances y apoyos entregados.",
              "kind": "prompt_input",
              "fieldKey": "t4_r1_c0",
              "multiline": true
            }
          ]
        ]
      },
      {
        "tableIndex": 5,
        "rows": [
          [
            {
              "id": "t5_r0_c0",
              "widthPct": 100.0,
              "rowSpan": 1,
              "vMerge": null,
              "fill": "C2D69B",
              "bold": true,
              "align": "left",
              "text": "3. DOCUMENTOS (EVIDENCIAS) DEL PROCESO DE REEVALUACIÓN QUE SE ADJUNTAN A ESTE FORMULARIO",
              "kind": "banner"
            }
          ],
          [
            {
              "id": "t5_r1_c0",
              "widthPct": 100.0,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": true,
              "align": "left",
              "text": "☐Pauta de observación  ☐  Observación en el contexto escolar (aula, patio, otras dependencias del establecimiento)\nCertificados/Protocolos/ Informes:\n☐ Escolar  ☐ Social  ☐ Neurológico  ☐ Psicológico  ☐ Fonoaudiológico  ☐ Evaluación pedagógica  ☐ Psicopedagógica\n☐ Valoración de salud  ☐ Kinesiólogo  ☐ Examen médico especialista (señale cuál)",
              "kind": "prompt_checkbox",
              "checkboxes": [
                {
                  "key": "t5_r1_c0_cb0",
                  "label": "Pauta de observación"
                },
                {
                  "key": "t5_r1_c0_cb1",
                  "label": "Observación en el contexto escolar (aula, patio, otras dependencias del est"
                },
                {
                  "key": "t5_r1_c0_cb2",
                  "label": "Escolar"
                },
                {
                  "key": "t5_r1_c0_cb3",
                  "label": "Social"
                },
                {
                  "key": "t5_r1_c0_cb4",
                  "label": "Neurológico"
                },
                {
                  "key": "t5_r1_c0_cb5",
                  "label": "Psicológico"
                },
                {
                  "key": "t5_r1_c0_cb6",
                  "label": "Fonoaudiológico"
                },
                {
                  "key": "t5_r1_c0_cb7",
                  "label": "Evaluación pedagógica"
                },
                {
                  "key": "t5_r1_c0_cb8",
                  "label": "Psicopedagógica"
                },
                {
                  "key": "t5_r1_c0_cb9",
                  "label": "Valoración de salud"
                },
                {
                  "key": "t5_r1_c0_cb10",
                  "label": "Kinesiólogo"
                },
                {
                  "key": "t5_r1_c0_cb11",
                  "label": "Examen médico especialista (señale cuál)"
                }
              ],
              "fieldKey": "t5_r1_c0_txt",
              "placeholder": "Especificar..."
            }
          ],
          [
            {
              "id": "t5_r2_c0",
              "widthPct": 49.55,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": true,
              "align": "left",
              "text": "☐ Otro(s) (especificar):",
              "kind": "prompt_checkbox",
              "checkboxes": [
                {
                  "key": "t5_r2_c0_cb0",
                  "label": "Otro(s) (especificar):"
                }
              ],
              "fieldKey": "t5_r2_c0_txt",
              "placeholder": "Especificar..."
            },
            {
              "id": "t5_r2_c1",
              "widthPct": 50.45,
              "rowSpan": 1,
              "vMerge": null,
              "fill": "EAF1DD",
              "bold": true,
              "align": "left",
              "text": "Señale el número de documentos que se adjuntan:",
              "kind": "prompt_input",
              "fieldKey": "t5_r2_c1",
              "multiline": true
            }
          ]
        ]
      },
      {
        "tableIndex": 6,
        "rows": [
          [
            {
              "id": "t6_r0_c0",
              "widthPct": 78.54,
              "rowSpan": 1,
              "vMerge": null,
              "fill": "9BBB59",
              "bold": true,
              "align": "left",
              "text": "4. REEVALUACIÓN  PSICOPEDAGÓGICA O PSICOEDUCATIVA",
              "kind": "banner"
            },
            {
              "id": "t6_r0_c1",
              "widthPct": 21.46,
              "rowSpan": 1,
              "vMerge": null,
              "fill": "C2D69B",
              "bold": true,
              "align": "left",
              "text": "RUN estudiante:",
              "kind": "banner",
              "fieldKey": "t6_r0_c1_run",
              "autoFill": "estudiante.rut"
            }
          ],
          [
            {
              "id": "t6_r1_c0",
              "widthPct": 100.0,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": true,
              "align": "left",
              "text": "Señale fuentes de información e instrumentos de evaluación utilizados:\n☐ Entrevista a la familia  ☐ Observación en el contexto escolar (Indicar:  )\n☐ Aplicación de instrumento (cuáles):",
              "kind": "prompt_checkbox",
              "checkboxes": [
                {
                  "key": "t6_r1_c0_cb0",
                  "label": "Entrevista a la familia"
                },
                {
                  "key": "t6_r1_c0_cb1",
                  "label": "Observación en el contexto escolar (Indicar:  )"
                },
                {
                  "key": "t6_r1_c0_cb2",
                  "label": "Aplicación de instrumento (cuáles):"
                }
              ],
              "fieldKey": "t6_r1_c0_txt",
              "placeholder": "Especificar..."
            }
          ],
          [
            {
              "id": "t6_r2_c0",
              "widthPct": 100.0,
              "rowSpan": 1,
              "vMerge": null,
              "fill": "EAF1DD",
              "bold": true,
              "align": "left",
              "text": "Describa brevemente los progresos en el desempeño el o la estudiante en las asignaturas o ámbitos de aprendizaje",
              "kind": "prompt_input",
              "fieldKey": "t6_r2_c0",
              "multiline": true
            }
          ],
          [
            {
              "id": "t6_r3_c0",
              "widthPct": 100.0,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": true,
              "align": "left",
              "text": "Refiérase a los principales aprendizajes  (curriculares y/o de desarrollo) logrados por el/la estudiante (lenguaje y comunicación, matemática, ciencias):",
              "kind": "prompt_input",
              "fieldKey": "t6_r3_c0",
              "multiline": true
            }
          ],
          [
            {
              "id": "t6_r4_c0",
              "widthPct": 100.0,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "Señale aprendizajes (curriculares y/o de desarrollo) no logrados y principales asignaturas  en las que el estudiante mantiene dificultades.",
              "kind": "prompt_input",
              "fieldKey": "t6_r4_c0",
              "multiline": true
            }
          ],
          [
            {
              "id": "t6_r5_c0",
              "widthPct": 100.0,
              "rowSpan": 1,
              "vMerge": null,
              "fill": "EAF1DD",
              "bold": true,
              "align": "left",
              "text": "Describa brevemente los progresos del o la estudiante respecto de sus Habilidades para aprender y participar en la sala de clases",
              "kind": "prompt_input",
              "fieldKey": "t6_r5_c0",
              "multiline": true
            }
          ],
          [
            {
              "id": "t6_r6_c0",
              "widthPct": 100.0,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "Señale logros relevantes o destacados y dificultades que presenta  para participar en el contexto escolar y familiar.",
              "kind": "prompt_input",
              "fieldKey": "t6_r6_c0",
              "multiline": true
            }
          ]
        ]
      },
      {
        "tableIndex": 7,
        "rows": [
          [
            {
              "id": "t7_r0_c0",
              "widthPct": 100.0,
              "rowSpan": 1,
              "vMerge": null,
              "fill": "C2D69B",
              "bold": true,
              "align": "left",
              "text": "INTERACCIÓN SOCIAL",
              "kind": "banner"
            }
          ],
          [
            {
              "id": "t7_r1_c0",
              "widthPct": 100.0,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": true,
              "align": "left",
              "text": "Señale fuentes de información e instrumentos de evaluación utilizados:\n☐ Entrevista a la familia  ☐ Observación  en el contexto escolar (Indicar:  )\n☐ Aplicación de instrumento (cuáles):",
              "kind": "prompt_checkbox",
              "checkboxes": [
                {
                  "key": "t7_r1_c0_cb0",
                  "label": "Entrevista a la familia"
                },
                {
                  "key": "t7_r1_c0_cb1",
                  "label": "Observación  en el contexto escolar (Indicar:  )"
                },
                {
                  "key": "t7_r1_c0_cb2",
                  "label": "Aplicación de instrumento (cuáles):"
                }
              ],
              "fieldKey": "t7_r1_c0_txt",
              "placeholder": "Especificar..."
            }
          ],
          [
            {
              "id": "t7_r2_c0",
              "widthPct": 100.0,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": true,
              "align": "left",
              "text": "Describa la situación actual del o la estudiante en esta área:",
              "kind": "prompt_input",
              "fieldKey": "t7_r2_c0",
              "multiline": true
            }
          ],
          [
            {
              "id": "t7_r3_c0",
              "widthPct": 100.0,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": true,
              "align": "left",
              "text": "Describa aquellos aspectos de esta área a los cuales darle énfasis durante el próximo periodo académico:",
              "kind": "prompt_input",
              "fieldKey": "t7_r3_c0",
              "multiline": true
            }
          ]
        ]
      },
      {
        "tableIndex": 8,
        "rows": [
          [
            {
              "id": "t8_r0_c0",
              "widthPct": 100.0,
              "rowSpan": 1,
              "vMerge": null,
              "fill": "C2D69B",
              "bold": true,
              "align": "left",
              "text": "CONTEXTO FAMILIAR Y SOCIAL DEL ESTUDIANTE",
              "kind": "banner"
            }
          ],
          [
            {
              "id": "t8_r1_c0",
              "widthPct": 100.0,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": true,
              "align": "left",
              "text": "Señale fuentes de información e instrumentos de evaluación utilizados:\n☐ Entrevista a la familia  ☐ Observación  en el contexto escolar (Indicar:  )\n☐ Aplicación de instrumento (cuáles):",
              "kind": "prompt_checkbox",
              "checkboxes": [
                {
                  "key": "t8_r1_c0_cb0",
                  "label": "Entrevista a la familia"
                },
                {
                  "key": "t8_r1_c0_cb1",
                  "label": "Observación  en el contexto escolar (Indicar:  )"
                },
                {
                  "key": "t8_r1_c0_cb2",
                  "label": "Aplicación de instrumento (cuáles):"
                }
              ],
              "fieldKey": "t8_r1_c0_txt",
              "placeholder": "Especificar..."
            }
          ],
          [
            {
              "id": "t8_r2_c0",
              "widthPct": 100.0,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": true,
              "align": "left",
              "text": "Describa aquellos aspectos destacados respecto a la participación de la familia en los progresos del o la estudiante:",
              "kind": "prompt_input",
              "fieldKey": "t8_r2_c0",
              "multiline": true
            }
          ],
          [
            {
              "id": "t8_r3_c0",
              "widthPct": 100.0,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": true,
              "align": "left",
              "text": "Describa aquellos aspectos de esta área a los cuales darle énfasis durante el próximo periodo académico:",
              "kind": "prompt_input",
              "fieldKey": "t8_r3_c0",
              "multiline": true
            }
          ]
        ]
      },
      {
        "tableIndex": 9,
        "rows": [
          [
            {
              "id": "t9_r0_c0",
              "widthPct": 100.0,
              "rowSpan": 1,
              "vMerge": null,
              "fill": "9BBB59",
              "bold": true,
              "align": "left",
              "text": "5. REEVALUACIÓN  ESPECÍFICA O ESPECIALIZADA",
              "kind": "banner"
            }
          ]
        ]
      },
      {
        "tableIndex": 10,
        "rows": [
          [
            {
              "id": "t10_r0_c0",
              "widthPct": 100.0,
              "rowSpan": 1,
              "vMerge": null,
              "fill": "C2D69B",
              "bold": true,
              "align": "left",
              "text": "a. ÁREA COMUNICACIÓN",
              "kind": "banner"
            }
          ],
          [
            {
              "id": "t10_r1_c0",
              "widthPct": 100.0,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": true,
              "align": "left",
              "text": "Señale fuentes de información e instrumentos de evaluación utilizados:\n☐ Entrevista a la familia  ☐ Observación en el contexto escolar (Indicar:  )\n☐ Aplicación de instrumento (cuáles):",
              "kind": "prompt_checkbox",
              "checkboxes": [
                {
                  "key": "t10_r1_c0_cb0",
                  "label": "Entrevista a la familia"
                },
                {
                  "key": "t10_r1_c0_cb1",
                  "label": "Observación en el contexto escolar (Indicar:  )"
                },
                {
                  "key": "t10_r1_c0_cb2",
                  "label": "Aplicación de instrumento (cuáles):"
                }
              ],
              "fieldKey": "t10_r1_c0_txt",
              "placeholder": "Especificar..."
            }
          ],
          [
            {
              "id": "t10_r2_c0",
              "widthPct": 100.0,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": true,
              "align": "left",
              "text": "Describa los progresos del o la estudiante en esta área (ej.: comunicación verbal y no verbal, nivel semántico pragmático, desempeño comunicativo, superación problemas de habla, entre otros):",
              "kind": "label"
            }
          ],
          [
            {
              "id": "t10_r3_c0",
              "widthPct": 100.0,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "",
              "kind": "input",
              "fieldKey": "t10_r3_c0",
              "placeholder": "Describa aquellos aspectos de esta área a los cuales darle énfasis durante el próximo periodo académico:",
              "multiline": true
            }
          ],
          [
            {
              "id": "t10_r4_c0",
              "widthPct": 100.0,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": true,
              "align": "left",
              "text": "Describa aquellos aspectos de esta área a los cuales darle énfasis durante el próximo periodo académico:",
              "kind": "prompt_input",
              "fieldKey": "t10_r4_c0",
              "multiline": true
            }
          ]
        ]
      },
      {
        "tableIndex": 11,
        "rows": [
          [
            {
              "id": "t11_r0_c0",
              "widthPct": 73.06,
              "rowSpan": 1,
              "vMerge": null,
              "fill": "C2D69B",
              "bold": true,
              "align": "left",
              "text": "b. ÁREA MOTORA",
              "kind": "banner"
            },
            {
              "id": "t11_r0_c1",
              "widthPct": 26.94,
              "rowSpan": 1,
              "vMerge": null,
              "fill": "D6E3BC",
              "bold": true,
              "align": "left",
              "text": "RUN estudiante:",
              "kind": "banner",
              "fieldKey": "t11_r0_c1_run",
              "autoFill": "estudiante.rut"
            }
          ],
          [
            {
              "id": "t11_r1_c0",
              "widthPct": 100.0,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": true,
              "align": "left",
              "text": "Señale fuentes de información e instrumentos de evaluación utilizados:\n☐ Entrevista a la familia  ☐ Observación  en el contexto escolar (Indicar:  )\n☐ Aplicación de instrumento (cuáles):",
              "kind": "prompt_checkbox",
              "checkboxes": [
                {
                  "key": "t11_r1_c0_cb0",
                  "label": "Entrevista a la familia"
                },
                {
                  "key": "t11_r1_c0_cb1",
                  "label": "Observación  en el contexto escolar (Indicar:  )"
                },
                {
                  "key": "t11_r1_c0_cb2",
                  "label": "Aplicación de instrumento (cuáles):"
                }
              ],
              "fieldKey": "t11_r1_c0_txt",
              "placeholder": "Especificar..."
            }
          ],
          [
            {
              "id": "t11_r2_c0",
              "widthPct": 100.0,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": true,
              "align": "left",
              "text": "Describa los progresos del o la estudiante en esta área:",
              "kind": "label"
            }
          ],
          [
            {
              "id": "t11_r3_c0",
              "widthPct": 100.0,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "",
              "kind": "input",
              "fieldKey": "t11_r3_c0",
              "placeholder": "Describa aquellos aspectos de esta área a los cuales darle énfasis durante el próximo periodo académico:",
              "multiline": true
            }
          ],
          [
            {
              "id": "t11_r4_c0",
              "widthPct": 100.0,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": true,
              "align": "left",
              "text": "Describa aquellos aspectos de esta área a los cuales darle énfasis durante el próximo periodo académico:",
              "kind": "prompt_input",
              "fieldKey": "t11_r4_c0",
              "multiline": true
            }
          ]
        ]
      },
      {
        "tableIndex": 12,
        "rows": [
          [
            {
              "id": "t12_r0_c0",
              "widthPct": 100.0,
              "rowSpan": 1,
              "vMerge": null,
              "fill": "9BBB59",
              "bold": true,
              "align": "left",
              "text": "6. EVALUACIÓN DE LOS APOYOS",
              "kind": "banner"
            }
          ],
          [
            {
              "id": "t12_r1_c0",
              "widthPct": 100.0,
              "rowSpan": 1,
              "vMerge": null,
              "fill": "D6E3BC",
              "bold": true,
              "align": "left",
              "text": "A. Describa la efectividad de los distintos tipos de apoyos implementados durante el período evaluado, destacando los más relevantes para el aprendizaje.  Señale aquellos apoyos a los que se debe dar continuidad y aquellos que deben ser replanteados.",
              "kind": "banner"
            }
          ],
          [
            {
              "id": "t12_r2_c0",
              "widthPct": 24.13,
              "rowSpan": 2,
              "vMerge": "restart",
              "fill": "D6E3BC",
              "bold": true,
              "align": "center",
              "text": "Tipo de Apoyo",
              "kind": "banner"
            },
            {
              "id": "t12_r2_c1",
              "widthPct": 31.94,
              "rowSpan": 2,
              "vMerge": "restart",
              "fill": "D6E3BC",
              "bold": true,
              "align": "center",
              "text": "Efectividad",
              "kind": "banner"
            },
            {
              "id": "t12_r2_c2",
              "widthPct": 10.68,
              "rowSpan": 1,
              "vMerge": null,
              "fill": "D6E3BC",
              "bold": true,
              "align": "center",
              "text": "Continuidad",
              "kind": "banner"
            },
            {
              "id": "t12_r2_c3",
              "widthPct": 33.24,
              "rowSpan": 2,
              "vMerge": "restart",
              "fill": "D6E3BC",
              "bold": true,
              "align": "center",
              "text": "Observaciones",
              "kind": "prompt_input",
              "fieldKey": "t12_r2_c3",
              "multiline": true
            }
          ],
          [
            {
              "id": "t12_r3_c0",
              "widthPct": 24.13,
              "rowSpan": 1,
              "vMerge": "continue",
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "",
              "kind": "label"
            },
            {
              "id": "t12_r3_c1",
              "widthPct": 31.94,
              "rowSpan": 1,
              "vMerge": "continue",
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "",
              "kind": "label"
            },
            {
              "id": "t12_r3_c2",
              "widthPct": 5.34,
              "rowSpan": 1,
              "vMerge": null,
              "fill": "D6E3BC",
              "bold": true,
              "align": "center",
              "text": "SI",
              "kind": "banner"
            },
            {
              "id": "t12_r3_c3",
              "widthPct": 5.34,
              "rowSpan": 1,
              "vMerge": null,
              "fill": "D6E3BC",
              "bold": true,
              "align": "center",
              "text": "NO",
              "kind": "banner"
            },
            {
              "id": "t12_r3_c4",
              "widthPct": 33.24,
              "rowSpan": 1,
              "vMerge": "continue",
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "",
              "kind": "label"
            }
          ],
          [
            {
              "id": "t12_r4_c0",
              "widthPct": 24.13,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": true,
              "align": "left",
              "text": "PERSONALES",
              "kind": "label"
            },
            {
              "id": "t12_r4_c1",
              "widthPct": 31.94,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "",
              "kind": "input",
              "fieldKey": "t12_r4_c1",
              "placeholder": "PERSONALES"
            },
            {
              "id": "t12_r4_c2",
              "widthPct": 5.34,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": true,
              "align": "center",
              "text": "☐",
              "kind": "checkbox_only",
              "checkboxes": [
                {
                  "key": "t12_r4_c2_cb0",
                  "label": ""
                }
              ]
            },
            {
              "id": "t12_r4_c3",
              "widthPct": 5.34,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": true,
              "align": "center",
              "text": "☐",
              "kind": "checkbox_only",
              "checkboxes": [
                {
                  "key": "t12_r4_c3_cb0",
                  "label": ""
                }
              ]
            },
            {
              "id": "t12_r4_c4",
              "widthPct": 33.24,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "",
              "kind": "input",
              "fieldKey": "t12_r4_c4"
            }
          ],
          [
            {
              "id": "t12_r5_c0",
              "widthPct": 24.13,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": true,
              "align": "left",
              "text": "CURRICULARES",
              "kind": "label"
            },
            {
              "id": "t12_r5_c1",
              "widthPct": 31.94,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "",
              "kind": "input",
              "fieldKey": "t12_r5_c1",
              "placeholder": "CURRICULARES"
            },
            {
              "id": "t12_r5_c2",
              "widthPct": 5.34,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": true,
              "align": "center",
              "text": "☐",
              "kind": "checkbox_only",
              "checkboxes": [
                {
                  "key": "t12_r5_c2_cb0",
                  "label": ""
                }
              ]
            },
            {
              "id": "t12_r5_c3",
              "widthPct": 5.34,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": true,
              "align": "center",
              "text": "☐",
              "kind": "checkbox_only",
              "checkboxes": [
                {
                  "key": "t12_r5_c3_cb0",
                  "label": ""
                }
              ]
            },
            {
              "id": "t12_r5_c4",
              "widthPct": 33.24,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "",
              "kind": "input",
              "fieldKey": "t12_r5_c4"
            }
          ],
          [
            {
              "id": "t12_r6_c0",
              "widthPct": 24.13,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": true,
              "align": "left",
              "text": "MEDIOS Y RECURSOS MATERIALES",
              "kind": "label"
            },
            {
              "id": "t12_r6_c1",
              "widthPct": 31.94,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "",
              "kind": "input",
              "fieldKey": "t12_r6_c1",
              "placeholder": "MEDIOS Y RECURSOS MATERIALES"
            },
            {
              "id": "t12_r6_c2",
              "widthPct": 5.34,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": true,
              "align": "center",
              "text": "☐",
              "kind": "checkbox_only",
              "checkboxes": [
                {
                  "key": "t12_r6_c2_cb0",
                  "label": ""
                }
              ]
            },
            {
              "id": "t12_r6_c3",
              "widthPct": 5.34,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": true,
              "align": "center",
              "text": "☐",
              "kind": "checkbox_only",
              "checkboxes": [
                {
                  "key": "t12_r6_c3_cb0",
                  "label": ""
                }
              ]
            },
            {
              "id": "t12_r6_c4",
              "widthPct": 33.24,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "",
              "kind": "input",
              "fieldKey": "t12_r6_c4"
            }
          ],
          [
            {
              "id": "t12_r7_c0",
              "widthPct": 24.13,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": true,
              "align": "left",
              "text": "ORGANIZATIVOS",
              "kind": "label"
            },
            {
              "id": "t12_r7_c1",
              "widthPct": 31.94,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "",
              "kind": "input",
              "fieldKey": "t12_r7_c1",
              "placeholder": "ORGANIZATIVOS"
            },
            {
              "id": "t12_r7_c2",
              "widthPct": 5.34,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": true,
              "align": "center",
              "text": "☐",
              "kind": "checkbox_only",
              "checkboxes": [
                {
                  "key": "t12_r7_c2_cb0",
                  "label": ""
                }
              ]
            },
            {
              "id": "t12_r7_c3",
              "widthPct": 5.34,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": true,
              "align": "center",
              "text": "☐",
              "kind": "checkbox_only",
              "checkboxes": [
                {
                  "key": "t12_r7_c3_cb0",
                  "label": ""
                }
              ]
            },
            {
              "id": "t12_r7_c4",
              "widthPct": 33.24,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "",
              "kind": "input",
              "fieldKey": "t12_r7_c4"
            }
          ],
          [
            {
              "id": "t12_r8_c0",
              "widthPct": 24.13,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": true,
              "align": "left",
              "text": "FAMILIARES",
              "kind": "label"
            },
            {
              "id": "t12_r8_c1",
              "widthPct": 31.94,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "",
              "kind": "input",
              "fieldKey": "t12_r8_c1",
              "placeholder": "FAMILIARES"
            },
            {
              "id": "t12_r8_c2",
              "widthPct": 5.34,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": true,
              "align": "center",
              "text": "☐",
              "kind": "checkbox_only",
              "checkboxes": [
                {
                  "key": "t12_r8_c2_cb0",
                  "label": ""
                }
              ]
            },
            {
              "id": "t12_r8_c3",
              "widthPct": 5.34,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": true,
              "align": "center",
              "text": "☐",
              "kind": "checkbox_only",
              "checkboxes": [
                {
                  "key": "t12_r8_c3_cb0",
                  "label": ""
                }
              ]
            },
            {
              "id": "t12_r8_c4",
              "widthPct": 33.24,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "",
              "kind": "input",
              "fieldKey": "t12_r8_c4"
            }
          ],
          [
            {
              "id": "t12_r9_c0",
              "widthPct": 24.13,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": true,
              "align": "left",
              "text": "OTROS APOYOS\nIndique cuál:",
              "kind": "prompt_input",
              "fieldKey": "t12_r9_c0_otro",
              "placeholder": "Indique cuál..."
            },
            {
              "id": "t12_r9_c1",
              "widthPct": 31.94,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "",
              "kind": "input",
              "fieldKey": "t12_r9_c1",
              "placeholder": "OTROS APOYOS\nIndique cuál:"
            },
            {
              "id": "t12_r9_c2",
              "widthPct": 5.34,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": true,
              "align": "center",
              "text": "☐",
              "kind": "checkbox_only",
              "checkboxes": [
                {
                  "key": "t12_r9_c2_cb0",
                  "label": ""
                }
              ]
            },
            {
              "id": "t12_r9_c3",
              "widthPct": 5.34,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": true,
              "align": "center",
              "text": "☐",
              "kind": "checkbox_only",
              "checkboxes": [
                {
                  "key": "t12_r9_c3_cb0",
                  "label": ""
                }
              ]
            },
            {
              "id": "t12_r9_c4",
              "widthPct": 33.24,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "",
              "kind": "input",
              "fieldKey": "t12_r9_c4"
            }
          ]
        ]
      },
      {
        "tableIndex": 13,
        "rows": [
          [
            {
              "id": "t13_r0_c0",
              "widthPct": 100.0,
              "rowSpan": 1,
              "vMerge": null,
              "fill": "C2D69B",
              "bold": true,
              "align": "left",
              "text": "B. ESTRATEGIAS",
              "kind": "banner"
            }
          ],
          [
            {
              "id": "t13_r1_c0",
              "widthPct": 49.11,
              "rowSpan": 1,
              "vMerge": null,
              "fill": "D6E3BC",
              "bold": true,
              "align": "left",
              "text": "Describa las estrategias de trabajo utilizadas entre los profesores y otros profesionales del establecimiento para abordar la respuesta educativa a las NEE de este estudiante que han resultado ser efectivas.",
              "kind": "banner"
            },
            {
              "id": "t13_r1_c1",
              "widthPct": 50.89,
              "rowSpan": 1,
              "vMerge": null,
              "fill": "D6E3BC",
              "bold": true,
              "align": "left",
              "text": "Describa la efectividad de las estrategias de apoyo utilizadas con la familia y las recomendaciones para el período escolar siguiente.",
              "kind": "banner"
            }
          ],
          [
            {
              "id": "t13_r2_c0",
              "widthPct": 49.11,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "",
              "kind": "input",
              "fieldKey": "t13_r2_c0",
              "placeholder": "Describa las estrategias de trabajo utilizadas ent"
            },
            {
              "id": "t13_r2_c1",
              "widthPct": 50.89,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "",
              "kind": "input",
              "fieldKey": "t13_r2_c1",
              "placeholder": "Describa la efectividad de las estrategias de apoy"
            }
          ]
        ]
      },
      {
        "tableIndex": 14,
        "rows": [
          [
            {
              "id": "t14_r0_c0",
              "widthPct": 100.0,
              "rowSpan": 1,
              "vMerge": null,
              "fill": "C2D69B",
              "bold": true,
              "align": "left",
              "text": "C. Describa los nuevos apoyos que se deben incorporar, para favorecer el aprendizaje y la participación del estudiante en el contexto escolar.",
              "kind": "banner"
            }
          ],
          [
            {
              "id": "t14_r1_c0",
              "widthPct": 100.0,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "",
              "kind": "input",
              "fieldKey": "t14_r1_c0",
              "placeholder": "COMENTARIOS, OBSERVACIONES Y SUGERENCIAS PARA EL PRÓXIMO PERÍODO (señalar si el estudiante será o no promovido, indicar el curso y las razones de la permanencia o promoción):",
              "multiline": true
            }
          ],
          [
            {
              "id": "t14_r2_c0",
              "widthPct": 100.0,
              "rowSpan": 1,
              "vMerge": null,
              "fill": "C2D69B",
              "bold": true,
              "align": "left",
              "text": "COMENTARIOS, OBSERVACIONES Y SUGERENCIAS PARA EL PRÓXIMO PERÍODO (señalar si el estudiante será o no promovido, indicar el curso y las razones de la permanencia o promoción):",
              "kind": "prompt_input",
              "fieldKey": "t14_r2_c0",
              "multiline": true
            }
          ],
          [
            {
              "id": "t14_r3_c0",
              "widthPct": 100.0,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "",
              "kind": "input",
              "fieldKey": "t14_r3_c0",
              "placeholder": "Escriba aquí su respuesta...",
              "multiline": true
            }
          ]
        ]
      }
    ]
  },
  "DISC_VISUAL": {
    "codigo": "DISC_VISUAL",
    "tipoNee": "NEEP",
    "nombreCorto": "Discapacidad Visual",
    "tituloOficial": "FORMULARIO ÚNICO SÍNTESIS DE REEVALUACIÓN - DISCAPACIDAD VISUAL",
    "subtituloNormativo": "Reevaluación Integral de Necesidades Educativas Especiales. Decreto Supremo Nº 170/2009",
    "footerLegal": "LOS DATOS DE ESTE DOCUMENTO SON CONFIDENCIALES SU DIVULGACIÓN O USO INDEBIDO SERÁ PENADO POR LA LEY",
    "intro": [
      "La evaluación de la efectividad de la respuesta educativa implementada para el/la estudiante debe ser realizada colaborativamente por el equipo de profesionales. Este formulario, debe considerar la información del progreso del alumno/a recogida en el proceso de REEVALUACIÓN."
    ],
    "palette": {
      "primary": "#9BBB59",
      "secondary": "#C2D69B",
      "tertiary": "#EAF1DD"
    },
    "tables": [
      {
        "tableIndex": 0,
        "rows": [
          [
            {
              "id": "t0_r0_c0",
              "widthPct": 100.0,
              "rowSpan": 1,
              "vMerge": null,
              "fill": "9BBB59",
              "bold": true,
              "align": "left",
              "text": "I  SÍNTESIS GENERAL DE REEVALUACIÓN",
              "kind": "banner"
            }
          ]
        ]
      },
      {
        "tableIndex": 1,
        "rows": [
          [
            {
              "id": "t1_r0_c0",
              "widthPct": 100.0,
              "rowSpan": 1,
              "vMerge": null,
              "fill": "C2D69B",
              "bold": true,
              "align": "left",
              "text": "1. DATOS DE INDENTIFICACIÓN (Escriba con letra legible o marque con una equis (X) según corresponda)",
              "kind": "banner"
            }
          ],
          [
            {
              "id": "t1_r1_c0",
              "widthPct": 100.0,
              "rowSpan": 1,
              "vMerge": null,
              "fill": "D6E3BC",
              "bold": true,
              "align": "left",
              "text": "DEL ESTUDIANTE",
              "kind": "banner"
            }
          ],
          [
            {
              "id": "t1_r2_c0",
              "widthPct": 74.77,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "",
              "kind": "input",
              "fieldKey": "t1_r2_c0",
              "autoFill": "estudiante.nombre",
              "placeholder": "Nombres y Apellidos",
              "multiline": true
            },
            {
              "id": "t1_r2_c1",
              "widthPct": 25.23,
              "rowSpan": 2,
              "vMerge": "restart",
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "RUN",
              "kind": "label"
            }
          ],
          [
            {
              "id": "t1_r3_c0",
              "widthPct": 74.77,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "Nombres y Apellidos",
              "kind": "label"
            },
            {
              "id": "t1_r3_c1",
              "widthPct": 25.23,
              "rowSpan": 1,
              "vMerge": "continue",
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "",
              "kind": "label"
            }
          ],
          [
            {
              "id": "t1_r4_c0",
              "widthPct": 21.04,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "",
              "kind": "input",
              "fieldKey": "t1_r4_c0",
              "autoFill": "estudiante.fechaNacimiento",
              "placeholder": "Fecha nacimiento (dd/mm/aaaa)"
            },
            {
              "id": "t1_r4_c1",
              "widthPct": 17.65,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "",
              "kind": "input",
              "fieldKey": "t1_r4_c1",
              "autoFill": "estudiante.edad",
              "placeholder": "Edad (en años y meses)"
            },
            {
              "id": "t1_r4_c2",
              "widthPct": 20.0,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "",
              "kind": "input",
              "fieldKey": "t1_r4_c2"
            },
            {
              "id": "t1_r4_c3",
              "widthPct": 41.3,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "Vía  comunicación:",
              "kind": "prompt_input",
              "fieldKey": "t1_r4_c3"
            }
          ],
          [
            {
              "id": "t1_r5_c0",
              "widthPct": 21.04,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "Fecha nacimiento (dd/mm/aaaa)",
              "kind": "label"
            },
            {
              "id": "t1_r5_c1",
              "widthPct": 17.65,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "Edad (en años y meses)",
              "kind": "label"
            },
            {
              "id": "t1_r5_c2",
              "widthPct": 20.0,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "",
              "kind": "input",
              "fieldKey": "t1_r5_c2",
              "autoFill": "estudiante.edad",
              "placeholder": "Edad (en años y meses)"
            },
            {
              "id": "t1_r5_c3",
              "widthPct": 41.3,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "☐ Oral  ☐ lengua señas  ☐ otra",
              "kind": "checkbox_only",
              "checkboxes": [
                {
                  "key": "t1_r5_c3_cb0",
                  "label": "Oral"
                },
                {
                  "key": "t1_r5_c3_cb1",
                  "label": "lengua señas"
                },
                {
                  "key": "t1_r5_c3_cb2",
                  "label": "otra"
                }
              ]
            }
          ],
          [
            {
              "id": "t1_r6_c0",
              "widthPct": 33.27,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "",
              "kind": "input",
              "fieldKey": "t1_r6_c0",
              "autoFill": "establecimiento.nombre",
              "placeholder": "Establecimiento Educacional al que asiste"
            },
            {
              "id": "t1_r6_c1",
              "widthPct": 34.55,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "",
              "kind": "input",
              "fieldKey": "t1_r6_c1",
              "autoFill": "establecimiento.director",
              "placeholder": "Nombre Director"
            },
            {
              "id": "t1_r6_c2",
              "widthPct": 16.09,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "",
              "kind": "input",
              "fieldKey": "t1_r6_c2",
              "autoFill": "establecimiento.rbd",
              "placeholder": "RBD"
            },
            {
              "id": "t1_r6_c3",
              "widthPct": 16.09,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "",
              "kind": "input",
              "fieldKey": "t1_r6_c3",
              "autoFill": "estudiante.cursoActual",
              "placeholder": "Curso / Nivel educativo"
            }
          ],
          [
            {
              "id": "t1_r7_c0",
              "widthPct": 33.27,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "Establecimiento Educacional al que asiste",
              "kind": "label"
            },
            {
              "id": "t1_r7_c1",
              "widthPct": 34.55,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "Nombre Director",
              "kind": "label"
            },
            {
              "id": "t1_r7_c2",
              "widthPct": 16.09,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "RBD",
              "kind": "label"
            },
            {
              "id": "t1_r7_c3",
              "widthPct": 16.09,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "Curso / Nivel educativo",
              "kind": "label"
            }
          ]
        ]
      },
      {
        "tableIndex": 2,
        "rows": [
          [
            {
              "id": "t2_r0_c0",
              "widthPct": 100.0,
              "rowSpan": 1,
              "vMerge": null,
              "fill": "D6E3BC",
              "bold": true,
              "align": "left",
              "text": "DE LOS PROFESIONALES",
              "kind": "banner"
            }
          ],
          [
            {
              "id": "t2_r1_c0",
              "widthPct": 100.0,
              "rowSpan": 1,
              "vMerge": null,
              "fill": "EAF1DD",
              "bold": true,
              "align": "left",
              "text": "Profesional responsable del proceso de REEVALUACIÓN integral del estudiante.",
              "kind": "prompt_input",
              "fieldKey": "t2_r1_c0",
              "multiline": true
            }
          ],
          [
            {
              "id": "t2_r2_c0",
              "widthPct": 74.77,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "",
              "kind": "input",
              "fieldKey": "t2_r2_c0",
              "autoFill": "profesional.nombre",
              "placeholder": "Nombres y Apellidos",
              "multiline": true
            },
            {
              "id": "t2_r2_c1",
              "widthPct": 25.23,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "",
              "kind": "input",
              "fieldKey": "t2_r2_c1",
              "autoFill": "profesional.rut",
              "placeholder": "RUN"
            }
          ],
          [
            {
              "id": "t2_r3_c0",
              "widthPct": 74.77,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "Nombres y Apellidos",
              "kind": "label"
            },
            {
              "id": "t2_r3_c1",
              "widthPct": 25.23,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "RUN",
              "kind": "label"
            }
          ],
          [
            {
              "id": "t2_r4_c0",
              "widthPct": 33.6,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "",
              "kind": "input",
              "fieldKey": "t2_r4_c0",
              "autoFill": "profesional.profesion",
              "placeholder": "Profesión/ Especialidad"
            },
            {
              "id": "t2_r4_c1",
              "widthPct": 33.2,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "",
              "kind": "input",
              "fieldKey": "t2_r4_c1",
              "autoFill": "profesional.cargo",
              "placeholder": "Cargo"
            },
            {
              "id": "t2_r4_c2",
              "widthPct": 33.2,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "",
              "kind": "input",
              "fieldKey": "t2_r4_c2",
              "autoFill": "profesional.telefono",
              "placeholder": "Fono contacto"
            }
          ],
          [
            {
              "id": "t2_r5_c0",
              "widthPct": 33.6,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "Profesión/ Especialidad",
              "kind": "label"
            },
            {
              "id": "t2_r5_c1",
              "widthPct": 33.2,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "Cargo",
              "kind": "label"
            },
            {
              "id": "t2_r5_c2",
              "widthPct": 33.2,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "Fono contacto",
              "kind": "label"
            }
          ],
          [
            {
              "id": "t2_r6_c0",
              "widthPct": 65.05,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "",
              "kind": "input",
              "fieldKey": "t2_r6_c0",
              "autoFill": "profesional.email",
              "placeholder": "E-mail contacto"
            },
            {
              "id": "t2_r6_c1",
              "widthPct": 18.08,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "",
              "kind": "input",
              "fieldKey": "t2_r6_c1",
              "autoFill": "profesional.firma",
              "placeholder": "Firma profesional"
            },
            {
              "id": "t2_r6_c2",
              "widthPct": 16.88,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "",
              "kind": "input",
              "fieldKey": "t2_r6_c2",
              "placeholder": "Fecha"
            }
          ],
          [
            {
              "id": "t2_r7_c0",
              "widthPct": 65.05,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "E-mail contacto",
              "kind": "label"
            },
            {
              "id": "t2_r7_c1",
              "widthPct": 18.08,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "Firma profesional",
              "kind": "label"
            },
            {
              "id": "t2_r7_c2",
              "widthPct": 16.88,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "Fecha",
              "kind": "label"
            }
          ]
        ]
      },
      {
        "tableIndex": 3,
        "rows": [
          [
            {
              "id": "t3_r0_c0",
              "widthPct": 100.0,
              "rowSpan": 1,
              "vMerge": null,
              "fill": "EAF1DD",
              "bold": true,
              "align": "left",
              "text": "Profesional/les que han participado en el proceso de entrega de apoyos al estudiante durante el período que se evalúa (profesores, especialistas, familiares, asistentes, compañeros de curso, el propio estudiante, otros).",
              "kind": "label"
            }
          ],
          [
            {
              "id": "t3_r1_c0",
              "widthPct": 35.85,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "Profesionales (Nombre completo)",
              "kind": "label"
            },
            {
              "id": "t3_r1_c1",
              "widthPct": 20.86,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "Profesión/ Especialidad/ Cargo",
              "kind": "label"
            },
            {
              "id": "t3_r1_c2",
              "widthPct": 29.21,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "center",
              "text": "Fono/E-mail",
              "kind": "label"
            },
            {
              "id": "t3_r1_c3",
              "widthPct": 14.08,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "Registro profesional",
              "kind": "label"
            }
          ],
          [
            {
              "id": "t3_r2_c0",
              "widthPct": 35.85,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "",
              "kind": "input",
              "fieldKey": "t3_r2_c0",
              "autoFill": "equipo.row0.nombre",
              "placeholder": "Profesionales (Nombre completo)"
            },
            {
              "id": "t3_r2_c1",
              "widthPct": 20.86,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "",
              "kind": "input",
              "fieldKey": "t3_r2_c1",
              "autoFill": "equipo.row0.especialidad",
              "placeholder": "Profesión/ Especialidad/ Cargo"
            },
            {
              "id": "t3_r2_c2",
              "widthPct": 29.21,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "",
              "kind": "input",
              "fieldKey": "t3_r2_c2",
              "autoFill": "equipo.row0.contacto",
              "placeholder": "Fono/E-mail"
            },
            {
              "id": "t3_r2_c3",
              "widthPct": 14.08,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "",
              "kind": "input",
              "fieldKey": "t3_r2_c3",
              "autoFill": "equipo.row0.registro",
              "placeholder": "Registro profesional"
            }
          ],
          [
            {
              "id": "t3_r3_c0",
              "widthPct": 35.85,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "",
              "kind": "input",
              "fieldKey": "t3_r3_c0",
              "autoFill": "equipo.row1.nombre"
            },
            {
              "id": "t3_r3_c1",
              "widthPct": 20.86,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "",
              "kind": "input",
              "fieldKey": "t3_r3_c1",
              "autoFill": "equipo.row1.especialidad"
            },
            {
              "id": "t3_r3_c2",
              "widthPct": 29.21,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "",
              "kind": "input",
              "fieldKey": "t3_r3_c2",
              "autoFill": "equipo.row1.contacto"
            },
            {
              "id": "t3_r3_c3",
              "widthPct": 14.08,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "",
              "kind": "input",
              "fieldKey": "t3_r3_c3",
              "autoFill": "equipo.row1.registro"
            }
          ],
          [
            {
              "id": "t3_r4_c0",
              "widthPct": 35.85,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "",
              "kind": "input",
              "fieldKey": "t3_r4_c0",
              "autoFill": "equipo.row2.nombre"
            },
            {
              "id": "t3_r4_c1",
              "widthPct": 20.86,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "",
              "kind": "input",
              "fieldKey": "t3_r4_c1",
              "autoFill": "equipo.row2.especialidad"
            },
            {
              "id": "t3_r4_c2",
              "widthPct": 29.21,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "",
              "kind": "input",
              "fieldKey": "t3_r4_c2",
              "autoFill": "equipo.row2.contacto"
            },
            {
              "id": "t3_r4_c3",
              "widthPct": 14.08,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "",
              "kind": "input",
              "fieldKey": "t3_r4_c3",
              "autoFill": "equipo.row2.registro"
            }
          ],
          [
            {
              "id": "t3_r5_c0",
              "widthPct": 35.85,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "",
              "kind": "input",
              "fieldKey": "t3_r5_c0",
              "autoFill": "equipo.row3.nombre"
            },
            {
              "id": "t3_r5_c1",
              "widthPct": 20.86,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "",
              "kind": "input",
              "fieldKey": "t3_r5_c1",
              "autoFill": "equipo.row3.especialidad"
            },
            {
              "id": "t3_r5_c2",
              "widthPct": 29.21,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "",
              "kind": "input",
              "fieldKey": "t3_r5_c2",
              "autoFill": "equipo.row3.contacto"
            },
            {
              "id": "t3_r5_c3",
              "widthPct": 14.08,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "",
              "kind": "input",
              "fieldKey": "t3_r5_c3",
              "autoFill": "equipo.row3.registro"
            }
          ],
          [
            {
              "id": "t3_r6_c0",
              "widthPct": 35.85,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "",
              "kind": "input",
              "fieldKey": "t3_r6_c0",
              "autoFill": "equipo.row4.nombre"
            },
            {
              "id": "t3_r6_c1",
              "widthPct": 20.86,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "",
              "kind": "input",
              "fieldKey": "t3_r6_c1",
              "autoFill": "equipo.row4.especialidad"
            },
            {
              "id": "t3_r6_c2",
              "widthPct": 29.21,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "",
              "kind": "input",
              "fieldKey": "t3_r6_c2",
              "autoFill": "equipo.row4.contacto"
            },
            {
              "id": "t3_r6_c3",
              "widthPct": 14.08,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "",
              "kind": "input",
              "fieldKey": "t3_r6_c3",
              "autoFill": "equipo.row4.registro"
            }
          ]
        ]
      },
      {
        "tableIndex": 4,
        "rows": [
          [
            {
              "id": "t4_r0_c0",
              "widthPct": 100.0,
              "rowSpan": 1,
              "vMerge": null,
              "fill": "C2D69B",
              "bold": true,
              "align": "left",
              "text": "2. SÍNTESIS DE LA REEVALUACIÓN DIAGNÓSTICA",
              "kind": "banner"
            }
          ],
          [
            {
              "id": "t4_r1_c0",
              "widthPct": 87.45,
              "rowSpan": 1,
              "vMerge": null,
              "fill": "D6E3BC",
              "bold": true,
              "align": "left",
              "text": "A. Marque con una equis (X) el diagnóstico actual del estudiante\n(El último diagnóstico en caso de una pérdida visual progresiva o indicación expresa  de una nueva evaluación diagnóstica)",
              "kind": "banner"
            },
            {
              "id": "t4_r1_c1",
              "widthPct": 12.55,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": true,
              "align": "center",
              "text": "",
              "kind": "input",
              "fieldKey": "t4_r1_c1",
              "autoFill": "expediente.fechaEmisionDiagnostico",
              "placeholder": "Fecha emisión\ndel diagnóstico"
            }
          ],
          [
            {
              "id": "t4_r2_c0",
              "widthPct": 44.17,
              "rowSpan": 1,
              "vMerge": null,
              "fill": "EAF1DD",
              "bold": true,
              "align": "left",
              "text": "☐  Baja Visión",
              "kind": "checkbox_only",
              "checkboxes": [
                {
                  "key": "t4_r2_c0_cb0",
                  "label": "Baja Visión"
                }
              ]
            },
            {
              "id": "t4_r2_c1",
              "widthPct": 43.28,
              "rowSpan": 1,
              "vMerge": null,
              "fill": "EAF1DD",
              "bold": true,
              "align": "left",
              "text": "☐ Ceguera",
              "kind": "checkbox_only",
              "checkboxes": [
                {
                  "key": "t4_r2_c1_cb0",
                  "label": "Ceguera"
                }
              ]
            },
            {
              "id": "t4_r2_c2",
              "widthPct": 12.55,
              "rowSpan": 1,
              "vMerge": null,
              "fill": "EAF1DD",
              "bold": false,
              "align": "center",
              "text": "Fecha emisión\ndel diagnóstico",
              "kind": "label"
            }
          ]
        ]
      },
      {
        "tableIndex": 5,
        "rows": [
          [
            {
              "id": "t5_r0_c0",
              "widthPct": 100.0,
              "rowSpan": 1,
              "vMerge": null,
              "fill": "D6E3BC",
              "bold": true,
              "align": "left",
              "text": "B. Señale aquellos aspectos que han presentado alguna variación",
              "kind": "banner"
            }
          ],
          [
            {
              "id": "t5_r1_c0",
              "widthPct": 53.9,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": true,
              "align": "left",
              "text": "Visión\n☐  Pronóstico. Especifique:",
              "kind": "checkbox_only",
              "checkboxes": [
                {
                  "key": "t5_r1_c0_cb0",
                  "label": "Pronóstico. Especifique:"
                }
              ]
            },
            {
              "id": "t5_r1_c1",
              "widthPct": 46.1,
              "rowSpan": 2,
              "vMerge": "restart",
              "fill": null,
              "bold": true,
              "align": "left",
              "text": "Orientación y movilidad\n☐  Funcionalidad auditiva\n☐  Orientación espacial\n☐  Desplazamiento",
              "kind": "checkbox_only",
              "checkboxes": [
                {
                  "key": "t5_r1_c1_cb0",
                  "label": "Funcionalidad auditiva"
                },
                {
                  "key": "t5_r1_c1_cb1",
                  "label": "Orientación espacial"
                },
                {
                  "key": "t5_r1_c1_cb2",
                  "label": "Desplazamiento"
                }
              ]
            }
          ],
          [
            {
              "id": "t5_r2_c0",
              "widthPct": 53.9,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "☐  Implementación óptica. Detalle:",
              "kind": "checkbox_only",
              "checkboxes": [
                {
                  "key": "t5_r2_c0_cb0",
                  "label": "Implementación óptica. Detalle:"
                }
              ]
            },
            {
              "id": "t5_r2_c1",
              "widthPct": 46.1,
              "rowSpan": 1,
              "vMerge": "continue",
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "",
              "kind": "label"
            }
          ],
          [
            {
              "id": "t5_r3_c0",
              "widthPct": 53.9,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "Condiciones para el aprendizaje\n☐  Funcionalidad visual en el aula\n☐  Vía y estilo de aprendizaje\n☐  Dominio de Signografía\n☐  Nivel lector y de comprensión lectora",
              "kind": "checkbox_only",
              "checkboxes": [
                {
                  "key": "t5_r3_c0_cb0",
                  "label": "Funcionalidad visual en el aula"
                },
                {
                  "key": "t5_r3_c0_cb1",
                  "label": "Vía y estilo de aprendizaje"
                },
                {
                  "key": "t5_r3_c0_cb2",
                  "label": "Dominio de Signografía"
                },
                {
                  "key": "t5_r3_c0_cb3",
                  "label": "Nivel lector y de comprensión lectora"
                }
              ]
            },
            {
              "id": "t5_r3_c1",
              "widthPct": 46.1,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": true,
              "align": "left",
              "text": "Actividades de la vida diaria\n☐  Autocuidado\n☐  Autonomía\n☐  Manejo de dinero",
              "kind": "checkbox_only",
              "checkboxes": [
                {
                  "key": "t5_r3_c1_cb0",
                  "label": "Autocuidado"
                },
                {
                  "key": "t5_r3_c1_cb1",
                  "label": "Autonomía"
                },
                {
                  "key": "t5_r3_c1_cb2",
                  "label": "Manejo de dinero"
                }
              ]
            }
          ],
          [
            {
              "id": "t5_r4_c0",
              "widthPct": 100.0,
              "rowSpan": 1,
              "vMerge": null,
              "fill": "EAF1DD",
              "bold": true,
              "align": "left",
              "text": "Indique aquellos apoyos que se han replanteado",
              "kind": "prompt_input",
              "fieldKey": "t5_r4_c0",
              "multiline": true
            }
          ],
          [
            {
              "id": "t5_r5_c0",
              "widthPct": 53.9,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": true,
              "align": "left",
              "text": "☐ Personales\n☐ Curriculares\n☐ Medios y recursos materiales y/o tecnológicos",
              "kind": "checkbox_only",
              "checkboxes": [
                {
                  "key": "t5_r5_c0_cb0",
                  "label": "Personales"
                },
                {
                  "key": "t5_r5_c0_cb1",
                  "label": "Curriculares"
                },
                {
                  "key": "t5_r5_c0_cb2",
                  "label": "Medios y recursos materiales y/o tecnológicos"
                }
              ]
            },
            {
              "id": "t5_r5_c1",
              "widthPct": 46.1,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "☐ Organización y agrupamiento en el aula\n☐ Familiares\n☐ Otros (Indicar):",
              "kind": "checkbox_only",
              "checkboxes": [
                {
                  "key": "t5_r5_c1_cb0",
                  "label": "Organización y agrupamiento en el aula"
                },
                {
                  "key": "t5_r5_c1_cb1",
                  "label": "Familiares"
                },
                {
                  "key": "t5_r5_c1_cb2",
                  "label": "Otros (Indicar):"
                }
              ]
            }
          ]
        ]
      },
      {
        "tableIndex": 6,
        "rows": [
          [
            {
              "id": "t6_r0_c0",
              "widthPct": 100.0,
              "rowSpan": 1,
              "vMerge": null,
              "fill": "D6E3BC",
              "bold": true,
              "align": "left",
              "text": "C. Resuma los avances y logros generales en el aprendizaje y participación del estudiante con los apoyos implementados.",
              "kind": "banner"
            }
          ],
          [
            {
              "id": "t6_r1_c0",
              "widthPct": 100.0,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "",
              "kind": "input",
              "fieldKey": "t6_r1_c0",
              "placeholder": "Escriba aquí su respuesta...",
              "multiline": true
            }
          ]
        ]
      },
      {
        "tableIndex": 7,
        "rows": [
          [
            {
              "id": "t7_r0_c0",
              "widthPct": 100.0,
              "rowSpan": 1,
              "vMerge": null,
              "fill": "D6E3BC",
              "bold": true,
              "align": "left",
              "text": "OBSERVACIONES",
              "kind": "prompt_input",
              "fieldKey": "t7_r0_c0",
              "multiline": true
            }
          ],
          [
            {
              "id": "t7_r1_c0",
              "widthPct": 100.0,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "",
              "kind": "input",
              "fieldKey": "t7_r1_c0",
              "placeholder": "Escriba aquí su respuesta...",
              "multiline": true
            }
          ]
        ]
      },
      {
        "tableIndex": 8,
        "rows": [
          [
            {
              "id": "t8_r0_c0",
              "widthPct": 100.0,
              "rowSpan": 1,
              "vMerge": null,
              "fill": "C2D69B",
              "bold": true,
              "align": "left",
              "text": "3. DOCUMENTOS (EVIDENCIAS) DEL PROCESO DE REEVALUACIÓN QUE SE ADJUNTAN A ESTE FORMULARIO",
              "kind": "banner"
            }
          ],
          [
            {
              "id": "t8_r1_c0",
              "widthPct": 100.0,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": true,
              "align": "left",
              "text": "☐ Observación en el contexto escolar  ☐  Pauta/s de observación  ☐  Lista/s de cotejo  ☐ Otros:",
              "kind": "checkbox_only",
              "checkboxes": [
                {
                  "key": "t8_r1_c0_cb0",
                  "label": "Observación en el contexto escolar"
                },
                {
                  "key": "t8_r1_c0_cb1",
                  "label": "Pauta/s de observación"
                },
                {
                  "key": "t8_r1_c0_cb2",
                  "label": "Lista/s de cotejo"
                },
                {
                  "key": "t8_r1_c0_cb3",
                  "label": "Otros:"
                }
              ]
            }
          ],
          [
            {
              "id": "t8_r2_c0",
              "widthPct": 100.0,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": true,
              "align": "left",
              "text": "Certificados/Protocolos/ Informes:\n☐ Escolar  ☐ Social  ☐ Neurológico  ☐ Psicológico  ☐ Fonoaudiológico  ☐ Evaluación pedagógica  ☐ Psicopedagógica\n☐ Valoración de salud  ☐ Examen médico especialista (señale cuál)",
              "kind": "prompt_checkbox",
              "checkboxes": [
                {
                  "key": "t8_r2_c0_cb0",
                  "label": "Escolar"
                },
                {
                  "key": "t8_r2_c0_cb1",
                  "label": "Social"
                },
                {
                  "key": "t8_r2_c0_cb2",
                  "label": "Neurológico"
                },
                {
                  "key": "t8_r2_c0_cb3",
                  "label": "Psicológico"
                },
                {
                  "key": "t8_r2_c0_cb4",
                  "label": "Fonoaudiológico"
                },
                {
                  "key": "t8_r2_c0_cb5",
                  "label": "Evaluación pedagógica"
                },
                {
                  "key": "t8_r2_c0_cb6",
                  "label": "Psicopedagógica"
                },
                {
                  "key": "t8_r2_c0_cb7",
                  "label": "Valoración de salud"
                },
                {
                  "key": "t8_r2_c0_cb8",
                  "label": "Examen médico especialista (señale cuál)"
                }
              ],
              "fieldKey": "t8_r2_c0_txt",
              "placeholder": "Especificar..."
            }
          ],
          [
            {
              "id": "t8_r3_c0",
              "widthPct": 58.12,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": true,
              "align": "left",
              "text": "☐ Otro(s) (especificar):",
              "kind": "prompt_checkbox",
              "checkboxes": [
                {
                  "key": "t8_r3_c0_cb0",
                  "label": "Otro(s) (especificar):"
                }
              ],
              "fieldKey": "t8_r3_c0_txt",
              "placeholder": "Especificar..."
            },
            {
              "id": "t8_r3_c1",
              "widthPct": 41.88,
              "rowSpan": 1,
              "vMerge": null,
              "fill": "EAF1DD",
              "bold": true,
              "align": "left",
              "text": "Señale el número de documentos que se adjuntan:",
              "kind": "prompt_input",
              "fieldKey": "t8_r3_c1",
              "multiline": true
            }
          ]
        ]
      },
      {
        "tableIndex": 9,
        "rows": [
          [
            {
              "id": "t9_r0_c0",
              "widthPct": 74.3,
              "rowSpan": 1,
              "vMerge": null,
              "fill": "9BBB59",
              "bold": true,
              "align": "left",
              "text": "II  REEVALUACIÓN PSICOEDUCATIVA Y ESPECIALIZADA",
              "kind": "banner"
            },
            {
              "id": "t9_r0_c1",
              "widthPct": 25.7,
              "rowSpan": 1,
              "vMerge": null,
              "fill": "C2D69B",
              "bold": true,
              "align": "left",
              "text": "RUN estudiante:",
              "kind": "banner",
              "fieldKey": "t9_r0_c1_run",
              "autoFill": "estudiante.rut"
            }
          ]
        ]
      },
      {
        "tableIndex": 10,
        "rows": [
          [
            {
              "id": "t10_r0_c0",
              "widthPct": 100.0,
              "rowSpan": 1,
              "vMerge": null,
              "fill": "C2D69B",
              "bold": true,
              "align": "left",
              "text": "AVANCES EN EL CONTEXTO ESCOLAR",
              "kind": "banner"
            }
          ],
          [
            {
              "id": "t10_r1_c0",
              "widthPct": 100.0,
              "rowSpan": 1,
              "vMerge": null,
              "fill": "EAF1DD",
              "bold": true,
              "align": "left",
              "text": "Describa brevemente los progresos en el desempeño del o la estudiante de acuerdo a las Bases curriculares",
              "kind": "prompt_input",
              "fieldKey": "t10_r1_c0",
              "multiline": true
            }
          ],
          [
            {
              "id": "t10_r2_c0",
              "widthPct": 100.0,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "Refiérase a los principales aprendizajes  (curriculares y/o de desarrollo) logrados por el/la estudiante en las distintas asignaturas o ámbitos de aprendizaje con énfasis en el proceso de lectura y escritura:",
              "kind": "prompt_input",
              "fieldKey": "t10_r2_c0",
              "multiline": true
            }
          ],
          [
            {
              "id": "t10_r3_c0",
              "widthPct": 100.0,
              "rowSpan": 1,
              "vMerge": null,
              "fill": "EAF1DD",
              "bold": true,
              "align": "left",
              "text": "Señale aprendizajes (curriculares y/o de desarrollo) no logrados y principales asignaturas  en las que el estudiante mantiene dificultades.",
              "kind": "label"
            }
          ],
          [
            {
              "id": "t10_r4_c0",
              "widthPct": 100.0,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "",
              "kind": "input",
              "fieldKey": "t10_r4_c0",
              "placeholder": "Describa brevemente los progresos del o la estudiante respecto de sus Habilidades para aprender y participar en la sala de clases u otro",
              "multiline": true
            }
          ],
          [
            {
              "id": "t10_r5_c0",
              "widthPct": 100.0,
              "rowSpan": 1,
              "vMerge": null,
              "fill": "EAF1DD",
              "bold": true,
              "align": "left",
              "text": "Describa brevemente los progresos del o la estudiante respecto de sus Habilidades para aprender y participar en la sala de clases u otro",
              "kind": "prompt_input",
              "fieldKey": "t10_r5_c0",
              "multiline": true
            }
          ],
          [
            {
              "id": "t10_r6_c0",
              "widthPct": 100.0,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "Señale logros relevantes o destacados y dificultades que presenta para participar en el contexto escolar (aulas, patio, otros) y familiar.",
              "kind": "prompt_input",
              "fieldKey": "t10_r6_c0",
              "multiline": true
            }
          ],
          [
            {
              "id": "t10_r7_c0",
              "widthPct": 100.0,
              "rowSpan": 1,
              "vMerge": null,
              "fill": "EAF1DD",
              "bold": true,
              "align": "left",
              "text": "Señale aquellos aspectos destacados que han favorecido al estudiante respecto del curso y del establecimiento (disminución de barreras)",
              "kind": "label"
            }
          ],
          [
            {
              "id": "t10_r8_c0",
              "widthPct": 100.0,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "",
              "kind": "input",
              "fieldKey": "t10_r8_c0",
              "placeholder": "Escriba aquí su respuesta...",
              "multiline": true
            }
          ]
        ]
      },
      {
        "tableIndex": 11,
        "rows": [
          [
            {
              "id": "t11_r0_c0",
              "widthPct": 100.0,
              "rowSpan": 1,
              "vMerge": null,
              "fill": "C2D69B",
              "bold": true,
              "align": "left",
              "text": "AVANCES EN EL CONTEXTO FAMILIAR Y SOCIAL",
              "kind": "banner"
            }
          ],
          [
            {
              "id": "t11_r1_c0",
              "widthPct": 48.4,
              "rowSpan": 1,
              "vMerge": null,
              "fill": "EAF1DD",
              "bold": true,
              "align": "left",
              "text": "Describa aquellos aspectos destacados respecto a la participación de la familia en los progresos del estudiante",
              "kind": "label"
            },
            {
              "id": "t11_r1_c1",
              "widthPct": 51.6,
              "rowSpan": 1,
              "vMerge": null,
              "fill": "EAF1DD",
              "bold": true,
              "align": "left",
              "text": "Señale aquellos aspectos a los cuales dar énfasis en el próximo período",
              "kind": "prompt_input",
              "fieldKey": "t11_r1_c1",
              "multiline": true
            }
          ],
          [
            {
              "id": "t11_r2_c0",
              "widthPct": 48.4,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "",
              "kind": "input",
              "fieldKey": "t11_r2_c0",
              "placeholder": "Describa aquellos aspectos destacados respecto a l"
            },
            {
              "id": "t11_r2_c1",
              "widthPct": 51.6,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "",
              "kind": "input",
              "fieldKey": "t11_r2_c1",
              "placeholder": "Señale aquellos aspectos a los cuales dar énfasis "
            }
          ]
        ]
      },
      {
        "tableIndex": 12,
        "rows": [
          [
            {
              "id": "t12_r0_c0",
              "widthPct": 100.0,
              "rowSpan": 1,
              "vMerge": null,
              "fill": "C2D69B",
              "bold": true,
              "align": "left",
              "text": "AVANCES ESPECÍFICOS",
              "kind": "banner"
            }
          ],
          [
            {
              "id": "t12_r1_c0",
              "widthPct": 100.0,
              "rowSpan": 1,
              "vMerge": null,
              "fill": "D6E3BC",
              "bold": true,
              "align": "left",
              "text": "A. Describa los progresos del/la estudiante en el área de VISIÓN",
              "kind": "banner"
            }
          ],
          [
            {
              "id": "t12_r2_c0",
              "widthPct": 100.0,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "Señalar cambios respecto de la implementación de ayuda/s visual/es y/o del pronóstico inicial",
              "kind": "label"
            }
          ],
          [
            {
              "id": "t12_r3_c0",
              "widthPct": 100.0,
              "rowSpan": 1,
              "vMerge": null,
              "fill": "D6E3BC",
              "bold": true,
              "align": "left",
              "text": "B. Describa los progresos del/la estudiante en el área de ORIENTACION Y MOVILIDAD",
              "kind": "banner"
            }
          ],
          [
            {
              "id": "t12_r4_c0",
              "widthPct": 50.0,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "En la orientación:",
              "kind": "prompt_input",
              "fieldKey": "t12_r4_c0"
            },
            {
              "id": "t12_r4_c1",
              "widthPct": 50.0,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "En la movilidad:",
              "kind": "prompt_input",
              "fieldKey": "t12_r4_c1"
            }
          ],
          [
            {
              "id": "t12_r5_c0",
              "widthPct": 100.0,
              "rowSpan": 1,
              "vMerge": null,
              "fill": "EAF1DD",
              "bold": true,
              "align": "left",
              "text": "- Señale aquellos aspectos en estas áreas a los cuales dar énfasis durante el próximo periodo académico",
              "kind": "label"
            }
          ],
          [
            {
              "id": "t12_r6_c0",
              "widthPct": 100.0,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "",
              "kind": "input",
              "fieldKey": "t12_r6_c0",
              "placeholder": "C.- Describa los progresos del/la estudiante respecto a las ACTIVIDADES DE LA VIDA DIARIA",
              "multiline": true
            }
          ],
          [
            {
              "id": "t12_r7_c0",
              "widthPct": 100.0,
              "rowSpan": 1,
              "vMerge": null,
              "fill": "D6E3BC",
              "bold": true,
              "align": "left",
              "text": "C.- Describa los progresos del/la estudiante respecto a las ACTIVIDADES DE LA VIDA DIARIA",
              "kind": "banner"
            }
          ],
          [
            {
              "id": "t12_r8_c0",
              "widthPct": 100.0,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "Considere autonomía, autocuidado, manejo de dinero, entre otros aspectos relevantes para el/la estudiante",
              "kind": "prompt_input",
              "fieldKey": "t12_r8_c0",
              "multiline": true
            }
          ],
          [
            {
              "id": "t12_r9_c0",
              "widthPct": 100.0,
              "rowSpan": 1,
              "vMerge": null,
              "fill": "EAF1DD",
              "bold": true,
              "align": "left",
              "text": "- Señale aquellos aspectos en estas áreas a los cuales dar énfasis durante el próximo periodo académico",
              "kind": "label"
            }
          ],
          [
            {
              "id": "t12_r10_c0",
              "widthPct": 100.0,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "",
              "kind": "input",
              "fieldKey": "t12_r10_c0",
              "placeholder": "D.- Describa los progresos del/la estudiante respecto a las CONDICIONES PARA EL APRENDIZAJE",
              "multiline": true
            }
          ],
          [
            {
              "id": "t12_r11_c0",
              "widthPct": 100.0,
              "rowSpan": 1,
              "vMerge": null,
              "fill": "D6E3BC",
              "bold": true,
              "align": "left",
              "text": "D.- Describa los progresos del/la estudiante respecto a las CONDICIONES PARA EL APRENDIZAJE",
              "kind": "banner"
            }
          ],
          [
            {
              "id": "t12_r12_c0",
              "widthPct": 50.0,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "Respecto a la visión funcional",
              "kind": "label"
            },
            {
              "id": "t12_r12_c1",
              "widthPct": 50.0,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "Respecto del dominio signográfico (braille, estenografía, ábaco, u otros)",
              "kind": "label"
            }
          ],
          [
            {
              "id": "t12_r13_c0",
              "widthPct": 50.0,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "",
              "kind": "input",
              "fieldKey": "t12_r13_c0",
              "placeholder": "Respecto a su disposición y motivación para aprender"
            },
            {
              "id": "t12_r13_c1",
              "widthPct": 50.0,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "",
              "kind": "input",
              "fieldKey": "t12_r13_c1",
              "placeholder": "Respecto del dominio signográfico (braille, esteno"
            }
          ],
          [
            {
              "id": "t12_r14_c0",
              "widthPct": 100.0,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "Respecto a su disposición y motivación para aprender",
              "kind": "label"
            }
          ],
          [
            {
              "id": "t12_r15_c0",
              "widthPct": 100.0,
              "rowSpan": 1,
              "vMerge": null,
              "fill": "EAF1DD",
              "bold": true,
              "align": "left",
              "text": "- Señale aquellos aspectos de esta área a los cuales dar énfasis durante el próximo periodo académico",
              "kind": "label"
            }
          ],
          [
            {
              "id": "t12_r16_c0",
              "widthPct": 100.0,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "",
              "kind": "input",
              "fieldKey": "t12_r16_c0",
              "placeholder": "Escriba aquí su respuesta...",
              "multiline": true
            }
          ]
        ]
      },
      {
        "tableIndex": 13,
        "rows": [
          [
            {
              "id": "t13_r0_c0",
              "widthPct": 73.95,
              "rowSpan": 1,
              "vMerge": null,
              "fill": "9BBB59",
              "bold": true,
              "align": "left",
              "text": "III  EVALUACIÓN DE LOS APOYOS",
              "kind": "banner"
            },
            {
              "id": "t13_r0_c1",
              "widthPct": 26.05,
              "rowSpan": 1,
              "vMerge": null,
              "fill": "C2D69B",
              "bold": true,
              "align": "left",
              "text": "RUN estudiante:",
              "kind": "banner",
              "fieldKey": "t13_r0_c1_run",
              "autoFill": "estudiante.rut"
            }
          ],
          [
            {
              "id": "t13_r1_c0",
              "widthPct": 100.0,
              "rowSpan": 1,
              "vMerge": null,
              "fill": "C2D69B",
              "bold": true,
              "align": "left",
              "text": "1. Describa la efectividad de los distintos tipos de apoyos implementados durante el período evaluado, destacando los más relevantes para el aprendizaje.  Señale aquellos apoyos a los que se debe dar continuidad y aquellos que deben ser replanteados.",
              "kind": "banner"
            }
          ],
          [
            {
              "id": "t13_r2_c0",
              "widthPct": 25.0,
              "rowSpan": 2,
              "vMerge": "restart",
              "fill": "EAF1DD",
              "bold": true,
              "align": "center",
              "text": "Tipo de Apoyo",
              "kind": "label"
            },
            {
              "id": "t13_r2_c1",
              "widthPct": 32.13,
              "rowSpan": 2,
              "vMerge": "restart",
              "fill": "EAF1DD",
              "bold": true,
              "align": "center",
              "text": "Efectividad",
              "kind": "label"
            },
            {
              "id": "t13_r2_c2",
              "widthPct": 14.02,
              "rowSpan": 1,
              "vMerge": null,
              "fill": "EAF1DD",
              "bold": true,
              "align": "center",
              "text": "Continuidad",
              "kind": "label"
            },
            {
              "id": "t13_r2_c3",
              "widthPct": 28.85,
              "rowSpan": 2,
              "vMerge": "restart",
              "fill": "EAF1DD",
              "bold": true,
              "align": "center",
              "text": "Observaciones",
              "kind": "label"
            }
          ],
          [
            {
              "id": "t13_r3_c0",
              "widthPct": 25.0,
              "rowSpan": 1,
              "vMerge": "continue",
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "",
              "kind": "label"
            },
            {
              "id": "t13_r3_c1",
              "widthPct": 32.13,
              "rowSpan": 1,
              "vMerge": "continue",
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "",
              "kind": "label"
            },
            {
              "id": "t13_r3_c2",
              "widthPct": 7.01,
              "rowSpan": 1,
              "vMerge": null,
              "fill": "EAF1DD",
              "bold": true,
              "align": "center",
              "text": "SI",
              "kind": "label"
            },
            {
              "id": "t13_r3_c3",
              "widthPct": 7.01,
              "rowSpan": 1,
              "vMerge": null,
              "fill": "EAF1DD",
              "bold": true,
              "align": "center",
              "text": "NO",
              "kind": "label"
            },
            {
              "id": "t13_r3_c4",
              "widthPct": 28.85,
              "rowSpan": 1,
              "vMerge": "continue",
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "",
              "kind": "label"
            }
          ],
          [
            {
              "id": "t13_r4_c0",
              "widthPct": 25.0,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": true,
              "align": "left",
              "text": "PERSONALES",
              "kind": "label"
            },
            {
              "id": "t13_r4_c1",
              "widthPct": 32.13,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "",
              "kind": "input",
              "fieldKey": "t13_r4_c1",
              "placeholder": "PERSONALES"
            },
            {
              "id": "t13_r4_c2",
              "widthPct": 7.01,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": true,
              "align": "center",
              "text": "☐",
              "kind": "checkbox_only",
              "checkboxes": [
                {
                  "key": "t13_r4_c2_cb0",
                  "label": ""
                }
              ]
            },
            {
              "id": "t13_r4_c3",
              "widthPct": 7.01,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": true,
              "align": "center",
              "text": "☐",
              "kind": "checkbox_only",
              "checkboxes": [
                {
                  "key": "t13_r4_c3_cb0",
                  "label": ""
                }
              ]
            },
            {
              "id": "t13_r4_c4",
              "widthPct": 28.85,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "",
              "kind": "input",
              "fieldKey": "t13_r4_c4"
            }
          ],
          [
            {
              "id": "t13_r5_c0",
              "widthPct": 25.0,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": true,
              "align": "left",
              "text": "CURRICULARES",
              "kind": "label"
            },
            {
              "id": "t13_r5_c1",
              "widthPct": 32.13,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "",
              "kind": "input",
              "fieldKey": "t13_r5_c1",
              "placeholder": "CURRICULARES"
            },
            {
              "id": "t13_r5_c2",
              "widthPct": 7.01,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": true,
              "align": "center",
              "text": "☐",
              "kind": "checkbox_only",
              "checkboxes": [
                {
                  "key": "t13_r5_c2_cb0",
                  "label": ""
                }
              ]
            },
            {
              "id": "t13_r5_c3",
              "widthPct": 7.01,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": true,
              "align": "center",
              "text": "☐",
              "kind": "checkbox_only",
              "checkboxes": [
                {
                  "key": "t13_r5_c3_cb0",
                  "label": ""
                }
              ]
            },
            {
              "id": "t13_r5_c4",
              "widthPct": 28.85,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "",
              "kind": "input",
              "fieldKey": "t13_r5_c4"
            }
          ],
          [
            {
              "id": "t13_r6_c0",
              "widthPct": 25.0,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": true,
              "align": "left",
              "text": "MEDIOS Y RECURSOS MATERIALES",
              "kind": "label"
            },
            {
              "id": "t13_r6_c1",
              "widthPct": 32.13,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "",
              "kind": "input",
              "fieldKey": "t13_r6_c1",
              "autoFill": "estudiante.cursoActual",
              "placeholder": "MEDIOS Y RECURSOS MATERIALES"
            },
            {
              "id": "t13_r6_c2",
              "widthPct": 7.01,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": true,
              "align": "center",
              "text": "☐",
              "kind": "checkbox_only",
              "checkboxes": [
                {
                  "key": "t13_r6_c2_cb0",
                  "label": ""
                }
              ]
            },
            {
              "id": "t13_r6_c3",
              "widthPct": 7.01,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": true,
              "align": "center",
              "text": "☐",
              "kind": "checkbox_only",
              "checkboxes": [
                {
                  "key": "t13_r6_c3_cb0",
                  "label": ""
                }
              ]
            },
            {
              "id": "t13_r6_c4",
              "widthPct": 28.85,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "",
              "kind": "input",
              "fieldKey": "t13_r6_c4"
            }
          ],
          [
            {
              "id": "t13_r7_c0",
              "widthPct": 25.0,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": true,
              "align": "left",
              "text": "ORGANIZATIVOS",
              "kind": "label"
            },
            {
              "id": "t13_r7_c1",
              "widthPct": 32.13,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "",
              "kind": "input",
              "fieldKey": "t13_r7_c1",
              "placeholder": "ORGANIZATIVOS"
            },
            {
              "id": "t13_r7_c2",
              "widthPct": 7.01,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": true,
              "align": "center",
              "text": "☐",
              "kind": "checkbox_only",
              "checkboxes": [
                {
                  "key": "t13_r7_c2_cb0",
                  "label": ""
                }
              ]
            },
            {
              "id": "t13_r7_c3",
              "widthPct": 7.01,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": true,
              "align": "center",
              "text": "☐",
              "kind": "checkbox_only",
              "checkboxes": [
                {
                  "key": "t13_r7_c3_cb0",
                  "label": ""
                }
              ]
            },
            {
              "id": "t13_r7_c4",
              "widthPct": 28.85,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "",
              "kind": "input",
              "fieldKey": "t13_r7_c4"
            }
          ],
          [
            {
              "id": "t13_r8_c0",
              "widthPct": 25.0,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": true,
              "align": "left",
              "text": "FAMILIARES",
              "kind": "label"
            },
            {
              "id": "t13_r8_c1",
              "widthPct": 32.13,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "",
              "kind": "input",
              "fieldKey": "t13_r8_c1",
              "placeholder": "FAMILIARES"
            },
            {
              "id": "t13_r8_c2",
              "widthPct": 7.01,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": true,
              "align": "center",
              "text": "☐",
              "kind": "checkbox_only",
              "checkboxes": [
                {
                  "key": "t13_r8_c2_cb0",
                  "label": ""
                }
              ]
            },
            {
              "id": "t13_r8_c3",
              "widthPct": 7.01,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": true,
              "align": "center",
              "text": "☐",
              "kind": "checkbox_only",
              "checkboxes": [
                {
                  "key": "t13_r8_c3_cb0",
                  "label": ""
                }
              ]
            },
            {
              "id": "t13_r8_c4",
              "widthPct": 28.85,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "",
              "kind": "input",
              "fieldKey": "t13_r8_c4"
            }
          ],
          [
            {
              "id": "t13_r9_c0",
              "widthPct": 25.0,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": true,
              "align": "left",
              "text": "OTROS APOYOS\nIndique cuál:",
              "kind": "prompt_input",
              "fieldKey": "t13_r9_c0_otro",
              "placeholder": "Indique cuál..."
            },
            {
              "id": "t13_r9_c1",
              "widthPct": 32.13,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "",
              "kind": "input",
              "fieldKey": "t13_r9_c1",
              "placeholder": "OTROS APOYOS\nIndique cuál:"
            },
            {
              "id": "t13_r9_c2",
              "widthPct": 7.01,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": true,
              "align": "center",
              "text": "☐",
              "kind": "checkbox_only",
              "checkboxes": [
                {
                  "key": "t13_r9_c2_cb0",
                  "label": ""
                }
              ]
            },
            {
              "id": "t13_r9_c3",
              "widthPct": 7.01,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": true,
              "align": "center",
              "text": "☐",
              "kind": "checkbox_only",
              "checkboxes": [
                {
                  "key": "t13_r9_c3_cb0",
                  "label": ""
                }
              ]
            },
            {
              "id": "t13_r9_c4",
              "widthPct": 28.85,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "",
              "kind": "input",
              "fieldKey": "t13_r9_c4"
            }
          ]
        ]
      },
      {
        "tableIndex": 14,
        "rows": [
          [
            {
              "id": "t14_r0_c0",
              "widthPct": 100.0,
              "rowSpan": 1,
              "vMerge": null,
              "fill": "C2D69B",
              "bold": true,
              "align": "left",
              "text": "2. ESTRATEGIAS",
              "kind": "banner"
            }
          ],
          [
            {
              "id": "t14_r1_c0",
              "widthPct": 49.98,
              "rowSpan": 1,
              "vMerge": null,
              "fill": "EAF1DD",
              "bold": true,
              "align": "left",
              "text": "Describa brevemente las estrategias de trabajo utilizadas por equipo de aula, otros profesionales y personas de la comunidad escolar que han resultado efectivas para proporcionar los apoyos y ajustar la respuesta educativa a las NEE del  alumno o alumna.",
              "kind": "label"
            },
            {
              "id": "t14_r1_c1",
              "widthPct": 50.02,
              "rowSpan": 1,
              "vMerge": null,
              "fill": "EAF1DD",
              "bold": true,
              "align": "left",
              "text": "Describa brevemente la efectividad de las estrategias de apoyo implementadas hacia la familia y las recomendaciones para el período escolar siguiente.",
              "kind": "label"
            }
          ],
          [
            {
              "id": "t14_r2_c0",
              "widthPct": 49.98,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "",
              "kind": "input",
              "fieldKey": "t14_r2_c0",
              "placeholder": "Describa brevemente las estrategias de trabajo uti"
            },
            {
              "id": "t14_r2_c1",
              "widthPct": 50.02,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "",
              "kind": "input",
              "fieldKey": "t14_r2_c1",
              "placeholder": "Describa brevemente la efectividad de las estrateg"
            }
          ]
        ]
      },
      {
        "tableIndex": 15,
        "rows": [
          [
            {
              "id": "t15_r0_c0",
              "widthPct": 100.0,
              "rowSpan": 1,
              "vMerge": null,
              "fill": "C2D69B",
              "bold": true,
              "align": "left",
              "text": "3. Describa brevemente los nuevos apoyos que se deben incorporar, para favorecer el aprendizaje y la participación del estudiante en el contexto escolar.",
              "kind": "banner"
            }
          ],
          [
            {
              "id": "t15_r1_c0",
              "widthPct": 100.0,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "",
              "kind": "input",
              "fieldKey": "t15_r1_c0",
              "autoFill": "estudiante.cursoActual",
              "placeholder": "COMENTARIOS, OBSERVACIONES Y SUGERENCIAS PARA EL PRÓXIMO PERÍODO (Señalar si el/la estudiante será o no promovido/a, e indicar curso o nivel, y las razones de la permanencia o promoción):",
              "multiline": true
            }
          ],
          [
            {
              "id": "t15_r2_c0",
              "widthPct": 100.0,
              "rowSpan": 1,
              "vMerge": null,
              "fill": "D6E3BC",
              "bold": true,
              "align": "left",
              "text": "COMENTARIOS, OBSERVACIONES Y SUGERENCIAS PARA EL PRÓXIMO PERÍODO (Señalar si el/la estudiante será o no promovido/a, e indicar curso o nivel, y las razones de la permanencia o promoción):",
              "kind": "prompt_input",
              "fieldKey": "t15_r2_c0",
              "multiline": true
            }
          ],
          [
            {
              "id": "t15_r3_c0",
              "widthPct": 100.0,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "",
              "kind": "input",
              "fieldKey": "t15_r3_c0",
              "placeholder": "Escriba aquí su respuesta...",
              "multiline": true
            }
          ]
        ]
      }
    ]
  },
  "DISC_AUDITIVA": {
    "codigo": "DISC_AUDITIVA",
    "tipoNee": "NEEP",
    "nombreCorto": "Discapacidad Auditiva",
    "tituloOficial": "FORMULARIO ÚNICO SÍNTESIS DE REEVALUACIÓN - DISCAPACIDAD AUDITIVA",
    "subtituloNormativo": "Reevaluación Integral de Necesidades Educativas Especiales. Decreto Supremo Nº 170/2009",
    "footerLegal": "LOS DATOS DE ESTE DOCUMENTO SON CONFIDENCIALES SU DIVULGACIÓN O USO INDEBIDO SERÁ PENADO POR LA LEY",
    "intro": [
      "La evaluación de la efectividad de la respuesta educativa implementada para el/la estudiante debe ser realizada colaborativamente por el equipo de profesionales. Este formulario, debe considerar la información del progreso del alumno/a recogida en el proceso de REEVALUACIÓN."
    ],
    "palette": {
      "primary": "#9BBB59",
      "secondary": "#C2D69B",
      "tertiary": "#EAF1DD"
    },
    "tables": [
      {
        "tableIndex": 0,
        "rows": [
          [
            {
              "id": "t0_r0_c0",
              "widthPct": 100.0,
              "rowSpan": 1,
              "vMerge": null,
              "fill": "9BBB59",
              "bold": true,
              "align": "left",
              "text": "I  SÍNTESIS GENERAL DE REEVALUACIÓN",
              "kind": "banner"
            }
          ]
        ]
      },
      {
        "tableIndex": 1,
        "rows": [
          [
            {
              "id": "t1_r0_c0",
              "widthPct": 100.0,
              "rowSpan": 1,
              "vMerge": null,
              "fill": "C2D69B",
              "bold": true,
              "align": "left",
              "text": "1. DATOS DE INDENTIFICACIÓN (Escriba con letra legible o marque con una equis (X) según corresponda)",
              "kind": "banner"
            }
          ],
          [
            {
              "id": "t1_r1_c0",
              "widthPct": 100.0,
              "rowSpan": 1,
              "vMerge": null,
              "fill": "D6E3BC",
              "bold": true,
              "align": "left",
              "text": "DEL ESTUDIANTE",
              "kind": "banner"
            }
          ],
          [
            {
              "id": "t1_r2_c0",
              "widthPct": 74.74,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "",
              "kind": "input",
              "fieldKey": "t1_r2_c0",
              "autoFill": "estudiante.nombre",
              "placeholder": "Nombres y Apellidos",
              "multiline": true
            },
            {
              "id": "t1_r2_c1",
              "widthPct": 25.26,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "",
              "kind": "input",
              "fieldKey": "t1_r2_c1",
              "autoFill": "estudiante.rut",
              "placeholder": "RUN"
            }
          ],
          [
            {
              "id": "t1_r3_c0",
              "widthPct": 74.74,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "Nombres y Apellidos",
              "kind": "label"
            },
            {
              "id": "t1_r3_c1",
              "widthPct": 25.26,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "RUN",
              "kind": "label"
            }
          ],
          [
            {
              "id": "t1_r4_c0",
              "widthPct": 21.96,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "",
              "kind": "input",
              "fieldKey": "t1_r4_c0",
              "autoFill": "estudiante.fechaNacimiento",
              "placeholder": "Fecha nacimiento (dd/mm/aaaa)"
            },
            {
              "id": "t1_r4_c1",
              "widthPct": 18.06,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "",
              "kind": "input",
              "fieldKey": "t1_r4_c1",
              "autoFill": "estudiante.edad",
              "placeholder": "Edad (en años y meses)"
            },
            {
              "id": "t1_r4_c2",
              "widthPct": 40.31,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "Vía  de comunicación:",
              "kind": "prompt_input",
              "fieldKey": "t1_r4_c2"
            },
            {
              "id": "t1_r4_c3",
              "widthPct": 19.67,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "",
              "kind": "input",
              "fieldKey": "t1_r4_c3",
              "autoFill": "estudiante.cursoActual",
              "placeholder": "Curso / Nivel educativo"
            }
          ],
          [
            {
              "id": "t1_r5_c0",
              "widthPct": 21.96,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "Fecha nacimiento (dd/mm/aaaa)",
              "kind": "label"
            },
            {
              "id": "t1_r5_c1",
              "widthPct": 18.06,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "Edad (en años y meses)",
              "kind": "label"
            },
            {
              "id": "t1_r5_c2",
              "widthPct": 40.31,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "☐ Oral  ☐ lengua señas  ☐ otra",
              "kind": "checkbox_only",
              "checkboxes": [
                {
                  "key": "t1_r5_c2_cb0",
                  "label": "Oral"
                },
                {
                  "key": "t1_r5_c2_cb1",
                  "label": "lengua señas"
                },
                {
                  "key": "t1_r5_c2_cb2",
                  "label": "otra"
                }
              ]
            },
            {
              "id": "t1_r5_c3",
              "widthPct": 19.67,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "Curso / Nivel educativo",
              "kind": "label"
            }
          ],
          [
            {
              "id": "t1_r6_c0",
              "widthPct": 45.58,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "",
              "kind": "input",
              "fieldKey": "t1_r6_c0",
              "autoFill": "establecimiento.nombre",
              "placeholder": "Establecimiento Educacional al que asiste"
            },
            {
              "id": "t1_r6_c1",
              "widthPct": 12.51,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "",
              "kind": "input",
              "fieldKey": "t1_r6_c1",
              "autoFill": "establecimiento.rbd",
              "placeholder": "RBD"
            },
            {
              "id": "t1_r6_c2",
              "widthPct": 41.91,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "",
              "kind": "input",
              "fieldKey": "t1_r6_c2",
              "autoFill": "establecimiento.director",
              "placeholder": "Nombre Director"
            }
          ],
          [
            {
              "id": "t1_r7_c0",
              "widthPct": 45.58,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "Establecimiento Educacional al que asiste",
              "kind": "label"
            },
            {
              "id": "t1_r7_c1",
              "widthPct": 12.51,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "RBD",
              "kind": "label"
            },
            {
              "id": "t1_r7_c2",
              "widthPct": 41.91,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "Nombre Director",
              "kind": "label"
            }
          ]
        ]
      },
      {
        "tableIndex": 2,
        "rows": [
          [
            {
              "id": "t2_r0_c0",
              "widthPct": 100.0,
              "rowSpan": 1,
              "vMerge": null,
              "fill": "D6E3BC",
              "bold": true,
              "align": "left",
              "text": "DE LOS PROFESIONALES",
              "kind": "banner"
            }
          ],
          [
            {
              "id": "t2_r1_c0",
              "widthPct": 100.0,
              "rowSpan": 1,
              "vMerge": null,
              "fill": "EAF1DD",
              "bold": true,
              "align": "left",
              "text": "Profesional responsable del proceso de REEVALUACIÓN integral del estudiante.",
              "kind": "prompt_input",
              "fieldKey": "t2_r1_c0",
              "multiline": true
            }
          ],
          [
            {
              "id": "t2_r2_c0",
              "widthPct": 74.77,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "",
              "kind": "input",
              "fieldKey": "t2_r2_c0",
              "autoFill": "profesional.nombre",
              "placeholder": "Nombres y Apellidos",
              "multiline": true
            },
            {
              "id": "t2_r2_c1",
              "widthPct": 25.23,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "",
              "kind": "input",
              "fieldKey": "t2_r2_c1",
              "autoFill": "profesional.rut",
              "placeholder": "RUN"
            }
          ],
          [
            {
              "id": "t2_r3_c0",
              "widthPct": 74.77,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "Nombres y Apellidos",
              "kind": "label"
            },
            {
              "id": "t2_r3_c1",
              "widthPct": 25.23,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "RUN",
              "kind": "label"
            }
          ],
          [
            {
              "id": "t2_r4_c0",
              "widthPct": 33.6,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "",
              "kind": "input",
              "fieldKey": "t2_r4_c0",
              "autoFill": "profesional.profesion",
              "placeholder": "Profesión/ Especialidad"
            },
            {
              "id": "t2_r4_c1",
              "widthPct": 37.0,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "",
              "kind": "input",
              "fieldKey": "t2_r4_c1",
              "autoFill": "profesional.cargo",
              "placeholder": "Cargo"
            },
            {
              "id": "t2_r4_c2",
              "widthPct": 29.39,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "",
              "kind": "input",
              "fieldKey": "t2_r4_c2",
              "autoFill": "profesional.telefono",
              "placeholder": "Fono contacto"
            }
          ],
          [
            {
              "id": "t2_r5_c0",
              "widthPct": 33.6,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "Profesión/ Especialidad",
              "kind": "label"
            },
            {
              "id": "t2_r5_c1",
              "widthPct": 37.0,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "Cargo",
              "kind": "label"
            },
            {
              "id": "t2_r5_c2",
              "widthPct": 29.39,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "Fono contacto",
              "kind": "label"
            }
          ],
          [
            {
              "id": "t2_r6_c0",
              "widthPct": 48.36,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "",
              "kind": "input",
              "fieldKey": "t2_r6_c0",
              "autoFill": "profesional.email",
              "placeholder": "E-mail contacto"
            },
            {
              "id": "t2_r6_c1",
              "widthPct": 26.03,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "",
              "kind": "input",
              "fieldKey": "t2_r6_c1",
              "autoFill": "profesional.firma",
              "placeholder": "Firma profesional"
            },
            {
              "id": "t2_r6_c2",
              "widthPct": 25.61,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "",
              "kind": "input",
              "fieldKey": "t2_r6_c2",
              "autoFill": "fechaHoy",
              "placeholder": "Fecha de registro de la información"
            }
          ],
          [
            {
              "id": "t2_r7_c0",
              "widthPct": 48.36,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "E-mail contacto",
              "kind": "label"
            },
            {
              "id": "t2_r7_c1",
              "widthPct": 26.03,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "Firma profesional",
              "kind": "label"
            },
            {
              "id": "t2_r7_c2",
              "widthPct": 25.61,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "Fecha de registro de la información",
              "kind": "label"
            }
          ]
        ]
      },
      {
        "tableIndex": 3,
        "rows": [
          [
            {
              "id": "t3_r0_c0",
              "widthPct": 100.0,
              "rowSpan": 1,
              "vMerge": null,
              "fill": "EAF1DD",
              "bold": true,
              "align": "left",
              "text": "Profesional/les que han participado en el proceso de entrega de apoyos al estudiante durante el período que se evalúa (profesores, especialistas, familiares, asistentes, compañeros de curso, el propio estudiante, otros).",
              "kind": "label"
            }
          ],
          [
            {
              "id": "t3_r1_c0",
              "widthPct": 35.85,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "Profesionales (Nombre completo)",
              "kind": "label"
            },
            {
              "id": "t3_r1_c1",
              "widthPct": 20.86,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "Profesión/ Especialidad/ Cargo",
              "kind": "label"
            },
            {
              "id": "t3_r1_c2",
              "widthPct": 29.21,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "center",
              "text": "Fono/E-mail",
              "kind": "label"
            },
            {
              "id": "t3_r1_c3",
              "widthPct": 14.08,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "Registro profesional",
              "kind": "label"
            }
          ],
          [
            {
              "id": "t3_r2_c0",
              "widthPct": 35.85,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "",
              "kind": "input",
              "fieldKey": "t3_r2_c0",
              "autoFill": "equipo.row0.nombre",
              "placeholder": "Profesionales (Nombre completo)"
            },
            {
              "id": "t3_r2_c1",
              "widthPct": 20.86,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "",
              "kind": "input",
              "fieldKey": "t3_r2_c1",
              "autoFill": "equipo.row0.especialidad",
              "placeholder": "Profesión/ Especialidad/ Cargo"
            },
            {
              "id": "t3_r2_c2",
              "widthPct": 29.21,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "",
              "kind": "input",
              "fieldKey": "t3_r2_c2",
              "autoFill": "equipo.row0.contacto",
              "placeholder": "Fono/E-mail"
            },
            {
              "id": "t3_r2_c3",
              "widthPct": 14.08,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "",
              "kind": "input",
              "fieldKey": "t3_r2_c3",
              "autoFill": "equipo.row0.registro",
              "placeholder": "Registro profesional"
            }
          ],
          [
            {
              "id": "t3_r3_c0",
              "widthPct": 35.85,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "",
              "kind": "input",
              "fieldKey": "t3_r3_c0",
              "autoFill": "equipo.row1.nombre"
            },
            {
              "id": "t3_r3_c1",
              "widthPct": 20.86,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "",
              "kind": "input",
              "fieldKey": "t3_r3_c1",
              "autoFill": "equipo.row1.especialidad"
            },
            {
              "id": "t3_r3_c2",
              "widthPct": 29.21,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "",
              "kind": "input",
              "fieldKey": "t3_r3_c2",
              "autoFill": "equipo.row1.contacto"
            },
            {
              "id": "t3_r3_c3",
              "widthPct": 14.08,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "",
              "kind": "input",
              "fieldKey": "t3_r3_c3",
              "autoFill": "equipo.row1.registro"
            }
          ],
          [
            {
              "id": "t3_r4_c0",
              "widthPct": 35.85,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "",
              "kind": "input",
              "fieldKey": "t3_r4_c0",
              "autoFill": "equipo.row2.nombre"
            },
            {
              "id": "t3_r4_c1",
              "widthPct": 20.86,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "",
              "kind": "input",
              "fieldKey": "t3_r4_c1",
              "autoFill": "equipo.row2.especialidad"
            },
            {
              "id": "t3_r4_c2",
              "widthPct": 29.21,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "",
              "kind": "input",
              "fieldKey": "t3_r4_c2",
              "autoFill": "equipo.row2.contacto"
            },
            {
              "id": "t3_r4_c3",
              "widthPct": 14.08,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "",
              "kind": "input",
              "fieldKey": "t3_r4_c3",
              "autoFill": "equipo.row2.registro"
            }
          ],
          [
            {
              "id": "t3_r5_c0",
              "widthPct": 35.85,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "",
              "kind": "input",
              "fieldKey": "t3_r5_c0",
              "autoFill": "equipo.row3.nombre"
            },
            {
              "id": "t3_r5_c1",
              "widthPct": 20.86,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "",
              "kind": "input",
              "fieldKey": "t3_r5_c1",
              "autoFill": "equipo.row3.especialidad"
            },
            {
              "id": "t3_r5_c2",
              "widthPct": 29.21,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "",
              "kind": "input",
              "fieldKey": "t3_r5_c2",
              "autoFill": "equipo.row3.contacto"
            },
            {
              "id": "t3_r5_c3",
              "widthPct": 14.08,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "",
              "kind": "input",
              "fieldKey": "t3_r5_c3",
              "autoFill": "equipo.row3.registro"
            }
          ],
          [
            {
              "id": "t3_r6_c0",
              "widthPct": 35.85,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "",
              "kind": "input",
              "fieldKey": "t3_r6_c0",
              "autoFill": "equipo.row4.nombre"
            },
            {
              "id": "t3_r6_c1",
              "widthPct": 20.86,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "",
              "kind": "input",
              "fieldKey": "t3_r6_c1",
              "autoFill": "equipo.row4.especialidad"
            },
            {
              "id": "t3_r6_c2",
              "widthPct": 29.21,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "",
              "kind": "input",
              "fieldKey": "t3_r6_c2",
              "autoFill": "equipo.row4.contacto"
            },
            {
              "id": "t3_r6_c3",
              "widthPct": 14.08,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "",
              "kind": "input",
              "fieldKey": "t3_r6_c3",
              "autoFill": "equipo.row4.registro"
            }
          ]
        ]
      },
      {
        "tableIndex": 4,
        "rows": [
          [
            {
              "id": "t4_r0_c0",
              "widthPct": 100.0,
              "rowSpan": 1,
              "vMerge": null,
              "fill": "C2D69B",
              "bold": true,
              "align": "left",
              "text": "2. SÍNTESIS DE LA REEVALUACIÓN DIAGNÓSTICA",
              "kind": "banner"
            }
          ],
          [
            {
              "id": "t4_r1_c0",
              "widthPct": 87.45,
              "rowSpan": 1,
              "vMerge": null,
              "fill": "D6E3BC",
              "bold": true,
              "align": "left",
              "text": "A. Marque con una equis (X) el diagnóstico actual del estudiante\n(El último diagnóstico en caso de una pérdida auditiva progresiva o indicación expresa  de una nueva evaluación diagnóstica)",
              "kind": "banner"
            },
            {
              "id": "t4_r1_c1",
              "widthPct": 12.55,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": true,
              "align": "center",
              "text": "",
              "kind": "input",
              "fieldKey": "t4_r1_c1",
              "autoFill": "expediente.fechaEmisionDiagnostico",
              "placeholder": "Fecha emisión\ndel diagnóstico"
            }
          ],
          [
            {
              "id": "t4_r2_c0",
              "widthPct": 31.6,
              "rowSpan": 1,
              "vMerge": null,
              "fill": "EAF1DD",
              "bold": true,
              "align": "left",
              "text": "☐  Hipoacusia Moderada",
              "kind": "checkbox_only",
              "checkboxes": [
                {
                  "key": "t4_r2_c0_cb0",
                  "label": "Hipoacusia Moderada"
                }
              ]
            },
            {
              "id": "t4_r2_c1",
              "widthPct": 26.99,
              "rowSpan": 1,
              "vMerge": null,
              "fill": "EAF1DD",
              "bold": true,
              "align": "left",
              "text": "☐ Hipoacusia Severa",
              "kind": "checkbox_only",
              "checkboxes": [
                {
                  "key": "t4_r2_c1_cb0",
                  "label": "Hipoacusia Severa"
                }
              ]
            },
            {
              "id": "t4_r2_c2",
              "widthPct": 28.86,
              "rowSpan": 1,
              "vMerge": null,
              "fill": "EAF1DD",
              "bold": true,
              "align": "left",
              "text": "☐ Sordera",
              "kind": "checkbox_only",
              "checkboxes": [
                {
                  "key": "t4_r2_c2_cb0",
                  "label": "Sordera"
                }
              ]
            },
            {
              "id": "t4_r2_c3",
              "widthPct": 12.55,
              "rowSpan": 2,
              "vMerge": "restart",
              "fill": "EAF1DD",
              "bold": false,
              "align": "center",
              "text": "Fecha emisión\ndel diagnóstico",
              "kind": "label"
            }
          ],
          [
            {
              "id": "t4_r3_c0",
              "widthPct": 87.45,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "Marque el/los criterios diagnósticos que presenten alguna variación",
              "kind": "label"
            },
            {
              "id": "t4_r3_c1",
              "widthPct": 12.55,
              "rowSpan": 1,
              "vMerge": "continue",
              "fill": "EAF1DD",
              "bold": false,
              "align": "left",
              "text": "",
              "kind": "label"
            }
          ],
          [
            {
              "id": "t4_r4_c0",
              "widthPct": 100.0,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": true,
              "align": "left",
              "text": "☐  Su capacidad auditiva presenta una pérdida igual o superior a 40 dB en ambos oídos.\n☐  Presenta limitaciones cuantitativas y cualitativas en la recepción, integración y manejo de la información auditiva.\n☐  Sus restos auditivos limitan su actividad y/o restringen su participación en situaciones cotidianas\n☐  Comparte características, valores y costumbres propias de la comunidad sorda\n☐  Es usuario/a de la lengua de señas chilena",
              "kind": "prompt_checkbox",
              "checkboxes": [
                {
                  "key": "t4_r4_c0_cb0",
                  "label": "Su capacidad auditiva presenta una pérdida igual o superior a 40 dB en ambo"
                },
                {
                  "key": "t4_r4_c0_cb1",
                  "label": "Presenta limitaciones cuantitativas y cualitativas en la recepción, integra"
                },
                {
                  "key": "t4_r4_c0_cb2",
                  "label": "Sus restos auditivos limitan su actividad y/o restringen su participación e"
                },
                {
                  "key": "t4_r4_c0_cb3",
                  "label": "Comparte características, valores y costumbres propias de la comunidad sord"
                },
                {
                  "key": "t4_r4_c0_cb4",
                  "label": "Es usuario/a de la lengua de señas chilena"
                }
              ],
              "fieldKey": "t4_r4_c0_txt",
              "placeholder": "Especificar..."
            }
          ]
        ]
      },
      {
        "tableIndex": 5,
        "rows": [
          [
            {
              "id": "t5_r0_c0",
              "widthPct": 53.95,
              "rowSpan": 1,
              "vMerge": null,
              "fill": "D6E3BC",
              "bold": true,
              "align": "left",
              "text": "B. Señale aquellos aspectos que han presentado alguna variación",
              "kind": "banner"
            },
            {
              "id": "t5_r0_c1",
              "widthPct": 46.05,
              "rowSpan": 1,
              "vMerge": null,
              "fill": "D6E3BC",
              "bold": true,
              "align": "left",
              "text": "Indique aquellos apoyos que se han replanteado",
              "kind": "banner"
            }
          ],
          [
            {
              "id": "t5_r1_c0",
              "widthPct": 53.95,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": true,
              "align": "left",
              "text": "Audición\n☐  Implementación auditiva\n☐  Funcionalidad auditiva",
              "kind": "checkbox_only",
              "checkboxes": [
                {
                  "key": "t5_r1_c0_cb0",
                  "label": "Implementación auditiva"
                },
                {
                  "key": "t5_r1_c0_cb1",
                  "label": "Funcionalidad auditiva"
                }
              ]
            },
            {
              "id": "t5_r1_c1",
              "widthPct": 46.05,
              "rowSpan": 3,
              "vMerge": "restart",
              "fill": null,
              "bold": true,
              "align": "left",
              "text": "☐ Personales\n☐ Curriculares\n☐ Medios y recursos materiales y/o tecnológicos\n☐ Organización y agrupamiento en el aula\n☐ Familiares\n☐ Otros (Indicar):",
              "kind": "checkbox_only",
              "checkboxes": [
                {
                  "key": "t5_r1_c1_cb0",
                  "label": "Personales"
                },
                {
                  "key": "t5_r1_c1_cb1",
                  "label": "Curriculares"
                },
                {
                  "key": "t5_r1_c1_cb2",
                  "label": "Medios y recursos materiales y/o tecnológicos"
                },
                {
                  "key": "t5_r1_c1_cb3",
                  "label": "Organización y agrupamiento en el aula"
                },
                {
                  "key": "t5_r1_c1_cb4",
                  "label": "Familiares"
                },
                {
                  "key": "t5_r1_c1_cb5",
                  "label": "Otros (Indicar):"
                }
              ]
            }
          ],
          [
            {
              "id": "t5_r2_c0",
              "widthPct": 53.95,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": true,
              "align": "left",
              "text": "Lenguaje y Comunicación\n☐  Expresión  ☐ Oral  ☐ Señas\n☐  Comprensión\n☐  Habilidades cognitivas\n☐  Habilidades comunicativas y sociales (nivel pragmático)",
              "kind": "checkbox_only",
              "checkboxes": [
                {
                  "key": "t5_r2_c0_cb0",
                  "label": "Expresión"
                },
                {
                  "key": "t5_r2_c0_cb1",
                  "label": "Oral"
                },
                {
                  "key": "t5_r2_c0_cb2",
                  "label": "Señas"
                },
                {
                  "key": "t5_r2_c0_cb3",
                  "label": "Comprensión"
                },
                {
                  "key": "t5_r2_c0_cb4",
                  "label": "Habilidades cognitivas"
                },
                {
                  "key": "t5_r2_c0_cb5",
                  "label": "Habilidades comunicativas y sociales (nivel pragmático)"
                }
              ]
            },
            {
              "id": "t5_r2_c1",
              "widthPct": 46.05,
              "rowSpan": 1,
              "vMerge": "continue",
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "",
              "kind": "label"
            }
          ],
          [
            {
              "id": "t5_r3_c0",
              "widthPct": 53.95,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "Condiciones para el aprendizaje\n☐  Habilidades perceptivovisuales\n☐  Vía y estilo de aprendizaje\n☐  Nivel lector y de comprensión lectora",
              "kind": "checkbox_only",
              "checkboxes": [
                {
                  "key": "t5_r3_c0_cb0",
                  "label": "Habilidades perceptivovisuales"
                },
                {
                  "key": "t5_r3_c0_cb1",
                  "label": "Vía y estilo de aprendizaje"
                },
                {
                  "key": "t5_r3_c0_cb2",
                  "label": "Nivel lector y de comprensión lectora"
                }
              ]
            },
            {
              "id": "t5_r3_c1",
              "widthPct": 46.05,
              "rowSpan": 1,
              "vMerge": "continue",
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "",
              "kind": "label"
            }
          ]
        ]
      },
      {
        "tableIndex": 6,
        "rows": [
          [
            {
              "id": "t6_r0_c0",
              "widthPct": 100.0,
              "rowSpan": 1,
              "vMerge": null,
              "fill": "D6E3BC",
              "bold": true,
              "align": "left",
              "text": "C. Resuma los avances y logros generales en el aprendizaje y participación del estudiante con los apoyos implementados.",
              "kind": "banner"
            }
          ],
          [
            {
              "id": "t6_r1_c0",
              "widthPct": 100.0,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "",
              "kind": "input",
              "fieldKey": "t6_r1_c0",
              "placeholder": "Escriba aquí su respuesta...",
              "multiline": true
            }
          ]
        ]
      },
      {
        "tableIndex": 7,
        "rows": [
          [
            {
              "id": "t7_r0_c0",
              "widthPct": 100.0,
              "rowSpan": 1,
              "vMerge": null,
              "fill": "C2D69B",
              "bold": true,
              "align": "left",
              "text": "3. DOCUMENTOS (EVIDENCIAS) DEL PROCESO DE REEVALUACIÓN QUE SE ADJUNTAN A ESTE FORMULARIO",
              "kind": "banner"
            }
          ],
          [
            {
              "id": "t7_r1_c0",
              "widthPct": 100.0,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": true,
              "align": "left",
              "text": "☐ Observación en el contexto escolar  ☐  Pauta/s de observación  ☐  Lista/s de cotejo  ☐ Otros:",
              "kind": "checkbox_only",
              "checkboxes": [
                {
                  "key": "t7_r1_c0_cb0",
                  "label": "Observación en el contexto escolar"
                },
                {
                  "key": "t7_r1_c0_cb1",
                  "label": "Pauta/s de observación"
                },
                {
                  "key": "t7_r1_c0_cb2",
                  "label": "Lista/s de cotejo"
                },
                {
                  "key": "t7_r1_c0_cb3",
                  "label": "Otros:"
                }
              ]
            }
          ],
          [
            {
              "id": "t7_r2_c0",
              "widthPct": 100.0,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": true,
              "align": "left",
              "text": "Certificados/Protocolos/ Informes:\n☐ Escolar  ☐ Social  ☐ Neurológico  ☐ Psicológico  ☐ Fonoaudiológico  ☐ Evaluación pedagógica  ☐ Psicopedagógica\n☐ Valoración de salud  ☐ Examen médico especialista (señale cuál)",
              "kind": "prompt_checkbox",
              "checkboxes": [
                {
                  "key": "t7_r2_c0_cb0",
                  "label": "Escolar"
                },
                {
                  "key": "t7_r2_c0_cb1",
                  "label": "Social"
                },
                {
                  "key": "t7_r2_c0_cb2",
                  "label": "Neurológico"
                },
                {
                  "key": "t7_r2_c0_cb3",
                  "label": "Psicológico"
                },
                {
                  "key": "t7_r2_c0_cb4",
                  "label": "Fonoaudiológico"
                },
                {
                  "key": "t7_r2_c0_cb5",
                  "label": "Evaluación pedagógica"
                },
                {
                  "key": "t7_r2_c0_cb6",
                  "label": "Psicopedagógica"
                },
                {
                  "key": "t7_r2_c0_cb7",
                  "label": "Valoración de salud"
                },
                {
                  "key": "t7_r2_c0_cb8",
                  "label": "Examen médico especialista (señale cuál)"
                }
              ],
              "fieldKey": "t7_r2_c0_txt",
              "placeholder": "Especificar..."
            }
          ],
          [
            {
              "id": "t7_r3_c0",
              "widthPct": 58.12,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": true,
              "align": "left",
              "text": "☐ Otro(s) (especificar):",
              "kind": "prompt_checkbox",
              "checkboxes": [
                {
                  "key": "t7_r3_c0_cb0",
                  "label": "Otro(s) (especificar):"
                }
              ],
              "fieldKey": "t7_r3_c0_txt",
              "placeholder": "Especificar..."
            },
            {
              "id": "t7_r3_c1",
              "widthPct": 41.88,
              "rowSpan": 1,
              "vMerge": null,
              "fill": "EAF1DD",
              "bold": true,
              "align": "left",
              "text": "Señale el número de documentos que se adjuntan:",
              "kind": "prompt_input",
              "fieldKey": "t7_r3_c1",
              "multiline": true
            }
          ]
        ]
      },
      {
        "tableIndex": 8,
        "rows": [
          [
            {
              "id": "t8_r0_c0",
              "widthPct": 71.58,
              "rowSpan": 1,
              "vMerge": null,
              "fill": "9BBB59",
              "bold": true,
              "align": "left",
              "text": "II  REEVALUACIÓN PSICOEDUCATIVA Y ESPECIALIZADA",
              "kind": "banner"
            },
            {
              "id": "t8_r0_c1",
              "widthPct": 28.42,
              "rowSpan": 1,
              "vMerge": null,
              "fill": "C2D69B",
              "bold": true,
              "align": "left",
              "text": "RUN estudiante:",
              "kind": "banner",
              "fieldKey": "t8_r0_c1_run",
              "autoFill": "estudiante.rut"
            }
          ]
        ]
      },
      {
        "tableIndex": 9,
        "rows": [
          [
            {
              "id": "t9_r0_c0",
              "widthPct": 100.0,
              "rowSpan": 1,
              "vMerge": null,
              "fill": "C2D69B",
              "bold": true,
              "align": "left",
              "text": "AVANCES EN EL CONTEXTO ESCOLAR",
              "kind": "banner"
            }
          ],
          [
            {
              "id": "t9_r1_c0",
              "widthPct": 100.0,
              "rowSpan": 1,
              "vMerge": null,
              "fill": "EAF1DD",
              "bold": true,
              "align": "left",
              "text": "Describa brevemente los progresos en el desempeño del o la estudiante de acuerdo a las Bases curriculares",
              "kind": "prompt_input",
              "fieldKey": "t9_r1_c0",
              "multiline": true
            }
          ],
          [
            {
              "id": "t9_r2_c0",
              "widthPct": 100.0,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": true,
              "align": "left",
              "text": "Refiérase a los principales aprendizajes  (curriculares y/o de desarrollo) logrados por el/la estudiante en las distintas asignaturas o ámbitos de aprendizaje con énfasis en el proceso lector y la redacción:",
              "kind": "prompt_input",
              "fieldKey": "t9_r2_c0",
              "multiline": true
            }
          ],
          [
            {
              "id": "t9_r3_c0",
              "widthPct": 100.0,
              "rowSpan": 1,
              "vMerge": null,
              "fill": "EAF1DD",
              "bold": true,
              "align": "left",
              "text": "Señale aprendizajes (curriculares y/o de desarrollo) no logrados y principales asignaturas  en las que el estudiante mantiene dificultades.",
              "kind": "label"
            }
          ],
          [
            {
              "id": "t9_r4_c0",
              "widthPct": 100.0,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "",
              "kind": "input",
              "fieldKey": "t9_r4_c0",
              "placeholder": "Describa brevemente los progresos del o la estudiante respecto de sus Habilidades para aprender y participar en la sala de clases u otro",
              "multiline": true
            }
          ],
          [
            {
              "id": "t9_r5_c0",
              "widthPct": 100.0,
              "rowSpan": 1,
              "vMerge": null,
              "fill": "EAF1DD",
              "bold": true,
              "align": "left",
              "text": "Describa brevemente los progresos del o la estudiante respecto de sus Habilidades para aprender y participar en la sala de clases u otro",
              "kind": "prompt_input",
              "fieldKey": "t9_r5_c0",
              "multiline": true
            }
          ],
          [
            {
              "id": "t9_r6_c0",
              "widthPct": 100.0,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "Señale logros relevantes o destacados y dificultades que presenta para participar en el contexto escolar (aulas, patio, otros) y familiar.",
              "kind": "prompt_input",
              "fieldKey": "t9_r6_c0",
              "multiline": true
            }
          ],
          [
            {
              "id": "t9_r7_c0",
              "widthPct": 100.0,
              "rowSpan": 1,
              "vMerge": null,
              "fill": "EAF1DD",
              "bold": true,
              "align": "left",
              "text": "Señale aquellos aspectos destacados que han favorecido al estudiante, respecto del curso y del establecimiento (disminución de barreras)",
              "kind": "label"
            }
          ],
          [
            {
              "id": "t9_r8_c0",
              "widthPct": 100.0,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "",
              "kind": "input",
              "fieldKey": "t9_r8_c0",
              "placeholder": "Escriba aquí su respuesta...",
              "multiline": true
            }
          ]
        ]
      },
      {
        "tableIndex": 10,
        "rows": [
          [
            {
              "id": "t10_r0_c0",
              "widthPct": 100.0,
              "rowSpan": 1,
              "vMerge": null,
              "fill": "C2D69B",
              "bold": true,
              "align": "left",
              "text": "AVANCES EN EL CONTEXTO FAMILIAR Y SOCIAL",
              "kind": "banner"
            }
          ],
          [
            {
              "id": "t10_r1_c0",
              "widthPct": 48.4,
              "rowSpan": 1,
              "vMerge": null,
              "fill": "EAF1DD",
              "bold": true,
              "align": "left",
              "text": "Describa aquellos aspectos destacados respecto a la participación de la familia en los progresos del estudiante",
              "kind": "label"
            },
            {
              "id": "t10_r1_c1",
              "widthPct": 51.6,
              "rowSpan": 1,
              "vMerge": null,
              "fill": "EAF1DD",
              "bold": true,
              "align": "left",
              "text": "Señale aquellos aspectos a los cuales dar énfasis en el próximo período",
              "kind": "prompt_input",
              "fieldKey": "t10_r1_c1",
              "multiline": true
            }
          ],
          [
            {
              "id": "t10_r2_c0",
              "widthPct": 48.4,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "",
              "kind": "input",
              "fieldKey": "t10_r2_c0",
              "placeholder": "Describa aquellos aspectos destacados respecto a l"
            },
            {
              "id": "t10_r2_c1",
              "widthPct": 51.6,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "",
              "kind": "input",
              "fieldKey": "t10_r2_c1",
              "placeholder": "Señale aquellos aspectos a los cuales dar énfasis "
            }
          ]
        ]
      },
      {
        "tableIndex": 11,
        "rows": [
          [
            {
              "id": "t11_r0_c0",
              "widthPct": 100.0,
              "rowSpan": 1,
              "vMerge": null,
              "fill": "C2D69B",
              "bold": true,
              "align": "left",
              "text": "AVANCES ESPECÍFICOS",
              "kind": "banner"
            }
          ],
          [
            {
              "id": "t11_r1_c0",
              "widthPct": 100.0,
              "rowSpan": 1,
              "vMerge": null,
              "fill": "D6E3BC",
              "bold": true,
              "align": "left",
              "text": "A. Describa los progresos del/la estudiante en el área de AUDICIÓN",
              "kind": "banner"
            }
          ],
          [
            {
              "id": "t11_r2_c0",
              "widthPct": 100.0,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "Señalar cambios respecto de la implementación auditiva y de la funcionalidad de la audición",
              "kind": "label"
            }
          ],
          [
            {
              "id": "t11_r3_c0",
              "widthPct": 100.0,
              "rowSpan": 1,
              "vMerge": null,
              "fill": "D6E3BC",
              "bold": true,
              "align": "left",
              "text": "B. Describa los progresos del/la estudiante en el área de COMUNICACIÓN",
              "kind": "banner"
            }
          ],
          [
            {
              "id": "t11_r4_c0",
              "widthPct": 100.0,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "En la expresión:",
              "kind": "prompt_input",
              "fieldKey": "t11_r4_c0",
              "multiline": true
            }
          ],
          [
            {
              "id": "t11_r5_c0",
              "widthPct": 100.0,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "En la comprensión:",
              "kind": "prompt_input",
              "fieldKey": "t11_r5_c0",
              "multiline": true
            }
          ],
          [
            {
              "id": "t11_r6_c0",
              "widthPct": 100.0,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "En el nivel pragmático:",
              "kind": "prompt_input",
              "fieldKey": "t11_r6_c0",
              "multiline": true
            }
          ],
          [
            {
              "id": "t11_r7_c0",
              "widthPct": 100.0,
              "rowSpan": 1,
              "vMerge": null,
              "fill": "EAF1DD",
              "bold": true,
              "align": "left",
              "text": "- Señale aquellos aspectos en estas áreas a los cuales dar énfasis durante el próximo periodo académico",
              "kind": "label"
            }
          ],
          [
            {
              "id": "t11_r8_c0",
              "widthPct": 100.0,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "",
              "kind": "input",
              "fieldKey": "t11_r8_c0",
              "placeholder": "D.- Describa los progresos del/la estudiante respecto a las CONDICIONES PARA EL APRENDIZAJE",
              "multiline": true
            }
          ],
          [
            {
              "id": "t11_r9_c0",
              "widthPct": 100.0,
              "rowSpan": 1,
              "vMerge": null,
              "fill": "D6E3BC",
              "bold": true,
              "align": "left",
              "text": "D.- Describa los progresos del/la estudiante respecto a las CONDICIONES PARA EL APRENDIZAJE",
              "kind": "banner"
            }
          ],
          [
            {
              "id": "t11_r10_c0",
              "widthPct": 100.0,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": true,
              "align": "left",
              "text": "Respecto a las habilidades perceptivo-visuales en las que ha progresado el/la estudiante",
              "kind": "label"
            }
          ],
          [
            {
              "id": "t11_r11_c0",
              "widthPct": 100.0,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "",
              "kind": "input",
              "fieldKey": "t11_r11_c0",
              "placeholder": "Respecto a su disposición y motivación para aprender",
              "multiline": true
            }
          ],
          [
            {
              "id": "t11_r12_c0",
              "widthPct": 100.0,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "Respecto a su disposición y motivación para aprender",
              "kind": "label"
            }
          ],
          [
            {
              "id": "t11_r13_c0",
              "widthPct": 100.0,
              "rowSpan": 1,
              "vMerge": null,
              "fill": "EAF1DD",
              "bold": true,
              "align": "left",
              "text": "- Señale aquellos aspectos de esta área a los cuales dar énfasis durante el próximo periodo académico",
              "kind": "label"
            }
          ],
          [
            {
              "id": "t11_r14_c0",
              "widthPct": 100.0,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "",
              "kind": "input",
              "fieldKey": "t11_r14_c0",
              "placeholder": "Escriba aquí su respuesta...",
              "multiline": true
            }
          ]
        ]
      },
      {
        "tableIndex": 12,
        "rows": [
          [
            {
              "id": "t12_r0_c0",
              "widthPct": 79.09,
              "rowSpan": 1,
              "vMerge": null,
              "fill": "9BBB59",
              "bold": true,
              "align": "left",
              "text": "III  EVALUACIÓN DE LOS APOYOS",
              "kind": "banner"
            },
            {
              "id": "t12_r0_c1",
              "widthPct": 20.91,
              "rowSpan": 1,
              "vMerge": null,
              "fill": "C2D69B",
              "bold": true,
              "align": "left",
              "text": "RUN estudiante:",
              "kind": "banner",
              "fieldKey": "t12_r0_c1_run",
              "autoFill": "estudiante.rut"
            }
          ],
          [
            {
              "id": "t12_r1_c0",
              "widthPct": 100.0,
              "rowSpan": 1,
              "vMerge": null,
              "fill": "C2D69B",
              "bold": true,
              "align": "left",
              "text": "1. Describa la efectividad de los distintos tipos de apoyos implementados durante el período evaluado, destacando los más relevantes para el aprendizaje.  Señale aquellos apoyos a los que se debe dar continuidad y aquellos que deben ser replanteados.",
              "kind": "banner"
            }
          ],
          [
            {
              "id": "t12_r2_c0",
              "widthPct": 24.85,
              "rowSpan": 2,
              "vMerge": "restart",
              "fill": "EAF1DD",
              "bold": true,
              "align": "center",
              "text": "Tipo de Apoyo",
              "kind": "label"
            },
            {
              "id": "t12_r2_c1",
              "widthPct": 30.56,
              "rowSpan": 2,
              "vMerge": "restart",
              "fill": "EAF1DD",
              "bold": true,
              "align": "center",
              "text": "Efectividad",
              "kind": "label"
            },
            {
              "id": "t12_r2_c2",
              "widthPct": 15.32,
              "rowSpan": 1,
              "vMerge": null,
              "fill": "EAF1DD",
              "bold": true,
              "align": "center",
              "text": "Continuidad",
              "kind": "label"
            },
            {
              "id": "t12_r2_c3",
              "widthPct": 29.26,
              "rowSpan": 2,
              "vMerge": "restart",
              "fill": "EAF1DD",
              "bold": true,
              "align": "center",
              "text": "Observaciones",
              "kind": "label"
            }
          ],
          [
            {
              "id": "t12_r3_c0",
              "widthPct": 24.85,
              "rowSpan": 1,
              "vMerge": "continue",
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "",
              "kind": "label"
            },
            {
              "id": "t12_r3_c1",
              "widthPct": 30.56,
              "rowSpan": 1,
              "vMerge": "continue",
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "",
              "kind": "label"
            },
            {
              "id": "t12_r3_c2",
              "widthPct": 8.36,
              "rowSpan": 1,
              "vMerge": null,
              "fill": "EAF1DD",
              "bold": true,
              "align": "center",
              "text": "SI",
              "kind": "label"
            },
            {
              "id": "t12_r3_c3",
              "widthPct": 6.97,
              "rowSpan": 1,
              "vMerge": null,
              "fill": "EAF1DD",
              "bold": true,
              "align": "center",
              "text": "NO",
              "kind": "label"
            },
            {
              "id": "t12_r3_c4",
              "widthPct": 29.26,
              "rowSpan": 1,
              "vMerge": "continue",
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "",
              "kind": "label"
            }
          ],
          [
            {
              "id": "t12_r4_c0",
              "widthPct": 24.85,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": true,
              "align": "left",
              "text": "PERSONALES",
              "kind": "label"
            },
            {
              "id": "t12_r4_c1",
              "widthPct": 30.56,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "",
              "kind": "input",
              "fieldKey": "t12_r4_c1",
              "placeholder": "PERSONALES"
            },
            {
              "id": "t12_r4_c2",
              "widthPct": 8.36,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": true,
              "align": "center",
              "text": "☐",
              "kind": "checkbox_only",
              "checkboxes": [
                {
                  "key": "t12_r4_c2_cb0",
                  "label": ""
                }
              ]
            },
            {
              "id": "t12_r4_c3",
              "widthPct": 6.97,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": true,
              "align": "center",
              "text": "☐",
              "kind": "checkbox_only",
              "checkboxes": [
                {
                  "key": "t12_r4_c3_cb0",
                  "label": ""
                }
              ]
            },
            {
              "id": "t12_r4_c4",
              "widthPct": 29.26,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "",
              "kind": "input",
              "fieldKey": "t12_r4_c4"
            }
          ],
          [
            {
              "id": "t12_r5_c0",
              "widthPct": 24.85,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": true,
              "align": "left",
              "text": "CURRICULARES",
              "kind": "label"
            },
            {
              "id": "t12_r5_c1",
              "widthPct": 30.56,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "",
              "kind": "input",
              "fieldKey": "t12_r5_c1",
              "placeholder": "CURRICULARES"
            },
            {
              "id": "t12_r5_c2",
              "widthPct": 8.36,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": true,
              "align": "center",
              "text": "☐",
              "kind": "checkbox_only",
              "checkboxes": [
                {
                  "key": "t12_r5_c2_cb0",
                  "label": ""
                }
              ]
            },
            {
              "id": "t12_r5_c3",
              "widthPct": 6.97,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": true,
              "align": "center",
              "text": "☐",
              "kind": "checkbox_only",
              "checkboxes": [
                {
                  "key": "t12_r5_c3_cb0",
                  "label": ""
                }
              ]
            },
            {
              "id": "t12_r5_c4",
              "widthPct": 29.26,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "",
              "kind": "input",
              "fieldKey": "t12_r5_c4"
            }
          ],
          [
            {
              "id": "t12_r6_c0",
              "widthPct": 24.85,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": true,
              "align": "left",
              "text": "MEDIOS Y RECURSOS MATERIALES",
              "kind": "label"
            },
            {
              "id": "t12_r6_c1",
              "widthPct": 30.56,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "",
              "kind": "input",
              "fieldKey": "t12_r6_c1",
              "autoFill": "estudiante.cursoActual",
              "placeholder": "MEDIOS Y RECURSOS MATERIALES"
            },
            {
              "id": "t12_r6_c2",
              "widthPct": 8.36,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": true,
              "align": "center",
              "text": "☐",
              "kind": "checkbox_only",
              "checkboxes": [
                {
                  "key": "t12_r6_c2_cb0",
                  "label": ""
                }
              ]
            },
            {
              "id": "t12_r6_c3",
              "widthPct": 6.97,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": true,
              "align": "center",
              "text": "☐",
              "kind": "checkbox_only",
              "checkboxes": [
                {
                  "key": "t12_r6_c3_cb0",
                  "label": ""
                }
              ]
            },
            {
              "id": "t12_r6_c4",
              "widthPct": 29.26,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "",
              "kind": "input",
              "fieldKey": "t12_r6_c4"
            }
          ],
          [
            {
              "id": "t12_r7_c0",
              "widthPct": 24.85,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": true,
              "align": "left",
              "text": "ORGANIZATIVOS",
              "kind": "label"
            },
            {
              "id": "t12_r7_c1",
              "widthPct": 30.56,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "",
              "kind": "input",
              "fieldKey": "t12_r7_c1",
              "placeholder": "ORGANIZATIVOS"
            },
            {
              "id": "t12_r7_c2",
              "widthPct": 8.36,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": true,
              "align": "center",
              "text": "☐",
              "kind": "checkbox_only",
              "checkboxes": [
                {
                  "key": "t12_r7_c2_cb0",
                  "label": ""
                }
              ]
            },
            {
              "id": "t12_r7_c3",
              "widthPct": 6.97,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": true,
              "align": "center",
              "text": "☐",
              "kind": "checkbox_only",
              "checkboxes": [
                {
                  "key": "t12_r7_c3_cb0",
                  "label": ""
                }
              ]
            },
            {
              "id": "t12_r7_c4",
              "widthPct": 29.26,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "",
              "kind": "input",
              "fieldKey": "t12_r7_c4"
            }
          ],
          [
            {
              "id": "t12_r8_c0",
              "widthPct": 24.85,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": true,
              "align": "left",
              "text": "FAMILIARES",
              "kind": "label"
            },
            {
              "id": "t12_r8_c1",
              "widthPct": 30.56,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "",
              "kind": "input",
              "fieldKey": "t12_r8_c1",
              "placeholder": "FAMILIARES"
            },
            {
              "id": "t12_r8_c2",
              "widthPct": 8.36,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": true,
              "align": "center",
              "text": "☐",
              "kind": "checkbox_only",
              "checkboxes": [
                {
                  "key": "t12_r8_c2_cb0",
                  "label": ""
                }
              ]
            },
            {
              "id": "t12_r8_c3",
              "widthPct": 6.97,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": true,
              "align": "center",
              "text": "☐",
              "kind": "checkbox_only",
              "checkboxes": [
                {
                  "key": "t12_r8_c3_cb0",
                  "label": ""
                }
              ]
            },
            {
              "id": "t12_r8_c4",
              "widthPct": 29.26,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "",
              "kind": "input",
              "fieldKey": "t12_r8_c4"
            }
          ],
          [
            {
              "id": "t12_r9_c0",
              "widthPct": 24.85,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": true,
              "align": "left",
              "text": "OTROS APOYOS\nIndique cuál:",
              "kind": "prompt_input",
              "fieldKey": "t12_r9_c0_otro",
              "placeholder": "Indique cuál..."
            },
            {
              "id": "t12_r9_c1",
              "widthPct": 30.56,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "",
              "kind": "input",
              "fieldKey": "t12_r9_c1",
              "placeholder": "OTROS APOYOS\nIndique cuál:"
            },
            {
              "id": "t12_r9_c2",
              "widthPct": 8.36,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": true,
              "align": "center",
              "text": "☐",
              "kind": "checkbox_only",
              "checkboxes": [
                {
                  "key": "t12_r9_c2_cb0",
                  "label": ""
                }
              ]
            },
            {
              "id": "t12_r9_c3",
              "widthPct": 6.97,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": true,
              "align": "center",
              "text": "☐",
              "kind": "checkbox_only",
              "checkboxes": [
                {
                  "key": "t12_r9_c3_cb0",
                  "label": ""
                }
              ]
            },
            {
              "id": "t12_r9_c4",
              "widthPct": 29.26,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "",
              "kind": "input",
              "fieldKey": "t12_r9_c4"
            }
          ]
        ]
      },
      {
        "tableIndex": 13,
        "rows": [
          [
            {
              "id": "t13_r0_c0",
              "widthPct": 100.0,
              "rowSpan": 1,
              "vMerge": null,
              "fill": "C2D69B",
              "bold": true,
              "align": "left",
              "text": "2. ESTRATEGIAS",
              "kind": "banner"
            }
          ],
          [
            {
              "id": "t13_r1_c0",
              "widthPct": 49.71,
              "rowSpan": 1,
              "vMerge": null,
              "fill": "EAF1DD",
              "bold": true,
              "align": "left",
              "text": "Describa brevemente las estrategias de trabajo utilizadas por equipo de aula, otros profesionales y personas de la comunidad escolar que han resultado efectivas para proporcionar los apoyos y ajustar la respuesta educativa a las NEE del  alumno o alumna.",
              "kind": "label"
            },
            {
              "id": "t13_r1_c1",
              "widthPct": 50.29,
              "rowSpan": 1,
              "vMerge": null,
              "fill": "EAF1DD",
              "bold": true,
              "align": "left",
              "text": "Describa brevemente la efectividad de las estrategias de apoyo implementadas hacia la familia y las recomendaciones para el período escolar siguiente.",
              "kind": "label"
            }
          ],
          [
            {
              "id": "t13_r2_c0",
              "widthPct": 49.71,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "",
              "kind": "input",
              "fieldKey": "t13_r2_c0",
              "placeholder": "Describa brevemente las estrategias de trabajo uti"
            },
            {
              "id": "t13_r2_c1",
              "widthPct": 50.29,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "",
              "kind": "input",
              "fieldKey": "t13_r2_c1",
              "placeholder": "Describa brevemente la efectividad de las estrateg"
            }
          ]
        ]
      },
      {
        "tableIndex": 14,
        "rows": [
          [
            {
              "id": "t14_r0_c0",
              "widthPct": 100.0,
              "rowSpan": 1,
              "vMerge": null,
              "fill": "C2D69B",
              "bold": true,
              "align": "left",
              "text": "3. Describa brevemente los nuevos apoyos que se deben incorporar, para favorecer el aprendizaje y la participación del estudiante en el contexto escolar.",
              "kind": "banner"
            }
          ],
          [
            {
              "id": "t14_r1_c0",
              "widthPct": 100.0,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "",
              "kind": "input",
              "fieldKey": "t14_r1_c0",
              "autoFill": "estudiante.cursoActual",
              "placeholder": "COMENTARIOS, OBSERVACIONES Y SUGERENCIAS PARA EL PRÓXIMO PERÍODO (Señalar si el/la estudiante será o no promovido/a, e indicar curso y las razones de la permanencia o promoción curso/nivel):",
              "multiline": true
            }
          ],
          [
            {
              "id": "t14_r2_c0",
              "widthPct": 100.0,
              "rowSpan": 1,
              "vMerge": null,
              "fill": "D6E3BC",
              "bold": true,
              "align": "left",
              "text": "COMENTARIOS, OBSERVACIONES Y SUGERENCIAS PARA EL PRÓXIMO PERÍODO (Señalar si el/la estudiante será o no promovido/a, e indicar curso y las razones de la permanencia o promoción curso/nivel):",
              "kind": "prompt_input",
              "fieldKey": "t14_r2_c0",
              "multiline": true
            }
          ],
          [
            {
              "id": "t14_r3_c0",
              "widthPct": 100.0,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "",
              "kind": "input",
              "fieldKey": "t14_r3_c0",
              "placeholder": "Escriba aquí su respuesta...",
              "multiline": true
            }
          ]
        ]
      }
    ]
  },
  "DISC_MULTIPLE": {
    "codigo": "DISC_MULTIPLE",
    "tipoNee": "NEEP",
    "nombreCorto": "Discapacidad Múltiple",
    "tituloOficial": "FORMULARIO ÚNICO SÍNTESIS DE REEVALUACIÓN – DISCAPACIDAD MÚLTIPLE",
    "subtituloNormativo": "Reevaluación Diagnóstica Integral de Necesidades Educativas Especiales. Decreto Supremo Nº 170/2009",
    "footerLegal": "LOS DATOS DE ESTE DOCUMENTO SON CONFIDENCIALES SU DIVULGACIÓN O USO INDEBIDO SERÁ PENADO POR LEY",
    "intro": [
      "La evaluación de la efectividad de la respuesta educativa implementada para el/la estudiante debe ser realizada colaborativamente por el equipo de profesionales. Ésta debe considerar la información del progreso del alumno/a recogida en el proceso de REEVALUACIÓN."
    ],
    "palette": {
      "primary": "#9BBB59",
      "secondary": "#C2D69B",
      "tertiary": "#EAF1DD"
    },
    "tables": [
      {
        "tableIndex": 0,
        "rows": [
          [
            {
              "id": "t0_r0_c0",
              "widthPct": 100.0,
              "rowSpan": 1,
              "vMerge": null,
              "fill": "9BBB59",
              "bold": true,
              "align": "left",
              "text": "1. DATOS DE INDENTIFICACIÓN (Escriba con letra legible o marque con una equis (X) según corresponda)",
              "kind": "banner"
            }
          ],
          [
            {
              "id": "t0_r1_c0",
              "widthPct": 100.0,
              "rowSpan": 1,
              "vMerge": null,
              "fill": "D6E3BC",
              "bold": true,
              "align": "left",
              "text": "DEL ESTUDIANTE",
              "kind": "banner"
            }
          ],
          [
            {
              "id": "t0_r2_c0",
              "widthPct": 47.7,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "",
              "kind": "input",
              "fieldKey": "t0_r2_c0",
              "autoFill": "estudiante.nombre",
              "placeholder": "Nombres y Apellidos"
            },
            {
              "id": "t0_r2_c1",
              "widthPct": 20.6,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "",
              "kind": "input",
              "fieldKey": "t0_r2_c1",
              "autoFill": "estudiante.fechaNacimiento",
              "placeholder": "Fecha nacimiento (dd/mm/aaaa)"
            },
            {
              "id": "t0_r2_c2",
              "widthPct": 16.55,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "",
              "kind": "input",
              "fieldKey": "t0_r2_c2",
              "autoFill": "estudiante.edad",
              "placeholder": "Edad (en años y meses)"
            },
            {
              "id": "t0_r2_c3",
              "widthPct": 15.14,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "",
              "kind": "input",
              "fieldKey": "t0_r2_c3",
              "autoFill": "estudiante.rut",
              "placeholder": "RUN"
            }
          ],
          [
            {
              "id": "t0_r3_c0",
              "widthPct": 47.7,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "Nombres y Apellidos",
              "kind": "label"
            },
            {
              "id": "t0_r3_c1",
              "widthPct": 20.6,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "Fecha nacimiento (dd/mm/aaaa)",
              "kind": "label"
            },
            {
              "id": "t0_r3_c2",
              "widthPct": 16.55,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "Edad (en años y meses)",
              "kind": "label"
            },
            {
              "id": "t0_r3_c3",
              "widthPct": 15.14,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "RUN",
              "kind": "label"
            }
          ],
          [
            {
              "id": "t0_r4_c0",
              "widthPct": 13.45,
              "rowSpan": 2,
              "vMerge": "restart",
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "Opción Educativa",
              "kind": "label"
            },
            {
              "id": "t0_r4_c1",
              "widthPct": 24.73,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "☐ Escuela Especial  ☐PIE",
              "kind": "checkbox_only",
              "checkboxes": [
                {
                  "key": "t0_r4_c1_cb0",
                  "label": "Escuela Especial"
                },
                {
                  "key": "t0_r4_c1_cb1",
                  "label": "PIE"
                }
              ]
            },
            {
              "id": "t0_r4_c2",
              "widthPct": 19.74,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "",
              "kind": "input",
              "fieldKey": "t0_r4_c2",
              "autoFill": "estudiante.cursoActual",
              "placeholder": "Curso / Nivel educativo actual"
            },
            {
              "id": "t0_r4_c3",
              "widthPct": 42.07,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "Vía  comunicación:",
              "kind": "prompt_input",
              "fieldKey": "t0_r4_c3"
            }
          ],
          [
            {
              "id": "t0_r5_c0",
              "widthPct": 13.45,
              "rowSpan": 1,
              "vMerge": "continue",
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "",
              "kind": "label"
            },
            {
              "id": "t0_r5_c1",
              "widthPct": 24.73,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "Otra:",
              "kind": "prompt_input",
              "fieldKey": "t0_r5_c1_otra"
            },
            {
              "id": "t0_r5_c2",
              "widthPct": 19.74,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "Curso / Nivel educativo actual",
              "kind": "label"
            },
            {
              "id": "t0_r5_c3",
              "widthPct": 42.07,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "☐ Oral  ☐ lengua señas  ☐ otra",
              "kind": "checkbox_only",
              "checkboxes": [
                {
                  "key": "t0_r5_c3_cb0",
                  "label": "Oral"
                },
                {
                  "key": "t0_r5_c3_cb1",
                  "label": "lengua señas"
                },
                {
                  "key": "t0_r5_c3_cb2",
                  "label": "otra"
                }
              ]
            }
          ],
          [
            {
              "id": "t0_r6_c0",
              "widthPct": 46.42,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "",
              "kind": "input",
              "fieldKey": "t0_r6_c0",
              "autoFill": "establecimiento.nombre",
              "placeholder": "Establecimiento Educacional al que asiste"
            },
            {
              "id": "t0_r6_c1",
              "widthPct": 11.5,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "",
              "kind": "input",
              "fieldKey": "t0_r6_c1",
              "autoFill": "establecimiento.rbd",
              "placeholder": "RBD"
            },
            {
              "id": "t0_r6_c2",
              "widthPct": 42.07,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "",
              "kind": "input",
              "fieldKey": "t0_r6_c2",
              "autoFill": "establecimiento.director",
              "placeholder": "Nombre y firma Director/a"
            }
          ],
          [
            {
              "id": "t0_r7_c0",
              "widthPct": 46.42,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "Establecimiento Educacional al que asiste",
              "kind": "label"
            },
            {
              "id": "t0_r7_c1",
              "widthPct": 11.5,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "RBD",
              "kind": "label"
            },
            {
              "id": "t0_r7_c2",
              "widthPct": 42.07,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "Nombre y firma Director/a",
              "kind": "label"
            }
          ]
        ]
      },
      {
        "tableIndex": 1,
        "rows": [
          [
            {
              "id": "t1_r0_c0",
              "widthPct": 100.0,
              "rowSpan": 1,
              "vMerge": null,
              "fill": "D6E3BC",
              "bold": true,
              "align": "left",
              "text": "DE LOS PROFESIONALES",
              "kind": "banner"
            }
          ],
          [
            {
              "id": "t1_r1_c0",
              "widthPct": 100.0,
              "rowSpan": 1,
              "vMerge": null,
              "fill": "EAF1DD",
              "bold": true,
              "align": "left",
              "text": "Profesional responsable del proceso de reevaluación integral del estudiante.",
              "kind": "prompt_input",
              "fieldKey": "t1_r1_c0",
              "multiline": true
            }
          ],
          [
            {
              "id": "t1_r2_c0",
              "widthPct": 82.15,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "",
              "kind": "input",
              "fieldKey": "t1_r2_c0",
              "autoFill": "profesional.nombre",
              "placeholder": "Nombres y Apellidos",
              "multiline": true
            },
            {
              "id": "t1_r2_c1",
              "widthPct": 17.85,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "",
              "kind": "input",
              "fieldKey": "t1_r2_c1",
              "autoFill": "profesional.rut",
              "placeholder": "RUN"
            }
          ],
          [
            {
              "id": "t1_r3_c0",
              "widthPct": 82.15,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "Nombres y Apellidos",
              "kind": "label"
            },
            {
              "id": "t1_r3_c1",
              "widthPct": 17.85,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "RUN",
              "kind": "label"
            }
          ],
          [
            {
              "id": "t1_r4_c0",
              "widthPct": 46.42,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "",
              "kind": "input",
              "fieldKey": "t1_r4_c0",
              "autoFill": "profesional.profesion",
              "placeholder": "Profesión/ Especialidad"
            },
            {
              "id": "t1_r4_c1",
              "widthPct": 35.73,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "",
              "kind": "input",
              "fieldKey": "t1_r4_c1",
              "autoFill": "profesional.cargo",
              "placeholder": "Cargo"
            },
            {
              "id": "t1_r4_c2",
              "widthPct": 17.85,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "",
              "kind": "input",
              "fieldKey": "t1_r4_c2",
              "autoFill": "profesional.telefono",
              "placeholder": "Fono contacto"
            }
          ],
          [
            {
              "id": "t1_r5_c0",
              "widthPct": 46.42,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "Profesión/ Especialidad",
              "kind": "label"
            },
            {
              "id": "t1_r5_c1",
              "widthPct": 35.73,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "Cargo",
              "kind": "label"
            },
            {
              "id": "t1_r5_c2",
              "widthPct": 17.85,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "Fono contacto",
              "kind": "label"
            }
          ],
          [
            {
              "id": "t1_r6_c0",
              "widthPct": 61.53,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "",
              "kind": "input",
              "fieldKey": "t1_r6_c0",
              "autoFill": "profesional.email",
              "placeholder": "E-mail contacto"
            },
            {
              "id": "t1_r6_c1",
              "widthPct": 20.62,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "",
              "kind": "input",
              "fieldKey": "t1_r6_c1",
              "autoFill": "profesional.firma",
              "placeholder": "Firma profesional"
            },
            {
              "id": "t1_r6_c2",
              "widthPct": 17.85,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "",
              "kind": "input",
              "fieldKey": "t1_r6_c2",
              "placeholder": "Fecha"
            }
          ],
          [
            {
              "id": "t1_r7_c0",
              "widthPct": 61.53,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "E-mail contacto",
              "kind": "label"
            },
            {
              "id": "t1_r7_c1",
              "widthPct": 20.62,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "Firma profesional",
              "kind": "label"
            },
            {
              "id": "t1_r7_c2",
              "widthPct": 17.85,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "Fecha",
              "kind": "label"
            }
          ]
        ]
      },
      {
        "tableIndex": 2,
        "rows": [
          [
            {
              "id": "t2_r0_c0",
              "widthPct": 100.0,
              "rowSpan": 1,
              "vMerge": null,
              "fill": "EAF1DD",
              "bold": true,
              "align": "left",
              "text": "Personas que han participado en el proceso de entrega de apoyos al estudiante durante el período que se evalúa (profesores, profesionales asistentes de la educación, familiares, asistentes, compañeros de curso, otros).",
              "kind": "label"
            }
          ],
          [
            {
              "id": "t2_r1_c0",
              "widthPct": 35.42,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "Profesionales (Nombre completo)",
              "kind": "label"
            },
            {
              "id": "t2_r1_c1",
              "widthPct": 20.61,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "Profesión/ Especialidad/ Cargo",
              "kind": "label"
            },
            {
              "id": "t2_r1_c2",
              "widthPct": 28.85,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "center",
              "text": "Fono/E-mail",
              "kind": "label"
            },
            {
              "id": "t2_r1_c3",
              "widthPct": 15.12,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "Registro profesional",
              "kind": "label"
            }
          ],
          [
            {
              "id": "t2_r2_c0",
              "widthPct": 35.42,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "",
              "kind": "input",
              "fieldKey": "t2_r2_c0",
              "autoFill": "equipo.row0.nombre",
              "placeholder": "Profesionales (Nombre completo)"
            },
            {
              "id": "t2_r2_c1",
              "widthPct": 20.61,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "",
              "kind": "input",
              "fieldKey": "t2_r2_c1",
              "autoFill": "equipo.row0.especialidad",
              "placeholder": "Profesión/ Especialidad/ Cargo"
            },
            {
              "id": "t2_r2_c2",
              "widthPct": 28.85,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "",
              "kind": "input",
              "fieldKey": "t2_r2_c2",
              "autoFill": "equipo.row0.contacto",
              "placeholder": "Fono/E-mail"
            },
            {
              "id": "t2_r2_c3",
              "widthPct": 15.12,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "",
              "kind": "input",
              "fieldKey": "t2_r2_c3",
              "autoFill": "equipo.row0.registro",
              "placeholder": "Registro profesional"
            }
          ],
          [
            {
              "id": "t2_r3_c0",
              "widthPct": 35.42,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "",
              "kind": "input",
              "fieldKey": "t2_r3_c0",
              "autoFill": "equipo.row1.nombre"
            },
            {
              "id": "t2_r3_c1",
              "widthPct": 20.61,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "",
              "kind": "input",
              "fieldKey": "t2_r3_c1",
              "autoFill": "equipo.row1.especialidad"
            },
            {
              "id": "t2_r3_c2",
              "widthPct": 28.85,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "",
              "kind": "input",
              "fieldKey": "t2_r3_c2",
              "autoFill": "equipo.row1.contacto"
            },
            {
              "id": "t2_r3_c3",
              "widthPct": 15.12,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "",
              "kind": "input",
              "fieldKey": "t2_r3_c3",
              "autoFill": "equipo.row1.registro"
            }
          ],
          [
            {
              "id": "t2_r4_c0",
              "widthPct": 35.42,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "",
              "kind": "input",
              "fieldKey": "t2_r4_c0",
              "autoFill": "equipo.row2.nombre"
            },
            {
              "id": "t2_r4_c1",
              "widthPct": 20.61,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "",
              "kind": "input",
              "fieldKey": "t2_r4_c1",
              "autoFill": "equipo.row2.especialidad"
            },
            {
              "id": "t2_r4_c2",
              "widthPct": 28.85,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "",
              "kind": "input",
              "fieldKey": "t2_r4_c2",
              "autoFill": "equipo.row2.contacto"
            },
            {
              "id": "t2_r4_c3",
              "widthPct": 15.12,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "",
              "kind": "input",
              "fieldKey": "t2_r4_c3",
              "autoFill": "equipo.row2.registro"
            }
          ],
          [
            {
              "id": "t2_r5_c0",
              "widthPct": 35.42,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "",
              "kind": "input",
              "fieldKey": "t2_r5_c0",
              "autoFill": "equipo.row3.nombre"
            },
            {
              "id": "t2_r5_c1",
              "widthPct": 20.61,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "",
              "kind": "input",
              "fieldKey": "t2_r5_c1",
              "autoFill": "equipo.row3.especialidad"
            },
            {
              "id": "t2_r5_c2",
              "widthPct": 28.85,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "",
              "kind": "input",
              "fieldKey": "t2_r5_c2",
              "autoFill": "equipo.row3.contacto"
            },
            {
              "id": "t2_r5_c3",
              "widthPct": 15.12,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "",
              "kind": "input",
              "fieldKey": "t2_r5_c3",
              "autoFill": "equipo.row3.registro"
            }
          ],
          [
            {
              "id": "t2_r6_c0",
              "widthPct": 35.42,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "",
              "kind": "input",
              "fieldKey": "t2_r6_c0",
              "autoFill": "equipo.row4.nombre"
            },
            {
              "id": "t2_r6_c1",
              "widthPct": 20.61,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "",
              "kind": "input",
              "fieldKey": "t2_r6_c1",
              "autoFill": "equipo.row4.especialidad"
            },
            {
              "id": "t2_r6_c2",
              "widthPct": 28.85,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "",
              "kind": "input",
              "fieldKey": "t2_r6_c2",
              "autoFill": "equipo.row4.contacto"
            },
            {
              "id": "t2_r6_c3",
              "widthPct": 15.12,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "",
              "kind": "input",
              "fieldKey": "t2_r6_c3",
              "autoFill": "equipo.row4.registro"
            }
          ]
        ]
      },
      {
        "tableIndex": 3,
        "rows": [
          [
            {
              "id": "t3_r0_c0",
              "widthPct": 100.0,
              "rowSpan": 1,
              "vMerge": null,
              "fill": "C2D69B",
              "bold": true,
              "align": "left",
              "text": "2-. SINTESIS DE LA REEVALUACIÓN DIAGNÓSTICA",
              "kind": "banner"
            }
          ],
          [
            {
              "id": "t3_r1_c0",
              "widthPct": 100.0,
              "rowSpan": 1,
              "vMerge": null,
              "fill": "EAF1DD",
              "bold": true,
              "align": "left",
              "text": "DIAGNÓSTICO  este recuadro debe ser completado por un profesional competente, Art.16/Decreto Nº170, sin embargo debe contar con  el respaldo y la información de  un médico especialista.",
              "kind": "label"
            }
          ],
          [
            {
              "id": "t3_r2_c0",
              "widthPct": 49.29,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": true,
              "align": "left",
              "text": "☐  Discapacidad Intelectual\n☐  Discapacidad Motora\n☐  Discapacidad Auditiva\n☐  Discapacidad Visual",
              "kind": "checkbox_only",
              "checkboxes": [
                {
                  "key": "t3_r2_c0_cb0",
                  "label": "Discapacidad Intelectual"
                },
                {
                  "key": "t3_r2_c0_cb1",
                  "label": "Discapacidad Motora"
                },
                {
                  "key": "t3_r2_c0_cb2",
                  "label": "Discapacidad Auditiva"
                },
                {
                  "key": "t3_r2_c0_cb3",
                  "label": "Discapacidad Visual"
                }
              ]
            },
            {
              "id": "t3_r2_c1",
              "widthPct": 50.71,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": true,
              "align": "left",
              "text": "☐  Disfasia Severa o Trastorno Complejo o Central del Lenguaje\n☐  Trastorno  del Espectro Autista\n☐  Trastorno Generalizado del Desarrollo\n☐  Otros:",
              "kind": "checkbox_only",
              "checkboxes": [
                {
                  "key": "t3_r2_c1_cb0",
                  "label": "Disfasia Severa o Trastorno Complejo o Central del Lenguaje"
                },
                {
                  "key": "t3_r2_c1_cb1",
                  "label": "Trastorno  del Espectro Autista"
                },
                {
                  "key": "t3_r2_c1_cb2",
                  "label": "Trastorno Generalizado del Desarrollo"
                },
                {
                  "key": "t3_r2_c1_cb3",
                  "label": "Otros:"
                }
              ]
            }
          ],
          [
            {
              "id": "t3_r3_c0",
              "widthPct": 23.78,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "¿Existen cambios en el diagnostico inicial?",
              "kind": "label"
            },
            {
              "id": "t3_r3_c1",
              "widthPct": 4.32,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "☐\nSI",
              "kind": "checkbox_only",
              "checkboxes": [
                {
                  "key": "t3_r3_c1_cb0",
                  "label": "SI"
                }
              ]
            },
            {
              "id": "t3_r3_c2",
              "widthPct": 4.48,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "☐\nNO",
              "kind": "checkbox_only",
              "checkboxes": [
                {
                  "key": "t3_r3_c2_cb0",
                  "label": "NO"
                }
              ]
            },
            {
              "id": "t3_r3_c3",
              "widthPct": 49.09,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "Indique modificaciones o un nuevo diagnostico:",
              "kind": "prompt_input",
              "fieldKey": "t3_r3_c3",
              "multiline": true
            },
            {
              "id": "t3_r3_c4",
              "widthPct": 18.33,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "center",
              "text": "Fecha emisión\nDiagnostico actual",
              "kind": "label"
            }
          ],
          [
            {
              "id": "t3_r4_c0",
              "widthPct": 100.0,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "Profesional (es) que emite (n) el nuevo diagnostico o sus modificaciones (especificar su (s)  especialidad (es):",
              "kind": "prompt_input",
              "fieldKey": "t3_r4_c0",
              "multiline": true
            }
          ],
          [
            {
              "id": "t3_r5_c0",
              "widthPct": 100.0,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "Es necesario adjuntar certificado (s) del (los) profesional (es) de la salud",
              "kind": "label"
            }
          ]
        ]
      },
      {
        "tableIndex": 4,
        "rows": [
          [
            {
              "id": "t4_r0_c0",
              "widthPct": 100.0,
              "rowSpan": 1,
              "vMerge": null,
              "fill": "EAF1DD",
              "bold": true,
              "align": "left",
              "text": "OBSERVACIONES",
              "kind": "label"
            }
          ],
          [
            {
              "id": "t4_r1_c0",
              "widthPct": 100.0,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "Señale algún aspecto importante de enfatizar respecto de los cambios en el diagnóstico y respecto a los progresos, avances y apoyos entregados.",
              "kind": "prompt_input",
              "fieldKey": "t4_r1_c0",
              "multiline": true
            }
          ]
        ]
      },
      {
        "tableIndex": 5,
        "rows": [
          [
            {
              "id": "t5_r0_c0",
              "widthPct": 100.0,
              "rowSpan": 1,
              "vMerge": null,
              "fill": "C2D69B",
              "bold": true,
              "align": "left",
              "text": "3. DOCUMENTOS (EVIDENCIAS) DEL PROCESO DE REEVALUACIÓN QUE SE ADJUNTAN A ESTE FORMULARIO",
              "kind": "banner"
            }
          ],
          [
            {
              "id": "t5_r1_c0",
              "widthPct": 100.0,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": true,
              "align": "left",
              "text": "☐Pauta de observación  ☐  Observación en el contexto escolar (aula, patio, otras dependencias del establecimiento)\nCertificados/Protocolos/ Informes:\n☐ Escolar  ☐ Social  ☐ Neurológico  ☐ Psicológico  ☐ Fonoaudiológico  ☐ Evaluación pedagógica  ☐ Psicopedagógica\n☐ Valoración de salud  ☐ Examen médico especialista (señale cuál)",
              "kind": "prompt_checkbox",
              "checkboxes": [
                {
                  "key": "t5_r1_c0_cb0",
                  "label": "Pauta de observación"
                },
                {
                  "key": "t5_r1_c0_cb1",
                  "label": "Observación en el contexto escolar (aula, patio, otras dependencias del est"
                },
                {
                  "key": "t5_r1_c0_cb2",
                  "label": "Escolar"
                },
                {
                  "key": "t5_r1_c0_cb3",
                  "label": "Social"
                },
                {
                  "key": "t5_r1_c0_cb4",
                  "label": "Neurológico"
                },
                {
                  "key": "t5_r1_c0_cb5",
                  "label": "Psicológico"
                },
                {
                  "key": "t5_r1_c0_cb6",
                  "label": "Fonoaudiológico"
                },
                {
                  "key": "t5_r1_c0_cb7",
                  "label": "Evaluación pedagógica"
                },
                {
                  "key": "t5_r1_c0_cb8",
                  "label": "Psicopedagógica"
                },
                {
                  "key": "t5_r1_c0_cb9",
                  "label": "Valoración de salud"
                },
                {
                  "key": "t5_r1_c0_cb10",
                  "label": "Examen médico especialista (señale cuál)"
                }
              ],
              "fieldKey": "t5_r1_c0_txt",
              "placeholder": "Especificar..."
            }
          ],
          [
            {
              "id": "t5_r2_c0",
              "widthPct": 49.55,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": true,
              "align": "left",
              "text": "☐ Otro(s) (especificar):",
              "kind": "prompt_checkbox",
              "checkboxes": [
                {
                  "key": "t5_r2_c0_cb0",
                  "label": "Otro(s) (especificar):"
                }
              ],
              "fieldKey": "t5_r2_c0_txt",
              "placeholder": "Especificar..."
            },
            {
              "id": "t5_r2_c1",
              "widthPct": 50.45,
              "rowSpan": 1,
              "vMerge": null,
              "fill": "EAF1DD",
              "bold": true,
              "align": "left",
              "text": "Señale el número de documentos que se adjuntan:",
              "kind": "prompt_input",
              "fieldKey": "t5_r2_c1",
              "multiline": true
            }
          ]
        ]
      },
      {
        "tableIndex": 6,
        "rows": [
          [
            {
              "id": "t6_r0_c0",
              "widthPct": 78.8,
              "rowSpan": 1,
              "vMerge": null,
              "fill": "9BBB59",
              "bold": true,
              "align": "left",
              "text": "4-  REEVALUACIÓN  ESPECÍFICA O ESPECIALIZADA",
              "kind": "banner"
            },
            {
              "id": "t6_r0_c1",
              "widthPct": 21.2,
              "rowSpan": 1,
              "vMerge": null,
              "fill": "C2D69B",
              "bold": true,
              "align": "left",
              "text": "RUN estudiante:",
              "kind": "banner",
              "fieldKey": "t6_r0_c1_run",
              "autoFill": "estudiante.rut"
            }
          ],
          [
            {
              "id": "t6_r1_c0",
              "widthPct": 100.0,
              "rowSpan": 1,
              "vMerge": null,
              "fill": "C2D69B",
              "bold": true,
              "align": "left",
              "text": "4.1. REEVALUACIÓN  AREA SENSORIAL (canales sensoriales básicos para la comunicación)",
              "kind": "banner"
            }
          ],
          [
            {
              "id": "t6_r2_c0",
              "widthPct": 100.0,
              "rowSpan": 1,
              "vMerge": null,
              "fill": "D6E3BC",
              "bold": true,
              "align": "left",
              "text": "REEVALUACIÓN DE LA VISIÓN",
              "kind": "banner"
            }
          ]
        ]
      },
      {
        "tableIndex": 7,
        "rows": [
          [
            {
              "id": "t7_r0_c0",
              "widthPct": 100.0,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": true,
              "align": "left",
              "text": "Señale fuentes de información e instrumentos de evaluación utilizados:\n☐ Entrevista a la familia  ☐ Observación  en el contexto escolar (Indicar:  )",
              "kind": "checkbox_only",
              "checkboxes": [
                {
                  "key": "t7_r0_c0_cb0",
                  "label": "Entrevista a la familia"
                },
                {
                  "key": "t7_r0_c0_cb1",
                  "label": "Observación  en el contexto escolar (Indicar:  )"
                }
              ]
            }
          ],
          [
            {
              "id": "t7_r1_c0",
              "widthPct": 100.0,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": true,
              "align": "left",
              "text": "☐ Aplicación de instrumento (cuáles):",
              "kind": "prompt_checkbox",
              "checkboxes": [
                {
                  "key": "t7_r1_c0_cb0",
                  "label": "Aplicación de instrumento (cuáles):"
                }
              ],
              "fieldKey": "t7_r1_c0_txt",
              "placeholder": "Especificar..."
            }
          ],
          [
            {
              "id": "t7_r2_c0",
              "widthPct": 100.0,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": true,
              "align": "left",
              "text": "Describa la situación actual del o la estudiante en esta área:",
              "kind": "prompt_input",
              "fieldKey": "t7_r2_c0",
              "multiline": true
            }
          ],
          [
            {
              "id": "t7_r3_c0",
              "widthPct": 100.0,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": true,
              "align": "left",
              "text": "Describa aquellos aspectos de esta área a los cuales darle énfasis durante el próximo periodo académico:",
              "kind": "prompt_input",
              "fieldKey": "t7_r3_c0",
              "multiline": true
            }
          ]
        ]
      },
      {
        "tableIndex": 8,
        "rows": [
          [
            {
              "id": "t8_r0_c0",
              "widthPct": 100.0,
              "rowSpan": 1,
              "vMerge": null,
              "fill": "D6E3BC",
              "bold": true,
              "align": "left",
              "text": "REEVALUACIÓN DE LA AUDICIÓN",
              "kind": "banner"
            }
          ],
          [
            {
              "id": "t8_r1_c0",
              "widthPct": 100.0,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": true,
              "align": "left",
              "text": "Señale fuentes de información e instrumentos de evaluación utilizados:\n☐ Entrevista a la familia  ☐ Observación  en el contexto escolar (Indicar:  )",
              "kind": "checkbox_only",
              "checkboxes": [
                {
                  "key": "t8_r1_c0_cb0",
                  "label": "Entrevista a la familia"
                },
                {
                  "key": "t8_r1_c0_cb1",
                  "label": "Observación  en el contexto escolar (Indicar:  )"
                }
              ]
            }
          ],
          [
            {
              "id": "t8_r2_c0",
              "widthPct": 100.0,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": true,
              "align": "left",
              "text": "☐ Aplicación de instrumento (cuáles):",
              "kind": "prompt_checkbox",
              "checkboxes": [
                {
                  "key": "t8_r2_c0_cb0",
                  "label": "Aplicación de instrumento (cuáles):"
                }
              ],
              "fieldKey": "t8_r2_c0_txt",
              "placeholder": "Especificar..."
            }
          ],
          [
            {
              "id": "t8_r3_c0",
              "widthPct": 100.0,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": true,
              "align": "left",
              "text": "Describa la situación actual del o la estudiante en esta área:",
              "kind": "label"
            }
          ],
          [
            {
              "id": "t8_r4_c0",
              "widthPct": 100.0,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "",
              "kind": "input",
              "fieldKey": "t8_r4_c0",
              "placeholder": "Describa aquellos aspectos de esta área a los cuales darle énfasis durante el próximo periodo académico:",
              "multiline": true
            }
          ],
          [
            {
              "id": "t8_r5_c0",
              "widthPct": 100.0,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": true,
              "align": "left",
              "text": "Describa aquellos aspectos de esta área a los cuales darle énfasis durante el próximo periodo académico:",
              "kind": "prompt_input",
              "fieldKey": "t8_r5_c0",
              "multiline": true
            }
          ]
        ]
      },
      {
        "tableIndex": 9,
        "rows": [
          [
            {
              "id": "t9_r0_c0",
              "widthPct": 100.0,
              "rowSpan": 1,
              "vMerge": null,
              "fill": "C2D69B",
              "bold": true,
              "align": "left",
              "text": "4.2 -. DESCRIPCIÓN DE LAS CONDICIONES PARA EL APRENDIZAJE",
              "kind": "banner"
            }
          ],
          [
            {
              "id": "t9_r1_c0",
              "widthPct": 100.0,
              "rowSpan": 1,
              "vMerge": null,
              "fill": "D6E3BC",
              "bold": true,
              "align": "left",
              "text": "a-. ÁREA COMUNICACIÓN",
              "kind": "banner"
            }
          ],
          [
            {
              "id": "t9_r2_c0",
              "widthPct": 100.0,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": true,
              "align": "left",
              "text": "Señale fuentes de información e instrumentos de evaluación utilizados:\n☐ Entrevista a la familia  ☐ Observación  en el contexto escolar (Indicar:  )",
              "kind": "checkbox_only",
              "checkboxes": [
                {
                  "key": "t9_r2_c0_cb0",
                  "label": "Entrevista a la familia"
                },
                {
                  "key": "t9_r2_c0_cb1",
                  "label": "Observación  en el contexto escolar (Indicar:  )"
                }
              ]
            }
          ],
          [
            {
              "id": "t9_r3_c0",
              "widthPct": 100.0,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": true,
              "align": "left",
              "text": "☐ Aplicación de instrumento (cuáles):",
              "kind": "prompt_checkbox",
              "checkboxes": [
                {
                  "key": "t9_r3_c0_cb0",
                  "label": "Aplicación de instrumento (cuáles):"
                }
              ],
              "fieldKey": "t9_r3_c0_txt",
              "placeholder": "Especificar..."
            }
          ],
          [
            {
              "id": "t9_r4_c0",
              "widthPct": 100.0,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": true,
              "align": "left",
              "text": "Describa los progresos del o la estudiante en esta área (ej.: nivel expresivo, receptivo, desempeño comunicativo, comunicación escrita, entre otros):",
              "kind": "label"
            }
          ],
          [
            {
              "id": "t9_r5_c0",
              "widthPct": 100.0,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "",
              "kind": "input",
              "fieldKey": "t9_r5_c0",
              "placeholder": "Describa aquellos aspectos de esta área a los cuales darle énfasis durante el próximo periodo académico:",
              "multiline": true
            }
          ],
          [
            {
              "id": "t9_r6_c0",
              "widthPct": 100.0,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": true,
              "align": "left",
              "text": "Describa aquellos aspectos de esta área a los cuales darle énfasis durante el próximo periodo académico:",
              "kind": "prompt_input",
              "fieldKey": "t9_r6_c0",
              "multiline": true
            }
          ]
        ]
      },
      {
        "tableIndex": 10,
        "rows": [
          [
            {
              "id": "t10_r0_c0",
              "widthPct": 100.0,
              "rowSpan": 1,
              "vMerge": null,
              "fill": "D6E3BC",
              "bold": true,
              "align": "left",
              "text": "b. ÁREA COGNITIVA",
              "kind": "banner"
            }
          ],
          [
            {
              "id": "t10_r1_c0",
              "widthPct": 100.0,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": true,
              "align": "left",
              "text": "Señale fuentes de información e instrumentos de evaluación utilizados:\n☐ Entrevista a la familia  ☐ Observación  en el contexto escolar (Indicar:  )",
              "kind": "checkbox_only",
              "checkboxes": [
                {
                  "key": "t10_r1_c0_cb0",
                  "label": "Entrevista a la familia"
                },
                {
                  "key": "t10_r1_c0_cb1",
                  "label": "Observación  en el contexto escolar (Indicar:  )"
                }
              ]
            }
          ],
          [
            {
              "id": "t10_r2_c0",
              "widthPct": 100.0,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": true,
              "align": "left",
              "text": "☐ Aplicación de instrumento (cuáles):",
              "kind": "prompt_checkbox",
              "checkboxes": [
                {
                  "key": "t10_r2_c0_cb0",
                  "label": "Aplicación de instrumento (cuáles):"
                }
              ],
              "fieldKey": "t10_r2_c0_txt",
              "placeholder": "Especificar..."
            }
          ],
          [
            {
              "id": "t10_r3_c0",
              "widthPct": 100.0,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": true,
              "align": "left",
              "text": "Describa los progresos del o la estudiante en esta área (ej.: estilo de aprendizaje, habilidades cognitivas, exploración del medio, entre otros):",
              "kind": "label"
            }
          ],
          [
            {
              "id": "t10_r4_c0",
              "widthPct": 100.0,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "",
              "kind": "input",
              "fieldKey": "t10_r4_c0",
              "placeholder": "Describa aquellos aspectos de esta área a los cuales darle énfasis durante el próximo periodo académico:",
              "multiline": true
            }
          ],
          [
            {
              "id": "t10_r5_c0",
              "widthPct": 100.0,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": true,
              "align": "left",
              "text": "Describa aquellos aspectos de esta área a los cuales darle énfasis durante el próximo periodo académico:",
              "kind": "prompt_input",
              "fieldKey": "t10_r5_c0",
              "multiline": true
            }
          ]
        ]
      },
      {
        "tableIndex": 11,
        "rows": [
          [
            {
              "id": "t11_r0_c0",
              "widthPct": 77.23,
              "rowSpan": 1,
              "vMerge": null,
              "fill": "D6E3BC",
              "bold": true,
              "align": "left",
              "text": "c. ÁREA MOTORA",
              "kind": "banner"
            },
            {
              "id": "t11_r0_c1",
              "widthPct": 22.77,
              "rowSpan": 1,
              "vMerge": null,
              "fill": "EAF1DD",
              "bold": true,
              "align": "left",
              "text": "RUN estudiante:",
              "kind": "prompt_input",
              "fieldKey": "t11_r0_c1"
            }
          ],
          [
            {
              "id": "t11_r1_c0",
              "widthPct": 100.0,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": true,
              "align": "left",
              "text": "Señale fuentes de información e instrumentos de evaluación utilizados:\n☐ Entrevista a la familia  ☐ Observación  en el contexto escolar (Indicar:  )",
              "kind": "checkbox_only",
              "checkboxes": [
                {
                  "key": "t11_r1_c0_cb0",
                  "label": "Entrevista a la familia"
                },
                {
                  "key": "t11_r1_c0_cb1",
                  "label": "Observación  en el contexto escolar (Indicar:  )"
                }
              ]
            }
          ],
          [
            {
              "id": "t11_r2_c0",
              "widthPct": 100.0,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": true,
              "align": "left",
              "text": "☐ Aplicación de instrumento (cuáles):",
              "kind": "prompt_checkbox",
              "checkboxes": [
                {
                  "key": "t11_r2_c0_cb0",
                  "label": "Aplicación de instrumento (cuáles):"
                }
              ],
              "fieldKey": "t11_r2_c0_txt",
              "placeholder": "Especificar..."
            }
          ],
          [
            {
              "id": "t11_r3_c0",
              "widthPct": 100.0,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": true,
              "align": "left",
              "text": "Describa los progresos del o la estudiante en esta área:",
              "kind": "label"
            }
          ],
          [
            {
              "id": "t11_r4_c0",
              "widthPct": 100.0,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "",
              "kind": "input",
              "fieldKey": "t11_r4_c0",
              "placeholder": "Describa aquellos aspectos de esta área a los cuales darle énfasis durante el próximo periodo académico:",
              "multiline": true
            }
          ],
          [
            {
              "id": "t11_r5_c0",
              "widthPct": 100.0,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": true,
              "align": "left",
              "text": "Describa aquellos aspectos de esta área a los cuales darle énfasis durante el próximo periodo académico:",
              "kind": "prompt_input",
              "fieldKey": "t11_r5_c0",
              "multiline": true
            }
          ]
        ]
      },
      {
        "tableIndex": 12,
        "rows": [
          [
            {
              "id": "t12_r0_c0",
              "widthPct": 100.0,
              "rowSpan": 1,
              "vMerge": null,
              "fill": "D6E3BC",
              "bold": true,
              "align": "left",
              "text": "d. ÁREA ACADÉMICA FUNCIONAL",
              "kind": "banner"
            }
          ],
          [
            {
              "id": "t12_r1_c0",
              "widthPct": 100.0,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": true,
              "align": "left",
              "text": "Señale fuentes de información e instrumentos de evaluación utilizados:\n☐ Entrevista a la familia  ☐ Observación  en el contexto escolar (Indicar:  )",
              "kind": "checkbox_only",
              "checkboxes": [
                {
                  "key": "t12_r1_c0_cb0",
                  "label": "Entrevista a la familia"
                },
                {
                  "key": "t12_r1_c0_cb1",
                  "label": "Observación  en el contexto escolar (Indicar:  )"
                }
              ]
            }
          ],
          [
            {
              "id": "t12_r2_c0",
              "widthPct": 100.0,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": true,
              "align": "left",
              "text": "☐ Aplicación de instrumento (cuáles):",
              "kind": "prompt_checkbox",
              "checkboxes": [
                {
                  "key": "t12_r2_c0_cb0",
                  "label": "Aplicación de instrumento (cuáles):"
                }
              ],
              "fieldKey": "t12_r2_c0_txt",
              "placeholder": "Especificar..."
            }
          ],
          [
            {
              "id": "t12_r3_c0",
              "widthPct": 100.0,
              "rowSpan": 1,
              "vMerge": null,
              "fill": "EAF1DD",
              "bold": true,
              "align": "left",
              "text": "Describa brevemente los progresos en el desempeño el o la estudiante en las asignaturas o ámbitos de aprendizaje",
              "kind": "prompt_input",
              "fieldKey": "t12_r3_c0",
              "multiline": true
            }
          ],
          [
            {
              "id": "t12_r4_c0",
              "widthPct": 100.0,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": true,
              "align": "left",
              "text": "Refiérase a los principales aprendizajes  (curriculares y/o de desarrollo) logrados por el/la estudiante (lenguaje y comunicación, matemáticas, ciencias):",
              "kind": "prompt_input",
              "fieldKey": "t12_r4_c0",
              "multiline": true
            }
          ],
          [
            {
              "id": "t12_r5_c0",
              "widthPct": 100.0,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": true,
              "align": "left",
              "text": "Señale aprendizajes (curriculares y/o de desarrollo) no logrados y principales asignaturas  en las que el estudiante mantiene dificultades.",
              "kind": "label"
            }
          ],
          [
            {
              "id": "t12_r6_c0",
              "widthPct": 100.0,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "",
              "kind": "input",
              "fieldKey": "t12_r6_c0",
              "placeholder": "Describa brevemente los progresos del o la estudiante respecto de sus habilidades para aprender y participar en la sala de clases",
              "multiline": true
            }
          ],
          [
            {
              "id": "t12_r7_c0",
              "widthPct": 100.0,
              "rowSpan": 1,
              "vMerge": null,
              "fill": "EAF1DD",
              "bold": true,
              "align": "left",
              "text": "Describa brevemente los progresos del o la estudiante respecto de sus habilidades para aprender y participar en la sala de clases",
              "kind": "prompt_input",
              "fieldKey": "t12_r7_c0",
              "multiline": true
            }
          ],
          [
            {
              "id": "t12_r8_c0",
              "widthPct": 100.0,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "Señale logros relevantes o destacados que presenta  para participar en el contexto escolar y familiar.",
              "kind": "prompt_input",
              "fieldKey": "t12_r8_c0",
              "multiline": true
            }
          ]
        ]
      },
      {
        "tableIndex": 13,
        "rows": [
          [
            {
              "id": "t13_r0_c0",
              "widthPct": 100.0,
              "rowSpan": 1,
              "vMerge": null,
              "fill": "D6E3BC",
              "bold": true,
              "align": "left",
              "text": "e. ÁREA DE DESEMPEÑO PERSONAL Y SOCIAL",
              "kind": "banner"
            }
          ],
          [
            {
              "id": "t13_r1_c0",
              "widthPct": 100.0,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": true,
              "align": "left",
              "text": "Señale fuentes de información e instrumentos de evaluación utilizados:\n☐ Entrevista a la familia  ☐ Observación  en el contexto escolar (Indicar:  )",
              "kind": "checkbox_only",
              "checkboxes": [
                {
                  "key": "t13_r1_c0_cb0",
                  "label": "Entrevista a la familia"
                },
                {
                  "key": "t13_r1_c0_cb1",
                  "label": "Observación  en el contexto escolar (Indicar:  )"
                }
              ]
            }
          ],
          [
            {
              "id": "t13_r2_c0",
              "widthPct": 100.0,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": true,
              "align": "left",
              "text": "☐ Aplicación de instrumento (cuáles):",
              "kind": "prompt_checkbox",
              "checkboxes": [
                {
                  "key": "t13_r2_c0_cb0",
                  "label": "Aplicación de instrumento (cuáles):"
                }
              ],
              "fieldKey": "t13_r2_c0_txt",
              "placeholder": "Especificar..."
            }
          ],
          [
            {
              "id": "t13_r3_c0",
              "widthPct": 100.0,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": true,
              "align": "left",
              "text": "Describa los progresos del o la estudiante en esta área:",
              "kind": "label"
            }
          ],
          [
            {
              "id": "t13_r4_c0",
              "widthPct": 100.0,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "",
              "kind": "input",
              "fieldKey": "t13_r4_c0",
              "placeholder": "Describa aquellos aspectos de esta área a los cuales darle énfasis durante el próximo periodo académico:",
              "multiline": true
            }
          ],
          [
            {
              "id": "t13_r5_c0",
              "widthPct": 100.0,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": true,
              "align": "left",
              "text": "Describa aquellos aspectos de esta área a los cuales darle énfasis durante el próximo periodo académico:",
              "kind": "prompt_input",
              "fieldKey": "t13_r5_c0",
              "multiline": true
            }
          ]
        ]
      },
      {
        "tableIndex": 14,
        "rows": [
          [
            {
              "id": "t14_r0_c0",
              "widthPct": 100.0,
              "rowSpan": 1,
              "vMerge": null,
              "fill": "D6E3BC",
              "bold": true,
              "align": "left",
              "text": "f. CONTEXTO FAMILIAR Y SOCIAL DEL ESTUDIANTE",
              "kind": "banner"
            }
          ],
          [
            {
              "id": "t14_r1_c0",
              "widthPct": 100.0,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": true,
              "align": "left",
              "text": "Señale fuentes de información e instrumentos de evaluación utilizados:\n☐ Entrevista a la familia  ☐ Observación  en el contexto escolar (Indicar:  )",
              "kind": "checkbox_only",
              "checkboxes": [
                {
                  "key": "t14_r1_c0_cb0",
                  "label": "Entrevista a la familia"
                },
                {
                  "key": "t14_r1_c0_cb1",
                  "label": "Observación  en el contexto escolar (Indicar:  )"
                }
              ]
            }
          ],
          [
            {
              "id": "t14_r2_c0",
              "widthPct": 100.0,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": true,
              "align": "left",
              "text": "☐ Aplicación de instrumento (cuáles):",
              "kind": "prompt_checkbox",
              "checkboxes": [
                {
                  "key": "t14_r2_c0_cb0",
                  "label": "Aplicación de instrumento (cuáles):"
                }
              ],
              "fieldKey": "t14_r2_c0_txt",
              "placeholder": "Especificar..."
            }
          ],
          [
            {
              "id": "t14_r3_c0",
              "widthPct": 100.0,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": true,
              "align": "left",
              "text": "Describa aquellos aspectos destacados respecto a la participación de la familia en los progresos del o la estudiante:",
              "kind": "prompt_input",
              "fieldKey": "t14_r3_c0",
              "multiline": true
            }
          ],
          [
            {
              "id": "t14_r4_c0",
              "widthPct": 100.0,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": true,
              "align": "left",
              "text": "Describa aquellos aspectos de esta área a los cuales darle énfasis durante el próximo periodo académico:",
              "kind": "prompt_input",
              "fieldKey": "t14_r4_c0",
              "multiline": true
            }
          ]
        ]
      },
      {
        "tableIndex": 15,
        "rows": [
          [
            {
              "id": "t15_r0_c0",
              "widthPct": 75.68,
              "rowSpan": 1,
              "vMerge": null,
              "fill": "9BBB59",
              "bold": true,
              "align": "left",
              "text": "5. EVALUACIÓN DE LOS APOYOS",
              "kind": "banner"
            },
            {
              "id": "t15_r0_c1",
              "widthPct": 24.32,
              "rowSpan": 1,
              "vMerge": null,
              "fill": "C2D69B",
              "bold": true,
              "align": "left",
              "text": "RUN estudiante:",
              "kind": "banner",
              "fieldKey": "t15_r0_c1_run",
              "autoFill": "estudiante.rut"
            }
          ],
          [
            {
              "id": "t15_r1_c0",
              "widthPct": 100.0,
              "rowSpan": 1,
              "vMerge": null,
              "fill": "D6E3BC",
              "bold": true,
              "align": "left",
              "text": "1. Describa la efectividad de los distintos tipos de apoyos implementados para este estudiante durante el período evaluado, destacando los más relevantes para el aprendizaje.  Señale aquellos apoyos a los que se debe dar continuidad y aquellos que deben ser replanteados.",
              "kind": "banner"
            }
          ],
          [
            {
              "id": "t15_r2_c0",
              "widthPct": 25.78,
              "rowSpan": 2,
              "vMerge": "restart",
              "fill": "EAF1DD",
              "bold": true,
              "align": "center",
              "text": "Tipo de Apoyo",
              "kind": "label"
            },
            {
              "id": "t15_r2_c1",
              "widthPct": 32.34,
              "rowSpan": 2,
              "vMerge": "restart",
              "fill": "EAF1DD",
              "bold": true,
              "align": "center",
              "text": "Efectividad",
              "kind": "label"
            },
            {
              "id": "t15_r2_c2",
              "widthPct": 10.81,
              "rowSpan": 1,
              "vMerge": null,
              "fill": "EAF1DD",
              "bold": true,
              "align": "center",
              "text": "Continuidad",
              "kind": "label"
            },
            {
              "id": "t15_r2_c3",
              "widthPct": 31.08,
              "rowSpan": 2,
              "vMerge": "restart",
              "fill": "EAF1DD",
              "bold": true,
              "align": "center",
              "text": "Observaciones",
              "kind": "label"
            }
          ],
          [
            {
              "id": "t15_r3_c0",
              "widthPct": 25.78,
              "rowSpan": 1,
              "vMerge": "continue",
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "",
              "kind": "label"
            },
            {
              "id": "t15_r3_c1",
              "widthPct": 32.34,
              "rowSpan": 1,
              "vMerge": "continue",
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "",
              "kind": "label"
            },
            {
              "id": "t15_r3_c2",
              "widthPct": 5.41,
              "rowSpan": 1,
              "vMerge": null,
              "fill": "D6E3BC",
              "bold": true,
              "align": "center",
              "text": "SI",
              "kind": "banner"
            },
            {
              "id": "t15_r3_c3",
              "widthPct": 5.41,
              "rowSpan": 1,
              "vMerge": null,
              "fill": "D6E3BC",
              "bold": true,
              "align": "center",
              "text": "NO",
              "kind": "banner"
            },
            {
              "id": "t15_r3_c4",
              "widthPct": 31.08,
              "rowSpan": 1,
              "vMerge": "continue",
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "",
              "kind": "label"
            }
          ],
          [
            {
              "id": "t15_r4_c0",
              "widthPct": 25.78,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": true,
              "align": "left",
              "text": "PERSONALES",
              "kind": "label"
            },
            {
              "id": "t15_r4_c1",
              "widthPct": 32.34,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "",
              "kind": "input",
              "fieldKey": "t15_r4_c1",
              "placeholder": "PERSONALES"
            },
            {
              "id": "t15_r4_c2",
              "widthPct": 5.41,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": true,
              "align": "center",
              "text": "☐",
              "kind": "checkbox_only",
              "checkboxes": [
                {
                  "key": "t15_r4_c2_cb0",
                  "label": ""
                }
              ]
            },
            {
              "id": "t15_r4_c3",
              "widthPct": 5.41,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": true,
              "align": "center",
              "text": "☐",
              "kind": "checkbox_only",
              "checkboxes": [
                {
                  "key": "t15_r4_c3_cb0",
                  "label": ""
                }
              ]
            },
            {
              "id": "t15_r4_c4",
              "widthPct": 31.08,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "",
              "kind": "input",
              "fieldKey": "t15_r4_c4"
            }
          ],
          [
            {
              "id": "t15_r5_c0",
              "widthPct": 25.78,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": true,
              "align": "left",
              "text": "CURRICULARES",
              "kind": "label"
            },
            {
              "id": "t15_r5_c1",
              "widthPct": 32.34,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "",
              "kind": "input",
              "fieldKey": "t15_r5_c1",
              "placeholder": "CURRICULARES"
            },
            {
              "id": "t15_r5_c2",
              "widthPct": 5.41,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": true,
              "align": "center",
              "text": "☐",
              "kind": "checkbox_only",
              "checkboxes": [
                {
                  "key": "t15_r5_c2_cb0",
                  "label": ""
                }
              ]
            },
            {
              "id": "t15_r5_c3",
              "widthPct": 5.41,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": true,
              "align": "center",
              "text": "☐",
              "kind": "checkbox_only",
              "checkboxes": [
                {
                  "key": "t15_r5_c3_cb0",
                  "label": ""
                }
              ]
            },
            {
              "id": "t15_r5_c4",
              "widthPct": 31.08,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "",
              "kind": "input",
              "fieldKey": "t15_r5_c4"
            }
          ],
          [
            {
              "id": "t15_r6_c0",
              "widthPct": 25.78,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": true,
              "align": "left",
              "text": "MEDIOS Y RECURSOS MATERIALES",
              "kind": "label"
            },
            {
              "id": "t15_r6_c1",
              "widthPct": 32.34,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "",
              "kind": "input",
              "fieldKey": "t15_r6_c1",
              "placeholder": "MEDIOS Y RECURSOS MATERIALES"
            },
            {
              "id": "t15_r6_c2",
              "widthPct": 5.41,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": true,
              "align": "center",
              "text": "☐",
              "kind": "checkbox_only",
              "checkboxes": [
                {
                  "key": "t15_r6_c2_cb0",
                  "label": ""
                }
              ]
            },
            {
              "id": "t15_r6_c3",
              "widthPct": 5.41,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": true,
              "align": "center",
              "text": "☐",
              "kind": "checkbox_only",
              "checkboxes": [
                {
                  "key": "t15_r6_c3_cb0",
                  "label": ""
                }
              ]
            },
            {
              "id": "t15_r6_c4",
              "widthPct": 31.08,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "",
              "kind": "input",
              "fieldKey": "t15_r6_c4"
            }
          ],
          [
            {
              "id": "t15_r7_c0",
              "widthPct": 25.78,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": true,
              "align": "left",
              "text": "ORGANIZATIVOS",
              "kind": "label"
            },
            {
              "id": "t15_r7_c1",
              "widthPct": 32.34,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "",
              "kind": "input",
              "fieldKey": "t15_r7_c1",
              "placeholder": "ORGANIZATIVOS"
            },
            {
              "id": "t15_r7_c2",
              "widthPct": 5.41,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": true,
              "align": "center",
              "text": "☐",
              "kind": "checkbox_only",
              "checkboxes": [
                {
                  "key": "t15_r7_c2_cb0",
                  "label": ""
                }
              ]
            },
            {
              "id": "t15_r7_c3",
              "widthPct": 5.41,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": true,
              "align": "center",
              "text": "☐",
              "kind": "checkbox_only",
              "checkboxes": [
                {
                  "key": "t15_r7_c3_cb0",
                  "label": ""
                }
              ]
            },
            {
              "id": "t15_r7_c4",
              "widthPct": 31.08,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "",
              "kind": "input",
              "fieldKey": "t15_r7_c4"
            }
          ],
          [
            {
              "id": "t15_r8_c0",
              "widthPct": 25.78,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": true,
              "align": "left",
              "text": "FAMILIARES",
              "kind": "label"
            },
            {
              "id": "t15_r8_c1",
              "widthPct": 32.34,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "",
              "kind": "input",
              "fieldKey": "t15_r8_c1",
              "placeholder": "FAMILIARES"
            },
            {
              "id": "t15_r8_c2",
              "widthPct": 5.41,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": true,
              "align": "center",
              "text": "☐",
              "kind": "checkbox_only",
              "checkboxes": [
                {
                  "key": "t15_r8_c2_cb0",
                  "label": ""
                }
              ]
            },
            {
              "id": "t15_r8_c3",
              "widthPct": 5.41,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": true,
              "align": "center",
              "text": "☐",
              "kind": "checkbox_only",
              "checkboxes": [
                {
                  "key": "t15_r8_c3_cb0",
                  "label": ""
                }
              ]
            },
            {
              "id": "t15_r8_c4",
              "widthPct": 31.08,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "",
              "kind": "input",
              "fieldKey": "t15_r8_c4"
            }
          ],
          [
            {
              "id": "t15_r9_c0",
              "widthPct": 25.78,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": true,
              "align": "left",
              "text": "OTROS APOYOS\nIndique cuál:",
              "kind": "prompt_input",
              "fieldKey": "t15_r9_c0_otro",
              "placeholder": "Indique cuál..."
            },
            {
              "id": "t15_r9_c1",
              "widthPct": 32.34,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "",
              "kind": "input",
              "fieldKey": "t15_r9_c1",
              "placeholder": "OTROS APOYOS\nIndique cuál:"
            },
            {
              "id": "t15_r9_c2",
              "widthPct": 5.41,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": true,
              "align": "center",
              "text": "☐",
              "kind": "checkbox_only",
              "checkboxes": [
                {
                  "key": "t15_r9_c2_cb0",
                  "label": ""
                }
              ]
            },
            {
              "id": "t15_r9_c3",
              "widthPct": 5.41,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": true,
              "align": "center",
              "text": "☐",
              "kind": "checkbox_only",
              "checkboxes": [
                {
                  "key": "t15_r9_c3_cb0",
                  "label": ""
                }
              ]
            },
            {
              "id": "t15_r9_c4",
              "widthPct": 31.08,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "",
              "kind": "input",
              "fieldKey": "t15_r9_c4"
            }
          ]
        ]
      },
      {
        "tableIndex": 16,
        "rows": [
          [
            {
              "id": "t16_r0_c0",
              "widthPct": 100.0,
              "rowSpan": 1,
              "vMerge": null,
              "fill": "C2D69B",
              "bold": true,
              "align": "left",
              "text": "2. ESTRATEGIAS",
              "kind": "banner"
            }
          ],
          [
            {
              "id": "t16_r1_c0",
              "widthPct": 49.89,
              "rowSpan": 1,
              "vMerge": null,
              "fill": "D6E3BC",
              "bold": true,
              "align": "left",
              "text": "Describa las estrategias de trabajo utilizadas entre los profesores y otros profesionales del establecimiento para abordar la respuesta educativa a las NEE de este estudiante que han resultado ser efectivas.",
              "kind": "banner"
            },
            {
              "id": "t16_r1_c1",
              "widthPct": 50.11,
              "rowSpan": 1,
              "vMerge": null,
              "fill": "D6E3BC",
              "bold": true,
              "align": "left",
              "text": "Describa la efectividad de las estrategias de apoyo utilizadas con la familia y las recomendaciones para el período escolar siguiente.",
              "kind": "banner"
            }
          ],
          [
            {
              "id": "t16_r2_c0",
              "widthPct": 49.89,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "",
              "kind": "input",
              "fieldKey": "t16_r2_c0",
              "placeholder": "Describa las estrategias de trabajo utilizadas ent"
            },
            {
              "id": "t16_r2_c1",
              "widthPct": 50.11,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "",
              "kind": "input",
              "fieldKey": "t16_r2_c1",
              "placeholder": "Describa la efectividad de las estrategias de apoy"
            }
          ]
        ]
      },
      {
        "tableIndex": 17,
        "rows": [
          [
            {
              "id": "t17_r0_c0",
              "widthPct": 100.0,
              "rowSpan": 1,
              "vMerge": null,
              "fill": "C2D69B",
              "bold": true,
              "align": "left",
              "text": "3. Describa los nuevos apoyos que se deben incorporar, para favorecer el aprendizaje y la participación del estudiante en el contexto escolar.",
              "kind": "banner"
            }
          ],
          [
            {
              "id": "t17_r1_c0",
              "widthPct": 100.0,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "",
              "kind": "input",
              "fieldKey": "t17_r1_c0",
              "placeholder": "COMENTARIOS, OBSERVACIONES Y SUGERENCIAS PARA EL PRÓXIMO PERÍODO (señalar si el estudiante será o no promovido, indicar el curso y las razones de la permanencia o promoción) :",
              "multiline": true
            }
          ],
          [
            {
              "id": "t17_r2_c0",
              "widthPct": 100.0,
              "rowSpan": 1,
              "vMerge": null,
              "fill": "EAF1DD",
              "bold": true,
              "align": "left",
              "text": "COMENTARIOS, OBSERVACIONES Y SUGERENCIAS PARA EL PRÓXIMO PERÍODO (señalar si el estudiante será o no promovido, indicar el curso y las razones de la permanencia o promoción) :",
              "kind": "label"
            }
          ],
          [
            {
              "id": "t17_r3_c0",
              "widthPct": 100.0,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "",
              "kind": "input",
              "fieldKey": "t17_r3_c0",
              "placeholder": "Escriba aquí su respuesta...",
              "multiline": true
            }
          ]
        ]
      }
    ]
  },
  "TEA": {
    "codigo": "TEA",
    "tipoNee": "NEEP",
    "nombreCorto": "Trastorno del Espectro Autista (TEA)",
    "tituloOficial": "FORMULARIO ÚNICO DE REEVALUACIÓN – TRASTORNO DEL ESPECTRO AUTISTA",
    "subtituloNormativo": "Reevaluación Diagnóstica Integral de Necesidades Educativas Especiales. Decreto Supremo Nº 170/2009",
    "footerLegal": "LOS DATOS DE ESTE DOCUMENTO SON CONFIDENCIALES SU DIVULGACIÓN O USO INDEBIDO SERÁ PENADO POR LEY",
    "intro": [
      "La evaluación de la efectividad de la respuesta educativa implementada para el/la estudiante debe ser realizada colaborativamente por el equipo de profesionales. Este formulario debe considerar la información del progreso del alumno/a recogida en el proceso de reevaluación."
    ],
    "palette": {
      "primary": "#9BBB59",
      "secondary": "#C2D69B",
      "tertiary": "#EAF1DD"
    },
    "tables": [
      {
        "tableIndex": 0,
        "rows": [
          [
            {
              "id": "t0_r0_c0",
              "widthPct": 100.0,
              "rowSpan": 1,
              "vMerge": null,
              "fill": "9BBB59",
              "bold": true,
              "align": "left",
              "text": "1. DATOS DE INDENTIFICACIÓN (Escriba con letra legible o marque con una equis (X) según corresponda)",
              "kind": "banner"
            }
          ],
          [
            {
              "id": "t0_r1_c0",
              "widthPct": 100.0,
              "rowSpan": 1,
              "vMerge": null,
              "fill": "C2D69B",
              "bold": true,
              "align": "left",
              "text": "DEL ESTUDIANTE",
              "kind": "banner"
            }
          ],
          [
            {
              "id": "t0_r2_c0",
              "widthPct": 48.26,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "",
              "kind": "input",
              "fieldKey": "t0_r2_c0",
              "autoFill": "estudiante.nombre",
              "placeholder": "Nombres y Apellidos"
            },
            {
              "id": "t0_r2_c1",
              "widthPct": 20.85,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "",
              "kind": "input",
              "fieldKey": "t0_r2_c1",
              "autoFill": "estudiante.fechaNacimiento",
              "placeholder": "Fecha nacimiento (dd/mm/aaaa)"
            },
            {
              "id": "t0_r2_c2",
              "widthPct": 16.75,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "",
              "kind": "input",
              "fieldKey": "t0_r2_c2",
              "autoFill": "estudiante.edad",
              "placeholder": "Edad (en años y meses)"
            },
            {
              "id": "t0_r2_c3",
              "widthPct": 14.14,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "",
              "kind": "input",
              "fieldKey": "t0_r2_c3",
              "autoFill": "estudiante.rut",
              "placeholder": "RUN"
            }
          ],
          [
            {
              "id": "t0_r3_c0",
              "widthPct": 48.26,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "Nombres y Apellidos",
              "kind": "label"
            },
            {
              "id": "t0_r3_c1",
              "widthPct": 20.85,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "Fecha nacimiento (dd/mm/aaaa)",
              "kind": "label"
            },
            {
              "id": "t0_r3_c2",
              "widthPct": 16.75,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "Edad (en años y meses)",
              "kind": "label"
            },
            {
              "id": "t0_r3_c3",
              "widthPct": 14.14,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "RUN",
              "kind": "label"
            }
          ],
          [
            {
              "id": "t0_r4_c0",
              "widthPct": 13.61,
              "rowSpan": 2,
              "vMerge": "restart",
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "Opción Educativa",
              "kind": "label"
            },
            {
              "id": "t0_r4_c1",
              "widthPct": 25.02,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "☐ Escuela Especial  ☐PIE",
              "kind": "checkbox_only",
              "checkboxes": [
                {
                  "key": "t0_r4_c1_cb0",
                  "label": "Escuela Especial"
                },
                {
                  "key": "t0_r4_c1_cb1",
                  "label": "PIE"
                }
              ]
            },
            {
              "id": "t0_r4_c2",
              "widthPct": 19.97,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "",
              "kind": "input",
              "fieldKey": "t0_r4_c2",
              "autoFill": "estudiante.cursoActual",
              "placeholder": "Curso / Nivel educativo actual"
            },
            {
              "id": "t0_r4_c3",
              "widthPct": 41.39,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "Vía  comunicación:",
              "kind": "prompt_input",
              "fieldKey": "t0_r4_c3"
            }
          ],
          [
            {
              "id": "t0_r5_c0",
              "widthPct": 13.61,
              "rowSpan": 1,
              "vMerge": "continue",
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "",
              "kind": "label"
            },
            {
              "id": "t0_r5_c1",
              "widthPct": 25.02,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "Otra:",
              "kind": "prompt_input",
              "fieldKey": "t0_r5_c1_otra"
            },
            {
              "id": "t0_r5_c2",
              "widthPct": 19.97,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "Curso / Nivel educativo actual",
              "kind": "label"
            },
            {
              "id": "t0_r5_c3",
              "widthPct": 41.39,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "☐ Oral  ☐ lengua señas  ☐ otra",
              "kind": "checkbox_only",
              "checkboxes": [
                {
                  "key": "t0_r5_c3_cb0",
                  "label": "Oral"
                },
                {
                  "key": "t0_r5_c3_cb1",
                  "label": "lengua señas"
                },
                {
                  "key": "t0_r5_c3_cb2",
                  "label": "otra"
                }
              ]
            }
          ],
          [
            {
              "id": "t0_r6_c0",
              "widthPct": 46.97,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "",
              "kind": "input",
              "fieldKey": "t0_r6_c0",
              "autoFill": "establecimiento.nombre",
              "placeholder": "Establecimiento Educacional al que asiste"
            },
            {
              "id": "t0_r6_c1",
              "widthPct": 11.64,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "",
              "kind": "input",
              "fieldKey": "t0_r6_c1",
              "autoFill": "establecimiento.rbd",
              "placeholder": "RBD"
            },
            {
              "id": "t0_r6_c2",
              "widthPct": 41.39,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "",
              "kind": "input",
              "fieldKey": "t0_r6_c2",
              "autoFill": "establecimiento.director",
              "placeholder": "Nombre y firma Director/a"
            }
          ],
          [
            {
              "id": "t0_r7_c0",
              "widthPct": 46.97,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "Establecimiento Educacional al que asiste",
              "kind": "label"
            },
            {
              "id": "t0_r7_c1",
              "widthPct": 11.64,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "RBD",
              "kind": "label"
            },
            {
              "id": "t0_r7_c2",
              "widthPct": 41.39,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "Nombre y firma Director/a",
              "kind": "label"
            }
          ]
        ]
      },
      {
        "tableIndex": 1,
        "rows": [
          [
            {
              "id": "t1_r0_c0",
              "widthPct": 100.0,
              "rowSpan": 1,
              "vMerge": null,
              "fill": "C2D69B",
              "bold": true,
              "align": "left",
              "text": "DE LOS PROFESIONALES",
              "kind": "banner"
            }
          ],
          [
            {
              "id": "t1_r1_c0",
              "widthPct": 100.0,
              "rowSpan": 1,
              "vMerge": null,
              "fill": "D6E3BC",
              "bold": true,
              "align": "left",
              "text": "Profesional responsable del proceso de reevaluación integral del estudiante.",
              "kind": "banner"
            }
          ],
          [
            {
              "id": "t1_r2_c0",
              "widthPct": 83.12,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "",
              "kind": "input",
              "fieldKey": "t1_r2_c0",
              "autoFill": "profesional.nombre",
              "placeholder": "Nombres y Apellidos",
              "multiline": true
            },
            {
              "id": "t1_r2_c1",
              "widthPct": 16.88,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "",
              "kind": "input",
              "fieldKey": "t1_r2_c1",
              "autoFill": "profesional.rut",
              "placeholder": "RUT"
            }
          ],
          [
            {
              "id": "t1_r3_c0",
              "widthPct": 83.12,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "Nombres y Apellidos",
              "kind": "label"
            },
            {
              "id": "t1_r3_c1",
              "widthPct": 16.88,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "RUT",
              "kind": "label"
            }
          ],
          [
            {
              "id": "t1_r4_c0",
              "widthPct": 51.14,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "",
              "kind": "input",
              "fieldKey": "t1_r4_c0",
              "autoFill": "profesional.profesion",
              "placeholder": "Profesión/ Especialidad"
            },
            {
              "id": "t1_r4_c1",
              "widthPct": 30.59,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "",
              "kind": "input",
              "fieldKey": "t1_r4_c1",
              "autoFill": "profesional.cargo",
              "placeholder": "Cargo"
            },
            {
              "id": "t1_r4_c2",
              "widthPct": 18.27,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "",
              "kind": "input",
              "fieldKey": "t1_r4_c2",
              "autoFill": "profesional.telefono",
              "placeholder": "Fono contacto"
            }
          ],
          [
            {
              "id": "t1_r5_c0",
              "widthPct": 51.14,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "Profesión/ Especialidad",
              "kind": "label"
            },
            {
              "id": "t1_r5_c1",
              "widthPct": 30.59,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "Cargo",
              "kind": "label"
            },
            {
              "id": "t1_r5_c2",
              "widthPct": 18.27,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "Fono contacto",
              "kind": "label"
            }
          ],
          [
            {
              "id": "t1_r6_c0",
              "widthPct": 59.48,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "",
              "kind": "input",
              "fieldKey": "t1_r6_c0",
              "autoFill": "profesional.email",
              "placeholder": "E-mail contacto"
            },
            {
              "id": "t1_r6_c1",
              "widthPct": 22.24,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "",
              "kind": "input",
              "fieldKey": "t1_r6_c1",
              "autoFill": "profesional.firma",
              "placeholder": "Firma profesional"
            },
            {
              "id": "t1_r6_c2",
              "widthPct": 18.27,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "",
              "kind": "input",
              "fieldKey": "t1_r6_c2",
              "placeholder": "Fecha"
            }
          ],
          [
            {
              "id": "t1_r7_c0",
              "widthPct": 59.48,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "E-mail contacto",
              "kind": "label"
            },
            {
              "id": "t1_r7_c1",
              "widthPct": 22.24,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "Firma profesional",
              "kind": "label"
            },
            {
              "id": "t1_r7_c2",
              "widthPct": 18.27,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "Fecha",
              "kind": "label"
            }
          ]
        ]
      },
      {
        "tableIndex": 2,
        "rows": [
          [
            {
              "id": "t2_r0_c0",
              "widthPct": 100.0,
              "rowSpan": 1,
              "vMerge": null,
              "fill": "D6E3BC",
              "bold": true,
              "align": "left",
              "text": "Personas que han participado en el proceso de entrega de apoyos al estudiante durante el período que se evalúa (profesores, profesionales asistentes de la educación, familiares, asistentes, compañeros de curso, otros).",
              "kind": "banner"
            }
          ],
          [
            {
              "id": "t2_r1_c0",
              "widthPct": 35.85,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "Profesionales (Nombre completo)",
              "kind": "label"
            },
            {
              "id": "t2_r1_c1",
              "widthPct": 20.86,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "Profesión/ Especialidad/ Cargo",
              "kind": "label"
            },
            {
              "id": "t2_r1_c2",
              "widthPct": 29.21,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "center",
              "text": "Fono/E-mail",
              "kind": "label"
            },
            {
              "id": "t2_r1_c3",
              "widthPct": 14.08,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "Registro profesional",
              "kind": "label"
            }
          ],
          [
            {
              "id": "t2_r2_c0",
              "widthPct": 35.85,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "",
              "kind": "input",
              "fieldKey": "t2_r2_c0",
              "autoFill": "equipo.row0.nombre",
              "placeholder": "Profesionales (Nombre completo)"
            },
            {
              "id": "t2_r2_c1",
              "widthPct": 20.86,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "",
              "kind": "input",
              "fieldKey": "t2_r2_c1",
              "autoFill": "equipo.row0.especialidad",
              "placeholder": "Profesión/ Especialidad/ Cargo"
            },
            {
              "id": "t2_r2_c2",
              "widthPct": 29.21,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "",
              "kind": "input",
              "fieldKey": "t2_r2_c2",
              "autoFill": "equipo.row0.contacto",
              "placeholder": "Fono/E-mail"
            },
            {
              "id": "t2_r2_c3",
              "widthPct": 14.08,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "",
              "kind": "input",
              "fieldKey": "t2_r2_c3",
              "autoFill": "equipo.row0.registro",
              "placeholder": "Registro profesional"
            }
          ],
          [
            {
              "id": "t2_r3_c0",
              "widthPct": 35.85,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "",
              "kind": "input",
              "fieldKey": "t2_r3_c0",
              "autoFill": "equipo.row1.nombre"
            },
            {
              "id": "t2_r3_c1",
              "widthPct": 20.86,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "",
              "kind": "input",
              "fieldKey": "t2_r3_c1",
              "autoFill": "equipo.row1.especialidad"
            },
            {
              "id": "t2_r3_c2",
              "widthPct": 29.21,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "",
              "kind": "input",
              "fieldKey": "t2_r3_c2",
              "autoFill": "equipo.row1.contacto"
            },
            {
              "id": "t2_r3_c3",
              "widthPct": 14.08,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "",
              "kind": "input",
              "fieldKey": "t2_r3_c3",
              "autoFill": "equipo.row1.registro"
            }
          ],
          [
            {
              "id": "t2_r4_c0",
              "widthPct": 35.85,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "",
              "kind": "input",
              "fieldKey": "t2_r4_c0",
              "autoFill": "equipo.row2.nombre"
            },
            {
              "id": "t2_r4_c1",
              "widthPct": 20.86,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "",
              "kind": "input",
              "fieldKey": "t2_r4_c1",
              "autoFill": "equipo.row2.especialidad"
            },
            {
              "id": "t2_r4_c2",
              "widthPct": 29.21,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "",
              "kind": "input",
              "fieldKey": "t2_r4_c2",
              "autoFill": "equipo.row2.contacto"
            },
            {
              "id": "t2_r4_c3",
              "widthPct": 14.08,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "",
              "kind": "input",
              "fieldKey": "t2_r4_c3",
              "autoFill": "equipo.row2.registro"
            }
          ],
          [
            {
              "id": "t2_r5_c0",
              "widthPct": 35.85,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "",
              "kind": "input",
              "fieldKey": "t2_r5_c0",
              "autoFill": "equipo.row3.nombre"
            },
            {
              "id": "t2_r5_c1",
              "widthPct": 20.86,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "",
              "kind": "input",
              "fieldKey": "t2_r5_c1",
              "autoFill": "equipo.row3.especialidad"
            },
            {
              "id": "t2_r5_c2",
              "widthPct": 29.21,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "",
              "kind": "input",
              "fieldKey": "t2_r5_c2",
              "autoFill": "equipo.row3.contacto"
            },
            {
              "id": "t2_r5_c3",
              "widthPct": 14.08,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "",
              "kind": "input",
              "fieldKey": "t2_r5_c3",
              "autoFill": "equipo.row3.registro"
            }
          ],
          [
            {
              "id": "t2_r6_c0",
              "widthPct": 35.85,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "",
              "kind": "input",
              "fieldKey": "t2_r6_c0",
              "autoFill": "equipo.row4.nombre"
            },
            {
              "id": "t2_r6_c1",
              "widthPct": 20.86,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "",
              "kind": "input",
              "fieldKey": "t2_r6_c1",
              "autoFill": "equipo.row4.especialidad"
            },
            {
              "id": "t2_r6_c2",
              "widthPct": 29.21,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "",
              "kind": "input",
              "fieldKey": "t2_r6_c2",
              "autoFill": "equipo.row4.contacto"
            },
            {
              "id": "t2_r6_c3",
              "widthPct": 14.08,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "",
              "kind": "input",
              "fieldKey": "t2_r6_c3",
              "autoFill": "equipo.row4.registro"
            }
          ]
        ]
      },
      {
        "tableIndex": 3,
        "rows": [
          [
            {
              "id": "t3_r0_c0",
              "widthPct": 100.0,
              "rowSpan": 1,
              "vMerge": null,
              "fill": "C2D69B",
              "bold": true,
              "align": "left",
              "text": "2-. SINTESIS DE LA REEVALUACIÓN DIAGNÓSTICA",
              "kind": "banner"
            }
          ],
          [
            {
              "id": "t3_r1_c0",
              "widthPct": 100.0,
              "rowSpan": 1,
              "vMerge": null,
              "fill": "D6E3BC",
              "bold": true,
              "align": "left",
              "text": "DIAGNÓSTICO  este recuadro debe ser completado por un profesional competente, Art.16/Decreto Nº170, sin embargo debe contar con  el respaldo y la información de  un médico especialista.",
              "kind": "banner"
            }
          ],
          [
            {
              "id": "t3_r2_c0",
              "widthPct": 100.0,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": true,
              "align": "left",
              "text": "☐ Trastorno del Espectro Autista\n☐ Trastorno generalizado del desarrollo no especificado\n☐ Trastorno de Asperger",
              "kind": "checkbox_only",
              "checkboxes": [
                {
                  "key": "t3_r2_c0_cb0",
                  "label": "Trastorno del Espectro Autista"
                },
                {
                  "key": "t3_r2_c0_cb1",
                  "label": "Trastorno generalizado del desarrollo no especificado"
                },
                {
                  "key": "t3_r2_c0_cb2",
                  "label": "Trastorno de Asperger"
                }
              ]
            }
          ],
          [
            {
              "id": "t3_r3_c0",
              "widthPct": 24.04,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "¿Existen cambios en el diagnostico inicial?",
              "kind": "label"
            },
            {
              "id": "t3_r3_c1",
              "widthPct": 4.37,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "☐\nSI",
              "kind": "checkbox_only",
              "checkboxes": [
                {
                  "key": "t3_r3_c1_cb0",
                  "label": "SI"
                }
              ]
            },
            {
              "id": "t3_r3_c2",
              "widthPct": 4.53,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "☐\nNO",
              "kind": "checkbox_only",
              "checkboxes": [
                {
                  "key": "t3_r3_c2_cb0",
                  "label": "NO"
                }
              ]
            },
            {
              "id": "t3_r3_c3",
              "widthPct": 49.66,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "Indique modificaciones o un nuevo diagnostico:",
              "kind": "prompt_input",
              "fieldKey": "t3_r3_c3",
              "multiline": true
            },
            {
              "id": "t3_r3_c4",
              "widthPct": 17.41,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "center",
              "text": "Fecha emisión\nDiagnostico actual",
              "kind": "label"
            }
          ],
          [
            {
              "id": "t3_r4_c0",
              "widthPct": 100.0,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "Profesional (es) que emite (n) el nuevo diagnostico o sus modificaciones (especificar su (s)  especialidad (es)",
              "kind": "prompt_input",
              "fieldKey": "t3_r4_c0",
              "multiline": true
            }
          ],
          [
            {
              "id": "t3_r5_c0",
              "widthPct": 100.0,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "Es necesario adjuntar certificado (s) del (los) profesional (es) de la salud.",
              "kind": "label"
            }
          ]
        ]
      },
      {
        "tableIndex": 4,
        "rows": [
          [
            {
              "id": "t4_r0_c0",
              "widthPct": 100.0,
              "rowSpan": 1,
              "vMerge": null,
              "fill": "EAF1DD",
              "bold": true,
              "align": "left",
              "text": "OBSERVACIONES",
              "kind": "label"
            }
          ],
          [
            {
              "id": "t4_r1_c0",
              "widthPct": 100.0,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "Señale algún aspecto importante de enfatizar respecto de los cambios en el diagnóstico y respecto a los progresos, avances y apoyos entregados.",
              "kind": "prompt_input",
              "fieldKey": "t4_r1_c0",
              "multiline": true
            }
          ]
        ]
      },
      {
        "tableIndex": 5,
        "rows": [
          [
            {
              "id": "t5_r0_c0",
              "widthPct": 100.0,
              "rowSpan": 1,
              "vMerge": null,
              "fill": "C2D69B",
              "bold": true,
              "align": "left",
              "text": "3. DOCUMENTOS (EVIDENCIAS) DEL PROCESO DE REEVALUACIÓN QUE SE ADJUNTAN A ESTE FORMULARIO",
              "kind": "banner"
            }
          ],
          [
            {
              "id": "t5_r1_c0",
              "widthPct": 100.0,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": true,
              "align": "left",
              "text": "☐Pauta de observación  ☐  Observación en el contexto escolar (aula, patio, otras dependencias del establecimiento)\nCertificados/Protocolos/ Informes:\n☐ Escolar  ☐ Social  ☐ Neurológico  ☐ Psicológico  ☐ Fonoaudiológico  ☐ Evaluación pedagógica  ☐ Psicopedagógica\n☐ Valoración de salud  ☐ Examen médico especialista (señale cuál)",
              "kind": "prompt_checkbox",
              "checkboxes": [
                {
                  "key": "t5_r1_c0_cb0",
                  "label": "Pauta de observación"
                },
                {
                  "key": "t5_r1_c0_cb1",
                  "label": "Observación en el contexto escolar (aula, patio, otras dependencias del est"
                },
                {
                  "key": "t5_r1_c0_cb2",
                  "label": "Escolar"
                },
                {
                  "key": "t5_r1_c0_cb3",
                  "label": "Social"
                },
                {
                  "key": "t5_r1_c0_cb4",
                  "label": "Neurológico"
                },
                {
                  "key": "t5_r1_c0_cb5",
                  "label": "Psicológico"
                },
                {
                  "key": "t5_r1_c0_cb6",
                  "label": "Fonoaudiológico"
                },
                {
                  "key": "t5_r1_c0_cb7",
                  "label": "Evaluación pedagógica"
                },
                {
                  "key": "t5_r1_c0_cb8",
                  "label": "Psicopedagógica"
                },
                {
                  "key": "t5_r1_c0_cb9",
                  "label": "Valoración de salud"
                },
                {
                  "key": "t5_r1_c0_cb10",
                  "label": "Examen médico especialista (señale cuál)"
                }
              ],
              "fieldKey": "t5_r1_c0_txt",
              "placeholder": "Especificar..."
            }
          ],
          [
            {
              "id": "t5_r2_c0",
              "widthPct": 50.0,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": true,
              "align": "left",
              "text": "☐ Otro(s) (especificar):",
              "kind": "prompt_checkbox",
              "checkboxes": [
                {
                  "key": "t5_r2_c0_cb0",
                  "label": "Otro(s) (especificar):"
                }
              ],
              "fieldKey": "t5_r2_c0_txt",
              "placeholder": "Especificar..."
            },
            {
              "id": "t5_r2_c1",
              "widthPct": 50.0,
              "rowSpan": 1,
              "vMerge": null,
              "fill": "EAF1DD",
              "bold": true,
              "align": "left",
              "text": "Señale el número de documentos que se adjuntan:",
              "kind": "prompt_input",
              "fieldKey": "t5_r2_c1",
              "multiline": true
            }
          ]
        ]
      },
      {
        "tableIndex": 6,
        "rows": [
          [
            {
              "id": "t6_r0_c0",
              "widthPct": 78.71,
              "rowSpan": 1,
              "vMerge": null,
              "fill": "9BBB59",
              "bold": true,
              "align": "left",
              "text": "4. REEVALUACIÓN  ESPECÍFICA O ESPECIALIZADA",
              "kind": "banner"
            },
            {
              "id": "t6_r0_c1",
              "widthPct": 21.29,
              "rowSpan": 1,
              "vMerge": null,
              "fill": "C2D69B",
              "bold": true,
              "align": "left",
              "text": "RUN estudiante:",
              "kind": "banner",
              "fieldKey": "t6_r0_c1_run",
              "autoFill": "estudiante.rut"
            }
          ],
          [
            {
              "id": "t6_r1_c0",
              "widthPct": 100.0,
              "rowSpan": 1,
              "vMerge": null,
              "fill": "C2D69B",
              "bold": true,
              "align": "left",
              "text": "a. ÁREA INTERACCIÓN SOCIAL",
              "kind": "banner"
            }
          ]
        ]
      },
      {
        "tableIndex": 7,
        "rows": [
          [
            {
              "id": "t7_r0_c0",
              "widthPct": 100.0,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": true,
              "align": "left",
              "text": "Señale fuentes de información e instrumentos de evaluación utilizados:\n☐ Entrevista a la familia  ☐ Observación en el contexto escolar (Indicar:  )\n☐ Aplicación de instrumento (cuáles):",
              "kind": "prompt_checkbox",
              "checkboxes": [
                {
                  "key": "t7_r0_c0_cb0",
                  "label": "Entrevista a la familia"
                },
                {
                  "key": "t7_r0_c0_cb1",
                  "label": "Observación en el contexto escolar (Indicar:  )"
                },
                {
                  "key": "t7_r0_c0_cb2",
                  "label": "Aplicación de instrumento (cuáles):"
                }
              ],
              "fieldKey": "t7_r0_c0_txt",
              "placeholder": "Especificar..."
            }
          ],
          [
            {
              "id": "t7_r1_c0",
              "widthPct": 100.0,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": true,
              "align": "left",
              "text": "Describa los progresos en el comportamiento del o la estudiante en esta área:",
              "kind": "label"
            }
          ],
          [
            {
              "id": "t7_r2_c0",
              "widthPct": 100.0,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "",
              "kind": "input",
              "fieldKey": "t7_r2_c0",
              "placeholder": "Describa aquellos aspectos de esta área a los cuales darle énfasis durante el próximo periodo académico:",
              "multiline": true
            }
          ],
          [
            {
              "id": "t7_r3_c0",
              "widthPct": 100.0,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": true,
              "align": "left",
              "text": "Describa aquellos aspectos de esta área a los cuales darle énfasis durante el próximo periodo académico:",
              "kind": "prompt_input",
              "fieldKey": "t7_r3_c0",
              "multiline": true
            }
          ]
        ]
      },
      {
        "tableIndex": 8,
        "rows": [
          [
            {
              "id": "t8_r0_c0",
              "widthPct": 100.0,
              "rowSpan": 1,
              "vMerge": null,
              "fill": "C2D69B",
              "bold": true,
              "align": "left",
              "text": "b. ÁREA LENGUAJE Y COMUNICACIÓN",
              "kind": "banner"
            }
          ],
          [
            {
              "id": "t8_r1_c0",
              "widthPct": 100.0,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": true,
              "align": "left",
              "text": "Señale fuentes de información e instrumentos de evaluación utilizados:\n☐ Entrevista a la familia  ☐ Observación en el contexto escolar (Indicar:  )",
              "kind": "checkbox_only",
              "checkboxes": [
                {
                  "key": "t8_r1_c0_cb0",
                  "label": "Entrevista a la familia"
                },
                {
                  "key": "t8_r1_c0_cb1",
                  "label": "Observación en el contexto escolar (Indicar:  )"
                }
              ]
            }
          ],
          [
            {
              "id": "t8_r2_c0",
              "widthPct": 100.0,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": true,
              "align": "left",
              "text": "☐ Aplicación de instrumento (cuáles):",
              "kind": "prompt_checkbox",
              "checkboxes": [
                {
                  "key": "t8_r2_c0_cb0",
                  "label": "Aplicación de instrumento (cuáles):"
                }
              ],
              "fieldKey": "t8_r2_c0_txt",
              "placeholder": "Especificar..."
            }
          ],
          [
            {
              "id": "t8_r3_c0",
              "widthPct": 100.0,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": true,
              "align": "left",
              "text": "Describa los progresos del o la estudiante en esta área (ej.: comunicación verbal y no verbal, nivel semántico pragmático, desempeño comunicativo, entre otros):",
              "kind": "label"
            }
          ],
          [
            {
              "id": "t8_r4_c0",
              "widthPct": 100.0,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "",
              "kind": "input",
              "fieldKey": "t8_r4_c0",
              "placeholder": "Describa aquellos aspectos de esta área a los cuales darle énfasis durante el próximo periodo académico:",
              "multiline": true
            }
          ],
          [
            {
              "id": "t8_r5_c0",
              "widthPct": 100.0,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": true,
              "align": "left",
              "text": "Describa aquellos aspectos de esta área a los cuales darle énfasis durante el próximo periodo académico:",
              "kind": "prompt_input",
              "fieldKey": "t8_r5_c0",
              "multiline": true
            }
          ]
        ]
      },
      {
        "tableIndex": 9,
        "rows": [
          [
            {
              "id": "t9_r0_c0",
              "widthPct": 100.0,
              "rowSpan": 1,
              "vMerge": null,
              "fill": "C2D69B",
              "bold": true,
              "align": "left",
              "text": "c. ÁREA COGNITIVA",
              "kind": "banner"
            }
          ],
          [
            {
              "id": "t9_r1_c0",
              "widthPct": 100.0,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": true,
              "align": "left",
              "text": "Señale fuentes de información e instrumentos de evaluación utilizados:\n☐ Entrevista a la familia  ☐ Observación en el contexto escolar (Indicar:  )",
              "kind": "checkbox_only",
              "checkboxes": [
                {
                  "key": "t9_r1_c0_cb0",
                  "label": "Entrevista a la familia"
                },
                {
                  "key": "t9_r1_c0_cb1",
                  "label": "Observación en el contexto escolar (Indicar:  )"
                }
              ]
            }
          ],
          [
            {
              "id": "t9_r2_c0",
              "widthPct": 100.0,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": true,
              "align": "left",
              "text": "☐ Aplicación de instrumento (cuáles):",
              "kind": "prompt_checkbox",
              "checkboxes": [
                {
                  "key": "t9_r2_c0_cb0",
                  "label": "Aplicación de instrumento (cuáles):"
                }
              ],
              "fieldKey": "t9_r2_c0_txt",
              "placeholder": "Especificar..."
            }
          ],
          [
            {
              "id": "t9_r3_c0",
              "widthPct": 100.0,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": true,
              "align": "left",
              "text": "Describa los progresos del o la estudiante en esta área (ej.: estilo de aprendizaje, habilidades cognitivas, entre otros):",
              "kind": "label"
            }
          ],
          [
            {
              "id": "t9_r4_c0",
              "widthPct": 100.0,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "",
              "kind": "input",
              "fieldKey": "t9_r4_c0",
              "placeholder": "Describa aquellos aspectos de esta área a los cuales darle énfasis durante el próximo periodo académico:",
              "multiline": true
            }
          ],
          [
            {
              "id": "t9_r5_c0",
              "widthPct": 100.0,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": true,
              "align": "left",
              "text": "Describa aquellos aspectos de esta área a los cuales darle énfasis durante el próximo periodo académico:",
              "kind": "prompt_input",
              "fieldKey": "t9_r5_c0",
              "multiline": true
            }
          ]
        ]
      },
      {
        "tableIndex": 10,
        "rows": [
          [
            {
              "id": "t10_r0_c0",
              "widthPct": 100.0,
              "rowSpan": 1,
              "vMerge": null,
              "fill": "C2D69B",
              "bold": true,
              "align": "left",
              "text": "d. PROCESAMIENTO SENSORIAL",
              "kind": "banner"
            }
          ]
        ]
      },
      {
        "tableIndex": 11,
        "rows": [
          [
            {
              "id": "t11_r0_c0",
              "widthPct": 100.0,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": true,
              "align": "left",
              "text": "Señale fuentes de información e instrumentos de evaluación utilizados:\n☐ Entrevista a la familia  ☐ Observación  en el contexto escolar (Indicar:  )",
              "kind": "checkbox_only",
              "checkboxes": [
                {
                  "key": "t11_r0_c0_cb0",
                  "label": "Entrevista a la familia"
                },
                {
                  "key": "t11_r0_c0_cb1",
                  "label": "Observación  en el contexto escolar (Indicar:  )"
                }
              ]
            }
          ],
          [
            {
              "id": "t11_r1_c0",
              "widthPct": 100.0,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": true,
              "align": "left",
              "text": "☐ Aplicación de instrumento (cuáles):",
              "kind": "prompt_checkbox",
              "checkboxes": [
                {
                  "key": "t11_r1_c0_cb0",
                  "label": "Aplicación de instrumento (cuáles):"
                }
              ],
              "fieldKey": "t11_r1_c0_txt",
              "placeholder": "Especificar..."
            }
          ],
          [
            {
              "id": "t11_r2_c0",
              "widthPct": 100.0,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": true,
              "align": "left",
              "text": "Describa los progresos del o la estudiante en esta área (ej.: táctil, auditiva, visual, vestibular, entre otros):",
              "kind": "label"
            }
          ],
          [
            {
              "id": "t11_r3_c0",
              "widthPct": 100.0,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "",
              "kind": "input",
              "fieldKey": "t11_r3_c0",
              "placeholder": "Describa aquellos aspectos de esta área a los cuales darle énfasis durante el próximo periodo académico:",
              "multiline": true
            }
          ],
          [
            {
              "id": "t11_r4_c0",
              "widthPct": 100.0,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": true,
              "align": "left",
              "text": "Describa aquellos aspectos de esta área a los cuales darle énfasis durante el próximo periodo académico:",
              "kind": "prompt_input",
              "fieldKey": "t11_r4_c0",
              "multiline": true
            }
          ]
        ]
      },
      {
        "tableIndex": 12,
        "rows": [
          [
            {
              "id": "t12_r0_c0",
              "widthPct": 77.23,
              "rowSpan": 1,
              "vMerge": null,
              "fill": "C2D69B",
              "bold": true,
              "align": "left",
              "text": "c. ÁREA MOTORA",
              "kind": "banner"
            },
            {
              "id": "t12_r0_c1",
              "widthPct": 22.77,
              "rowSpan": 1,
              "vMerge": null,
              "fill": "D6E3BC",
              "bold": true,
              "align": "left",
              "text": "RUN estudiante:",
              "kind": "banner",
              "fieldKey": "t12_r0_c1_run",
              "autoFill": "estudiante.rut"
            }
          ],
          [
            {
              "id": "t12_r1_c0",
              "widthPct": 100.0,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": true,
              "align": "left",
              "text": "Señale fuentes de información e instrumentos de evaluación utilizados:\n☐ Entrevista a la familia  ☐ Observación  en el contexto escolar (Indicar:  )",
              "kind": "checkbox_only",
              "checkboxes": [
                {
                  "key": "t12_r1_c0_cb0",
                  "label": "Entrevista a la familia"
                },
                {
                  "key": "t12_r1_c0_cb1",
                  "label": "Observación  en el contexto escolar (Indicar:  )"
                }
              ]
            }
          ],
          [
            {
              "id": "t12_r2_c0",
              "widthPct": 100.0,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": true,
              "align": "left",
              "text": "☐ Aplicación de instrumento (cuáles):",
              "kind": "prompt_checkbox",
              "checkboxes": [
                {
                  "key": "t12_r2_c0_cb0",
                  "label": "Aplicación de instrumento (cuáles):"
                }
              ],
              "fieldKey": "t12_r2_c0_txt",
              "placeholder": "Especificar..."
            }
          ],
          [
            {
              "id": "t12_r3_c0",
              "widthPct": 100.0,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": true,
              "align": "left",
              "text": "Describa los progresos del o la estudiante en esta área:",
              "kind": "label"
            }
          ],
          [
            {
              "id": "t12_r4_c0",
              "widthPct": 100.0,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "",
              "kind": "input",
              "fieldKey": "t12_r4_c0",
              "placeholder": "Describa aquellos aspectos de esta área a los cuales darle énfasis durante el próximo periodo académico:",
              "multiline": true
            }
          ],
          [
            {
              "id": "t12_r5_c0",
              "widthPct": 100.0,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": true,
              "align": "left",
              "text": "Describa aquellos aspectos de esta área a los cuales darle énfasis durante el próximo periodo académico:",
              "kind": "prompt_input",
              "fieldKey": "t12_r5_c0",
              "multiline": true
            }
          ]
        ]
      },
      {
        "tableIndex": 13,
        "rows": [
          [
            {
              "id": "t13_r0_c0",
              "widthPct": 100.0,
              "rowSpan": 1,
              "vMerge": null,
              "fill": "C2D69B",
              "bold": true,
              "align": "left",
              "text": "d. ÁREA ACADÉMICA FUNCIONAL",
              "kind": "banner"
            }
          ],
          [
            {
              "id": "t13_r1_c0",
              "widthPct": 100.0,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": true,
              "align": "left",
              "text": "Señale fuentes de información e instrumentos de evaluación utilizados:\n☐ Entrevista a la familia  ☐ Observación  en el contexto escolar (Indicar:  )",
              "kind": "checkbox_only",
              "checkboxes": [
                {
                  "key": "t13_r1_c0_cb0",
                  "label": "Entrevista a la familia"
                },
                {
                  "key": "t13_r1_c0_cb1",
                  "label": "Observación  en el contexto escolar (Indicar:  )"
                }
              ]
            }
          ],
          [
            {
              "id": "t13_r2_c0",
              "widthPct": 100.0,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": true,
              "align": "left",
              "text": "☐ Aplicación de instrumento (cuáles):",
              "kind": "prompt_checkbox",
              "checkboxes": [
                {
                  "key": "t13_r2_c0_cb0",
                  "label": "Aplicación de instrumento (cuáles):"
                }
              ],
              "fieldKey": "t13_r2_c0_txt",
              "placeholder": "Especificar..."
            }
          ],
          [
            {
              "id": "t13_r3_c0",
              "widthPct": 100.0,
              "rowSpan": 1,
              "vMerge": null,
              "fill": "EAF1DD",
              "bold": true,
              "align": "left",
              "text": "Describa brevemente los progresos en el desempeño el o la estudiante en las asignaturas o ámbitos de aprendizaje",
              "kind": "prompt_input",
              "fieldKey": "t13_r3_c0",
              "multiline": true
            }
          ],
          [
            {
              "id": "t13_r4_c0",
              "widthPct": 100.0,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": true,
              "align": "left",
              "text": "Refiérase a los principales aprendizajes  (curriculares y/o de desarrollo) logrados por el/la estudiante (lenguaje y comunicación, matemáticas, ciencias):",
              "kind": "prompt_input",
              "fieldKey": "t13_r4_c0",
              "multiline": true
            }
          ],
          [
            {
              "id": "t13_r5_c0",
              "widthPct": 100.0,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": true,
              "align": "left",
              "text": "Señale aprendizajes (curriculares y/o de desarrollo) no logrados y principales asignaturas  en las que el estudiante mantiene dificultades.",
              "kind": "label"
            }
          ],
          [
            {
              "id": "t13_r6_c0",
              "widthPct": 100.0,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "",
              "kind": "input",
              "fieldKey": "t13_r6_c0",
              "placeholder": "Describa brevemente los progresos del o la estudiante respecto de sus habilidades para aprender y participar en la sala de clases",
              "multiline": true
            }
          ],
          [
            {
              "id": "t13_r7_c0",
              "widthPct": 100.0,
              "rowSpan": 1,
              "vMerge": null,
              "fill": "EAF1DD",
              "bold": true,
              "align": "left",
              "text": "Describa brevemente los progresos del o la estudiante respecto de sus habilidades para aprender y participar en la sala de clases",
              "kind": "prompt_input",
              "fieldKey": "t13_r7_c0",
              "multiline": true
            }
          ],
          [
            {
              "id": "t13_r8_c0",
              "widthPct": 100.0,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "Señale logros relevantes o destacados que presenta  para participar en el contexto escolar y familiar.",
              "kind": "prompt_input",
              "fieldKey": "t13_r8_c0",
              "multiline": true
            }
          ]
        ]
      },
      {
        "tableIndex": 14,
        "rows": [
          [
            {
              "id": "t14_r0_c0",
              "widthPct": 100.0,
              "rowSpan": 1,
              "vMerge": null,
              "fill": "C2D69B",
              "bold": true,
              "align": "left",
              "text": "e. ÁREA DE DESEMPEÑO PERSONAL Y SOCIAL",
              "kind": "banner"
            }
          ],
          [
            {
              "id": "t14_r1_c0",
              "widthPct": 100.0,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": true,
              "align": "left",
              "text": "Señale fuentes de información e instrumentos de evaluación utilizados:\n☐ Entrevista a la familia  ☐ Observación  en el contexto escolar (Indicar:  )",
              "kind": "checkbox_only",
              "checkboxes": [
                {
                  "key": "t14_r1_c0_cb0",
                  "label": "Entrevista a la familia"
                },
                {
                  "key": "t14_r1_c0_cb1",
                  "label": "Observación  en el contexto escolar (Indicar:  )"
                }
              ]
            }
          ],
          [
            {
              "id": "t14_r2_c0",
              "widthPct": 100.0,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": true,
              "align": "left",
              "text": "☐ Aplicación de instrumento (cuáles):",
              "kind": "prompt_checkbox",
              "checkboxes": [
                {
                  "key": "t14_r2_c0_cb0",
                  "label": "Aplicación de instrumento (cuáles):"
                }
              ],
              "fieldKey": "t14_r2_c0_txt",
              "placeholder": "Especificar..."
            }
          ],
          [
            {
              "id": "t14_r3_c0",
              "widthPct": 100.0,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": true,
              "align": "left",
              "text": "Describa los progresos del o la estudiante en esta área:",
              "kind": "label"
            }
          ],
          [
            {
              "id": "t14_r4_c0",
              "widthPct": 100.0,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "",
              "kind": "input",
              "fieldKey": "t14_r4_c0",
              "placeholder": "Describa aquellos aspectos de esta área a los cuales darle énfasis durante el próximo periodo académico:",
              "multiline": true
            }
          ],
          [
            {
              "id": "t14_r5_c0",
              "widthPct": 100.0,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": true,
              "align": "left",
              "text": "Describa aquellos aspectos de esta área a los cuales darle énfasis durante el próximo periodo académico:",
              "kind": "prompt_input",
              "fieldKey": "t14_r5_c0",
              "multiline": true
            }
          ]
        ]
      },
      {
        "tableIndex": 15,
        "rows": [
          [
            {
              "id": "t15_r0_c0",
              "widthPct": 100.0,
              "rowSpan": 1,
              "vMerge": null,
              "fill": "C2D69B",
              "bold": true,
              "align": "left",
              "text": "f. CONTEXTO FAMILIAR Y SOCIAL DEL ESTUDIANTE",
              "kind": "banner"
            }
          ],
          [
            {
              "id": "t15_r1_c0",
              "widthPct": 100.0,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": true,
              "align": "left",
              "text": "Señale fuentes de información e instrumentos de evaluación utilizados:\n☐ Entrevista a la familia  ☐ Observación  en el contexto escolar (Indicar:  )",
              "kind": "checkbox_only",
              "checkboxes": [
                {
                  "key": "t15_r1_c0_cb0",
                  "label": "Entrevista a la familia"
                },
                {
                  "key": "t15_r1_c0_cb1",
                  "label": "Observación  en el contexto escolar (Indicar:  )"
                }
              ]
            }
          ],
          [
            {
              "id": "t15_r2_c0",
              "widthPct": 100.0,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": true,
              "align": "left",
              "text": "☐ Aplicación de instrumento (cuáles):",
              "kind": "prompt_checkbox",
              "checkboxes": [
                {
                  "key": "t15_r2_c0_cb0",
                  "label": "Aplicación de instrumento (cuáles):"
                }
              ],
              "fieldKey": "t15_r2_c0_txt",
              "placeholder": "Especificar..."
            }
          ],
          [
            {
              "id": "t15_r3_c0",
              "widthPct": 100.0,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": true,
              "align": "left",
              "text": "Describa aquellos aspectos destacados respecto a la participación de la familia en los progresos del o la estudiante:",
              "kind": "prompt_input",
              "fieldKey": "t15_r3_c0",
              "multiline": true
            }
          ],
          [
            {
              "id": "t15_r4_c0",
              "widthPct": 100.0,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": true,
              "align": "left",
              "text": "Describa aquellos aspectos de esta área a los cuales darle énfasis durante el próximo periodo académico:",
              "kind": "prompt_input",
              "fieldKey": "t15_r4_c0",
              "multiline": true
            }
          ]
        ]
      },
      {
        "tableIndex": 16,
        "rows": [
          [
            {
              "id": "t16_r0_c0",
              "widthPct": 77.04,
              "rowSpan": 1,
              "vMerge": null,
              "fill": "9BBB59",
              "bold": true,
              "align": "left",
              "text": "5. EVALUACIÓN DE LOS APOYOS",
              "kind": "banner"
            },
            {
              "id": "t16_r0_c1",
              "widthPct": 22.96,
              "rowSpan": 1,
              "vMerge": null,
              "fill": "C2D69B",
              "bold": true,
              "align": "left",
              "text": "RUN estudiante:",
              "kind": "banner",
              "fieldKey": "t16_r0_c1_run",
              "autoFill": "estudiante.rut"
            }
          ],
          [
            {
              "id": "t16_r1_c0",
              "widthPct": 100.0,
              "rowSpan": 1,
              "vMerge": null,
              "fill": "D6E3BC",
              "bold": true,
              "align": "left",
              "text": "1. Describa la efectividad de los distintos tipos de apoyos implementados para este estudiante durante el período evaluado, destacando los más relevantes para el aprendizaje.  Señale aquellos apoyos a los que se debe dar continuidad y aquellos que deben ser replanteados.",
              "kind": "banner"
            }
          ],
          [
            {
              "id": "t16_r2_c0",
              "widthPct": 25.78,
              "rowSpan": 2,
              "vMerge": "restart",
              "fill": "EAF1DD",
              "bold": true,
              "align": "center",
              "text": "Tipo de Apoyo",
              "kind": "label"
            },
            {
              "id": "t16_r2_c1",
              "widthPct": 32.34,
              "rowSpan": 2,
              "vMerge": "restart",
              "fill": "EAF1DD",
              "bold": true,
              "align": "center",
              "text": "Efectividad",
              "kind": "label"
            },
            {
              "id": "t16_r2_c2",
              "widthPct": 10.81,
              "rowSpan": 1,
              "vMerge": null,
              "fill": "EAF1DD",
              "bold": true,
              "align": "center",
              "text": "Continuidad",
              "kind": "label"
            },
            {
              "id": "t16_r2_c3",
              "widthPct": 31.08,
              "rowSpan": 2,
              "vMerge": "restart",
              "fill": "EAF1DD",
              "bold": true,
              "align": "center",
              "text": "Observaciones",
              "kind": "label"
            }
          ],
          [
            {
              "id": "t16_r3_c0",
              "widthPct": 25.78,
              "rowSpan": 1,
              "vMerge": "continue",
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "",
              "kind": "label"
            },
            {
              "id": "t16_r3_c1",
              "widthPct": 32.34,
              "rowSpan": 1,
              "vMerge": "continue",
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "",
              "kind": "label"
            },
            {
              "id": "t16_r3_c2",
              "widthPct": 5.41,
              "rowSpan": 1,
              "vMerge": null,
              "fill": "D6E3BC",
              "bold": true,
              "align": "center",
              "text": "SI",
              "kind": "banner"
            },
            {
              "id": "t16_r3_c3",
              "widthPct": 5.41,
              "rowSpan": 1,
              "vMerge": null,
              "fill": "D6E3BC",
              "bold": true,
              "align": "center",
              "text": "NO",
              "kind": "banner"
            },
            {
              "id": "t16_r3_c4",
              "widthPct": 31.08,
              "rowSpan": 1,
              "vMerge": "continue",
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "",
              "kind": "label"
            }
          ],
          [
            {
              "id": "t16_r4_c0",
              "widthPct": 25.78,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": true,
              "align": "left",
              "text": "PERSONALES",
              "kind": "label"
            },
            {
              "id": "t16_r4_c1",
              "widthPct": 32.34,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "",
              "kind": "input",
              "fieldKey": "t16_r4_c1",
              "placeholder": "PERSONALES"
            },
            {
              "id": "t16_r4_c2",
              "widthPct": 5.41,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": true,
              "align": "center",
              "text": "☐",
              "kind": "checkbox_only",
              "checkboxes": [
                {
                  "key": "t16_r4_c2_cb0",
                  "label": ""
                }
              ]
            },
            {
              "id": "t16_r4_c3",
              "widthPct": 5.41,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": true,
              "align": "center",
              "text": "☐",
              "kind": "checkbox_only",
              "checkboxes": [
                {
                  "key": "t16_r4_c3_cb0",
                  "label": ""
                }
              ]
            },
            {
              "id": "t16_r4_c4",
              "widthPct": 31.08,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "",
              "kind": "input",
              "fieldKey": "t16_r4_c4"
            }
          ],
          [
            {
              "id": "t16_r5_c0",
              "widthPct": 25.78,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": true,
              "align": "left",
              "text": "CURRICULARES",
              "kind": "label"
            },
            {
              "id": "t16_r5_c1",
              "widthPct": 32.34,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "",
              "kind": "input",
              "fieldKey": "t16_r5_c1",
              "placeholder": "CURRICULARES"
            },
            {
              "id": "t16_r5_c2",
              "widthPct": 5.41,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": true,
              "align": "center",
              "text": "☐",
              "kind": "checkbox_only",
              "checkboxes": [
                {
                  "key": "t16_r5_c2_cb0",
                  "label": ""
                }
              ]
            },
            {
              "id": "t16_r5_c3",
              "widthPct": 5.41,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": true,
              "align": "center",
              "text": "☐",
              "kind": "checkbox_only",
              "checkboxes": [
                {
                  "key": "t16_r5_c3_cb0",
                  "label": ""
                }
              ]
            },
            {
              "id": "t16_r5_c4",
              "widthPct": 31.08,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "",
              "kind": "input",
              "fieldKey": "t16_r5_c4"
            }
          ],
          [
            {
              "id": "t16_r6_c0",
              "widthPct": 25.78,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": true,
              "align": "left",
              "text": "MEDIOS Y RECURSOS MATERIALES",
              "kind": "label"
            },
            {
              "id": "t16_r6_c1",
              "widthPct": 32.34,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "",
              "kind": "input",
              "fieldKey": "t16_r6_c1",
              "placeholder": "MEDIOS Y RECURSOS MATERIALES"
            },
            {
              "id": "t16_r6_c2",
              "widthPct": 5.41,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": true,
              "align": "center",
              "text": "☐",
              "kind": "checkbox_only",
              "checkboxes": [
                {
                  "key": "t16_r6_c2_cb0",
                  "label": ""
                }
              ]
            },
            {
              "id": "t16_r6_c3",
              "widthPct": 5.41,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": true,
              "align": "center",
              "text": "☐",
              "kind": "checkbox_only",
              "checkboxes": [
                {
                  "key": "t16_r6_c3_cb0",
                  "label": ""
                }
              ]
            },
            {
              "id": "t16_r6_c4",
              "widthPct": 31.08,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "",
              "kind": "input",
              "fieldKey": "t16_r6_c4"
            }
          ],
          [
            {
              "id": "t16_r7_c0",
              "widthPct": 25.78,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": true,
              "align": "left",
              "text": "ORGANIZATIVOS",
              "kind": "label"
            },
            {
              "id": "t16_r7_c1",
              "widthPct": 32.34,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "",
              "kind": "input",
              "fieldKey": "t16_r7_c1",
              "placeholder": "ORGANIZATIVOS"
            },
            {
              "id": "t16_r7_c2",
              "widthPct": 5.41,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": true,
              "align": "center",
              "text": "☐",
              "kind": "checkbox_only",
              "checkboxes": [
                {
                  "key": "t16_r7_c2_cb0",
                  "label": ""
                }
              ]
            },
            {
              "id": "t16_r7_c3",
              "widthPct": 5.41,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": true,
              "align": "center",
              "text": "☐",
              "kind": "checkbox_only",
              "checkboxes": [
                {
                  "key": "t16_r7_c3_cb0",
                  "label": ""
                }
              ]
            },
            {
              "id": "t16_r7_c4",
              "widthPct": 31.08,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "",
              "kind": "input",
              "fieldKey": "t16_r7_c4"
            }
          ],
          [
            {
              "id": "t16_r8_c0",
              "widthPct": 25.78,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": true,
              "align": "left",
              "text": "FAMILIARES",
              "kind": "label"
            },
            {
              "id": "t16_r8_c1",
              "widthPct": 32.34,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "",
              "kind": "input",
              "fieldKey": "t16_r8_c1",
              "placeholder": "FAMILIARES"
            },
            {
              "id": "t16_r8_c2",
              "widthPct": 5.41,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": true,
              "align": "center",
              "text": "☐",
              "kind": "checkbox_only",
              "checkboxes": [
                {
                  "key": "t16_r8_c2_cb0",
                  "label": ""
                }
              ]
            },
            {
              "id": "t16_r8_c3",
              "widthPct": 5.41,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": true,
              "align": "center",
              "text": "☐",
              "kind": "checkbox_only",
              "checkboxes": [
                {
                  "key": "t16_r8_c3_cb0",
                  "label": ""
                }
              ]
            },
            {
              "id": "t16_r8_c4",
              "widthPct": 31.08,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "",
              "kind": "input",
              "fieldKey": "t16_r8_c4"
            }
          ],
          [
            {
              "id": "t16_r9_c0",
              "widthPct": 25.78,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": true,
              "align": "left",
              "text": "OTROS APOYOS\nIndique cuál:",
              "kind": "prompt_input",
              "fieldKey": "t16_r9_c0_otro",
              "placeholder": "Indique cuál..."
            },
            {
              "id": "t16_r9_c1",
              "widthPct": 32.34,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "",
              "kind": "input",
              "fieldKey": "t16_r9_c1",
              "placeholder": "OTROS APOYOS\nIndique cuál:"
            },
            {
              "id": "t16_r9_c2",
              "widthPct": 5.41,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": true,
              "align": "center",
              "text": "☐",
              "kind": "checkbox_only",
              "checkboxes": [
                {
                  "key": "t16_r9_c2_cb0",
                  "label": ""
                }
              ]
            },
            {
              "id": "t16_r9_c3",
              "widthPct": 5.41,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": true,
              "align": "center",
              "text": "☐",
              "kind": "checkbox_only",
              "checkboxes": [
                {
                  "key": "t16_r9_c3_cb0",
                  "label": ""
                }
              ]
            },
            {
              "id": "t16_r9_c4",
              "widthPct": 31.08,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "",
              "kind": "input",
              "fieldKey": "t16_r9_c4"
            }
          ]
        ]
      },
      {
        "tableIndex": 17,
        "rows": [
          [
            {
              "id": "t17_r0_c0",
              "widthPct": 100.0,
              "rowSpan": 1,
              "vMerge": null,
              "fill": "C2D69B",
              "bold": true,
              "align": "left",
              "text": "2. ESTRATEGIAS",
              "kind": "banner"
            }
          ],
          [
            {
              "id": "t17_r1_c0",
              "widthPct": 49.89,
              "rowSpan": 1,
              "vMerge": null,
              "fill": "D6E3BC",
              "bold": true,
              "align": "left",
              "text": "Describa las estrategias de trabajo utilizadas entre los profesores y otros profesionales del establecimiento para abordar la respuesta educativa a las NEE de este estudiante que han resultado ser efectivas.",
              "kind": "banner"
            },
            {
              "id": "t17_r1_c1",
              "widthPct": 50.11,
              "rowSpan": 1,
              "vMerge": null,
              "fill": "D6E3BC",
              "bold": true,
              "align": "left",
              "text": "Describa la efectividad de las estrategias de apoyo utilizadas con la familia y las recomendaciones para el período escolar siguiente.",
              "kind": "banner"
            }
          ],
          [
            {
              "id": "t17_r2_c0",
              "widthPct": 49.89,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "",
              "kind": "input",
              "fieldKey": "t17_r2_c0",
              "placeholder": "Describa las estrategias de trabajo utilizadas ent"
            },
            {
              "id": "t17_r2_c1",
              "widthPct": 50.11,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "",
              "kind": "input",
              "fieldKey": "t17_r2_c1",
              "placeholder": "Describa la efectividad de las estrategias de apoy"
            }
          ]
        ]
      },
      {
        "tableIndex": 18,
        "rows": [
          [
            {
              "id": "t18_r0_c0",
              "widthPct": 100.0,
              "rowSpan": 1,
              "vMerge": null,
              "fill": "C2D69B",
              "bold": true,
              "align": "left",
              "text": "3. Describa los nuevos apoyos que se deben incorporar, para favorecer el aprendizaje y la participación del estudiante en el contexto escolar.",
              "kind": "banner"
            }
          ],
          [
            {
              "id": "t18_r1_c0",
              "widthPct": 100.0,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "",
              "kind": "input",
              "fieldKey": "t18_r1_c0",
              "placeholder": "Escriba aquí su respuesta...",
              "multiline": true
            }
          ]
        ]
      },
      {
        "tableIndex": 19,
        "rows": [
          [
            {
              "id": "t19_r0_c0",
              "widthPct": 100.0,
              "rowSpan": 1,
              "vMerge": null,
              "fill": "EAF1DD",
              "bold": true,
              "align": "left",
              "text": "COMENTARIOS, OBSERVACIONES Y SUGERENCIAS PARA EL PRÓXIMO PERÍODO (señalar si el estudiante será o no promovido, indicar el curso y las razones de la permanencia o promoción) :",
              "kind": "label"
            }
          ],
          [
            {
              "id": "t19_r1_c0",
              "widthPct": 100.0,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "",
              "kind": "input",
              "fieldKey": "t19_r1_c0",
              "placeholder": "Escriba aquí su respuesta...",
              "multiline": true
            }
          ]
        ]
      }
    ]
  },
  "DISFASIA_SEVERA": {
    "codigo": "DISFASIA_SEVERA",
    "tipoNee": "NEEP",
    "nombreCorto": "Disfasia Severa / Trastorno Complejo del Lenguaje",
    "tituloOficial": "FORMULARIO ÚNICO SÍNTESIS DE REEVALUACIÓN – DISFASIA SEVERA O TRASTORNO COMPLEJO O CENTRAL DEL LENGUAJE",
    "subtituloNormativo": "Reevaluación Integral de Necesidades Educativas Especiales. Decreto Supremo Nº 170/2009",
    "footerLegal": "LOS DATOS DE ESTE DOCUMENTO SON CONFIDENCIALES SU DIVULGACIÓN O USO INDEBIDO SERÁ PENADO POR LA LEY",
    "intro": [
      "La evaluación de la efectividad de la respuesta educativa implementada para el/la estudiante debe ser realizada colaborativamente por el equipo de profesionales. Este formulario debe considerar la información del progreso del alumno/a recogida en el proceso de reevaluación."
    ],
    "palette": {
      "primary": "#9BBB59",
      "secondary": "#C2D69B",
      "tertiary": "#EAF1DD"
    },
    "tables": [
      {
        "tableIndex": 0,
        "rows": [
          [
            {
              "id": "t0_r0_c0",
              "widthPct": 100.0,
              "rowSpan": 1,
              "vMerge": null,
              "fill": "9BBB59",
              "bold": true,
              "align": "left",
              "text": "1. DATOS DE INDENTIFICACIÓN (Escriba con letra legible o marque con una equis (X) según corresponda)",
              "kind": "banner"
            }
          ],
          [
            {
              "id": "t0_r1_c0",
              "widthPct": 100.0,
              "rowSpan": 1,
              "vMerge": null,
              "fill": "C2D69B",
              "bold": true,
              "align": "left",
              "text": "DEL ESTUDIANTE",
              "kind": "banner"
            }
          ],
          [
            {
              "id": "t0_r2_c0",
              "widthPct": 48.26,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "",
              "kind": "input",
              "fieldKey": "t0_r2_c0",
              "autoFill": "estudiante.nombre",
              "placeholder": "Nombres y Apellidos"
            },
            {
              "id": "t0_r2_c1",
              "widthPct": 20.85,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "",
              "kind": "input",
              "fieldKey": "t0_r2_c1",
              "autoFill": "estudiante.fechaNacimiento",
              "placeholder": "Fecha nacimiento (dd/mm/aaaa)"
            },
            {
              "id": "t0_r2_c2",
              "widthPct": 16.75,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "",
              "kind": "input",
              "fieldKey": "t0_r2_c2",
              "autoFill": "estudiante.edad",
              "placeholder": "Edad (en años y meses)"
            },
            {
              "id": "t0_r2_c3",
              "widthPct": 14.14,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "",
              "kind": "input",
              "fieldKey": "t0_r2_c3",
              "autoFill": "estudiante.rut",
              "placeholder": "RUN"
            }
          ],
          [
            {
              "id": "t0_r3_c0",
              "widthPct": 48.26,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "Nombres y Apellidos",
              "kind": "label"
            },
            {
              "id": "t0_r3_c1",
              "widthPct": 20.85,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "Fecha nacimiento (dd/mm/aaaa)",
              "kind": "label"
            },
            {
              "id": "t0_r3_c2",
              "widthPct": 16.75,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "Edad (en años y meses)",
              "kind": "label"
            },
            {
              "id": "t0_r3_c3",
              "widthPct": 14.14,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "RUN",
              "kind": "label"
            }
          ],
          [
            {
              "id": "t0_r4_c0",
              "widthPct": 13.61,
              "rowSpan": 2,
              "vMerge": "restart",
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "Opción Educativa",
              "kind": "label"
            },
            {
              "id": "t0_r4_c1",
              "widthPct": 25.02,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "☐ Escuela Especial  ☐PIE",
              "kind": "checkbox_only",
              "checkboxes": [
                {
                  "key": "t0_r4_c1_cb0",
                  "label": "Escuela Especial"
                },
                {
                  "key": "t0_r4_c1_cb1",
                  "label": "PIE"
                }
              ]
            },
            {
              "id": "t0_r4_c2",
              "widthPct": 19.97,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "",
              "kind": "input",
              "fieldKey": "t0_r4_c2",
              "autoFill": "estudiante.cursoActual",
              "placeholder": "Curso / Nivel educativo actual"
            },
            {
              "id": "t0_r4_c3",
              "widthPct": 41.39,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "Vía  comunicación:",
              "kind": "prompt_input",
              "fieldKey": "t0_r4_c3"
            }
          ],
          [
            {
              "id": "t0_r5_c0",
              "widthPct": 13.61,
              "rowSpan": 1,
              "vMerge": "continue",
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "",
              "kind": "label"
            },
            {
              "id": "t0_r5_c1",
              "widthPct": 25.02,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "Otra:",
              "kind": "prompt_input",
              "fieldKey": "t0_r5_c1_otra"
            },
            {
              "id": "t0_r5_c2",
              "widthPct": 19.97,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "Curso / Nivel educativo actual",
              "kind": "label"
            },
            {
              "id": "t0_r5_c3",
              "widthPct": 41.39,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "☐ Oral  ☐ lengua señas  ☐ otra",
              "kind": "checkbox_only",
              "checkboxes": [
                {
                  "key": "t0_r5_c3_cb0",
                  "label": "Oral"
                },
                {
                  "key": "t0_r5_c3_cb1",
                  "label": "lengua señas"
                },
                {
                  "key": "t0_r5_c3_cb2",
                  "label": "otra"
                }
              ]
            }
          ],
          [
            {
              "id": "t0_r6_c0",
              "widthPct": 46.97,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "",
              "kind": "input",
              "fieldKey": "t0_r6_c0",
              "autoFill": "establecimiento.nombre",
              "placeholder": "Establecimiento Educacional al que asiste"
            },
            {
              "id": "t0_r6_c1",
              "widthPct": 11.64,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "",
              "kind": "input",
              "fieldKey": "t0_r6_c1",
              "autoFill": "establecimiento.rbd",
              "placeholder": "RBD"
            },
            {
              "id": "t0_r6_c2",
              "widthPct": 41.39,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "",
              "kind": "input",
              "fieldKey": "t0_r6_c2",
              "autoFill": "establecimiento.director",
              "placeholder": "Nombre y firma Director/a"
            }
          ],
          [
            {
              "id": "t0_r7_c0",
              "widthPct": 46.97,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "Establecimiento Educacional al que asiste",
              "kind": "label"
            },
            {
              "id": "t0_r7_c1",
              "widthPct": 11.64,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "RBD",
              "kind": "label"
            },
            {
              "id": "t0_r7_c2",
              "widthPct": 41.39,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "Nombre y firma Director/a",
              "kind": "label"
            }
          ]
        ]
      },
      {
        "tableIndex": 1,
        "rows": [
          [
            {
              "id": "t1_r0_c0",
              "widthPct": 100.0,
              "rowSpan": 1,
              "vMerge": null,
              "fill": "C2D69B",
              "bold": true,
              "align": "left",
              "text": "DE LOS PROFESIONALES",
              "kind": "banner"
            }
          ],
          [
            {
              "id": "t1_r1_c0",
              "widthPct": 100.0,
              "rowSpan": 1,
              "vMerge": null,
              "fill": "D6E3BC",
              "bold": true,
              "align": "left",
              "text": "Profesional responsable del proceso de reevaluación integral del estudiante.",
              "kind": "banner"
            }
          ],
          [
            {
              "id": "t1_r2_c0",
              "widthPct": 82.57,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "",
              "kind": "input",
              "fieldKey": "t1_r2_c0",
              "autoFill": "profesional.nombre",
              "placeholder": "Nombres y Apellidos",
              "multiline": true
            },
            {
              "id": "t1_r2_c1",
              "widthPct": 17.43,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "",
              "kind": "input",
              "fieldKey": "t1_r2_c1",
              "autoFill": "profesional.rut",
              "placeholder": "RUN"
            }
          ],
          [
            {
              "id": "t1_r3_c0",
              "widthPct": 82.57,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "Nombres y Apellidos",
              "kind": "label"
            },
            {
              "id": "t1_r3_c1",
              "widthPct": 17.43,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "RUN",
              "kind": "label"
            }
          ],
          [
            {
              "id": "t1_r4_c0",
              "widthPct": 45.66,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "",
              "kind": "input",
              "fieldKey": "t1_r4_c0",
              "autoFill": "profesional.profesion",
              "placeholder": "Profesión/ Especialidad"
            },
            {
              "id": "t1_r4_c1",
              "widthPct": 36.92,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "",
              "kind": "input",
              "fieldKey": "t1_r4_c1",
              "autoFill": "profesional.cargo",
              "placeholder": "Cargo"
            },
            {
              "id": "t1_r4_c2",
              "widthPct": 17.43,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "",
              "kind": "input",
              "fieldKey": "t1_r4_c2",
              "autoFill": "profesional.telefono",
              "placeholder": "Fono contacto"
            }
          ],
          [
            {
              "id": "t1_r5_c0",
              "widthPct": 45.66,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "Profesión/ Especialidad",
              "kind": "label"
            },
            {
              "id": "t1_r5_c1",
              "widthPct": 36.92,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "Cargo",
              "kind": "label"
            },
            {
              "id": "t1_r5_c2",
              "widthPct": 17.43,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "Fono contacto",
              "kind": "label"
            }
          ],
          [
            {
              "id": "t1_r6_c0",
              "widthPct": 56.59,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "",
              "kind": "input",
              "fieldKey": "t1_r6_c0",
              "autoFill": "profesional.email",
              "placeholder": "E-mail contacto"
            },
            {
              "id": "t1_r6_c1",
              "widthPct": 25.98,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "",
              "kind": "input",
              "fieldKey": "t1_r6_c1",
              "autoFill": "profesional.firma",
              "placeholder": "Firma profesional"
            },
            {
              "id": "t1_r6_c2",
              "widthPct": 17.43,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "",
              "kind": "input",
              "fieldKey": "t1_r6_c2",
              "placeholder": "Fecha"
            }
          ],
          [
            {
              "id": "t1_r7_c0",
              "widthPct": 56.59,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "E-mail contacto",
              "kind": "label"
            },
            {
              "id": "t1_r7_c1",
              "widthPct": 25.98,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "Firma profesional",
              "kind": "label"
            },
            {
              "id": "t1_r7_c2",
              "widthPct": 17.43,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "Fecha",
              "kind": "label"
            }
          ]
        ]
      },
      {
        "tableIndex": 2,
        "rows": [
          [
            {
              "id": "t2_r0_c0",
              "widthPct": 100.0,
              "rowSpan": 1,
              "vMerge": null,
              "fill": "D6E3BC",
              "bold": true,
              "align": "left",
              "text": "Personas que han participado en el proceso de entrega de apoyos al estudiante durante el período que se evalúa (profesores, profesionales asistentes de la educación, familiares, asistentes, compañeros de curso, otros).",
              "kind": "banner"
            }
          ],
          [
            {
              "id": "t2_r1_c0",
              "widthPct": 36.94,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "Profesionales (Nombre completo)",
              "kind": "label"
            },
            {
              "id": "t2_r1_c1",
              "widthPct": 20.51,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "Profesión/ Especialidad/ Cargo",
              "kind": "label"
            },
            {
              "id": "t2_r1_c2",
              "widthPct": 28.71,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "center",
              "text": "Fono/E-mail",
              "kind": "label"
            },
            {
              "id": "t2_r1_c3",
              "widthPct": 13.84,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "Registro profesional",
              "kind": "label"
            }
          ],
          [
            {
              "id": "t2_r2_c0",
              "widthPct": 36.94,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "",
              "kind": "input",
              "fieldKey": "t2_r2_c0",
              "autoFill": "equipo.row0.nombre",
              "placeholder": "Profesionales (Nombre completo)"
            },
            {
              "id": "t2_r2_c1",
              "widthPct": 20.51,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "",
              "kind": "input",
              "fieldKey": "t2_r2_c1",
              "autoFill": "equipo.row0.especialidad",
              "placeholder": "Profesión/ Especialidad/ Cargo"
            },
            {
              "id": "t2_r2_c2",
              "widthPct": 28.71,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "",
              "kind": "input",
              "fieldKey": "t2_r2_c2",
              "autoFill": "equipo.row0.contacto",
              "placeholder": "Fono/E-mail"
            },
            {
              "id": "t2_r2_c3",
              "widthPct": 13.84,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "",
              "kind": "input",
              "fieldKey": "t2_r2_c3",
              "autoFill": "equipo.row0.registro",
              "placeholder": "Registro profesional"
            }
          ],
          [
            {
              "id": "t2_r3_c0",
              "widthPct": 36.94,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "",
              "kind": "input",
              "fieldKey": "t2_r3_c0",
              "autoFill": "equipo.row1.nombre"
            },
            {
              "id": "t2_r3_c1",
              "widthPct": 20.51,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "",
              "kind": "input",
              "fieldKey": "t2_r3_c1",
              "autoFill": "equipo.row1.especialidad"
            },
            {
              "id": "t2_r3_c2",
              "widthPct": 28.71,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "",
              "kind": "input",
              "fieldKey": "t2_r3_c2",
              "autoFill": "equipo.row1.contacto"
            },
            {
              "id": "t2_r3_c3",
              "widthPct": 13.84,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "",
              "kind": "input",
              "fieldKey": "t2_r3_c3",
              "autoFill": "equipo.row1.registro"
            }
          ],
          [
            {
              "id": "t2_r4_c0",
              "widthPct": 36.94,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "",
              "kind": "input",
              "fieldKey": "t2_r4_c0",
              "autoFill": "equipo.row2.nombre"
            },
            {
              "id": "t2_r4_c1",
              "widthPct": 20.51,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "",
              "kind": "input",
              "fieldKey": "t2_r4_c1",
              "autoFill": "equipo.row2.especialidad"
            },
            {
              "id": "t2_r4_c2",
              "widthPct": 28.71,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "",
              "kind": "input",
              "fieldKey": "t2_r4_c2",
              "autoFill": "equipo.row2.contacto"
            },
            {
              "id": "t2_r4_c3",
              "widthPct": 13.84,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "",
              "kind": "input",
              "fieldKey": "t2_r4_c3",
              "autoFill": "equipo.row2.registro"
            }
          ],
          [
            {
              "id": "t2_r5_c0",
              "widthPct": 36.94,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "",
              "kind": "input",
              "fieldKey": "t2_r5_c0",
              "autoFill": "equipo.row3.nombre"
            },
            {
              "id": "t2_r5_c1",
              "widthPct": 20.51,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "",
              "kind": "input",
              "fieldKey": "t2_r5_c1",
              "autoFill": "equipo.row3.especialidad"
            },
            {
              "id": "t2_r5_c2",
              "widthPct": 28.71,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "",
              "kind": "input",
              "fieldKey": "t2_r5_c2",
              "autoFill": "equipo.row3.contacto"
            },
            {
              "id": "t2_r5_c3",
              "widthPct": 13.84,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "",
              "kind": "input",
              "fieldKey": "t2_r5_c3",
              "autoFill": "equipo.row3.registro"
            }
          ],
          [
            {
              "id": "t2_r6_c0",
              "widthPct": 36.94,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "",
              "kind": "input",
              "fieldKey": "t2_r6_c0",
              "autoFill": "equipo.row4.nombre"
            },
            {
              "id": "t2_r6_c1",
              "widthPct": 20.51,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "",
              "kind": "input",
              "fieldKey": "t2_r6_c1",
              "autoFill": "equipo.row4.especialidad"
            },
            {
              "id": "t2_r6_c2",
              "widthPct": 28.71,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "",
              "kind": "input",
              "fieldKey": "t2_r6_c2",
              "autoFill": "equipo.row4.contacto"
            },
            {
              "id": "t2_r6_c3",
              "widthPct": 13.84,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "",
              "kind": "input",
              "fieldKey": "t2_r6_c3",
              "autoFill": "equipo.row4.registro"
            }
          ]
        ]
      },
      {
        "tableIndex": 3,
        "rows": [
          [
            {
              "id": "t3_r0_c0",
              "widthPct": 100.0,
              "rowSpan": 1,
              "vMerge": null,
              "fill": "C2D69B",
              "bold": true,
              "align": "left",
              "text": "2-. SINTESIS DE LA REEVALUACIÓN DIAGNOSTICA",
              "kind": "banner"
            }
          ],
          [
            {
              "id": "t3_r1_c0",
              "widthPct": 100.0,
              "rowSpan": 1,
              "vMerge": null,
              "fill": "D6E3BC",
              "bold": true,
              "align": "left",
              "text": "DIAGNÓSTICO  este recuadro debe ser completado por un profesional competente, Art.16Decreto Nº170, sin embargo debe contar con  el respaldo y la información de  un médico especialista.",
              "kind": "banner"
            }
          ],
          [
            {
              "id": "t3_r2_c0",
              "widthPct": 21.16,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "Diagnóstico de ingreso del estudiante",
              "kind": "label"
            },
            {
              "id": "t3_r2_c1",
              "widthPct": 78.84,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "",
              "kind": "input",
              "fieldKey": "t3_r2_c1",
              "placeholder": "Diagnóstico de ingreso del estudiante",
              "multiline": true
            }
          ],
          [
            {
              "id": "t3_r3_c0",
              "widthPct": 21.16,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "¿Existen cambios en el diagnostico inicial?",
              "kind": "label"
            },
            {
              "id": "t3_r3_c1",
              "widthPct": 4.26,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "☐\nSI",
              "kind": "checkbox_only",
              "checkboxes": [
                {
                  "key": "t3_r3_c1_cb0",
                  "label": "SI"
                }
              ]
            },
            {
              "id": "t3_r3_c2",
              "widthPct": 4.42,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "☐\nNO",
              "kind": "checkbox_only",
              "checkboxes": [
                {
                  "key": "t3_r3_c2_cb0",
                  "label": "NO"
                }
              ]
            },
            {
              "id": "t3_r3_c3",
              "widthPct": 53.24,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "Indique modificaciones o un nuevo diagnostico:",
              "kind": "prompt_input",
              "fieldKey": "t3_r3_c3",
              "multiline": true
            },
            {
              "id": "t3_r3_c4",
              "widthPct": 16.92,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "center",
              "text": "Fecha emisión\nDiagnostico actual",
              "kind": "label"
            }
          ],
          [
            {
              "id": "t3_r4_c0",
              "widthPct": 100.0,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "Profesional (es) que emite (n) el nuevo diagnostico o sus modificaciones (especificar su (s)  especialidad (es)",
              "kind": "prompt_input",
              "fieldKey": "t3_r4_c0",
              "multiline": true
            }
          ],
          [
            {
              "id": "t3_r5_c0",
              "widthPct": 100.0,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "Es necesario adjuntar certificado (s) del (los) profesional (es) de la salud.",
              "kind": "label"
            }
          ]
        ]
      },
      {
        "tableIndex": 4,
        "rows": [
          [
            {
              "id": "t4_r0_c0",
              "widthPct": 100.0,
              "rowSpan": 1,
              "vMerge": null,
              "fill": "EAF1DD",
              "bold": true,
              "align": "left",
              "text": "OBSERVACIONES",
              "kind": "label"
            }
          ],
          [
            {
              "id": "t4_r1_c0",
              "widthPct": 100.0,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "Señale algún aspecto importante de enfatizar respecto de los cambios en el diagnóstico y respecto a los progresos, avances y apoyos entregados.",
              "kind": "prompt_input",
              "fieldKey": "t4_r1_c0",
              "multiline": true
            }
          ]
        ]
      },
      {
        "tableIndex": 5,
        "rows": [
          [
            {
              "id": "t5_r0_c0",
              "widthPct": 100.0,
              "rowSpan": 1,
              "vMerge": null,
              "fill": "C2D69B",
              "bold": true,
              "align": "left",
              "text": "3. DOCUMENTOS (EVIDENCIAS) DEL PROCESO DE REEVALUACIÓN QUE SE ADJUNTAN A ESTE FORMULARIO",
              "kind": "banner"
            }
          ],
          [
            {
              "id": "t5_r1_c0",
              "widthPct": 100.0,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": true,
              "align": "left",
              "text": "☐Pauta de observación  ☐  Observación en el contexto escolar (aula, patio, otras dependencias del establecimiento)\nCertificados/Protocolos/ Informes:\n☐ Escolar  ☐ Social  ☐ Neurológico  ☐ Psicológico  ☐ Fonoaudiológico  ☐ Evaluación pedagógica  ☐ Psicopedagógica\n☐ Valoración de salud  ☐ Examen médico especialista (señale cuál)",
              "kind": "prompt_checkbox",
              "checkboxes": [
                {
                  "key": "t5_r1_c0_cb0",
                  "label": "Pauta de observación"
                },
                {
                  "key": "t5_r1_c0_cb1",
                  "label": "Observación en el contexto escolar (aula, patio, otras dependencias del est"
                },
                {
                  "key": "t5_r1_c0_cb2",
                  "label": "Escolar"
                },
                {
                  "key": "t5_r1_c0_cb3",
                  "label": "Social"
                },
                {
                  "key": "t5_r1_c0_cb4",
                  "label": "Neurológico"
                },
                {
                  "key": "t5_r1_c0_cb5",
                  "label": "Psicológico"
                },
                {
                  "key": "t5_r1_c0_cb6",
                  "label": "Fonoaudiológico"
                },
                {
                  "key": "t5_r1_c0_cb7",
                  "label": "Evaluación pedagógica"
                },
                {
                  "key": "t5_r1_c0_cb8",
                  "label": "Psicopedagógica"
                },
                {
                  "key": "t5_r1_c0_cb9",
                  "label": "Valoración de salud"
                },
                {
                  "key": "t5_r1_c0_cb10",
                  "label": "Examen médico especialista (señale cuál)"
                }
              ],
              "fieldKey": "t5_r1_c0_txt",
              "placeholder": "Especificar..."
            }
          ],
          [
            {
              "id": "t5_r2_c0",
              "widthPct": 50.0,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": true,
              "align": "left",
              "text": "☐ Otro(s) (especificar):",
              "kind": "prompt_checkbox",
              "checkboxes": [
                {
                  "key": "t5_r2_c0_cb0",
                  "label": "Otro(s) (especificar):"
                }
              ],
              "fieldKey": "t5_r2_c0_txt",
              "placeholder": "Especificar..."
            },
            {
              "id": "t5_r2_c1",
              "widthPct": 50.0,
              "rowSpan": 1,
              "vMerge": null,
              "fill": "EAF1DD",
              "bold": true,
              "align": "left",
              "text": "Señale el número de documentos que se adjuntan:",
              "kind": "prompt_input",
              "fieldKey": "t5_r2_c1",
              "multiline": true
            }
          ]
        ]
      },
      {
        "tableIndex": 6,
        "rows": [
          [
            {
              "id": "t6_r0_c0",
              "widthPct": 76.63,
              "rowSpan": 1,
              "vMerge": null,
              "fill": "9BBB59",
              "bold": true,
              "align": "left",
              "text": "4. REEVALUACIÓN  ESPECÍFICA O ESPECIALIZADA",
              "kind": "banner"
            },
            {
              "id": "t6_r0_c1",
              "widthPct": 23.37,
              "rowSpan": 1,
              "vMerge": null,
              "fill": "C2D69B",
              "bold": true,
              "align": "left",
              "text": "RUN estudiante:",
              "kind": "banner",
              "fieldKey": "t6_r0_c1_run",
              "autoFill": "estudiante.rut"
            }
          ],
          [
            {
              "id": "t6_r1_c0",
              "widthPct": 100.0,
              "rowSpan": 1,
              "vMerge": null,
              "fill": "C2D69B",
              "bold": true,
              "align": "left",
              "text": "a. ÁREA LENGUAJE Y COMUNICACIÓN",
              "kind": "banner"
            }
          ],
          [
            {
              "id": "t6_r2_c0",
              "widthPct": 18.88,
              "rowSpan": 1,
              "vMerge": null,
              "fill": "EAF1DD",
              "bold": true,
              "align": "left",
              "text": "Niveles del lenguaje",
              "kind": "label"
            },
            {
              "id": "t6_r2_c1",
              "widthPct": 81.12,
              "rowSpan": 1,
              "vMerge": null,
              "fill": "EAF1DD",
              "bold": true,
              "align": "left",
              "text": "Describa los progresos del o la estudiante en esta área",
              "kind": "prompt_input",
              "fieldKey": "t6_r2_c1",
              "multiline": true
            }
          ],
          [
            {
              "id": "t6_r3_c0",
              "widthPct": 18.88,
              "rowSpan": 2,
              "vMerge": "restart",
              "fill": null,
              "bold": true,
              "align": "left",
              "text": "Nivel Fonológico",
              "kind": "label"
            },
            {
              "id": "t6_r3_c1",
              "widthPct": 81.12,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "Plano receptivo:",
              "kind": "prompt_input",
              "fieldKey": "t6_r3_c1"
            }
          ],
          [
            {
              "id": "t6_r4_c0",
              "widthPct": 18.88,
              "rowSpan": 1,
              "vMerge": "continue",
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "",
              "kind": "label"
            },
            {
              "id": "t6_r4_c1",
              "widthPct": 81.12,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "Plano expresivo:",
              "kind": "prompt_input",
              "fieldKey": "t6_r4_c1"
            }
          ],
          [
            {
              "id": "t6_r5_c0",
              "widthPct": 18.88,
              "rowSpan": 2,
              "vMerge": "restart",
              "fill": null,
              "bold": true,
              "align": "left",
              "text": "Nivel Léxico",
              "kind": "label"
            },
            {
              "id": "t6_r5_c1",
              "widthPct": 81.12,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "Plano comprensivo:",
              "kind": "prompt_input",
              "fieldKey": "t6_r5_c1"
            }
          ],
          [
            {
              "id": "t6_r6_c0",
              "widthPct": 18.88,
              "rowSpan": 1,
              "vMerge": "continue",
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "",
              "kind": "label"
            },
            {
              "id": "t6_r6_c1",
              "widthPct": 81.12,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "Plano expresivo:",
              "kind": "prompt_input",
              "fieldKey": "t6_r6_c1"
            }
          ],
          [
            {
              "id": "t6_r7_c0",
              "widthPct": 18.88,
              "rowSpan": 2,
              "vMerge": "restart",
              "fill": null,
              "bold": true,
              "align": "left",
              "text": "Nivel Morfológico",
              "kind": "label"
            },
            {
              "id": "t6_r7_c1",
              "widthPct": 81.12,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "Plano comprensivo:",
              "kind": "prompt_input",
              "fieldKey": "t6_r7_c1"
            }
          ],
          [
            {
              "id": "t6_r8_c0",
              "widthPct": 18.88,
              "rowSpan": 1,
              "vMerge": "continue",
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "",
              "kind": "label"
            },
            {
              "id": "t6_r8_c1",
              "widthPct": 81.12,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "Plano expresivo:",
              "kind": "prompt_input",
              "fieldKey": "t6_r8_c1"
            }
          ],
          [
            {
              "id": "t6_r9_c0",
              "widthPct": 18.88,
              "rowSpan": 2,
              "vMerge": "restart",
              "fill": null,
              "bold": true,
              "align": "left",
              "text": "Nivel Sintáctico",
              "kind": "label"
            },
            {
              "id": "t6_r9_c1",
              "widthPct": 81.12,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "Plano comprensivo:",
              "kind": "prompt_input",
              "fieldKey": "t6_r9_c1"
            }
          ],
          [
            {
              "id": "t6_r10_c0",
              "widthPct": 18.88,
              "rowSpan": 1,
              "vMerge": "continue",
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "",
              "kind": "label"
            },
            {
              "id": "t6_r10_c1",
              "widthPct": 81.12,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "Plano expresivo:",
              "kind": "prompt_input",
              "fieldKey": "t6_r10_c1"
            }
          ],
          [
            {
              "id": "t6_r11_c0",
              "widthPct": 18.88,
              "rowSpan": 2,
              "vMerge": "restart",
              "fill": null,
              "bold": true,
              "align": "left",
              "text": "Nivel Semántico- Pragmático",
              "kind": "label"
            },
            {
              "id": "t6_r11_c1",
              "widthPct": 81.12,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "Plano comprensivo:",
              "kind": "prompt_input",
              "fieldKey": "t6_r11_c1"
            }
          ],
          [
            {
              "id": "t6_r12_c0",
              "widthPct": 18.88,
              "rowSpan": 1,
              "vMerge": "continue",
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "",
              "kind": "label"
            },
            {
              "id": "t6_r12_c1",
              "widthPct": 81.12,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "Plano expresivo:",
              "kind": "prompt_input",
              "fieldKey": "t6_r12_c1"
            }
          ],
          [
            {
              "id": "t6_r13_c0",
              "widthPct": 100.0,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": true,
              "align": "left",
              "text": "Detalle brevemente su nivel de desempeño en el ámbito de la comunicación escrita (si corresponde):",
              "kind": "label"
            }
          ],
          [
            {
              "id": "t6_r14_c0",
              "widthPct": 100.0,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": true,
              "align": "left",
              "text": "",
              "kind": "input",
              "fieldKey": "t6_r14_c0",
              "placeholder": "Describa aquellos aspectos de esta área a los cuales darle énfasis durante el próximo periodo académico:",
              "multiline": true
            }
          ],
          [
            {
              "id": "t6_r15_c0",
              "widthPct": 100.0,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": true,
              "align": "left",
              "text": "Describa aquellos aspectos de esta área a los cuales darle énfasis durante el próximo periodo académico:",
              "kind": "prompt_input",
              "fieldKey": "t6_r15_c0",
              "multiline": true
            }
          ]
        ]
      },
      {
        "tableIndex": 7,
        "rows": [
          [
            {
              "id": "t7_r0_c0",
              "widthPct": 100.0,
              "rowSpan": 1,
              "vMerge": null,
              "fill": "C2D69B",
              "bold": true,
              "align": "left",
              "text": "b. ÁREA INTERACCIÓN SOCIAL",
              "kind": "banner"
            }
          ],
          [
            {
              "id": "t7_r1_c0",
              "widthPct": 100.0,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": true,
              "align": "left",
              "text": "Señale fuentes de información e instrumentos de evaluación utilizados:\n☐ Entrevista a la familia  ☐ Observación en el contexto escolar (Indicar:  )\n☐ Aplicación de instrumento (cuáles):",
              "kind": "prompt_checkbox",
              "checkboxes": [
                {
                  "key": "t7_r1_c0_cb0",
                  "label": "Entrevista a la familia"
                },
                {
                  "key": "t7_r1_c0_cb1",
                  "label": "Observación en el contexto escolar (Indicar:  )"
                },
                {
                  "key": "t7_r1_c0_cb2",
                  "label": "Aplicación de instrumento (cuáles):"
                }
              ],
              "fieldKey": "t7_r1_c0_txt",
              "placeholder": "Especificar..."
            }
          ],
          [
            {
              "id": "t7_r2_c0",
              "widthPct": 100.0,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": true,
              "align": "left",
              "text": "Describa los progresos en el comportamiento del o la estudiante en esta área:",
              "kind": "label"
            }
          ],
          [
            {
              "id": "t7_r3_c0",
              "widthPct": 100.0,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "",
              "kind": "input",
              "fieldKey": "t7_r3_c0",
              "placeholder": "Describa aquellos aspectos de esta área a los cuales darle énfasis durante el próximo periodo académico:",
              "multiline": true
            }
          ],
          [
            {
              "id": "t7_r4_c0",
              "widthPct": 100.0,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": true,
              "align": "left",
              "text": "Describa aquellos aspectos de esta área a los cuales darle énfasis durante el próximo periodo académico:",
              "kind": "prompt_input",
              "fieldKey": "t7_r4_c0",
              "multiline": true
            }
          ]
        ]
      },
      {
        "tableIndex": 8,
        "rows": [
          [
            {
              "id": "t8_r0_c0",
              "widthPct": 77.16,
              "rowSpan": 1,
              "vMerge": null,
              "fill": "C2D69B",
              "bold": true,
              "align": "left",
              "text": "c. ÁREA COGNITIVA",
              "kind": "banner"
            },
            {
              "id": "t8_r0_c1",
              "widthPct": 22.84,
              "rowSpan": 1,
              "vMerge": null,
              "fill": "D6E3BC",
              "bold": true,
              "align": "left",
              "text": "RUN estudiante:",
              "kind": "banner",
              "fieldKey": "t8_r0_c1_run",
              "autoFill": "estudiante.rut"
            }
          ],
          [
            {
              "id": "t8_r1_c0",
              "widthPct": 100.0,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": true,
              "align": "left",
              "text": "Señale fuentes de información e instrumentos de evaluación utilizados:\n☐ Entrevista a la familia  ☐ Observación en el contexto escolar (Indicar:  )\n☐ Aplicación de instrumento (cuáles):",
              "kind": "prompt_checkbox",
              "checkboxes": [
                {
                  "key": "t8_r1_c0_cb0",
                  "label": "Entrevista a la familia"
                },
                {
                  "key": "t8_r1_c0_cb1",
                  "label": "Observación en el contexto escolar (Indicar:  )"
                },
                {
                  "key": "t8_r1_c0_cb2",
                  "label": "Aplicación de instrumento (cuáles):"
                }
              ],
              "fieldKey": "t8_r1_c0_txt",
              "placeholder": "Especificar..."
            }
          ],
          [
            {
              "id": "t8_r2_c0",
              "widthPct": 100.0,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": true,
              "align": "left",
              "text": "Describa los progresos del o la estudiante en esta área (ej.: estilo de aprendizaje, habilidades cognitivas, entre otros):",
              "kind": "label"
            }
          ],
          [
            {
              "id": "t8_r3_c0",
              "widthPct": 100.0,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "",
              "kind": "input",
              "fieldKey": "t8_r3_c0",
              "placeholder": "Describa aquellos aspectos de esta área a los cuales darle énfasis durante el próximo periodo académico:",
              "multiline": true
            }
          ],
          [
            {
              "id": "t8_r4_c0",
              "widthPct": 100.0,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": true,
              "align": "left",
              "text": "Describa aquellos aspectos de esta área a los cuales darle énfasis durante el próximo periodo académico:",
              "kind": "prompt_input",
              "fieldKey": "t8_r4_c0",
              "multiline": true
            }
          ]
        ]
      },
      {
        "tableIndex": 9,
        "rows": [
          [
            {
              "id": "t9_r0_c0",
              "widthPct": 100.0,
              "rowSpan": 1,
              "vMerge": null,
              "fill": "C2D69B",
              "bold": true,
              "align": "left",
              "text": "d. PROCESAMIENTO SENSORIAL",
              "kind": "banner"
            }
          ],
          [
            {
              "id": "t9_r1_c0",
              "widthPct": 100.0,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": true,
              "align": "left",
              "text": "Señale fuentes de información e instrumentos de evaluación utilizados:\n☐ Entrevista a la familia  ☐ Observación  en el contexto escolar (Indicar:  )\n☐ Aplicación de instrumento (cuáles):",
              "kind": "prompt_checkbox",
              "checkboxes": [
                {
                  "key": "t9_r1_c0_cb0",
                  "label": "Entrevista a la familia"
                },
                {
                  "key": "t9_r1_c0_cb1",
                  "label": "Observación  en el contexto escolar (Indicar:  )"
                },
                {
                  "key": "t9_r1_c0_cb2",
                  "label": "Aplicación de instrumento (cuáles):"
                }
              ],
              "fieldKey": "t9_r1_c0_txt",
              "placeholder": "Especificar..."
            }
          ],
          [
            {
              "id": "t9_r2_c0",
              "widthPct": 100.0,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": true,
              "align": "left",
              "text": "Describa los progresos del o la estudiante en esta área (ej.: táctil, auditiva, visual, vestibular, entre otros):",
              "kind": "label"
            }
          ],
          [
            {
              "id": "t9_r3_c0",
              "widthPct": 100.0,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "",
              "kind": "input",
              "fieldKey": "t9_r3_c0",
              "placeholder": "Describa aquellos aspectos de esta área a los cuales darle énfasis durante el próximo periodo académico:",
              "multiline": true
            }
          ],
          [
            {
              "id": "t9_r4_c0",
              "widthPct": 100.0,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": true,
              "align": "left",
              "text": "Describa aquellos aspectos de esta área a los cuales darle énfasis durante el próximo periodo académico:",
              "kind": "prompt_input",
              "fieldKey": "t9_r4_c0",
              "multiline": true
            }
          ]
        ]
      },
      {
        "tableIndex": 10,
        "rows": [
          [
            {
              "id": "t10_r0_c0",
              "widthPct": 100.0,
              "rowSpan": 1,
              "vMerge": null,
              "fill": "C2D69B",
              "bold": true,
              "align": "left",
              "text": "e. ÁREA MOTORA",
              "kind": "banner"
            }
          ],
          [
            {
              "id": "t10_r1_c0",
              "widthPct": 100.0,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": true,
              "align": "left",
              "text": "Señale fuentes de información e instrumentos de evaluación utilizados:\n☐ Entrevista a la familia  ☐ Observación  en el contexto escolar (Indicar:  )\n☐ Aplicación de instrumento (cuáles):",
              "kind": "prompt_checkbox",
              "checkboxes": [
                {
                  "key": "t10_r1_c0_cb0",
                  "label": "Entrevista a la familia"
                },
                {
                  "key": "t10_r1_c0_cb1",
                  "label": "Observación  en el contexto escolar (Indicar:  )"
                },
                {
                  "key": "t10_r1_c0_cb2",
                  "label": "Aplicación de instrumento (cuáles):"
                }
              ],
              "fieldKey": "t10_r1_c0_txt",
              "placeholder": "Especificar..."
            }
          ],
          [
            {
              "id": "t10_r2_c0",
              "widthPct": 100.0,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": true,
              "align": "left",
              "text": "Describa los progresos del o la estudiante en esta área:",
              "kind": "label"
            }
          ],
          [
            {
              "id": "t10_r3_c0",
              "widthPct": 100.0,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "",
              "kind": "input",
              "fieldKey": "t10_r3_c0",
              "placeholder": "Describa aquellos aspectos de esta área a los cuales darle énfasis durante el próximo periodo académico:",
              "multiline": true
            }
          ],
          [
            {
              "id": "t10_r4_c0",
              "widthPct": 100.0,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": true,
              "align": "left",
              "text": "Describa aquellos aspectos de esta área a los cuales darle énfasis durante el próximo periodo académico:",
              "kind": "prompt_input",
              "fieldKey": "t10_r4_c0",
              "multiline": true
            }
          ]
        ]
      },
      {
        "tableIndex": 11,
        "rows": [
          [
            {
              "id": "t11_r0_c0",
              "widthPct": 100.0,
              "rowSpan": 1,
              "vMerge": null,
              "fill": "C2D69B",
              "bold": true,
              "align": "left",
              "text": "f. ÁREA ACADÉMICA FUNCIONAL",
              "kind": "banner"
            }
          ],
          [
            {
              "id": "t11_r1_c0",
              "widthPct": 100.0,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": true,
              "align": "left",
              "text": "Señale fuentes de información e instrumentos de evaluación utilizados:\n☐ Entrevista a la familia  ☐ Observación  en el contexto escolar (Indicar:  )\n☐ Aplicación de instrumento (cuáles):",
              "kind": "prompt_checkbox",
              "checkboxes": [
                {
                  "key": "t11_r1_c0_cb0",
                  "label": "Entrevista a la familia"
                },
                {
                  "key": "t11_r1_c0_cb1",
                  "label": "Observación  en el contexto escolar (Indicar:  )"
                },
                {
                  "key": "t11_r1_c0_cb2",
                  "label": "Aplicación de instrumento (cuáles):"
                }
              ],
              "fieldKey": "t11_r1_c0_txt",
              "placeholder": "Especificar..."
            }
          ],
          [
            {
              "id": "t11_r2_c0",
              "widthPct": 100.0,
              "rowSpan": 1,
              "vMerge": null,
              "fill": "EAF1DD",
              "bold": true,
              "align": "left",
              "text": "Describa brevemente los progresos en el desempeño el o la estudiante en las asignaturas o ámbitos de aprendizaje",
              "kind": "prompt_input",
              "fieldKey": "t11_r2_c0",
              "multiline": true
            }
          ],
          [
            {
              "id": "t11_r3_c0",
              "widthPct": 100.0,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": true,
              "align": "left",
              "text": "Refiérase a los principales aprendizajes  (curriculares y/o de desarrollo) logrados por el/la estudiante (lenguaje y comunicación, matemáticas, ciencias):",
              "kind": "prompt_input",
              "fieldKey": "t11_r3_c0",
              "multiline": true
            }
          ],
          [
            {
              "id": "t11_r4_c0",
              "widthPct": 100.0,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": true,
              "align": "left",
              "text": "Señale aprendizajes (curriculares y/o de desarrollo) no logrados y principales asignaturas  en las que el estudiante mantiene dificultades.",
              "kind": "label"
            }
          ],
          [
            {
              "id": "t11_r5_c0",
              "widthPct": 100.0,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "",
              "kind": "input",
              "fieldKey": "t11_r5_c0",
              "placeholder": "Describa brevemente los progresos del o la estudiante respecto de sus habilidades para aprender y participar en la sala de clases",
              "multiline": true
            }
          ],
          [
            {
              "id": "t11_r6_c0",
              "widthPct": 100.0,
              "rowSpan": 1,
              "vMerge": null,
              "fill": "EAF1DD",
              "bold": true,
              "align": "left",
              "text": "Describa brevemente los progresos del o la estudiante respecto de sus habilidades para aprender y participar en la sala de clases",
              "kind": "prompt_input",
              "fieldKey": "t11_r6_c0",
              "multiline": true
            }
          ],
          [
            {
              "id": "t11_r7_c0",
              "widthPct": 100.0,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "Señale logros relevantes o destacados que presenta  para participar en el contexto escolar y familiar.",
              "kind": "prompt_input",
              "fieldKey": "t11_r7_c0",
              "multiline": true
            }
          ]
        ]
      },
      {
        "tableIndex": 12,
        "rows": [
          [
            {
              "id": "t12_r0_c0",
              "widthPct": 77.1,
              "rowSpan": 1,
              "vMerge": null,
              "fill": "C2D69B",
              "bold": true,
              "align": "left",
              "text": "e. ÁREA DE DESEMPEÑO PERSONAL Y SOCIAL",
              "kind": "banner"
            },
            {
              "id": "t12_r0_c1",
              "widthPct": 22.9,
              "rowSpan": 1,
              "vMerge": null,
              "fill": "D6E3BC",
              "bold": true,
              "align": "left",
              "text": "RUN estudiante:",
              "kind": "banner",
              "fieldKey": "t12_r0_c1_run",
              "autoFill": "estudiante.rut"
            }
          ],
          [
            {
              "id": "t12_r1_c0",
              "widthPct": 100.0,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": true,
              "align": "left",
              "text": "Señale fuentes de información e instrumentos de evaluación utilizados:\n☐ Entrevista a la familia  ☐ Observación  en el contexto escolar (Indicar:  )\n☐ Aplicación de instrumento (cuáles):",
              "kind": "prompt_checkbox",
              "checkboxes": [
                {
                  "key": "t12_r1_c0_cb0",
                  "label": "Entrevista a la familia"
                },
                {
                  "key": "t12_r1_c0_cb1",
                  "label": "Observación  en el contexto escolar (Indicar:  )"
                },
                {
                  "key": "t12_r1_c0_cb2",
                  "label": "Aplicación de instrumento (cuáles):"
                }
              ],
              "fieldKey": "t12_r1_c0_txt",
              "placeholder": "Especificar..."
            }
          ],
          [
            {
              "id": "t12_r2_c0",
              "widthPct": 100.0,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": true,
              "align": "left",
              "text": "Describa los progresos del o la estudiante en esta área:",
              "kind": "label"
            }
          ],
          [
            {
              "id": "t12_r3_c0",
              "widthPct": 100.0,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "",
              "kind": "input",
              "fieldKey": "t12_r3_c0",
              "placeholder": "Describa aquellos aspectos de esta área a los cuales darle énfasis durante el próximo periodo académico:",
              "multiline": true
            }
          ],
          [
            {
              "id": "t12_r4_c0",
              "widthPct": 100.0,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": true,
              "align": "left",
              "text": "Describa aquellos aspectos de esta área a los cuales darle énfasis durante el próximo periodo académico:",
              "kind": "prompt_input",
              "fieldKey": "t12_r4_c0",
              "multiline": true
            }
          ]
        ]
      },
      {
        "tableIndex": 13,
        "rows": [
          [
            {
              "id": "t13_r0_c0",
              "widthPct": 100.0,
              "rowSpan": 1,
              "vMerge": null,
              "fill": "C2D69B",
              "bold": true,
              "align": "left",
              "text": "f. CONTEXTO FAMILIAR Y SOCIAL DEL ESTUDIANTE",
              "kind": "banner"
            }
          ],
          [
            {
              "id": "t13_r1_c0",
              "widthPct": 100.0,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": true,
              "align": "left",
              "text": "Señale fuentes de información e instrumentos de evaluación utilizados:\n☐ Entrevista a la familia  ☐ Observación  en el contexto escolar (Indicar:  )\n☐ Aplicación de instrumento (cuáles):",
              "kind": "prompt_checkbox",
              "checkboxes": [
                {
                  "key": "t13_r1_c0_cb0",
                  "label": "Entrevista a la familia"
                },
                {
                  "key": "t13_r1_c0_cb1",
                  "label": "Observación  en el contexto escolar (Indicar:  )"
                },
                {
                  "key": "t13_r1_c0_cb2",
                  "label": "Aplicación de instrumento (cuáles):"
                }
              ],
              "fieldKey": "t13_r1_c0_txt",
              "placeholder": "Especificar..."
            }
          ],
          [
            {
              "id": "t13_r2_c0",
              "widthPct": 100.0,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": true,
              "align": "left",
              "text": "Describa aquellos aspectos destacados respecto a la participación de la familia en los progresos del o la estudiante:",
              "kind": "prompt_input",
              "fieldKey": "t13_r2_c0",
              "multiline": true
            }
          ],
          [
            {
              "id": "t13_r3_c0",
              "widthPct": 100.0,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": true,
              "align": "left",
              "text": "Describa aquellos aspectos de esta área a los cuales darle énfasis durante el próximo periodo académico:",
              "kind": "prompt_input",
              "fieldKey": "t13_r3_c0",
              "multiline": true
            }
          ]
        ]
      },
      {
        "tableIndex": 14,
        "rows": [
          [
            {
              "id": "t14_r0_c0",
              "widthPct": 100.0,
              "rowSpan": 1,
              "vMerge": null,
              "fill": "9BBB59",
              "bold": true,
              "align": "left",
              "text": "5. EVALUACIÓN DE LOS APOYOS",
              "kind": "banner"
            }
          ],
          [
            {
              "id": "t14_r1_c0",
              "widthPct": 100.0,
              "rowSpan": 1,
              "vMerge": null,
              "fill": "D6E3BC",
              "bold": true,
              "align": "left",
              "text": "1. Describa la efectividad de los distintos tipos de apoyos implementados (para este estudiante) durante el período evaluado, destacando los más relevantes para el aprendizaje.  Señale aquellos apoyos a los que se debe dar continuidad y aquellos que deben ser replanteados.",
              "kind": "banner"
            }
          ],
          [
            {
              "id": "t14_r2_c0",
              "widthPct": 24.76,
              "rowSpan": 2,
              "vMerge": "restart",
              "fill": "EAF1DD",
              "bold": true,
              "align": "center",
              "text": "Tipo de Apoyo",
              "kind": "label"
            },
            {
              "id": "t14_r2_c1",
              "widthPct": 35.52,
              "rowSpan": 2,
              "vMerge": "restart",
              "fill": "EAF1DD",
              "bold": true,
              "align": "center",
              "text": "Efectividad",
              "kind": "label"
            },
            {
              "id": "t14_r2_c2",
              "widthPct": 10.96,
              "rowSpan": 1,
              "vMerge": null,
              "fill": "EAF1DD",
              "bold": true,
              "align": "center",
              "text": "Continuidad",
              "kind": "label"
            },
            {
              "id": "t14_r2_c3",
              "widthPct": 28.76,
              "rowSpan": 2,
              "vMerge": "restart",
              "fill": "EAF1DD",
              "bold": true,
              "align": "center",
              "text": "Observaciones",
              "kind": "label"
            }
          ],
          [
            {
              "id": "t14_r3_c0",
              "widthPct": 24.76,
              "rowSpan": 1,
              "vMerge": "continue",
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "",
              "kind": "label"
            },
            {
              "id": "t14_r3_c1",
              "widthPct": 35.52,
              "rowSpan": 1,
              "vMerge": "continue",
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "",
              "kind": "label"
            },
            {
              "id": "t14_r3_c2",
              "widthPct": 5.48,
              "rowSpan": 1,
              "vMerge": null,
              "fill": "EAF1DD",
              "bold": true,
              "align": "center",
              "text": "SI",
              "kind": "label"
            },
            {
              "id": "t14_r3_c3",
              "widthPct": 5.48,
              "rowSpan": 1,
              "vMerge": null,
              "fill": "EAF1DD",
              "bold": true,
              "align": "center",
              "text": "NO",
              "kind": "label"
            },
            {
              "id": "t14_r3_c4",
              "widthPct": 28.76,
              "rowSpan": 1,
              "vMerge": "continue",
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "",
              "kind": "label"
            }
          ],
          [
            {
              "id": "t14_r4_c0",
              "widthPct": 24.76,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": true,
              "align": "left",
              "text": "PERSONALES",
              "kind": "label"
            },
            {
              "id": "t14_r4_c1",
              "widthPct": 35.52,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "",
              "kind": "input",
              "fieldKey": "t14_r4_c1",
              "placeholder": "PERSONALES"
            },
            {
              "id": "t14_r4_c2",
              "widthPct": 5.48,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": true,
              "align": "center",
              "text": "☐",
              "kind": "checkbox_only",
              "checkboxes": [
                {
                  "key": "t14_r4_c2_cb0",
                  "label": ""
                }
              ]
            },
            {
              "id": "t14_r4_c3",
              "widthPct": 5.48,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": true,
              "align": "center",
              "text": "☐",
              "kind": "checkbox_only",
              "checkboxes": [
                {
                  "key": "t14_r4_c3_cb0",
                  "label": ""
                }
              ]
            },
            {
              "id": "t14_r4_c4",
              "widthPct": 28.76,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "",
              "kind": "input",
              "fieldKey": "t14_r4_c4"
            }
          ],
          [
            {
              "id": "t14_r5_c0",
              "widthPct": 24.76,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": true,
              "align": "left",
              "text": "CURRICULARES",
              "kind": "label"
            },
            {
              "id": "t14_r5_c1",
              "widthPct": 35.52,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "",
              "kind": "input",
              "fieldKey": "t14_r5_c1",
              "placeholder": "CURRICULARES"
            },
            {
              "id": "t14_r5_c2",
              "widthPct": 5.48,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": true,
              "align": "center",
              "text": "☐",
              "kind": "checkbox_only",
              "checkboxes": [
                {
                  "key": "t14_r5_c2_cb0",
                  "label": ""
                }
              ]
            },
            {
              "id": "t14_r5_c3",
              "widthPct": 5.48,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": true,
              "align": "center",
              "text": "☐",
              "kind": "checkbox_only",
              "checkboxes": [
                {
                  "key": "t14_r5_c3_cb0",
                  "label": ""
                }
              ]
            },
            {
              "id": "t14_r5_c4",
              "widthPct": 28.76,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "",
              "kind": "input",
              "fieldKey": "t14_r5_c4"
            }
          ],
          [
            {
              "id": "t14_r6_c0",
              "widthPct": 24.76,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": true,
              "align": "left",
              "text": "MEDIOS Y RECURSOS MATERIALES",
              "kind": "label"
            },
            {
              "id": "t14_r6_c1",
              "widthPct": 35.52,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "",
              "kind": "input",
              "fieldKey": "t14_r6_c1",
              "placeholder": "MEDIOS Y RECURSOS MATERIALES"
            },
            {
              "id": "t14_r6_c2",
              "widthPct": 5.48,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": true,
              "align": "center",
              "text": "☐",
              "kind": "checkbox_only",
              "checkboxes": [
                {
                  "key": "t14_r6_c2_cb0",
                  "label": ""
                }
              ]
            },
            {
              "id": "t14_r6_c3",
              "widthPct": 5.48,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": true,
              "align": "center",
              "text": "☐",
              "kind": "checkbox_only",
              "checkboxes": [
                {
                  "key": "t14_r6_c3_cb0",
                  "label": ""
                }
              ]
            },
            {
              "id": "t14_r6_c4",
              "widthPct": 28.76,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "",
              "kind": "input",
              "fieldKey": "t14_r6_c4"
            }
          ],
          [
            {
              "id": "t14_r7_c0",
              "widthPct": 24.76,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": true,
              "align": "left",
              "text": "ORGANIZATIVOS",
              "kind": "label"
            },
            {
              "id": "t14_r7_c1",
              "widthPct": 35.52,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "",
              "kind": "input",
              "fieldKey": "t14_r7_c1",
              "placeholder": "ORGANIZATIVOS"
            },
            {
              "id": "t14_r7_c2",
              "widthPct": 5.48,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": true,
              "align": "center",
              "text": "☐",
              "kind": "checkbox_only",
              "checkboxes": [
                {
                  "key": "t14_r7_c2_cb0",
                  "label": ""
                }
              ]
            },
            {
              "id": "t14_r7_c3",
              "widthPct": 5.48,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": true,
              "align": "center",
              "text": "☐",
              "kind": "checkbox_only",
              "checkboxes": [
                {
                  "key": "t14_r7_c3_cb0",
                  "label": ""
                }
              ]
            },
            {
              "id": "t14_r7_c4",
              "widthPct": 28.76,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "",
              "kind": "input",
              "fieldKey": "t14_r7_c4"
            }
          ],
          [
            {
              "id": "t14_r8_c0",
              "widthPct": 24.76,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": true,
              "align": "left",
              "text": "FAMILIARES",
              "kind": "label"
            },
            {
              "id": "t14_r8_c1",
              "widthPct": 35.52,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "",
              "kind": "input",
              "fieldKey": "t14_r8_c1",
              "placeholder": "FAMILIARES"
            },
            {
              "id": "t14_r8_c2",
              "widthPct": 5.48,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": true,
              "align": "center",
              "text": "☐",
              "kind": "checkbox_only",
              "checkboxes": [
                {
                  "key": "t14_r8_c2_cb0",
                  "label": ""
                }
              ]
            },
            {
              "id": "t14_r8_c3",
              "widthPct": 5.48,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": true,
              "align": "center",
              "text": "☐",
              "kind": "checkbox_only",
              "checkboxes": [
                {
                  "key": "t14_r8_c3_cb0",
                  "label": ""
                }
              ]
            },
            {
              "id": "t14_r8_c4",
              "widthPct": 28.76,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "",
              "kind": "input",
              "fieldKey": "t14_r8_c4"
            }
          ],
          [
            {
              "id": "t14_r9_c0",
              "widthPct": 24.76,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": true,
              "align": "left",
              "text": "OTROS APOYOS\nIndique cuál:",
              "kind": "prompt_input",
              "fieldKey": "t14_r9_c0_otro",
              "placeholder": "Indique cuál..."
            },
            {
              "id": "t14_r9_c1",
              "widthPct": 35.52,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "",
              "kind": "input",
              "fieldKey": "t14_r9_c1",
              "placeholder": "OTROS APOYOS\nIndique cuál:"
            },
            {
              "id": "t14_r9_c2",
              "widthPct": 5.48,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": true,
              "align": "center",
              "text": "☐",
              "kind": "checkbox_only",
              "checkboxes": [
                {
                  "key": "t14_r9_c2_cb0",
                  "label": ""
                }
              ]
            },
            {
              "id": "t14_r9_c3",
              "widthPct": 5.48,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": true,
              "align": "center",
              "text": "☐",
              "kind": "checkbox_only",
              "checkboxes": [
                {
                  "key": "t14_r9_c3_cb0",
                  "label": ""
                }
              ]
            },
            {
              "id": "t14_r9_c4",
              "widthPct": 28.76,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "",
              "kind": "input",
              "fieldKey": "t14_r9_c4"
            }
          ]
        ]
      },
      {
        "tableIndex": 15,
        "rows": [
          [
            {
              "id": "t15_r0_c0",
              "widthPct": 100.0,
              "rowSpan": 1,
              "vMerge": null,
              "fill": "D6E3BC",
              "bold": true,
              "align": "left",
              "text": "2. ESTRATEGIAS",
              "kind": "banner"
            }
          ],
          [
            {
              "id": "t15_r1_c0",
              "widthPct": 49.03,
              "rowSpan": 1,
              "vMerge": null,
              "fill": "EAF1DD",
              "bold": true,
              "align": "left",
              "text": "Describa las estrategias de trabajo utilizadas entre los profesores y otros profesionales del establecimiento para abordar la respuesta educativa a las NEE de este estudiante que han resultado ser efectivas.",
              "kind": "label"
            },
            {
              "id": "t15_r1_c1",
              "widthPct": 50.97,
              "rowSpan": 1,
              "vMerge": null,
              "fill": "EAF1DD",
              "bold": true,
              "align": "left",
              "text": "Describa la efectividad de las estrategias de apoyo utilizadas con la familia y las recomendaciones para el período escolar siguiente.",
              "kind": "label"
            }
          ],
          [
            {
              "id": "t15_r2_c0",
              "widthPct": 49.03,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "",
              "kind": "input",
              "fieldKey": "t15_r2_c0",
              "placeholder": "Describa las estrategias de trabajo utilizadas ent"
            },
            {
              "id": "t15_r2_c1",
              "widthPct": 50.97,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "",
              "kind": "input",
              "fieldKey": "t15_r2_c1",
              "placeholder": "Describa la efectividad de las estrategias de apoy"
            }
          ]
        ]
      },
      {
        "tableIndex": 16,
        "rows": [
          [
            {
              "id": "t16_r0_c0",
              "widthPct": 100.0,
              "rowSpan": 1,
              "vMerge": null,
              "fill": "D6E3BC",
              "bold": true,
              "align": "left",
              "text": "3. Describa los nuevos apoyos que se deben incorporar, para favorecer el aprendizaje y la participación del estudiante en el contexto escolar.",
              "kind": "banner"
            }
          ],
          [
            {
              "id": "t16_r1_c0",
              "widthPct": 100.0,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "",
              "kind": "input",
              "fieldKey": "t16_r1_c0",
              "placeholder": "COMENTARIOS, OBSERVACIONES Y SUGERENCIAS PARA EL PRÓXIMO PERÍODO (señalar si el estudiante será o no promovido, indicar el curso y las razones de la permanencia o promoción) :",
              "multiline": true
            }
          ],
          [
            {
              "id": "t16_r2_c0",
              "widthPct": 100.0,
              "rowSpan": 1,
              "vMerge": null,
              "fill": "C2D69B",
              "bold": true,
              "align": "left",
              "text": "COMENTARIOS, OBSERVACIONES Y SUGERENCIAS PARA EL PRÓXIMO PERÍODO (señalar si el estudiante será o no promovido, indicar el curso y las razones de la permanencia o promoción) :",
              "kind": "prompt_input",
              "fieldKey": "t16_r2_c0",
              "multiline": true
            }
          ],
          [
            {
              "id": "t16_r3_c0",
              "widthPct": 100.0,
              "rowSpan": 1,
              "vMerge": null,
              "fill": null,
              "bold": false,
              "align": "left",
              "text": "",
              "kind": "input",
              "fieldKey": "t16_r3_c0",
              "placeholder": "Escriba aquí su respuesta...",
              "multiline": true
            }
          ]
        ]
      }
    ]
  }
};
