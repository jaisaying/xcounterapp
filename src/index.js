import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';  // ← यहाँ .js import करें, .css नहीं
import './index.css';

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);