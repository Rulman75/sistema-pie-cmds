import React, { useEffect, useState } from 'react';
import { Calculator, AlertTriangle, CheckCircle2 } from 'lucide-react';
import { api } from '../api';
import { useAuth } from '../context/AuthContext';

interface CursoHoras {
  establecimientoCodigo: string;
  establecimientoNombre: string;
  curso: string;
  neet: number;
  neep: number;
  horasPedagogicas: number;
  horasEspecialistasEstimadas: number;
  alertaCupo: string | null;
}

export const CalculadoraHorasPiePage: React.FC = () => {
  const { selectedSedeId } = useAuth();
  const [conJec, setConJec] = useState(true);
  const [data, setData] = useState<{
    totales: { cursosConPie: number; neet: number; neep: number; horasPedagogicas: number; horasEspecialistas: number };
    cursos: CursoHoras[];
  } | null>(null);

  useEffect(() => {
    const params: Record<string, unknown> = { anioEscolar: 2026, jec: conJec };
    if (selectedSedeId) params.establecimientoId = selectedSedeId;
    api.get('/expedientes/calculadora-horas/resumen', { params }).then((r) => setData(r.data));
  }, [selectedSedeId, conJec]);

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-[#016098] flex items-center gap-2">
            <Calculator className="w-6 h-6 text-[#39BABD]" /> Calculadora de Horas PIE (Decreto 170)
          </h2>
          <p className="text-sm text-slate-500">
            Cálculo automático sobre la matrícula PIE real por curso: 10 hrs pedagógicas/curso (JEC) o 7 hrs (sin JEC), con control normativo de cupos (5 NEET + 2 NEEP por curso).
          </p>
        </div>
        <label className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-white border border-slate-300 text-sm font-semibold text-slate-700 cursor-pointer">
          <input type="checkbox" checked={conJec} onChange={(e) => setConJec(e.target.checked)} />
          Jornada Escolar Completa (JEC = 10 hrs/curso)
        </label>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white rounded-xl border p-4">
          <p className="text-xs font-bold text-slate-500">CURSOS CON PIE</p>
          <p className="text-2xl font-bold text-[#016098] mt-1">{data?.totales.cursosConPie ?? 0}</p>
        </div>
        <div className="bg-white rounded-xl border p-4">
          <p className="text-xs font-bold text-slate-500">ESTUDIANTES ACTIVOS</p>
          <p className="text-2xl font-bold text-slate-900 mt-1">
            {(data?.totales.neet ?? 0) + (data?.totales.neep ?? 0)}{' '}
            <span className="text-xs font-normal text-slate-500">({data?.totales.neet ?? 0} NEET • {data?.totales.neep ?? 0} NEEP)</span>
          </p>
        </div>
        <div className="bg-white rounded-xl border p-4">
          <p className="text-xs font-bold text-slate-500">HORAS PEDAGÓGICAS PIE</p>
          <p className="text-2xl font-bold text-emerald-700 mt-1">{data?.totales.horasPedagogicas ?? 0} hrs/sem</p>
        </div>
        <div className="bg-white rounded-xl border p-4">
          <p className="text-xs font-bold text-slate-500">HORAS ESPECIALISTAS EST.</p>
          <p className="text-2xl font-bold text-indigo-700 mt-1">{data?.totales.horasEspecialistas ?? 0} hrs/sem</p>
        </div>
      </div>

      <div className="bg-white rounded-xl border border-slate-200 overflow-x-auto">
        <table className="w-full text-sm">
          <thead className="bg-slate-50 border-b text-xs text-slate-500 text-left">
            <tr>
              <th className="p-3">Establecimiento</th>
              <th className="p-3">Curso</th>
              <th className="p-3 text-center">NEET (máx 5)</th>
              <th className="p-3 text-center">NEEP (máx 2)</th>
              <th className="p-3 text-center">Hrs Pedagógicas</th>
              <th className="p-3 text-center">Hrs Especialistas</th>
              <th className="p-3">Estado Normativo D° 170</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {data?.cursos.map((c, idx) => (
              <tr key={idx}>
                <td className="p-3">
                  <span className="font-bold text-[#016098]">{c.establecimientoCodigo}</span>{' '}
                  <span className="text-xs text-slate-500">{c.establecimientoNombre}</span>
                </td>
                <td className="p-3 font-semibold">{c.curso}</td>
                <td className="p-3 text-center font-bold">{c.neet} / 5</td>
                <td className="p-3 text-center font-bold">{c.neep} / 2</td>
                <td className="p-3 text-center font-bold text-emerald-700">{c.horasPedagogicas} hrs</td>
                <td className="p-3 text-center text-indigo-700 font-semibold">{c.horasEspecialistasEstimadas} hrs</td>
                <td className="p-3 text-xs">
                  {c.alertaCupo ? (
                    <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded bg-amber-100 text-amber-800 font-semibold">
                      <AlertTriangle className="w-3.5 h-3.5" /> {c.alertaCupo}
                    </span>
                  ) : (
                    <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded bg-emerald-50 text-emerald-700 font-semibold">
                      <CheckCircle2 className="w-3.5 h-3.5" /> Dentro de norma
                    </span>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};
