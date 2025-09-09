import React from 'react';
import { Outlet } from 'react-router-dom';
import Header from './Header';
import Navbar from './Navbar';
import Footer from './Footer';
import Topbar from '../common/Topbar';
import AnnouncementBar from '../common/AnnouncementBar';

const Layout = () => {
  return (
    <div className="app-shell">
      <a className="skip-link" href="#main">Skip to main content</a>
      <Topbar />
      <AnnouncementBar />
      <Header />
      <Navbar />
      <main id="main" className="container">
        <Outlet />
      </main>
      <Footer />
    </div>
  );
};

export default Layout;

