import { useState } from 'react'
import './AddBook.css'
import LivroForm from '../../components/LivroForm/LivroForm';
import Navbar from '../../components/Navbar/Navbar';

export default function AddBook() {
  const [message, setMessage] = useState({})

  async function callHelloApi() {
    try {
      const response = await fetch('http://localhost:3000/api/hello');
      if (!response.ok){
        throw new Error(`Response status: ${response.status}`);
      }
      const data = await response.json();
      setMessage(data);
      console.log(data);
    } catch (error) {
      console.error("Error message: ", error);
    }
  }

  async function startTables() {
    // fazer aparecer botões pra cada página
    try {
      const response = await fetch('http://localhost:3000/api/create-library-tables');
      if (!response.ok){
        throw new Error(`HTTP error: ${response.status}`);
      }
      const data = await response.json();
      setMessage(data);
      console.log(data);
    } catch (error) {
      console.error("Error message: ", error);
    }
  }

  const propsHorizMenu = [
    {
        texto: 'Call Hello API',
        onClick: () => callHelloApi(),
    },
    {
        texto: 'Carregar tabelas',
        onClick: () => startTables(),
    }
  ];

  return (
    <>
      <Navbar/>
      {/*<HorizMenu items={propsHorizMenu}/>*/}
      <h1 className='titulo'>Gerenciamento de Empréstimos de Livros</h1>
      {message && 
      <h3 className='titulo-response'>
        
      </h3>}
      <LivroForm/>
    </>
  )
}