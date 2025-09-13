// src/pages/DashboardPage.jsx
import React, { useState, useEffect } from 'react';
import { getBootcamps } from '../api/bootcamps';
import { useAuth } from '../hooks/useAuth';

const DashboardPage = () => {
  const { currentUser } = useAuth();
  const [bootcamps, setBootcamps] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchBootcamps = async () => {
      try {
        const data = await getBootcamps();
        setBootcamps(data);
      } catch (err) {
        setError('No se pudieron cargar los bootcamps.');
      } finally {
        setLoading(false);
      }
    };
    fetchBootcamps();
  }, []);

  if (loading) return <p className="text-center mt-8 text-gray-400">Cargando bootcamps...</p>;
  if (error) return <p className="text-center mt-8 text-red-500">{error}</p>;

  return (
    <div className="w-full min-h-screen bg-gradient-to-r from-[#FF6A00] via-[#FF2D95] to-[#5D00FF] text-white">
      <div className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">
          Bienvenido, {currentUser.displayName || currentUser.email}!
        </h1>
        <p className="text-white/80 mb-8 text-lg">Explora nuestros bootcamps disponibles.</p>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {bootcamps.map(bootcamp => (
            <div key={bootcamp.id} className="bg-black/20 backdrop-blur-lg rounded-2xl shadow-lg overflow-hidden transition-transform duration-300 hover:scale-105 border border-white/10">
              <img 
                src={bootcamp.imageUrl || 'https://via.placeholder.com/400x200'}
                alt={bootcamp.title} 
                className="w-full h-48 object-cover" 
              />
              <div className="p-6">
                <h2 className="text-xl font-semibold mb-2 text-white">{bootcamp.title}</h2>
                <p className="text-white/70 mb-4 h-24 overflow-hidden">{bootcamp.description}</p>
                <span className="inline-block bg-white/10 text-white text-sm font-semibold px-3 py-1 rounded-full">
                  Duración: {bootcamp.duration}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}; 

export default DashboardPage;