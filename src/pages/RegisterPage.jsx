// src/pages/RegisterPage.jsx

import React from 'react';
import RegisterForm from '../components/RegisterForm';

const RegisterPage = () => {
  return (
    <div className="min-h-screen bg-white flex flex-col justify-center items-center p-4">
      <div className="max-w-md w-full mx-auto">
        <h2 className="text-center text-3xl font-extrabold text-gray-900 mb-6">
          Crea tu cuenta
        </h2>
        <RegisterForm />
      </div>
    </div>
  );
};

export default RegisterPage;