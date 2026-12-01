import React, { useEffect, useState } from 'react';
import { Download, Save, Plus, AlertCircle, FileCheck2, MessageSquare } from 'lucide-react';
import { api, downloadSecureFile } from '../api';

interface DecItem {
  id: number;
  codigoCertificado: string;
  fechaHora: string;
  duracionMinutos: number;
  contextoDetonante: string;
  descripcionEpisodio: string;
  estrategiasAplicadas: string;
  requirioApoderado: boolean;
  nombreApoderadoAsistente?: string | null;
  rutApoderadoAsistente?: string | null;
  horaLlegadaApoderado?: string | null;
  horaRetiroApoderado?: string | null;
  profesional: { nombreIdentidad: string };
}

interface ActaItem {
  id: number;
  fecha: string;
  nombreApoderado: string;
  motivo: string;
  temasTratados: string;
  acuerdos: string;
  profesional: { nombreIdentidad: string };
}

export const LeyTeaTab: React.FC<{ expedienteId: string; onToast: (m: string) => void }> = ({ expedienteId, onToast }) => {
  const [loading, setLoading] = useState(true);
  const [paecCode, setPaecCode] = useState('');
  const [paec, setPaec] = useState({
    estado: 'BORRADOR',
    detonantes: '',
    senalesAlerta: '',
    estrategiasPrevencion: '',
    protocoloContencion: '',
    adultosReferentes: [{ nombre: '', cargo: 'Educadora Diferencial / Psicólogo', telefono: '' }],
    acuerdosFamilia: '',
  });
  const [decs, setDecs] = useState<DecItem[]>([]);
  const [actas, setActas] = useState<ActaItem[]>([]);

  const [decForm, setDecForm] = useState({
    duracionMinutos: 15,
    contextoDetonante: '',
    descripcionEpisodio: '',
    estrategiasAplicadas: '',
    requirioApoderado: true,
    nombreApoderadoAsistente: '',
    rutApoderadoAsistente: '',
    horaLlegadaApoderado: '10:15',
    horaRetiroApoderado: '11:00',
    acuerdosPosteriores: '',
  });

  const [actaForm, setActaForm] = useState({
    nombreApoderado: '',
    rutApoderado: '',
    motivo: 'Seguimiento PAEC / Apoyos PIE',
    temasTratados: '',
    acuerdos: '',
  });

  const load = async () => {
    setLoading(true);
    try {
      const { data } = await api.get(`/ley-tea/${expedienteId}`);
      setDecs(data.bitacorasDec || []);
      setActas(data.actasEntrevista || []);
      if (data.paec) {
        setPaecCode(data.paec.codigoVerificacion || '');
        setPaec({
          estado: data.paec.estado || 'BORRADOR',
          detonantes: data.paec.detonantes || '',
          senalesAlerta: data.paec.senalesAlerta || '',
          estrategiasPrevencion: data.paec.estrategiasPrevencion || '',
          protocoloContencion: data.paec.protocoloContencion || '',
          adultosReferentes:
            Array.isArray(data.paec.adultosReferentesJson) && data.paec.adultosReferentesJson.length > 0
              ? data.paec.adultosReferentesJson
              : paec.adultosReferentes,
          acuerdosFamilia: data.paec.acuerdosFamilia || '',
        });
      }
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    load();
  }, [expedienteId]);

  const savePaec = async (estado: string) => {
    await api.put(`/ley-tea/${expedienteId}/paec`, {
      estado,
      detonantes: paec.detonantes,
      senalesAlerta: paec.senalesAlerta,
      estrategiasPrevencion: paec.estrategiasPrevencion,
      protocoloContencion: paec.protocoloContencion,
      adultosReferentesJson: paec.adultosReferentes,
      acuerdosFamilia: paec.acuerdosFamilia,
    });
    onToast(`Plan PAEC Ley 21.545 guardado (${estado}).`);
    load();
  };

  const registrarDec = async (e: React.FormEvent) => {
    e.preventDefault();
    await api.post(`/ley-tea/${expedienteId}/dec`, decForm);
    setDecForm({ ...decForm, contextoDetonante: '', descripcionEpisodio: '', estrategiasAplicadas: '', acuerdosPosteriores: '' });
    onToast('Episodio DEC registrado. Certificado para apoderado disponible en PDF con QR.');
    load();
  };

  const registrarActa = async (e: React.FormEvent) => {
    e.preventDefault();
    await api.post(`/ley-tea/${expedienteId}/actas-entrevista`, actaForm);
    setActaForm({ ...actaForm, temasTratados: '', acuerdos: '' });
    onToast('Acta de entrevista con apoderado registrada.');
    load();
  };

  if (loading) return <div className="py-10 text-center text-slate-500 text-sm">Cargando módulo Ley de Autismo N° 21.545...</div>;

  return (
    <div className="space-y-6">
      {/* 1. PAEC */}
      <div className="bg-white rounded-xl border border-slate-200 p-6 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b pb-3">
          <div>
            <span className="px-2 py-0.5 rounded bg-[#39BABD]/20 text-[#016098] text-[11px] font-bold">
              Ley N° 21.545 • Circular N° 586 SuperEduc
            </span>
            <h3 className="text-lg font-bold text-[#016098] mt-1">Plan de Acompañamiento Emocional y Conductual (PAEC)</h3>
            {paecCode && <p className="text-xs text-slate-500">Código QR: <code>{paecCode}</code></p>}
          </div>
          <button type="button" onClick={() => downloadSecureFile(`/ley-tea/${expedienteId}/paec/pdf`, `PAEC_${expedienteId}.pdf`)} className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg border border-red-300 text-red-800 text-xs font-semibold hover:bg-red-50 cursor-pointer">
            <Download className="w-3.5 h-3.5" /> Exportar PAEC .PDF con QR
          </button>
        </div>

        <div className="grid md:grid-cols-2 gap-4 text-sm">
          <div>
            <label className="block text-xs font-semibold mb-1">Estímulos o Situaciones Detonantes</label>
            <textarea rows={3} value={paec.detonantes} onChange={(e) => setPaec({ ...paec, detonantes: e.target.value })} className="w-full border rounded-lg px-3 py-2" placeholder="Ej: Ruidos intensos, cambios imprevistos de horario, sobrecarga sensorial..." />
          </div>
          <div>
            <label className="block text-xs font-semibold mb-1">Señales Tempranas de Alerta</label>
            <textarea rows={3} value={paec.senalesAlerta} onChange={(e) => setPaec({ ...paec, senalesAlerta: e.target.value })} className="w-full border rounded-lg px-3 py-2" placeholder="Ej: Se tapa los oídos, inquietud motora, aislamiento repentino..." />
          </div>
          <div>
            <label className="block text-xs font-semibold mb-1">Estrategias de Prevención y Regulación</label>
            <textarea rows={3} value={paec.estrategiasPrevencion} onChange={(e) => setPaec({ ...paec, estrategiasPrevencion: e.target.value })} className="w-full border rounded-lg px-3 py-2" placeholder="Ej: Tarjeta de pausa, protectores auditivos, anticipación visual..." />
          </div>
          <div>
            <label className="block text-xs font-semibold mb-1">Protocolo de Contención ante Episodio DEC</label>
            <textarea rows={3} value={paec.protocoloContencion} onChange={(e) => setPaec({ ...paec, protocoloContencion: e.target.value })} className="w-full border rounded-lg px-3 py-2" placeholder="Pasos claros de acompañamiento seguro, espacio de calma y aviso a familia..." />
          </div>
          <div className="md:col-span-2">
            <label className="block text-xs font-semibold mb-1">Acuerdos de Coordinación con la Familia</label>
            <textarea rows={2} value={paec.acuerdosFamilia} onChange={(e) => setPaec({ ...paec, acuerdosFamilia: e.target.value })} className="w-full border rounded-lg px-3 py-2" />
          </div>
        </div>

        <div className="space-y-2 border-t pt-3">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-[#016098]">Adultos Referentes Designados</span>
            <button type="button" onClick={() => setPaec({ ...paec, adultosReferentes: [...paec.adultosReferentes, { nombre: '', cargo: '', telefono: '' }] })} className="inline-flex items-center gap-1 px-2 py-1 rounded bg-blue-50 text-[#016098] text-xs font-semibold cursor-pointer">
              <Plus className="w-3 h-3" /> Agregar Referente
            </button>
          </div>
          {paec.adultosReferentes.map((r, i) => (
            <div key={i} className="grid sm:grid-cols-3 gap-2 text-xs">
              <input placeholder="Nombre adulto referente" value={r.nombre} onChange={(e) => { const next = [...paec.adultosReferentes]; next[i].nombre = e.target.value; setPaec({ ...paec, adultosReferentes: next }); }} className="border rounded px-2.5 py-1.5" />
              <input placeholder="Cargo / Rol" value={r.cargo} onChange={(e) => { const next = [...paec.adultosReferentes]; next[i].cargo = e.target.value; setPaec({ ...paec, adultosReferentes: next }); }} className="border rounded px-2.5 py-1.5" />
              <input placeholder="Teléfono / Anexo" value={r.telefono} onChange={(e) => { const next = [...paec.adultosReferentes]; next[i].telefono = e.target.value; setPaec({ ...paec, adultosReferentes: next }); }} className="border rounded px-2.5 py-1.5" />
            </div>
          ))}
        </div>

        <div className="flex justify-end gap-2 pt-3 border-t">
          <button onClick={() => savePaec('BORRADOR')} className="px-4 py-2 rounded-lg border text-xs font-semibold text-slate-700 cursor-pointer">Guardar Borrador</button>
          <button onClick={() => savePaec('COMPLETADO')} className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#016098] text-white text-xs font-semibold cursor-pointer">
            <Save className="w-3.5 h-3.5" /> Guardar PAEC Activo
          </button>
        </div>
      </div>

      {/* 2. BITÁCORA DEC + CERTIFICADO APODERADO */}
      <div className="grid lg:grid-cols-2 gap-5">
        <form onSubmit={registrarDec} className="bg-white rounded-xl border border-slate-200 p-5 space-y-3 text-sm">
          <h4 className="font-bold text-[#016098] flex items-center gap-2">
            <AlertCircle className="w-4 h-4 text-[#EB567F]" /> Registrar Episodio DEC (Desregulación Emocional)
          </h4>
          <div className="grid sm:grid-cols-2 gap-2.5">
            <div>
              <label className="block text-xs font-semibold mb-1">Duración aprox. (min)</label>
              <input type="number" value={decForm.duracionMinutos} onChange={(e) => setDecForm({ ...decForm, duracionMinutos: Number(e.target.value) })} className="w-full border rounded-lg px-3 py-1.5" />
            </div>
            <div>
              <label className="block text-xs font-semibold mb-1">Contexto / Detonante *</label>
              <input required value={decForm.contextoDetonante} onChange={(e) => setDecForm({ ...decForm, contextoDetonante: e.target.value })} className="w-full border rounded-lg px-3 py-1.5" placeholder="Ej: Recreo / cambio de clase" />
            </div>
          </div>
          <textarea required rows={2} value={decForm.descripcionEpisodio} onChange={(e) => setDecForm({ ...decForm, descripcionEpisodio: e.target.value })} placeholder="Descripción objetiva del episodio..." className="w-full border rounded-lg px-3 py-1.5" />
          <textarea required rows={2} value={decForm.estrategiasAplicadas} onChange={(e) => setDecForm({ ...decForm, estrategiasAplicadas: e.target.value })} placeholder="Estrategias de acompañamiento y contención aplicadas..." className="w-full border rounded-lg px-3 py-1.5" />

          <div className="p-3 rounded-lg bg-blue-50/70 border border-blue-100 space-y-2 text-xs">
            <label className="inline-flex items-center gap-2 font-bold text-[#016098] cursor-pointer">
              <input type="checkbox" checked={decForm.requirioApoderado} onChange={(e) => setDecForm({ ...decForm, requirioApoderado: e.target.checked })} />
              Requirió concurrencia presencial del apoderado/a (habilita Certificado Laboral Ley 21.545)
            </label>
            {decForm.requirioApoderado && (
              <div className="grid sm:grid-cols-2 gap-2">
                <input placeholder="Nombre Apoderado/a Asistente" value={decForm.nombreApoderadoAsistente} onChange={(e) => setDecForm({ ...decForm, nombreApoderadoAsistente: e.target.value })} className="border rounded px-2 py-1.5 bg-white" />
                <input placeholder="RUT Apoderado/a" value={decForm.rutApoderadoAsistente} onChange={(e) => setDecForm({ ...decForm, rutApoderadoAsistente: e.target.value })} className="border rounded px-2 py-1.5 bg-white" />
                <input placeholder="Hora llegada (ej. 10:15)" value={decForm.horaLlegadaApoderado} onChange={(e) => setDecForm({ ...decForm, horaLlegadaApoderado: e.target.value })} className="border rounded px-2 py-1.5 bg-white" />
                <input placeholder="Hora retiro (ej. 11:00)" value={decForm.horaRetiroApoderado} onChange={(e) => setDecForm({ ...decForm, horaRetiroApoderado: e.target.value })} className="border rounded px-2 py-1.5 bg-white" />
              </div>
            )}
          </div>
          <button type="submit" className="w-full py-2 rounded-lg bg-[#016098] hover:bg-[#024a8d] text-white font-semibold cursor-pointer">
            Guardar en Bitácora DEC
          </button>
        </form>

        <div className="bg-white rounded-xl border border-slate-200 p-5 space-y-3">
          <h4 className="font-bold text-slate-900 text-sm">Historial de Episodios DEC y Certificados</h4>
          <div className="space-y-2.5 max-h-96 overflow-y-auto">
            {decs.map((d) => (
              <div key={d.id} className="p-3 rounded-xl bg-slate-50 border text-xs space-y-1.5">
                <div className="flex items-center justify-between gap-2">
                  <span className="font-bold text-[#016098]">{new Date(d.fechaHora).toLocaleString('es-CL')} ({d.duracionMinutos} min)</span>
                  {d.requirioApoderado && (
                    <button
                      type="button"
                      onClick={() => downloadSecureFile(`/ley-tea/${expedienteId}/dec/${d.id}/certificado-pdf`, `Certificado_DEC_${d.id}.pdf`)}
                      className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md bg-emerald-600 text-white font-bold hover:bg-emerald-700 cursor-pointer"
                    >
                      <FileCheck2 className="w-3 h-3" /> Certificado Apoderado PDF
                    </button>
                  )}
                </div>
                <p><strong>Detonante:</strong> {d.contextoDetonante}</p>
                <p className="text-slate-600">{d.descripcionEpisodio}</p>
                <p className="text-[11px] text-slate-400">Registrado por: {d.profesional.nombreIdentidad}</p>
              </div>
            ))}
            {decs.length === 0 && <p className="text-xs text-slate-400 py-4">No hay episodios DEC registrados.</p>}
          </div>
        </div>
      </div>

      {/* 3. ACTAS DE ENTREVISTA APODERADO */}
      <div className="grid lg:grid-cols-2 gap-5">
        <form onSubmit={registrarActa} className="bg-white rounded-xl border border-slate-200 p-5 space-y-3 text-sm">
          <h4 className="font-bold text-[#016098] flex items-center gap-2">
            <MessageSquare className="w-4 h-4 text-[#39BABD]" /> Nueva Acta de Entrevista con Apoderado
          </h4>
          <div className="grid sm:grid-cols-2 gap-2">
            <input required placeholder="Nombre Apoderado/a *" value={actaForm.nombreApoderado} onChange={(e) => setActaForm({ ...actaForm, nombreApoderado: e.target.value })} className="border rounded-lg px-3 py-1.5" />
            <input placeholder="RUT Apoderado/a" value={actaForm.rutApoderado} onChange={(e) => setActaForm({ ...actaForm, rutApoderado: e.target.value })} className="border rounded-lg px-3 py-1.5" />
          </div>
          <input required placeholder="Motivo de entrevista *" value={actaForm.motivo} onChange={(e) => setActaForm({ ...actaForm, motivo: e.target.value })} className="w-full border rounded-lg px-3 py-1.5" />
          <textarea required rows={2} placeholder="Temas tratados..." value={actaForm.temasTratados} onChange={(e) => setActaForm({ ...actaForm, temasTratados: e.target.value })} className="w-full border rounded-lg px-3 py-1.5" />
          <textarea required rows={2} placeholder="Acuerdos y compromisos..." value={actaForm.acuerdos} onChange={(e) => setActaForm({ ...actaForm, acuerdos: e.target.value })} className="w-full border rounded-lg px-3 py-1.5" />
          <button type="submit" className="w-full py-2 rounded-lg bg-[#39BABD] hover:bg-[#2da3a6] text-white font-semibold cursor-pointer">
            Registrar Acta de Entrevista
          </button>
        </form>

        <div className="bg-white rounded-xl border border-slate-200 p-5 space-y-2.5">
          <h4 className="font-bold text-slate-900 text-sm">Actas de Entrevista Registradas</h4>
          {actas.map((a) => (
            <div key={a.id} className="p-3 rounded-lg bg-slate-50 border text-xs space-y-1">
              <div className="flex justify-between font-bold text-[#016098]">
                <span>{a.motivo}</span>
                <span>{new Date(a.fecha).toLocaleDateString('es-CL')}</span>
              </div>
              <p><strong>Apoderado/a:</strong> {a.nombreApoderado}</p>
              <p className="text-slate-600"><strong>Acuerdos:</strong> {a.acuerdos}</p>
            </div>
          ))}
          {actas.length === 0 && <p className="text-xs text-slate-400">Sin actas registradas aún.</p>}
        </div>
      </div>
    </div>
  );
};
