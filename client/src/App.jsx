import { useState } from 'react'
import './App.css'
import LivroForm from './components/LivroForm/LivroForm';

function App() {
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
    // fazer mudar a página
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

  return (
    <>
      <h1>Gerenciamento de Livros da Biblioteca</h1>
      {message && message.message}
      <div className="card">
        <button onClick={() => callHelloApi()}>
          Call Hello API
        </button>
        <button onClick={() => startTables()}>
          Carregar tabelas
        </button>
      </div>
      <LivroForm/>
    </>
  )
}

export default App
