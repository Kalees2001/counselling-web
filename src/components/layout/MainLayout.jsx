import React, { useState } from 'react';
import { useSelector } from 'react-redux';
import Navbar from './Navbar';
import Sidebar from './Sidebar';

const MainLayout = ({ children }) => {
  const { isAuthenticated } = useSelector((state) => state.auth);
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleDrawerToggle = () => {
    setMobileOpen(!mobileOpen);
  };

  return (
    <div className="flex min-h-screen">
      <Navbar onMenuClick={handleDrawerToggle} />

      {isAuthenticated && (
        <Sidebar
          open={mobileOpen}
          onClose={handleDrawerToggle}
        />
      )}

      <main className="flex-grow mt-16 bg-gray-100 p-0">
        {children}
      </main>
    </div>
  );
};

export default MainLayout;
