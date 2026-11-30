import { useEffect, useState } from "react";
import { API_KEY } from "../config/api";
import CardFilme from "../components/CardFilme";

const titulos = [
  "The Dark Knight", 
  "Gladiator",
  "John Wick",
  "Die Hard",
  "Jurassic Park",
  "The Lord of the Rings: The Fellowship of the Ring",
  "Avatar",
  "Back to the Future",
  "Superbad",
  "The Hangover",
  "Groundhog Day",
  "Toy Story",
  "Fight Club", 
  "Forrest Gump", 
  "The Shawshank Redemption", 
  "Parasite",
  "The Conjuring", 
  "Get Out", 
  "The Shining", 
  "Alien",
  "Inception", 
  "Interstellar", 
  "The Matrix", 
  "Blade Runner 2049",
];

const generos = [
  { valor: "", nome: "Todos" },
  { valor: "Action", nome: "Ação" },
  { valor: "Adventure", nome: "Aventura" },
  { valor: "Comedy", nome: "Comédia" },
  { valor: "Drama", nome: "Drama" },
  { valor: "Horror", nome: "Terror" },
  { valor: "Sci-Fi", nome: "Ficção Científica" },
];

function Catalogo() {
  const [filmes, setFilmes] = useState([]);
  const [genero, setGenero] = useState("");
  const [texto, setTexto] = useState("");   // o que está digitado no campo
  const [busca, setBusca] = useState("");   // o que foi pesquisado de fato
  const [pagina, setPagina] = useState(1);
  const [total, setTotal] = useState(0);
  const [carregando, setCarregando] = useState(true);
  const [erro, setErro] = useState("");

  useEffect(() => {
    setCarregando(true);
    setErro("");

    if (busca === "") {
      // sem pesquisa: mostra a lista de títulos
      const pedidos = titulos.map((titulo) =>
        fetch("https://www.omdbapi.com/?apikey=" + API_KEY + "&t=" + titulo).then((r) => r.json())
      );

      Promise.all(pedidos)
        .then((resultado) => {
          // fica só com os filmes que vieram certos
          const validos = resultado.filter((filme) => filme.Response === "True");
          if (validos.length === 0) {
            setErro("Não foi possível carregar os filmes. Tente novamente mais tarde.");
          }
          setFilmes(validos);
          setCarregando(false);
        })
        .catch(() => {
          setErro("Erro de conexão. Verifique sua internet.");
          setCarregando(false);
        });
    } else {
      // com pesquisa: busca pelo nome
      fetch("https://www.omdbapi.com/?apikey=" + API_KEY + "&type=movie&s=" + busca + "&page=" + pagina)
        .then((r) => r.json())
        .then((dados) => {
          if (dados.Response === "True") {
            setFilmes(dados.Search);
            setTotal(Number(dados.totalResults));
          } else if (dados.Error === "Movie not found!" || dados.Error === "Too many results.") {
            // pesquisa sem resultado (não é erro)
            setFilmes([]);
            setTotal(0);
          } else {
            // qualquer outro problema da API
            setFilmes([]);
            setTotal(0);
            setErro("Não foi possível pesquisar agora. Tente novamente mais tarde.");
          }
          setCarregando(false);
        })
        .catch(() => {
          setErro("Erro de conexão. Verifique sua internet.");
          setCarregando(false);
        });
    }
  }, [busca, pagina]);

  function pesquisar() {
    setBusca(texto);
    setPagina(1);
  }

  // filtro por gênero
  let filmesNaTela = filmes;
  if (busca === "" && genero !== "") {
    filmesNaTela = filmes.filter((filme) => filme.Genre && filme.Genre.includes(genero));
  }

  const totalPaginas = Math.ceil(total / 10);

  return (
    <main className="container">
      <h2>Catálogo</h2>

      <div className="pesquisa">
        <input
          value={texto}
          onChange={(e) => setTexto(e.target.value)}
          placeholder="Buscar filme pelo nome..."
        />
        <button onClick={pesquisar}>Pesquisar</button>
      </div>

      {busca === "" && (
        <div className="categorias">
          {generos.map((g) => (
            <button key={g.valor} onClick={() => setGenero(g.valor)}>
              {g.nome}
            </button>
          ))}
        </div>
      )}

      {carregando && <p className="mensagem">Carregando...</p>}

      {erro && <p className="mensagem erro">{erro}</p>}

      {!carregando && !erro && filmesNaTela.length === 0 && (
        <p className="mensagem">Nenhum filme encontrado.</p>
      )}

      {!carregando && !erro && (
        <div className="grid">
          {filmesNaTela.map((filme) => (
            <CardFilme key={filme.imdbID} filme={filme} />
          ))}
        </div>
      )}

      {!carregando && busca !== "" && totalPaginas > 1 && (
        <div className="paginacao">
          <button disabled={pagina === 1} onClick={() => setPagina(pagina - 1)}>Anterior</button>
          <span>Página {pagina} de {totalPaginas}</span>
          <button disabled={pagina === totalPaginas} onClick={() => setPagina(pagina + 1)}>Próxima</button>
        </div>
      )}
    </main>
  );
}

export default Catalogo;