import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

import Button from './components/Button'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import Input from './components/Input'


function App() {
  const [count, setCount] = useState(0)
  const [color, setColor] = useState('blue')
  const [title, setTitle] = useState('Boa Noite Turma!!')

  // crie um state para o titulo da pagina, e um input para alterar o titulo da pagina




  function somar() {
    setCount(count + 1)
  }

  function multiplicar() {
    setCount(count * 2)
  }

  function subtrair() {
    setCount(count - 1)
  }


  return (
    <>
        <Navbar />
        <h1 style={{ color: color }}>{title}</h1>
        <h2>O valor de count é {count}</h2>
        <Button label="somar" onClick={somar} />
        <Button label="multiplicar" onClick={multiplicar} />
        <Button label="subtrair" onClick={subtrair} />

        <input type="color" onChange={(event) => setColor(event.target.value)} />

        <div>
          <input
            type="text"
            placeholder="Digite o novo título"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
          />
        </div>
        
      <form action="submit">

        <Input
          name="email"
          type="email"
          label="Email: "
          error=" Email inválido"
        />

        <Input
          name="nome"
          type="nome"
          label="Nome: "
          error=" Nome inválido"
        />

        <Input
          name="senha"
          type="senha"
          label="Senha: "
          error=" Senha inválida"
        />

        <Button label="Enviar " />

        <Footer />
    </form >
  </>
)
}
    

export default App
