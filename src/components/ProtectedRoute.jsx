// src/components/ProtectedRoute.jsx

import React from 'react';
import { useAuth } from '../hooks/useAuth';
import { Navigate } from 'react-router-dom';

const ProtectedRoute = ({ children }) => {
  const { currentUser } = useAuth(); // Usamos nuestro hook para obtener el usuario

  if (!currentUser) {
    // Si no hay usuario, lo redirigimos a la página de login
    return <Navigate to="/login" />;
  }

  // Si hay un usuario, mostramos el componente hijo (la página protegida)
  return children;
};

export default ProtectedRoute;