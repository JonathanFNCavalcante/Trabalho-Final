CREATE TABLE IF NOT EXISTS pedidos (
    id SERIAL PRIMARY KEY,
    item VARCHAR(255) NOT NULL,
    quantidade INT NOT NULL,
    criado_em TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

INSERT INTO pedidos (item, quantidade) VALUES ('Pedido Teste 1', 2);
