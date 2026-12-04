import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import {BrowserRouter, HashRouter} from 'react-router-dom';
import emailjs from '@emailjs/browser';
import './index.css'
import App from './App.jsx'

emailjs.init('YY1cDV7PbiQIBm57K');

// Hash routing supports local HTML files and GitHub Pages.
const useHashRouter = import.meta.env.VITE_OFFLINE === '1' || import.meta.env.VITE_GITHUB_PAGES === '1';
const Router = useHashRouter ? HashRouter : BrowserRouter;

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <Router>
    <App />
    </Router>
  </StrictMode>,
)
