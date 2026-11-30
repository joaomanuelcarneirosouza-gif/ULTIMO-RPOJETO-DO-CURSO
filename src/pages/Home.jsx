import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { API_KEY } from "../config/api";
import Banner from "../components/Banner";
import CardFilme from "../components/CardFilme";

// filmes que podem aparecer no banner (um deles é sorteado pelo math.floor)
const titulosBanner = [
  "Fight Club", "The Dark Knight", "Inception", "Interstellar",
];

// filmes que aparecem em "Recomendados"
const titulosRecomendados = [
  "Pulp Fiction", 
  "The Godfather", 
  "The Shawshank Redemption", 
  "Parasite",
  "Gladiator", 
  "Spider-man", 
  "Goodfellas", 
  "Joker",
];

function Home() {
  const [banner, setBanner] = useState(null);
  const [filmes, setFilmes] = useState([]);
  const [carregando, setCarregando] = useState(true);
  const [erro, setErro] = useState("");

  useEffect(() => {
    // sorteia um título da lista do banner
    const posicao = Math.floor(Math.random() * titulosBanner.length);
    const tituloSorteado = titulosBanner[posicao];

    // o primeiro pedido é o do banner, os outros são os recomendados
    const pedidoBanner = fetch("https://www.omdbapi.com/?apikey=" + API_KEY + "&t=" + tituloSorteado)
      .then((r) => r.json());

    const pedidos = titulosRecomendados.map((titulo) =>
      fetch("https://www.omdbapi.com/?apikey=" + API_KEY + "&t=" + titulo).then((r) => r.json())
    );

    Promise.all([pedidoBanner, ...pedidos])
      .then((resultado) => {
        const filmeBanner = resultado[0];
        const recomendados = resultado.slice(1).filter((filme) => filme.Response === "True");

        if (filmeBanner.Response === "True") {
          setBanner(filmeBanner);
        }
        if (recomendados.length === 0) {
          setErro("Não foi possível carregar os filmes. Tente novamente mais tarde.");
        }
        setFilmes(recomendados);
        setCarregando(false);
      })
      .catch(() => {
        setErro("Erro de conexão. Verifique sua internet.");
        setCarregando(false);
      });
  }, []);

  return (
    <div>
      {banner && <Banner filme={banner} />}

      <section className="container intro">
        <h2>Bem-vindo ao UltraFlix</h2>
        <p>Explore filmes, pesquise títulos e veja notas e detalhes.</p>
        <Link className="btn" to="/catalogo">Acessar catálogo</Link>
      </section>

      <section className="container">
        <h2>Recomendados</h2>

        {carregando && <p className="mensagem">Carregando...</p>}

        {erro && <p className="mensagem erro">{erro}</p>}

        {!carregando && !erro && (
          <div className="grid">
            {filmes.map((filme) => (
              <CardFilme key={filme.imdbID} filme={filme} />
            ))}
          </div>
        )}
      </section>
    </div>
  );
}

export default Home;