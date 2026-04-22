
    import CardMembro from "./CardMembro.jsx"

    export default function ListaTripulacao({ tripulacao }) {

    return(
        <ul>
             {/* <li>Luffy - Capitão</li>
             <li>Zoro - Imediato</li>
             <li>Sanji - Cozinheiro</li>
             <li>Nami - Navegadora</li>
             <li>Chopper - Médico</li> */}

            {tripulacao.map((membro) => {
                return <CardMembro key={membro.id} membro = {membro} />
    })
    }
        
        </ul>
    )
}