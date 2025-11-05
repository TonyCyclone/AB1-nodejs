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

  /* should this be moved to DataTable.tsx? after all this is responsible to the creation of the DataTable if there isn't one
    welp, after much deliberation, it will be added to Navbar just as it was in the HorizMenu
  */
  /*
  async function startTables() {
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
  */
/* no longer needed as HorizMenu is departing, problably
  const propsHorizMenu = [
    {
        texto: 'Call Hello API',
        onClick: () => callHelloApi(),
    },
    {
        texto: 'Carregar tabelas',
        onClick: () => startTables(),// DataTable.tsx
    }
  ];
*/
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