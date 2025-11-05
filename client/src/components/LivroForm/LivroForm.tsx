import { useState } from 'react'
import './LivroForm.css'
import DataTable from '../DataTable/DataTable';

export default function LivroForm() {

  const [title, setTitle] = useState('')
  const [author, setAuthor] = useState('')
  const [publisher, setPublisher] = useState('')
  const [price, setPrice] = useState(-1)
  const [stock, setStock] = useState(-1)

  const [message, setMessage] = useState({ message: '' })

  const [dataReload, setDataReload] = useState(0)

  async function submitLivroForm(event: React.FormEvent) {
    event.preventDefault();

    if (!(title && author && publisher && price >= 0 && stock >= 0)) {
      setMessage({ message: 'Existe campo vazio no formulário, quando todos estiverem preenchidos, tente de novo' })
      setTimeout(() => { setMessage({ message: '' }) }, 5000)
      console.log('Campos vazios')
      return;
    }

    const insertInfo = {
      titulo: title,
      autor: author,
      editora: publisher,
      preco: price,
      estoque: stock,
    };
    
    //console.log(insertInfo)
    
    try {
      const response = await fetch('http://localhost:3000/api/insert', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Insert-Into': 'livros',
        },
        body: JSON.stringify(insertInfo),
      })
      if (!response.ok) {
        throw new Error(`Response status: ${response.status}`);
      }
      const data = await response.json();
      setMessage(data)
      setTimeout(() => { setMessage({ message: '' }) }, 5000)

      setTitle('')
      setAuthor('')
      setPublisher('')
      setPrice(-1)
      setStock(-1)
      setDataReload(reload => reload + 1)
    } catch (error) {
      setMessage({ message: 'Erro, tente carregar as tabelas primeiro, antes de inserir valores' });
      setTimeout(()=>setMessage({message:''}), 5000)
      console.error(error);
    }
  }

  return (
    <>
      <form className='livro-form' onSubmit={submitLivroForm}>
        <div className='linha'>
          <div className='form-item'>
            <label htmlFor="titulo">Título: </label>
            <input
              id='titulo'
              name='titulo'
              value={title}
              placeholder='Título do livro'
              onChange={(event) => setTitle(event.target.value)}
            />
          </div>
          <div className='form-item'>
            <label htmlFor="autor">Autor(a/e): </label>
            <input
              id='autor'
              name='autor'
              value={author}
              placeholder='Autor(a/e) do livro'
              onChange={(event) => setAuthor(event.target.value)}
            />
          </div>
        </div>
        <div className='linha'>
          <div className='form-item'>
            <label htmlFor="editora">Editora: </label>
            <input
              id='editora'
              name='editora'
              value={publisher}
              placeholder='Nome da editora'
              onChange={(event) => setPublisher(event.target.value)}
            />
          </div>

          <div className='form-item'>
            <label htmlFor="preco">Preço: </label>
            <input
              id='preco'
              name='preco'
              type='number'
              value={price >= 0 ? price : ''}
              placeholder='Preço do empréstimo'
              onChange={(event) => setPrice(Number(event.target.value))}
            />
          </div>
        </div>
        <div className='linha'>
          <div className='form-item'>
            <label htmlFor="estoque">Estoque: </label>
            <input
              id='estoque'
              name='estoque'
              type='number'
              value={stock >= 0 ? stock : ''}
              placeholder='Quantidade disponível atualmente'
              onChange={(event) => setStock(Number(event.target.value))}
            />
          </div>

          <button className='botao-lf' type='submit'>Cadastrar</button>
        </div>
      </form>
      {message &&
        <h3 className='titulo-response'>
          {message.message}
        </h3>}
      <DataTable dataReloader={dataReload} />
    </>
  )
};