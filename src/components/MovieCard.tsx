import type { IMovie } from "../lib/types/IMovie";
import "../css/MovieCard.css"
import { useMovieContext } from "../contexts/MovieContext";

function MovieCard(movie: IMovie) {
    const {isFavorite, addToFavorites, removeFromFavorites} = useMovieContext();
    const favourite = isFavorite(movie.id);

    function onFavoriteClick(e: React.MouseEvent): void {
        e.preventDefault();
        if (favourite) removeFromFavorites(movie.id)
        else addToFavorites(movie);
    }

    return (
        <div className="movieCard">
            <div className="moviePoster">
                <img src={`https://image.tmdb.org/t/p/w500${movie.poster_path}`} alt={movie.title} />
                <div className="movieOverlay">
                <button className={`favoriteBtn ${favourite ? "active": ""}`} onClick={onFavoriteClick}>
                    ♥
                </button>
            </div>
            </div>
            <div className="movieInfo">
                <h3>{movie.title}</h3>
                <p>{movie.release_date?.split("-")[0]}</p>
            </div>
        </div>
    )
}

export default MovieCard;