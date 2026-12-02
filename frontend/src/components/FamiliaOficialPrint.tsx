import React from 'react';
import { QrFooterPrint } from './QrFooterPrint';
import { calcEdadCl, fmtDateCl } from '../types';

export interface OficialFamiliaProps {
  exp: {
    id: number;
    anioEscolar: number;
    cursoNivel: string;
    diagnosticoSinSiglas: string;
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
    };
    informePsicopedagogico?: {
      especialista?: {
        nombreIdentidad?: string;
        rut?: string;
        profesionTitulo?: string | null;
        telefono?: string | null;
        email?: string | null;
        firmaDataUrl?: string | null;
      } | null;
    };
    informeFamilia?: {
      codigoVerificacion?: string;
      profesionalEntrega?: {
        nombreIdentidad?: string;
        nombreSocial?: string | null;
        rut?: string;
        profesionTitulo?: string | null;
        telefono?: string | null;
        email?: string | null;
        firmaDataUrl?: string | null;
      } | null;
    };
  };
  famState: {
    motivo: string;
    fechaEntrega: string;
    fechaInformePsico: string;
    instrumentosAplicados: string;
    diagnosticoSinSiglas: string;
    receptor: {
      nombreIdentidad: string;
      nombreSocial: string;
      rutPasaporte: string;
      telefono: string;
      email: string;
      relacion: string;
      esApoderadoTitular: boolean;
      esSuplentePoderSimple: boolean;
      enPresenciaDe: string;
    };
    ambitoPedagogico: { fortalezas: string; necesidadesApoyo: string };
    ambitoSocial: { fortalezas: string; necesidadesApoyo: string };
    trabajoColaborativo: string;
    apoyosHogar: string;
    acuerdosCompromisos: string;
    fechasEvaluacion: string[];
  };
}

