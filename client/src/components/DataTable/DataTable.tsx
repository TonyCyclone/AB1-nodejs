import { useEffect, useState } from 'react';
import './DataTable.css'

function DataTable({dataReloader = 0}) {
  // início do escopo da função
  const tableTemplate = [
    ["---", "---", "---", "---", "---", "---"],
    ["---", "---", "---", "---", "---", "---"],
    ["---", "---", "---", "---", "---", "---"]
  ];
  const tableHead = ['nº registro', 'título', 'autor', 'editora', 'preço', 'estoque']
  const [tableRows, setTableRows] = useState(tableTemplate)

  // a princípio, utilizado apenas em showTable(), logo abaixo
  const reqSelectFromLivro = async () => {
    try {
      const response = await fetch('http://localhost:3000/api/select', {
        method: 'POST',
        headers: {
          'Select-From': 'livros',
        }
      });
      if (!response.ok) {
        throw new Error(`Response status: ${response.status}`);
      }
      const data = await response.json();
      //console.log(data);
      return data;
    } catch (error) {
      console.error(error);
    }
  }

  const showTable = async () => {
    const data = await reqSelectFromLivro();
    if(data){
     setTableRows(data.length>0?data:tableTemplate) 
    }
    else{
      setTableRows(tableTemplate);
    }
  }

  useEffect(
    ()=>{
      showTable();
      //console.log('this have run')
    },
    [dataReloader]
  )

  return (
    <>
      <table className='data-table'>
        <thead>
          <tr>
            {tableHead.map((head, idx) => (
              <th key={idx}>{head}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {
            tableRows.map((row, key) => (
              <tr key={key}>
                {row.map((column, key2) => (
                  <td key={key2}>
                    {column}
                  </td>
                ))}
              </tr>
            ))
          }
        </tbody>
      </table>
    </>
  )
}
export default DataTable;