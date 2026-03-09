import React from 'react';
import { useNavigate } from 'react-router-dom'; // Importamos el navegador
import './Sidebar.css';
import logo from '../assets/Escudo.jpg';

const Sidebar = ({ usuario = "drt" }) => {
  const navigate = useNavigate(); // Inicializamos la función

  const handleLogout = () => {
    // Aquí puedes limpiar el localStorage o cookies si manejas sesiones reales más adelante
    navigate('/'); // Te redirige a la ruta raíz (donde suele estar el Login)
  };

  return (
    <div className="sidebar-container">
      <div className="sidebar-content">
        <div className="sidebar-brand">
          <img src="../assets/Escudo.jpg" alt="Escudo" className="sidebar-logo" />
          <h2 className="sidebar-title">Sagrado Corazón de Jesús</h2>
        </div>

        <div className="sidebar-user">
          <span className="user-icon">👤</span>
          <span className="user-name">{usuario}</span>
        </div>

        <nav className="sidebar-nav">
          <p className="nav-label">Gestión</p>
          <ul>
            <li className="nav-item">👥 Empleados</li>
            <li className="nav-item">📅 Asistencia</li>
            <li className="nav-item">⏰ Horario</li>
          </ul>

          <p className="nav-label">Reportes</p>
          <ul>
            <li className="nav-item">📄 Asistencia Diaria</li>
            <li className="nav-item">⚠️ Tardanzas y Faltas</li>
            <li className="nav-item">👨‍🏫 Por Profesor</li>
            <li className="nav-item">📊 Mensual</li>
          </ul>
        </nav>
      </div>

      <div className="sidebar-footer">
        {/* Añadimos el evento onClick */}
        <button className="logout-button" onClick={handleLogout}>
          Cerrar sesión
        </button>
      </div>
    </div>
  );
};

export default Sidebar;