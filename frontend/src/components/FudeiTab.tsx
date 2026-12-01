import React, { useEffect, useState } from 'react';
import { Copy, Download, Save, Check } from 'lucide-react';
import { api, downloadSecureFile } from '../api';

const INDICES_FUDEI = [
  { key: 'idx13_anamnesis', indice: 'Índice 13', label: 'Síntesis de Anamnesis y Antecedentes Relevantes' },
  { key: 'idx15_salud', indice: 'Índice 15', label: 'Síntesis Valoración de Salud / Examen Médico' },
  { key: 'idx16_psicoeducativa', indice: 'Índice 16', label: 'Síntesis Evaluación Psicoeducativa / Psicopedagógica' },
  { key: 'idx17_famFav', indice: 'Índice 17', label: 'Contexto Familiar — Aspectos que Favorecen el Aprendizaje' },
  { key: 'idx18_famDif', indice: 'Índice 18', label: 'Contexto Familiar — Aspectos que Dificultan el Aprendizaje' },
  { key: 'idx19_escFav', indice: 'Índice 19', label: 'Contexto Escolar — Aspectos que Favorecen el Aprendizaje' },
  { key: 'idx20_escDif', indice: 'Índice 20', label: 'Contexto Escolar — Aspectos que Dificultan el Aprendizaje' },
  { key: 'idx21_obs', indice: 'Índice 21', label: 'Observaciones Generales del Proceso Evaluativo' },
];

const PROFESIONALES_FUDEI = [
  'Educador/a Diferencial',
  'Psicopedagogo/a',
  'Psicólogo/a',
  'Fonoaudiólogo/a',
  'Terapeuta Ocupacional',
  'Kinesiólogo/a',
  'Co-Educador Sordo',
  'Intérprete en Lengua de Señas Chilena (LSCh)',
];

