import { useState } from "react";

function Pesquisa({ onBuscar }) {
  const [texto, setTexto] = useState("");

  return (
    <div className="pesquisa">
      <input
        value={texto}
        onChange={(e) => setTexto(e.target.value)}
        placeholder="Buscar filme pelo nome..."
      />
      <button onClick={() => onBuscar(texto)}>Pesquisar</button>
    </div>
  );
}

export default Pesquisa;
