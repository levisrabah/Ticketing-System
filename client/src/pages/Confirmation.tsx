import React from 'react';
import Header from '../components/Header';
import Footer from '../components/Footer';

const Confirmation: React.FC = () => {
  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      <main className="flex-grow container mx-auto px-4 py-8 text-center">
        <h1 className="text-3xl font-bold text-kusda-green-800 mb-4">Thank You!</h1>
        <p className="text-lg text-gray-700">Your ticket has been sent to your email.</p>
      </main>
      <Footer />
    </div>
  );
};

export default Confirmation;
