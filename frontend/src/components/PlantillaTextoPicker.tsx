import React, { useEffect, useState } from 'react';
import { Sparkles, X, Search, Plus, Trash2 } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { api } from '../api';

interface ContextoVariables {
  estudiante: string;
  curso: string;
  diagnostico: string;
  establecimiento: string;
  codigoDiagnostico?: string;
  expedienteId?: number;
}

interface Props {
  categoria: string;
  contexto: ContextoVariables;
  currentValue: string;
  onChange: (nextValue: string) => void;
}

interface RedaccionPropia {
  id: number;
  titulo: string;
  texto: string;
  codigoDiagnostico?: string | null;
  usuario?: { nombreIdentidad: string };
}

function interpolate(texto: string, ctx: ContextoVariables): string {
  return texto
    .replace(/\{\{estudiante\}\}/g, ctx.estudiante || 'el/la estudiante')
    .replace(/\{\{curso\}\}/g, ctx.curso || 'su curso actual')
    .replace(/\{\{diagnostico\}\}/g, ctx.diagnostico || 'su diagnóstico')
    .replace(/\{\{establecimiento\}\}/g, ctx.establecimiento || 'el establecimiento');
}

export const PlantillaTextoPicker: React.FC<Props> = ({ categoria, contexto, currentValue, onChange }) => {
  const { catalogos } = useAuth();
  const [open, setOpen] = useState(false);
  const [subTab, setSubTab] = useState<'cmds' | 'propias' | 'estudiante'>('cmds');
  const [busqueda, setBusqueda] = useState('');
  const [propias, setPropias] = useState<RedaccionPropia[]>([]);
  const [reutilizables, setReutilizables] = useState<{ origen: string; titulo: string; texto: string }[]>([]);
  const [creando, setCreando] = useState(false);
  const [nuevoTitulo, setNuevoTitulo] = useState('');
  const [nuevoTexto, setNuevoTexto] = useState('');

  const institucionales = catalogos?.textosPredefinidos?.[categoria] || [];

  useEffect(() => {
    if (!open) return;
    api.get<RedaccionPropia[]>('/redacciones', { params: { categoria } }).then((r) => setPropias(r.data)).catch(() => {});
    if (contexto.expedienteId) {
      api
        .get<{ origen: string; titulo: string; texto: string }[]>(`/redacciones/expediente/${contexto.expedienteId}/reutilizables`)
        .then((r) => setReutilizables(r.data))
        .catch(() => {});
    }
  }, [open, categoria, contexto.expedienteId]);

  const aplicar = (textoRaw: string, modo: 'reemplazar' | 'agregar') => {
    const textoFinal = interpolate(textoRaw, contexto);
    if (modo === 'agregar' && currentValue.trim()) {
      onChange(`${currentValue.trim()}\n\n${textoFinal}`);
    } else {
      onChange(textoFinal);
    }
    setOpen(false);
  };

  const guardarPropia = async () => {
    if (!nuevoTitulo.trim() || !nuevoTexto.trim()) return;
    const { data } = await api.post<RedaccionPropia>('/redacciones', {
      categoria,
      titulo: nuevoTitulo,
      texto: nuevoTexto,
      codigoDiagnostico: contexto.codigoDiagnostico,
      compartidaEstablecimiento: true,
    });
    setPropias([data, ...propias]);
    setNuevoTitulo('');
    setNuevoTexto('');
    setCreando(false);
  };

  const borrarPropia = async (id: number) => {
    await api.delete(`/redacciones/${id}`);
    setPropias(propias.filter((p) => p.id !== id));
  };

  const q = busqueda.toLowerCase();
  const instFiltradas = [...institucionales]
    .sort((a, b) => (b.diagnosticos?.includes(contexto.codigoDiagnostico || '') ? 1 : 0) - (a.diagnosticos?.includes(contexto.codigoDiagnostico || '') ? 1 : 0))
    .filter((i) => !q || i.titulo.toLowerCase().includes(q) || i.texto.toLowerCase().includes(q));

  const propiasFiltradas = propias.filter((i) => !q || i.titulo.toLowerCase().includes(q) || i.texto.toLowerCase().includes(q));
  const reutFiltradas = reutilizables.filter((i) => !q || i.titulo.toLowerCase().includes(q) || i.texto.toLowerCase().includes(q));

  return (
    <div className="relative inline-block">
      <button
        type="button"
        onClick={() => setOpen(!open)}
        className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-[#39BABD]/15 hover:bg-[#39BABD]/25 text-[#016098] text-[11px] font-semibold transition cursor-pointer"
        title="Banco de Redacciones PIE (Institucionales, Mis Redacciones y del Estudiante)"
      >
        <Sparkles className="w-3 h-3 text-[#39BABD]" />
        Banco de Redacciones
      </button>

      {open && (
        <div className="absolute right-0 mt-1.5 w-80 sm:w-[430px] bg-white rounded-xl shadow-2xl border border-slate-200 p-3 z-50 space-y-2.5">
          <div className="flex items-center justify-between border-b pb-2">
            <span className="text-xs font-bold text-[#016098]">Banco de Redacciones PIE</span>
            <button type="button" onClick={() => setOpen(false)} className="text-slate-400 hover:text-slate-700 cursor-pointer">
              <X className="w-4 h-4" />
            </button>
          </div>

          <div className="flex gap-1 text-[11px] font-semibold">
            <button type="button" onClick={() => setSubTab('cmds')} className={`flex-1 py-1 rounded-md cursor-pointer ${subTab === 'cmds' ? 'bg-[#016098] text-white' : 'bg-slate-100 text-slate-600'}`}>
              CMDS ({institucionales.length})
            </button>
            <button type="button" onClick={() => setSubTab('propias')} className={`flex-1 py-1 rounded-md cursor-pointer ${subTab === 'propias' ? 'bg-[#016098] text-white' : 'bg-slate-100 text-slate-600'}`}>
              Mis Redacciones ({propias.length})
            </button>
            <button type="button" onClick={() => setSubTab('estudiante')} className={`flex-1 py-1 rounded-md cursor-pointer ${subTab === 'estudiante' ? 'bg-[#016098] text-white' : 'bg-slate-100 text-slate-600'}`}>
              Del Estudiante ({reutilizables.length})
            </button>
          </div>

          <div className="relative">
            <Search className="w-3.5 h-3.5 text-slate-400 absolute left-2.5 top-2" />
            <input
              value={busqueda}
              onChange={(e) => setBusqueda(e.target.value)}
              placeholder="Buscar redacción..."
              className="w-full pl-8 pr-2 py-1.5 border rounded-lg text-xs"
            />
          </div>

          {subTab === 'propias' && (
            <div>
              {!creando ? (
                <button
                  type="button"
                  onClick={() => {
                    setCreando(true);
                    setNuevoTexto(currentValue || '');
                  }}
                  className="w-full py-1.5 rounded-lg border border-dashed border-[#016098] text-[#016098] text-xs font-semibold hover:bg-blue-50 flex items-center justify-center gap-1 cursor-pointer"
                >
                  <Plus className="w-3.5 h-3.5" /> Crear / Guardar mi redacción reutilizable
                </button>
              ) : (
                <div className="p-2.5 rounded-lg bg-blue-50/70 border border-blue-200 space-y-1.5 text-xs">
                  <input placeholder="Título de tu redacción (ej. Sugerencia TEA aula)" value={nuevoTitulo} onChange={(e) => setNuevoTitulo(e.target.value)} className="w-full border rounded px-2 py-1 bg-white" />
                  <textarea rows={2} placeholder="Texto (puedes usar {{estudiante}}, {{curso}}, {{diagnostico}})" value={nuevoTexto} onChange={(e) => setNuevoTexto(e.target.value)} className="w-full border rounded px-2 py-1 bg-white" />
                  <div className="flex justify-end gap-1">
                    <button type="button" onClick={() => setCreando(false)} className="px-2 py-1 rounded border bg-white text-[10px]">Cancelar</button>
                    <button type="button" onClick={guardarPropia} className="px-2.5 py-1 rounded bg-[#016098] text-white text-[10px] font-bold cursor-pointer">Guardar</button>
                  </div>
                </div>
              )}
            </div>
          )}

          <div className="max-h-60 overflow-y-auto space-y-2">
            {subTab === 'cmds' &&
              instFiltradas.map((item) => (
                <div key={item.id} className="p-2.5 rounded-lg bg-slate-50 border space-y-1">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-bold text-slate-800">{item.titulo}</span>
                    {item.diagnosticos?.includes(contexto.codigoDiagnostico || '') && (
                      <span className="px-1.5 py-0.5 rounded bg-[#39BABD] text-white text-[9px] font-bold">{contexto.codigoDiagnostico}</span>
                    )}
                  </div>
                  <p className="text-[11px] text-slate-600 line-clamp-3">{interpolate(item.texto, contexto)}</p>
                  <div className="flex justify-end gap-1.5 pt-1">
                    <button type="button" onClick={() => aplicar(item.texto, 'agregar')} className="px-2 py-0.5 rounded border bg-white text-[10px] font-semibold cursor-pointer">+ Agregar</button>
                    <button type="button" onClick={() => aplicar(item.texto, 'reemplazar')} className="px-2 py-0.5 rounded bg-[#016098] text-white text-[10px] font-semibold cursor-pointer">Usar</button>
                  </div>
                </div>
              ))}

            {subTab === 'propias' &&
              propiasFiltradas.map((item) => (
                <div key={item.id} className="p-2.5 rounded-lg bg-slate-50 border space-y-1">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-bold text-slate-800">{item.titulo}</span>
                    <button type="button" onClick={() => borrarPropia(item.id)} className="text-slate-400 hover:text-red-600 cursor-pointer"><Trash2 className="w-3 h-3" /></button>
                  </div>
                  <p className="text-[11px] text-slate-600 line-clamp-3">{interpolate(item.texto, contexto)}</p>
                  <div className="flex justify-end gap-1.5 pt-1">
                    <button type="button" onClick={() => aplicar(item.texto, 'agregar')} className="px-2 py-0.5 rounded border bg-white text-[10px] font-semibold cursor-pointer">+ Agregar</button>
                    <button type="button" onClick={() => aplicar(item.texto, 'reemplazar')} className="px-2 py-0.5 rounded bg-[#016098] text-white text-[10px] font-semibold cursor-pointer">Usar</button>
                  </div>
                </div>
              ))}

            {subTab === 'estudiante' &&
              reutFiltradas.map((item, idx) => (
                <div key={idx} className="p-2.5 rounded-lg bg-emerald-50/60 border border-emerald-200 space-y-1">
                  <span className="text-[10px] font-bold text-emerald-800">{item.origen} • {item.titulo}</span>
                  <p className="text-[11px] text-slate-700 line-clamp-3">{item.texto}</p>
                  <div className="flex justify-end gap-1.5 pt-1">
                    <button type="button" onClick={() => aplicar(item.texto, 'agregar')} className="px-2 py-0.5 rounded border bg-white text-[10px] font-semibold cursor-pointer">+ Agregar</button>
                    <button type="button" onClick={() => aplicar(item.texto, 'reemplazar')} className="px-2 py-0.5 rounded bg-emerald-700 text-white text-[10px] font-semibold cursor-pointer">Reutilizar</button>
                  </div>
                </div>
              ))}
          </div>
        </div>
      )}
    </div>
  );
};
