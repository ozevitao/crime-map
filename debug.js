// Adicionar este script antes do script.js para depuração
console.log('Script de depuração carregado');

// Sobrescrever o método fetch para monitorar as chamadas
const originalFetch = window.fetch;
window.fetch = function(url, options) {
  console.log('Fetch chamado para:', url);
  return originalFetch(url, options)
    .then(response => {
      console.log('Resposta recebida:', response.status, response.statusText);
      if (!response.ok) {
        console.error('Erro na resposta:', response.status, response.statusText);
      }
      return response;
    })
    .catch(error => {
      console.error('Erro no fetch:', error);
      throw error;
    });
};

// Adicionar um listener para erros globais
window.addEventListener('error', function(event) {
  console.error('Erro global capturado:', event.message, 'em', event.filename, 'linha', event.lineno);
});
