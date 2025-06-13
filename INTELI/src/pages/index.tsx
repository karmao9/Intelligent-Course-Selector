import React from 'react';
import Navbar from '../components/Navbar';
import HeroSection from '../components/HeroSection';

const HomePage: React.FC = () => {
  return (
    <div className="min-h-screen w-full bg-[url('/background.png')] bg-cover bg-center flex flex-col items-center justify-start px-2 py-4">
      <div className="w-full max-w-7xl rounded-[30px] bg-white/80 shadow-lg overflow-hidden">
        <Navbar />
        <HeroSection />
      </div>
    </div>
  );
};

export default HomePage;