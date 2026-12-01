import React, { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import {
  ArrowLeft,
  CheckSquare,
  FileText,
  ClipboardCheck,
  HeartHandshake,
  Award,
  BookOpen,
  Download,
  Save,
  Sparkles,
  Upload,
  History,
  UserPlus,
  Layers,
  SlidersHorizontal,
  BarChart3,
  ShieldAlert,
  FileSpreadsheet,
} from 'lucide-react';
import { api, downloadSecureFile } from '../api';
import { useAuth } from '../context/AuthContext';
import { FuSectionDef, LABEL_ESPECIALIDAD } from '../types';
import { Fase3Tabs } from '../components/Fase3Tabs';
import { PlantillaTextoPicker } from '../components/PlantillaTextoPicker';
import { LeyTeaTab } from '../components/LeyTeaTab';
import { FudeiTab } from '../components/FudeiTab';

type TabKey = 'ficha' | 'psico' | 'pauta' | 'familia' | 'fu' | 'fudei' | 'leytea' | 'pai' | 'paci' | 'pruebas' | 'bitacora';

interface ExpedienteDetalle {
  id: number;
  anioEscolar: number;
  cursoNivel: string;
  tipoNee: 'NEET' | 'NEEP';
  codigoDiagnostico: string;
  diagnosticoSinSiglas: string;
  fechaEmisionDiagnostico?: string | null;
  estadoProceso: string;
  checklistJson: Record<string, boolean>;
  observacionesGenerales?: string | null;
  estudiante: {
    id: number;
    rutOipe: string;
    nombreIdentidad: string;
    nombreSocial?: string | null;
    fechaNacimiento: string;
    apoderadoJson?: Record<string, string>;
  };
  establecimiento: { id: number; codigo: string; nombre: string };
  equipoAsignado: {
    usuarioId: number;
    rolEnCaso: string;
    usuario: { id: number; nombreIdentidad: string; especialidad: string; rol: string };
  }[];
  informePsicopedagogico: {
    id: number;
    codigoVerificacion: string;
    motivo: string;
    motivoOtroDetalle?: string | null;
    fechaInforme?: string | null;
    estadoBloqueEspecialista: string;
    especialista?: { nombreIdentidad: string; numeroRegistroMineduc?: string | null } | null;
    instrumentosAplicados: { nombre: string; fecha?: string; resultado?: string }[];
    historiaEscolar: string;
    analisisJson: Record<string, string>;
    sintesisJson: Record<string, string>;
    conclusion: string;
    sugerenciasJson: Record<string, string>;
    estadoBloqueDocente: string;
    docenteAula?: { nombreIdentidad: string } | null;
    fechaPautaDocente?: string | null;
    pautaPedagogicaJson: Record<string, string>;
    pautaSocialJson: Record<string, string>;
    observacionesDocente: string;
  };
  informeFamilia: {
    id: number;
    codigoVerificacion: string;
    estado: string;
    motivo: string;
    fechaEntrega?: string | null;
    receptorJson: Record<string, unknown>;
    instrumentosAplicados: string;
    fechaInformePsico?: string | null;
    diagnosticoSinSiglas: string;
    ambitoPedagogicoJson: Record<string, string>;
    ambitoSocialJson: Record<string, string>;
    trabajoColaborativo: string;
    apoyosHogar: string;
    acuerdosCompromisos: string;
    fechasEvaluacionJson: string[];
  };
  formularioReevaluacion: {
    id: number;
    codigoVerificacion: string;
    tipoFormulario: string;
    estado: string;
    decisionFinal: string;
    fechaCierre?: string | null;
    seccionesJson: Record<string, { estado?: string; updatedByName?: string; updatedAt?: string; fields?: Record<string, unknown> }>;
  };
  adjuntos: {
    id: number;
    categoria: string;
    nombreOriginal: string;
    createdAt: string;
    subidoPor: { nombreIdentidad: string };
  }[];
  bitacoras: {
    id: number;
    fecha: string;
    modalidad: string;
    objetivo: string;
    observaciones: string;
    profesional: { nombreIdentidad: string; especialidad: string };
  }[];
  auditoria: {
    id: number;
    entidad: string;
    seccion?: string | null;
    resumenCambio: string;
    createdAt: string;
    usuario: { nombreIdentidad: string };
  }[];
}

export const ExpedienteDetallePage: React.FC = () => {
  const { id } = useParams();
  const { user, catalogos } = useAuth();
  const [exp, setExp] = useState<ExpedienteDetalle | null>(null);
  const [tab, setTab] = useState<TabKey>(user?.rol === 'DOCENTE_AULA' ? 'pauta' : 'ficha');
  const [loading, setLoading] = useState(true);
  const [toast, setToast] = useState('');

  // Estados editables
  const [checklist, setChecklist] = useState<Record<string, boolean>>({});
  const [psicoState, setPsicoState] = useState({
    motivo: 'REEVALUACION',
    fechaInforme: '',
    estadoBloqueEspecialista: 'BORRADOR',
    instrumentosTexto: '',
    historiaEscolar: '',
    analisis: { cognitivasComunicativas: '', socioemocionales: '', motorasAutonomia: '' },
    sintesis: { cognitivasComunicativas: '', socioemocionales: '', motorasAutonomia: '' },
    conclusion: '',
    sugerencias: { establecimiento: '', equipoAula: '', estudiante: '', familia: '', otros: '' },
  });
  const [pautaState, setPautaState] = useState({
    fechaPautaDocente: '',
    estadoBloqueDocente: 'BORRADOR',
    pedagogica: {} as Record<string, string>,
    social: {} as Record<string, string>,
    observacionesDocente: '',
  });
  const [famState, setFamState] = useState({
    estado: 'BORRADOR',
    motivo: 'REEVALUACION',
    fechaEntrega: '',
    fechaInformePsico: '',
    instrumentosAplicados: '',
    diagnosticoSinSiglas: '',
    receptor: {
      nombreIdentidad: '',
      nombreSocial: '',
      rutPasaporte: '',
      telefono: '',
      email: '',
      relacion: '',
      esApoderadoTitular: true,
      esSuplentePoderSimple: false,
      enPresenciaDe: '',
    },
    ambitoPedagogico: { fortalezas: '', necesidadesApoyo: '' },
    ambitoSocial: { fortalezas: '', necesidadesApoyo: '' },
    trabajoColaborativo: '',
    apoyosHogar: '',
    acuerdosCompromisos: '',
    fechasEvaluacion: ['', '', '', '', '', ''],
  });

  // Motor dinámico FU Reevaluación
  const [fuEsquema, setFuEsquema] = useState<{ meta: { nombreOficialSinSiglas: string; tipoNee: string; normativa: string }; secciones: FuSectionDef[] } | null>(null);
  const [fuSecciones, setFuSecciones] = useState<Record<string, Record<string, unknown>>>({});
  const [fuDecision, setFuDecision] = useState('PENDIENTE');
  const [fuEstado, setFuEstado] = useState('BORRADOR');

  // Equipo, adjuntos y bitácora
  const [profesionalesSede, setProfesionalesSede] = useState<{ id: number; nombreIdentidad: string; especialidad: string }[]>([]);
  const [selectedProfId, setSelectedProfId] = useState('');
  const [adjCategoria, setAdjCategoria] = useState('AUTORIZACION_FAMILIA');
  const [adjFile, setAdjFile] = useState<File | null>(null);
  const [bitForm, setBitForm] = useState({ modalidad: 'AULA_COMUN', objetivo: '', observaciones: '' });

  const showToast = (msg: string) => {
    setToast(msg);
    setTimeout(() => setToast(''), 3500);
  };

  const hydrateFromExp = (d: ExpedienteDetalle) => {
    setExp(d);
    setChecklist(d.checklistJson || {});

    const p = d.informePsicopedagogico;
    if (p) {
      const inst = Array.isArray(p.instrumentosAplicados)
        ? p.instrumentosAplicados.map((i) => `${i.nombre || ''}${i.resultado ? ` - ${i.resultado}` : ''}`).join('\n')
        : '';
      setPsicoState({
        motivo: p.motivo || 'REEVALUACION',
        fechaInforme: p.fechaInforme ? p.fechaInforme.slice(0, 10) : '',
        estadoBloqueEspecialista: p.estadoBloqueEspecialista || 'BORRADOR',
        instrumentosTexto: inst,
        historiaEscolar: p.historiaEscolar || '',
        analisis: {
          cognitivasComunicativas: p.analisisJson?.cognitivasComunicativas || '',
          socioemocionales: p.analisisJson?.socioemocionales || '',
          motorasAutonomia: p.analisisJson?.motorasAutonomia || '',
        },
        sintesis: {
          cognitivasComunicativas: p.sintesisJson?.cognitivasComunicativas || '',
          socioemocionales: p.sintesisJson?.socioemocionales || '',
          motorasAutonomia: p.sintesisJson?.motorasAutonomia || '',
        },
        conclusion: p.conclusion || '',
        sugerencias: {
          establecimiento: p.sugerenciasJson?.establecimiento || '',
          equipoAula: p.sugerenciasJson?.equipoAula || '',
          estudiante: p.sugerenciasJson?.estudiante || '',
          familia: p.sugerenciasJson?.familia || '',
          otros: p.sugerenciasJson?.otros || '',
        },
      });
      setPautaState({
        fechaPautaDocente: p.fechaPautaDocente ? p.fechaPautaDocente.slice(0, 10) : new Date().toISOString().slice(0, 10),
        estadoBloqueDocente: p.estadoBloqueDocente || 'BORRADOR',
        pedagogica: p.pautaPedagogicaJson || {},
        social: p.pautaSocialJson || {},
        observacionesDocente: p.observacionesDocente || '',
      });
    }

    const f = d.informeFamilia;
    if (f) {
      const rec = (f.receptorJson || {}) as Record<string, unknown>;
      const fechasRaw = Array.isArray(f.fechasEvaluacionJson) ? f.fechasEvaluacionJson : [];
      setFamState({
        estado: f.estado || 'BORRADOR',
        motivo: f.motivo || 'REEVALUACION',
        fechaEntrega: f.fechaEntrega ? f.fechaEntrega.slice(0, 10) : '',
        fechaInformePsico: f.fechaInformePsico ? f.fechaInformePsico.slice(0, 10) : '',
        instrumentosAplicados: f.instrumentosAplicados || '',
        diagnosticoSinSiglas: f.diagnosticoSinSiglas || d.diagnosticoSinSiglas,
        receptor: {
          nombreIdentidad: String(rec.nombreIdentidad || ''),
          nombreSocial: String(rec.nombreSocial || ''),
          rutPasaporte: String(rec.rutPasaporte || ''),
          telefono: String(rec.telefono || ''),
          email: String(rec.email || ''),
          relacion: String(rec.relacion || ''),
          esApoderadoTitular: Boolean(rec.esApoderadoTitular ?? true),
          esSuplentePoderSimple: Boolean(rec.esSuplentePoderSimple ?? false),
          enPresenciaDe: String(rec.enPresenciaDe || ''),
        },
        ambitoPedagogico: {
          fortalezas: f.ambitoPedagogicoJson?.fortalezas || '',
          necesidadesApoyo: f.ambitoPedagogicoJson?.necesidadesApoyo || '',
        },
        ambitoSocial: {
          fortalezas: f.ambitoSocialJson?.fortalezas || '',
          necesidadesApoyo: f.ambitoSocialJson?.necesidadesApoyo || '',
        },
        trabajoColaborativo: f.trabajoColaborativo || '',
        apoyosHogar: f.apoyosHogar || '',
        acuerdosCompromisos: f.acuerdosCompromisos || '',
        fechasEvaluacion: [0, 1, 2, 3, 4, 5].map((i) => String(fechasRaw[i] || '')),
      });
    }

    if (d.formularioReevaluacion) {
      setFuDecision(d.formularioReevaluacion.decisionFinal || 'PENDIENTE');
      setFuEstado(d.formularioReevaluacion.estado || 'BORRADOR');
      const secInit: Record<string, Record<string, unknown>> = {};
      for (const [k, v] of Object.entries(d.formularioReevaluacion.seccionesJson || {})) {
        secInit[k] = v.fields || {};
      }
      setFuSecciones(secInit);
    }
  };

  const loadAll = async () => {
    if (!id) return;
    setLoading(true);
    try {
      const [expRes, fuRes] = await Promise.all([
        api.get<ExpedienteDetalle>(`/expedientes/${id}`),
        api.get(`/documentos/${id}/fu-reevaluacion/esquema`),
      ]);
      hydrateFromExp(expRes.data);
      setFuEsquema(fuRes.data.esquema);
      const profRes = await api.get('/usuarios', { params: { establecimientoId: expRes.data.establecimiento.id } });
      setProfesionalesSede(profRes.data);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadAll();
  }, [id]);

  const saveChecklist = async (next: Record<string, boolean>) => {
    setChecklist(next);
    await api.put(`/expedientes/${id}`, { checklistJson: next });
    showToast('Checklist MINEDUC actualizado.');
  };

  const addMiembroEquipo = async () => {
    if (!selectedProfId || !exp) return;
    const prof = profesionalesSede.find((p) => p.id === Number(selectedProfId));
    if (!prof) return;
    const actuales = exp.equipoAsignado.map((e) => ({ usuarioId: e.usuarioId, rolEnCaso: e.rolEnCaso }));
    if (actuales.some((a) => a.usuarioId === prof.id)) return;
    actuales.push({ usuarioId: prof.id, rolEnCaso: prof.especialidad });
    await api.put(`/expedientes/${id}/equipo`, { miembros: actuales });
    setSelectedProfId('');
    showToast('Profesional asignado al equipo multidisciplinario.');
    loadAll();
  };

  const removeMiembroEquipo = async (usuarioId: number) => {
    if (!exp) return;
    const restantes = exp.equipoAsignado
      .filter((e) => e.usuarioId !== usuarioId)
      .map((e) => ({ usuarioId: e.usuarioId, rolEnCaso: e.rolEnCaso }));
    await api.put(`/expedientes/${id}/equipo`, { miembros: restantes });
    showToast('Profesional removido del equipo asignado.');
    loadAll();
  };

  const handleUploadAdjunto = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!adjFile) return;
    const fd = new FormData();
    fd.append('archivo', adjFile);
    fd.append('categoria', adjCategoria);
    await api.post(`/expedientes/${id}/adjuntos`, fd);
    setAdjFile(null);
    showToast('Documento adjuntado al expediente.');
    loadAll();
  };

  const savePsicoEspecialista = async (estado: string) => {
    const instrumentosArr = psicoState.instrumentosTexto
      .split('\n')
      .map((l) => l.trim())
      .filter(Boolean)
      .map((nombre) => ({ nombre }));
    await api.put(`/documentos/${id}/psicopedagogico/especialista`, {
      motivo: psicoState.motivo,
      fechaInforme: psicoState.fechaInforme || null,
      estadoBloqueEspecialista: estado,
      instrumentosAplicados: instrumentosArr,
      historiaEscolar: psicoState.historiaEscolar,
      analisisJson: psicoState.analisis,
      sintesisJson: psicoState.sintesis,
      conclusion: psicoState.conclusion,
      sugerenciasJson: psicoState.sugerencias,
    });
    showToast(`Bloque Especialista guardado (${estado}).`);
    loadAll();
  };

  const savePautaDocente = async (estado: string) => {
    await api.put(`/documentos/${id}/psicopedagogico/docente`, {
      fechaPautaDocente: pautaState.fechaPautaDocente || null,
      estadoBloqueDocente: estado,
      pautaPedagogicaJson: pautaState.pedagogica,
      pautaSocialJson: pautaState.social,
      observacionesDocente: pautaState.observacionesDocente,
    });
    showToast(`Pauta Docente de Aula guardada (${estado}).`);
    loadAll();
  };

  const prellenarFamilia = async () => {
    await api.post(`/documentos/${id}/familia/prellenar`);
    showToast('Informe para la Familia pre-llenado automáticamente desde el Informe Psicopedagógico.');
    loadAll();
  };

  const saveFamilia = async (estado: string) => {
    await api.put(`/documentos/${id}/familia`, {
      estado,
      motivo: famState.motivo,
      fechaEntrega: famState.fechaEntrega || null,
      fechaInformePsico: famState.fechaInformePsico || null,
      instrumentosAplicados: famState.instrumentosAplicados,
      diagnosticoSinSiglas: famState.diagnosticoSinSiglas,
      receptorJson: famState.receptor,
      ambitoPedagogicoJson: famState.ambitoPedagogico,
      ambitoSocialJson: famState.ambitoSocial,
      trabajoColaborativo: famState.trabajoColaborativo,
      apoyosHogar: famState.apoyosHogar,
      acuerdosCompromisos: famState.acuerdosCompromisos,
      fechasEvaluacionJson: famState.fechasEvaluacion,
    });
    showToast(`Informe para la Familia 2026 guardado (${estado}).`);
    loadAll();
  };

  const saveFuSeccion = async (sectionId: string, estadoSeccion: string) => {
    await api.put(`/documentos/${id}/fu-reevaluacion/seccion/${sectionId}`, {
      estadoSeccion,
      fields: fuSecciones[sectionId] || {},
    });
    showToast(`Sección "${sectionId}" guardada colaborativamente.`);
    loadAll();
  };

  const saveFuCierre = async (estado: string) => {
    await api.put(`/documentos/${id}/fu-reevaluacion/cierre`, {
      estado,
      decisionFinal: fuDecision,
    });
    showToast(`Cierre Formulario Único actualizado (${estado} / ${fuDecision}).`);
    loadAll();
  };

  const addBitacora = async (e: React.FormEvent) => {
    e.preventDefault();
    await api.post(`/expedientes/${id}/bitacora`, bitForm);
    setBitForm({ modalidad: 'AULA_COMUN', objetivo: '', observaciones: '' });
    showToast('Intervención registrada en bitácora.');
    loadAll();
  };

  if (loading || !exp) {
    return <div className="py-16 text-center text-slate-500 text-sm">Cargando expediente PIE...</div>;
  }

  const ctxTexto = {
    estudiante: exp.estudiante.nombreSocial || exp.estudiante.nombreIdentidad,
    curso: exp.cursoNivel,
    diagnostico: exp.diagnosticoSinSiglas,
    establecimiento: `${exp.establecimiento.codigo} ${exp.establecimiento.nombre}`,
    codigoDiagnostico: exp.codigoDiagnostico,
    expedienteId: exp.id,
  };

  const tabs: { key: TabKey; label: string; icon: React.ComponentType<{ className?: string }> }[] = [
    { key: 'ficha', label: 'Ficha & Checklist', icon: CheckSquare },
    { key: 'psico', label: 'Inf. Psicopedagógico 2026', icon: FileText },
    { key: 'pauta', label: 'Pauta Docente Aula', icon: ClipboardCheck },
    { key: 'familia', label: 'Informe Familia 2026', icon: HeartHandshake },
    { key: 'fu', label: `FU Cierre (${exp.codigoDiagnostico})`, icon: Award },
    { key: 'fudei', label: 'FUDEI MINEDUC', icon: FileSpreadsheet },
    { key: 'leytea', label: 'Ley TEA (PAEC/DEC)', icon: ShieldAlert },
    { key: 'pai', label: 'PAI (Apoyo)', icon: Layers },
    { key: 'paci', label: 'PACI (D° 83)', icon: SlidersHorizontal },
    { key: 'pruebas', label: 'Tabulador Pruebas', icon: BarChart3 },
    { key: 'bitacora', label: 'Bitácora', icon: BookOpen },
  ];

  return (
    <div className="space-y-5">
      {toast && (
        <div className="fixed bottom-5 right-5 z-50 bg-slate-900 text-white px-4 py-3 rounded-xl shadow-lg text-sm font-medium border border-slate-700">
          {toast}
        </div>
      )}

      <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-xs">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <Link to="/expedientes" className="inline-flex items-center gap-1.5 text-xs font-semibold text-blue-700 hover:underline mb-2">
              <ArrowLeft className="w-3.5 h-3.5" /> Volver a Carpetas PIE
            </Link>
            <div className="flex flex-wrap items-center gap-2">
              <h2 className="text-xl font-bold text-slate-900">{exp.estudiante.nombreIdentidad}</h2>
              {exp.estudiante.nombreSocial && (
                <span className="text-sm text-slate-500">(Nombre social: {exp.estudiante.nombreSocial})</span>
              )}
              <span className={`px-2 py-0.5 rounded text-xs font-bold ${exp.tipoNee === 'NEEP' ? 'bg-purple-100 text-purple-800' : 'bg-sky-100 text-sky-800'}`}>
                {exp.tipoNee} • {exp.codigoDiagnostico}
              </span>
            </div>
            <p className="text-xs text-slate-500 mt-1">
              {exp.establecimiento.codigo} — {exp.establecimiento.nombre} • Curso: <strong>{exp.cursoNivel}</strong> • Diagnóstico: <strong>{exp.diagnosticoSinSiglas}</strong>
            </p>
          </div>
          <div className="flex flex-wrap gap-2">
            <button type="button" onClick={() => downloadSecureFile(`/documentos/${id}/export/psicopedagogico/docx`, `Informe_Psicopedagogico_${id}.docx`)} className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-blue-50 text-blue-800 hover:bg-blue-100 text-xs font-semibold cursor-pointer">
              <Download className="w-3.5 h-3.5" /> Psico .DOCX
            </button>
            <button type="button" onClick={() => downloadSecureFile(`/documentos/${id}/export/familia/docx`, `Informe_Familia_${id}.docx`)} className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-teal-50 text-teal-800 hover:bg-teal-100 text-xs font-semibold cursor-pointer">
              <Download className="w-3.5 h-3.5" /> Familia .DOCX
            </button>
            <button type="button" onClick={() => downloadSecureFile(`/documentos/${id}/export/fu-reevaluacion/pdf`, `FU_Reevaluacion_${id}.pdf`)} className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-indigo-50 text-indigo-800 hover:bg-indigo-100 text-xs font-semibold cursor-pointer">
              <Download className="w-3.5 h-3.5" /> FU Cierre .PDF
            </button>
          </div>
        </div>

        <div className="flex flex-wrap gap-1.5 mt-5 pt-4 border-t border-slate-100">
          {tabs.map((t) => {
            const Icon = t.icon;
            const active = tab === t.key;
            return (
              <button
                key={t.key}
                onClick={() => setTab(t.key)}
                className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs font-semibold transition cursor-pointer ${
                  active ? 'bg-blue-700 text-white shadow-xs' : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                }`}
              >
                <Icon className="w-3.5 h-3.5" />
                {t.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* TAB 1: FICHA, CHECKLIST MINEDUC, EQUIPO Y ADJUNTOS */}
      {tab === 'ficha' && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
          <div className="lg:col-span-2 space-y-5 min-w-0">
            <div className="bg-white rounded-xl border border-slate-200 p-5">
              <h3 className="text-sm font-bold text-slate-800 mb-3">Checklist de Cumplimiento MINEDUC (Fiscalización PIE)</h3>
              <div className="grid sm:grid-cols-2 gap-2.5">
                {catalogos?.checklistItems.map((item) => (
                  <label
                    key={item.key}
                    className={`flex items-start gap-2.5 p-3 rounded-lg border cursor-pointer text-xs ${
                      checklist[item.key] ? 'bg-emerald-50 border-emerald-200 text-emerald-900' : 'bg-slate-50 border-slate-200 text-slate-700'
                    }`}
                  >
                    <input
                      type="checkbox"
                      checked={Boolean(checklist[item.key])}
                      onChange={(e) => saveChecklist({ ...checklist, [item.key]: e.target.checked })}
                      className="mt-0.5 rounded"
                    />
                    <span>
                      <strong>{item.label}</strong>
                      {item.obligatorio && <span className="text-[10px] text-slate-500 block">Obligatorio D° 170</span>}
                    </span>
                  </label>
                ))}
              </div>
            </div>

            <div className="bg-white rounded-xl border border-slate-200 p-5">
              <h3 className="text-sm font-bold text-slate-800 mb-3">Respaldos Escaneados y Adjuntos del Expediente</h3>
              <form onSubmit={handleUploadAdjunto} className="flex flex-wrap gap-2 mb-4">
                <select value={adjCategoria} onChange={(e) => setAdjCategoria(e.target.value)} className="border rounded-lg px-3 py-1.5 text-xs bg-white">
                  <option value="AUTORIZACION_FAMILIA">Autorización Familia</option>
                  <option value="PODER_SIMPLE">Poder Simple 2025</option>
                  <option value="ANAMNESIS">Anamnesis</option>
                  <option value="EVALUACION_SALUD">Valoración de Salud</option>
                  <option value="INFORME_MEDICO">Informe Médico / Especialista</option>
                  <option value="OTRO">Otro Respaldo</option>
                </select>
                <input type="file" onChange={(e) => setAdjFile(e.target.files?.[0] || null)} className="text-xs border rounded-lg px-2 py-1 flex-1" />
                <button type="submit" disabled={!adjFile} className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-blue-700 text-white text-xs font-semibold disabled:opacity-50 cursor-pointer">
                  <Upload className="w-3.5 h-3.5" /> Subir
                </button>
              </form>
              <div className="divide-y divide-slate-100 text-xs">
                {exp.adjuntos.map((a) => (
                  <div key={a.id} className="py-2 flex items-center justify-between gap-2">
                    <div>
                      <span className="px-1.5 py-0.5 rounded bg-slate-100 text-slate-700 font-semibold mr-2">{a.categoria}</span>
                      <span className="font-medium text-slate-800">{a.nombreOriginal}</span>
                      <span className="text-slate-400 ml-2">por {a.subidoPor.nombreIdentidad}</span>
                    </div>
                    <button type="button" onClick={() => downloadSecureFile(`/expedientes/${id}/adjuntos/${a.id}/download`, a.nombreOriginal)} className="text-blue-700 hover:underline font-semibold cursor-pointer">
                      Descargar
                    </button>
                  </div>
                ))}
                {exp.adjuntos.length === 0 && <p className="text-slate-400 py-3">No hay archivos adjuntos cargados.</p>}
              </div>
            </div>
          </div>

          <div className="space-y-5 min-w-0">
            <div className="bg-white rounded-xl border border-slate-200 p-5 overflow-hidden">
              <h3 className="text-sm font-bold text-slate-800 mb-3">Equipo Multidisciplinario Asignado</h3>
              <div className="space-y-2 mb-3">
                {exp.equipoAsignado.map((m) => (
                  <div key={m.usuarioId} className="p-2.5 rounded-lg bg-slate-50 border border-slate-200 text-xs flex items-center justify-between gap-2 min-w-0">
                    <div className="min-w-0 flex-1">
                      <p className="font-semibold text-slate-800 truncate" title={m.usuario.nombreIdentidad}>{m.usuario.nombreIdentidad}</p>
                      <p className="text-[#016098] truncate">{LABEL_ESPECIALIDAD[m.rolEnCaso] || m.rolEnCaso}</p>
                    </div>
                    {user?.rol !== 'DOCENTE_AULA' && (
                      <button
                        type="button"
                        onClick={() => removeMiembroEquipo(m.usuarioId)}
                        className="px-2 py-0.5 rounded text-slate-400 hover:text-red-600 hover:bg-red-50 font-bold cursor-pointer shrink-0"
                        title="Quitar del equipo asignado"
                      >
                        ×
                      </button>
                    )}
                  </div>
                ))}
                {exp.equipoAsignado.length === 0 && (
                  <p className="text-xs text-slate-400">Sin profesionales asignados aún a esta carpeta.</p>
                )}
              </div>
              {user?.rol !== 'DOCENTE_AULA' && (
                <div className="flex items-center gap-1.5 min-w-0 w-full">
                  <select
                    value={selectedProfId}
                    onChange={(e) => setSelectedProfId(e.target.value)}
                    className="flex-1 min-w-0 w-full max-w-full border rounded-lg px-2 py-1.5 text-xs bg-white truncate"
                  >
                    <option value="">Agregar profesional...</option>
                    {profesionalesSede.map((p) => (
                      <option key={p.id} value={p.id}>
                        {p.nombreIdentidad} ({LABEL_ESPECIALIDAD[p.especialidad] || p.especialidad})
                      </option>
                    ))}
                  </select>
                  <button onClick={addMiembroEquipo} className="p-2 rounded-lg bg-blue-700 text-white cursor-pointer shrink-0" title="Asignar">
                    <UserPlus className="w-3.5 h-3.5" />
                  </button>
                </div>
              )}
            </div>

            <div className="bg-white rounded-xl border border-slate-200 p-5">
              <h3 className="text-sm font-bold text-slate-800 mb-3 flex items-center gap-1.5">
                <History className="w-4 h-4 text-slate-500" /> Auditoría de Cambios Colaborativos
              </h3>
              <div className="space-y-2 max-h-72 overflow-y-auto text-xs">
                {exp.auditoria.map((a) => (
                  <div key={a.id} className="border-l-2 border-blue-500 pl-2.5 py-0.5">
                    <p className="text-slate-800 font-medium">{a.resumenCambio}</p>
                    <p className="text-[10px] text-slate-400">
                      {a.usuario.nombreIdentidad} • {new Date(a.createdAt).toLocaleString('es-CL')}
                    </p>
                  </div>
                ))}
                {exp.auditoria.length === 0 && <p className="text-slate-400">Sin movimientos registrados.</p>}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* TAB 2: INFORME DE EVALUACIÓN PSICOPEDAGÓGICA 2026 — BLOQUE ESPECIALISTA */}
      {tab === 'psico' && (
        <div className="bg-white rounded-xl border border-slate-200 p-6 space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b pb-4">
            <div>
              <h3 className="text-lg font-bold text-slate-900">Informe de Evaluación Psicopedagógica 2026 (Bloque Especialista)</h3>
              <p className="text-xs text-slate-500">
                Estado actual: <strong>{exp.informePsicopedagogico?.estadoBloqueEspecialista}</strong> • Código QR: <code>{exp.informePsicopedagogico?.codigoVerificacion}</code>
              </p>
            </div>
            <div className="flex flex-wrap gap-2">
              <button type="button" onClick={() => downloadSecureFile(`/documentos/${id}/export/psicopedagogico/docx`, `Informe_Psicopedagogico_${id}.docx`)} className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg border border-blue-300 text-blue-800 text-xs font-semibold hover:bg-blue-50 cursor-pointer">
                <Download className="w-3.5 h-3.5" /> Word (.DOCX)
              </button>
              <button type="button" onClick={() => downloadSecureFile(`/documentos/${id}/export/psicopedagogico/pdf`, `Informe_Psicopedagogico_${id}.pdf`)} className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg border border-red-300 text-red-800 text-xs font-semibold hover:bg-red-50 cursor-pointer">
                <Download className="w-3.5 h-3.5" /> PDF con QR
              </button>
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-4 text-sm">
            <div>
              <label className="block text-xs font-semibold mb-1">Motivo de Evaluación Psicopedagógica</label>
              <select value={psicoState.motivo} onChange={(e) => setPsicoState({ ...psicoState, motivo: e.target.value })} className="w-full border rounded-lg px-3 py-2 bg-white">
                <option value="INGRESO">Ingreso</option>
                <option value="REEVALUACION">Reevaluación</option>
                <option value="OTRO">Otro</option>
              </select>
            </div>
            <div>
              <label className="block text-xs font-semibold mb-1">Fecha del Informe</label>
              <input type="date" value={psicoState.fechaInforme} onChange={(e) => setPsicoState({ ...psicoState, fechaInforme: e.target.value })} className="w-full border rounded-lg px-3 py-2" />
            </div>
            <div className="md:col-span-2">
              <label className="block text-xs font-semibold mb-1">Instrumentos Aplicados (uno por línea)</label>
              <textarea rows={3} value={psicoState.instrumentosTexto} onChange={(e) => setPsicoState({ ...psicoState, instrumentosTexto: e.target.value })} className="w-full border rounded-lg px-3 py-2" placeholder="Ej: Batería Psicopedagógica EVALÚA 4..." />
            </div>
            <div className="md:col-span-2">
              <div className="flex items-center justify-between mb-1">
                <label className="block text-xs font-semibold">Antecedentes Relevantes sobre la Historia Escolar</label>
                <PlantillaTextoPicker categoria="historiaEscolar" contexto={ctxTexto} currentValue={psicoState.historiaEscolar} onChange={(v) => setPsicoState({ ...psicoState, historiaEscolar: v })} />
              </div>
              <textarea rows={3} value={psicoState.historiaEscolar} onChange={(e) => setPsicoState({ ...psicoState, historiaEscolar: e.target.value })} className="w-full border rounded-lg px-3 py-2" />
            </div>
          </div>

          <div className="space-y-3 border-t pt-4">
            <h4 className="font-bold text-sm text-[#016098]">Análisis Cualitativo de Instrumentos Aplicados</h4>
            <div>
              <div className="flex items-center justify-between mb-1">
                <label className="block text-xs font-semibold">a) Habilidades Cognitivas y Comunicativas</label>
                <PlantillaTextoPicker categoria="analisisCognitivas" contexto={ctxTexto} currentValue={psicoState.analisis.cognitivasComunicativas} onChange={(v) => setPsicoState({ ...psicoState, analisis: { ...psicoState.analisis, cognitivasComunicativas: v } })} />
              </div>
              <textarea rows={3} value={psicoState.analisis.cognitivasComunicativas} onChange={(e) => setPsicoState({ ...psicoState, analisis: { ...psicoState.analisis, cognitivasComunicativas: e.target.value } })} className="w-full border rounded-lg px-3 py-2 text-sm" />
            </div>
            <div>
              <div className="flex items-center justify-between mb-1">
                <label className="block text-xs font-semibold">b) Habilidades Personales, Socioemocionales y de Aproximación al Aprendizaje</label>
                <PlantillaTextoPicker categoria="analisisSocioemocionales" contexto={ctxTexto} currentValue={psicoState.analisis.socioemocionales} onChange={(v) => setPsicoState({ ...psicoState, analisis: { ...psicoState.analisis, socioemocionales: v } })} />
              </div>
              <textarea rows={3} value={psicoState.analisis.socioemocionales} onChange={(e) => setPsicoState({ ...psicoState, analisis: { ...psicoState.analisis, socioemocionales: e.target.value } })} className="w-full border rounded-lg px-3 py-2 text-sm" />
            </div>
            <div>
              <div className="flex items-center justify-between mb-1">
                <label className="block text-xs font-semibold">c) Habilidades Motoras, de Autonomía y Sensoriales</label>
                <PlantillaTextoPicker categoria="analisisMotoras" contexto={ctxTexto} currentValue={psicoState.analisis.motorasAutonomia} onChange={(v) => setPsicoState({ ...psicoState, analisis: { ...psicoState.analisis, motorasAutonomia: v } })} />
              </div>
              <textarea rows={3} value={psicoState.analisis.motorasAutonomia} onChange={(e) => setPsicoState({ ...psicoState, analisis: { ...psicoState.analisis, motorasAutonomia: e.target.value } })} className="w-full border rounded-lg px-3 py-2 text-sm" />
            </div>
          </div>

          <div className="space-y-3 border-t pt-4">
            <h4 className="font-bold text-sm text-[#016098]">Síntesis (Fortalezas, Desafíos, Progresos, Contexto y Estrategias)</h4>
            <div className="grid md:grid-cols-3 gap-3">
              <div>
                <div className="flex items-center justify-between mb-1">
                  <label className="block text-xs font-semibold">a) Cognitivas y Comunicativas</label>
                  <PlantillaTextoPicker categoria="sintesisGeneral" contexto={ctxTexto} currentValue={psicoState.sintesis.cognitivasComunicativas} onChange={(v) => setPsicoState({ ...psicoState, sintesis: { ...psicoState.sintesis, cognitivasComunicativas: v } })} />
                </div>
                <textarea rows={3} value={psicoState.sintesis.cognitivasComunicativas} onChange={(e) => setPsicoState({ ...psicoState, sintesis: { ...psicoState.sintesis, cognitivasComunicativas: e.target.value } })} className="w-full border rounded-lg px-3 py-2 text-sm" />
              </div>
              <div>
                <label className="block text-xs font-semibold mb-1">b) Socioemocionales y Aprendizaje</label>
                <textarea rows={3} value={psicoState.sintesis.socioemocionales} onChange={(e) => setPsicoState({ ...psicoState, sintesis: { ...psicoState.sintesis, socioemocionales: e.target.value } })} className="w-full border rounded-lg px-3 py-2 text-sm" />
              </div>
              <div>
                <label className="block text-xs font-semibold mb-1">c) Motoras, Autonomía y Sensoriales</label>
                <textarea rows={3} value={psicoState.sintesis.motorasAutonomia} onChange={(e) => setPsicoState({ ...psicoState, sintesis: { ...psicoState.sintesis, motorasAutonomia: e.target.value } })} className="w-full border rounded-lg px-3 py-2 text-sm" />
              </div>
            </div>
            <div>
              <div className="flex items-center justify-between mb-1">
                <label className="block text-xs font-semibold">Conclusión</label>
                <PlantillaTextoPicker categoria="conclusion" contexto={ctxTexto} currentValue={psicoState.conclusion} onChange={(v) => setPsicoState({ ...psicoState, conclusion: v })} />
              </div>
              <textarea rows={3} value={psicoState.conclusion} onChange={(e) => setPsicoState({ ...psicoState, conclusion: e.target.value })} className="w-full border rounded-lg px-3 py-2 text-sm" />
            </div>
          </div>

          <div className="space-y-3 border-t pt-4">
            <h4 className="font-bold text-sm text-[#016098]">Sugerencias por Actor Educativo</h4>
            <div className="grid md:grid-cols-2 gap-3 text-sm">
              <div>
                <div className="flex items-center justify-between mb-1">
                  <label className="block text-xs font-semibold">1.- Al establecimiento educacional</label>
                  <PlantillaTextoPicker categoria="sugerenciasEstablecimiento" contexto={ctxTexto} currentValue={psicoState.sugerencias.establecimiento} onChange={(v) => setPsicoState({ ...psicoState, sugerencias: { ...psicoState.sugerencias, establecimiento: v } })} />
                </div>
                <textarea rows={2} value={psicoState.sugerencias.establecimiento} onChange={(e) => setPsicoState({ ...psicoState, sugerencias: { ...psicoState.sugerencias, establecimiento: e.target.value } })} className="w-full border rounded-lg px-3 py-2" />
              </div>
              <div>
                <div className="flex items-center justify-between mb-1">
                  <label className="block text-xs font-semibold">2.- Al equipo de aula</label>
                  <PlantillaTextoPicker categoria="sugerenciasEquipoAula" contexto={ctxTexto} currentValue={psicoState.sugerencias.equipoAula} onChange={(v) => setPsicoState({ ...psicoState, sugerencias: { ...psicoState.sugerencias, equipoAula: v } })} />
                </div>
                <textarea rows={2} value={psicoState.sugerencias.equipoAula} onChange={(e) => setPsicoState({ ...psicoState, sugerencias: { ...psicoState.sugerencias, equipoAula: e.target.value } })} className="w-full border rounded-lg px-3 py-2" />
              </div>
              <div>
                <div className="flex items-center justify-between mb-1">
                  <label className="block text-xs font-semibold">3.- Al estudiante</label>
                  <PlantillaTextoPicker categoria="sugerenciasEstudiante" contexto={ctxTexto} currentValue={psicoState.sugerencias.estudiante} onChange={(v) => setPsicoState({ ...psicoState, sugerencias: { ...psicoState.sugerencias, estudiante: v } })} />
                </div>
                <textarea rows={2} value={psicoState.sugerencias.estudiante} onChange={(e) => setPsicoState({ ...psicoState, sugerencias: { ...psicoState.sugerencias, estudiante: e.target.value } })} className="w-full border rounded-lg px-3 py-2" />
              </div>
              <div>
                <div className="flex items-center justify-between mb-1">
                  <label className="block text-xs font-semibold">4.- A la familia</label>
                  <PlantillaTextoPicker categoria="sugerenciasFamilia" contexto={ctxTexto} currentValue={psicoState.sugerencias.familia} onChange={(v) => setPsicoState({ ...psicoState, sugerencias: { ...psicoState.sugerencias, familia: v } })} />
                </div>
                <textarea rows={2} value={psicoState.sugerencias.familia} onChange={(e) => setPsicoState({ ...psicoState, sugerencias: { ...psicoState.sugerencias, familia: e.target.value } })} className="w-full border rounded-lg px-3 py-2" />
              </div>
              <div className="md:col-span-2">
                <label className="block text-xs font-semibold mb-1">5.- Otros</label>
                <textarea rows={2} value={psicoState.sugerencias.otros} onChange={(e) => setPsicoState({ ...psicoState, sugerencias: { ...psicoState.sugerencias, otros: e.target.value } })} className="w-full border rounded-lg px-3 py-2" />
              </div>
            </div>
          </div>

          {user?.rol !== 'DOCENTE_AULA' && (
            <div className="flex justify-end gap-2 pt-4 border-t">
              <button onClick={() => savePsicoEspecialista('BORRADOR')} className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg border border-slate-300 text-slate-700 text-sm font-semibold hover:bg-slate-50 cursor-pointer">
                <Save className="w-4 h-4" /> Guardar Borrador
              </button>
              <button onClick={() => savePsicoEspecialista('COMPLETADO')} className="inline-flex items-center gap-1.5 px-5 py-2 rounded-lg bg-blue-700 hover:bg-blue-800 text-white text-sm font-semibold cursor-pointer">
                <Save className="w-4 h-4" /> Marcar Bloque Completado
              </button>
            </div>
          )}
        </div>
      )}

      {/* TAB 3: PAUTA DE OBSERVACIÓN PEDAGÓGICA (DOCENTE AULA REGULAR) */}
      {tab === 'pauta' && (
        <div className="bg-white rounded-xl border border-slate-200 p-6 space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b pb-4">
            <div>
              <h3 className="text-lg font-bold text-slate-900">Pauta de Evaluación y Observación Pedagógica (Docente Aula Regular)</h3>
              <p className="text-xs text-slate-500">
                Bloque colaborativo independiente del Informe Psicopedagógico 2026 • Estado: <strong>{exp.informePsicopedagogico?.estadoBloqueDocente}</strong>
                {exp.informePsicopedagogico?.docenteAula && ` • Completada por: ${exp.informePsicopedagogico.docenteAula.nombreIdentidad}`}
              </p>
            </div>
            <div className="flex items-center gap-2 text-xs">
              <span>Fecha aplicación:</span>
              <input type="date" value={pautaState.fechaPautaDocente} onChange={(e) => setPautaState({ ...pautaState, fechaPautaDocente: e.target.value })} className="border rounded-lg px-2.5 py-1.5" />
            </div>
          </div>

          <div className="grid sm:grid-cols-4 gap-2 text-[11px] bg-blue-50/70 p-3 rounded-xl border border-blue-100">
            {catalogos?.escalaPautaDocente.map((esc) => (
              <div key={esc.codigo}>
                <strong className="text-blue-900">{esc.codigo === 'NO' ? 'N/O' : esc.codigo} — {esc.label}:</strong>{' '}
                <span className="text-slate-600">{esc.descripcion}</span>
              </div>
            ))}
          </div>

          {[
            { titulo: 'Antecedentes Pedagógicos (10 indicadores)', items: catalogos?.pautaPedagogica || [], field: 'pedagogica' as const },
            { titulo: 'Antecedentes Sociales y Comunicativos (10 indicadores)', items: catalogos?.pautaSocial || [], field: 'social' as const },
          ].map((grupo) => (
            <div key={grupo.field} className="space-y-2">
              <h4 className="font-bold text-sm text-blue-900">{grupo.titulo}</h4>
              <div className="divide-y divide-slate-100 border rounded-xl overflow-hidden">
                {grupo.items.map((ind, idx) => {
                  const val = pautaState[grupo.field][ind.id] || '';
                  return (
                    <div key={ind.id} className="p-3 flex flex-wrap sm:flex-nowrap items-center justify-between gap-3 bg-white hover:bg-slate-50">
                      <p className="text-xs text-slate-700 leading-relaxed">
                        <strong className="text-slate-900 mr-1">{idx + 1}.</strong> {ind.texto}
                      </p>
                      <div className="flex items-center gap-1 shrink-0">
                        {(['1', '2', '3', 'NO'] as const).map((opt) => (
                          <button
                            key={opt}
                            type="button"
                            onClick={() =>
                              setPautaState((prev) => ({
                                ...prev,
                                [grupo.field]: { ...prev[grupo.field], [ind.id]: opt },
                              }))
                            }
                            className={`w-10 h-8 rounded-lg text-xs font-bold border transition cursor-pointer ${
                              val === opt
                                ? 'bg-blue-700 text-white border-blue-700'
                                : 'bg-white text-slate-600 border-slate-300 hover:bg-slate-100'
                            }`}
                          >
                            {opt === 'NO' ? 'N/O' : opt}
                          </button>
                        ))}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          ))}

          <div className="flex justify-end gap-2 pt-3 border-t">
            <button onClick={() => savePautaDocente('BORRADOR')} className="px-4 py-2 rounded-lg border text-sm font-semibold text-slate-700 cursor-pointer">
              Guardar Borrador
            </button>
            <button onClick={() => savePautaDocente('COMPLETADO')} className="px-5 py-2 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white text-sm font-semibold cursor-pointer">
              Marcar Pauta Docente Completada
            </button>
          </div>
        </div>
      )}

      {/* TAB 4: INFORME PARA LA FAMILIA 2026 */}
      {tab === 'familia' && (
        <div className="bg-white rounded-xl border border-slate-200 p-6 space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b pb-4">
            <div>
              <h3 className="text-lg font-bold text-slate-900">Informe para la Familia 2026 (Formato Ministerial Obligatorio)</h3>
              <p className="text-xs text-slate-500">
                Estado: <strong>{exp.informeFamilia?.estado}</strong> • Código QR: <code>{exp.informeFamilia?.codigoVerificacion}</code>
              </p>
            </div>
            <div className="flex flex-wrap gap-2">
              <button onClick={prellenarFamilia} className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg bg-amber-50 border border-amber-300 text-amber-900 text-xs font-semibold hover:bg-amber-100 cursor-pointer">
                <Sparkles className="w-3.5 h-3.5" /> Pre-llenar desde Inf. Psicopedagógico
              </button>
              <button type="button" onClick={() => downloadSecureFile(`/documentos/${id}/export/familia/docx`, `Informe_Familia_${id}.docx`)} className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg border border-blue-300 text-blue-800 text-xs font-semibold hover:bg-blue-50 cursor-pointer">
                <Download className="w-3.5 h-3.5" /> Word (.DOCX)
              </button>
              <button type="button" onClick={() => downloadSecureFile(`/documentos/${id}/export/familia/pdf`, `Informe_Familia_${id}.pdf`)} className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg border border-red-300 text-red-800 text-xs font-semibold hover:bg-red-50 cursor-pointer">
                <Download className="w-3.5 h-3.5" /> PDF con QR
              </button>
            </div>
          </div>

          <div className="grid md:grid-cols-3 gap-3 text-sm">
            <div>
              <label className="block text-xs font-semibold mb-1">Motivo de Evaluación</label>
              <select value={famState.motivo} onChange={(e) => setFamState({ ...famState, motivo: e.target.value })} className="w-full border rounded-lg px-3 py-2 bg-white">
                <option value="INGRESO">Evaluación de Ingreso</option>
                <option value="REEVALUACION">Reevaluación Diagnóstica Integral</option>
              </select>
            </div>
            <div>
              <label className="block text-xs font-semibold mb-1">Fecha Entrega del Informe</label>
              <input type="date" value={famState.fechaEntrega} onChange={(e) => setFamState({ ...famState, fechaEntrega: e.target.value })} className="w-full border rounded-lg px-3 py-2" />
            </div>
            <div>
              <label className="block text-xs font-semibold mb-1">Fecha Informe Psicopedagógico</label>
              <input type="date" value={famState.fechaInformePsico} onChange={(e) => setFamState({ ...famState, fechaInformePsico: e.target.value })} className="w-full border rounded-lg px-3 py-2" />
            </div>
          </div>

          <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-3 text-sm">
            <h4 className="font-bold text-xs uppercase text-slate-600">Persona que recibe la información</h4>
            <div className="grid md:grid-cols-3 gap-3">
              <input placeholder="Nombre de identidad" value={famState.receptor.nombreIdentidad} onChange={(e) => setFamState({ ...famState, receptor: { ...famState.receptor, nombreIdentidad: e.target.value } })} className="border rounded-lg px-3 py-2 bg-white" />
              <input placeholder="RUT / Pasaporte" value={famState.receptor.rutPasaporte} onChange={(e) => setFamState({ ...famState, receptor: { ...famState.receptor, rutPasaporte: e.target.value } })} className="border rounded-lg px-3 py-2 bg-white" />
              <input placeholder="Relación (Madre, Padre, Tutor)" value={famState.receptor.relacion} onChange={(e) => setFamState({ ...famState, receptor: { ...famState.receptor, relacion: e.target.value } })} className="border rounded-lg px-3 py-2 bg-white" />
              <input placeholder="Teléfono" value={famState.receptor.telefono} onChange={(e) => setFamState({ ...famState, receptor: { ...famState.receptor, telefono: e.target.value } })} className="border rounded-lg px-3 py-2 bg-white" />
              <input placeholder="Email" value={famState.receptor.email} onChange={(e) => setFamState({ ...famState, receptor: { ...famState.receptor, email: e.target.value } })} className="border rounded-lg px-3 py-2 bg-white" />
              <input placeholder="En presencia de (opcional)" value={famState.receptor.enPresenciaDe} onChange={(e) => setFamState({ ...famState, receptor: { ...famState.receptor, enPresenciaDe: e.target.value } })} className="border rounded-lg px-3 py-2 bg-white" />
            </div>
            <div className="flex flex-wrap gap-5 text-xs">
              <label className="inline-flex items-center gap-2 cursor-pointer">
                <input type="checkbox" checked={famState.receptor.esApoderadoTitular} onChange={(e) => setFamState({ ...famState, receptor: { ...famState.receptor, esApoderadoTitular: e.target.checked } })} />
                Apoderado/a titular
              </label>
              <label className="inline-flex items-center gap-2 cursor-pointer">
                <input type="checkbox" checked={famState.receptor.esSuplentePoderSimple} onChange={(e) => setFamState({ ...famState, receptor: { ...famState.receptor, esSuplentePoderSimple: e.target.checked } })} />
                Apoderado suplente presenta Poder Simple
              </label>
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-4 text-sm">
            <div className="md:col-span-2">
              <label className="block text-xs font-semibold mb-1">Diagnóstico asociado a NEE (sin siglas)</label>
              <input value={famState.diagnosticoSinSiglas} onChange={(e) => setFamState({ ...famState, diagnosticoSinSiglas: e.target.value })} className="w-full border rounded-lg px-3 py-2" />
            </div>
            <div className="md:col-span-2">
              <label className="block text-xs font-semibold mb-1">Instrumentos aplicados</label>
              <textarea rows={2} value={famState.instrumentosAplicados} onChange={(e) => setFamState({ ...famState, instrumentosAplicados: e.target.value })} className="w-full border rounded-lg px-3 py-2" />
            </div>
            <div>
              <label className="block text-xs font-semibold mb-1">Ámbito Pedagógico — Fortalezas, Logros y Talentos</label>
              <textarea rows={3} value={famState.ambitoPedagogico.fortalezas} onChange={(e) => setFamState({ ...famState, ambitoPedagogico: { ...famState.ambitoPedagogico, fortalezas: e.target.value } })} className="w-full border rounded-lg px-3 py-2" />
            </div>
            <div>
              <label className="block text-xs font-semibold mb-1">Ámbito Pedagógico — Necesidades de Apoyo</label>
              <textarea rows={3} value={famState.ambitoPedagogico.necesidadesApoyo} onChange={(e) => setFamState({ ...famState, ambitoPedagogico: { ...famState.ambitoPedagogico, necesidadesApoyo: e.target.value } })} className="w-full border rounded-lg px-3 py-2" />
            </div>
            <div>
              <label className="block text-xs font-semibold mb-1">Ámbito Social/Afectivo — Fortalezas y Logros</label>
              <textarea rows={3} value={famState.ambitoSocial.fortalezas} onChange={(e) => setFamState({ ...famState, ambitoSocial: { ...famState.ambitoSocial, fortalezas: e.target.value } })} className="w-full border rounded-lg px-3 py-2" />
            </div>
            <div>
              <label className="block text-xs font-semibold mb-1">Ámbito Social/Afectivo — Necesidades de Apoyo</label>
              <textarea rows={3} value={famState.ambitoSocial.necesidadesApoyo} onChange={(e) => setFamState({ ...famState, ambitoSocial: { ...famState.ambitoSocial, necesidadesApoyo: e.target.value } })} className="w-full border rounded-lg px-3 py-2" />
            </div>
            <div className="md:col-span-2">
              <div className="flex items-center justify-between mb-1">
                <label className="block text-xs font-semibold">Trabajo Colaborativo y Apoyos Educativos para la Inclusión</label>
                <PlantillaTextoPicker categoria="familiaTrabajoColaborativo" contexto={ctxTexto} currentValue={famState.trabajoColaborativo} onChange={(v) => setFamState({ ...famState, trabajoColaborativo: v })} />
              </div>
              <textarea rows={3} value={famState.trabajoColaborativo} onChange={(e) => setFamState({ ...famState, trabajoColaborativo: e.target.value })} className="w-full border rounded-lg px-3 py-2" />
            </div>
            <div>
              <div className="flex items-center justify-between mb-1">
                <label className="block text-xs font-semibold">Descripción de los Apoyos en el Hogar</label>
                <PlantillaTextoPicker categoria="familiaApoyosHogar" contexto={ctxTexto} currentValue={famState.apoyosHogar} onChange={(v) => setFamState({ ...famState, apoyosHogar: v })} />
              </div>
              <textarea rows={3} value={famState.apoyosHogar} onChange={(e) => setFamState({ ...famState, apoyosHogar: e.target.value })} className="w-full border rounded-lg px-3 py-2" />
            </div>
            <div>
              <div className="flex items-center justify-between mb-1">
                <label className="block text-xs font-semibold">Acuerdos y Compromisos de la Escuela y la Familia</label>
                <PlantillaTextoPicker categoria="familiaAcuerdos" contexto={ctxTexto} currentValue={famState.acuerdosCompromisos} onChange={(v) => setFamState({ ...famState, acuerdosCompromisos: v })} />
              </div>
              <textarea rows={3} value={famState.acuerdosCompromisos} onChange={(e) => setFamState({ ...famState, acuerdosCompromisos: e.target.value })} className="w-full border rounded-lg px-3 py-2" />
            </div>
          </div>

          <div className="flex justify-end gap-2 pt-4 border-t">
            <button onClick={() => saveFamilia('BORRADOR')} className="px-4 py-2 rounded-lg border text-sm font-semibold text-slate-700 cursor-pointer">
              Guardar Borrador
            </button>
            <button onClick={() => saveFamilia('COMPLETADO')} className="px-5 py-2 rounded-lg bg-teal-700 hover:bg-teal-800 text-white text-sm font-semibold cursor-pointer">
              Marcar Informe Familia Completado
            </button>
          </div>
        </div>
      )}

      {/* TAB 5: MOTOR DINÁMICO 11 FORMULARIOS ÚNICOS DE REEVALUACIÓN (CIERRE DECRETO 170) */}
      {tab === 'fu' && fuEsquema && (
        <div className="space-y-4">
          <div className="bg-white rounded-xl border border-slate-200 p-5 flex flex-wrap items-center justify-between gap-4">
            <div>
              <span className="px-2 py-0.5 rounded bg-indigo-100 text-indigo-800 text-xs font-bold">
                {fuEsquema.meta.tipoNee} • {exp.codigoDiagnostico}
              </span>
              <h3 className="text-lg font-bold text-slate-900 mt-1">
                Formulario Único de Reevaluación — {fuEsquema.meta.nombreOficialSinSiglas}
              </h3>
              <p className="text-xs text-slate-500">
                {fuEsquema.meta.normativa} • Cada especialista guarda su sección de forma independiente sin sobreescribir a otros profesionales.
              </p>
            </div>
            <div className="flex flex-wrap gap-2">
              <button type="button" onClick={() => downloadSecureFile(`/documentos/${id}/export/fu-reevaluacion/docx`, `FU_Reevaluacion_${id}.docx`)} className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg border border-blue-300 text-blue-800 text-xs font-semibold hover:bg-blue-50 cursor-pointer">
                <Download className="w-3.5 h-3.5" /> FU .DOCX
              </button>
              <button type="button" onClick={() => downloadSecureFile(`/documentos/${id}/export/fu-reevaluacion/pdf`, `FU_Reevaluacion_${id}.pdf`)} className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg border border-red-300 text-red-800 text-xs font-semibold hover:bg-red-50 cursor-pointer">
                <Download className="w-3.5 h-3.5" /> FU .PDF con QR
              </button>
            </div>
          </div>

          {fuEsquema.secciones.map((sec) => {
            const savedMeta = exp.formularioReevaluacion?.seccionesJson?.[sec.id];
            const secValues = fuSecciones[sec.id] || {};
            return (
              <div key={sec.id} className="bg-white rounded-xl border border-slate-200 p-5 space-y-4">
                <div className="flex flex-wrap items-start justify-between gap-2 border-b pb-3">
                  <div>
                    <h4 className="font-bold text-blue-900 text-sm">{sec.titulo}</h4>
                    <p className="text-xs text-slate-500">{sec.descripcion}</p>
                    <p className="text-[11px] text-indigo-700 mt-1">
                      Especialidades sugeridas: {sec.especialidadesSugeridas.map((e) => LABEL_ESPECIALIDAD[e] || e).join(', ')}
                    </p>
                  </div>
                  <div className="text-right text-[11px]">
                    <span className={`px-2 py-0.5 rounded font-semibold ${savedMeta?.estado === 'COMPLETADO' ? 'bg-emerald-100 text-emerald-800' : 'bg-slate-100 text-slate-600'}`}>
                      {savedMeta?.estado || 'PENDIENTE'}
                    </span>
                    {savedMeta?.updatedByName && (
                      <p className="text-slate-400 mt-1">Último aporte: {savedMeta.updatedByName}</p>
                    )}
                  </div>
                </div>

                <div className="space-y-3 text-sm">
                  {sec.campos.map((campo) => {
                    const val = secValues[campo.key];
                    const updateField = (nextVal: unknown) =>
                      setFuSecciones((prev) => ({
                        ...prev,
                        [sec.id]: { ...(prev[sec.id] || {}), [campo.key]: nextVal },
                      }));

                    return (
                      <div key={campo.key}>
                        <label className="block text-xs font-semibold text-slate-700 mb-1">{campo.label}</label>
                        {campo.type === 'textarea' && (
                          <textarea
                            rows={3}
                            value={String(val || '')}
                            placeholder={campo.placeholder}
                            onChange={(e) => updateField(e.target.value)}
                            className="w-full border rounded-lg px-3 py-2 text-sm"
                          />
                        )}
                        {campo.type === 'text' && (
                          <input
                            type="text"
                            value={String(val || '')}
                            onChange={(e) => updateField(e.target.value)}
                            className="w-full border rounded-lg px-3 py-2 text-sm"
                          />
                        )}
                        {campo.type === 'date' && (
                          <input
                            type="date"
                            value={String(val || '')}
                            onChange={(e) => updateField(e.target.value)}
                            className="border rounded-lg px-3 py-2 text-sm"
                          />
                        )}
                        {campo.type === 'select' && (
                          <select
                            value={String(val || '')}
                            onChange={(e) => updateField(e.target.value)}
                            className="w-full border rounded-lg px-3 py-2 text-sm bg-white"
                          >
                            <option value="">Seleccione una opción...</option>
                            {campo.options?.map((o) => (
                              <option key={o} value={o}>{o}</option>
                            ))}
                          </select>
                        )}
                        {campo.type === 'checkbox_group' && (
                          <div className="flex flex-wrap gap-3">
                            {campo.options?.map((opt) => {
                              const arr = Array.isArray(val) ? (val as string[]) : [];
                              const checked = arr.includes(opt);
                              return (
                                <label key={opt} className="inline-flex items-center gap-1.5 text-xs bg-slate-50 px-3 py-1.5 rounded-lg border cursor-pointer">
                                  <input
                                    type="checkbox"
                                    checked={checked}
                                    onChange={(e) =>
                                      updateField(e.target.checked ? [...arr, opt] : arr.filter((x) => x !== opt))
                                    }
                                  />
                                  {opt}
                                </label>
                              );
                            })}
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>

                <div className="flex justify-end gap-2 pt-2">
                  <button onClick={() => saveFuSeccion(sec.id, 'BORRADOR')} className="px-3 py-1.5 rounded-lg border text-xs font-semibold text-slate-700 cursor-pointer">
                    Guardar Borrador Sección
                  </button>
                  <button onClick={() => saveFuSeccion(sec.id, 'COMPLETADO')} className="px-4 py-1.5 rounded-lg bg-blue-700 hover:bg-blue-800 text-white text-xs font-semibold cursor-pointer">
                    Completar esta Sección
                  </button>
                </div>
              </div>
            );
          })}

          <div className="bg-indigo-50 rounded-xl border border-indigo-200 p-5 flex flex-wrap items-center justify-between gap-4">
            <div className="flex flex-wrap items-center gap-3 text-sm">
              <strong className="text-indigo-950">Decisión Final de Cierre PIE:</strong>
              <select value={fuDecision} onChange={(e) => setFuDecision(e.target.value)} className="border border-indigo-300 rounded-lg px-3 py-2 bg-white text-sm font-semibold">
                <option value="PENDIENTE">Pendiente de resolución</option>
                <option value="CONTINUA_PIE">Continúa en PIE próximo año</option>
                <option value="EGRESA_PIE">Egresa del PIE (Objetivos logrados)</option>
                <option value="CAMBIO_DIAGNOSTICO">Continúa con cambio de diagnóstico</option>
              </select>
              <span className="text-xs text-indigo-800">Estado FU: <strong>{fuEstado}</strong></span>
            </div>
            <button onClick={() => saveFuCierre('COMPLETADO')} className="px-5 py-2.5 rounded-lg bg-indigo-700 hover:bg-indigo-800 text-white text-sm font-bold cursor-pointer">
              Finalizar y Cerrar FU Reevaluación
            </button>
          </div>
        </div>
      )}

      {/* TABS FASE 4: LEY TEA (PAEC/DEC) Y FUDEI MINEDUC */}
      {tab === 'leytea' && id && <LeyTeaTab expedienteId={id} onToast={showToast} />}
      {tab === 'fudei' && id && <FudeiTab expedienteId={id} onToast={showToast} />}

      {/* TABS FASE 3: PAI, PACI DECRETO 83 Y TABULADOR DE PRUEBAS */}
      {(tab === 'pai' || tab === 'paci' || tab === 'pruebas') && id && (
        <Fase3Tabs expedienteId={id} activeTab={tab} onToast={showToast} />
      )}

      {/* TAB 6: BITÁCORA MULTIDISCIPLINARIA */}
      {tab === 'bitacora' && (
        <div className="grid lg:grid-cols-3 gap-5">
          <form onSubmit={addBitacora} className="bg-white rounded-xl border border-slate-200 p-5 space-y-3 text-sm h-fit">
            <h3 className="font-bold text-slate-900">Registrar Intervención / Apoyo</h3>
            <div>
              <label className="block text-xs font-semibold mb-1">Modalidad</label>
              <select value={bitForm.modalidad} onChange={(e) => setBitForm({ ...bitForm, modalidad: e.target.value })} className="w-full border rounded-lg px-3 py-2 bg-white">
                <option value="AULA_COMUN">Apoyo en Aula Común (Co-docencia)</option>
                <option value="AULA_RECURSOS">Apoyo en Aula de Recursos</option>
                <option value="EVALUACION">Sesión de Evaluación Especializada</option>
                <option value="ENTREVISTA_FAMILIA">Entrevista con Familia / Apoderado</option>
                <option value="COORDINACION">Reunión de Coordinación Equipo PIE</option>
              </select>
            </div>
            <div>
              <label className="block text-xs font-semibold mb-1">Objetivo de la sesión *</label>
              <input required value={bitForm.objetivo} onChange={(e) => setBitForm({ ...bitForm, objetivo: e.target.value })} className="w-full border rounded-lg px-3 py-2" />
            </div>
            <div>
              <label className="block text-xs font-semibold mb-1">Observaciones y avances *</label>
              <textarea required rows={4} value={bitForm.observaciones} onChange={(e) => setBitForm({ ...bitForm, observaciones: e.target.value })} className="w-full border rounded-lg px-3 py-2" />
            </div>
            <button type="submit" className="w-full py-2 rounded-lg bg-blue-700 hover:bg-blue-800 text-white font-semibold cursor-pointer">
              Guardar en Bitácora
            </button>
          </form>

          <div className="lg:col-span-2 bg-white rounded-xl border border-slate-200 p-5 space-y-3">
            <h3 className="font-bold text-slate-900 text-sm">Historial de Intervenciones Multidisciplinarias</h3>
            <div className="space-y-3">
              {exp.bitacoras.map((b) => (
                <div key={b.id} className="p-3.5 rounded-xl bg-slate-50 border border-slate-200">
                  <div className="flex flex-wrap items-center justify-between gap-2 text-xs mb-1">
                    <span className="px-2 py-0.5 rounded bg-blue-100 text-blue-800 font-bold">{b.modalidad}</span>
                    <span className="text-slate-500">
                      {b.profesional.nombreIdentidad} ({LABEL_ESPECIALIDAD[b.profesional.especialidad] || b.profesional.especialidad}) • {new Date(b.fecha).toLocaleDateString('es-CL')}
                    </span>
                  </div>
                  <p className="font-semibold text-sm text-slate-900">{b.objetivo}</p>
                  <p className="text-xs text-slate-600 mt-1">{b.observaciones}</p>
                </div>
              ))}
              {exp.bitacoras.length === 0 && <p className="text-sm text-slate-400">Aún no hay sesiones registradas.</p>}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
