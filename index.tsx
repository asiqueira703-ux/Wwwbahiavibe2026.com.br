
import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './components/App';

const rootElement = document.getElementById('root');

if (!rootElement) {
  console.error("ERRO CRÍTICO: Elemento #root não encontrado no DOM.");
} else {
  try {
    const root = ReactDOM.createRoot(rootElement);
    root.render(
      <React.StrictMode>
        <App />
      </React.StrictMode>
    );
    console.log("BahiaVibe App montado com sucesso.");
  } catch (error) {
    console.error("FALHA NA RENDERIZAÇÃO REACT:", error);
    rootElement.innerHTML = `
      <div style="padding: 20px; font-family: sans-serif; text-align: center; color: #1e293b;">
        <h1 style="color: #f59e0b;">BahiaVibe VIP</h1>
        <p>Houve um erro técnico ao carregar a plataforma.</p>
        <p style="font-size: 12px; color: #94a3b8;">Verifique o console do desenvolvedor.</p>
      </div>
    `;
  }
}
