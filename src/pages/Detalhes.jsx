import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { API_KEY } from "../config/api";

function Detalhes() {
  const { id } = useParams();
  const [filme, setFilme] = useState(null);
  const [carregando, setCarregando] = useState(true);
  const [erro, setErro] = useState("");

  useEffect(() => {
    setCarregando(true);
    setErro("");

    fetch("https://www.omdbapi.com/?apikey=" + API_KEY + "&plot=full&i=" + id)
      .then((r) => r.json())
      .then((dados) => {
        if (dados.Response === "True") {
          setFilme(dados);
        } else {
          setErro("Não foi possível carregar este filme.");
        }
        setCarregando(false);
      })
      .catch(() => {
        setErro("Erro de conexão. Verifique sua internet.");
        setCarregando(false);
      });
  }, [id]);

  if (carregando) {
    return <p className="mensagem">Carregando...</p>;
  }

  if (erro) {
    return (
      <main className="container">
        <Link className="link" to="/catalogo">← Voltar</Link>
        <p className="mensagem erro">{erro}</p>
      </main>
    );
  }

  return (
    <main className="container detalhes">
      <img src={filme.Poster} alt={filme.Title} />
      <div>
        <Link className="link" to="/catalogo">← Voltar</Link>
        <h1>{filme.Title} <small>({filme.Year})</small></h1>
        <p className="nota-grande">★ {filme.imdbRating} <small>{filme.imdbVotes} avaliações</small></p>
        <p><b>Gênero:</b> {filme.Genre}</p>
        <p><b>Duração:</b> {filme.Runtime}</p>
        <p><b>Classificação:</b> {filme.Rated}</p>
        <p><b>Diretor:</b> {filme.Director}</p>
        <p><b>Elenco:</b> {filme.Actors}</p>
        <p><b>Sinopse:</b> {filme.Plot}</p>
      </div>
    </main>
  );
}

export default Detalhes;