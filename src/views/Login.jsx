import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import './Login.css';
import logo from '../assets/Escudo.jpg'; 

const Login = () => {
  const [usuario, setUsuario] = useState('');
  const [password, setPassword] = useState('');
  const [intentos, setIntentos] = useState(0);
  const [bloqueado, setBloqueado] = useState(false);
  const [tiempoRestante, setTiempoRestante] = useState('');
  const navigate = useNavigate();

  // --- TABLA DE ACCESO ---
  const USERS = {
    "director":    { pass: "123", rol: "admin" },
    "subdirector": { pass: "123", rol: "subdirector" },
    "secretaria":  { pass: "123", rol: "secretaria" },
    "docente":     { pass: "123", rol: "docente" },
    "auxiliar":    { pass: "123", rol: "auxiliar" },
    "psicologo":   { pass: "123", rol: "psicologo" },
    "limpieza":    { pass: "123", rol: "limpieza" }
  };

  useEffect(() => {
    const revisar = () => {
      const hasta = localStorage.getItem('bloqueo_hasta');
      if (hasta && Date.now() < parseInt(hasta)) {
        setBloqueado(true);
        const diff = parseInt(hasta) - Date.now();
        const min = Math.floor(diff / 1000 / 60);
        const seg = Math.floor((diff / 1000) % 60);
        setTiempoRestante(`${min}:${seg < 10 ? '0' : ''}${seg}`);
      } else { setBloqueado(false); }
    };
    const intervalo = setInterval(revisar, 1000);
    return () => clearInterval(intervalo);
  }, []);

  const manejarEntrada = () => {
    if (bloqueado) return;
    const userLower = usuario.toLowerCase().trim();
    const credenciales = USERS[userLower];

    if (credenciales && password === credenciales.pass) {
      // Enviamos nombre y rol al Dashboard
      navigate(`/dashboard?nombre=${userLower}&rol=${credenciales.rol}`);
    } else {
      const nuevos = intentos + 1;
      setIntentos(nuevos);
      if (nuevos >= 3) {
        localStorage.setItem('bloqueo_hasta', Date.now() + 30 * 60 * 1000);
        setBloqueado(true);
      } else { alert("Usuario o clave incorrecta"); }
    }
  };

  return (
    <div className="login-wrapper">
      <div className="background-overlay"></div>
      <main className="content-container">
        <div className="login-panel">
          <img src={logo} alt="Escudo" className="panel-logo" />
          <h2>INICIO DE SESIÓN</h2>
          <div className="input-group">
            <input type="text" placeholder="USUARIO" onChange={e => setUsuario(e.target.value)} disabled={bloqueado} />
          </div>
          <div className="input-group">
            <input type="password" placeholder="CONTRASEÑA" onChange={e => setPassword(e.target.value)} disabled={bloqueado} />
          </div>
          <button className={`btn-entrar ${bloqueado ? 'btn-bloqueado' : ''}`} onClick={manejarEntrada}>
            {bloqueado ? `BLOQUEADO ${tiempoRestante}` : 'ENTRAR'}
          </button>
        </div>
      </main>
    </div>
  );
};

export default Login;