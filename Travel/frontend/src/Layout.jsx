// src/Layout.jsx
import React from 'react';
import { useLocation } from 'react-router-dom';
import NavBar from './Components/Navlink';
import Footer from './Components/Footer';

const Layout = ({ children }) => {
  const location = useLocation();
  const hideLayout = location.pathname === "/login" || location.pathname === "/signup" || location.pathname ==="/verify";


  return (
    <>
      {!hideLayout  && <NavBar />}
      {children}
      {!hideLayout && <Footer />}
    </>
  );
};

export default Layout;
