import './AddBook.css'
import LivroForm from '../../components/LivroForm/LivroForm';
import Navbar from '../../components/Navbar/Navbar';

export default function AddBook() {
  return (
    <>
      <Navbar/>
      <h1 className='titulo'>Cadastro de Livros</h1>
      <LivroForm/>
    </>
  )
}