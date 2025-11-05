import Database from 'better-sqlite3';
const db = new Database('./db/database.db', { verbose: console.log });
db.pragma('journal_mode = WAL')

export const createLibraryTables = () => {
  console.log('Creating tables if they didn\'t exist before')
  const sql = [`
        CREATE TABLE IF NOT EXISTS livros(
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            titulo TEXT NOT NULL,
            autor TEXT NOT NULL,
            editora TEXT NOT NULL,
            preco REAL NOT NULL,
            estoque INTEGER NOT NULL CHECK(estoque>=0)
        );`
    ,
    `CREATE TABLE IF NOT EXISTS clientes(
            cpf TEXT PRIMARY KEY NOT NULL,
            nome TEXT NOT NULL,
            endereco TEXT NOT NULL,
            pontuacao INTEGER NOT NULL DEFAULT 100
        );`
    ,
    `CREATE TABLE IF NOT EXISTS emprestimos(
            id_livro INTEGER NOT NULL,
            cpf_cliente TEXT NOT NULL,
            is_pagamento_efetuado TEXT NOT NULL,
            data_emprestimo TEXT DEFAULT CURRENT_TIMESTAMP, 
            data_regresso  TEXT,
            data_vencimento TEXT NOT NULL,

            PRIMARY KEY (id_livro, cpf_cliente, data_emprestimo)

            FOREIGN KEY (id_livro)
                REFERENCES livros(id) 
                ON DELETE RESTRICT
            FOREIGN KEY (cpf_cliente)
                REFERENCES clientes(cpf)
                ON DELETE SET NULL
        );`
    ,
    `CREATE TABLE IF NOT EXISTS emprestimos_simples(
            id_livro INTEGER NOT NULL,
            cliente_nome TEXT NOT NULL,
            is_pagamento_efetuado TEXT NOT NULL,
            data_emprestimo TEXT DEFAULT CURRENT_TIMESTAMP, 
            data_regresso  TEXT,
            data_vencimento TEXT NOT NULL,

            PRIMARY KEY (id_livro, data_emprestimo)

            FOREIGN KEY (id_livro)
                REFERENCES livros(id) 
                ON DELETE RESTRICT
        );
    `]
  for (const sqlinho of sql) db.prepare(sqlinho).run()
  console.log('Tables created if they didn\'t exist before')
}

export const insertIntoLivros = (titulo, autor, editora, preco, estoque) => {
  const sql = `
        INSERT INTO livros(titulo, autor, editora, preco, estoque)
        VALUES (?, ?, ?, ?, ?);
    `

  db.prepare(sql).run(titulo, autor, editora, preco, estoque)
}

export const insertIntoEmprestimosSimples = (livroId, clienteNome, isPago, prazoVencimento) => {
  const sql = `
      INSERT INTO emprestimos_simples(id_livro, cliente_nome, is_pagamento_efetuado, data_vencimento)
      VALUES (?, ?, ?, ?);
    `

  db.prepare(sql).run(livroId, clienteNome, (isPago ? 1 : 0), (new Date(Date.now() + prazoVencimento * 24 * 60 * 60 * 1000).toISOString().replace('T', ' ').replace(/\.\d+Z$/, '')))
}

export const updateLivroEstoque = (id, sinal) => {
  if (sinal !== '+' && sinal !== '-') throw new Error("Operação ou é de soma (sinal +) ou de subtração (sinal -).")

  if (sinal === '+') {
    const sql = `UPDATE livros SET estoque = estoque + 1 WHERE id = ?;`
    const result = db.prepare(sql).run(id)
    return result.changes
  }
  else {
    // only decrement if estoque > 0 to respect CHECK(estoque>=0)
    const sql = `UPDATE livros SET estoque = estoque - 1 WHERE id = ?;`
    const result = db.prepare(sql).run(id)
    return result.changes
  }
}

export const selectFromLivros = () => {
  const sql = `
    SELECT * FROM livros;
  `
  const statement = db.prepare(sql)
  const selectedData = statement.all()
  //console.log('Selected data', selectedData);
  return selectedData;
}

export const selectFromEmprestimosSimples = () => {
  const sql = `
    SELECT * FROM emprestimos_simples;
  `
  const statement = db.prepare(sql)
  const selectedData = statement.all()
  //console.log('Selected data', selectedData);
  return selectedData;
}
