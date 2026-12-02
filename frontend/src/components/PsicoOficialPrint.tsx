import React from 'react';
import { QrFooterPrint } from './QrFooterPrint';
import { CatalogosPie, calcEdadCl, fmtDateCl } from '../types';

export interface OficialPsicoProps {
  exp: {
    id: number;
    anioEscolar: number;
    cursoNivel: string;
    tipoNee: string;
    diagnosticoSinSiglas: string;
    fechaEmisionDiagnostico?: string | null;
    estudiante: {
      rutOipe: string;
      nombreIdentidad: string;
      nombreSocial?: string | null;
      fechaNacimiento: string;
    };
    establecimiento: {
      codigo: string;
      rbd?: string | null;
      nombre: string;
      director?: string | null;
    };
    informePsicopedagogico?: {
      codigoVerificacion?: string;
      especialista?: {
        nombreIdentidad?: string;
        rut?: string;
        profesionTitulo?: string | null;
        numeroRegistroMineduc?: string | null;
        firmaDataUrl?: string | null;
      } | null;
      docenteAula?: {
        nombreIdentidad?: string;
        rut?: string;
        profesionTitulo?: string | null;
        firmaDataUrl?: string | null;
      } | null;
    };
  };
  psicoState: {
    motivo: string;
    motivoOtroDetalle?: string;
    fechaInforme: string;
    instrumentosTexto: string;
    historiaEscolar: string;
    analisis: { cognitivasComunicativas: string; socioemocionales: string; motorasAutonomia: string };
    sintesis: { cognitivasComunicativas: string; socioemocionales: string; motorasAutonomia: string };
    conclusion: string;
    sugerencias: { establecimiento: string; equipoAula: string; estudiante: string; familia: string; otros: string };
  };
  pautaState: {
    fechaPautaDocente: string;
    pedagogica: Record<string, string>;
    social: Record<string, string>;
    observacionesDocente: string;
  };
  catalogos: CatalogosPie | null;
}

