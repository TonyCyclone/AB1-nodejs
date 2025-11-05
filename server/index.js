const express = require('express');
const cors = require('cors');
const { createLibraryTables, insertIntoLivros, selectFromLivros, insertIntoEmprestimosSimples, selectFromEmprestimosSimples } = require('./db/statements.jsx');

createLibraryTables()

const app = express()
const PORT = 3000;

app.use(
  cors({
    origin: ['http://localhost:5173']
  })
)

app.use(express.json());

// Route 
app.get('/', (req, res) => {
  res.send("Welcome to the node server!")
});

// Route to create the preset tables
app.get('/api/create-library-tables', (req, res) => {
  createLibraryTables();
  res.json({ message: 'Tabelas carregadas' });
})

// Route to handle inserting to the database, currently only for livros
app.post('/api/insert', (req, res) => {
  const insertInto = req.header('Insert-Into');
  const body = req.body;
  console.log('Received data:', body);
  switch (insertInto) {
    case 'livros':
      insertIntoLivros(body.titulo, body.autor, body.editora, body.preco, body.estoque)
      var message = 'Insert feito';
      break;
    case 'emprestimos_simples':
      insertIntoEmprestimosSimples(body.idLivro, body.clienteNome, body.isPago, body.prazoVencimento)
      var message = 'Insert feito';
      break;
    default:
      var message = 'Tabela inexistente';
      console.log(insertInto)
      break;
  }

  res.json({ message: message });
})

// Route to do SELECT * FROM X queries, currently only for livros
app.post('/api/select', (req, res) => {
  const selectFrom = req.header('Select-From');
  switch (selectFrom) {
    case 'livros':
      var selectedData = selectFromLivros();
      selectedData = selectedData.map(item => [
        item.id,
        item.titulo,
        item.autor,
        item.editora,
        item.preco,
        item.estoque
      ]);
      break;
    case 'emprestimos_simples':
      var selectedData = selectFromEmprestimosSimples();
      selectedData = selectedData.map(item=>[
        item.id_livro,
        item.cliente_nome,
        Number(item.is_pagamento_efetuado) === 1 ? 'Sim' : 'Não',
        item.data_emprestimo,
        item.data_regresso,
        item.data_vencimento,
      ]);
      
      break;
    default:
      var selectedData = "";
      break;
  }
  //console.log('Selected Data = ', selectedData);
  res.json(selectedData);
})

app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});