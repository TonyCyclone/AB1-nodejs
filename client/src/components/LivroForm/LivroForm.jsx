import './LivroForm.css'

export default function LivroForm() {

    async function submitLivroForm (event){
        const insertInfo = {
            titulo: event.get('titulo'),
            autor: event.get('autor'),
            editora: event.get('editora'),
            preco: event.get('preco'),
            estoque: event.get('estoque'),
        };
        console.log(insertInfo)
        try{
            const response = await fetch('http://localhost:3000/api/insert', {
                method: 'POST',
                headers: {
                'Content-Type': 'application/json',
                'Insert-Into': 'livro',
                },
                body: JSON.stringify(insertInfo),
            })
            if(!response.ok){
                throw new Error(`Response status: ${response.status}`);
            }
            const data = await response.json();
            //setMessage(data);
            console.log(data);
        }catch(error){
            console.error(error.message);
        }
    }

    return (
    <>
        <form className='LivroForm' action={submitLivroForm}>
            <input name='titulo' placeholder='Título do livro'/>
            <input name='autor' placeholder='Autor(a/e) do livro'/>
            <input name='editora' placeholder='Nome da editora'/>
            <input name='preco' placeholder='Preço do empréstimo'/>
            <input name='estoque' placeholder='Quantidade disponível atualmente'/>
            <button type='submit'>Cadastrar</button>
        </form>
    </>
    )
};