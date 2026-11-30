const generos = [
  { valor: "", nome: "Todos" },
  { valor: "Action", nome: "Ação" },
  { valor: "Adventure", nome: "Aventura" },
  { valor: "Comedy", nome: "Comédia" },
  { valor: "Drama", nome: "Drama" },
  { valor: "Horror", nome: "Terror" },
  { valor: "Sci-Fi", nome: "Ficção Científica" },
];

function Categorias({ ativa, onSelecionar }) {
  return (
    <div className="categorias">
      {generos.map((g) => (
        <button
          key={g.valor}
          className={ativa === g.valor ? "ativa" : ""}
          onClick={() => onSelecionar(g.valor)}
        >
          {g.nome}
        </button>
      ))}
    </div>
  );
}

export default Categorias;
