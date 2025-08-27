const express = require('express');
const cors = require('cors');
const { createLibraryTables, insertIntoLivros } = require('./db/statements.jsx');

const app = express()
const PORT = 3000;

app.use(
    cors({
        origin: ['http://localhost:5173']
    })
)

app.use(express.json());

// Route 
app.get('/', (req, res)=>{
    res.send("Welcome to the node server!")
});

// Hello route from template
app.get('/api/hello', (req, res) => {
    res.json({ message: 'HE.LOOOO!'});
})

// Route to create the preset tables
app.get('/api/create-library-tables', (req, res)=>{
    createLibraryTables();
    res.json({ message: 'Supostamente funcionou'});
})

// Route to handle inserting to the database
app.post('/api/insert', (req, res)=>{
    const insertInto = req.header('Insert-Into');
    const body = req.body;
    console.log('Received data:', body);
    switch (insertInto) {
        case 'livro':
            insertIntoLivros(body.titulo, body.autor, body.editora, body.preco, body.estoque)
            break;
    
        default:
            console.log(insertInto)
            break;
    }

    res.json({ message: 'Insert feito'});
})

app.listen(PORT, ()=>{
    console.log(`Server is running on http://localhost:${PORT}`);
});