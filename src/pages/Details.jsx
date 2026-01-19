import { useParams, useNavigate } from "react-router-dom";
import { useMovie, useToggleFavourite } from "../hooks/useMovies";
import "../styles/Details.css";

function Details() {
    const { id } = useParams();
    const navigate = useNavigate(id);
    const { data, isLoading } = useMovie(id);
    const toggleFav = useToggleFavourite();

    if (isLoading) return <p>Loading...</p>

    return (
        <div className="details">
            <button onClick={() => navigate("/")}> Back </button>
            <h1>{data.title}</h1>
            <img src={data.posterUrl} alt={data.title} />

            <p>{data.description}</p>
            <p><strong>Genre: </strong> {data.genre}</p>
            <p><strong>Year: </strong> {data.releaseYear}</p>
            <p><strong>Director: </strong> {data.director}</p>
            <p><strong>Rating: </strong> {data.rating}</p>

            <button onClick={() => toggleFav.mutate({
                id: data.id,
                isFavorite: !data.isFavorite,
            })
        } >
            {data.isFavorite ? "Remove Favorite" : "Add Favorite"}
            </button>

        </div>
    );
}

export default Details;
