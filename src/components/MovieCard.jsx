import { useNavigate } from "react-router-dom";
import { useToggleFavourite } from "../hooks/useMovies";
import "../styles/MovieCard.css";

function MovieCard({ movie }) {
    const navigate = useNavigate();
    const toggleFav = useToggleFavourite();

    return(
        <div className="movie-card">
            <img src={movie.posterUrl}
            alt={movie.title}
            onClick={() => navigate(`/movie/${movie.id}`)}
            />

            <h3>{movie.title}</h3>
            <p>{movie.genre} . {movie.releaseYear} </p>
            <p>{movie.rating} </p>

            <button onClick={() => toggleFav.mutate({
                id: movie.id,
                isFavorite: !movie.isFavorite,
            })
        } >
            {movie.isFavorite ? "Remove Favorite" : "Add Favorite"}
            </button>
        </div>
    );
}

export default MovieCard;