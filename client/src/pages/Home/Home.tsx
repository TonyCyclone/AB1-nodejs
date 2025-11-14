import DataTable from '../../components/DataTable/DataTable'
import LendTable from '../../components/LendTable/LendTable'
import Navbar from '../../components/Navbar/Navbar'

export default function Home(){
  return(<>
    <Navbar/>
    <h1 className='titulo'>Gerenciamento de Empréstimos de Livros</h1>
    <h3 className='titulo'>Tabela de Livros</h3>
    <DataTable/>
    <h3 className='titulo'>Tabela de Empréstimos</h3>
    <LendTable/>
  </>)
}