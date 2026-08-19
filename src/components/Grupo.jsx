function Grupo({ numeroGrupo, nome, atualizarNome, adicionarGrupo }) {
    return (
        <div className="cartao_grupo">
            <h2>Grupo {numeroGrupo + 1}</h2>
            <div className="info">
            <p>Nome do grupo: <input type="text" value={nome} onChange={(e) => atualizarNome(numeroGrupo, e.target.value)} /></p>
            <button className="enviar_grupo" onClick={adicionarGrupo}>
                Adicionar mais um grupo
            </button>
            </div>
        </div>
    )
}

export default Grupo