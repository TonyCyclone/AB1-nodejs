import { useState } from 'react'
import './LendingForm.css'
import LendTable from '../LendTable/LendTable'

export default function LendingForm({setBooksReloader = ()=>{}}) {
  const [livroId, setLivroId] = useState(-1)
  const [clienteNome, setClienteNome] = useState('')
  const [isPago, setIsPago] = useState(false)
  const [prazoVencimento, setPrazoVencimento] = useState(-1)

  const [message, setMessage] = useState({ message: '' })

  const [dataReload, setDataReload] = useState(0)

  async function submitEmprestForm(event: React.FormEvent) {
    event.preventDefault();

    if (!(livroId>=0 && clienteNome && prazoVencimento)) {
      setMessage({ message: 'Existe campo vazio no formulário, quando todos estiverem preenchidos, tente de novo' })
      setTimeout(() => { setMessage({ message: '' }) }, 5000)
      console.log('Campos vazios')
      return;
    }

    const insertInfo = {
      idLivro: livroId,
      clienteNome: clienteNome,
      isPago: isPago,
      prazoVencimento: prazoVencimento,
    };

    console.log(insertInfo)
    
    try {
      const response = await fetch('http://localhost:3000/api/insert', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Insert-Into': 'emprestimos_simples',
        },
        body: JSON.stringify(insertInfo),
      })
      if (!response.ok) {
        throw new Error(`Response status: ${response.status}`);
      }
      const data = await response.json();
      setMessage(data)
      setTimeout(() => { setMessage({ message: '' }) }, 10000)

      setLivroId(-1)
      setClienteNome('')
      setIsPago(false)
      setPrazoVencimento(-1)

      setDataReload(reload => reload + 1)
      setBooksReloader()
    } catch (error) {
      setMessage({ message: 'Erro, olhe o console para detalhes' });
      setTimeout(() => setMessage({ message: '' }), 5000)
      console.error(error);
    }
    
  }

  return (
    <>
      <form className='emprest-form' onSubmit={submitEmprestForm}>
        <div className='linha'>
          <div className='form-item'>
            <label htmlFor="livroId">Nº Livro: </label>
            <input
              id='livroId'
              name='livroId'
              type='number'
              value={livroId >= 0 ? livroId : ''}
              placeholder='Nº de Registro do Livro'
              onChange={(event) => setLivroId(Number(event.target.value))}
            />
          </div>
          <div className='form-item'>
            <label htmlFor="clienteNome">Cliente: </label>
            <input
              id='clienteNome'
              name='clienteNome'
              value={clienteNome}
              placeholder='Nome do(a) Cliente'
              onChange={(event) => setClienteNome(event.target.value)}
            />
          </div>
        </div>
        <div className='linha'>
          <div className='form-item'>
            <label htmlFor="isPago">Já tá pago? </label>
            <input className=''
              type="checkbox"
              id="isPago"
              name='isPago'
              checked={isPago}
              onChange={(e) => setIsPago(e.target.checked)}
            />
          </div>
          <div className='form-item'>
            <label htmlFor="prazoVencimento">Prazo para devolução: </label>
            <input
              id='prazoVencimento'
              name='prazoVencimento'
              type='number'
              value={prazoVencimento >= 0 ? prazoVencimento : ''}
              placeholder='Dias até a devolução'
              onChange={(event) => setPrazoVencimento(Number(event.target.value))}
            />
          </div>
        </div>
        <button className='botao-lf' type='submit'>Cadastrar</button>
      </form>
      {message &&
        <h3 className='titulo'>
          {message.message}
        </h3>}
      {/*
      actually, a few tweaks in DataTable and we can make LendTable go bye bye
      */}
      <LendTable dataReloader={dataReload} />
    </>
  )
};