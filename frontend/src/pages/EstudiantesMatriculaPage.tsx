import React, { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  GraduationCap,
  Search,
  Pencil,
  FolderOpen,
  X,
  UserCheck,
  ChevronLeft,
  ChevronRight,
} from 'lucide-react';
import { api } from '../api';
import { useAuth } from '../context/AuthContext';

interface EstudianteRow {
  id: number;
  rutOipe: string;
  nombreIdentidad: string;
  nombreSocial?: string | null;
  fechaNacimiento: string;
  cursoActual: string;
  establecimientoId: number;
  establecimiento: { id: number; codigo: string; rbd?: string | null; nombre: string };
  expedientes: { id: number; tipoNee: string; codigoDiagnostico: string; diagnosticoSinSiglas: string }[];
}

interface EstudiantesResponse {
  items: EstudianteRow[];
  pagination: { page: number; pageSize: number; total: number; totalPages: number };
  resumen: { totalMatricula: number; totalPie: number; totalNoPie: number };
  cursos: string[];
}

export const EstudiantesMatriculaPage: React.FC = () => {
  const { user, catalogos, selectedSedeId } = useAuth();
  const navigate = useNavigate();

  const [items, setItems] = useState<EstudianteRow[]>([]);
  const [resumen, setResumen] = useState({ totalMatricula: 0, totalPie: 0, totalNoPie: 0 });
  const [pagination, setPagination] = useState({ page: 1, pageSize: 50, total: 0, totalPages: 1 });
  const [cursos, setCursos] = useState<string[]>([]);
  const [loading, setLoading] = useState(true);

  const [search, setSearch] = useState('');
  const [cursoFiltro, setCursoFiltro] = useState('');
  const [estadoPie, setEstadoPie] = useState<'all' | 'pie' | 'no_pie'>('all');
  const [page, setPage] = useState(1);

  // Modal Editar ficha
  const [editing, setEditing] = useState<EstudianteRow | null>(null);
  const [form, setForm] = useState({ nombreIdentidad: '', nombreSocial: '', fechaNacimiento: '', cursoActual: '', establecimientoId: 0 });

  // Modal Activar en PIE 2026
  const [activating, setActivating] = useState<EstudianteRow | null>(null);
  const [pieForm, setPieForm] = useState({
    codigoDiagnostico: 'DEA',
    diagnosticoSinSiglas: 'Dificultades Específicas del Aprendizaje',
    fechaEmisionDiagnostico: new Date().toISOString().slice(0, 10),
    cursoNivel: '',
  });
  const [savingPie, setSavingPie] = useState(false);
  const [pieErr, setPieErr] = useState('');

  const load = (targetPage = page) => {
    setLoading(true);
    const params: Record<string, unknown> = {
      page: targetPage,
      pageSize: 50,
      estadoPie,
    };
    if (selectedSedeId) params.establecimientoId = selectedSedeId;
    if (cursoFiltro) params.curso = cursoFiltro;
    if (search.trim()) params.search = search.trim();

    api
      .get<EstudiantesResponse>('/matricula/estudiantes', { params })
      .then((r) => {
        setItems(r.data.items);
        setPagination(r.data.pagination);
        setResumen(r.data.resumen);
        setCursos(r.data.cursos);
      })
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    setPage(1);
    setCursoFiltro('');
  }, [selectedSedeId]);

  useEffect(() => {
    load(page);
  }, [selectedSedeId, cursoFiltro, estadoPie, page]);

  const openEdit = (est: EstudianteRow) => {
    setEditing(est);
    setForm({
      nombreIdentidad: est.nombreIdentidad,
      nombreSocial: est.nombreSocial || '',
      fechaNacimiento: est.fechaNacimiento ? est.fechaNacimiento.slice(0, 10) : '',
      cursoActual: est.cursoActual,
      establecimientoId: est.establecimientoId,
    });
  };

  const handleSaveEdit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editing) return;
    await api.put(`/matricula/estudiantes/${editing.id}`, form);
    setEditing(null);
    load(page);
  };

  const openActivatePie = (est: EstudianteRow) => {
    setActivating(est);
    setPieErr('');
    setPieForm({
      codigoDiagnostico: 'DEA',
      diagnosticoSinSiglas: 'Dificultades Específicas del Aprendizaje',
      fechaEmisionDiagnostico: new Date().toISOString().slice(0, 10),
      cursoNivel: est.cursoActual,
    });
  };

  const handleDiagChange = (codigo: string) => {
    const def = catalogos?.diagnosticos.find((d) => d.codigo === codigo);
    setPieForm((prev) => ({
      ...prev,
      codigoDiagnostico: codigo,
      diagnosticoSinSiglas: def?.nombreOficialSinSiglas || prev.diagnosticoSinSiglas,
    }));
  };

  const handleActivatePie = async (e: React.FormEvent, abrirCarpeta: boolean) => {
    e.preventDefault();
    if (!activating) return;
    setSavingPie(true);
    setPieErr('');
    try {
      const { data } = await api.post(`/matricula/estudiantes/${activating.id}/activar-pie`, pieForm);
      setActivating(null);
      if (abrirCarpeta && data?.id) {
        navigate(`/expedientes/${data.id}`);
      } else {
        load(page);
      }
    } catch (err: unknown) {
      const msg = (err as { response?: { data?: { error?: string } } })?.response?.data?.error;
      setPieErr(msg || 'No fue posible activar al estudiante en PIE.');
    } finally {
      setSavingPie(false);
    }
  };

  const canActivate = user?.rol === 'ADMIN_CMDS' || user?.rol === 'COORDINADOR_PIE' || user?.rol === 'ESPECIALISTA';

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-[#016098] flex items-center gap-2">
            <GraduationCap className="w-6 h-6 text-[#39BABD]" /> Matrícula — Estudiantes del Establecimiento
          </h2>
          <p className="text-sm text-slate-500">
            Matrícula general por establecimiento y curso. Activa en 1 clic a cualquier estudiante regular para abrir su Carpeta PIE 2026.
          </p>
        </div>
        <Link to="/expedientes" className="px-4 py-2 rounded-lg bg-[#016098] hover:bg-[#024a8d] text-white text-sm font-semibold">
          Ir a Carpetas PIE Activas
        </Link>
      </div>

      {/* KPIs Matrícula vs PIE */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <button
          type="button"
          onClick={() => { setEstadoPie('all'); setPage(1); }}
          className={`text-left p-4 rounded-xl border transition cursor-pointer ${estadoPie === 'all' ? 'bg-[#016098] text-white border-[#016098] shadow' : 'bg-white border-slate-200 hover:border-[#016098]'}`}
        >
          <p className={`text-xs font-bold ${estadoPie === 'all' ? 'text-blue-100' : 'text-slate-500'}`}>TOTAL MATRÍCULA</p>
          <p className="text-2xl font-bold mt-0.5">{resumen.totalMatricula.toLocaleString('es-CL')}</p>
        </button>
        <button
          type="button"
          onClick={() => { setEstadoPie('pie'); setPage(1); }}
          className={`text-left p-4 rounded-xl border transition cursor-pointer ${estadoPie === 'pie' ? 'bg-emerald-700 text-white border-emerald-700 shadow' : 'bg-white border-slate-200 hover:border-emerald-600'}`}
        >
          <p className={`text-xs font-bold ${estadoPie === 'pie' ? 'text-emerald-100' : 'text-slate-500'}`}>ACTIVOS EN PIE 2026</p>
          <p className="text-2xl font-bold mt-0.5">{resumen.totalPie.toLocaleString('es-CL')}</p>
        </button>
        <button
          type="button"
          onClick={() => { setEstadoPie('no_pie'); setPage(1); }}
          className={`text-left p-4 rounded-xl border transition cursor-pointer ${estadoPie === 'no_pie' ? 'bg-[#39BABD] text-white border-[#39BABD] shadow' : 'bg-white border-slate-200 hover:border-[#39BABD]'}`}
        >
          <p className={`text-xs font-bold ${estadoPie === 'no_pie' ? 'text-white/90' : 'text-slate-500'}`}>REGULARES (DISPONIBLES PARA ACTIVAR PIE)</p>
          <p className="text-2xl font-bold mt-0.5">{resumen.totalNoPie.toLocaleString('es-CL')}</p>
        </button>
      </div>

      {/* Filtros */}
      <div className="bg-white p-3.5 rounded-xl border border-slate-200 flex flex-wrap items-center gap-2.5">
        <div className="relative flex-1 min-w-[220px]">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === 'Enter') {
                setPage(1);
                load(1);
              }
            }}
            placeholder="Buscar por RUN/IPE o nombre del estudiante..."
            className="w-full pl-9 pr-3 py-2 border rounded-lg text-sm"
          />
        </div>
        <select
          value={cursoFiltro}
          onChange={(e) => { setCursoFiltro(e.target.value); setPage(1); }}
          className="border rounded-lg px-3 py-2 text-sm bg-white max-w-xs"
        >
          <option value="">Todos los cursos ({cursos.length})</option>
          {cursos.map((c) => (
            <option key={c} value={c}>{c}</option>
          ))}
        </select>
        <button
          onClick={() => { setPage(1); load(1); }}
          className="px-4 py-2 rounded-lg bg-slate-800 hover:bg-slate-900 text-white text-sm font-semibold cursor-pointer"
        >
          Buscar
        </button>
      </div>

      {/* Tabla */}
      <div className="bg-white rounded-xl border border-slate-200 overflow-x-auto">
        <table className="w-full text-sm">
          <thead className="bg-slate-50 border-b text-xs text-slate-500 text-left">
            <tr>
              <th className="p-3">RUN / IPE</th>
              <th className="p-3">Estudiante</th>
              <th className="p-3">Establecimiento</th>
              <th className="p-3">Curso</th>
              <th className="p-3">Estado PIE 2026</th>
              <th className="p-3 text-right">Acciones</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {loading ? (
              <tr>
                <td colSpan={6} className="p-8 text-center text-slate-400 text-sm">Cargando matrícula...</td>
              </tr>
            ) : (
              items.map((est) => {
                const exp2026 = est.expedientes[0];
                return (
                  <tr key={est.id} className="hover:bg-slate-50">
                    <td className="p-3 font-mono text-xs font-semibold text-slate-700">{est.rutOipe}</td>
                    <td className="p-3">
                      <p className="font-semibold text-slate-900">{est.nombreIdentidad}</p>
                      {est.nombreSocial && <p className="text-xs text-slate-500">Nombre social: {est.nombreSocial}</p>}
                    </td>
                    <td className="p-3 text-xs">
                      <span className="font-bold text-[#016098]">{est.establecimiento.codigo}</span>{' '}
                      <span className="text-slate-600">{est.establecimiento.nombre}</span>
                    </td>
                    <td className="p-3 text-xs font-semibold text-slate-700">{est.cursoActual}</td>
                    <td className="p-3">
                      {exp2026 ? (
                        <span className={`px-2 py-0.5 rounded text-xs font-bold ${exp2026.tipoNee === 'NEEP' ? 'bg-purple-100 text-purple-800' : 'bg-emerald-100 text-emerald-800'}`}>
                          PIE {exp2026.tipoNee} • {exp2026.codigoDiagnostico}
                        </span>
                      ) : (
                        <span className="px-2 py-0.5 rounded bg-slate-100 text-slate-500 text-xs font-medium">
                          Regular (No PIE)
                        </span>
                      )}
                    </td>
                    <td className="p-3 text-right">
                      <div className="inline-flex gap-1.5">
                        <button onClick={() => openEdit(est)} className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-slate-100 text-slate-700 hover:bg-slate-200 text-xs font-semibold cursor-pointer">
                          <Pencil className="w-3.5 h-3.5" /> Editar
                        </button>
                        {exp2026 ? (
                          <Link to={`/expedientes/${exp2026.id}`} className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-blue-50 text-[#016098] hover:bg-[#016098] hover:text-white text-xs font-semibold transition">
                            <FolderOpen className="w-3.5 h-3.5" /> Abrir Carpeta PIE
                          </Link>
                        ) : (
                          canActivate && (
                            <button
                              onClick={() => openActivatePie(est)}
                              className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-semibold cursor-pointer transition"
                            >
                              <UserCheck className="w-3.5 h-3.5" /> + Activar en PIE
                            </button>
                          )
                        )}
                      </div>
                    </td>
                  </tr>
                );
              })
            )}
            {!loading && items.length === 0 && (
              <tr>
                <td colSpan={6} className="p-8 text-center text-slate-400 text-sm">
                  No se encontraron estudiantes con los filtros actuales.
                </td>
              </tr>
            )}
          </tbody>
        </table>

        {/* Paginación */}
        <div className="px-4 py-3 bg-slate-50 border-t flex flex-wrap items-center justify-between gap-2 text-xs text-slate-600">
          <span>
            Mostrando <strong>{items.length}</strong> de <strong>{pagination.total.toLocaleString('es-CL')}</strong> estudiantes
          </span>
          <div className="flex items-center gap-2">
            <button
              disabled={page <= 1}
              onClick={() => setPage((p) => Math.max(1, p - 1))}
              className="inline-flex items-center gap-1 px-2.5 py-1 rounded border bg-white disabled:opacity-40 cursor-pointer"
            >
              <ChevronLeft className="w-3.5 h-3.5" /> Anterior
            </button>
            <span className="font-semibold">
              Página {pagination.page} de {pagination.totalPages}
            </span>
            <button
              disabled={page >= pagination.totalPages}
              onClick={() => setPage((p) => Math.min(pagination.totalPages, p + 1))}
              className="inline-flex items-center gap-1 px-2.5 py-1 rounded border bg-white disabled:opacity-40 cursor-pointer"
            >
              Siguiente <ChevronRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>

      {/* Modal Activar en PIE 2026 */}
      {activating && (
        <div className="fixed inset-0 bg-slate-900/50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-2xl max-w-lg w-full p-6 shadow-xl space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <span className="px-2 py-0.5 rounded bg-emerald-100 text-emerald-800 text-[11px] font-bold">Activación PIE 2026</span>
                <h3 className="text-lg font-bold text-[#016098] mt-1">{activating.nombreIdentidad}</h3>
                <p className="text-xs text-slate-500">
                  {activating.establecimiento.codigo} — {activating.establecimiento.nombre} • RUN: {activating.rutOipe}
                </p>
              </div>
              <button onClick={() => setActivating(null)} className="text-slate-400 hover:text-slate-700 cursor-pointer"><X className="w-5 h-5" /></button>
            </div>

            {pieErr && <div className="p-3 rounded-lg bg-red-50 text-red-700 text-xs">{pieErr}</div>}

            <form onSubmit={(e) => handleActivatePie(e, true)} className="space-y-3 text-sm">
              <div>
                <label className="block text-xs font-semibold mb-1">Diagnóstico Decreto 170 *</label>
                <select
                  value={pieForm.codigoDiagnostico}
                  onChange={(e) => handleDiagChange(e.target.value)}
                  className="w-full border rounded-lg px-3 py-2 bg-white"
                >
                  {catalogos?.diagnosticos.map((d) => (
                    <option key={d.codigo} value={d.codigo}>
                      [{d.tipoNee}] {d.nombreCorto}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-xs font-semibold mb-1">Diagnóstico sin siglas (para informes oficiales) *</label>
                <input
                  required
                  value={pieForm.diagnosticoSinSiglas}
                  onChange={(e) => setPieForm({ ...pieForm, diagnosticoSinSiglas: e.target.value })}
                  className="w-full border rounded-lg px-3 py-2"
                />
              </div>
              <div className="grid sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold mb-1">Curso 2026 *</label>
                  <input
                    required
                    value={pieForm.cursoNivel}
                    onChange={(e) => setPieForm({ ...pieForm, cursoNivel: e.target.value })}
                    className="w-full border rounded-lg px-3 py-2"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold mb-1">Fecha emisión diagnóstico</label>
                  <input
                    type="date"
                    value={pieForm.fechaEmisionDiagnostico}
                    onChange={(e) => setPieForm({ ...pieForm, fechaEmisionDiagnostico: e.target.value })}
                    className="w-full border rounded-lg px-3 py-2"
                  />
                </div>
              </div>

              <div className="flex flex-wrap justify-end gap-2 pt-3 border-t">
                <button type="button" onClick={() => setActivating(null)} className="px-4 py-2 rounded-lg border text-xs font-semibold cursor-pointer">
                  Cancelar
                </button>
                <button
                  type="button"
                  disabled={savingPie}
                  onClick={(e) => handleActivatePie(e, false)}
                  className="px-4 py-2 rounded-lg bg-slate-800 hover:bg-slate-900 text-white text-xs font-semibold cursor-pointer"
                >
                  Activar y seguir en lista
                </button>
                <button
                  type="submit"
                  disabled={savingPie}
                  className="px-4 py-2 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold cursor-pointer"
                >
                  {savingPie ? 'Activando...' : 'Activar y Abrir Carpeta PIE'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Modal Editar ficha estudiante */}
      {editing && (
        <div className="fixed inset-0 bg-slate-900/50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-2xl max-w-lg w-full p-6 shadow-xl space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-bold text-[#016098]">Editar Ficha del Estudiante</h3>
              <button onClick={() => setEditing(null)} className="text-slate-400 hover:text-slate-700 cursor-pointer"><X className="w-5 h-5" /></button>
            </div>
            <form onSubmit={handleSaveEdit} className="space-y-3 text-sm">
              <div>
                <label className="block text-xs font-semibold mb-1">Nombre de Identidad *</label>
                <input required value={form.nombreIdentidad} onChange={(e) => setForm({ ...form, nombreIdentidad: e.target.value })} className="w-full border rounded-lg px-3 py-2" />
              </div>
              <div className="grid sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold mb-1">Nombre Social</label>
                  <input value={form.nombreSocial} onChange={(e) => setForm({ ...form, nombreSocial: e.target.value })} className="w-full border rounded-lg px-3 py-2" />
                </div>
                <div>
                  <label className="block text-xs font-semibold mb-1">Fecha Nacimiento</label>
                  <input type="date" value={form.fechaNacimiento} onChange={(e) => setForm({ ...form, fechaNacimiento: e.target.value })} className="w-full border rounded-lg px-3 py-2" />
                </div>
              </div>
              <div className="grid sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold mb-1">Curso Actual</label>
                  <input required value={form.cursoActual} onChange={(e) => setForm({ ...form, cursoActual: e.target.value })} className="w-full border rounded-lg px-3 py-2" />
                </div>
                <div>
                  <label className="block text-xs font-semibold mb-1">Establecimiento</label>
                  <select value={form.establecimientoId} onChange={(e) => setForm({ ...form, establecimientoId: Number(e.target.value) })} className="w-full border rounded-lg px-3 py-2 bg-white">
                    {catalogos?.establecimientos.map((e) => (
                      <option key={e.id} value={e.id}>{e.codigo} — {e.nombre}</option>
                    ))}
                  </select>
                </div>
              </div>
              <div className="flex justify-end gap-2 pt-3 border-t">
                <button type="button" onClick={() => setEditing(null)} className="px-4 py-2 rounded-lg border cursor-pointer">Cancelar</button>
                <button type="submit" className="px-5 py-2 rounded-lg bg-[#016098] text-white font-semibold cursor-pointer">Guardar Cambios</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
