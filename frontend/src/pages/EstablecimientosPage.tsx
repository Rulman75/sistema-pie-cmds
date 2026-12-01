import React, { useEffect, useState } from 'react';
import { Building2, Plus, Pencil, X } from 'lucide-react';
import { api } from '../api';
import { useAuth } from '../context/AuthContext';

interface EstablecimientoRow {
  id: number;
  codigo: string;
  rbd?: string | null;
  nombre: string;
  tipo: string;
  direccion?: string | null;
  telefono?: string | null;
  email?: string | null;
  director?: string | null;
  esJec: boolean;
  activo: boolean;
  _count: { estudiantes: number; usuarios: number; expedientes: number };
}

export const EstablecimientosPage: React.FC = () => {
  const { user, selectedSedeId } = useAuth();
  const [items, setItems] = useState<EstablecimientoRow[]>([]);
  const [search, setSearch] = useState('');
  const [editing, setEditing] = useState<EstablecimientoRow | null>(null);
  const [creating, setCreating] = useState(false);
  const [error, setError] = useState('');
  const [form, setForm] = useState({
    codigo: '',
    rbd: '',
    nombre: '',
    tipo: 'ESCUELA',
    direccion: '',
    telefono: '',
    email: '',
    director: '',
    esJec: true,
    activo: true,
  });

  const load = () => {
    api.get<EstablecimientoRow[]>('/matricula/establecimientos').then((r) => setItems(r.data));
  };

  useEffect(() => {
    load();
  }, []);

  const openCreate = () => {
    setEditing(null);
    setCreating(true);
    setError('');
    setForm({ codigo: '', rbd: '', nombre: '', tipo: 'ESCUELA', direccion: '', telefono: '', email: '', director: '', esJec: true, activo: true });
  };

  const openEdit = (row: EstablecimientoRow) => {
    setCreating(false);
    setEditing(row);
    setError('');
    setForm({
      codigo: row.codigo,
      rbd: row.rbd || '',
      nombre: row.nombre,
      tipo: row.tipo,
      direccion: row.direccion || '',
      telefono: row.telefono || '',
      email: row.email || '',
      director: row.director || '',
      esJec: row.esJec,
      activo: row.activo,
    });
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    try {
      if (editing) {
        await api.put(`/matricula/establecimientos/${editing.id}`, form);
      } else {
        await api.post('/matricula/establecimientos', form);
      }
      setEditing(null);
      setCreating(false);
      load();
    } catch (err: unknown) {
      const msg = (err as { response?: { data?: { error?: string } } })?.response?.data?.error;
      setError(msg || 'Error al guardar establecimiento.');
    }
  };

  const filtrados = items.filter((e) => {
    if (selectedSedeId && e.id !== selectedSedeId) return false;
    const q = search.toLowerCase();
    return !q || e.nombre.toLowerCase().includes(q) || e.codigo.toLowerCase().includes(q) || (e.rbd || '').includes(q);
  });

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-[#016098] flex items-center gap-2">
            <Building2 className="w-6 h-6 text-[#39BABD]" /> Matrícula — Establecimientos Educacionales
          </h2>
          <p className="text-sm text-slate-500">
            Administración propia en <code>bd_pie_cmds</code> de los establecimientos CMDS, RBD, datos de contacto y Jornada Escolar Completa (JEC).
          </p>
        </div>
        {user?.rol === 'ADMIN_CMDS' && (
          <button onClick={openCreate} className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-[#016098] hover:bg-[#024a8d] text-white text-sm font-semibold cursor-pointer">
            <Plus className="w-4 h-4" /> Nuevo Establecimiento
          </button>
        )}
      </div>

      <div className="bg-white p-3.5 rounded-xl border border-slate-200">
        <input
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Buscar establecimiento por código, RBD o nombre..."
          className="w-full max-w-md border rounded-lg px-3 py-2 text-sm"
        />
      </div>

      <div className="bg-white rounded-xl border border-slate-200 overflow-x-auto">
        <table className="w-full text-sm">
          <thead className="bg-slate-50 border-b text-xs text-slate-500 text-left">
            <tr>
              <th className="p-3">Código / RBD</th>
              <th className="p-3">Establecimiento</th>
              <th className="p-3">Director/a y Contacto</th>
              <th className="p-3 text-center">Estudiantes PIE</th>
              <th className="p-3 text-center">Profesionales</th>
              <th className="p-3 text-center">JEC</th>
              <th className="p-3 text-right">Acciones</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {filtrados.map((est) => (
              <tr key={est.id} className="hover:bg-slate-50">
                <td className="p-3">
                  <span className="font-bold text-[#016098]">{est.codigo}</span>
                  {est.rbd && <span className="block text-[11px] text-slate-500">RBD {est.rbd}</span>}
                </td>
                <td className="p-3">
                  <p className="font-semibold text-slate-900">{est.nombre}</p>
                  <p className="text-xs text-slate-500">{est.tipo}{est.direccion ? ` • ${est.direccion}` : ''}</p>
                </td>
                <td className="p-3 text-xs text-slate-600">
                  <p>{est.director || 'Sin director registrado'}</p>
                  <p className="text-slate-400">{est.email || '—'} {est.telefono ? `• ${est.telefono}` : ''}</p>
                </td>
                <td className="p-3 text-center font-bold text-[#016098]">{est._count.estudiantes}</td>
                <td className="p-3 text-center font-semibold text-slate-700">{est._count.usuarios}</td>
                <td className="p-3 text-center">
                  <span className={`px-2 py-0.5 rounded text-[11px] font-bold ${est.esJec ? 'bg-emerald-50 text-emerald-700' : 'bg-slate-100 text-slate-600'}`}>
                    {est.esJec ? 'JEC' : 'Sin JEC'}
                  </span>
                </td>
                <td className="p-3 text-right">
                  {(user?.rol === 'ADMIN_CMDS' || user?.rol === 'COORDINADOR_PIE') && (
                    <button onClick={() => openEdit(est)} className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-blue-50 text-[#016098] hover:bg-[#016098] hover:text-white text-xs font-semibold cursor-pointer transition">
                      <Pencil className="w-3.5 h-3.5" /> Editar
                    </button>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {(creating || editing) && (
        <div className="fixed inset-0 bg-slate-900/50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-2xl max-w-xl w-full p-6 shadow-xl space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-bold text-[#016098]">{editing ? `Editar ${editing.codigo}` : 'Nuevo Establecimiento'}</h3>
              <button onClick={() => { setCreating(false); setEditing(null); }} className="text-slate-400 hover:text-slate-700 cursor-pointer"><X className="w-5 h-5" /></button>
            </div>
            {error && <div className="p-3 rounded-lg bg-red-50 text-red-700 text-sm">{error}</div>}
            <form onSubmit={handleSave} className="grid sm:grid-cols-2 gap-3 text-sm">
              <div>
                <label className="block text-xs font-semibold mb-1">Código *</label>
                <input required disabled={Boolean(editing)} value={form.codigo} onChange={(e) => setForm({ ...form, codigo: e.target.value })} className="w-full border rounded-lg px-3 py-2 disabled:bg-slate-100" placeholder="Ej: D-75" />
              </div>
              <div>
                <label className="block text-xs font-semibold mb-1">RBD</label>
                <input value={form.rbd} onChange={(e) => setForm({ ...form, rbd: e.target.value })} className="w-full border rounded-lg px-3 py-2" placeholder="Ej: 298" />
              </div>
              <div className="sm:col-span-2">
                <label className="block text-xs font-semibold mb-1">Nombre del Establecimiento *</label>
                <input required value={form.nombre} onChange={(e) => setForm({ ...form, nombre: e.target.value })} className="w-full border rounded-lg px-3 py-2" />
              </div>
              <div>
                <label className="block text-xs font-semibold mb-1">Tipo</label>
                <select value={form.tipo} onChange={(e) => setForm({ ...form, tipo: e.target.value })} className="w-full border rounded-lg px-3 py-2 bg-white">
                  <option value="ESCUELA">Escuela</option>
                  <option value="LICEO">Liceo</option>
                  <option value="PARVULOS">Escuela de Párvulos</option>
                  <option value="DIFERENCIAL">Escuela Diferencial</option>
                </select>
              </div>
              <div>
                <label className="block text-xs font-semibold mb-1">Director/a</label>
                <input value={form.director} onChange={(e) => setForm({ ...form, director: e.target.value })} className="w-full border rounded-lg px-3 py-2" />
              </div>
              <div className="sm:col-span-2">
                <label className="block text-xs font-semibold mb-1">Dirección</label>
                <input value={form.direccion} onChange={(e) => setForm({ ...form, direccion: e.target.value })} className="w-full border rounded-lg px-3 py-2" />
              </div>
              <div>
                <label className="block text-xs font-semibold mb-1">Teléfono</label>
                <input value={form.telefono} onChange={(e) => setForm({ ...form, telefono: e.target.value })} className="w-full border rounded-lg px-3 py-2" />
              </div>
              <div>
                <label className="block text-xs font-semibold mb-1">Correo institucional</label>
                <input value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} className="w-full border rounded-lg px-3 py-2" />
              </div>
              <label className="sm:col-span-2 inline-flex items-center gap-2 text-xs font-semibold text-slate-700 cursor-pointer pt-1">
                <input type="checkbox" checked={form.esJec} onChange={(e) => setForm({ ...form, esJec: e.target.checked })} />
                Jornada Escolar Completa (JEC — 10 hrs pedagógicas PIE por curso)
              </label>
              <div className="sm:col-span-2 flex justify-end gap-2 pt-3 border-t">
                <button type="button" onClick={() => { setCreating(false); setEditing(null); }} className="px-4 py-2 rounded-lg border cursor-pointer">Cancelar</button>
                <button type="submit" className="px-5 py-2 rounded-lg bg-[#016098] text-white font-semibold cursor-pointer">Guardar</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
