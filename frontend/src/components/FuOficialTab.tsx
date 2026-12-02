import React, { useEffect, useState } from 'react';
import { Download, Printer, Save, CheckCircle2, FileCheck2 } from 'lucide-react';
import { api, downloadSecureFile } from '../api';
import { QrFooterPrint } from './QrFooterPrint';
import { calcEdadCl, fmtDateCl, FuCatalogoItem, FuCellDef, FuOficialSchema } from '../types';

export interface FuExpedienteData {
  id: number;
  anioEscolar: number;
  cursoNivel: string;
  codigoDiagnostico: string;
  fechaEmisionDiagnostico?: string | null;
  estudiante: {
    rutOipe: string;
    nombreIdentidad: string;
    fechaNacimiento: string;
  };
  establecimiento: {
    codigo: string;
    rbd?: string | null;
    nombre: string;
    director?: string | null;
  };
  equipoAsignado: {
    usuarioId: number;
    rolEnCaso: string;
    usuario: {
      id: number;
      rut?: string;
      nombreIdentidad: string;
      especialidad: string;
      profesionTitulo?: string | null;
      numeroRegistroMineduc?: string | null;
      email?: string | null;
      telefono?: string | null;
      firmaDataUrl?: string | null;
    };
  }[];
  informePsicopedagogico?: {
    especialista?: {
      rut?: string;
      nombreIdentidad?: string;
      profesionTitulo?: string | null;
      numeroRegistroMineduc?: string | null;
      email?: string | null;
      telefono?: string | null;
      firmaDataUrl?: string | null;
    } | null;
  };
  formularioReevaluacion?: {
    codigoVerificacion: string;
    tipoFormulario: string;
    estado: string;
    decisionFinal: string;
  };
}

interface FuOficialTabProps {
  expedienteId: string;
  exp: FuExpedienteData;
  onReload: () => Promise<void> | void;
  showToast: (msg: string) => void;
}

