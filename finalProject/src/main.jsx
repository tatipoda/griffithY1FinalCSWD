import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import {BrowserRouter, HashRouter} from 'react-router-dom';
import emailjs from '@emailjs/browser';
import './index.css'
import App from './App.jsx'

emailjs.init('YY1cDV7PbiQIBm57K');

// hash router works when you just open the file
const Router = import.meta.env.VITE_OFFLINE ? HashRouter : BrowserRouter;

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <Router>
    <App />
    </Router>
  </StrictMode>,
)
