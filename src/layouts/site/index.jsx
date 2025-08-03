import React from 'react';
import { Outlet } from 'react-router-dom';
import Header from '../../components/jsx/Header.jsx';
import Footer from '../../components/jsx/Footer.jsx';

const SiteLayout = () => {
  return (
    <div>
      <Header />
      <main>
        {/* Outlet sẽ render HomePage hoặc các trang khác */}
        <Outlet />
      </main>
      <Footer />
    </div>
  );
};

export default SiteLayout;