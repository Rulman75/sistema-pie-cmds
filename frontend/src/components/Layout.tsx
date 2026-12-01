import React, { useState } from 'react';
import { Link, Outlet, useLocation } from 'react-router-dom';
import {
  LayoutDashboard,
  FolderKanban,
  Users,
  ChevronDown,
  LogOut,
  ShieldCheck,
  UserCog,
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { LABEL_ESPECIALIDAD, LABEL_ROL } from '../types';

export const Layout: React.FC = () => {
  const { user, catalogos, selectedSedeId, setSelectedSedeId, logout } = useAuth();
  const location = useLocation();
  const [menuMatriculaOpen, setMenuMatriculaOpen] = useState(true);
  const [menuPieOpen, setMenuPieOpen] = useState(true);

  const isActive = (path: string) =>
    path === '/' ? location.pathname === '/' : location.pathname.startsWith(path);

  const currentEstab = catalogos?.establecimientos.find((e) => e.id === selectedSedeId);
  const esTransversal = Boolean(user?.accesoTodosEstablecimientos || user?.rol === 'ADMIN_CMDS');
  const canManage = user?.rol === 'ADMIN_CMDS' || user?.rol === 'COORDINADOR_PIE';
  const cantEstabs = catalogos?.establecimientos.length || 0;

  return (
    <div className="flex flex-col md:flex-row h-screen bg-[#f4f7f6] font-sans text-[#1e293b] print:bg-white print:h-auto">
      {/* Sidebar Corporativo CMDS */}
      <aside className="w-full md:w-[275px] bg-[#016098] text-white shrink-0 shadow-lg flex flex-col justify-between print:hidden">
        <div className="p-4 overflow-y-auto max-h-[calc(100vh-76px)]">
          {/* Header Sidebar con Logo Oficial CMDS */}
          <div className="flex flex-col items-center pb-4 mb-4 border-b border-white/20 text-center">
            <img
              src="/logo.png"
              alt="Logo CMDS Antofagasta"
              className="max-w-[88px] h-auto mb-2 bg-white p-2 rounded-lg shadow-md"
              onError={(e) => {
                (e.target as HTMLImageElement).style.display = 'none';
              }}
            />
            <span className="px-2.5 py-0.5 rounded-full text-[9px] font-extrabold bg-[#39BABD] text-white uppercase tracking-wider">
              Dirección de Educación CMDS
            </span>
            <h4 className="text-[1.05rem] font-bold tracking-wide m-0 leading-tight mt-1.5">
              Plataforma PIE CMDS
            </h4>
            <p className="text-[0.70rem] text-blue-200 mt-0.5">
              Decreto N° 170 · Decreto N° 83 · Ley TEA
            </p>
            <span className="mt-1.5 inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[10px] font-semibold bg-white/10 text-blue-100 border border-white/15">
              v{__APP_VERSION__} · bd_pie_cmds (PG 18)
            </span>

            <div className="mt-3 bg-[#024a8d] px-3 py-1.5 rounded-full text-xs font-medium text-blue-100 flex items-center gap-1.5 border border-white/10 shadow-inner max-w-full">
              <div className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse shrink-0"></div>
              <span className="truncate max-w-[175px]" title={user?.nombreIdentidad}>
                {user?.nombreIdentidad}
              </span>
            </div>
            <p className="text-[10px] text-blue-200 mt-1">
              {user ? `${LABEL_ESPECIALIDAD[user.especialidad] || user.especialidad} · ${LABEL_ROL[user.rol] || user.rol}` : ''}
            </p>
          </div>

          {/* Selector Activo de Establecimiento */}
          <div className="mb-4 bg-[#024a8d]/90 p-2.5 rounded-xl border border-white/15">
            <label className="block text-[10px] font-bold text-blue-200 uppercase tracking-wider mb-1">
              Establecimiento Activo
            </label>
            <select
              value={selectedSedeId}
              onChange={(e) => setSelectedSedeId(e.target.value ? Number(e.target.value) : '')}
              className="w-full text-xs font-bold bg-white text-[#016098] rounded-lg px-2.5 py-1.5 focus:outline-none cursor-pointer"
            >
              {(esTransversal || cantEstabs > 1) && (
                <option value="">
                  {esTransversal
                    ? `TODOS LOS ESTABLECIMIENTOS (${cantEstabs})`
                    : `Mis Establecimientos Asignados (${cantEstabs})`}
                </option>
              )}
              {catalogos?.establecimientos.map((est) => (
                <option key={est.id} value={est.id}>
                  {est.codigo} — {est.nombre}
                </option>
              ))}
            </select>
          </div>

          {/* Navegación Principal */}
          <nav className="space-y-1 text-sm">
            <Link
              to="/"
              className={`flex items-center gap-2.5 py-2.5 px-3 rounded-lg transition-colors font-semibold ${
                isActive('/') ? 'bg-[#39BABD] text-white shadow-sm' : 'text-white/90 hover:bg-white/10'
              }`}
            >
              <LayoutDashboard className="w-4 h-4 shrink-0" />
              <span>Panel PIE & Cierre 2026</span>
            </Link>

            {/* Grupo 1: Matrícula (Estudiantes, Profesionales, Establecimientos) */}
            <div className="pt-1">
              <button
                onClick={() => setMenuMatriculaOpen(!menuMatriculaOpen)}
                className="w-full flex items-center justify-between py-2.5 px-3 rounded-lg text-white/90 hover:bg-white/10 transition-colors font-semibold text-left cursor-pointer"
              >
                <span className="flex items-center gap-2.5">
                  <Users className="w-4 h-4 shrink-0" />
                  <span>Matrícula</span>
                </span>
                <ChevronDown className={`w-3.5 h-3.5 transition-transform ${menuMatriculaOpen ? 'rotate-180' : ''}`} />
              </button>
              {menuMatriculaOpen && (
                <div className="ml-4 pl-3 border-l border-white/20 space-y-1 mt-1 text-xs">
                  <Link
                    to="/matricula/estudiantes"
                    className={`block py-2 px-3 rounded-md transition-colors ${
                      isActive('/matricula/estudiantes') ? 'bg-[#39BABD] text-white font-bold' : 'text-blue-100 hover:bg-white/10'
                    }`}
                  >
                    Estudiantes
                  </Link>
                  {canManage && (
                    <Link
                      to="/matricula/profesionales"
                      className={`block py-2 px-3 rounded-md transition-colors ${
                        isActive('/matricula/profesionales') ? 'bg-[#39BABD] text-white font-bold' : 'text-blue-100 hover:bg-white/10'
                      }`}
                    >
                      Profesionales
                    </Link>
                  )}
                  <Link
                    to="/matricula/establecimientos"
                    className={`block py-2 px-3 rounded-md transition-colors ${
                      isActive('/matricula/establecimientos') ? 'bg-[#39BABD] text-white font-bold' : 'text-blue-100 hover:bg-white/10'
                    }`}
                  >
                    Establecimientos
                  </Link>
                </div>
              )}
            </div>

            {/* Grupo 2: Gestión Multidisciplinaria PIE */}
            <div className="pt-1">
              <button
                onClick={() => setMenuPieOpen(!menuPieOpen)}
                className="w-full flex items-center justify-between py-2.5 px-3 rounded-lg text-white/90 hover:bg-white/10 transition-colors font-semibold text-left cursor-pointer"
              >
                <span className="flex items-center gap-2.5">
                  <FolderKanban className="w-4 h-4 shrink-0" />
                  <span>Gestión PIE</span>
                </span>
                <ChevronDown className={`w-3.5 h-3.5 transition-transform ${menuPieOpen ? 'rotate-180' : ''}`} />
              </button>
              {menuPieOpen && (
                <div className="ml-4 pl-3 border-l border-white/20 space-y-1 mt-1 text-xs">
                  <Link
                    to="/expedientes"
                    className={`block py-2 px-3 rounded-md transition-colors ${
                      isActive('/expedientes') ? 'bg-[#39BABD] text-white font-bold' : 'text-blue-100 hover:bg-white/10'
                    }`}
                  >
                    Carpetas Digitales, Informes y FU
                  </Link>
                  <Link
                    to="/calculadora-horas"
                    className={`block py-2 px-3 rounded-md transition-colors ${
                      isActive('/calculadora-horas') ? 'bg-[#39BABD] text-white font-bold' : 'text-blue-100 hover:bg-white/10'
                    }`}
                  >
                    Calculadora de Horas PIE (D° 170)
                  </Link>
                </div>
              )}
            </div>

            {/* Cuenta y Seguridad */}
            <div className="pt-2 mt-2 border-t border-white/15 space-y-1">
              <Link
                to="/mi-perfil"
                className={`flex items-center gap-2.5 py-2 px-3 rounded-lg transition-colors text-xs font-semibold ${
                  isActive('/mi-perfil') ? 'bg-[#39BABD] text-white shadow-sm' : 'text-blue-100 hover:bg-white/10'
                }`}
              >
                <UserCog className="w-4 h-4 shrink-0" />
                <span>Mi Perfil y Contraseña</span>
              </Link>
              {user?.rol === 'ADMIN_CMDS' && (
                <Link
                  to="/seguridad-accesos"
                  className={`flex items-center gap-2.5 py-2 px-3 rounded-lg transition-colors text-xs font-semibold ${
                    isActive('/seguridad-accesos') ? 'bg-[#39BABD] text-white shadow-sm' : 'text-blue-100 hover:bg-white/10'
                  }`}
                >
                  <ShieldCheck className="w-4 h-4 shrink-0" />
                  <span>Seguridad y Accesos</span>
                </Link>
              )}
            </div>
          </nav>
        </div>

        {/* Botón Cerrar Sesión Corporativo (#EB567F) */}
        <div className="p-4 border-t border-white/15">
          <button
            onClick={logout}
            className="w-full flex items-center justify-center gap-2 py-2.5 px-4 rounded-lg bg-[#EB567F] hover:bg-[#d6416a] text-white text-xs font-bold shadow transition-colors cursor-pointer"
          >
            <LogOut className="w-3.5 h-3.5" />
            Cerrar Sesión PIE CMDS
          </button>
        </div>
      </aside>

      {/* Contenedor Principal Derecho */}
      <div className="flex-1 flex flex-col h-screen overflow-hidden print:h-auto print:overflow-visible">
        <header className="bg-white border-b border-slate-200 px-6 py-2.5 flex flex-wrap items-center justify-between gap-3 print:hidden">
          <div className="flex items-center gap-2 text-xs">
            <span className="px-2 py-0.5 rounded bg-[#016098]/10 text-[#016098] font-bold">
              Año Escolar 2026
            </span>
            <span className="text-slate-400">|</span>
            <span className="font-bold text-slate-700">
              {currentEstab
                ? `${currentEstab.codigo} · ${currentEstab.nombre}`
                : esTransversal
                  ? 'CORPORACIÓN MUNICIPAL DE DESARROLLO SOCIAL (TODOS LOS ESTABLECIMIENTOS)'
                  : `MIS ESTABLECIMIENTOS ASIGNADOS (${cantEstabs})`}
            </span>
          </div>
          <div className="flex items-center gap-2 text-[11px]">
            <span className="px-2.5 py-0.5 rounded-full bg-emerald-100 text-emerald-800 font-bold">
              Decreto 170 / 83 · Ley TEA
            </span>
            <span className="px-2.5 py-0.5 rounded-full bg-blue-50 text-[#016098] font-semibold">
              PostgreSQL 18 (bd_pie_cmds)
            </span>
          </div>
        </header>

        <main className="flex-1 overflow-auto p-4 md:p-6 print:p-0 print:overflow-visible">
          <div className="w-full">
            <Outlet />
          </div>
        </main>
      </div>
    </div>
  );
};
