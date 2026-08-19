import { useState } from "react"
import Grupo from './Grupo'
import Embaralhar from './Embaralhar'

function PaginaGrupos({ grupos, adicionarGrupo, atualizarNome }) {
    const [resultado, setResultado] = useState(null);

    function sortear() {
        setResultado(Embaralhar(grupos));
    }

    return (

        <div className='lista'>
            <header>
            <h1>Sorteador de grupos</h1>
            <button className="botao" onClick={sortear}>Sortear Ordem </button>
            </header>
            <div className="grade-grupos">
                {grupos.map((item, numeroGrupo) => (
                    <Grupo
                        key={numeroGrupo}
                        numeroGrupo={numeroGrupo}
                        nome={item.nome}
                        atualizarNome={atualizarNome}
                        adicionarGrupo={adicionarGrupo}
                    />
                ))}
            </div>

            {resultado && (
                <div className="resultado">
                    <h2>Ordem sorteada</h2>
                    <ol>
                        {resultado.map((grupo, index) => (
                            <li key={index}>{grupo.nome || `Grupo ${index + 1}`}</li>
                        ))}
                    </ol>
                </div>
            )}
        </div>
    )
}

export default PaginaGrupos