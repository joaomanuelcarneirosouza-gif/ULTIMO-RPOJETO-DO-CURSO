import { Link } from "react-router-dom";

function Banner({ filme }) {
  const fundo = "linear-gradient(90deg, black 35%, transparent), url(" + filme.Poster + ")";

  return (
    <section className="banner" style={{ backgroundImage: fundo }}>
      <div className="banner-texto">
        <span className="tag">Em destaque</span>
        <h1>{filme.Title}</h1>
        <p>{filme.Plot}</p>
        <Link className="btn" to={"/filme/" + filme.imdbID}>Ver detalhes</Link>
      </div>
    </section>
  );
}

export default Banner;