import { useState } from 'react'
import './LivroForm.css'
import DataTable from '../DataTable/DataTable';

export default function LivroForm() {



  const [title, setTitle] = useState('')
  const [author, setAuthor] = useState('')
  const [publisher, setPublisher] = useState('')
  const [price, setPrice] = useState(0.0)
  const [stock, setStock] = useState(0)
  
  const [message, setMessage] = useState({message: ''})
  const [tableRows, setTableRows] = useState([])

  async function submitLivroForm (event: React.FormEvent){
    event.preventDefault();
    
    if(!(title && author && publisher && price && stock)){
      setMessage({message: 'Existe campo vazio no formulário, quando todos estiverem preenchidos, tente de novo'})
      setInterval(()=>{setMessage({message: ''})}, 5000)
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
    console.log(insertInfo)
    try{
      const response = await fetch('http://localhost:3000/api/insert', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Insert-Into': 'livros',
        },
        body: JSON.stringify(insertInfo),
      })
      if(!response.ok){
        throw new Error(`Response status: ${response.status}`);
      }
      const data = await response.json();
      setMessage(data)
      setInterval(()=>{setMessage({message: ''})}, 5000)
      
      setTitle('')
      setAuthor('')
      setPublisher('')
      setPrice(0.0)
      setStock(0)
    }catch(error){
      //test if this is working in .tsx correctly
      setMessage({message: 'Erro, tente carregar as tabelas primeiro, antes de inserir valores'});
      console.error(error);
    }
  }
  
  const reqSelectFromLivro = async ()=>{
      try {
          const response = await fetch('http://localhost:3000/api/select',{
              method: 'POST',
              headers:{
                  'Select-From': 'livros',
              }
          });
          if (!response.ok){
              throw new Error(`Response status: ${response.status}`);
          }
          const data = await response.json();
          //console.log(data);
          return data;
      } catch (error) {
          console.error("Error message: ", error);
      }
  }

  async function showTable() {
      const data = await reqSelectFromLivro();
      setTableRows(data || []);
  }

  return (
  <>
    {message && 
    <h3 className='titulo-response'>
      {message.message}
    </h3>}
    <form className='livro-form' onSubmit={submitLivroForm}>
      <div className='linha'>
        <div className='form-item'>
          <label htmlFor="titulo">Título: </label>
          <input 
            id='titulo'
            name='titulo'
            value={title}
            placeholder='Título do livro'
            onChange={(event)=>setTitle(event.target.value)}
          />
        </div>
        <div className='form-item'>
          <label htmlFor="autor">Autor(a/e): </label>
          <input 
            id='autor'
            name='autor'
            value={author}
            placeholder='Autor(a/e) do livro'
            onChange={(event)=>setAuthor(event.target.value)}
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
            onChange={(event)=>setPublisher(event.target.value)}
          />
        </div>

        <div className='form-item'>
          <label htmlFor="preco">Preço: </label>
          <input 
            id='preco' 
            name='preco'  
            type='number'
            value={price? price:''} 
            placeholder='Preço do empréstimo'
            onChange={(event)=>setPrice(Number(event.target.value))}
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
              value={stock ? stock:''} 
              placeholder='Quantidade disponível atualmente'
            onChange={(event)=>setStock(Number(event.target.value))}
            />
        </div>

        <button className='botao-lf' type='submit'>Cadastrar</button>
      </div>
    </form>
    <button className='botao-lf' onClick={()=>showTable()}>(Re)Carregar tabela de livros ↻</button>
    <DataTable tableHead={['título', 'autor', 'editora', 'preço', 'estoque']} tableRows={tableRows}/>
  </>
  )
};