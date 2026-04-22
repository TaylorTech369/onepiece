import './App.css'
import ListaTripulacao from './components/ListaTripulacao.jsx'
import Header from './components/Header.jsx'
import CardMembro from './components/CardMembro.jsx'
import { useState } from 'react'
import FormularioMembro from './components/FormularioMembro.jsx'

  const tripulacaoInicial = [
    {id: 1, nome: 'Luffy', funcao: 'Capitão'},
    {id: 2, nome: 'Zoro', funcao: 'Imediato'},
    {id: 3, nome: 'Sanji', funcao: 'Cozinheiro'},
    {id: 4, nome: 'Nami', funcao: 'Navegadora'},
    {id: 5, nome: 'Chopper', funcao: 'Médico'},
    {id: 6, nome: 'Madeira', funcao: 'Tábua'},
  ]

function App() {
  // Novo
  const [tripulacao, setTripulacao] = useState(tripulacaoInicial)

  // Novo
  function adicionarMembro(novoMembro){
    setTripulacao([...tripulacao, novoMembro])
  }
  
  return (
    <div>
      
      <Header />
      {/* <CardMembro nome="Luffy" funcao="Capitão"/> */}
      {/* <CardMembro nome="Zoro" funcao="Imediato"/> */}
      {/* <CardMembro nome="Sanji" funcao="Cozinheiro"/> */}
      {/* <CardMembro nome="Nami" funcao="Navegadora"/> */}
      {/* <CardMembro nome="Chopper" funcao="Médico"/> */}

      <FormularioMembro onAdicionar={adicionarMembro}/>

      <ListaTripulacao tripulacao={tripulacao} />


      
      <h4>{tripulacao.length} Tripulantes a bordo</h4>

      <footer>
        <h1>🧭 Tripulação dos Chápeus de palha</h1>
      </footer>
    </div>
  )
}

export default App
