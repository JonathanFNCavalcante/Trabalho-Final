import React, { useEffect, useState } from 'react';

function App() {
  const [status, setStatus] = useState('Carregando...');
  const [pedidos, setPedidos] = useState([]);

  useEffect(() => {
    const apiUrl = import.meta.env.VITE_API_URL || 'http://localhost:3000';

    fetch(`${apiUrl}/health`)
      .then(res => res.json())
      .then(data => setStatus(`API conectada, Banco: ${data.database}`))
      .catch(() => setStatus('Erro ao conectar na API'));

    fetch(`${apiUrl}/pedidos`)
      .then(res => res.json())
      .then(data => setPedidos(data))
      .catch(console.error);
  }, []);

  return (
    <main>
      <header>
        <h1>Sistema de Pedidos Online</h1>
      </header>
      
      <section>
        <h2>Status do Sistema</h2>
        <p><strong>{status}</strong></p>
      </section>

      <section>
        <h2>Últimos Pedidos</h2>
        <ul>
          {pedidos.length > 0 ? (
            pedidos.map(pedido => (
              <li key={pedido.id}>
                {pedido.item} - Quantidade: {pedido.quantidade}
              </li>
            ))
          ) : (
            <li>Nenhum pedido encontrado.</li>
          )}
        </ul>
      </section>
    </main>
  );
}

export default App;