export const FudeiTab: React.FC<{ expedienteId: string; onToast: (m: string) => void }> = ({ expedienteId, onToast }) => {
  const [loading, setLoading] = useState(true);
  const [ambitosCatalogo, setAmbitosCatalogo] = useState<Record<string, string[]>>({});
  const [pct, setPct] = useState(0);
  const [codigo, setCodigo] = useState('');
  const [copiedKey, setCopiedKey] = useState('');

  const [indices, setIndices] = useState<Record<string, string>>({});
  const [ambitos, setAmbitos] = useState<Record<string, string[]>>({});
  const [fortalezas81, setFortalezas81] = useState('');
  const [profs, setProfs] = useState<string[]>(['Educador/a Diferencial']);
  const [requierePaci, setRequierePaci] = useState(false);

  const load = async () => {
    setLoading(true);
    try {
      const { data } = await api.get(`/fudei/${expedienteId}`);
      setAmbitosCatalogo(data.ambitosCatalogo || {});
      if (data.fudei) {
        setPct(data.fudei.porcentajeCompletitud || 0);
        setCodigo(data.fudei.codigoVerificacion || '');
        setIndices(data.fudei.antecedentesIndicesJson || {});
        setAmbitos(data.fudei.ambitosNeeJson || {});
        setFortalezas81(data.fudei.fortalezasIndice81 || '');
        setProfs(Array.isArray(data.fudei.profesionalesRequeridosJson) ? data.fudei.profesionalesRequeridosJson : ['Educador/a Diferencial']);
        setRequierePaci(Boolean(data.fudei.requierePaci));
      }
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    load();
  }, [expedienteId]);

  const copiarCampo = async (key: string, val: string) => {
    await navigator.clipboard.writeText(val || '');
    setCopiedKey(key);
    setTimeout(() => setCopiedKey(''), 1800);
  };

  const toggleAmbito = (amb: string, item: string) => {
    const arr = ambitos[amb] || [];
    const next = arr.includes(item) ? arr.filter((x) => x !== item) : [...arr, item];
    setAmbitos({ ...ambitos, [amb]: next });
  };

  const toggleProf = (p: string) => {
    setProfs(profs.includes(p) ? profs.filter((x) => x !== p) : [...profs, p]);
  };

  const save = async (estado: string) => {
    const { data } = await api.put(`/fudei/${expedienteId}`, {
      estado,
      antecedentesIndicesJson: indices,
      ambitosNeeJson: ambitos,
      fortalezasIndice81: fortalezas81,
      profesionalesRequeridosJson: profs,
      requierePaci,
    });
    setPct(data.porcentajeCompletitud || 0);
    setCodigo(data.codigoVerificacion || '');
    onToast(`Borrador FUDEI guardado (${data.porcentajeCompletitud}% completado).`);
  };

  if (loading) return <div className="py-10 text-center text-slate-500 text-sm">Cargando workspace FUDEI MINEDUC...</div>;

  return (
    <div className="bg-white rounded-xl border border-slate-200 p-6 space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4 border-b pb-4">
        <div>
          <h3 className="text-lg font-bold text-[#016098]">Borrador FUDEI — Mapeo Exacto Comunidad Escolar MINEDUC</h3>
          <p className="text-xs text-slate-500">
            Contadores estrictos de 500 caracteres y botón de copiado rápido por Índice MINEDUC {codigo && `• QR: ${codigo}`}
          </p>
        </div>
        <div className="flex items-center gap-3">
          <div className="w-40">
            <div className="flex justify-between text-[11px] font-bold text-[#016098] mb-1">
              <span>Completitud</span>
              <span>{pct}%</span>
            </div>
            <div className="w-full h-2 bg-slate-200 rounded-full overflow-hidden">
              <div className="h-full bg-[#39BABD] transition-all" style={{ width: `${pct}%` }} />
            </div>
          </div>
          <button type="button" onClick={() => downloadSecureFile(`/fudei/${expedienteId}/pdf`, `FUDEI_${expedienteId}.pdf`)} className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg border border-red-300 text-red-800 text-xs font-semibold hover:bg-red-50 cursor-pointer">
            <Download className="w-3.5 h-3.5" /> PDF Borrador FUDEI
          </button>
        </div>
      </div>

      {/* Índices 13 a 21 */}
      <div className="space-y-3">
        <h4 className="font-bold text-sm text-[#016098]">Antecedentes de Evaluación Integral (Índices 13 al 21 — Máx. 500 caracteres)</h4>
        <div className="grid md:grid-cols-2 gap-4">
          {INDICES_FUDEI.map((item) => {
            const val = indices[item.key] || '';
            const over = val.length > 500;
            return (
              <div key={item.key} className="space-y-1">
                <div className="flex items-center justify-between gap-2 text-xs">
                  <label className="font-semibold text-slate-700">
                    <span className="px-1.5 py-0.5 rounded bg-[#016098]/10 text-[#016098] font-bold mr-1.5">{item.indice}</span>
                    {item.label}
                  </label>
                  <div className="flex items-center gap-2 shrink-0">
                    <span className={`text-[11px] font-mono ${over ? 'text-red-600 font-bold' : 'text-slate-400'}`}>
                      {val.length}/500
                    </span>
                    <button
                      type="button"
                      onClick={() => copiarCampo(item.key, val)}
                      className="inline-flex items-center gap-1 px-2 py-0.5 rounded bg-slate-100 hover:bg-[#39BABD] hover:text-white text-[10px] font-semibold cursor-pointer transition"
                    >
                      {copiedKey === item.key ? <Check className="w-3 h-3" /> : <Copy className="w-3 h-3" />}
                      {copiedKey === item.key ? 'Copiado' : 'Copiar'}
                    </button>
                  </div>
                </div>
                <textarea
                  rows={3}
                  maxLength={500}
                  value={val}
                  onChange={(e) => setIndices({ ...indices, [item.key]: e.target.value })}
                  className={`w-full border rounded-lg px-3 py-2 text-xs ${over ? 'border-red-400' : 'border-slate-300'}`}
                />
              </div>
            );
          })}
        </div>
      </div>

      {/* 10 Ámbitos de NEE */}
      <div className="space-y-3 border-t pt-4">
        <h4 className="font-bold text-sm text-[#016098]">Identificación de NEE — 10 Ámbitos Oficiales FUDEI</h4>
        <div className="grid md:grid-cols-2 gap-3">
          {Object.entries(ambitosCatalogo).map(([amb, items]) => (
            <div key={amb} className="p-3 rounded-xl bg-slate-50 border border-slate-200 space-y-1.5">
              <p className="text-xs font-bold text-[#016098]">{amb}</p>
              <div className="space-y-1">
                {items.map((it) => (
                  <label key={it} className="flex items-center gap-2 text-xs text-slate-700 cursor-pointer">
                    <input type="checkbox" checked={(ambitos[amb] || []).includes(it)} onChange={() => toggleAmbito(amb, it)} />
                    <span>{it}</span>
                  </label>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Índice 81 + Profesionales + PACI */}
      <div className="space-y-4 border-t pt-4">
        <div>
          <div className="flex items-center justify-between text-xs mb-1">
            <label className="font-semibold text-slate-700">
              <span className="px-1.5 py-0.5 rounded bg-[#016098]/10 text-[#016098] font-bold mr-1.5">Índice 81</span>
              Fortalezas Personales del Estudiante
            </label>
            <button type="button" onClick={() => copiarCampo('idx81', fortalezas81)} className="inline-flex items-center gap-1 px-2 py-0.5 rounded bg-slate-100 hover:bg-[#39BABD] hover:text-white text-[10px] font-semibold cursor-pointer">
              <Copy className="w-3 h-3" /> Copiar ({fortalezas81.length}/500)
            </button>
          </div>
          <textarea rows={2} maxLength={500} value={fortalezas81} onChange={(e) => setFortalezas81(e.target.value)} className="w-full border rounded-lg px-3 py-2 text-xs" />
        </div>

        <div className="grid md:grid-cols-2 gap-4">
          <div className="p-3.5 rounded-xl bg-slate-50 border">
            <p className="text-xs font-bold text-[#016098] mb-2">Profesionales Requeridos (mínimo 2 según FUDEI)</p>
            <div className="grid grid-cols-2 gap-1.5 text-xs">
              {PROFESIONALES_FUDEI.map((p) => (
                <label key={p} className="flex items-center gap-1.5 cursor-pointer">
                  <input type="checkbox" checked={profs.includes(p)} onChange={() => toggleProf(p)} />
                  <span>{p}</span>
                </label>
              ))}
            </div>
          </div>
          <div className="p-3.5 rounded-xl bg-blue-50/70 border border-blue-200 flex flex-col justify-center">
            <label className="flex items-start gap-2.5 text-xs font-bold text-[#016098] cursor-pointer">
              <input type="checkbox" checked={requierePaci} onChange={(e) => setRequierePaci(e.target.checked)} className="mt-0.5" />
              <span>
                El/la estudiante requiere Plan de Adecuación Curricular Individual (PACI — Decreto 83)
                <span className="block font-normal text-slate-600 mt-1">
                  Recuerda completar la pestaña PACI (D° 83) si marcas esta opción para cumplimiento ante fiscalización.
                </span>
              </span>
            </label>
          </div>
        </div>
      </div>

      <div className="flex justify-end gap-2 pt-3 border-t">
        <button onClick={() => save('BORRADOR')} className="px-4 py-2 rounded-lg border text-sm font-semibold text-slate-700 cursor-pointer">
          Guardar Borrador
        </button>
        <button onClick={() => save('COMPLETADO')} className="inline-flex items-center gap-1.5 px-5 py-2 rounded-lg bg-[#016098] hover:bg-[#024a8d] text-white text-sm font-semibold cursor-pointer">
          <Save className="w-4 h-4" /> Finalizar Borrador FUDEI
        </button>
      </div>
    </div>
  );
};
