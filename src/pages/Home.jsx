import {useMovies} from "../hooks/useMovies";
import MovieCard from "../components/MovieCard";
import "../styles/Home.css";

function Home() {
    const {data, isLoading, error } = useMovies();

    if (isLoading) return <p>Loading...</p>;
    if (error) return <p>Error loading movies</p>;

    return (
        <div className="home">
            {data.map((movie) => (
                <MovieCard key={movie.id} movie={movie} />
            ))}
        </div>
    );
}

export default Home;