export const FuOficialTab: React.FC<FuOficialTabProps> = ({ expedienteId, exp, onReload, showToast }) => {
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [tipoActivo, setTipoActivo] = useState<string>(
    exp.formularioReevaluacion?.tipoFormulario || exp.codigoDiagnostico
  );
  const [catalogoFus, setCatalogoFus] = useState<FuCatalogoItem[]>([]);
  const [esquema, setEsquema] = useState<FuOficialSchema | null>(null);
  const [values, setValues] = useState<Record<string, string>>({});
  const [checkboxes, setCheckboxes] = useState<Record<string, boolean>>({});
  const [decisionFinal, setDecisionFinal] = useState<string>(
    exp.formularioReevaluacion?.decisionFinal || 'PENDIENTE'
  );
  const [estadoFu, setEstadoFu] = useState<string>('BORRADOR');
  const [establecerPrincipal, setEstablecerPrincipal] = useState<boolean>(false);
  const [codigoVerif, setCodigoVerif] = useState<string>(
    exp.formularioReevaluacion?.codigoVerificacion || `FUR-${exp.id}`
  );

  const resolveAutoFill = (autoFillKey?: string): string => {
    if (!autoFillKey) return '';
    const esp = exp.informePsicopedagogico?.especialista || exp.equipoAsignado?.[0]?.usuario;
    switch (autoFillKey) {
      case 'estudiante.nombre':
        return exp.estudiante.nombreIdentidad || '';
      case 'estudiante.fechaNacimiento':
        return fmtDateCl(exp.estudiante.fechaNacimiento);
      case 'estudiante.edad':
        return calcEdadCl(exp.estudiante.fechaNacimiento);
      case 'estudiante.rut':
        return exp.estudiante.rutOipe || '';
      case 'estudiante.cursoActual':
        return exp.cursoNivel || '';
      case 'establecimiento.nombre':
        return exp.establecimiento.nombre || '';
      case 'establecimiento.director':
        return exp.establecimiento.director || '';
      case 'establecimiento.rbd':
        return exp.establecimiento.rbd || exp.establecimiento.codigo || '';
      case 'expediente.anioEscolar':
        return String(exp.anioEscolar || '');
      case 'expediente.anioCorto':
        return String(exp.anioEscolar || '').slice(-2);
      case 'expediente.fechaEmisionDiagnostico':
        return exp.fechaEmisionDiagnostico ? fmtDateCl(exp.fechaEmisionDiagnostico) : '';
      case 'profesional.nombre':
        return esp?.nombreIdentidad || '';
      case 'profesional.rut':
        return esp?.rut || '';
      case 'profesional.profesion':
        return esp?.profesionTitulo || '';
      case 'profesional.cargo':
        return exp.equipoAsignado?.[0]?.rolEnCaso?.replace(/_/g, ' ') || 'Profesional PIE';
      case 'profesional.telefono':
        return esp?.telefono || '';
      case 'profesional.email':
        return esp?.email || '';
      case 'profesional.firma':
        return esp?.nombreIdentidad || '';
      case 'fechaHoy':
        return new Date().toLocaleDateString('es-CL');
      default: {
        const m = autoFillKey.match(/^equipo\.row(\d+)\.(nombre|especialidad|contacto|registro)$/);
        if (m) {
          const eq = exp.equipoAsignado?.[Number(m[1])];
          if (!eq) return '';
          const u = eq.usuario;
          if (m[2] === 'nombre') return u.nombreIdentidad;
          if (m[2] === 'especialidad') return [u.profesionTitulo || u.especialidad?.replace(/_/g, ' '), eq.rolEnCaso?.replace(/_/g, ' ')].filter(Boolean).join(' — ');
          if (m[2] === 'contacto') return [u.telefono, u.email].filter(Boolean).join(' / ');
          if (m[2] === 'registro') return u.numeroRegistroMineduc || '';
        }
        return '';
      }
    }
  };

  const fetchSchema = async (tipo?: string) => {
    setLoading(true);
    try {
      const res = await api.get(`/documentos/${expedienteId}/fu-reevaluacion/esquema`, {
        params: tipo ? { tipo } : {},
      });
      const data = res.data;
      setTipoActivo(data.tipoActivo);
      setEsquema(data.esquemaOficial);
      setCatalogoFus(data.catalogoFus || []);
      setValues(data.datosActivo?.values || {});
      setCheckboxes(data.datosActivo?.checkboxes || {});
      setDecisionFinal(data.datosActivo?.decisionFinal || data.formulario?.decisionFinal || 'PENDIENTE');
      setEstadoFu(data.datosActivo?.estado || 'BORRADOR');
      setCodigoVerif(data.formulario?.codigoVerificacion || `FUR-${exp.id}`);
      setEstablecerPrincipal(data.tipoActivo === data.formulario?.tipoFormulario);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchSchema();
  }, [expedienteId]);

  const handleSelectFu = async (codigo: string) => {
    await fetchSchema(codigo);
  };

  const setFieldValue = (key: string, val: string) => {
    setValues((prev) => ({ ...prev, [key]: val }));
  };

  const toggleCheckbox = (key: string, current: boolean) => {
    setCheckboxes((prev) => ({ ...prev, [key]: !current }));
  };

  const handleSave = async (nextEstado: 'BORRADOR' | 'COMPLETADO') => {
    if (!esquema) return;
    setSaving(true);
    try {
      const snapshotValues = { ...values };
      const snapshotChecks = { ...checkboxes };
      for (const tbl of esquema.tables) {
        for (const row of tbl.rows) {
          for (const cell of row) {
            for (const line of cell.lines) {
              for (const tok of line) {
                if ((tok.t === 'in' || tok.t === 'firma') && (snapshotValues[tok.k] === undefined || snapshotValues[tok.k] === '')) {
                  const auto = resolveAutoFill(tok.autoFill);
                  if (auto) snapshotValues[tok.k] = auto;
                }
                if (tok.t === 'cb' && snapshotChecks[tok.k] === undefined && tok.defaultChecked) {
                  snapshotChecks[tok.k] = true;
                }
              }
            }
          }
        }
      }

      await api.put(`/documentos/${expedienteId}/fu-reevaluacion/oficial`, {
        tipoFormulario: tipoActivo,
        values: snapshotValues,
        checkboxes: snapshotChecks,
        estado: nextEstado,
        decisionFinal,
        establecerComoPrincipal: establecerPrincipal,
      });
      setEstadoFu(nextEstado);
      setValues(snapshotValues);
      setCheckboxes(snapshotChecks);
      showToast(
        nextEstado === 'COMPLETADO'
          ? `Formulario Único ${tipoActivo} completado y guardado.`
          : `Borrador de Formulario Único ${tipoActivo} guardado.`
      );
      await fetchSchema(tipoActivo);
      await onReload();
    } finally {
      setSaving(false);
    }
  };

  const espFirmaUrl =
    exp.informePsicopedagogico?.especialista?.firmaDataUrl ||
    exp.equipoAsignado?.[0]?.usuario?.firmaDataUrl ||
    null;

  const getTokenVal = (key: string, autoFill?: string): string => {
    if (values[key] !== undefined && values[key] !== '') {
      return values[key];
    }
    return resolveAutoFill(autoFill);
  };

  const renderCellContent = (cell: FuCellDef) => {
    const isDark = cell.fill === '4C94D8' || cell.fill === '9BBB59' || cell.fill === '92D050';
    const cbChecked = (cbKey: string, def?: boolean) =>
      checkboxes[cbKey] !== undefined ? checkboxes[cbKey] : Boolean(def);

    if (!cell.lines || cell.lines.length === 0) {
      return <div className="min-h-[12px]" />;
    }

    return (
      <div className={`space-y-1 ${isDark ? 'text-white' : 'text-slate-900'}`}>
        {cell.lines.map((line, li) => {
          // Single signature token
          if (line.length === 1 && line[0].t === 'firma') {
            const tok = line[0];
            const val = getTokenVal(tok.k, tok.autoFill);
            return (
              <div key={li} className="text-center py-0.5">
                {espFirmaUrl ? (
                  <img src={espFirmaUrl} alt="Firma profesional" className="h-9 mx-auto object-contain mb-0.5" />
                ) : (
                  <div className="h-4" />
                )}
                <input
                  type="text"
                  value={val}
                  onChange={(e) => setFieldValue(tok.k, e.target.value)}
                  placeholder="Nombre / Firma"
                  className="print:hidden w-full text-center text-[10px] bg-blue-50/40 border border-dashed border-slate-300 rounded px-1 py-0.5"
                />
                <span className="hidden print:block text-[9.5px] font-semibold">{val || '________________'}</span>
              </div>
            );
          }

          // Single full-width input/textarea on its own line
          if (line.length === 1 && line[0].t === 'in' && !line[0].inline) {
            const tok = line[0];
            const val = getTokenVal(tok.k, tok.autoFill);
            if (tok.multiline) {
              return (
                <div key={li}>
                  <textarea
                    rows={2}
                    value={val}
                    placeholder={tok.hint || 'Escribir aquí...'}
                    onChange={(e) => setFieldValue(tok.k, e.target.value)}
                    className="print:hidden w-full text-[10.5px] text-slate-900 bg-blue-50/25 hover:bg-blue-50/50 focus:bg-white border border-slate-200 focus:border-blue-500 rounded px-1.5 py-1 resize-y leading-snug"
                  />
                  <div className="hidden print:block whitespace-pre-wrap min-h-[14px] text-[10px]">
                    {val}
                  </div>
                </div>
              );
            }
            return (
              <div key={li}>
                <input
                  type="text"
                  value={val}
                  placeholder={tok.hint || ''}
                  onChange={(e) => setFieldValue(tok.k, e.target.value)}
                  className="print:hidden w-full text-[10.5px] text-slate-900 bg-blue-50/25 hover:bg-blue-50/50 focus:bg-white border border-slate-200 focus:border-blue-500 rounded px-1.5 py-0.5 font-medium"
                />
                <div className="hidden print:block text-[10px] min-h-[14px]">{val}</div>
              </div>
            );
          }

          // Inline flow preserving exact document order of text, checkboxes, and inline inputs!
          return (
            <div key={li} className="leading-relaxed break-words">
              {line.map((tok, ti) => {
                if (tok.t === 'text') {
                  return (
                    <span
                      key={ti}
                      className={`${cell.bold ? 'font-bold' : ''} ${isDark ? 'text-white text-[11px]' : 'text-slate-900'} whitespace-pre-wrap`}
                    >
                      {tok.v}
                    </span>
                  );
                }
                if (tok.t === 'cb') {
                  const chk = cbChecked(tok.k, tok.defaultChecked);
                  return (
                    <span key={ti} className="inline-flex items-center align-middle mx-0.5">
                      <span className="hidden print:inline font-bold text-[11px]">{chk ? '☑' : '☐'}</span>
                      <input
                        type="checkbox"
                        checked={chk}
                        onChange={() => toggleCheckbox(tok.k, chk)}
                        className="print:hidden cursor-pointer accent-slate-800 w-3.5 h-3.5 align-middle"
                      />
                    </span>
                  );
                }
                if (tok.t === 'in') {
                  const val = getTokenVal(tok.k, tok.autoFill);
                  const wClass = tok.autoFill === 'expediente.anioCorto' ? 'w-10 text-center' : 'w-32 sm:w-40';
                  return (
                    <span key={ti} className="inline-block align-middle mx-0.5">
                      <input
                        type="text"
                        value={val}
                        placeholder={tok.hint || ''}
                        onChange={(e) => setFieldValue(tok.k, e.target.value)}
                        className={`print:hidden ${wClass} text-[10px] text-slate-900 bg-white/90 border border-slate-300 focus:border-blue-500 rounded px-1.5 py-0.5 font-semibold`}
                      />
                      <span className="hidden print:inline font-semibold underline decoration-dotted">
                        {val || '________'}
                      </span>
                    </span>
                  );
                }
                return null;
              })}
            </div>
          );
        })}
      </div>
    );
  };

  if (loading && !esquema) {
    return (
      <div className="bg-white rounded-xl border border-slate-200 p-8 text-center text-sm text-slate-500">
        Cargando Formulario Único Oficial MINEDUC...
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {/* Selector Flexible de los 11 Formularios Únicos y Barra de Acciones (.no-print) */}
      <div className="no-print bg-white rounded-xl border border-slate-200 p-5 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="space-y-1 flex-1 min-w-[260px]">
            <label className="block text-xs font-bold uppercase tracking-wide text-slate-600">
              Seleccionar Formulario Único de Reevaluación Oficial MINEDUC (11 disponibles)
            </label>
            <div className="flex flex-wrap items-center gap-2">
              <select
                value={tipoActivo}
                onChange={(e) => handleSelectFu(e.target.value)}
                className="border border-slate-300 rounded-lg px-3 py-2 text-sm font-semibold bg-white text-slate-900 min-w-[320px] max-w-full cursor-pointer"
              >
                {catalogoFus.map((item) => (
                  <option key={item.codigo} value={item.codigo}>
                    [{item.tipoNee}] {item.nombreCorto}
                    {item.esDiagnosticoExpediente ? ' ★ Diagnóstico del Expediente' : ''}
                    {item.tieneDatos ? ' ✓ Con datos' : ''}
                  </option>
                ))}
              </select>
              {tipoActivo === exp.codigoDiagnostico && (
                <span className="px-2.5 py-1 rounded-full bg-emerald-100 text-emerald-800 text-xs font-bold">
                  Corresponde al diagnóstico del expediente
                </span>
              )}
              <span className={`px-2.5 py-1 rounded-full text-xs font-bold ${estadoFu === 'COMPLETADO' ? 'bg-blue-100 text-blue-800' : 'bg-amber-100 text-amber-800'}`}>
                Estado: {estadoFu}
              </span>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              disabled={saving}
              onClick={() => handleSave('BORRADOR')}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg border border-slate-300 bg-white hover:bg-slate-50 text-slate-800 text-xs font-semibold cursor-pointer disabled:opacity-50"
            >
              <Save className="w-3.5 h-3.5" /> Guardar Borrador
            </button>
            <button
              type="button"
              disabled={saving}
              onClick={() => handleSave('COMPLETADO')}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold cursor-pointer disabled:opacity-50"
            >
              <CheckCircle2 className="w-3.5 h-3.5" /> Completar FU
            </button>
            <button
              type="button"
              onClick={() => window.print()}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-[#016098] hover:bg-[#014b78] text-white text-xs font-bold cursor-pointer"
            >
              <Printer className="w-3.5 h-3.5" /> Imprimir Formato Oficial
            </button>
            <button
              type="button"
              onClick={() =>
                downloadSecureFile(
                  `/documentos/${expedienteId}/export/fu-reevaluacion/docx?tipoFu=${encodeURIComponent(tipoActivo)}`,
                  `FU_Reevaluacion_${tipoActivo}_${expedienteId}.docx`
                )
              }
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg border border-blue-300 text-blue-800 text-xs font-semibold hover:bg-blue-50 cursor-pointer"
            >
              <Download className="w-3.5 h-3.5" /> .DOCX
            </button>
            <button
              type="button"
              onClick={() =>
                downloadSecureFile(
                  `/documentos/${expedienteId}/export/fu-reevaluacion/pdf?tipoFu=${encodeURIComponent(tipoActivo)}`,
                  `FU_Reevaluacion_${tipoActivo}_${expedienteId}.pdf`
                )
              }
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg border border-red-300 text-red-800 text-xs font-semibold hover:bg-red-50 cursor-pointer"
            >
              <Download className="w-3.5 h-3.5" /> .PDF con QR
            </button>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-4 pt-3 border-t border-slate-100 text-xs">
          <div className="flex flex-wrap items-center gap-3">
            <FileCheck2 className="w-4 h-4 text-indigo-700" />
            <span className="font-bold text-slate-800">Decisión Final de Reevaluación PIE:</span>
            <select
              value={decisionFinal}
              onChange={(e) => setDecisionFinal(e.target.value)}
              className="border border-slate-300 rounded-lg px-2.5 py-1.5 bg-white font-semibold"
            >
              <option value="PENDIENTE">Pendiente de resolución</option>
              <option value="CONTINUA_PIE">Continúa en PIE próximo período</option>
              <option value="EGRESA_PIE">Egresa del PIE (Objetivos logrados)</option>
              <option value="CAMBIO_DIAGNOSTICO">Continúa con cambio de diagnóstico</option>
            </select>
          </div>
          <label className="inline-flex items-center gap-2 cursor-pointer font-medium text-slate-700">
            <input
              type="checkbox"
              checked={establecerPrincipal}
              onChange={(e) => setEstablecerPrincipal(e.target.checked)}
              className="rounded cursor-pointer"
            />
            Usar este formulario ({tipoActivo}) como formulario principal del expediente
          </label>
        </div>
      </div>

      {/* DOCUMENTO OFICIAL MINEDUC (EXACTO EN PANTALLA E IMPRESIÓN CON COLGROUP + COLSPAN) */}
      {esquema && (
        <div className="official-sheet bg-white border border-slate-300 rounded-xl p-5 md:p-7 text-[10.5px] leading-snug text-slate-900 shadow-xs space-y-3 overflow-x-auto">
          <div
            className="flex items-center justify-between gap-4 pb-2.5 border-b-2"
            style={{ borderColor: esquema.palette.primary }}
          >
            <img src="/logos/mineduc_fu.png" alt="MINEDUC Gobierno de Chile" className="h-14 w-auto object-contain" />
            <div className="text-right">
              <p className="text-[10.5px] italic text-slate-600">{esquema.subtituloNormativo}</p>
              <h2
                className="text-sm md:text-base font-extrabold uppercase tracking-tight"
                style={{ color: esquema.palette.primary }}
              >
                {esquema.tituloOficial}
              </h2>
              <p className="text-[10px] text-slate-500">
                {exp.establecimiento.nombre} (RBD {exp.establecimiento.rbd || exp.establecimiento.codigo})
              </p>
            </div>
          </div>

          {esquema.intro.map((line, i) => (
            <p key={i} className="italic text-[10px] text-slate-700">
              {line}
            </p>
          ))}

          {esquema.tables.map((tbl) => (
            <table key={tbl.tableIndex} className="w-full border-collapse border border-slate-700 text-[10px] table-fixed">
              <colgroup>
                {tbl.gridWidthsPct.map((w, gi) => (
                  <col key={gi} style={{ width: `${w}%` }} />
                ))}
              </colgroup>
              <tbody>
                {tbl.rows.map((row, ri) => (
                  <tr key={ri}>
                    {row.map((cell) => {
                      if (cell.vMerge === 'continue') return null;
                      return (
                        <td
                          key={cell.id}
                          colSpan={cell.colSpan > 1 ? cell.colSpan : undefined}
                          rowSpan={cell.rowSpan > 1 ? cell.rowSpan : undefined}
                          style={{
                            backgroundColor: cell.fill ? `#${cell.fill}` : undefined,
                          }}
                          className={`border border-slate-700 px-1.5 py-1 align-top ${
                            cell.align === 'center' ? 'text-center' : cell.align === 'right' ? 'text-right' : 'text-left'
                          }`}
                        >
                          {renderCellContent(cell)}
                        </td>
                      );
                    })}
                  </tr>
                ))}
              </tbody>
            </table>
          ))}

          <p className="text-center font-bold text-[9.5px] uppercase text-slate-600 pt-2">
            {esquema.footerLegal}
          </p>

          <QrFooterPrint
            codigo={codigoVerif}
            detalle={`Formulario Único Oficial (${tipoActivo}) — ${exp.estudiante.nombreIdentidad}`}
          />
        </div>
      )}
    </div>
  );
};
