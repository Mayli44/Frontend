import React, { useState } from 'react'; // 1. FALTA: Importar 'useState'
import { useNavigate } from 'react-router-dom';
import './Login.css';
import logo from '../assets/Escudo.jpg'; 

const Login = () => {
  const [usuario, setUsuario] = useState(''); 
  const navigate = useNavigate();

  const manejarEntrada = () => {
    if (usuario.trim() !== "") {
      navigate(`/dashboard?nombre=${usuario}`);
    } else {
      alert("Por favor, ingresa tu nombre de usuario");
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
            {/* 2. FALTA: Conectar el input con el estado 'usuario' */}
            <input 
              type="text" 
              placeholder="USUARIO" 
              maxLength={8}
              value={usuario}
              onChange={(e) => setUsuario(e.target.value)} 
            />
          </div>
          
          <div className="input-group">
            <input type="password" placeholder="CONTRASEÑA" />
          </div>
          
          {/* 3. FALTA: Agregar el evento 'onClick' al botón */}
          <button className="btn-entrar" onClick={manejarEntrada}>
            ENTRAR
          </button>
          
          <a href="#" className="forgot-link">¿Has olvidado tu contraseña?</a>
        </div>
      </main>
    </div>
  );
};

export default Login;