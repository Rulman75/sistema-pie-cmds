import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Plus, Search, FolderOpen, X, ChevronLeft, ChevronRight } from 'lucide-react';
import { api } from '../api';
import { useAuth } from '../context/AuthContext';

interface ExpedienteItem {
  id: number;
  cursoNivel: string;
  tipoNee: 'NEET' | 'NEEP';
  codigoDiagnostico: string;
  diagnosticoSinSiglas: string;
  estadoProceso: string;
  estudiante: { id: number; rutOipe: string; nombreIdentidad: string; nombreSocial?: string | null };
  establecimiento: { id: number; codigo: string; nombre: string };
  informePsicopedagogico?: { estadoBloqueEspecialista: string; estadoBloqueDocente: string } | null;
  informeFamilia?: { estado: string } | null;
  formularioReevaluacion?: { estado: string; decisionFinal: string } | null;
}

interface ExpedientesResponse {
  items: ExpedienteItem[];
  pagination: { page: number; pageSize: number; total: number; totalPages: number };
}

function StatusPill({ status, label }: { status?: string; label: string }) {
  const colors: Record<string, string> = {
    COMPLETADO: 'bg-emerald-50 text-emerald-700 border-emerald-200',
    REVISADO: 'bg-emerald-100 text-emerald-800 border-emerald-300',
    BORRADOR: 'bg-amber-50 text-amber-700 border-amber-200',
    PENDIENTE: 'bg-slate-100 text-slate-500 border-slate-200',
  };
  return (
    <span className={`px-2 py-0.5 rounded-md text-[11px] font-medium border ${colors[status || 'PENDIENTE'] || colors.PENDIENTE}`}>
      {label}: {status || 'PENDIENTE'}
    </span>
  );
}

