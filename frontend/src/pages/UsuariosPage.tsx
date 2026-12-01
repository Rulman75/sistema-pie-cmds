import React, { useEffect, useRef, useState } from 'react';
import {
  Plus,
  X,
  Building2,
  Pencil,
  Globe,
  Download,
  Upload,
  Search,
  CheckCircle2,
  KeyRound,
  Power,
  Lock,
  ShieldAlert,
} from 'lucide-react';
import { api, downloadSecureFile } from '../api';
import { useAuth } from '../context/AuthContext';
import { LABEL_ESPECIALIDAD, LABEL_ROL } from '../types';

interface UsuarioRow {
  id: number;
  rut: string;
  nombreIdentidad: string;
  email?: string | null;
  telefono?: string | null;
  rol: string;
  especialidad: string;
  profesionTitulo?: string | null;
  numeroRegistroMineduc?: string | null;
  accesoTodosEstablecimientos: boolean;
  activo: boolean;
  mustChangePassword?: boolean;
  ultimoAcceso?: string | null;
  bloqueadoHasta?: string | null;
  establecimientos: { establecimiento: { id: number; codigo: string; nombre: string } }[];
}

export const UsuariosPage: React.FC = () => {
  const { user, catalogos, selectedSedeId } = useAuth();
  const esAdmin = user?.rol === 'ADMIN_CMDS';

  const [usuarios, setUsuarios] = useState<UsuarioRow[]>([]);
  const [search, setSearch] = useState('');
  const [espFiltro, setEspFiltro] = useState('');
  const [showModal, setShowModal] = useState(false);
  const [editing, setEditing] = useState<UsuarioRow | null>(null);
  const [error, setError] = useState('');
  const [notice, setNotice] = useState('');
  const [importing, setImporting] = useState(false);
  const [importResult, setImportResult] = useState<{
    profesionalesUnicos: number;
    creados: number;
    actualizados: number;
    asignacionesCreadas: number;
  } | null>(null);
  const fileRef = useRef<HTMLInputElement | null>(null);

  const [form, setForm] = useState({
    rut: '',
    nombreIdentidad: '',
    email: '',
    telefono: '',
    rol: 'ESPECIALISTA',
    especialidad: 'EDUCADOR_DIFERENCIAL',
    profesionTitulo: '',
    numeroRegistroMineduc: '',
    accesoTodosEstablecimientos: false,
    establecimientoIds: [] as number[],
  });

  const load = () => {
    const params = selectedSedeId ? { establecimientoId: selectedSedeId } : {};
    api.get<UsuarioRow[]>('/usuarios', { params }).then((r) => setUsuarios(r.data));
  };

  useEffect(() => {
    load();
  }, [selectedSedeId]);

  const handleImportExcel = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setImporting(true);
    setImportResult(null);
    setError('');
    try {
      const fd = new FormData();
      fd.append('archivo', file);
      const { data } = await api.post('/usuarios/importar-excel', fd);
      setImportResult(data.stats);
      load();
    } catch (err: unknown) {
      const msg = (err as { response?: { data?: { error?: string } } })?.response?.data?.error;
      setError(msg || 'No fue posible importar el archivo Excel.');
    } finally {
      setImporting(false);
      if (fileRef.current) fileRef.current.value = '';
    }
  };

  const toggleEstablecimiento = (estId: number) => {
    setForm((prev) => ({
      ...prev,
      establecimientoIds: prev.establecimientoIds.includes(estId)
        ? prev.establecimientoIds.filter((x) => x !== estId)
        : [...prev.establecimientoIds, estId],
    }));
  };

  const openCreate = () => {
    setEditing(null);
    setError('');
    setForm({
      rut: '',
      nombreIdentidad: '',
      email: '',
      telefono: '',
      rol: 'ESPECIALISTA',
      especialidad: 'EDUCADOR_DIFERENCIAL',
      profesionTitulo: '',
      numeroRegistroMineduc: '',
      accesoTodosEstablecimientos: false,
      establecimientoIds: selectedSedeId ? [Number(selectedSedeId)] : [],
    });
    setShowModal(true);
  };

  const openEdit = (u: UsuarioRow) => {
    setEditing(u);
    setError('');
    setForm({
      rut: u.rut,
      nombreIdentidad: u.nombreIdentidad,
      email: u.email || '',
      telefono: u.telefono || '',
      rol: u.rol,
      especialidad: u.especialidad,
      profesionTitulo: u.profesionTitulo || '',
      numeroRegistroMineduc: u.numeroRegistroMineduc || '',
      accesoTodosEstablecimientos: u.accesoTodosEstablecimientos,
      establecimientoIds: u.establecimientos.map((e) => e.establecimiento.id),
    });
    setShowModal(true);
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    try {
      if (editing) {
        await api.put(`/usuarios/${editing.id}`, form);
        setNotice(`Datos y permisos de ${form.nombreIdentidad} actualizados correctamente.`);
      } else {
        const { data } = await api.post('/usuarios', form);
        setNotice(`Profesional ${form.nombreIdentidad} creado. Clave inicial: ${data.claveInicialInfo || '4 primeros dígitos del RUT'}.`);
      }
      setShowModal(false);
      load();
    } catch (err: unknown) {
      const msg = (err as { response?: { data?: { error?: string } } })?.response?.data?.error;
      setError(msg || 'Error al guardar profesional.');
    }
  };

  const handleResetPassword = async (u: UsuarioRow) => {
    const ok = window.confirm(
      `¿Restablecer la contraseña de ${u.nombreIdentidad} (${u.rut}) a los 4 primeros dígitos de su RUT y desbloquear su cuenta?`
    );
    if (!ok) return;
    setError('');
    setNotice('');
    try {
      const { data } = await api.post(`/usuarios/${u.id}/reset-password`);
      setNotice(`${u.nombreIdentidad}: ${data.message}`);
      load();
    } catch (err: unknown) {
      const msg = (err as { response?: { data?: { error?: string } } })?.response?.data?.error;
      setError(msg || 'No fue posible resetear la contraseña.');
    }
  };

  const handleToggleEstado = async (u: UsuarioRow) => {
    const accion = u.activo ? 'DESACTIVAR' : 'REACTIVAR';
    const ok = window.confirm(`¿Deseas ${accion} la cuenta de ${u.nombreIdentidad} (${u.rut})?`);
    if (!ok) return;
    setError('');
    setNotice('');
    try {
      await api.patch(`/usuarios/${u.id}/estado`, { activo: !u.activo });
      setNotice(`Cuenta de ${u.nombreIdentidad} ${u.activo ? 'desactivada' : 'reactivada'} correctamente.`);
      load();
    } catch (err: unknown) {
      const msg = (err as { response?: { data?: { error?: string } } })?.response?.data?.error;
      setError(msg || 'No fue posible actualizar el estado de la cuenta.');
    }
  };

  const canManageTarget = (u: UsuarioRow) => {
    if (esAdmin) return true;
    return u.rol !== 'ADMIN_CMDS' && !u.accesoTodosEstablecimientos;
  };

  const filtrados = usuarios.filter((u) => {
    if (espFiltro && u.especialidad !== espFiltro) return false;
    const q = search.trim().toLowerCase();
    if (!q) return true;
    return (
      u.nombreIdentidad.toLowerCase().includes(q) ||
      u.rut.toLowerCase().includes(q) ||
      (u.profesionTitulo || '').toLowerCase().includes(q)
    );
  });

  const rolesDisponibles = Object.entries(LABEL_ROL).filter(([k]) => esAdmin || k !== 'ADMIN_CMDS');

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-[#016098]">Matrícula — Profesionales PIE y Docentes</h2>
          <p className="text-sm text-slate-500">
            Administra usuarios, permisos por establecimiento, reseteo de clave inicial (4 primeros dígitos del RUT) y carga masiva Excel.
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => downloadSecureFile('/usuarios/plantilla-excel', 'Plantilla_Profesionales_PIE_CMDS.xlsx')}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg border border-slate-300 bg-white hover:bg-slate-50 text-slate-700 text-xs font-semibold cursor-pointer"
          >
            <Download className="w-4 h-4 text-[#016098]" /> Plantilla Excel
          </button>
          <input ref={fileRef} type="file" accept=".xlsx,.xls" onChange={handleImportExcel} className="hidden" />
          <button
            type="button"
            disabled={importing}
            onClick={() => fileRef.current?.click()}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-[#39BABD] hover:bg-[#2da3a6] text-white text-xs font-bold cursor-pointer disabled:opacity-60"
          >
            <Upload className="w-4 h-4" /> {importing ? 'Importando...' : 'Importar Excel'}
          </button>
          <button
            onClick={openCreate}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#016098] hover:bg-[#024a8d] text-white text-xs font-bold cursor-pointer"
          >
            <Plus className="w-4 h-4" /> Nuevo Profesional
          </button>
        </div>
      </div>

      {notice && (
        <div className="p-3.5 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-900 text-xs flex items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
            <span>{notice}</span>
          </div>
          <button onClick={() => setNotice('')} className="text-emerald-700 hover:text-emerald-950 cursor-pointer"><X className="w-4 h-4" /></button>
        </div>
      )}

      {importResult && (
        <div className="p-4 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-900 text-xs flex items-center gap-3">
          <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" />
          <div>
            <strong>Importación Excel completada:</strong> {importResult.profesionalesUnicos} profesionales procesados ({importResult.creados} nuevos con clave inicial 4 dígitos RUT, {importResult.actualizados} actualizados y {importResult.asignacionesCreadas} vínculos con establecimientos).
          </div>
        </div>
      )}

      {error && !showModal && <div className="p-3 rounded-lg bg-red-50 border border-red-200 text-red-700 text-sm">{error}</div>}

      <div className="bg-white p-3.5 rounded-xl border border-slate-200 flex flex-wrap items-center gap-3">
        <div className="relative flex-1 min-w-[220px]">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Buscar por nombre, RUT o cargo/función..."
            className="w-full pl-9 pr-3 py-2 border rounded-lg text-sm"
          />
        </div>
        <select
          value={espFiltro}
          onChange={(e) => setEspFiltro(e.target.value)}
          className="border rounded-lg px-3 py-2 text-sm bg-white"
        >
          <option value="">Todas las especialidades ({usuarios.length})</option>
          {Object.entries(LABEL_ESPECIALIDAD).map(([k, v]) => (
            <option key={k} value={k}>{v}</option>
          ))}
        </select>
        <span className="text-xs font-semibold text-slate-500">
          Mostrando {filtrados.length} de {usuarios.length}
        </span>
      </div>

      <div className="bg-white rounded-xl border border-slate-200 overflow-x-auto">
        <table className="w-full text-sm">
          <thead className="bg-slate-50 border-b text-xs text-slate-500 text-left">
            <tr>
              <th className="p-3">Profesional / RUT / Estado</th>
              <th className="p-3">Especialidad & Cargo</th>
              <th className="p-3">Acceso a Establecimientos</th>
              <th className="p-3 text-right">Acciones de Gestión</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {filtrados.slice(0, 200).map((u) => {
              const bloqueado = Boolean(u.bloqueadoHasta && new Date(u.bloqueadoHasta) > new Date());
              const gestionable = canManageTarget(u);
              return (
                <tr key={u.id} className={`hover:bg-slate-50 ${!u.activo ? 'bg-slate-50/70 opacity-75' : ''}`}>
                  <td className="p-3">
                    <div className="flex flex-wrap items-center gap-1.5">
                      <p className="font-semibold text-slate-900">{u.nombreIdentidad}</p>
                      {!u.activo && (
                        <span className="px-1.5 py-0.5 rounded bg-red-100 text-red-800 text-[10px] font-bold">INACTIVO</span>
                      )}
                      {bloqueado && (
                        <span className="inline-flex items-center gap-0.5 px-1.5 py-0.5 rounded bg-amber-100 text-amber-800 text-[10px] font-bold">
                          <Lock className="w-2.5 h-2.5" /> BLOQUEADO
                        </span>
                      )}
                      {u.activo && u.mustChangePassword && (
                        <span className="px-1.5 py-0.5 rounded bg-blue-50 text-[#016098] text-[10px] font-semibold">
                          Clave inicial
                        </span>
                      )}
                    </div>
                    <p className="text-xs text-slate-500">
                      RUT: {u.rut} {u.email ? `• ${u.email}` : '• Sin correo'}
                      {u.ultimoAcceso && ` • Últ. acceso: ${new Date(u.ultimoAcceso).toLocaleDateString('es-CL')}`}
                    </p>
                  </td>
                  <td className="p-3">
                    <p className="font-bold text-[#016098] text-xs">{LABEL_ESPECIALIDAD[u.especialidad] || u.especialidad}</p>
                    <p className="text-[11px] text-slate-500">
                      {u.profesionTitulo || LABEL_ROL[u.rol] || u.rol}
                      {u.numeroRegistroMineduc ? ` • Reg: ${u.numeroRegistroMineduc}` : ''}
                    </p>
                  </td>
                  <td className="p-3">
                    {u.accesoTodosEstablecimientos || u.rol === 'ADMIN_CMDS' ? (
                      <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-[#39BABD]/20 text-[#016098] text-xs font-bold">
                        <Globe className="w-3.5 h-3.5" /> Transversal (Todos)
                      </span>
                    ) : (
                      <div className="flex flex-wrap gap-1">
                        {u.establecimientos.map((ue) => (
                          <span key={ue.establecimiento.id} className="inline-flex items-center gap-1 px-2 py-0.5 rounded bg-slate-100 text-slate-700 text-[11px] font-semibold">
                            <Building2 className="w-3 h-3 text-[#016098]" />
                            {ue.establecimiento.codigo}
                          </span>
                        ))}
                        {u.establecimientos.length === 0 && <span className="text-xs text-red-500">Sin establecimiento</span>}
                      </div>
                    )}
                  </td>
                  <td className="p-3 text-right">
                    {gestionable ? (
                      <div className="inline-flex flex-wrap items-center justify-end gap-1.5">
                        <button
                          type="button"
                          onClick={() => openEdit(u)}
                          className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-blue-50 text-[#016098] hover:bg-[#016098] hover:text-white text-xs font-semibold cursor-pointer transition"
                          title="Editar datos y establecimientos"
                        >
                          <Pencil className="w-3 h-3" /> Editar
                        </button>
                        <button
                          type="button"
                          onClick={() => handleResetPassword(u)}
                          className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-amber-50 text-amber-800 hover:bg-amber-600 hover:text-white text-xs font-semibold cursor-pointer transition"
                          title="Resetear clave a los 4 primeros dígitos del RUT y desbloquear"
                        >
                          <KeyRound className="w-3 h-3" /> Resetear Clave
                        </button>
                        {u.id !== user?.id && (
                          <button
                            type="button"
                            onClick={() => handleToggleEstado(u)}
                            className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs font-semibold cursor-pointer transition ${
                              u.activo
                                ? 'bg-red-50 text-red-700 hover:bg-red-600 hover:text-white'
                                : 'bg-emerald-50 text-emerald-700 hover:bg-emerald-600 hover:text-white'
                            }`}
                            title={u.activo ? 'Desactivar cuenta inmediatamente' : 'Reactivar cuenta'}
                          >
                            <Power className="w-3 h-3" /> {u.activo ? 'Desactivar' : 'Activar'}
                          </button>
                        )}
                      </div>
                    ) : (
                      <span className="inline-flex items-center gap-1 text-[11px] text-slate-400">
                        <ShieldAlert className="w-3.5 h-3.5" /> Solo Admin CMDS
                      </span>
                    )}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
        {filtrados.length > 200 && (
          <div className="p-3 bg-slate-50 border-t text-xs text-slate-500 text-center">
            Mostrando los primeros 200 resultados. Usa el buscador, el filtro de especialidad o el selector de Establecimiento Activo para acotar.
          </div>
        )}
      </div>

      {showModal && (
        <div className="fixed inset-0 bg-slate-900/50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto p-6 shadow-xl">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-bold text-[#016098]">
                {editing ? `Editar Profesional: ${editing.nombreIdentidad}` : 'Registrar Profesional PIE / Docente'}
              </h3>
              <button onClick={() => setShowModal(false)} className="text-slate-400 hover:text-slate-700 cursor-pointer"><X className="w-5 h-5" /></button>
            </div>
            {!editing && (
              <div className="mb-3 p-3 rounded-lg bg-blue-50 border border-blue-200 text-[#016098] text-xs">
                <strong>Clave inicial automática:</strong> El usuario ingresará con los <strong>4 primeros dígitos de su RUT</strong> y deberá cambiarla obligatoriamente en su primer acceso.
              </div>
            )}
            {error && <div className="mb-3 p-3 rounded-lg bg-red-50 text-red-700 text-sm">{error}</div>}
            <form onSubmit={handleSave} className="grid md:grid-cols-2 gap-3 text-sm">
              <div>
                <label className="block text-xs font-semibold mb-1">RUT (con DV chileno válido) *</label>
                <input required disabled={Boolean(editing)} value={form.rut} onChange={(e) => setForm({ ...form, rut: e.target.value })} placeholder="Ej: 16.543.210-K" className="w-full border rounded-lg px-3 py-2 disabled:bg-slate-100" />
              </div>
              <div>
                <label className="block text-xs font-semibold mb-1">N° Registro MINEDUC / SECREDUC</label>
                <input value={form.numeroRegistroMineduc} onChange={(e) => setForm({ ...form, numeroRegistroMineduc: e.target.value })} className="w-full border rounded-lg px-3 py-2" />
              </div>
              <div className="md:col-span-2">
                <label className="block text-xs font-semibold mb-1">Nombre Completo *</label>
                <input required value={form.nombreIdentidad} onChange={(e) => setForm({ ...form, nombreIdentidad: e.target.value })} className="w-full border rounded-lg px-3 py-2" />
              </div>
              <div>
                <label className="block text-xs font-semibold mb-1">Correo Electrónico (recuperación clave)</label>
                <input type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} placeholder="nombre@cmds.cl" className="w-full border rounded-lg px-3 py-2" />
              </div>
              <div>
                <label className="block text-xs font-semibold mb-1">Teléfono</label>
                <input value={form.telefono} onChange={(e) => setForm({ ...form, telefono: e.target.value })} placeholder="+56 9..." className="w-full border rounded-lg px-3 py-2" />
              </div>
              <div>
                <label className="block text-xs font-semibold mb-1">Rol de Acceso</label>
                <select value={form.rol} onChange={(e) => setForm({ ...form, rol: e.target.value })} className="w-full border rounded-lg px-3 py-2 bg-white">
                  {rolesDisponibles.map(([k, v]) => <option key={k} value={k}>{v}</option>)}
                </select>
              </div>
              <div>
                <label className="block text-xs font-semibold mb-1">Especialidad</label>
                <select value={form.especialidad} onChange={(e) => setForm({ ...form, especialidad: e.target.value })} className="w-full border rounded-lg px-3 py-2 bg-white">
                  {Object.entries(LABEL_ESPECIALIDAD).map(([k, v]) => <option key={k} value={k}>{v}</option>)}
                </select>
              </div>
              <div className="md:col-span-2">
                <label className="block text-xs font-semibold mb-1">Título / Cargo / Función</label>
                <input value={form.profesionTitulo} onChange={(e) => setForm({ ...form, profesionTitulo: e.target.value })} className="w-full border rounded-lg px-3 py-2" placeholder="Ej: Fonoaudióloga PIE" />
              </div>

              <div className="md:col-span-2 p-3.5 rounded-xl bg-blue-50/70 border border-blue-200 space-y-2">
                {esAdmin && (
                  <label className="flex items-center gap-2.5 text-xs font-bold text-[#016098] cursor-pointer">
                    <input
                      type="checkbox"
                      checked={form.accesoTodosEstablecimientos}
                      onChange={(e) => setForm({ ...form, accesoTodosEstablecimientos: e.target.checked })}
                    />
                    <span>Acceso Transversal — Ver TODOS los Establecimientos CMDS</span>
                  </label>
                )}
                <p className="text-[11px] text-slate-600">
                  El profesional <strong>solo podrá ver los estudiantes y carpetas</strong> de los establecimientos marcados abajo.
                </p>

                {(!esAdmin || !form.accesoTodosEstablecimientos) && (
                  <div className="max-h-44 overflow-y-auto border rounded-lg p-2 bg-white grid sm:grid-cols-2 gap-1.5 text-xs">
                    {catalogos?.establecimientos.map((est) => (
                      <label key={est.id} className="inline-flex items-center gap-2 cursor-pointer p-1 hover:bg-slate-50 rounded">
                        <input
                          type="checkbox"
                          checked={form.establecimientoIds.includes(est.id)}
                          onChange={() => toggleEstablecimiento(est.id)}
                        />
                        <span><strong>{est.codigo}</strong> {est.nombre}</span>
                      </label>
                    ))}
                  </div>
                )}
              </div>

              <div className="md:col-span-2 flex justify-end gap-2 pt-3 border-t">
                <button type="button" onClick={() => setShowModal(false)} className="px-4 py-2 rounded-lg border cursor-pointer">Cancelar</button>
                <button type="submit" className="px-5 py-2 rounded-lg bg-[#016098] text-white font-semibold cursor-pointer">
                  {editing ? 'Guardar Permisos y Datos' : 'Crear Profesional'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
