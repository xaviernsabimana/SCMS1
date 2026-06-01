import React from 'react';
import { useAuth } from '../context/AuthContext';
import Navbar from './Navbar';
import Login from '../pages/Login';

const Layout = ({ children }) => {
  const { user } = useAuth();

  if (!user) {
    return <Login />;
  }

  return (
    <div className="flex h-screen bg-slate-100">
      <Navbar />
      <main className="flex-1 overflow-y-auto p-6">
        {children}
      </main>
    </div>
  );
};

export default Layout;
