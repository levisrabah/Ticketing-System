import React from 'react';
import { Link } from 'react-router-dom';

const Header: React.FC = () => {
  return (
    <header className="bg-kusda-green-700 text-white p-4">
      <div className="container mx-auto flex justify-between items-center">
        <Link to="/" className="text-xl font-bold">KUSDA Choir Concert</Link>
        <nav>
          <Link to="/" className="mr-4">Home</Link>
          <Link to="/buy-ticket">Buy Ticket</Link>
        </nav>
      </div>
    </header>
  );
};

export default Header;
