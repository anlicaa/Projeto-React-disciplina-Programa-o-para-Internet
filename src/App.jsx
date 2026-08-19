import { useState } from "react";
import PaginaGrupos from "./components/PaginaGrupos";
import './App.css'
import grupos from './data/grupos'

function App() {
  const [listaGrupos, setGrupos] = useState(grupos);

  function adicionarGrupo() {
    setGrupos([...listaGrupos, { nome: "" }]);
  }

  function atualizarNome(index, novoNome) {
    const novaLista = listaGrupos.map((grupo, i) =>
      i === index ? { ...grupo, nome: novoNome } : grupo
    );
    setGrupos(novaLista);
  }

  return (
    <div className="body">
      <PaginaGrupos
        grupos={listaGrupos}
        adicionarGrupo={adicionarGrupo}
        atualizarNome={atualizarNome}
      />
    </div>
  );
}

export default App;