import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import "font-awesome/css/font-awesome.css"
import "bootstrap/dist/css/bootstrap.min.css"
import "bootstrap/dist/js/bootstrap.bundle.js"
import "bootstrap-icons/font/bootstrap-icons.css"
import App from './App.jsx'
import "./assets/styles.css"

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
