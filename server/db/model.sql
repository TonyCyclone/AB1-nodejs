CREATE TABLE IF NOT EXISTS livros(
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    titulo TEXT NOT NULL,
    autor TEXT NOT NULL,
    editora TEXT NOT NULL,
    preco REAL NOT NULL,
    estoque INTEGER NOT NULL,
);

CREATE TABLE IF NOT EXISTS clientes(
    cpf TEXT PRIMARY KEY NOT NULL,
    nome TEXT NOT NULL,
    endereco TEXT NOT NULL,
    pontuacao INTEGER NOT NULL DEFAULT 100
);

CREATE TABLE IF NOT EXISTS emprestimos(
    id_livro INTEGER NOT NULL,
    cpf_cliente TEXT NOT NULL,
    is_pagamento_efetuado TEXT NOT NULL,
    data_emprestimo TEXT DEFAULT CURRENT_TIMESTAMP, 
    data_regresso  TEXT,
    data_vencimento TEXT NOT NULL,

    PRIMARY KEY (id_livro, cpf_cliente)

    FOREIGN KEY (id_livro)
        REFERENCES livros(id) 
        ON DELETE RESTRICT
    FOREIGN KEY (cpf_cliente)
        REFERENCES clientes(cpf)
        ON DELETE SET NULL
);
/* death zone
DROP TABLE IF EXISTS livros;
DROP TABLE IF EXISTS clientes;
DROP TABLE IF EXISTS editoras;
DROP TABLE IF EXISTS emprestimos;
DROP TABLE IF EXISTS editora_livro;
*/