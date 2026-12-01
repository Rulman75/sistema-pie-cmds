import React, { useState } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { Lock, User, AlertCircle, Users, KeyRound, CheckCircle2, X, Clock } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { api } from '../api';

const PERFILES_DEMO = [
  { label: 'Coordinadora PIE (D-75)', rut: '122222222', rol: 'Establecimiento D-75' },
  { label: 'Educadora Diferencial', rut: '133333333', rol: 'Establecimiento D-75' },
  { label: 'Psicólogo Itinerante', rut: '144444444', rol: '3 Establecimientos' },
  { label: 'Fonoaudióloga Itinerante', rut: '155555555', rol: '2 Establecimientos' },
  { label: 'Docente Aula Regular', rut: '177777777', rol: 'Pauta 20 Indicadores' },
];

export const LoginPage: React.FC = () => {
  const { login } = useAuth();
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const closedByInactivity = searchParams.get('reason') === 'inactivity';

  const [rut, setRut] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  // Modal recuperación de contraseña
  const [showRecover, setShowRecover] = useState(false);
  const [recStep, setRecStep] = useState<'solicitar' | 'confirmar' | 'listo'>('solicitar');
  const [recRut, setRecRut] = useState('');
  const [recCodigo, setRecCodigo] = useState('');
  const [recNewPass, setRecNewPass] = useState('');
  const [recConfirmPass, setRecConfirmPass] = useState('');
  const [recInfo, setRecInfo] = useState('');
  const [recError, setRecError] = useState('');
  const [recLoading, setRecLoading] = useState(false);
  const [recCanEnterOtp, setRecCanEnterOtp] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setSubmitting(true);
    try {
      await login(rut, password);
      navigate('/');
    } catch (err: unknown) {
      const msg = (err as { response?: { data?: { error?: string } } })?.response?.data?.error;
      setError(msg || 'No fue posible iniciar sesión.');
    } finally {
      setSubmitting(false);
    }
  };

  const openRecover = () => {
    setShowRecover(true);
    setRecStep('solicitar');
    setRecRut(rut);
    setRecCodigo('');
    setRecNewPass('');
    setRecConfirmPass('');
    setRecInfo('');
    setRecError('');
    setRecCanEnterOtp(false);
  };

  const handleSolicitarOtp = async (e: React.FormEvent) => {
    e.preventDefault();
    setRecError('');
    setRecInfo('');
    setRecLoading(true);
    try {
      const { data } = await api.post('/auth/recuperar-solicitar', { rut: recRut });
      setRecInfo(data.message);
      if (data.tieneCorreo && data.smtpActivo) {
        setRecCanEnterOtp(true);
        setRecStep('confirmar');
      } else {
        setRecCanEnterOtp(false);
      }
    } catch (err: unknown) {
      const msg = (err as { response?: { data?: { error?: string } } })?.response?.data?.error;
      setRecError(msg || 'No fue posible procesar tu solicitud.');
    } finally {
      setRecLoading(false);
    }
  };

  const handleConfirmarOtp = async (e: React.FormEvent) => {
    e.preventDefault();
    setRecError('');
    if (recNewPass !== recConfirmPass) {
      setRecError('Las contraseñas no coinciden.');
      return;
    }
    setRecLoading(true);
    try {
      const { data } = await api.post('/auth/recuperar-confirmar', {
        rut: recRut,
        codigo: recCodigo,
        newPassword: recNewPass,
      });
      setRecInfo(data.message);
      setRecStep('listo');
    } catch (err: unknown) {
      const msg = (err as { response?: { data?: { error?: string } } })?.response?.data?.error;
      setRecError(msg || 'No fue posible restablecer la contraseña.');
    } finally {
      setRecLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#014873] via-[#016098] to-[#023859] flex items-center justify-center p-4">
      <div className="w-full max-w-4xl grid md:grid-cols-2 bg-white rounded-2xl shadow-2xl overflow-hidden">
        <div className="p-8 md:p-10 bg-[#016098] text-white flex flex-col justify-center items-center text-center">
          <div className="flex flex-col items-center">
            <img
              src="/logo.png"
              alt="Logo CMDS"
              className="w-44 h-auto bg-white p-4 rounded-2xl shadow-lg mb-6"
              onError={(e) => {
                (e.target as HTMLImageElement).style.display = 'none';
              }}
            />
            <span className="inline-block px-3 py-1 rounded-full bg-[#39BABD] text-white text-[11px] font-extrabold uppercase tracking-wider mb-2">
              Dirección de Educación CMDS
            </span>
            <p className="text-xs text-blue-100 mb-3">Corporación Municipal de Desarrollo Social</p>
            <h1 className="text-3xl font-bold leading-tight">
              Plataforma Colaborativa PIE
            </h1>
            <span className="mt-3 inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-semibold bg-white/10 text-blue-100 border border-white/20">
              Versión {__APP_VERSION__}
            </span>
          </div>

          {import.meta.env.DEV && (
            <div className="bg-[#024a8d] rounded-xl p-4 border border-white/15 mt-6 w-full text-left">
              <div className="flex items-center gap-2 text-xs font-semibold text-blue-100 mb-2">
                <Users className="w-4 h-4 text-[#39BABD]" />
                Perfiles demostrativos locales (clave: <code className="text-white">Cmds2026!</code>)
              </div>
              <div className="grid grid-cols-2 gap-1.5">
                {PERFILES_DEMO.map((p) => (
                  <button
                    key={p.rut}
                    type="button"
                    onClick={() => {
                      setRut(p.rut);
                      setPassword('Cmds2026!');
                    }}
                    className="text-left p-2 rounded-lg bg-[#016098]/70 hover:bg-[#39BABD] transition cursor-pointer border border-white/10"
                  >
                    <p className="text-[11px] font-semibold text-white truncate">{p.label}</p>
                    <p className="text-[10px] text-blue-100 truncate">{p.rol}</p>
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>

        <div className="p-8 md:p-10 flex flex-col justify-center">
          <h2 className="text-2xl font-bold text-[#016098] mb-1">Iniciar Sesión</h2>
          <p className="text-sm text-slate-500 mb-6">
            Ingresa con tu RUT institucional de profesional PIE o docente CMDS.
          </p>

          {closedByInactivity && (
            <div className="mb-4 p-3 rounded-lg bg-amber-50 border border-amber-200 text-amber-900 text-xs flex items-center gap-2">
              <Clock className="w-4 h-4 shrink-0 text-amber-600" />
              Tu sesión se cerró automáticamente tras 30 minutos de inactividad para resguardar los datos confidenciales.
            </div>
          )}

          {error && (
            <div className="mb-4 p-3 rounded-lg bg-red-50 border border-red-200 text-red-700 text-sm flex items-center gap-2">
              <AlertCircle className="w-4 h-4 shrink-0" />
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">RUT Profesional</label>
              <div className="relative">
                <User className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
                <input
                  type="text"
                  required
                  value={rut}
                  onChange={(e) => setRut(e.target.value)}
                  placeholder="Ej: 12.222.222-2"
                  className="w-full pl-9 pr-3 py-2.5 border border-slate-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-[#016098]"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">Contraseña</label>
              <div className="relative">
                <Lock className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
                <input
                  type="password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full pl-9 pr-3 py-2.5 border border-slate-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-[#016098]"
                />
              </div>
            </div>

            <button
              type="submit"
              disabled={submitting}
              className="w-full py-2.5 px-4 rounded-lg bg-[#016098] hover:bg-[#024a8d] text-white font-semibold text-sm transition disabled:opacity-60 cursor-pointer shadow"
            >
              {submitting ? 'Ingresando...' : 'Acceder a la Plataforma PIE'}
            </button>
          </form>

          <div className="mt-5 pt-4 border-t border-slate-100 flex flex-wrap items-center justify-between gap-2 text-xs">
            <button
              type="button"
              onClick={openRecover}
              className="inline-flex items-center gap-1.5 text-[#016098] hover:underline font-semibold cursor-pointer"
            >
              <KeyRound className="w-3.5 h-3.5" /> ¿Olvidaste tu contraseña?
            </button>
            <span className="text-slate-400">Soporte: <a href="mailto:soporte.pie@cmds.cl" className="text-[#016098] hover:underline">soporte.pie@cmds.cl</a></span>
          </div>
        </div>
      </div>

      {/* Modal Recuperación de Contraseña */}
      {showRecover && (
        <div className="fixed inset-0 bg-slate-900/60 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-2xl max-w-md w-full p-6 shadow-2xl space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-base font-bold text-[#016098] flex items-center gap-2">
                <KeyRound className="w-4 h-4 text-[#39BABD]" /> Recuperar Contraseña PIE CMDS
              </h3>
              <button onClick={() => setShowRecover(false)} className="text-slate-400 hover:text-slate-700 cursor-pointer">
                <X className="w-5 h-5" />
              </button>
            </div>

            {recError && (
              <div className="p-3 rounded-lg bg-red-50 border border-red-200 text-red-700 text-xs flex items-center gap-2">
                <AlertCircle className="w-4 h-4 shrink-0" /> {recError}
              </div>
            )}

            {recInfo && (
              <div className="p-3 rounded-lg bg-blue-50 border border-blue-200 text-[#016098] text-xs leading-relaxed">
                {recInfo}
              </div>
            )}

            {recStep === 'solicitar' && (
              <form onSubmit={handleSolicitarOtp} className="space-y-3 text-sm">
                <p className="text-xs text-slate-600 leading-relaxed">
                  Si registraste tu correo electrónico, te enviaremos un código de 6 dígitos para crear una nueva contraseña.
                  Si aún no tienes correo registrado, el <strong>Coordinador PIE de tu establecimiento</strong> puede resetear tu clave de inmediato.
                </p>
                <div>
                  <label className="block text-xs font-semibold mb-1">Tu RUT</label>
                  <input
                    required
                    value={recRut}
                    onChange={(e) => setRecRut(e.target.value)}
                    placeholder="Ej: 15.123.456-7"
                    className="w-full border rounded-lg px-3 py-2 text-sm"
                  />
                </div>
                <div className="flex justify-end gap-2 pt-2">
                  <button type="button" onClick={() => setShowRecover(false)} className="px-3.5 py-2 rounded-lg border text-xs cursor-pointer">
                    Cerrar
                  </button>
                  <button
                    type="submit"
                    disabled={recLoading}
                    className="px-4 py-2 rounded-lg bg-[#016098] hover:bg-[#024a8d] text-white text-xs font-semibold cursor-pointer disabled:opacity-60"
                  >
                    {recLoading ? 'Verificando...' : 'Solicitar código'}
                  </button>
                </div>
              </form>
            )}

            {recStep === 'confirmar' && recCanEnterOtp && (
              <form onSubmit={handleConfirmarOtp} className="space-y-3 text-sm">
                <div>
                  <label className="block text-xs font-semibold mb-1">Código de 6 dígitos recibido en tu correo</label>
                  <input
                    required
                    maxLength={6}
                    value={recCodigo}
                    onChange={(e) => setRecCodigo(e.target.value)}
                    placeholder="000000"
                    className="w-full border rounded-lg px-3 py-2 text-center font-mono text-base tracking-widest"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold mb-1">Nueva Contraseña (mín. 8 car., mayús, minús y número)</label>
                  <input
                    type="password"
                    required
                    value={recNewPass}
                    onChange={(e) => setRecNewPass(e.target.value)}
                    className="w-full border rounded-lg px-3 py-2"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold mb-1">Confirmar Nueva Contraseña</label>
                  <input
                    type="password"
                    required
                    value={recConfirmPass}
                    onChange={(e) => setRecConfirmPass(e.target.value)}
                    className="w-full border rounded-lg px-3 py-2"
                  />
                </div>
                <div className="flex justify-end gap-2 pt-2">
                  <button type="button" onClick={() => setShowRecover(false)} className="px-3.5 py-2 rounded-lg border text-xs cursor-pointer">
                    Cancelar
                  </button>
                  <button
                    type="submit"
                    disabled={recLoading}
                    className="px-4 py-2 rounded-lg bg-[#016098] text-white text-xs font-semibold cursor-pointer"
                  >
                    {recLoading ? 'Guardando...' : 'Restablecer Contraseña'}
                  </button>
                </div>
              </form>
            )}

            {recStep === 'listo' && (
              <div className="space-y-3 text-center py-2">
                <CheckCircle2 className="w-10 h-10 text-emerald-600 mx-auto" />
                <p className="text-sm font-semibold text-slate-800">¡Contraseña actualizada!</p>
                <button
                  type="button"
                  onClick={() => {
                    setRut(recRut);
                    setShowRecover(false);
                  }}
                  className="px-5 py-2 rounded-lg bg-[#016098] text-white text-xs font-semibold cursor-pointer"
                >
                  Volver a Iniciar Sesión
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};
