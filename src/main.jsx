import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App' // Aquí llama al archivo donde pusimos las rutas
import './index.css'

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
)