import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Header from '../components/Header';
import Footer from '../components/Footer';
import { buyTicket } from '../services/payment';

const BuyTicket: React.FC = () => {
  const [formData, setFormData] = useState({ name: '', email: '', phone: '', location: '', ticketType: 'NON_MEMBER' });
  const navigate = useNavigate();

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    await buyTicket(formData);
    navigate('/confirmation');
  };

  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      <main className="flex-grow container mx-auto px-4 py-8">
        <h1 className="text-3xl font-bold text-center text-kusda-green-800 mb-8">Buy Ticket</h1>
        <form onSubmit={handleSubmit} className="max-w-md mx-auto">
          <input type="text" name="name" id="name" onChange={handleChange} className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline" required />
          <input type="email" name="email" id="email" onChange={handleChange} className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline" required />
          <input type="tel" name="phone" id="phone" onChange={handleChange} className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline" required />
          <input type="text" name="location" id="location" onChange={handleChange} className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline" required />
          <select name="ticketType" id="ticketType" onChange={handleChange} className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline" required>
            <option value="NON_MEMBER">Non-Member</option>
            <option value="MEMBER">Member</option>
          </select>
        </form>
      </main>
      <Footer />
    </div>
  );
};

export default BuyTicket;
