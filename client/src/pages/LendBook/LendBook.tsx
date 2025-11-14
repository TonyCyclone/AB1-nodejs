import { useState } from "react";
import DataTable from "../../components/DataTable/DataTable";
import Navbar from "../../components/Navbar/Navbar";
import LendingForm from "../../components/LendingForm/LendingForm";

export default function LendBook(){
  const [dataReload,setDataReload] = useState(0);
  return(<>
    <Navbar/>
    <h1 className='titulo'>Gerenciamento de Empréstimos</h1>
    <h3 className='titulo'>Tabela de Livros</h3>
    <DataTable dataReloader={dataReload}/>
    <h3 className='titulo'>Formulário de Empréstimo</h3>
    <LendingForm setBooksReloader={()=>{setDataReload(reload=>reload+1)}}/>
  </>)
}