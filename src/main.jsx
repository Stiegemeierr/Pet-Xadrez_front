window.onerror = function(msg, url, line, col, err) {
  console.log("GLOBAL_ERROR:", msg, "at", url, ":", line, ":", col, err);
};
window.onunhandledrejection = function(evt) {
  console.log("UNHANDLED_REJECTION:", evt.reason);
};

import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)