import React from 'react';

const Navbar = () => {
  return (
    <nav className="bg-blue-600 text-white shadow-lg">
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          <h1 className="text-2xl font-bold">Career Mitra</h1>
          <p className="text-sm">Assessment Dashboard</p>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;