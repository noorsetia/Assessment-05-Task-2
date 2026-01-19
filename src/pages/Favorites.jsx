import { useMovies } from "../hooks/useMovies";
import MovieCard from "../components/MovieCard";
import "../styles/Favorites.css";

function Favorites() {
    const {data, isLoading} = useMovies();

    if (isLoading) return <p>Loading...</p>;

    const favorites = data.filter((movie) => movie.isFavorite);

    return (
        <div className="favorites">
            <h2>{favorites.length} movies in your favourites</h2>

            {favorites.length === 0 && <p>No favorites yet</p>}

            {favorites.map((movie) => (
                <MovieCard key={movie.id} movie={movie} />
            ))}
        </div>
    );
}

export default Favorites;
