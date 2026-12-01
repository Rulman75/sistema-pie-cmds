import React, { useEffect, useState } from 'react';
import { ShieldAlert, RefreshCw } from 'lucide-react';
import { api } from '../api';

interface EventoAcceso {
  id: number;
  rutIntentado: string;
  evento: string;
  detalle?: string | null;
  ip?: string | null;
  createdAt: string;
  usuario?: { nombreIdentidad: string; rol: string } | null;
}

export const SeguridadAccesosPage: React.FC = () => {
  const [items, setItems] = useState<EventoAcceso[]>([]);
  const [resumen, setResumen] = useState({ totalActivos: 0, bloqueados: 0, pendientesCambio: 0, conCorreo: 0, smtpActivo: false });
  const [eventoFiltro, setEventoFiltro] = useState('');

  const load = () => {
    api
      .get('/auth/auditoria-accesos', { params: { evento: eventoFiltro || undefined } })
      .then((r) => {
        setItems(r.data.items || []);
        setResumen(r.data.resumen);
      });
  };

  useEffect(() => {
    load();
  }, [eventoFiltro]);

  const badge = (ev: string) => {
    if (ev === 'LOGIN_OK') return 'bg-emerald-100 text-emerald-800';
    if (ev === 'BLOQUEO_TEMPORAL' || ev === 'LOGIN_FALLIDO') return 'bg-red-100 text-red-800';
    if (ev === 'RESET_ADMIN' || ev === 'CAMBIO_CLAVE') return 'bg-blue-100 text-blue-800';
    return 'bg-amber-100 text-amber-800';
  };

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-[#016098] flex items-center gap-2">
            <ShieldAlert className="w-6 h-6 text-[#39BABD]" /> Seguridad y Auditoría de Accesos
          </h2>
          <p className="text-sm text-slate-500">
            Monitoreo de ingresos, intentos fallidos, bloqueos por fuerza bruta y reseteos de contraseñas en tiempo real.
          </p>
        </div>
        <button onClick={load} className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg border bg-white text-sm font-semibold cursor-pointer">
          <RefreshCw className="w-4 h-4" /> Actualizar
        </button>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-5 gap-3">
        <div className="bg-white rounded-xl border p-4">
          <p className="text-[11px] font-bold text-slate-500">CUENTAS ACTIVAS</p>
          <p className="text-2xl font-bold text-[#016098]">{resumen.totalActivos}</p>
        </div>
        <div className="bg-white rounded-xl border p-4">
          <p className="text-[11px] font-bold text-slate-500">PEND. 1° CAMBIO CLAVE</p>
          <p className="text-2xl font-bold text-amber-600">{resumen.pendientesCambio}</p>
        </div>
        <div className="bg-white rounded-xl border p-4">
          <p className="text-[11px] font-bold text-slate-500">CON CORREO REGISTRADO</p>
          <p className="text-2xl font-bold text-emerald-700">{resumen.conCorreo}</p>
        </div>
        <div className="bg-white rounded-xl border p-4">
          <p className="text-[11px] font-bold text-slate-500">BLOQUEADAS AHORA</p>
          <p className="text-2xl font-bold text-red-600">{resumen.bloqueados}</p>
        </div>
        <div className="bg-white rounded-xl border p-4">
          <p className="text-[11px] font-bold text-slate-500">CORREO SMTP</p>
          <p className={`text-sm font-bold mt-2 ${resumen.smtpActivo ? 'text-emerald-700' : 'text-slate-500'}`}>
            {resumen.smtpActivo ? 'Activo' : 'No configurado (.env)'}
          </p>
        </div>
      </div>

      <div className="bg-white p-3 rounded-xl border flex items-center gap-2 text-sm">
        <span className="text-xs font-semibold text-slate-600">Filtrar evento:</span>
        <select value={eventoFiltro} onChange={(e) => setEventoFiltro(e.target.value)} className="border rounded-lg px-3 py-1.5 text-xs bg-white">
          <option value="">Todos los eventos</option>
          <option value="LOGIN_OK">LOGIN_OK</option>
          <option value="LOGIN_FALLIDO">LOGIN_FALLIDO</option>
          <option value="BLOQUEO_TEMPORAL">BLOQUEO_TEMPORAL</option>
          <option value="RESET_ADMIN">RESET_ADMIN</option>
          <option value="CAMBIO_CLAVE">CAMBIO_CLAVE</option>
          <option value="DESACTIVAR_USUARIO">DESACTIVAR_USUARIO</option>
        </select>
      </div>

      <div className="bg-white rounded-xl border overflow-x-auto">
        <table className="w-full text-xs">
          <thead className="bg-slate-50 border-b text-slate-500 text-left">
            <tr>
              <th className="p-3">Fecha / Hora</th>
              <th className="p-3">Evento</th>
              <th className="p-3">RUT / Usuario</th>
              <th className="p-3">Detalle</th>
              <th className="p-3">IP</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {items.map((ev) => (
              <tr key={ev.id}>
                <td className="p-3 whitespace-nowrap text-slate-500">{new Date(ev.createdAt).toLocaleString('es-CL')}</td>
                <td className="p-3">
                  <span className={`px-2 py-0.5 rounded font-bold ${badge(ev.evento)}`}>{ev.evento}</span>
                </td>
                <td className="p-3">
                  <span className="font-mono font-bold text-slate-800">{ev.rutIntentado}</span>
                  {ev.usuario && <span className="block text-slate-500">{ev.usuario.nombreIdentidad}</span>}
                </td>
                <td className="p-3 text-slate-600">{ev.detalle || '—'}</td>
                <td className="p-3 font-mono text-slate-500">{ev.ip || '—'}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};
