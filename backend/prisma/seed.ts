import fs from 'fs';
import path from 'path';
import bcrypt from 'bcryptjs';
import { PrismaClient } from '@prisma/client';
import { generarCodigoVerificacion } from '../src/lib/audit';

const prisma = new PrismaClient();

interface RawEstablecimiento {
  esedCod: number;
  esedDescripcion: string;
  esedDescCorta: string;
}

function inferTipo(nombre: string): string {
  const up = nombre.toUpperCase();
  if (up.includes('LICEO')) return 'LICEO';
  if (up.includes('PARVUL')) return 'PARVULOS';
  if (up.includes('DIFERENCIAL')) return 'DIFERENCIAL';
  return 'ESCUELA';
}

async function main() {
  console.log('Iniciando semilla PIE CMDS Antofagasta...');

  const jsonPath = path.join(__dirname, 'establecimientos_cmds.json');
  const rawList: RawEstablecimiento[] = JSON.parse(fs.readFileSync(jsonPath, 'utf-8'));

  const establecimientosMap = new Map<string, number>();

  for (const item of rawList) {
    const codigo = (item.esedDescCorta || `EST-${item.esedCod}`).trim().toUpperCase();
    const nombre = item.esedDescripcion.trim();
    const est = await prisma.establecimiento.upsert({
      where: { codigo },
      update: { nombre, rbd: String(item.esedCod), tipo: inferTipo(nombre) },
      create: {
        codigo,
        rbd: String(item.esedCod),
        nombre,
        tipo: inferTipo(nombre),
      },
    });
    establecimientosMap.set(codigo, est.id);
  }

  console.log(`Cargados ${establecimientosMap.size} establecimientos oficiales CMDS.`);

  const d75Id = establecimientosMap.get('D-75') || Array.from(establecimientosMap.values())[0];
  const a16Id = establecimientosMap.get('A-16') || Array.from(establecimientosMap.values())[1] || d75Id;
  const f94Id = establecimientosMap.get('F-94') || Array.from(establecimientosMap.values())[2] || d75Id;

  const passwordDefault = await bcrypt.hash('Cmds2026!', 10);

  const usuariosDemo = [
    {
      rut: '106334471',
      nombreIdentidad: 'Raúl Hormazábal Figueroa',
      email: 'rhormazabal@cmds.cl',
      telefono: '+56 55 265 0000',
      rol: 'ADMIN_CMDS' as const,
      especialidad: 'COORDINACION_PIE' as const,
      profesionTitulo: 'Super Administrador Plataforma PIE CMDS',
      numeroRegistroMineduc: 'CMDS-ADMIN',
      sedes: [d75Id, a16Id, f94Id],
    },
    {
      rut: '122222222',
      nombreIdentidad: 'Francisca Cabrera Araya',
      email: 'fcabrera@cmds-educacion.cl',
      telefono: '+56 9 8111 2222',
      rol: 'COORDINADOR_PIE' as const,
      especialidad: 'COORDINACION_PIE' as const,
      profesionTitulo: 'Profesora de Educación Diferencial — Coordinadora PIE',
      numeroRegistroMineduc: 'REG-MIN-44821',
      sedes: [d75Id],
    },
    {
      rut: '133333333',
      nombreIdentidad: 'Camila Rojas Morales',
      email: 'crojas@cmds-educacion.cl',
      telefono: '+56 9 8222 3333',
      rol: 'ESPECIALISTA' as const,
      especialidad: 'EDUCADOR_DIFERENCIAL' as const,
      profesionTitulo: 'Educadora Diferencial mención TEL y DEA',
      numeroRegistroMineduc: 'REG-MIN-51209',
      sedes: [d75Id],
    },
    {
      rut: '144444444',
      nombreIdentidad: 'Matías Valenzuela Pino',
      email: 'mvalenzuela@cmds-educacion.cl',
      telefono: '+56 9 8333 4444',
      rol: 'ESPECIALISTA' as const,
      especialidad: 'PSICOLOGO' as const,
      profesionTitulo: 'Psicólogo Educacional (Itinerante)',
      numeroRegistroMineduc: 'REG-MIN-60114',
      sedes: [d75Id, a16Id, f94Id],
    },
    {
      rut: '155555555',
      nombreIdentidad: 'Valentina Soto Castillo',
      email: 'vsoto@cmds-educacion.cl',
      telefono: '+56 9 8444 5555',
      rol: 'ESPECIALISTA' as const,
      especialidad: 'FONOAUDIOLOGO' as const,
      profesionTitulo: 'Fonoaudióloga (Itinerante)',
      numeroRegistroMineduc: 'REG-MIN-71902',
      sedes: [d75Id, f94Id],
    },
    {
      rut: '166666666',
      nombreIdentidad: 'Javiera Paredes Núñez',
      email: 'jparedes@cmds-educacion.cl',
      telefono: '+56 9 8555 6666',
      rol: 'ESPECIALISTA' as const,
      especialidad: 'TERAPEUTA_OCUPACIONAL' as const,
      profesionTitulo: 'Terapeuta Ocupacional (Itinerante)',
      numeroRegistroMineduc: 'REG-MIN-80344',
      sedes: [d75Id, a16Id],
    },
    {
      rut: '177777777',
      nombreIdentidad: 'Carlos Mendoza Tapia',
      email: 'cmendoza@cmds-educacion.cl',
      telefono: '+56 9 8666 7777',
      rol: 'DOCENTE_AULA' as const,
      especialidad: 'DOCENTE_AULA_REGULAR' as const,
      profesionTitulo: 'Profesor de Educación General Básica',
      numeroRegistroMineduc: null,
      sedes: [d75Id],
    },
  ];

  const userIds: Record<string, number> = {};

  for (const u of usuariosDemo) {
    const user = await prisma.usuario.upsert({
      where: { rut: u.rut },
      update: {
        nombreIdentidad: u.nombreIdentidad,
        rol: u.rol,
        especialidad: u.especialidad,
        profesionTitulo: u.profesionTitulo,
        numeroRegistroMineduc: u.numeroRegistroMineduc,
      },
      create: {
        rut: u.rut,
        nombreIdentidad: u.nombreIdentidad,
        email: u.email,
        telefono: u.telefono,
        passwordHash: passwordDefault,
        rol: u.rol,
        especialidad: u.especialidad,
        profesionTitulo: u.profesionTitulo,
        numeroRegistroMineduc: u.numeroRegistroMineduc,
      },
    });
    userIds[u.rut] = user.id;

    for (const sedeId of u.sedes) {
      await prisma.usuarioEstablecimiento.upsert({
        where: { usuarioId_establecimientoId: { usuarioId: user.id, establecimientoId: sedeId } },
        update: { esCoordinador: u.rol === 'COORDINADOR_PIE' },
        create: {
          usuarioId: user.id,
          establecimientoId: sedeId,
          esCoordinador: u.rol === 'COORDINADOR_PIE',
        },
      });
    }
  }

  // Crear 3 estudiantes demostrativos en Escuela D-75 si no existen
  const estudiantesDemo = [
    {
      rutOipe: '245678901',
      nombreIdentidad: 'Martín Alonso Pizarro Herrera',
      nombreSocial: null,
      fechaNacimiento: new Date('2016-04-12'),
      curso: '4° Básico A',
      tipoNee: 'NEEP' as const,
      codigoDiagnostico: 'TEA' as const,
      diagnosticoSinSiglas: 'Trastorno del Espectro Autista',
      apoderado: {
        nombreIdentidad: 'Carolina Herrera Lagos',
        nombreSocial: '',
        rutPasaporte: '16.543.210-4',
        telefono: '+56 9 9123 4567',
        email: 'carolina.herrera@mail.cl',
        relacion: 'Madre',
      },
    },
    {
      rutOipe: '256789012',
      nombreIdentidad: 'Sofía Valentina Araya Muñoz',
      nombreSocial: null,
      fechaNacimiento: new Date('2018-09-23'),
      curso: '2° Básico B',
      tipoNee: 'NEET' as const,
      codigoDiagnostico: 'TL' as const,
      diagnosticoSinSiglas: 'Trastorno del Lenguaje',
      apoderado: {
        nombreIdentidad: 'Luis Araya Contreras',
        nombreSocial: '',
        rutPasaporte: '15.234.876-K',
        telefono: '+56 9 9456 7890',
        email: 'luis.araya@mail.cl',
        relacion: 'Padre',
      },
    },
    {
      rutOipe: '234567890',
      nombreIdentidad: 'Benjamín Ignacio Cortés Díaz',
      nombreSocial: null,
      fechaNacimiento: new Date('2014-07-05'),
      curso: '6° Básico A',
      tipoNee: 'NEET' as const,
      codigoDiagnostico: 'DEA' as const,
      diagnosticoSinSiglas: 'Dificultades Específicas del Aprendizaje',
      apoderado: {
        nombreIdentidad: 'Patricia Díaz Morales',
        nombreSocial: '',
        rutPasaporte: '14.876.543-2',
        telefono: '+56 9 9789 0123',
        email: 'patricia.diaz@mail.cl',
        relacion: 'Madre',
      },
    },
  ];

  for (const estDemo of estudiantesDemo) {
    const estudiante = await prisma.estudiante.upsert({
      where: { rutOipe: estDemo.rutOipe },
      update: { cursoActual: estDemo.curso },
      create: {
        rutOipe: estDemo.rutOipe,
        nombreIdentidad: estDemo.nombreIdentidad,
        nombreSocial: estDemo.nombreSocial,
        fechaNacimiento: estDemo.fechaNacimiento,
        establecimientoId: d75Id,
        cursoActual: estDemo.curso,
        apoderadoJson: estDemo.apoderado,
      },
    });

    const existingExp = await prisma.expedienteAnual.findUnique({
      where: { estudianteId_anioEscolar: { estudianteId: estudiante.id, anioEscolar: 2026 } },
    });

    if (!existingExp) {
      const exp = await prisma.expedienteAnual.create({
        data: {
          estudianteId: estudiante.id,
          establecimientoId: d75Id,
          anioEscolar: 2026,
          cursoNivel: estDemo.curso,
          tipoNee: estDemo.tipoNee,
          codigoDiagnostico: estDemo.codigoDiagnostico,
          diagnosticoSinSiglas: estDemo.diagnosticoSinSiglas,
          fechaEmisionDiagnostico: new Date('2026-03-20'),
          estadoProceso: 'EN_CIERRE',
          checklistJson: {
            autorizacionFamilia: true,
            anamnesis: true,
            evaluacionSalud: true,
            informePsicopedagogico: estDemo.codigoDiagnostico === 'TEA',
            informesEspecialistas: true,
            informeFamilia: false,
            fuReevaluacion: false,
          },
          equipoAsignado: {
            create: [
              { usuarioId: userIds['133333333'], rolEnCaso: 'EDUCADOR_DIFERENCIAL' },
              { usuarioId: userIds['144444444'], rolEnCaso: 'PSICOLOGO' },
              { usuarioId: userIds['155555555'], rolEnCaso: 'FONOAUDIOLOGO' },
              { usuarioId: userIds['166666666'], rolEnCaso: 'TERAPEUTA_OCUPACIONAL' },
              { usuarioId: userIds['177777777'], rolEnCaso: 'DOCENTE_AULA_REGULAR' },
            ],
          },
          informePsicopedagogico: {
            create: {
              codigoVerificacion: generarCodigoVerificacion('PSI'),
              motivo: 'REEVALUACION',
              fechaInforme: new Date('2026-11-15'),
              estadoBloqueEspecialista: estDemo.codigoDiagnostico === 'TEA' ? 'COMPLETADO' : 'BORRADOR',
              especialistaId: userIds['133333333'],
              estadoBloqueDocente: estDemo.codigoDiagnostico === 'TEA' ? 'COMPLETADO' : 'PENDIENTE',
              docenteAulaId: estDemo.codigoDiagnostico === 'TEA' ? userIds['177777777'] : null,
              fechaPautaDocente: estDemo.codigoDiagnostico === 'TEA' ? new Date('2026-11-12') : null,
              instrumentosAplicados: [
                { nombre: 'Batería Psicopedagógica EVALÚA', fecha: '2026-11-05', resultado: 'Desempeño en desarrollo con apoyos visuales' },
                { nombre: 'Pauta de Evaluación y Observación Pedagógica en Contexto Escolar 2026', fecha: '2026-11-12', resultado: 'Completada por docente de aula' },
              ],
              historiaEscolar:
                estDemo.codigoDiagnostico === 'TEA'
                  ? 'Estudiante integrado al PIE desde 1° Básico en Escuela Darío Salas D-75. Asistencia regular del 92%, familia altamente comprometida con controles médicos y apoyos en el hogar.'
                  : '',
              analisisJson:
                estDemo.codigoDiagnostico === 'TEA'
                  ? {
                      cognitivasComunicativas:
                        'Evidencia buena memoria visual y comprensión de instrucciones cuando se acompañan de apoyos gráficos y anticipación de rutinas. En lectura decodifica de manera fluida; requiere mediación para preguntas inferenciales.',
                      socioemocionales:
                        'Muestra motivación por actividades de ciencias y robótica. Ha mejorado la tolerancia a la frustración mediante uso de tarjeta de pausa sensorial y acuerdos previos.',
                      motorasAutonomia:
                        'Autonomía acorde a edad en higiene y alimentación. Presenta sensibilidad auditiva ante ruidos intensos en recreos, utilizando protectores auditivos cuando lo requiere.',
                    }
                  : {},
              sintesisJson:
                estDemo.codigoDiagnostico === 'TEA'
                  ? {
                      cognitivasComunicativas:
                        'Fortalezas en memoria visual y razonamiento concreto. Desafío principal en comprensión inferencial y flexibilización frente a cambios imprevistos.',
                      socioemocionales:
                        'Progreso significativo en autorregulación emocional gracias al PAEC y trabajo colaborativo con Terapia Ocupacional.',
                      motorasAutonomia:
                        'Adecuada autonomía escolar con apoyos ambientales de baja estimulación auditiva.',
                    }
                  : {},
              conclusion:
                estDemo.codigoDiagnostico === 'TEA'
                  ? 'Se evidencia progreso sostenido durante el año escolar 2026. Se sugiere continuidad en PIE para el año 2027 manteniendo apoyos de Educación Diferencial, Psicología y Terapia Ocupacional.'
                  : '',
              sugerenciasJson:
                estDemo.codigoDiagnostico === 'TEA'
                  ? {
                      establecimiento: 'Mantener espacio de calma accesible y protocolo PAEC actualizado para todo el personal.',
                      equipoAula: 'Anticipar cambios de rutina con agenda visual, fraccionar instrucciones escritas y otorgar tiempo adicional en evaluaciones.',
                      estudiante: 'Continuar utilizando su tarjeta de pausa y participar en taller de ciencias.',
                      familia: 'Reforzar rutinas de estudio breves en casa y mantener controles semestrales con neurología.',
                      otros: 'Articulación con Terapia Ocupacional para transición a 5° Básico.',
                    }
                  : {},
              pautaPedagogicaJson:
                estDemo.codigoDiagnostico === 'TEA'
                  ? { ped_1: '3', ped_2: '3', ped_3: '2', ped_4: '2', ped_5: '3', ped_6: '2', ped_7: '2', ped_8: '3', ped_9: '3', ped_10: '2' }
                  : {},
              pautaSocialJson:
                estDemo.codigoDiagnostico === 'TEA'
                  ? { soc_1: '3', soc_2: '2', soc_3: '2', soc_4: '2', soc_5: '2', soc_6: '2', soc_7: '3', soc_8: '3', soc_9: '2', soc_10: '2' }
                  : {},
            },
          },
          informeFamilia: {
            create: {
              codigoVerificacion: generarCodigoVerificacion('FAM'),
              estado: 'PENDIENTE',
              motivo: 'REEVALUACION',
              diagnosticoSinSiglas: estDemo.diagnosticoSinSiglas,
              receptorJson: {
                ...estDemo.apoderado,
                esApoderadoTitular: true,
                esSuplentePoderSimple: false,
                enPresenciaDe: '',
              },
            },
          },
          formularioReevaluacion: {
            create: {
              codigoVerificacion: generarCodigoVerificacion('FUR'),
              tipoFormulario: estDemo.codigoDiagnostico,
              estado: 'PENDIENTE',
              decisionFinal: 'PENDIENTE',
              seccionesJson: {},
            },
          },
        },
      });

      await prisma.bitacoraIntervencion.create({
        data: {
          expedienteId: exp.id,
          profesionalId: userIds['133333333'],
          modalidad: 'AULA_COMUN',
          objetivo: 'Co-docencia en comprensión lectora y anticipación visual',
          observaciones: 'Estudiante participó activamente en lectura guiada con organizador gráfico.',
        },
      });
    }
  }

  console.log('Semilla PIE CMDS completada exitosamente.');
}

main()
  .catch((e) => {
    console.error('Error en seed:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