export const PsicoOficialPrint: React.FC<OficialPsicoProps> = ({ exp, psicoState, pautaState, catalogos }) => {
  const codigo = exp.informePsicopedagogico?.codigoVerificacion || `PSI-${exp.id}`;
  const esp = exp.informePsicopedagogico?.especialista;
  const docAula = exp.informePsicopedagogico?.docenteAula;
  const instrumentosList = psicoState.instrumentosTexto
    .split('\n')
    .map((l) => l.trim())
    .filter(Boolean);

  return (
    <div className="official-sheet bg-white border border-slate-300 rounded-xl p-6 md:p-8 text-[11px] leading-snug text-slate-900 shadow-xs space-y-4">
      {/* Encabezado Oficial MINEDUC */}
      <div className="flex items-center justify-between gap-4 border-b-2 border-[#0F4761] pb-3">
        <img src="/logos/mineduc_2026.jpg" alt="MINEDUC" className="h-16 w-auto object-contain" />
        <div className="text-right text-[#0F4761]">
          <p className="text-[11px] font-bold">Decreto 170/2010</p>
          <p className="text-[11px] italic">Evaluación Diagnóstica Integral de Necesidades Educativas Especiales</p>
          <h2 className="text-base font-extrabold tracking-tight">INFORME DE EVALUACIÓN PSICOPEDAGÓGICA</h2>
          <p className="text-xs font-bold">(Detección de NEE)</p>
        </div>
      </div>

      {/* Tabla 0: Identificación */}
      <table className="w-full border-collapse border border-slate-700 text-[11px]">
        <thead>
          <tr>
            <th colSpan={2} className="border border-slate-700 bg-[#E7F7E1] text-[#0F4761] text-left px-2 py-1 font-bold">
              IDENTIFICACIÓN
            </th>
          </tr>
        </thead>
        <tbody>
          {[
            ['NOMBRE DE IDENTIDAD ESTUDIANTE', exp.estudiante.nombreIdentidad],
            ['NOMBRE SOCIAL DEL ESTUDIANTE', exp.estudiante.nombreSocial || '—'],
            ['FECHA DE NACIMIENTO', fmtDateCl(exp.estudiante.fechaNacimiento)],
            ['EDAD', calcEdadCl(exp.estudiante.fechaNacimiento)],
            ['ESTABLECIMIENTO', `${exp.establecimiento.nombre} (RBD: ${exp.establecimiento.rbd || exp.establecimiento.codigo})`],
            ['CURSO/NIVEL', `${exp.cursoNivel} — Año ${exp.anioEscolar}`],
            ['DIAGNÓSTICO', `${exp.diagnosticoSinSiglas} (${exp.tipoNee})`],
            ['FECHA DE EMISIÓN DE DIAGNÓSTICO', fmtDateCl(exp.fechaEmisionDiagnostico)],
            ['FECHA DEL INFORME', fmtDateCl(psicoState.fechaInforme)],
          ].map(([k, v]) => (
            <tr key={k}>
              <td className="border border-slate-700 bg-slate-50 font-bold px-2 py-1 w-[38%]">{k}</td>
              <td className="border border-slate-700 px-2 py-1">{v}</td>
            </tr>
          ))}
        </tbody>
      </table>

      {/* Tabla 1: Motivo e Instrumentos */}
      <table className="w-full border-collapse border border-slate-700 text-[11px]">
        <tbody>
          <tr>
            <th colSpan={3} className="border border-slate-700 bg-[#E7F7E1] text-[#0F4761] text-left px-2 py-1 font-bold">
              MOTIVO DE EVALUACIÓN PSICOPEDAGÓGICA
            </th>
          </tr>
          <tr>
            <td className="border border-slate-700 px-2 py-1.5 font-bold w-1/4">
              {psicoState.motivo === 'INGRESO' ? '☑' : '☐'} INGRESO
            </td>
            <td className="border border-slate-700 px-2 py-1.5 font-bold w-1/3">
              {psicoState.motivo === 'REEVALUACION' ? '☑' : '☐'} REEVALUACIÓN
            </td>
            <td className="border border-slate-700 px-2 py-1.5 font-bold">
              {psicoState.motivo === 'OTRO' ? '☑' : '☐'} OTRO: {psicoState.motivoOtroDetalle || ''}
            </td>
          </tr>
          <tr>
            <th colSpan={3} className="border border-slate-700 bg-[#E7F7E1] text-[#0F4761] text-left px-2 py-1 font-bold">
              INSTRUMENTOS APLICADOS
            </th>
          </tr>
          <tr>
            <td colSpan={3} className="border border-slate-700 px-2 py-1.5 min-h-[38px]">
              {instrumentosList.length > 0 ? (
                <ul className="list-disc pl-4 space-y-0.5">
                  {instrumentosList.map((inst, idx) => (
                    <li key={idx}>{inst}</li>
                  ))}
                </ul>
              ) : (
                <span className="text-slate-400">Sin instrumentos registrados.</span>
              )}
            </td>
          </tr>
        </tbody>
      </table>

      {/* Tabla 2: Historia Escolar */}
      <table className="w-full border-collapse border border-slate-700 text-[11px]">
        <tbody>
          <tr>
            <th className="border border-slate-700 bg-[#E7F7E1] text-[#0F4761] text-left px-2 py-1 font-bold">
              ANTECEDENTES RELEVANTES SOBRE LA HISTORIA ESCOLAR
            </th>
          </tr>
          <tr>
            <td className="border border-slate-700 px-2 py-2 whitespace-pre-wrap min-h-[45px]">
              {psicoState.historiaEscolar || 'Sin registro.'}
            </td>
          </tr>
        </tbody>
      </table>

      {/* Tabla 3: Análisis Cualitativo */}
      <table className="w-full border-collapse border border-slate-700 text-[11px]">
        <tbody>
          <tr>
            <th className="border border-slate-700 bg-[#E7F7E1] text-[#0F4761] text-left px-2 py-1 font-bold">
              ANÁLISIS CUALITATIVO DE INSTRUMENTOS APLICADOS (incorporar análisis cuantitativo de ser necesario)
            </th>
          </tr>
          {[
            ['a) Habilidades Cognitivas y Comunicativas (atención, memoria, funciones ejecutivas, lenguaje oral/escrito, lectura, escritura, matemática, habilidades digitales y adaptativas)', psicoState.analisis.cognitivasComunicativas],
            ['b) Habilidades Personales, Socioemocionales y de Aproximación al Aprendizaje (autoestima, motivación, autorregulación emocional, cooperación, estrategias y flexibilidad cognitiva)', psicoState.analisis.socioemocionales],
            ['c) Habilidades Motoras, de Autonomía y Sensoriales (motricidad gruesa/fina, autonomía funcional, autocuidado, capacidades sensoperceptivas y uso de ayudas técnicas)', psicoState.analisis.motorasAutonomia],
          ].map(([lbl, val]) => (
            <tr key={lbl}>
              <td className="border border-slate-700 px-2 py-1.5">
                <p className="font-bold text-[#0F4761] mb-0.5">{lbl}</p>
                <p className="whitespace-pre-wrap">{val || 'Sin registro.'}</p>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      {/* Tabla 4: Síntesis */}
      <table className="w-full border-collapse border border-slate-700 text-[11px]">
        <tbody>
          <tr>
            <th className="border border-slate-700 bg-[#E7F7E1] text-[#0F4761] text-left px-2 py-1 font-bold">
              SÍNTESIS (Fortalezas, Desafíos o necesidades, Progresos, Contexto, Recomendaciones / proyecciones, Estrategias que han funcionado)
            </th>
          </tr>
          {[
            ['a) Habilidades Cognitivas y Comunicativas', psicoState.sintesis.cognitivasComunicativas],
            ['b) Habilidades Personales, Socioemocionales y de Aproximación al Aprendizaje', psicoState.sintesis.socioemocionales],
            ['c) Habilidades Motoras, de Autonomía y Sensoriales', psicoState.sintesis.motorasAutonomia],
            ['Conclusión', psicoState.conclusion],
          ].map(([lbl, val]) => (
            <tr key={lbl}>
              <td className="border border-slate-700 px-2 py-1.5">
                <p className="font-bold text-[#0F4761] mb-0.5">{lbl}</p>
                <p className="whitespace-pre-wrap">{val || 'Sin registro.'}</p>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      {/* Tabla 5: Sugerencias */}
      <table className="w-full border-collapse border border-slate-700 text-[11px]">
        <tbody>
          <tr>
            <th className="border border-slate-700 bg-[#E7F7E1] text-[#0F4761] text-left px-2 py-1 font-bold">
              SUGERENCIAS
            </th>
          </tr>
          {[
            ['1.- Al establecimiento educacional', psicoState.sugerencias.establecimiento],
            ['2.- Al equipo de aula', psicoState.sugerencias.equipoAula],
            ['3.- Al estudiante', psicoState.sugerencias.estudiante],
            ['4.- A la familia', psicoState.sugerencias.familia],
            ['5.- Otros', psicoState.sugerencias.otros],
          ].map(([lbl, val]) => (
            <tr key={lbl}>
              <td className="border border-slate-700 px-2 py-1.5">
                <p className="font-bold text-[#0F4761] mb-0.5">{lbl}</p>
                <p className="whitespace-pre-wrap">{val || 'Sin registro.'}</p>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      {/* Tabla 6: Profesional */}
      <table className="w-full border-collapse border border-slate-700 text-[11px] avoid-break">
        <tbody>
          <tr>
            <th colSpan={2} className="border border-slate-700 bg-[#E7F7E1] text-[#0F4761] text-left px-2 py-1 font-bold">
              IDENTIFICACIÓN DEL PROFESIONAL QUE EMITE EL INFORME
            </th>
          </tr>
          <tr><td className="border border-slate-700 bg-slate-50 font-bold px-2 py-1 w-[35%]">Nombre completo</td><td className="border border-slate-700 px-2 py-1">{esp?.nombreIdentidad || '—'}</td></tr>
          <tr><td className="border border-slate-700 bg-slate-50 font-bold px-2 py-1">RUT</td><td className="border border-slate-700 px-2 py-1">{esp?.rut || '—'}</td></tr>
          <tr><td className="border border-slate-700 bg-slate-50 font-bold px-2 py-1">Profesión</td><td className="border border-slate-700 px-2 py-1">{esp?.profesionTitulo || 'Especialista PIE'}</td></tr>
          <tr><td className="border border-slate-700 bg-slate-50 font-bold px-2 py-1">N° de registro</td><td className="border border-slate-700 px-2 py-1">{esp?.numeroRegistroMineduc || '—'}</td></tr>
          <tr>
            <td className="border border-slate-700 bg-slate-50 font-bold px-2 py-2">Firma y Timbre</td>
            <td className="border border-slate-700 px-2 py-2 text-center">
              {esp?.firmaDataUrl ? (
                <img src={esp.firmaDataUrl} alt="Firma profesional" className="h-12 mx-auto object-contain mb-1" />
              ) : (
                <div className="h-10" />
              )}
              <p className="text-[10px] font-semibold">{esp?.nombreIdentidad || '____________________________'}</p>
            </td>
          </tr>
        </tbody>
      </table>

      {/* BLOQUE B: PAUTA DOCENTE DE AULA (#E7F7E1) */}
      <div className="page-break-before pt-2 space-y-3">
        <h3 className="text-center font-extrabold text-xs text-[#0F4761] uppercase">
          PAUTA DE EVALUACIÓN Y OBSERVACIÓN PEDAGÓGICA DEL ESTUDIANTE EN EL CONTEXTO ESCOLAR
        </h3>

        <table className="w-full border-collapse border border-slate-700 text-[11px]">
          <tbody>
            <tr>
              <th colSpan={2} className="border border-slate-700 bg-[#E7F7E1] text-[#0F4761] text-left px-2 py-1 font-bold">IDENTIFICACIÓN</th>
            </tr>
            <tr><td className="border border-slate-700 font-bold px-2 py-1 w-[35%]">NOMBRE ESTUDIANTE</td><td className="border border-slate-700 px-2 py-1">{exp.estudiante.nombreIdentidad}</td></tr>
            <tr><td className="border border-slate-700 font-bold px-2 py-1">CURSO</td><td className="border border-slate-700 px-2 py-1">{exp.cursoNivel}</td></tr>
            <tr><td className="border border-slate-700 font-bold px-2 py-1">FECHA DE APLICACIÓN</td><td className="border border-slate-700 px-2 py-1">{fmtDateCl(pautaState.fechaPautaDocente)}</td></tr>
          </tbody>
        </table>

        <table className="w-full border-collapse border border-slate-700 text-[10px]">
          <tbody>
            <tr>
              <th colSpan={5} className="border border-slate-700 bg-[#E7F7E1] text-[#0F4761] text-left px-2 py-1 font-bold">
                Escala de logro para indicadores
              </th>
            </tr>
            <tr className="bg-[#E7F7E1]">
              <td colSpan={5} className="border border-slate-700 px-2 py-1">
                <div className="grid grid-cols-4 gap-2 text-[9.5px]">
                  <div><strong>1.- En inicio:</strong> aún no cumple de forma independiente.</div>
                  <div><strong>2.- En desarrollo:</strong> cumple en algunas ocasiones.</div>
                  <div><strong>3.- Logrado:</strong> cumple de manera constante y autónoma.</div>
                  <div><strong>N/O:</strong> No Observado.</div>
                </div>
              </td>
            </tr>
            <tr className="bg-[#E7F7E1] text-[#0F4761] font-bold">
              <th className="border border-slate-700 text-left px-2 py-1">Antecedentes pedagógicos</th>
              <th className="border border-slate-700 w-9 text-center">1</th>
              <th className="border border-slate-700 w-9 text-center">2</th>
              <th className="border border-slate-700 w-9 text-center">3</th>
              <th className="border border-slate-700 w-9 text-center">N/O</th>
            </tr>
            {(catalogos?.pautaPedagogica || []).map((ind, idx) => {
              const v = pautaState.pedagogica[ind.id] || '';
              return (
                <tr key={ind.id}>
                  <td className="border border-slate-700 px-2 py-1">{idx + 1}. {ind.texto}</td>
                  {['1', '2', '3', 'NO'].map((code) => (
                    <td key={code} className="border border-slate-700 text-center font-bold">
                      {v === code ? 'X' : ''}
                    </td>
                  ))}
                </tr>
              );
            })}
            <tr className="bg-[#E7F7E1] text-[#0F4761] font-bold">
              <th className="border border-slate-700 text-left px-2 py-1">Antecedentes sociales y comunicativos</th>
              <th className="border border-slate-700 w-9 text-center">1</th>
              <th className="border border-slate-700 w-9 text-center">2</th>
              <th className="border border-slate-700 w-9 text-center">3</th>
              <th className="border border-slate-700 w-9 text-center">N/O</th>
            </tr>
            {(catalogos?.pautaSocial || []).map((ind, idx) => {
              const v = pautaState.social[ind.id] || '';
              return (
                <tr key={ind.id}>
                  <td className="border border-slate-700 px-2 py-1">{idx + 1}. {ind.texto}</td>
                  {['1', '2', '3', 'NO'].map((code) => (
                    <td key={code} className="border border-slate-700 text-center font-bold">
                      {v === code ? 'X' : ''}
                    </td>
                  ))}
                </tr>
              );
            })}
            <tr>
              <th colSpan={5} className="border border-slate-700 bg-[#E7F7E1] text-[#0F4761] text-left px-2 py-1 font-bold">
                OBSERVACIONES DEL DOCENTE DE AULA
              </th>
            </tr>
            <tr>
              <td colSpan={5} className="border border-slate-700 px-2 py-1.5 whitespace-pre-wrap">
                {pautaState.observacionesDocente || 'Sin observaciones adicionales.'}
              </td>
            </tr>
          </tbody>
        </table>

        <table className="w-full border-collapse border border-slate-700 text-[11px] avoid-break">
          <tbody>
            <tr>
              <th colSpan={2} className="border border-slate-700 bg-[#E7F7E1] text-[#0F4761] text-left px-2 py-1 font-bold">
                IDENTIFICACIÓN DEL DOCENTE DE AULA REGULAR QUE EMITE EL INFORME
              </th>
            </tr>
            <tr><td className="border border-slate-700 font-bold px-2 py-1 w-[35%]">Nombre completo</td><td className="border border-slate-700 px-2 py-1">{docAula?.nombreIdentidad || '—'}</td></tr>
            <tr><td className="border border-slate-700 font-bold px-2 py-1">RUT</td><td className="border border-slate-700 px-2 py-1">{docAula?.rut || '—'}</td></tr>
            <tr><td className="border border-slate-700 font-bold px-2 py-1">Profesión</td><td className="border border-slate-700 px-2 py-1">{docAula?.profesionTitulo || 'Docente de Aula Regular'}</td></tr>
            <tr>
              <td className="border border-slate-700 font-bold px-2 py-2">Firma</td>
              <td className="border border-slate-700 px-2 py-2 text-center">
                {docAula?.firmaDataUrl ? (
                  <img src={docAula.firmaDataUrl} alt="Firma docente" className="h-12 mx-auto object-contain mb-1" />
                ) : (
                  <div className="h-10" />
                )}
                <p className="text-[10px] font-semibold">{docAula?.nombreIdentidad || '____________________________'}</p>
              </td>
            </tr>
          </tbody>
        </table>
      </div>

      <p className="text-center italic text-[10px] text-slate-500 pt-2">
        Puede utilizarse el formato ministerial o uno propio que respete su estructura y contenido reflejando las necesidades y evidencias de evaluación de cada estudiante.
      </p>

      {/* QR AL PIE DEL DOCUMENTO */}
      <QrFooterPrint codigo={codigo} detalle={`Establecimiento: ${exp.establecimiento.codigo} — ${exp.establecimiento.nombre}`} />
    </div>
  );
};
