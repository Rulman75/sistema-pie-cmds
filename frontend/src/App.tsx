import React from 'react';
import { Navigate, Route, Routes } from 'react-router-dom';
import { useAuth } from './context/AuthContext';
import { Layout } from './components/Layout';
import { LoginPage } from './pages/LoginPage';
import { DashboardPage } from './pages/DashboardPage';
import { ExpedientesPage } from './pages/ExpedientesPage';
import { ExpedienteDetallePage } from './pages/ExpedienteDetallePage';
import { UsuariosPage } from './pages/UsuariosPage';
import { EstablecimientosPage } from './pages/EstablecimientosPage';
import { EstudiantesMatriculaPage } from './pages/EstudiantesMatriculaPage';
import { CalculadoraHorasPiePage } from './pages/CalculadoraHorasPiePage';
import { VerificarQrPage } from './pages/VerificarQrPage';
import { PrimerIngresoPage } from './pages/PrimerIngresoPage';
import { MiPerfilPage } from './pages/MiPerfilPage';
import { SeguridadAccesosPage } from './pages/SeguridadAccesosPage';

const ProtectedRoute: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { user, loading } = useAuth();
  if (loading) return <div className="min-h-screen flex items-center justify-center text-slate-500 text-sm">Cargando sesión...</div>;
  if (!user) return <Navigate to="/login" replace />;
  if (user.mustChangePassword) return <PrimerIngresoPage />;
  return <>{children}</>;
};

const AdminOnlyRoute: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { user } = useAuth();
  if (user?.rol !== 'ADMIN_CMDS') return <Navigate to="/" replace />;
  return <>{children}</>;
};

export default function App() {
  return (
    <Routes>
      <Route path="/login" element={<LoginPage />} />
      <Route path="/verificar/:codigo" element={<VerificarQrPage />} />
      <Route
        path="/"
        element={
          <ProtectedRoute>
            <Layout />
          </ProtectedRoute>
        }
      >
        <Route index element={<DashboardPage />} />
        <Route path="matricula/estudiantes" element={<EstudiantesMatriculaPage />} />
        <Route path="matricula/profesionales" element={<UsuariosPage />} />
        <Route path="matricula/establecimientos" element={<EstablecimientosPage />} />
        <Route path="expedientes" element={<ExpedientesPage />} />
        <Route path="expedientes/:id" element={<ExpedienteDetallePage />} />
        <Route path="calculadora-horas" element={<CalculadoraHorasPiePage />} />
        <Route path="mi-perfil" element={<MiPerfilPage />} />
        <Route
          path="seguridad-accesos"
          element={
            <AdminOnlyRoute>
              <SeguridadAccesosPage />
            </AdminOnlyRoute>
          }
        />
      </Route>
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}
