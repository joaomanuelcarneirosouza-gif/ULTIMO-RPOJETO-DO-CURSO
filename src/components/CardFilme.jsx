import { Link } from "react-router-dom";

function CardFilme({ filme }) {
  return (
    <Link to={"/filme/" + filme.imdbID} className="card">
      <img src={filme.Poster} alt={filme.Title} />
      <div className="card-info">
        <h3>{filme.Title}</h3>
        <p>
          {filme.Year}
          {filme.imdbRating && <span className="nota"> ★ {filme.imdbRating}</span>}
        </p>
      </div>
    </Link>
  );
}

export default CardFilme;