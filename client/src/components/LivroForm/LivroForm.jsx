import { useState } from 'react'
import './LivroForm.css'
import DataTable from '../DataTable/DataTable';

export default function LivroForm() {
    const [message, setMessage] = useState({})
    const [tableRows, setTableRows] = useState([])

    async function submitLivroForm (event){
        event.preventDefault();
        const formData = new FormData(event.target);
        const insertInfo = {
            titulo: formData.get('titulo'),
            autor: formData.get('autor'),
            editora: formData.get('editora'),
            preco: formData.get('preco'),
            estoque: formData.get('estoque'),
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
            event.target.reset();
            //console.log(data);
        }catch(error){
            setMessage({message: 'Erro, tente carregar as tabelas primeiro, antes de inserir valores'});
            console.error(error.message);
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
                    <input id='titulo' name='titulo' placeholder='Título do livro'/>
                </div>
                <div className='form-item'>
                    <label htmlFor="autor">Autor(a/e): </label>
                    <input id='autor' name='autor' placeholder='Autor(a/e) do livro'/>
                </div>
            </div>
            <div className='linha'>
                <div className='form-item'>
                    <label htmlFor="editora">Editora: </label>
                    <input id='editora' name='editora' placeholder='Nome da editora'/>
                </div>

                <div className='form-item'>
                    <label htmlFor="preco">Preço: </label>
                    <input id='preco' name='preco' placeholder='Preço do empréstimo'/>
                </div>
            </div>
            <div className='linha'>
                <div className='form-item'>
                    <label htmlFor="estoque">Estoque: </label>
                    <input id='estoque' name='estoque' placeholder='Quantidade disponível atualmente'/>
                </div>

                <button className='botao-lf' type='submit'>Cadastrar</button>
            </div>
        </form>
        <button className='botao-lf' onClick={()=>showTable()}>(Re)Carregar tabela de livros ↻</button>
        <DataTable tableHead={['título', 'autor', 'editora', 'preço', 'estoque']} tableRows={tableRows}/>
    </>
    )
};