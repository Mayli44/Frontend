import React from 'react';
import { useLocation } from 'react-router-dom';

const Dashboard = () => {
  const location = useLocation();
  const query = new URLSearchParams(location.search);
  const nombre = query.get('nombre') || "Usuario";

  return (
    <div style={{ backgroundColor: '#1a1a1a', color: 'white', minHeight: '100vh', padding: '40px' }}>
      <h1>Bienvenido, {nombre}</h1>
      <p>Panel de Asistencia - Sagrado Corazón de Jesús</p>
    </div>
  );
};

export default Dashboard;