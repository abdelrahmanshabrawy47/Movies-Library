
import { useParams, Link } from "react-router-dom";
import Movies from "../data/Movies";
// import "../Styles/MovieDetails.css";
import '../styles/MovieDetails.css'

function MovieDetails() {
    const { id } = useParams();

    const movie = Movies.find((item) => item.id === Number(id));

    if (!movie) {
        return (
            <div className="movie-not-found">
                <h2>Movie Not Found!</h2>
                <Link to="/movies">Back to Movies</Link>
            </div>
        );
    }

    return (
        <section className="movie-details-page">

            <div className="details-image">
                <img src={movie.image} alt={movie.title} />
            </div>

            <div className="details-content">
                <span className="details-genre">{movie.genre}</span>

                <h1>{movie.title}</h1>

                <div className="details-meta">
                    <span>📅 {movie.year}</span>
                    <span>⭐ {movie.rating}</span>
                </div>

                <h3>Overview</h3>
                <p>{movie.description}</p>

                <Link to="/movies" className="back-btn">
                    ← Back to Movies
                </Link>
            </div>

        </section>
    );
}

export default MovieDetails;
