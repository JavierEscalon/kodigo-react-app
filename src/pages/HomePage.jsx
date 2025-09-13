// src/pages/HomePage.jsx
import React from 'react';
import Analytics from '../components/Analytics';
import Cards from '../components/Cards';
import Footer from '../components/Footer';
import { Hero } from '../components/Hero';
import Newsletter from '../components/Newsletter';

const HomePage = () => {
  return (
    <div className="bg-gradient-to-r from-[#FF6A00] via-[#FF2D95] to-[#5D00FF]">
      <Hero />
      <Analytics />
      <Newsletter />
      <Cards />
      <Footer />
    </div>
  );
};
export default HomePage;