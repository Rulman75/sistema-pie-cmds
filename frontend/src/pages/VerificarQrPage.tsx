import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { CheckCircle2, XCircle } from 'lucide-react';
import { api } from '../api';

export const VerificarQrPage: React.FC = () => {
  const { codigo } = useParams();
  const [data, setData] = useState<{
    valido: boolean;
    tipoDocumento?: string;
    establecimiento?: string;
    anioEscolar?: number;
    estado?: string;
    actualizadoEn?: string;
  } | null>(null);

  useEffect(() => {
    if (!codigo) return;
    api
      .get(`/verificar/${codigo}`)
      .then((r) => setData(r.data))
      .catch(() => setData({ valido: false }));
  }, [codigo]);

  return (
    <div className="min-h-screen bg-slate-100 flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl shadow-lg max-w-md w-full p-6 border border-slate-200 text-center space-y-4">
        <p className="text-xs font-bold text-blue-800 uppercase tracking-wider">CMDS Antofagasta — Verificación Documental PIE</p>
        {data === null ? (
          <p className="text-sm text-slate-500">Verificando código {codigo}...</p>
        ) : data.valido ? (
          <>
            <CheckCircle2 className="w-12 h-12 text-emerald-600 mx-auto" />
            <h1 className="text-lg font-bold text-slate-900">Documento Oficial Válido</h1>
            <div className="text-left bg-slate-50 rounded-xl p-4 text-xs space-y-1.5 border">
              <p><strong>Código:</strong> {codigo}</p>
              <p><strong>Tipo:</strong> {data.tipoDocumento}</p>
              <p><strong>Establecimiento:</strong> {data.establecimiento}</p>
              <p><strong>Año Escolar:</strong> {data.anioEscolar}</p>
              <p><strong>Estado:</strong> {data.estado}</p>
              {data.actualizadoEn && <p><strong>Última actualización:</strong> {new Date(data.actualizadoEn).toLocaleString('es-CL')}</p>}
            </div>
          </>
        ) : (
          <>
            <XCircle className="w-12 h-12 text-red-600 mx-auto" />
            <h1 className="text-lg font-bold text-slate-900">Código No Encontrado</h1>
            <p className="text-xs text-slate-500">El código <strong>{codigo}</strong> no corresponde a un documento registrado en la plataforma PIE CMDS.</p>
          </>
        )}
      </div>
    </div>
  );
};
