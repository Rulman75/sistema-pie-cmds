import React, { useState } from 'react';
import { ShieldCheck, Lock, Mail, Phone, AlertCircle, LogOut } from 'lucide-react';
import { api } from '../api';
import { useAuth } from '../context/AuthContext';

export const PrimerIngresoPage: React.FC = () => {
  const { user, refreshUser, logout } = useAuth();
  const [currentPassword, setCurrentPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [email, setEmail] = useState(user?.email || '');
  const [telefono, setTelefono] = useState(user?.telefono || '');
  const [error, setError] = useState('');
  const [saving, setSaving] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    if (newPassword !== confirmPassword) {
      setError('La confirmación de contraseña no coincide.');
      return;
    }
    setSaving(true);
    try {
      await api.post('/auth/change-password', { currentPassword, newPassword, email, telefono });
      await refreshUser();
    } catch (err: unknown) {
      const msg = (err as { response?: { data?: { error?: string } } })?.response?.data?.error;
      setError(msg || 'No fue posible actualizar la contraseña.');
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#014873] via-[#016098] to-[#023859] flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl shadow-2xl max-w-lg w-full p-8 space-y-5">
        <div className="flex items-center gap-3 border-b pb-4">
          <div className="w-11 h-11 rounded-xl bg-[#016098]/10 flex items-center justify-center text-[#016098]">
            <ShieldCheck className="w-6 h-6" />
          </div>
          <div>
            <h1 className="text-lg font-bold text-[#016098]">Cambio Obligatorio de Contraseña</h1>
            <p className="text-xs text-slate-500">Bienvenido/a, {user?.nombreIdentidad}</p>
          </div>
        </div>

        <p className="text-xs text-slate-600 bg-blue-50 border border-blue-200 rounded-lg p-3">
          Por seguridad (Ley 19.628 / datos sensibles de estudiantes), debes reemplazar tu clave temporal inicial por una contraseña personal de al menos <strong>8 caracteres</strong>, con <strong>1 mayúscula, 1 minúscula y 1 número</strong>.
        </p>

        {error && (
          <div className="p-3 rounded-lg bg-red-50 border border-red-200 text-red-700 text-xs flex items-center gap-2">
            <AlertCircle className="w-4 h-4 shrink-0" />
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-3.5 text-sm">
          <div>
            <label className="block text-xs font-semibold mb-1">Clave actual (4 primeros dígitos de tu RUT) *</label>
            <div className="relative">
              <Lock className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
              <input required type="password" value={currentPassword} onChange={(e) => setCurrentPassword(e.target.value)} className="w-full pl-9 pr-3 py-2 border rounded-lg" />
            </div>
          </div>

          <div className="grid sm:grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-semibold mb-1">Nueva Contraseña *</label>
              <input required type="password" value={newPassword} onChange={(e) => setNewPassword(e.target.value)} className="w-full px-3 py-2 border rounded-lg" placeholder="Ej: PieCmds2026" />
            </div>
            <div>
              <label className="block text-xs font-semibold mb-1">Confirmar Contraseña *</label>
              <input required type="password" value={confirmPassword} onChange={(e) => setConfirmPassword(e.target.value)} className="w-full px-3 py-2 border rounded-lg" />
            </div>
          </div>

          <div className="pt-2 border-t space-y-2.5">
            <p className="text-[11px] font-bold text-[#016098]">Datos de contacto para recuperación de clave e informes (recomendado)</p>
            <div className="grid sm:grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-semibold mb-1">Correo electrónico</label>
                <div className="relative">
                  <Mail className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-2.5" />
                  <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} className="w-full pl-8 pr-2 py-2 border rounded-lg text-xs" placeholder="nombre@cmds-educacion.cl" />
                </div>
              </div>
              <div>
                <label className="block text-xs font-semibold mb-1">Teléfono</label>
                <div className="relative">
                  <Phone className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-2.5" />
                  <input value={telefono} onChange={(e) => setTelefono(e.target.value)} className="w-full pl-8 pr-2 py-2 border rounded-lg text-xs" placeholder="+56 9 ..." />
                </div>
              </div>
            </div>
          </div>

          <div className="flex items-center justify-between pt-3">
            <button type="button" onClick={logout} className="inline-flex items-center gap-1.5 text-xs text-slate-500 hover:text-red-600 cursor-pointer">
              <LogOut className="w-3.5 h-3.5" /> Salir
            </button>
            <button type="submit" disabled={saving} className="px-5 py-2.5 rounded-lg bg-[#016098] hover:bg-[#024a8d] text-white text-sm font-bold cursor-pointer disabled:opacity-60">
              {saving ? 'Guardando...' : 'Guardar y Entrar a la Plataforma'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