export const ExpedientesPage: React.FC = () => {
  const { user, catalogos, selectedSedeId } = useAuth();
  const [items, setItems] = useState<ExpedienteItem[]>([]);
  const [pagination, setPagination] = useState({ page: 1, pageSize: 40, total: 0, totalPages: 1 });
  const [page, setPage] = useState(1);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [tipoNee, setTipoNee] = useState('');
  const [soloMisCasos, setSoloMisCasos] = useState(false);
  const [showModal, setShowModal] = useState(false);

  const [form, setForm] = useState({
    rutOipe: '',
    nombreIdentidad: '',
    nombreSocial: '',
    fechaNacimiento: '',
    establecimientoId: '',
    cursoNivel: '',
    codigoDiagnostico: 'DEA',
    diagnosticoSinSiglas: 'Dificultades Específicas del Aprendizaje',
    apoderadoNombre: '',
    apoderadoRut: '',
    apoderadoTelefono: '',
    apoderadoRelacion: 'Madre',
  });
  const [saving, setSaving] = useState(false);
  const [errMsg, setErrMsg] = useState('');

  const load = (targetPage = page) => {
    setLoading(true);
    const params: Record<string, unknown> = {
      anioEscolar: 2026,
      page: targetPage,
      pageSize: 40,
    };
    if (selectedSedeId) params.establecimientoId = selectedSedeId;
    if (search.trim()) params.search = search.trim();
    if (tipoNee) params.tipoNee = tipoNee;
    if (soloMisCasos) params.soloMisCasos = true;
    api
      .get<ExpedientesResponse>('/expedientes', { params })
      .then((r) => {
        setItems(r.data.items);
        setPagination(r.data.pagination);
      })
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    setPage(1);
    load(1);
  }, [selectedSedeId, tipoNee, soloMisCasos]);

  const handleDiagChange = (codigo: string) => {
    const found = catalogos?.diagnosticos.find((d) => d.codigo === codigo);
    setForm((f) => ({
      ...f,
      codigoDiagnostico: codigo,
      diagnosticoSinSiglas: found?.nombreOficialSinSiglas || f.diagnosticoSinSiglas,
    }));
  };

  const handleCreate = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    setErrMsg('');
    try {
      const estId = Number(form.establecimientoId || selectedSedeId || catalogos?.establecimientos[0]?.id);
      await api.post('/expedientes', {
        rutOipe: form.rutOipe,
        nombreIdentidad: form.nombreIdentidad,
        nombreSocial: form.nombreSocial,
        fechaNacimiento: form.fechaNacimiento,
        establecimientoId: estId,
        cursoNivel: form.cursoNivel,
        codigoDiagnostico: form.codigoDiagnostico,
        diagnosticoSinSiglas: form.diagnosticoSinSiglas,
        apoderadoJson: {
          nombreIdentidad: form.apoderadoNombre,
          rutPasaporte: form.apoderadoRut,
          telefono: form.apoderadoTelefono,
          relacion: form.apoderadoRelacion,
        },
      });
      setShowModal(false);
      load();
    } catch (err: unknown) {
      const msg = (err as { response?: { data?: { error?: string } } })?.response?.data?.error;
      setErrMsg(msg || 'Error al crear expediente.');
    } finally {
      setSaving(false);
    }
  };

  const canCreate = user?.rol === 'ADMIN_CMDS' || user?.rol === 'COORDINADOR_PIE' || user?.rol === 'ESPECIALISTA';

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-slate-900">Carpetas Digitales de Estudiantes PIE</h2>
          <p className="text-sm text-slate-500">
            Cada carpeta permite el trabajo simultáneo del equipo multidisciplinario y el docente de aula regular.
          </p>
        </div>
        {canCreate && (
          <button
            onClick={() => setShowModal(true)}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-blue-700 hover:bg-blue-800 text-white text-sm font-semibold cursor-pointer transition"
          >
            <Plus className="w-4 h-4" />
            Nuevo Estudiante PIE
          </button>
        )}
      </div>

      <div className="bg-white p-4 rounded-xl border border-slate-200 flex flex-wrap items-center gap-3">
        <div className="relative flex-1 min-w-[220px]">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === 'Enter') {
                setPage(1);
                load(1);
              }
            }}
            placeholder="Buscar por nombre, RUT/IPE, curso o diagnóstico..."
            className="w-full pl-9 pr-3 py-2 border border-slate-300 rounded-lg text-sm"
          />
        </div>
        <select
          value={tipoNee}
          onChange={(e) => setTipoNee(e.target.value)}
          className="border border-slate-300 rounded-lg px-3 py-2 text-sm bg-white"
        >
          <option value="">Todas las NEE (NEET y NEEP)</option>
          <option value="NEET">Solo Transitorias (NEET)</option>
          <option value="NEEP">Solo Permanentes (NEEP)</option>
        </select>
        <label className="inline-flex items-center gap-2 text-sm text-slate-700 cursor-pointer select-none px-2">
          <input
            type="checkbox"
            checked={soloMisCasos}
            onChange={(e) => setSoloMisCasos(e.target.checked)}
            className="rounded border-slate-300"
          />
          Solo mis casos asignados
        </label>
        <button
          onClick={() => {
            setPage(1);
            load(1);
          }}
          className="px-4 py-2 rounded-lg bg-slate-800 hover:bg-slate-900 text-white text-sm font-medium cursor-pointer"
        >
          Buscar
        </button>
      </div>

      <div className="flex items-center justify-between text-xs text-slate-500 px-1">
        <span>
          Total encontradas: <strong className="text-slate-700">{pagination.total.toLocaleString('es-CL')}</strong> carpetas PIE 2026
        </span>
        <span>
          Página <strong>{pagination.page}</strong> de <strong>{pagination.totalPages}</strong>
        </span>
      </div>

      {loading ? (
        <div className="py-12 text-center text-slate-500 text-sm">Cargando expedientes...</div>
      ) : (
        <div className="grid gap-3">
          {items.map((item) => (
            <div
              key={item.id}
              className="bg-white rounded-xl border border-slate-200 p-4 hover:border-blue-400 hover:shadow-sm transition flex flex-wrap items-center justify-between gap-4"
            >
              <div className="space-y-1.5 min-w-0 flex-1">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="px-2 py-0.5 rounded bg-blue-50 text-blue-800 text-xs font-bold">
                    {item.establecimiento.codigo}
                  </span>
                  <span
                    className={`px-2 py-0.5 rounded text-xs font-bold ${
                      item.tipoNee === 'NEEP' ? 'bg-purple-100 text-purple-800' : 'bg-sky-100 text-sky-800'
                    }`}
                  >
                    {item.tipoNee} • {item.codigoDiagnostico}
                  </span>
                  <h3 className="font-bold text-slate-900 text-base">
                    {item.estudiante.nombreIdentidad}
                    {item.estudiante.nombreSocial ? ` (${item.estudiante.nombreSocial})` : ''}
                  </h3>
                </div>
                <p className="text-xs text-slate-500">
                  RUT/IPE: <strong className="text-slate-700">{item.estudiante.rutOipe}</strong> • Curso:{' '}
                  <strong className="text-slate-700">{item.cursoNivel}</strong> • Diagnóstico:{' '}
                  {item.diagnosticoSinSiglas}
                </p>
                <div className="flex flex-wrap gap-1.5 pt-1">
                  <StatusPill label="Psico Especialista" status={item.informePsicopedagogico?.estadoBloqueEspecialista} />
                  <StatusPill label="Pauta Docente" status={item.informePsicopedagogico?.estadoBloqueDocente} />
                  <StatusPill label="Inf. Familia" status={item.informeFamilia?.estado} />
                  <StatusPill label="FU Cierre" status={item.formularioReevaluacion?.estado} />
                </div>
              </div>

              <Link
                to={`/expedientes/${item.id}`}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-blue-50 hover:bg-blue-700 text-blue-800 hover:text-white text-sm font-semibold transition shrink-0"
              >
                <FolderOpen className="w-4 h-4" />
                Abrir Carpeta
              </Link>
            </div>
          ))}
          {items.length === 0 && (
            <div className="bg-white rounded-xl border border-slate-200 p-10 text-center text-slate-500 text-sm">
              No se encontraron expedientes PIE con los filtros aplicados.
            </div>
          )}

          {pagination.totalPages > 1 && (
            <div className="flex items-center justify-between bg-white px-4 py-3 rounded-xl border border-slate-200 text-xs">
              <span className="text-slate-600">
                Mostrando {(pagination.page - 1) * pagination.pageSize + 1}–
                {Math.min(pagination.page * pagination.pageSize, pagination.total)} de {pagination.total.toLocaleString('es-CL')}
              </span>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  disabled={pagination.page <= 1}
                  onClick={() => {
                    const next = pagination.page - 1;
                    setPage(next);
                    load(next);
                  }}
                  className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg border border-slate-300 bg-white hover:bg-slate-50 disabled:opacity-40 cursor-pointer"
                >
                  <ChevronLeft className="w-4 h-4" /> Anterior
                </button>
                <button
                  type="button"
                  disabled={pagination.page >= pagination.totalPages}
                  onClick={() => {
                    const next = pagination.page + 1;
                    setPage(next);
                    load(next);
                  }}
                  className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg border border-slate-300 bg-white hover:bg-slate-50 disabled:opacity-40 cursor-pointer"
                >
                  Siguiente <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          )}
        </div>
      )}

      {showModal && (
        <div className="fixed inset-0 bg-slate-900/50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto p-6 shadow-xl">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-bold text-slate-900">Nuevo Estudiante y Expediente PIE 2026</h3>
              <button onClick={() => setShowModal(false)} className="text-slate-400 hover:text-slate-700 cursor-pointer">
                <X className="w-5 h-5" />
              </button>
            </div>

            {errMsg && <div className="mb-3 p-3 rounded-lg bg-red-50 text-red-700 text-sm">{errMsg}</div>}

            <form onSubmit={handleCreate} className="grid grid-cols-1 md:grid-cols-2 gap-3.5 text-sm">
              <div>
                <label className="block text-xs font-semibold mb-1">RUT o IPE *</label>
                <input required value={form.rutOipe} onChange={(e) => setForm({ ...form, rutOipe: e.target.value })} className="w-full border rounded-lg px-3 py-2" placeholder="24.567.890-1" />
              </div>
              <div>
                <label className="block text-xs font-semibold mb-1">Fecha de Nacimiento *</label>
                <input required type="date" value={form.fechaNacimiento} onChange={(e) => setForm({ ...form, fechaNacimiento: e.target.value })} className="w-full border rounded-lg px-3 py-2" />
              </div>
              <div className="md:col-span-2">
                <label className="block text-xs font-semibold mb-1">Nombre de Identidad Completo *</label>
                <input required value={form.nombreIdentidad} onChange={(e) => setForm({ ...form, nombreIdentidad: e.target.value })} className="w-full border rounded-lg px-3 py-2" />
              </div>
              <div>
                <label className="block text-xs font-semibold mb-1">Nombre Social (opcional)</label>
                <input value={form.nombreSocial} onChange={(e) => setForm({ ...form, nombreSocial: e.target.value })} className="w-full border rounded-lg px-3 py-2" />
              </div>
              <div>
                <label className="block text-xs font-semibold mb-1">Curso / Nivel *</label>
                <input required value={form.cursoNivel} onChange={(e) => setForm({ ...form, cursoNivel: e.target.value })} className="w-full border rounded-lg px-3 py-2" placeholder="Ej: 4° Básico A" />
              </div>
              <div className="md:col-span-2">
                <label className="block text-xs font-semibold mb-1">Establecimiento *</label>
                <select
                  required
                  value={form.establecimientoId || selectedSedeId || catalogos?.establecimientos[0]?.id || ''}
                  onChange={(e) => setForm({ ...form, establecimientoId: e.target.value })}
                  className="w-full border rounded-lg px-3 py-2 bg-white"
                >
                  {catalogos?.establecimientos.map((e) => (
                    <option key={e.id} value={e.id}>
                      {e.codigo} — {e.nombre}
                    </option>
                  ))}
                </select>
              </div>
              <div className="md:col-span-2">
                <label className="block text-xs font-semibold mb-1">Diagnóstico Decreto 170 *</label>
                <select
                  value={form.codigoDiagnostico}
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
              <div className="md:col-span-2">
                <label className="block text-xs font-semibold mb-1">Diagnóstico sin siglas (para informes oficiales) *</label>
                <input required value={form.diagnosticoSinSiglas} onChange={(e) => setForm({ ...form, diagnosticoSinSiglas: e.target.value })} className="w-full border rounded-lg px-3 py-2" />
              </div>
              <div>
                <label className="block text-xs font-semibold mb-1">Apoderado/a Titular</label>
                <input value={form.apoderadoNombre} onChange={(e) => setForm({ ...form, apoderadoNombre: e.target.value })} className="w-full border rounded-lg px-3 py-2" />
              </div>
              <div>
                <label className="block text-xs font-semibold mb-1">Teléfono Apoderado</label>
                <input value={form.apoderadoTelefono} onChange={(e) => setForm({ ...form, apoderadoTelefono: e.target.value })} className="w-full border rounded-lg px-3 py-2" />
              </div>

              <div className="md:col-span-2 flex justify-end gap-2 pt-3 border-t">
                <button type="button" onClick={() => setShowModal(false)} className="px-4 py-2 rounded-lg border text-slate-600 cursor-pointer">
                  Cancelar
                </button>
                <button type="submit" disabled={saving} className="px-5 py-2 rounded-lg bg-blue-700 text-white font-semibold cursor-pointer">
                  {saving ? 'Guardando...' : 'Crear Carpeta PIE'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
