import { useState } from 'react'

export default function FormularioMembro({ onAdicionar}) {
    const [nome, setNome] = useState('')
    const [funcao, setFuncao] = useState('')

    function handleSubmit() {
        if (!nome || !funcao)
            return alert(nome + "entrou na tripulação como" + funcao)

        // Novo
        const novoMembro = {
            id: Date.now(),
            nome, 
            funcao
        }

        // Novo
        onAdicionar(novoMembro)

        setNome('')
        setFuncao('')

    }

    return(
        <div>
            <h2>Recrutar Membros</h2>
            <input 
                placeholder="Nome" 
                value={nome} 
                onChange={(e) => { setNome(e.target.value)}} />

            <input 
                placeholder="Função" 
                value={funcao} 
                onChange={(e) => { setFuncao(e.target.value)}} />

        <button onClick={handleSubmit}>Registrar</button>

        </div>
    )

}