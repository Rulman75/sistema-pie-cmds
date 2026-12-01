import React, { useState } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import {
  ShieldCheck,
  Lock,
  User,
  AlertCircle,
  Users,
  KeyRound,
  CheckCircle2,
  X,
  Clock,
  Eye,
  EyeOff,
} from 'lucide-react';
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
  const [showPassword, setShowPassword] = useState(false);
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
    if (!rut.trim() || !password.trim()) {
      setError('Por favor, ingrese su RUT profesional y contraseña.');
      return;
    }
    setSubmitting(true);
    try {
      await login(rut.trim(), password);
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
    <div className="min-h-screen bg-[#f4f7f6] flex flex-col justify-center items-center p-4">
      <div className="max-w-4xl w-full bg-white rounded-2xl shadow-xl overflow-hidden flex flex-col md:flex-row border border-gray-100">
        {/* Lado Izquierdo: Identidad Corporativa CMDS */}
        <div className="md:w-1/2 bg-[#016098] text-white p-10 flex flex-col justify-between items-center text-center relative overflow-hidden">
          <div className="absolute -top-20 -left-20 w-64 h-64 rounded-full bg-white opacity-5"></div>
          <div className="absolute -bottom-20 -right-20 w-80 h-80 rounded-full bg-[#39BABD] opacity-20"></div>

          <div className="z-10 mt-4">
            <img
              src="/logo.png"
              alt="Logo CMDS"
              className="w-36 h-auto mx-auto mb-5 bg-white p-3 rounded-xl shadow-md"
              onError={(e) => {
                (e.target as HTMLImageElement).style.display = 'none';
              }}
            />
            <h1 className="text-3xl font-extrabold tracking-tight mb-1 text-white">CMDS</h1>
            <h2 className="text-base font-medium text-blue-100">
              Corporación Municipal de Desarrollo Social
            </h2>
          </div>

          <div className="z-10 my-6 space-y-3">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#39BABD]/25 border border-[#39BABD]/40 text-xs font-bold text-white">
              <ShieldCheck className="w-4 h-4 text-white" />
              Dirección de Educación CMDS
            </div>
            <p className="text-xl text-white leading-snug font-extrabold tracking-wide">
              Plataforma Colaborativa PIE
            </p>
            <div className="pt-2">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-white/15 text-blue-50 border border-white/20 shadow-sm tracking-wide">
                Versión {__APP_VERSION__}
              </span>
            </div>
          </div>

          {import.meta.env.DEV && (
            <div className="z-10 bg-[#024a8d] rounded-xl p-3 border border-white/15 mb-4 w-full text-left">
              <div className="flex items-center gap-2 text-[11px] font-semibold text-blue-100 mb-2">
                <Users className="w-3.5 h-3.5 text-[#39BABD]" />
                Perfiles demo locales (clave: <code className="text-white">Cmds2026!</code>)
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
                    className="text-left p-1.5 rounded-lg bg-[#016098]/70 hover:bg-[#39BABD] transition cursor-pointer border border-white/10"
                  >
                    <p className="text-[10px] font-semibold text-white truncate">{p.label}</p>
                    <p className="text-[9px] text-blue-100 truncate">{p.rol}</p>
                  </button>
                ))}
              </div>
            </div>
          )}

          <div className="z-10 text-[11px] text-blue-200 space-y-1">
            <div>&copy; {new Date().getFullYear()} CMDS Antofagasta — Unidad de Tecnologías de la Información (TI).</div>
          </div>
        </div>

        {/* Lado Derecho: Formulario de Acceso Seguro */}
        <div className="md:w-1/2 p-8 md:p-11 flex flex-col justify-center bg-white">
          {closedByInactivity && (
            <div className="mb-4 p-3 rounded-lg bg-amber-50 border border-amber-200 text-amber-900 text-xs flex items-center gap-2">
              <Clock className="w-4 h-4 shrink-0 text-amber-600" />
              Tu sesión se cerró automáticamente tras 30 minutos de inactividad para resguardar los datos confidenciales.
            </div>
          )}

          {error && (
            <div className="mb-5 bg-[#EB567F]/10 border-l-4 border-[#EB567F] p-3.5 rounded-md flex items-start gap-2.5">
              <AlertCircle className="w-5 h-5 text-[#EB567F] shrink-0 mt-0.5" />
              <p className="text-xs text-[#EB567F] font-semibold leading-relaxed">{error}</p>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-xs font-bold uppercase text-[#1e293b] mb-1.5" htmlFor="rut">
                RUT Profesional
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none">
                  <User className="h-4 w-4 text-gray-400" />
                </div>
                <input
                  id="rut"
                  type="text"
                  autoComplete="username"
                  value={rut}
                  onChange={(e) => setRut(e.target.value)}
                  className="pl-10 w-full px-4 py-2.5 bg-[#f8fafc] border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#016098] focus:bg-white transition-colors text-sm text-[#1e293b]"
                  placeholder="Ej: 12.222.222-2"
                  disabled={submitting}
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold uppercase text-[#1e293b] mb-1.5" htmlFor="password">
                Contraseña Segura
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none">
                  <Lock className="h-4 w-4 text-gray-400" />
                </div>
                <input
                  id="password"
                  type={showPassword ? 'text' : 'password'}
                  autoComplete="current-password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="pl-10 pr-10 w-full px-4 py-2.5 bg-[#f8fafc] border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#016098] focus:bg-white transition-colors text-sm text-[#1e293b]"
                  placeholder="••••••••••••"
                  disabled={submitting}
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute inset-y-0 right-0 pr-3 flex items-center text-gray-400 hover:text-[#016098] cursor-pointer"
                >
                  {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>

            <div className="pt-1">
              <button
                type="submit"
                disabled={submitting}
                className={`w-full py-3 px-4 bg-[#016098] hover:bg-[#024a8d] text-white font-bold rounded-lg shadow-md hover:shadow-lg transition duration-200 flex justify-center items-center text-sm cursor-pointer ${
                  submitting ? 'opacity-70 cursor-not-allowed' : ''
                }`}
              >
                {submitting ? 'Verificando credenciales...' : 'Iniciar Sesión'}
              </button>
            </div>
          </form>

          <div className="mt-6 pt-4 border-t border-gray-100 flex flex-wrap items-center justify-between gap-2 text-xs">
            <button
              type="button"
              onClick={openRecover}
              className="inline-flex items-center gap-1.5 text-[#016098] hover:underline font-semibold cursor-pointer"
            >
              <KeyRound className="w-3.5 h-3.5" /> ¿Olvidaste tu contraseña?
            </button>
            <span className="text-slate-400">
              Soporte: <a href="mailto:soporte.pie@cmds.cl" className="text-[#016098] hover:underline">soporte.pie@cmds.cl</a>
            </span>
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
