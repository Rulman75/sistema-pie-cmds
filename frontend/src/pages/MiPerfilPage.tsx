import React, { useState } from 'react';
import { Shield, KeyRound, Upload, CheckCircle2, AlertCircle } from 'lucide-react';
import { api } from '../api';
import { useAuth } from '../context/AuthContext';
import { LABEL_ESPECIALIDAD, LABEL_ROL } from '../types';

export const MiPerfilPage: React.FC = () => {
  const { user, refreshUser } = useAuth();
  const [perfil, setPerfil] = useState({
    nombreSocial: user?.nombreSocial || '',
    email: user?.email || '',
    telefono: user?.telefono || '',
    numeroRegistroMineduc: user?.numeroRegistroMineduc || '',
  });
  const [pwd, setPwd] = useState({ currentPassword: '', newPassword: '', confirmPassword: '' });
  const [firmaFile, setFirmaFile] = useState<File | null>(null);
  const [msg, setMsg] = useState('');
  const [err, setErr] = useState('');

  const showOk = (text: string) => {
    setErr('');
    setMsg(text);
    setTimeout(() => setMsg(''), 4000);
  };

  const savePerfil = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await api.put('/auth/mi-perfil', perfil);
      await refreshUser();
      showOk('Datos de perfil actualizados correctamente.');
    } catch (ex: unknown) {
      setErr((ex as { response?: { data?: { error?: string } } })?.response?.data?.error || 'Error al actualizar perfil.');
    }
  };

  const savePwd = async (e: React.FormEvent) => {
    e.preventDefault();
    if (pwd.newPassword !== pwd.confirmPassword) {
      setErr('La confirmación de contraseña no coincide.');
      return;
    }
    try {
      await api.post('/auth/change-password', { currentPassword: pwd.currentPassword, newPassword: pwd.newPassword });
      setPwd({ currentPassword: '', newPassword: '', confirmPassword: '' });
      showOk('Contraseña actualizada correctamente.');
    } catch (ex: unknown) {
      setErr((ex as { response?: { data?: { error?: string } } })?.response?.data?.error || 'Error al cambiar contraseña.');
    }
  };

  const uploadFirma = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!firmaFile) return;
    const fd = new FormData();
    fd.append('firma', firmaFile);
    try {
      await api.post('/usuarios/mi-firma', fd);
      setFirmaFile(null);
      await refreshUser();
      showOk('Firma digitalizada cargada correctamente.');
    } catch {
      setErr('No fue posible subir la imagen de firma.');
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-[#016098] flex items-center gap-2">
          <Shield className="w-6 h-6 text-[#39BABD]" /> Mi Perfil y Seguridad
        </h2>
        <p className="text-sm text-slate-500">
          {user?.nombreIdentidad} • RUT {user?.rut} • {user ? LABEL_ESPECIALIDAD[user.especialidad] : ''} ({user ? LABEL_ROL[user.rol] : ''})
        </p>
      </div>

      {msg && (
        <div className="p-3 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-800 text-sm flex items-center gap-2">
          <CheckCircle2 className="w-4 h-4" /> {msg}
        </div>
      )}
      {err && (
        <div className="p-3 rounded-xl bg-red-50 border border-red-200 text-red-700 text-sm flex items-center gap-2">
          <AlertCircle className="w-4 h-4" /> {err}
        </div>
      )}

      <div className="grid lg:grid-cols-2 gap-6">
        <form onSubmit={savePerfil} className="bg-white rounded-xl border border-slate-200 p-5 space-y-3.5 text-sm">
          <h3 className="font-bold text-[#016098]">Datos de Contacto y Registro MINEDUC</h3>
          <p className="text-xs text-slate-500">Registrar tu correo habilita la recuperación automática de contraseña y aparece en el Informe para la Familia 2026.</p>
          <div>
            <label className="block text-xs font-semibold mb-1">Nombre Social (opcional)</label>
            <input value={perfil.nombreSocial} onChange={(e) => setPerfil({ ...perfil, nombreSocial: e.target.value })} className="w-full border rounded-lg px-3 py-2" />
          </div>
          <div>
            <label className="block text-xs font-semibold mb-1">Correo Electrónico</label>
            <input type="email" value={perfil.email} onChange={(e) => setPerfil({ ...perfil, email: e.target.value })} className="w-full border rounded-lg px-3 py-2" placeholder="nombre@cmds-educacion.cl" />
          </div>
          <div className="grid sm:grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-semibold mb-1">Teléfono</label>
              <input value={perfil.telefono} onChange={(e) => setPerfil({ ...perfil, telefono: e.target.value })} className="w-full border rounded-lg px-3 py-2" />
            </div>
            <div>
              <label className="block text-xs font-semibold mb-1">N° Registro SECREDUC / MINEDUC</label>
              <input value={perfil.numeroRegistroMineduc} onChange={(e) => setPerfil({ ...perfil, numeroRegistroMineduc: e.target.value })} className="w-full border rounded-lg px-3 py-2" />
            </div>
          </div>
          <button type="submit" className="px-4 py-2 rounded-lg bg-[#016098] hover:bg-[#024a8d] text-white font-semibold cursor-pointer">
            Guardar Datos de Contacto
          </button>
        </form>

        <div className="space-y-6">
          <form onSubmit={savePwd} className="bg-white rounded-xl border border-slate-200 p-5 space-y-3 text-sm">
            <h3 className="font-bold text-[#016098] flex items-center gap-2">
              <KeyRound className="w-4 h-4 text-[#39BABD]" /> Cambiar Contraseña
            </h3>
            <p className="text-xs text-slate-500">Mínimo 8 caracteres, incluyendo mayúscula, minúscula y número.</p>
            <input required type="password" placeholder="Contraseña actual" value={pwd.currentPassword} onChange={(e) => setPwd({ ...pwd, currentPassword: e.target.value })} className="w-full border rounded-lg px-3 py-2" />
            <input required type="password" placeholder="Nueva contraseña" value={pwd.newPassword} onChange={(e) => setPwd({ ...pwd, newPassword: e.target.value })} className="w-full border rounded-lg px-3 py-2" />
            <input required type="password" placeholder="Confirmar nueva contraseña" value={pwd.confirmPassword} onChange={(e) => setPwd({ ...pwd, confirmPassword: e.target.value })} className="w-full border rounded-lg px-3 py-2" />
            <button type="submit" className="px-4 py-2 rounded-lg bg-slate-800 hover:bg-slate-900 text-white font-semibold cursor-pointer">
              Actualizar Contraseña
            </button>
          </form>

          <form onSubmit={uploadFirma} className="bg-white rounded-xl border border-slate-200 p-5 space-y-3 text-sm">
            <h3 className="font-bold text-[#016098] flex items-center gap-2">
              <Upload className="w-4 h-4 text-[#39BABD]" /> Firma Digitalizada (Opcional)
            </h3>
            <p className="text-xs text-slate-500">
              Estado actual: <strong>{user?.firmaImagenArchivo ? 'Cargada' : 'Sin firma cargada'}</strong> (PNG/JPG máx. 2MB).
            </p>
            <div className="flex gap-2">
              <input type="file" accept="image/png,image/jpeg" onChange={(e) => setFirmaFile(e.target.files?.[0] || null)} className="text-xs border rounded-lg px-2 py-1.5 flex-1" />
              <button type="submit" disabled={!firmaFile} className="px-4 py-1.5 rounded-lg bg-[#39BABD] text-white text-xs font-bold disabled:opacity-50 cursor-pointer">
                Subir Firma
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};
