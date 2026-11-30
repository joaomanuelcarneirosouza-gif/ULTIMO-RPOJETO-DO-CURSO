import CardFilme from "./CardFilme";

function ListaFilmes({ filmes }) {
  return (
    <div className="grid">
      {filmes.map((filme) => (
        <CardFilme key={filme.imdbID} filme={filme} />
      ))}
    </div>
  );
}

export default ListaFilmes;
