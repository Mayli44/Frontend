import React, { useState, useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { permisos } from './roles'; 
import './Dashboard.css';

const Dashboard = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const query = new URLSearchParams(location.search);
  const rol = query.get('rol') || 'docente';
  const nombre = query.get('nombre') || 'Usuario';

  const [hora, setHora] = useState(new Date().toLocaleTimeString());
  const [isCollapsed, setIsCollapsed] = useState(false);

  useEffect(() => {
    const t = setInterval(() => setHora(new Date().toLocaleTimeString()), 1000);
    return () => clearInterval(t);
  }, []);

  const p = permisos[rol] || permisos.docente;

  return (
    <div className={`dashboard-layout ${isCollapsed ? 'collapsed' : ''}`}>
      <aside className="sidebar">
        <button className="toggle-sidebar-btn" onClick={() => setIsCollapsed(!isCollapsed)}>
          {isCollapsed ? '❯' : '❮'}
        </button>

        <div className="sidebar-brand">
          <div className="escudo-stj">STJ</div>
          {!isCollapsed && (
            <>
              <h2 className="school-name">SAGRADO <br/> CORAZÓN</h2>
              <div className="role-badge">{p.n.toUpperCase()}</div>
            </>
          )}
        </div>

        <nav className="menu">
          <ul>
            {p.m.map((item, index) => (
              <li key={index} className={index === 0 ? "active" : ""}>
                <span className="menu-icon">{item.split(' ')[0]}</span>
                {!isCollapsed && <span className="menu-text">{item.split(' ').slice(1).join(' ')}</span>}
              </li>
            ))}
          </ul>
        </nav>
        
        <button className="logout-btn" onClick={() => navigate('/')}>
          <span className="menu-icon">🚪</span>
          {!isCollapsed && <span className="menu-text">SALIR DEL SISTEMA</span>}
        </button>
      </aside>

      <main className="main-content" style={{ backgroundColor: '#000000' }}>
        <header className="header-top">
          <div className="title-section">
            <h1 className="main-title">SISTEMA INTEGRAL DE GESTIÓN</h1>
            <p className="welcome-text">Bienvenido de nuevo, {nombre.toUpperCase()}</p>
          </div>
          <div className="live-clock-card">{hora}</div>
        </header>

        {/* SECCIÓN DE WIDGETS CON ICONOS EN CÍRCULO */}
        <section className="widgets-grid">
          <div className="card-white">
            <div className="icon-circle circle-blue">{p.w.i}</div>
            <div className="card-info">
              <span className="card-number">{p.w.n}</span>
              <span className="card-label">{p.w.l.toUpperCase()}</span>
            </div>
          </div>
          
          <div className="card-white">
            <div className="icon-circle circle-blue">🔔</div>
            <div className="card-info">
              <span className="card-number">03</span>
              <span className="card-label">AVISOS RECIENTES</span>
            </div>
          </div>

          <div className="card-white accent-border">
            <div className="icon-circle circle-red">🚨</div>
            <div className="card-info">
              <span className="card-number">02</span>
              <span className="card-label">ALERTAS DEL DÍA</span>
            </div>
          </div>
        </section>

        {/* SECCIÓN CUERPO: GRÁFICO + AGENDA */}
        <div className="dashboard-body-content">
          <section className="main-card-chart">
            <h3 className="chart-title">{p.g.toUpperCase()}</h3>
            <div className="bar-graph-container">
              {p.d.map((item, i) => (
                <div key={i} className="bar-column">
                  <span className="bar-value">{item.p}</span>
                  <div className="bar-fill" style={{ height: item.p }}></div>
                  <span className="bar-label-x">{item.x}</span>
                </div>
              ))}
            </div>
          </section>

          <section className="agenda-side-card">
            <h3 className="chart-title">AGENDA PRÓXIMA</h3>
            <div className="agenda-container">
              <div className="agenda-item">
                <div className="agenda-badge">
                  <span className="time">08:00</span>
                  <span className="ampm">AM</span>
                </div>
                <div className="agenda-details">
                  <h4>Revisión: {p.n}</h4>
                  <p>Sincronización automática</p>
                </div>
              </div>
            </div>
          </section>
        </div>
      </main>
    </div>
  );
};

export default Dashboard;