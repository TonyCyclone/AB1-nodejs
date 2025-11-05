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

  return (
    <>
      <Navbar/>
      <h1 className='titulo'>Cadastro de Livros</h1>
      {message && 
      <h3 className='titulo-response'>
        
      </h3>}
      <LivroForm/>
    </>
  )
}