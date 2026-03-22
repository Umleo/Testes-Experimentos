import { useState } from 'react'
import './index.css'
import authClient from './lib/auth'
function App() {

  const [logado, setLogado] = useState(false)
  const [user, setUser] = useState('')

  const login = async () => {

    const { data } = await authClient.getSession();

    if(data){
      setLogado(true)
      setUser(data?.user.name)
      console.log("Sessão ativa para: ", data.user)
    }
  }
  
  const [emailLogin, setEmailLogin] = useState('novo@gmail.com')
  const [senhaLogin, setSenhaLogin] = useState('123@mudar')

  const [nome, setNomeCadastro] = useState('')
  const [email, setEmailCadastro] = useState('')
  const [senha, setSenhaCadastro] = useState('')

  const enviarCadastro = async () => {

    await authClient.signUp.email({
        email, // user email address
        password: senha, // user password -> min 8 characters by default
        name: nome, // user display name
        callbackURL: "/dashboard" // A URL to redirect to after the user verifies their email (optional)
    });

    setEmailCadastro('')
    setNomeCadastro('')
    setSenhaCadastro('')
  }

  const logar = async () =>{

    await authClient.signIn.email({
      email: emailLogin, // user email address
      password: senhaLogin, // user password
    });

    login()

  }

  const deslogar = async () => {
    await authClient.signOut();
    setLogado(false)
    setUser('')
  }



  return (
    <>
      <div className='flex flex-col h-screen w-screen justify-center items-center gap-10'>
        <h1 className='text-4xl'>{logado ? 'logado' : 'deslogado'}</h1>
        <p>{user}</p>

        <div className='flex flex-col border-2 border-black w-1/4 h-auto gap-5 justify-center items-center'>
          
          cadastro

          <input className=' bg-gray-200 border-2 border-black rounded-2xl text-center'
          placeholder="Nome"
          onChange={(e) => setNomeCadastro(e.target.value)}
          value={nome}
          />
          <input className=' bg-gray-200 border-2 border-black rounded-2xl text-center'
          placeholder="Email"
          onChange={(e) => setEmailCadastro(e.target.value)}
          value={email}
          />
          <input className=' bg-gray-200 border-2 border-black rounded-2xl text-center'
          placeholder="Senha"
          onChange={(e) => setSenhaCadastro(e.target.value)}
          value={senha}
          />

          <button className='cursor-pointer bg-blue-400 rounded-3xl p-2'
          onClick={enviarCadastro}>
            enviar
          </button>

          <button className='cursor-pointer bg-gray-400 rounded-3xl p-2'>google</button>

        </div>


        <div className='flex flex-col  gap-5'>

          <input className=' bg-gray-200 border-2 border-black rounded-2xl text-center'
          placeholder="Email"
          onChange={(e) => setEmailLogin(e.target.value)}
          value={emailLogin}
          />
          <input className=' bg-gray-200 border-2 border-black rounded-2xl text-center'
          placeholder="Senha"
          onChange={(e) => setSenhaLogin(e.target.value)}
          value={senhaLogin}
          />

          <button className='cursor-pointer bg-green-400 rounded-3xl p-2'
          onClick={logar}>
            logar
          </button>


          <button className='cursor-pointer bg-red-400 rounded-3xl p-2'
          onClick={deslogar}>
            Deslogar
          </button>



        </div>
      </div>
    </>
  )
}

export default App
