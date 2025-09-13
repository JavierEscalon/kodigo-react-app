// src/components/RegisterForm.jsx

import React, { useState } from 'react';
// ¡Importamos nuestra nueva función!
import { registerUserWithFirebase } from '../api/auth'; 

const RegisterForm = () => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  // Función para traducir errores de Firebase a mensajes amigables
  const getFriendlyErrorMessage = (errorCode) => {
    switch (errorCode) {
      case 'auth/email-already-in-use':
        return 'Este correo electrónico ya está en uso. Prueba con otro.';
      case 'auth/weak-password':
        return 'La contraseña es muy débil. Debe tener al menos 6 caracteres.';
      case 'auth/invalid-email':
        return 'El formato del correo electrónico no es válido.';
      default:
        return 'Ocurrió un error. Por favor, inténtalo de nuevo.';
    }
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setLoading(true);
    setError(null);

    try {
      const userData = { name, email, password };
      // ¡Llamamos a la función que habla con Firebase!
      await registerUserWithFirebase(userData);
      
      alert('¡Usuario creado con éxito!');
      
      // Limpiamos el formulario tras el éxito
      setName('');
      setEmail('');
      setPassword('');

    } catch (err) {
      console.error('Error en el registro desde el componente:', err.code);
      // Usamos la función para mostrar un mensaje de error claro
      setError(getFriendlyErrorMessage(err.code));
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6 bg-white p-8 rounded-2xl shadow-2xl w-full border border-gray-100">
      {/* Muestra el mensaje de error si existe */}
      {error && (
        <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded" role="alert">
          {error}
        </div>
      )}
      
      <div>
      <label htmlFor="name" className="block text-sm font-medium text-gray-600">Nombre Completo</label>
      <input id="name" type="text" required className="mt-1 block w-full px-4 py-3 bg-gray-50 border border-gray-300 rounded-md shadow-sm text-gray-800 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent" value={name} onChange={(e) => setName(e.target.value)} />
    </div>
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
        {loading ? 'Creando cuenta...' : 'Crear Cuenta'}
      </button>
    </div>
    </form>
  );
};

export default RegisterForm;