import React from 'react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-kusda-green-800 text-white p-4 text-center">
      <p>&copy; {new Date().getFullYear()} KUSDA Church Choir. All rights reserved.</p>
    </footer>
  );
};

export default Footer;