export const FamiliaOficialPrint: React.FC<OficialFamiliaProps> = ({ exp, famState }) => {
  const codigo = exp.informeFamilia?.codigoVerificacion || `FAM-${exp.id}`;
  const prof = exp.informeFamilia?.profesionalEntrega || exp.informePsicopedagogico?.especialista;
  const fechasValidas = famState.fechasEvaluacion.filter((f) => f && f.trim() !== '');

  return (
    <div className="official-sheet bg-white border border-slate-300 rounded-xl p-6 md:p-8 text-[11px] leading-snug text-slate-900 shadow-xs space-y-3.5">
      {/* Encabezado Oficial MINEDUC */}
      <div className="flex items-center justify-between gap-4 border-b-2 border-[#C2410C] pb-3">
        <img src="/logos/mineduc_2026.jpg" alt="MINEDUC" className="h-16 w-auto object-contain" />
        <div className="text-right text-[#7C2D12]">
          <p className="text-[11px] font-bold">PROCESO DE EVALUACIÓN Y DIAGNÓSTICO APOYOS EDUCACIÓN ESPECIAL</p>
          <h2 className="text-lg font-extrabold tracking-tight">INFORME PARA LA FAMILIA</h2>
          <p className="text-[10.5px] italic text-slate-600">Decreto Supremo N° 170/2010 — Modalidad de Educación Especial</p>
        </div>
      </div>

      <p className="italic text-[11px] text-slate-800">
        Según el Decreto Nº 170/2010, y reconociendo el rol fundamental de la familia en el proceso educativo, se entregan los resultados de la evaluación de su pupilo/a.
      </p>

      {/* Identificación del estudiante */}
      <table className="w-full border-collapse border border-slate-700 text-[11px]">
        <thead>
          <tr>
            <th colSpan={2} className="border border-slate-700 bg-[#F7CAAC] text-[#7C2D12] text-left px-2 py-1 font-bold">
              IDENTIFICACIÓN DEL ESTUDIANTE
            </th>
          </tr>
        </thead>
        <tbody>
          {[
            ['Nombre de identidad', exp.estudiante.nombreIdentidad],
            ['RUT / IPE', exp.estudiante.rutOipe],
            ['Nombre social', exp.estudiante.nombreSocial || '—'],
            ['Fecha nacimiento', fmtDateCl(exp.estudiante.fechaNacimiento)],
            ['Edad', calcEdadCl(exp.estudiante.fechaNacimiento)],
            ['Curso / Nivel', exp.cursoNivel],
            ['Establecimiento', `${exp.establecimiento.nombre} (RBD: ${exp.establecimiento.rbd || exp.establecimiento.codigo})`],
          ].map(([k, v]) => (
            <tr key={k}>
              <td className="border border-slate-700 bg-[#FDE9D9] font-bold px-2 py-1 w-[38%]">{k}</td>
              <td className="border border-slate-700 px-2 py-1">{v}</td>
            </tr>
          ))}
        </tbody>
      </table>

      {/* Identificación profesional entrega */}
      <table className="w-full border-collapse border border-slate-700 text-[11px]">
        <thead>
          <tr>
            <th colSpan={2} className="border border-slate-700 bg-[#F7CAAC] text-[#7C2D12] text-left px-2 py-1 font-bold">
              IDENTIFICACIÓN DEL O LA PROFESIONAL DEL ESTABLECIMIENTO EDUCACIONAL QUE ENTREGA LA INFORMACIÓN
            </th>
          </tr>
        </thead>
        <tbody>
          {[
            ['Nombre de identidad', prof?.nombreIdentidad || '—'],
            ['Rut', prof?.rut || '—'],
            ['Nombre social', (prof as { nombreSocial?: string | null })?.nombreSocial || '—'],
            ['Rol/cargo', prof?.profesionTitulo || 'Profesional PIE'],
            ['Teléfono', prof?.telefono || '—'],
            ['E-mail de contacto', prof?.email || '—'],
            ['Fecha entrega del informe', fmtDateCl(famState.fechaEntrega)],
          ].map(([k, v]) => (
            <tr key={k}>
              <td className="border border-slate-700 bg-[#FDE9D9] font-bold px-2 py-1 w-[38%]">{k}</td>
              <td className="border border-slate-700 px-2 py-1">{v}</td>
            </tr>
          ))}
        </tbody>
      </table>

      {/* Persona que recibe */}
      <table className="w-full border-collapse border border-slate-700 text-[11px]">
        <thead>
          <tr>
            <th colSpan={2} className="border border-slate-700 bg-[#F7CAAC] text-[#7C2D12] text-left px-2 py-1 font-bold">
              IDENTIFICACIÓN DE LA PERSONA QUE RECIBE LA INFORMACIÓN
            </th>
          </tr>
        </thead>
        <tbody>
          {[
            ['Nombre de identidad', famState.receptor.nombreIdentidad || '—'],
            ['Rut / Pasaporte', famState.receptor.rutPasaporte || '—'],
            ['Nombre social', famState.receptor.nombreSocial || '—'],
            ['Teléfono', famState.receptor.telefono || '—'],
            ['E-mail de contacto', famState.receptor.email || '—'],
            ['Relación con el/la estudiante (madre, padre, abuelo/a, tutor/a)', famState.receptor.relacion || 'Apoderado/a'],
          ].map(([k, v]) => (
            <tr key={k}>
              <td className="border border-slate-700 bg-[#FDE9D9] font-bold px-2 py-1 w-[38%]">{k}</td>
              <td className="border border-slate-700 px-2 py-1">{v}</td>
            </tr>
          ))}
          <tr className="bg-orange-50/60">
            <td colSpan={2} className="border border-slate-700 px-2 py-1.5 font-semibold">
              <span>{famState.receptor.esApoderadoTitular ? '☑' : '☐'} Apoderado/a titular</span>
              <span className="ml-5">{!famState.receptor.esApoderadoTitular || famState.receptor.esSuplentePoderSimple ? '☑' : '☐'} Apoderado/a suplente</span>
              <span className="ml-5">{famState.receptor.esSuplentePoderSimple ? '☑' : '☐'} Apoderado suplente presenta Poder Simple</span>
              {famState.receptor.enPresenciaDe && (
                <span className="block mt-1 font-normal">En presencia de: <strong>{famState.receptor.enPresenciaDe}</strong></span>
              )}
            </td>
          </tr>
        </tbody>
      </table>

      {/* Resultados de la evaluación */}
      <table className="w-full border-collapse border border-slate-700 text-[11px]">
        <tbody>
          <tr>
            <th colSpan={2} className="border border-slate-700 bg-[#F7CAAC] text-[#7C2D12] text-left px-2 py-1 font-bold">
              RESULTADOS DE LA EVALUACIÓN
            </th>
          </tr>
          <tr className="bg-[#FDE9D9]">
            <td colSpan={2} className="border border-slate-700 px-2 py-1.5 font-bold">
              MOTIVO DE LA EVALUACIÓN:&nbsp;&nbsp;&nbsp;
              {famState.motivo === 'INGRESO' ? '☑' : '☐'} Evaluación de Ingreso&nbsp;&nbsp;&nbsp;&nbsp;
              {famState.motivo !== 'INGRESO' ? '☑' : '☐'} Reevaluación Diagnostica Integral
            </td>
          </tr>
          <tr>
            <td className="border border-slate-700 px-2 py-1.5 w-[70%]">
              <p className="font-bold text-[#7C2D12]">INSTRUMENTOS APLICADOS (nombre de test, pautas, entre otros)</p>
              <p className="whitespace-pre-wrap mt-0.5">{famState.instrumentosAplicados || '—'}</p>
            </td>
            <td className="border border-slate-700 px-2 py-1.5">
              <p className="font-bold text-[#7C2D12]">Fecha de evaluación (fecha Informe psicopedagógico)</p>
              <p className="mt-0.5">{fmtDateCl(famState.fechaInformePsico)}</p>
            </td>
          </tr>
          <tr className="bg-[#FDE9D9]">
            <td colSpan={2} className="border border-slate-700 px-2 py-1.5">
              <p className="font-bold text-[#7C2D12]">DIAGNÓSTICO ASOCIADO A NEE POR EL QUE RECIBE SUBVENCIÓN (no utilice siglas)</p>
              <p className="font-extrabold text-xs mt-0.5">{famState.diagnosticoSinSiglas || exp.diagnosticoSinSiglas}</p>
            </td>
          </tr>
        </tbody>
      </table>

      {/* Fortalezas y necesidades */}
      <table className="w-full border-collapse border border-slate-700 text-[11px]">
        <tbody>
          <tr>
            <th colSpan={3} className="border border-slate-700 bg-[#F7CAAC] text-[#7C2D12] text-left px-2 py-1 font-bold">
              FORTALEZAS Y NECESIDADES DE APOYO IDENTIFICADAS EN CADA ÁMBITO
            </th>
          </tr>
          <tr className="bg-[#FDE9D9] font-bold">
            <td className="border border-slate-700 px-2 py-1 w-[20%] text-center">ÁMBITO</td>
            <td className="border border-slate-700 px-2 py-1 w-[40%]">Fortalezas – Logros – Talentos – Habilidades destacadas</td>
            <td className="border border-slate-700 px-2 py-1 w-[40%]">Necesidades de Apoyo</td>
          </tr>
          <tr>
            <td className="border border-slate-700 bg-[#FDE9D9] font-bold px-2 py-1.5">ÁMBITO PEDAGÓGICO</td>
            <td className="border border-slate-700 px-2 py-1.5 whitespace-pre-wrap">{famState.ambitoPedagogico.fortalezas || '—'}</td>
            <td className="border border-slate-700 px-2 py-1.5 whitespace-pre-wrap">{famState.ambitoPedagogico.necesidadesApoyo || '—'}</td>
          </tr>
          <tr>
            <td className="border border-slate-700 bg-[#FDE9D9] font-bold px-2 py-1.5">ÁMBITO SOCIAL/AFECTIVO</td>
            <td className="border border-slate-700 px-2 py-1.5 whitespace-pre-wrap">{famState.ambitoSocial.fortalezas || '—'}</td>
            <td className="border border-slate-700 px-2 py-1.5 whitespace-pre-wrap">{famState.ambitoSocial.necesidadesApoyo || '—'}</td>
          </tr>
        </tbody>
      </table>

      {/* Cuadros de texto */}
      {[
        ['TRABAJO COLABORATIVO Y APOYOS EDUCATIVOS PARA LA INCLUSIÓN DEL NIÑO, NIÑA O ESTUDIANTE (en sala de clases, en sala de recursos, en la participación en la comunidad educativa, articulación entre profesionales y estamentos, entre otras acciones)', famState.trabajoColaborativo],
        ['DESCRIPCIÓN DE LOS APOYOS QUE EL/LA ESTUDIANTE REQUIERE RECIBIR EN EL HOGAR (autoestima, resguardo de una asistencia regular a clases, apoyo escolar en el hogar, apoyo afectivo, desarrollo de hábitos -escolares, de higiene, actitud y compromiso de participación, asistencia a controles de salud u otras atenciones en redes externas, etc.)', famState.apoyosHogar],
        ['ACUERDOS Y COMPROMISOS DE LA ESCUELA Y DE LA FAMILIA', famState.acuerdosCompromisos],
        ['FECHAS EN QUE SE EVALUARÁN LOS AVANCES Y LOGROS (solo consignar las fechas determinadas por el establecimiento)', fechasValidas.length > 0 ? fechasValidas.join('  •  ') : 'Sin fechas consignadas.'],
      ].map(([title, content]) => (
        <table key={title} className="w-full border-collapse border border-slate-700 text-[11px]">
          <tbody>
            <tr>
              <th className="border border-slate-700 bg-[#FDE9D9] text-[#7C2D12] text-left px-2 py-1 font-bold">{title}</th>
            </tr>
            <tr>
              <td className="border border-slate-700 px-2 py-1.5 whitespace-pre-wrap">{content || 'Sin registro.'}</td>
            </tr>
          </tbody>
        </table>
      ))}

      {/* Firmas */}
      <table className="w-full border-collapse border border-slate-700 text-[11px] avoid-break">
        <tbody>
          <tr className="bg-[#FDE9D9]">
            <td className="border border-slate-700 px-3 py-3 w-1/2 text-center">
              {prof?.firmaDataUrl ? (
                <img src={prof.firmaDataUrl} alt="Firma profesional" className="h-12 mx-auto object-contain mb-1" />
              ) : (
                <div className="h-10" />
              )}
              <p className="font-bold">{prof?.nombreIdentidad || '______________________________'}</p>
              <p className="text-[10px]">Firma y timbre responsable del equipo de gestión del establecimiento</p>
            </td>
            <td className="border border-slate-700 px-3 py-3 w-1/2 text-center">
              <div className="h-10" />
              <p className="font-bold">{famState.receptor.nombreIdentidad || '______________________________'}</p>
              <p className="text-[10px]">Firma familiar o representante del o la estudiante</p>
            </td>
          </tr>
        </tbody>
      </table>

      <p className="text-center italic text-[10px] text-slate-500 pt-1">
        Modalidad de Educación Especial  |  INFORME PARA LA FAMILIA  |  FORMATOS MINISTERIALES OBLIGATORIOS PARA LOS PROCESOS DE EVALUACIÓN Y REEVALUACIÓN DE INGRESO Y EGRESO
      </p>

      {/* QR AL PIE DEL DOCUMENTO */}
      <QrFooterPrint codigo={codigo} detalle={`Establecimiento: ${exp.establecimiento.codigo} — ${exp.establecimiento.nombre}`} />
    </div>
  );
};
