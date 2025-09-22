import React from 'react';
import { Link } from 'react-router-dom';
import Header from '../components/Header';
import Footer from '../components/Footer';

const Home: React.FC = () => {
  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      <main className="flex-grow container mx-auto px-4 py-8 text-center">
        <h1 className="text-4xl font-bold text-kusda-green-800 mb-4">KUSDA Church Choir Music Concert</h1>
        <p className="text-lg text-gray-700 mb-8">Join us for an evening of praise and worship.</p>
        <Link to="/buy-ticket">
          <button className="bg-kusda-green-600 hover:bg-kusda-green-700 text-white font-bold py-2 px-4 rounded">
            Buy Ticket
          </button>
        </Link>
      </main>
      <Footer />
    </div>
  );
};

export default Home;
