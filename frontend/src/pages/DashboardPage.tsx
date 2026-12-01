import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Users,
  FileCheck2,
  ClipboardList,
  CheckCircle2,
  Download,
  ArrowRight,
} from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from 'recharts';
import { api, downloadSecureFile } from '../api';
import { useAuth } from '../context/AuthContext';

interface DashboardData {
  anioEscolar: number;
  kpis: {
    total: number;
    totalNeet: number;
    totalNeep: number;
    psicoCompletos: number;
    pautaDocentePendiente: number;
    familiaCompletos: number;
    fuCompletos: number;
    porcentajeCierre: number;
  };
  porDiagnostico: { codigo: string; nombre: string; cantidad: number }[];
  porEstablecimiento: {
    codigo: string;
    nombre: string;
    total: number;
    cierreCompleto: number;
    psicoListos: number;
    familiaListos: number;
  }[];
}

export const DashboardPage: React.FC = () => {
  const { selectedSedeId } = useAuth();
  const [data, setData] = useState<DashboardData | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setLoading(true);
    const params: Record<string, unknown> = { anioEscolar: 2026 };
    if (selectedSedeId) params.establecimientoId = selectedSedeId;
    api
      .get<DashboardData>('/expedientes/dashboard/resumen', { params })
      .then((res) => setData(res.data))
      .finally(() => setLoading(false));
  }, [selectedSedeId]);

  const excelApiPath = `/expedientes/export/excel?anioEscolar=2026${selectedSedeId ? `&establecimientoId=${selectedSedeId}` : ''}`;

  if (loading) {
    return <div className="py-12 text-center text-slate-500 text-sm">Cargando métricas PIE CMDS...</div>;
  }

  const kpis = data?.kpis;

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-slate-900">Panel de Gestión y Cierre PIE 2026</h2>
          <p className="text-sm text-slate-500">
            Monitoreo colaborativo de carpetas, evaluaciones psicopedagógicas, informes a la familia y Formularios Únicos Decreto 170.
          </p>
        </div>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => downloadSecureFile(excelApiPath, 'Avance_PIE_CMDS_2026.xlsx')}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white text-sm font-medium transition cursor-pointer"
          >
            <Download className="w-4 h-4" />
            Exportar Avance Excel
          </button>
          <Link
            to="/expedientes"
            className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-blue-700 hover:bg-blue-800 text-white text-sm font-medium transition"
          >
            Ver Carpetas
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white rounded-xl border border-slate-200 p-5 shadow-xs">
          <div className="flex items-center justify-between text-slate-500 text-xs font-semibold mb-2">
            <span>ESTUDIANTES PIE 2026</span>
            <Users className="w-4 h-4 text-blue-600" />
          </div>
          <p className="text-3xl font-bold text-slate-900">{kpis?.total ?? 0}</p>
          <p className="text-xs text-slate-500 mt-1">
            <span className="font-semibold text-blue-700">{kpis?.totalNeet ?? 0} NEET</span> •{' '}
            <span className="font-semibold text-purple-700">{kpis?.totalNeep ?? 0} NEEP</span>
          </p>
        </div>

        <div className="bg-white rounded-xl border border-slate-200 p-5 shadow-xs">
          <div className="flex items-center justify-between text-slate-500 text-xs font-semibold mb-2">
            <span>INF. PSICOPEDAGÓGICO + PAUTA</span>
            <ClipboardList className="w-4 h-4 text-indigo-600" />
          </div>
          <p className="text-3xl font-bold text-slate-900">
            {kpis?.psicoCompletos ?? 0} <span className="text-base font-normal text-slate-400">/ {kpis?.total ?? 0}</span>
          </p>
          <p className="text-xs text-amber-600 mt-1">
            {kpis?.pautaDocentePendiente ?? 0} pautas de docente de aula pendientes
          </p>
        </div>

        <div className="bg-white rounded-xl border border-slate-200 p-5 shadow-xs">
          <div className="flex items-center justify-between text-slate-500 text-xs font-semibold mb-2">
            <span>INFORMES A LA FAMILIA 2026</span>
            <FileCheck2 className="w-4 h-4 text-teal-600" />
          </div>
          <p className="text-3xl font-bold text-slate-900">
            {kpis?.familiaCompletos ?? 0} <span className="text-base font-normal text-slate-400">/ {kpis?.total ?? 0}</span>
          </p>
          <p className="text-xs text-slate-500 mt-1">Formato ministerial obligatorio 2026</p>
        </div>

        <div className="bg-white rounded-xl border border-slate-200 p-5 shadow-xs">
          <div className="flex items-center justify-between text-slate-500 text-xs font-semibold mb-2">
            <span>CIERRE FU REEVALUACIÓN</span>
            <CheckCircle2 className="w-4 h-4 text-emerald-600" />
          </div>
          <p className="text-3xl font-bold text-emerald-700">{kpis?.porcentajeCierre ?? 0}%</p>
          <p className="text-xs text-slate-500 mt-1">
            {kpis?.fuCompletos ?? 0} de {kpis?.total ?? 0} Formularios Únicos completos
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white rounded-xl border border-slate-200 p-5 shadow-xs">
          <h3 className="text-sm font-bold text-slate-800 mb-4">Distribución por Diagnóstico Decreto 170</h3>
          {data && data.porDiagnostico.length > 0 ? (
            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={data.porDiagnostico}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                  <XAxis dataKey="codigo" tick={{ fontSize: 11 }} />
                  <YAxis allowDecimals={false} tick={{ fontSize: 11 }} />
                  <Tooltip />
                  <Bar dataKey="cantidad" name="Estudiantes" fill="#1d4ed8" radius={[6, 6, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          ) : (
            <p className="text-sm text-slate-400 py-10 text-center">Sin registros para el filtro seleccionado.</p>
          )}
        </div>

        <div className="bg-white rounded-xl border border-slate-200 p-5 shadow-xs">
          <h3 className="text-sm font-bold text-slate-800 mb-4">Semáforo de Avance por Establecimiento</h3>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-slate-200 text-left text-xs text-slate-500">
                  <th className="py-2 pr-2">Establecimiento</th>
                  <th className="py-2 px-2 text-center">Casos</th>
                  <th className="py-2 px-2 text-center">Psico+Pauta</th>
                  <th className="py-2 px-2 text-center">Familia</th>
                  <th className="py-2 pl-2 text-center">Cierre OK</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {data?.porEstablecimiento.map((est) => (
                  <tr key={est.codigo}>
                    <td className="py-2.5 pr-2">
                      <span className="font-semibold text-blue-700">{est.codigo}</span>{' '}
                      <span className="text-slate-600 text-xs">{est.nombre}</span>
                    </td>
                    <td className="py-2.5 px-2 text-center font-semibold">{est.total}</td>
                    <td className="py-2.5 px-2 text-center text-slate-600">{est.psicoListos}</td>
                    <td className="py-2.5 px-2 text-center text-slate-600">{est.familiaListos}</td>
                    <td className="py-2.5 pl-2 text-center">
                      <span className="px-2 py-0.5 rounded-full text-xs font-semibold bg-emerald-50 text-emerald-700">
                        {est.cierreCompleto}/{est.total}
                      </span>
                    </td>
                  </tr>
                ))}
                {(!data || data.porEstablecimiento.length === 0) && (
                  <tr>
                    <td colSpan={5} className="py-8 text-center text-slate-400">
                      No hay establecimientos con expedientes PIE aún.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
};
