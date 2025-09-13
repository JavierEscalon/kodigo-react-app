// src/components/LoginForm.jsx

import React, { useState } from 'react';
import { loginWithFirebase } from '../api/auth';
import { useNavigate } from 'react-router-dom'; // Hook para redirigir

const LoginForm = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const navigate = useNavigate(); // Inicializamos el hook

  // Función para traducir errores de Firebase a mensajes amigables
  const getFriendlyErrorMessage = (errorCode) => {
    switch (errorCode) {
      case 'auth/user-not-found':
        return 'No se encontró ningún usuario con este correo electrónico.';
      case 'auth/wrong-password':
        return 'La contraseña es incorrecta. Por favor, inténtalo de nuevo.';
      case 'auth/invalid-credential':
        return 'Las credenciales proporcionadas no son válidas.';
      default:
        return 'Ocurrió un error al intentar iniciar sesión.';
    }
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setLoading(true);
    setError(null);

    try {
      await loginWithFirebase({ email, password });
      navigate('/dashboard'); // Redirigimos al usuario al dashboard
    } catch (err) {
      console.error('Error en el inicio de sesión:', err.code);
      setError(getFriendlyErrorMessage(err.code));
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6 bg-white p-8 rounded-2xl shadow-2xl w-full border border-gray-100">
      {error && (
        <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded" role="alert">
          {error}
        </div>
      )}
      
      <div>
      <label htmlFor="email" className="block text-sm font-medium text-gray-600">Correo Electrónico</label>
      <input id="email" type="email" required className="mt-1 block w-full px-4 py-3 bg-gray-50 border border-gray-300 rounded-md shadow-sm text-gray-800 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent" value={email} onChange={(e) => setEmail(e.target.value)} />
    </div>
    <div>
      <label htmlFor="password" className="block text-sm font-medium text-gray-600">Contraseña</label>
      <input id="password" type="password" required className="mt-1 block w-full px-4 py-3 bg-gray-50 border border-gray-300 rounded-md shadow-sm text-gray-800 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent" value={password} onChange={(e) => setPassword(e.target.value)} />
    </div>
    <div>
      <button type="submit" disabled={loading} className="w-full flex justify-center py-3 px-4 border border-transparent rounded-md shadow-lg text-sm font-medium text-white bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-700 hover:to-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 transition-all duration-300 disabled:opacity-50">
        {loading ? 'Iniciando sesión...' : 'Iniciar Sesión'}
      </button>
    </div>
    </form>
  );
};

export default LoginForm;