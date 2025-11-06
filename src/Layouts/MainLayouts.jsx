import React from 'react';
import { Outlet } from 'react-router';
import Navbar from '../Components/Navbar';
import Footer from '../Components/Footer';

const MainLayouts = () => {
  return (
    <div className=" h-screen bg-gray-100">
      <Navbar />
      <div className="bg-gray-100">
        <Outlet />
      </div>
      <Footer />
    </div>
  );
};

export default MainLayouts;