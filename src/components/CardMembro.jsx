
export default function CardMembro({membro}) {

    return(
        <div id="cartaoMembro">
            <h3>{membro.nome} - {membro.funcao}</h3>
        </div>
    )
}