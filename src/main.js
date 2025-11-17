// apps/web/main.js
import './style.css';

// 1. Registra o Service Worker
if ('serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('/service-worker.js')
      .then(registration => console.log('SW registrado!', registration))
      .catch(err => console.error('Erro no SW:', err));
  });
}

// 2. Lógica de clique do botão
const button = document.getElementById('fetchButton');
const resultEl = document.getElementById('apiResult');

button.addEventListener('click', async () => {
  resultEl.textContent = 'Carregando...';
  try {
    // A mágica: chama a API que estará no localhost:3000
    const response = await fetch('http://localhost:3000/api/hello');
    const data = await response.json();
    resultEl.textContent = JSON.stringify(data, null, 2);
  } catch (e) {
    resultEl.textContent = `Erro ao conectar na API: ${e.message}`;
  }
});