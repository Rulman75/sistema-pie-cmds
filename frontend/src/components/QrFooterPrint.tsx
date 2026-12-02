import React from 'react';

interface QrFooterPrintProps {
  codigo: string;
  detalle?: string;
}

export const QrFooterPrint: React.FC<QrFooterPrintProps> = ({ codigo, detalle }) => {
  const verifyUrl = `${window.location.origin}/verificar/${codigo}`;

  return (
    <div className="avoid-break mt-6 border border-slate-300 bg-slate-50 rounded p-3 flex items-center justify-between gap-4 text-[11px] text-slate-700">
      <div className="space-y-0.5">
        <p className="font-bold text-slate-900 uppercase tracking-wide text-[10px]">
          Validación Documental Digital — CMDS Antofagasta (Área PIE)
        </p>
        <p>
          Código de Verificación:{' '}
          <strong className="text-blue-800 font-mono">{codigo}</strong>
        </p>
        <p className="text-[10px] text-slate-500 break-all">
          Verifique la autenticidad e integridad de este documento en: {verifyUrl}
        </p>
        {detalle && <p className="text-[10px] italic text-slate-500">{detalle}</p>}
      </div>
      <div className="shrink-0 text-center">
        <img
          src={`/api/verificar/${encodeURIComponent(codigo)}/qr`}
          alt={`QR ${codigo}`}
          className="w-16 h-16 border border-slate-200 bg-white p-0.5 rounded"
        />
      </div>
    </div>
  );
};
