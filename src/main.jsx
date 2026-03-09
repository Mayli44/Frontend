import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';
import './index.css'; 
// Nota: Si decidiste poner los colores dentro de index.css (como hicimos en el paso anterior), 
// ya no necesitas la línea de import './colors.css'; 
// Pero si creaste un archivo aparte llamado colors.css, déjala así:
// import './colors.css'; 

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
);