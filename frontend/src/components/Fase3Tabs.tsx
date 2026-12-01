import React, { useEffect, useState } from 'react';
import { Download, Plus, Save, Trash2, BarChart3 } from 'lucide-react';
import { Bar, BarChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts';
import { api, downloadSecureFile } from '../api';
import { LABEL_ESPECIALIDAD } from '../types';

interface BateriaPlantilla {
  codigo: string;
  nombre: string;
  areaEvaluada: string;
  tipoEscala: 'PORCENTAJE' | 'ESTANDAR_100';
  descripcion: string;
  subpruebas: { nombre: string; puntajeMaximo: number }[];
}

interface SubpruebaRow {
  nombre: string;
  puntajeBruto: number;
  puntajeMaximo: number;
  porcentajeLogro?: number;
  categoria?: string;
}

interface EvaluacionPruebaItem {
  id: number;
  fechaAplicacion: string;
  codigoBateria: string;
  nombreBateria: string;
  areaEvaluada: string;
  tipoEscala: 'PORCENTAJE' | 'ESTANDAR_100';
  subpruebasJson: SubpruebaRow[];
  puntajeGlobal: number | null;
  categoriaGlobal: string | null;
  observacionesClinicas: string;
  profesional: { nombreIdentidad: string; especialidad: string };
}

interface Fase3Props {
  expedienteId: string;
  activeTab: 'pai' | 'paci' | 'pruebas';
  onToast: (msg: string) => void;
}

function calcPreview(bruto: number, max: number, escala: 'PORCENTAJE' | 'ESTANDAR_100') {
  if (escala === 'ESTANDAR_100') {
    const cat =
      bruto >= 130 ? 'Muy Superior' : bruto >= 120 ? 'Superior' : bruto >= 110 ? 'Promedio Alto' : bruto >= 90 ? 'Promedio' : bruto >= 80 ? 'Promedio Bajo' : bruto >= 70 ? 'Rango Límite' : 'Muy Bajo';
    return { valor: `${Math.round(bruto)} pts`, cat };
  }
  const pct = max > 0 ? Math.min(100, Math.max(0, Math.round((bruto / max) * 1000) / 10)) : 0;
  const cat = pct >= 80 ? 'Logrado' : pct >= 60 ? 'Medianamente Logrado' : pct >= 40 ? 'En Desarrollo' : 'Por Lograr';
  return { valor: `${pct}%`, cat };
}

export const Fase3Tabs: React.FC<Fase3Props> = ({ expedienteId, activeTab, onToast }) => {
  const [loading, setLoading] = useState(true);
  const [plantillas, setPlantillas] = useState<BateriaPlantilla[]>([]);
  const [pruebas, setPruebas] = useState<EvaluacionPruebaItem[]>([]);

  // PAI state
  const [paiCode, setPaiCode] = useState('');
  const [paiState, setPaiState] = useState({
    estado: 'BORRADOR',
    fechaElaboracion: new Date().toISOString().slice(0, 10),
    fechaRevision: '',
    fortalezasEstudiante: '',
    barrerasAprendizaje: '',
    apoyosAulaComun: '',
    apoyosAulaRecursos: '',
    dua: { representacion: '', expresion: '', compromiso: '' },
    especialistas: [{ especialidad: 'Educador/a Diferencial', profesional: '', horasSemanales: '4', modalidad: 'Aula Común y Recursos', objetivos: '' }],
    seguimiento: [{ periodo: '1° Semestre', fecha: '', nivelAvance: 'En desarrollo', observaciones: '' }],
  });

  // PACI state
  const [paciCode, setPaciCode] = useState('');
  const [paciState, setPaciState] = useState({
    estado: 'BORRADOR',
    tipoAdecuacion: 'ACCESO',
    fechaElaboracion: new Date().toISOString().slice(0, 10),
    acceso: { presentacion: '', respuesta: '', entorno: '', tiempoHorario: '' },
    oas: [{ asignatura: 'Lenguaje y Comunicación', oaOriginal: '', oaAdecuado: '', tipoAjuste: 'Graduación del nivel de complejidad', estrategias: '', evaluacion: '', logro: 'En desarrollo' }],
    criteriosPromocion: '',
    participacionFamilia: '',
  });

  // Tabulador state
  const [selectedCodigo, setSelectedCodigo] = useState('EVALUA');
  const [nombreBateria, setNombreBateria] = useState('');
  const [areaEvaluada, setAreaEvaluada] = useState('PSICOPEDAGOGICA');
  const [tipoEscala, setTipoEscala] = useState<'PORCENTAJE' | 'ESTANDAR_100'>('PORCENTAJE');
  const [fechaAplicacion, setFechaAplicacion] = useState(new Date().toISOString().slice(0, 10));
  const [subpruebas, setSubpruebas] = useState<SubpruebaRow[]>([]);
  const [observacionesClinicas, setObservacionesClinicas] = useState('');

  const applyPlantilla = (codigo: string, list: BateriaPlantilla[]) => {
    setSelectedCodigo(codigo);
    const p = list.find((x) => x.codigo === codigo);
    if (p) {
      setNombreBateria(p.nombre);
      setAreaEvaluada(p.areaEvaluada);
      setTipoEscala(p.tipoEscala);
      setSubpruebas(p.subpruebas.map((sp) => ({ nombre: sp.nombre, puntajeBruto: p.tipoEscala === 'ESTANDAR_100' ? 95 : 0, puntajeMaximo: sp.puntajeMaximo })));
    }
  };

  const load = async () => {
    setLoading(true);
    try {
      const { data } = await api.get(`/fase3/${expedienteId}/resumen`);
      setPlantillas(data.plantillasBaterias || []);
      setPruebas(data.pruebas || []);
      if (data.plantillasBaterias?.length && subpruebas.length === 0) {
        applyPlantilla('EVALUA', data.plantillasBaterias);
      }
      if (data.pai) {
        setPaiCode(data.pai.codigoVerificacion || '');
        setPaiState({
          estado: data.pai.estado || 'BORRADOR',
          fechaElaboracion: data.pai.fechaElaboracion ? data.pai.fechaElaboracion.slice(0, 10) : '',
          fechaRevision: data.pai.fechaRevision ? data.pai.fechaRevision.slice(0, 10) : '',
          fortalezasEstudiante: data.pai.fortalezasEstudiante || '',
          barrerasAprendizaje: data.pai.barrerasAprendizaje || '',
          apoyosAulaComun: data.pai.apoyosAulaComun || '',
          apoyosAulaRecursos: data.pai.apoyosAulaRecursos || '',
          dua: {
            representacion: data.pai.estrategiasDuaJson?.representacion || '',
            expresion: data.pai.estrategiasDuaJson?.expresion || '',
            compromiso: data.pai.estrategiasDuaJson?.compromiso || '',
          },
          especialistas:
            Array.isArray(data.pai.apoyosEspecialistasJson) && data.pai.apoyosEspecialistasJson.length > 0
              ? data.pai.apoyosEspecialistasJson
              : paiState.especialistas,
          seguimiento:
            Array.isArray(data.pai.seguimientoTrimestralJson) && data.pai.seguimientoTrimestralJson.length > 0
              ? data.pai.seguimientoTrimestralJson
              : paiState.seguimiento,
        });
      }
      if (data.paci) {
        setPaciCode(data.paci.codigoVerificacion || '');
        setPaciState({
          estado: data.paci.estado || 'BORRADOR',
          tipoAdecuacion: data.paci.tipoAdecuacion || 'ACCESO',
          fechaElaboracion: data.paci.fechaElaboracion ? data.paci.fechaElaboracion.slice(0, 10) : '',
          acceso: {
            presentacion: data.paci.criteriosAccesoJson?.presentacion || '',
            respuesta: data.paci.criteriosAccesoJson?.respuesta || '',
            entorno: data.paci.criteriosAccesoJson?.entorno || '',
            tiempoHorario: data.paci.criteriosAccesoJson?.tiempoHorario || '',
          },
          oas:
            Array.isArray(data.paci.asignaturasOaJson) && data.paci.asignaturasOaJson.length > 0
              ? data.paci.asignaturasOaJson
              : paciState.oas,
          criteriosPromocion: data.paci.criteriosPromocion || '',
          participacionFamilia: data.paci.participacionFamilia || '',
        });
      }
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    load();
  }, [expedienteId]);

  const savePai = async (estado: string) => {
    await api.put(`/fase3/${expedienteId}/pai`, {
      estado,
      fechaElaboracion: paiState.fechaElaboracion || null,
      fechaRevision: paiState.fechaRevision || null,
      fortalezasEstudiante: paiState.fortalezasEstudiante,
      barrerasAprendizaje: paiState.barrerasAprendizaje,
      apoyosAulaComun: paiState.apoyosAulaComun,
      apoyosAulaRecursos: paiState.apoyosAulaRecursos,
      estrategiasDuaJson: paiState.dua,
      apoyosEspecialistasJson: paiState.especialistas,
      seguimientoTrimestralJson: paiState.seguimiento,
    });
    onToast(`PAI guardado (${estado}).`);
    load();
  };

  const savePaci = async (estado: string) => {
    await api.put(`/fase3/${expedienteId}/paci`, {
      estado,
      tipoAdecuacion: paciState.tipoAdecuacion,
      fechaElaboracion: paciState.fechaElaboracion || null,
      criteriosAccesoJson: paciState.acceso,
      asignaturasOaJson: paciState.oas,
      criteriosPromocion: paciState.criteriosPromocion,
      participacionFamilia: paciState.participacionFamilia,
    });
    onToast(`PACI Decreto 83 guardado (${estado}).`);
    load();
  };

  const guardarPruebaTabulada = async (e: React.FormEvent) => {
    e.preventDefault();
    await api.post(`/fase3/${expedienteId}/pruebas`, {
      fechaAplicacion,
      codigoBateria: selectedCodigo,
      nombreBateria,
      areaEvaluada,
      tipoEscala,
      subpruebas: subpruebas.map((s) => ({
        nombre: s.nombre,
        puntajeBruto: Number(s.puntajeBruto) || 0,
        puntajeMaximo: Number(s.puntajeMaximo) || 100,
      })),
      observacionesClinicas,
    });
    setObservacionesClinicas('');
    onToast('Evaluación tabulada y registrada en el perfil del estudiante.');
    load();
  };

  const eliminarPrueba = async (pruebaId: number) => {
    await api.delete(`/fase3/${expedienteId}/pruebas/${pruebaId}`);
    onToast('Evaluación eliminada.');
    load();
  };

  if (loading) return <div className="py-10 text-center text-slate-500 text-sm">Cargando módulo...</div>;

  if (activeTab === 'pai') {
    return (
      <div className="bg-white rounded-xl border border-slate-200 p-6 space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b pb-4">
          <div>
            <h3 className="text-lg font-bold text-slate-900">Plan de Apoyo Individual (PAI) 2026</h3>
            <p className="text-xs text-slate-500">
              Estrategias DUA y distribución de horas/apoyos del equipo multidisciplinario {paiCode && `• QR: ${paiCode}`}
            </p>
          </div>
          <div className="flex gap-2">
            <button type="button" onClick={() => downloadSecureFile(`/fase3/${expedienteId}/export/pai/docx`, `PAI_${expedienteId}.docx`)} className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg border border-blue-300 text-blue-800 text-xs font-semibold hover:bg-blue-50 cursor-pointer">
              <Download className="w-3.5 h-3.5" /> PAI .DOCX
            </button>
            <button type="button" onClick={() => downloadSecureFile(`/fase3/${expedienteId}/export/pai/pdf`, `PAI_${expedienteId}.pdf`)} className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg border border-red-300 text-red-800 text-xs font-semibold hover:bg-red-50 cursor-pointer">
              <Download className="w-3.5 h-3.5" /> PAI .PDF con QR
            </button>
          </div>
        </div>

        <div className="grid md:grid-cols-2 gap-4 text-sm">
          <div>
            <label className="block text-xs font-semibold mb-1">Fecha Elaboración</label>
            <input type="date" value={paiState.fechaElaboracion} onChange={(e) => setPaiState({ ...paiState, fechaElaboracion: e.target.value })} className="w-full border rounded-lg px-3 py-2" />
          </div>
          <div>
            <label className="block text-xs font-semibold mb-1">Fecha Próxima Revisión</label>
            <input type="date" value={paiState.fechaRevision} onChange={(e) => setPaiState({ ...paiState, fechaRevision: e.target.value })} className="w-full border rounded-lg px-3 py-2" />
          </div>
          <div>
            <label className="block text-xs font-semibold mb-1">Fortalezas, Intereses y Recursos del Estudiante</label>
            <textarea rows={3} value={paiState.fortalezasEstudiante} onChange={(e) => setPaiState({ ...paiState, fortalezasEstudiante: e.target.value })} className="w-full border rounded-lg px-3 py-2" />
          </div>
          <div>
            <label className="block text-xs font-semibold mb-1">Barreras para el Aprendizaje y la Participación</label>
            <textarea rows={3} value={paiState.barrerasAprendizaje} onChange={(e) => setPaiState({ ...paiState, barrerasAprendizaje: e.target.value })} className="w-full border rounded-lg px-3 py-2" />
          </div>
        </div>

        <div className="space-y-3 border-t pt-4">
          <h4 className="font-bold text-sm text-blue-900">Estrategias DUA (Diseño Universal de Aprendizaje)</h4>
          <div className="grid md:grid-cols-3 gap-3 text-sm">
            <div>
              <label className="block text-xs font-semibold mb-1">1. Múltiples medios de Representación</label>
              <textarea rows={3} value={paiState.dua.representacion} onChange={(e) => setPaiState({ ...paiState, dua: { ...paiState.dua, representacion: e.target.value } })} className="w-full border rounded-lg px-3 py-2" placeholder="Apoyos visuales, pictogramas, audios..." />
            </div>
            <div>
              <label className="block text-xs font-semibold mb-1">2. Múltiples medios de Acción y Expresión</label>
              <textarea rows={3} value={paiState.dua.expresion} onChange={(e) => setPaiState({ ...paiState, dua: { ...paiState.dua, expresion: e.target.value } })} className="w-full border rounded-lg px-3 py-2" placeholder="Evaluación oral, organizadores gráficos..." />
            </div>
            <div>
              <label className="block text-xs font-semibold mb-1">3. Múltiples medios de Compromiso</label>
              <textarea rows={3} value={paiState.dua.compromiso} onChange={(e) => setPaiState({ ...paiState, dua: { ...paiState.dua, compromiso: e.target.value } })} className="w-full border rounded-lg px-3 py-2" placeholder="Anticipación, pausas activas, intereses..." />
            </div>
          </div>
          <div className="grid md:grid-cols-2 gap-3 text-sm">
            <div>
              <label className="block text-xs font-semibold mb-1">Apoyos en Aula Común (Co-docencia)</label>
              <textarea rows={2} value={paiState.apoyosAulaComun} onChange={(e) => setPaiState({ ...paiState, apoyosAulaComun: e.target.value })} className="w-full border rounded-lg px-3 py-2" />
            </div>
            <div>
              <label className="block text-xs font-semibold mb-1">Apoyos en Aula de Recursos</label>
              <textarea rows={2} value={paiState.apoyosAulaRecursos} onChange={(e) => setPaiState({ ...paiState, apoyosAulaRecursos: e.target.value })} className="w-full border rounded-lg px-3 py-2" />
            </div>
          </div>
        </div>

        <div className="space-y-3 border-t pt-4">
          <div className="flex items-center justify-between">
            <h4 className="font-bold text-sm text-blue-900">Organización de Apoyos por Especialista</h4>
            <button
              type="button"
              onClick={() =>
                setPaiState({
                  ...paiState,
                  especialistas: [...paiState.especialistas, { especialidad: '', profesional: '', horasSemanales: '2', modalidad: 'Aula de Recursos', objetivos: '' }],
                })
              }
              className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-blue-50 text-blue-800 text-xs font-semibold cursor-pointer"
            >
              <Plus className="w-3.5 h-3.5" /> Agregar Especialista
            </button>
          </div>
          {paiState.especialistas.map((esp, i) => (
            <div key={i} className="grid md:grid-cols-5 gap-2 p-3 rounded-lg bg-slate-50 border text-xs">
              <input placeholder="Especialidad (ej. Psicología)" value={esp.especialidad} onChange={(e) => { const next = [...paiState.especialistas]; next[i].especialidad = e.target.value; setPaiState({ ...paiState, especialistas: next }); }} className="border rounded px-2 py-1.5 bg-white" />
              <input placeholder="Profesional" value={esp.profesional} onChange={(e) => { const next = [...paiState.especialistas]; next[i].profesional = e.target.value; setPaiState({ ...paiState, especialistas: next }); }} className="border rounded px-2 py-1.5 bg-white" />
              <input placeholder="Hrs/sem" value={esp.horasSemanales} onChange={(e) => { const next = [...paiState.especialistas]; next[i].horasSemanales = e.target.value; setPaiState({ ...paiState, especialistas: next }); }} className="border rounded px-2 py-1.5 bg-white" />
              <input placeholder="Modalidad" value={esp.modalidad} onChange={(e) => { const next = [...paiState.especialistas]; next[i].modalidad = e.target.value; setPaiState({ ...paiState, especialistas: next }); }} className="border rounded px-2 py-1.5 bg-white" />
              <input placeholder="Objetivos prioritarios" value={esp.objetivos} onChange={(e) => { const next = [...paiState.especialistas]; next[i].objetivos = e.target.value; setPaiState({ ...paiState, especialistas: next }); }} className="border rounded px-2 py-1.5 bg-white" />
            </div>
          ))}
        </div>

        <div className="flex justify-end gap-2 pt-4 border-t">
          <button onClick={() => savePai('BORRADOR')} className="px-4 py-2 rounded-lg border text-sm font-semibold text-slate-700 cursor-pointer">
            Guardar Borrador
          </button>
          <button onClick={() => savePai('COMPLETADO')} className="inline-flex items-center gap-1.5 px-5 py-2 rounded-lg bg-blue-700 hover:bg-blue-800 text-white text-sm font-semibold cursor-pointer">
            <Save className="w-4 h-4" /> Guardar PAI Completado
          </button>
        </div>
      </div>
    );
  }

  if (activeTab === 'paci') {
    return (
      <div className="bg-white rounded-xl border border-slate-200 p-6 space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b pb-4">
          <div>
            <h3 className="text-lg font-bold text-slate-900">Plan de Adecuación Curricular Individual (PACI — Decreto 83)</h3>
            <p className="text-xs text-slate-500">
              Adecuaciones de Acceso y de Objetivos de Aprendizaje (OA) {paciCode && `• QR: ${paciCode}`}
            </p>
          </div>
          <div className="flex gap-2">
            <button type="button" onClick={() => downloadSecureFile(`/fase3/${expedienteId}/export/paci/docx`, `PACI_${expedienteId}.docx`)} className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg border border-blue-300 text-blue-800 text-xs font-semibold hover:bg-blue-50 cursor-pointer">
              <Download className="w-3.5 h-3.5" /> PACI .DOCX
            </button>
            <button type="button" onClick={() => downloadSecureFile(`/fase3/${expedienteId}/export/paci/pdf`, `PACI_${expedienteId}.pdf`)} className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg border border-red-300 text-red-800 text-xs font-semibold hover:bg-red-50 cursor-pointer">
              <Download className="w-3.5 h-3.5" /> PACI .PDF con QR
            </button>
          </div>
        </div>

        <div className="grid md:grid-cols-2 gap-4 text-sm">
          <div>
            <label className="block text-xs font-semibold mb-1">Tipo de Adecuación Curricular (Decreto 83)</label>
            <select value={paciState.tipoAdecuacion} onChange={(e) => setPaciState({ ...paciState, tipoAdecuacion: e.target.value })} className="w-full border rounded-lg px-3 py-2 bg-white">
              <option value="ACCESO">Adecuación Curricular de Acceso</option>
              <option value="OBJETIVOS_APRENDIZAJE">Adecuación en Objetivos de Aprendizaje (OA)</option>
              <option value="MIXTA">Mixta (Acceso + Objetivos de Aprendizaje)</option>
            </select>
          </div>
          <div>
            <label className="block text-xs font-semibold mb-1">Fecha de Elaboración</label>
            <input type="date" value={paciState.fechaElaboracion} onChange={(e) => setPaciState({ ...paciState, fechaElaboracion: e.target.value })} className="w-full border rounded-lg px-3 py-2" />
          </div>
        </div>

        <div className="space-y-3 border-t pt-4">
          <h4 className="font-bold text-sm text-blue-900">Adecuaciones Curriculares de Acceso (4 Dimensiones Decreto 83)</h4>
          <div className="grid md:grid-cols-2 gap-3 text-sm">
            <div>
              <label className="block text-xs font-semibold mb-1">Presentación de la información</label>
              <textarea rows={2} value={paciState.acceso.presentacion} onChange={(e) => setPaciState({ ...paciState, acceso: { ...paciState.acceso, presentacion: e.target.value } })} className="w-full border rounded-lg px-3 py-2" placeholder="Macrotipo, pictogramas, apoyos audiovisuales..." />
            </div>
            <div>
              <label className="block text-xs font-semibold mb-1">Formas de respuesta</label>
              <textarea rows={2} value={paciState.acceso.respuesta} onChange={(e) => setPaciState({ ...paciState, acceso: { ...paciState.acceso, respuesta: e.target.value } })} className="w-full border rounded-lg px-3 py-2" placeholder="Respuesta oral, teclado, calculadora, SAAC..." />
            </div>
            <div>
              <label className="block text-xs font-semibold mb-1">Entorno</label>
              <textarea rows={2} value={paciState.acceso.entorno} onChange={(e) => setPaciState({ ...paciState, acceso: { ...paciState.acceso, entorno: e.target.value } })} className="w-full border rounded-lg px-3 py-2" placeholder="Ubicación preferencial, reducción de ruido..." />
            </div>
            <div>
              <label className="block text-xs font-semibold mb-1">Organización del tiempo y horario</label>
              <textarea rows={2} value={paciState.acceso.tiempoHorario} onChange={(e) => setPaciState({ ...paciState, acceso: { ...paciState.acceso, tiempoHorario: e.target.value } })} className="w-full border rounded-lg px-3 py-2" placeholder="Tiempo adicional, pausas programadas..." />
            </div>
          </div>
        </div>

        <div className="space-y-3 border-t pt-4">
          <div className="flex items-center justify-between">
            <h4 className="font-bold text-sm text-blue-900">Adecuación de Objetivos de Aprendizaje (OA) por Asignatura</h4>
            <button
              type="button"
              onClick={() =>
                setPaciState({
                  ...paciState,
                  oas: [...paciState.oas, { asignatura: 'Matemática', oaOriginal: '', oaAdecuado: '', tipoAjuste: 'Priorización de OA básicos', estrategias: '', evaluacion: '', logro: 'En desarrollo' }],
                })
              }
              className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-blue-50 text-blue-800 text-xs font-semibold cursor-pointer"
            >
              <Plus className="w-3.5 h-3.5" /> Agregar OA
            </button>
          </div>
          {paciState.oas.map((oa, i) => (
            <div key={i} className="p-3.5 rounded-xl bg-slate-50 border space-y-2 text-xs">
              <div className="grid md:grid-cols-3 gap-2">
                <input placeholder="Asignatura" value={oa.asignatura} onChange={(e) => { const next = [...paciState.oas]; next[i].asignatura = e.target.value; setPaciState({ ...paciState, oas: next }); }} className="border rounded px-2 py-1.5 bg-white font-semibold" />
                <select value={oa.tipoAjuste} onChange={(e) => { const next = [...paciState.oas]; next[i].tipoAjuste = e.target.value; setPaciState({ ...paciState, oas: next }); }} className="border rounded px-2 py-1.5 bg-white">
                  <option value="Graduación del nivel de complejidad">Graduación del nivel de complejidad</option>
                  <option value="Priorización de OA básicos">Priorización de OA básicos</option>
                  <option value="Temporalización">Temporalización</option>
                  <option value="Enriquecimiento del currículum">Enriquecimiento del currículum</option>
                  <option value="Eliminación de aprendizajes">Eliminación de aprendizajes</option>
                </select>
                <select value={oa.logro} onChange={(e) => { const next = [...paciState.oas]; next[i].logro = e.target.value; setPaciState({ ...paciState, oas: next }); }} className="border rounded px-2 py-1.5 bg-white">
                  <option value="Logrado">Logrado</option>
                  <option value="En desarrollo">En desarrollo</option>
                  <option value="En inicio">En inicio</option>
                </select>
              </div>
              <div className="grid md:grid-cols-2 gap-2">
                <textarea rows={2} placeholder="OA Base del currículum nacional" value={oa.oaOriginal} onChange={(e) => { const next = [...paciState.oas]; next[i].oaOriginal = e.target.value; setPaciState({ ...paciState, oas: next }); }} className="border rounded px-2 py-1.5 bg-white" />
                <textarea rows={2} placeholder="OA Adecuado para el estudiante" value={oa.oaAdecuado} onChange={(e) => { const next = [...paciState.oas]; next[i].oaAdecuado = e.target.value; setPaciState({ ...paciState, oas: next }); }} className="border rounded px-2 py-1.5 bg-white" />
              </div>
            </div>
          ))}
        </div>

        <div className="grid md:grid-cols-2 gap-3 text-sm border-t pt-4">
          <div>
            <label className="block text-xs font-semibold mb-1">Criterios de Evaluación y Promoción</label>
            <textarea rows={2} value={paciState.criteriosPromocion} onChange={(e) => setPaciState({ ...paciState, criteriosPromocion: e.target.value })} className="w-full border rounded-lg px-3 py-2" />
          </div>
          <div>
            <label className="block text-xs font-semibold mb-1">Participación y Acuerdos con la Familia</label>
            <textarea rows={2} value={paciState.participacionFamilia} onChange={(e) => setPaciState({ ...paciState, participacionFamilia: e.target.value })} className="w-full border rounded-lg px-3 py-2" />
          </div>
        </div>

        <div className="flex justify-end gap-2 pt-4 border-t">
          <button onClick={() => savePaci('BORRADOR')} className="px-4 py-2 rounded-lg border text-sm font-semibold text-slate-700 cursor-pointer">
            Guardar Borrador
          </button>
          <button onClick={() => savePaci('COMPLETADO')} className="inline-flex items-center gap-1.5 px-5 py-2 rounded-lg bg-purple-700 hover:bg-purple-800 text-white text-sm font-semibold cursor-pointer">
            <Save className="w-4 h-4" /> Guardar PACI Completado
          </button>
        </div>
      </div>
    );
  }

  // TAB: TABULADOR DE PRUEBAS Y PERFIL DE RENDIMIENTO
  return (
    <div className="space-y-5">
      <form onSubmit={guardarPruebaTabulada} className="bg-white rounded-xl border border-slate-200 p-6 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b pb-3">
          <div>
            <h3 className="text-lg font-bold text-slate-900">Tabulador de Baterías y Pruebas PIE</h3>
            <p className="text-xs text-slate-500">
              Cálculo automático de porcentajes de logro, categorías cualitativas (Logrado / Medianamente Logrado / En Desarrollo / Por Lograr) y puntajes estándar (WISC-V).
            </p>
          </div>
        </div>

        <div className="grid md:grid-cols-3 gap-3 text-sm">
          <div className="md:col-span-2">
            <label className="block text-xs font-semibold mb-1">Plantilla de Batería / Instrumento</label>
            <select value={selectedCodigo} onChange={(e) => applyPlantilla(e.target.value, plantillas)} className="w-full border rounded-lg px-3 py-2 bg-white">
              {plantillas.map((p) => (
                <option key={p.codigo} value={p.codigo}>
                  {p.nombre} ({p.tipoEscala === 'ESTANDAR_100' ? 'Escala Estándar M=100' : 'Porcentaje de Logro'})
                </option>
              ))}
            </select>
          </div>
          <div>
            <label className="block text-xs font-semibold mb-1">Fecha de Aplicación</label>
            <input type="date" value={fechaAplicacion} onChange={(e) => setFechaAplicacion(e.target.value)} className="w-full border rounded-lg px-3 py-2" />
          </div>
        </div>

        <div className="border rounded-xl overflow-hidden">
          <table className="w-full text-xs">
            <thead className="bg-slate-50 border-b text-slate-600 text-left">
              <tr>
                <th className="p-2.5">Subprueba / Área Evaluada</th>
                <th className="p-2.5 w-28">{tipoEscala === 'ESTANDAR_100' ? 'Puntaje Comp.' : 'Puntaje Bruto'}</th>
                <th className="p-2.5 w-28">{tipoEscala === 'ESTANDAR_100' ? 'Máximo Ref.' : 'Puntaje Máx.'}</th>
                <th className="p-2.5 w-24 text-center">Resultado</th>
                <th className="p-2.5 w-40">Categoría Automática</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {subpruebas.map((sp, i) => {
                const prev = calcPreview(sp.puntajeBruto, sp.puntajeMaximo, tipoEscala);
                return (
                  <tr key={i}>
                    <td className="p-2">
                      <input
                        value={sp.nombre}
                        onChange={(e) => {
                          const next = [...subpruebas];
                          next[i].nombre = e.target.value;
                          setSubpruebas(next);
                        }}
                        className="w-full border rounded px-2 py-1"
                      />
                    </td>
                    <td className="p-2">
                      <input
                        type="number"
                        step="0.5"
                        value={sp.puntajeBruto}
                        onChange={(e) => {
                          const next = [...subpruebas];
                          next[i].puntajeBruto = Number(e.target.value);
                          setSubpruebas(next);
                        }}
                        className="w-full border rounded px-2 py-1 font-semibold text-blue-800"
                      />
                    </td>
                    <td className="p-2">
                      <input
                        type="number"
                        value={sp.puntajeMaximo}
                        onChange={(e) => {
                          const next = [...subpruebas];
                          next[i].puntajeMaximo = Number(e.target.value);
                          setSubpruebas(next);
                        }}
                        className="w-full border rounded px-2 py-1 text-slate-600"
                      />
                    </td>
                    <td className="p-2 text-center font-bold text-slate-900">{prev.valor}</td>
                    <td className="p-2">
                      <span className="px-2 py-0.5 rounded bg-blue-50 text-blue-800 font-semibold">{prev.cat}</span>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-2">
          <button
            type="button"
            onClick={() => setSubpruebas([...subpruebas, { nombre: 'Nueva subprueba', puntajeBruto: 0, puntajeMaximo: 100 }])}
            className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-slate-100 text-slate-700 text-xs font-semibold cursor-pointer"
          >
            <Plus className="w-3.5 h-3.5" /> Agregar Subprueba
          </button>
          <button type="submit" className="inline-flex items-center gap-1.5 px-5 py-2 rounded-lg bg-blue-700 hover:bg-blue-800 text-white text-sm font-semibold cursor-pointer">
            <BarChart3 className="w-4 h-4" /> Guardar y Tabular Evaluación
          </button>
        </div>

        <textarea
          rows={2}
          value={observacionesClinicas}
          onChange={(e) => setObservacionesClinicas(e.target.value)}
          placeholder="Observaciones cualitativas de la aplicación (conducta observada, fatiga, apoyos utilizados)..."
          className="w-full border rounded-lg px-3 py-2 text-sm"
        />
      </form>

      {/* Historial y perfiles gráficos de pruebas tabuladas */}
      <div className="space-y-4">
        {pruebas.map((pr) => (
          <div key={pr.id} className="bg-white rounded-xl border border-slate-200 p-5 space-y-4">
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div>
                <div className="flex items-center gap-2">
                  <span className="px-2 py-0.5 rounded bg-indigo-100 text-indigo-800 text-xs font-bold">{pr.areaEvaluada}</span>
                  <h4 className="font-bold text-slate-900">{pr.nombreBateria}</h4>
                </div>
                <p className="text-xs text-slate-500 mt-0.5">
                  Aplicada el {new Date(pr.fechaAplicacion).toLocaleDateString('es-CL')} por {pr.profesional.nombreIdentidad} ({LABEL_ESPECIALIDAD[pr.profesional.especialidad] || pr.profesional.especialidad})
                </p>
              </div>
              <div className="flex items-center gap-3">
                <div className="text-right">
                  <p className="text-lg font-bold text-blue-800">
                    {pr.puntajeGlobal}
                    {pr.tipoEscala === 'PORCENTAJE' ? '%' : ' pts'}
                  </p>
                  <p className="text-[11px] font-semibold text-emerald-700">{pr.categoriaGlobal}</p>
                </div>
                <button onClick={() => eliminarPrueba(pr.id)} className="p-2 text-slate-400 hover:text-red-600 cursor-pointer" title="Eliminar">
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </div>

            <div className="h-52">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={pr.subpruebasJson}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                  <XAxis dataKey="nombre" tick={{ fontSize: 10 }} interval={0} angle={-12} textAnchor="end" height={52} />
                  <YAxis domain={[0, pr.tipoEscala === 'ESTANDAR_100' ? 150 : 100]} tick={{ fontSize: 11 }} />
                  <Tooltip />
                  <Bar dataKey="porcentajeLogro" name={pr.tipoEscala === 'ESTANDAR_100' ? 'Puntaje Compuesto' : '% Logro'} fill="#2563eb" radius={[6, 6, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>

            {pr.observacionesClinicas && <p className="text-xs text-slate-600 bg-slate-50 p-3 rounded-lg border">{pr.observacionesClinicas}</p>}
          </div>
        ))}
        {pruebas.length === 0 && (
          <div className="bg-white rounded-xl border border-slate-200 p-8 text-center text-slate-400 text-sm">
            Aún no hay evaluaciones tabuladas para este estudiante. Selecciona una plantilla arriba para comenzar.
          </div>
        )}
      </div>
    </div>
  );
};
