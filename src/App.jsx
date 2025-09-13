import React from 'react';
import { BrowserRouter as Router, Routes, Route, Link, useNavigate } from 'react-router-dom';

// Pages
// CORRECCIÓN: Se añaden las extensiones de archivo para asegurar la resolución correcta.
import HomePage from './pages/HomePage.jsx';
import RegisterPage from './pages/RegisterPage.jsx';
import LoginPage from './pages/LoginPage.jsx';
import DashboardPage from './pages/DashboardPage.jsx';

// Components & Context
import ProtectedRoute from './components/ProtectedRoute.jsx';
import { useAuth } from './hooks/useAuth.js';
import { logout } from './api/auth.js';

// Componente hijo que contiene la lógica principal y puede usar hooks de router.
function AppContent() {
  const { currentUser } = useAuth();
  const navigate = useNavigate();

  const handleLogout = async () => {
    try {
      await logout();
      navigate('/login');
    } catch (error) {
      console.error('Error al cerrar sesión', error);
    }
  };

  return (
    <div>
      {/* Barra de Navegación Principal */}
<nav className="bg-black/20 backdrop-blur-lg p-4 text-white flex justify-between items-center sticky top-0 z-50 border-b border-white/10">
  <div>
    <Link to="/" className="text-2xl font-bold mr-4 hover:text-indigo-300 transition-colors">KODIGO</Link>
    <Link to="/dashboard" className="text-lg mr-4 hover:text-indigo-300 transition-colors">Dashboard</Link>
  </div>
  <div>
    {currentUser ? (
      <button onClick={handleLogout} className="text-lg hover:text-indigo-300 transition-colors">
        Cerrar Sesión
      </button>
    ) : (
      <>
        <Link to="/register" className="text-lg mr-4 hover:text-indigo-300 transition-colors">Registrarse</Link>
        <Link to="/login" className="text-lg hover:text-indigo-300 transition-colors">Iniciar Sesión</Link>
      </>
    )}
  </div>
</nav>

      {/* Contenido principal donde se renderizan las rutas */}
      <main>
        <Routes>
          {/* Ruta para la página principal o landing page */}
          <Route path="/" element={<HomePage />} />

          {/* Ruta protegida para el Dashboard */}
          <Route
            path="/dashboard"
            element={
              <ProtectedRoute>
                <DashboardPage />
              </ProtectedRoute>
            }
          />

          {/* Rutas de autenticación */}
          <Route path="/register" element={<RegisterPage />} />
          <Route path="/login" element={<LoginPage />} />
        </Routes>
      </main>
    </div>
  );
}

// El componente App principal se encarga de proveer el Router.
function App() {
  return (
    <Router>
      <AppContent />
    </Router>
  );
}

export default App;

