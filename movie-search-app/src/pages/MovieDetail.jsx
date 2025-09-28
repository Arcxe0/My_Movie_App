import { useEffect, useState, useContext } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { AppContext, ACTIONS } from "../context/AppContext";

const MovieDetail = () => {
  const { imdbID } = useParams();
  const navigate = useNavigate();
  const { state, dispatch } = useContext(AppContext);
  const { favorites } = state;

  const [movie, setMovie] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchMovie = async () => {
      setLoading(true);
      setError("");
      try {
        const apiKey = import.meta.env.VITE_OMDB_API_KEY;
        const url = `https://www.omdbapi.com/?apikey=${apiKey}&i=${imdbID}&plot=full`;
        const resp = await fetch(url);
        const data = await resp.json();

        if (data.Response === "True") {
          setMovie(data);
        } else {
          setError(data.Error || "Movie not found.");
        }
      } catch (err) {
        console.error(err);
        setError("Network error. Try again.");
      } finally {
        setLoading(false);
      }
    };

    fetchMovie();
  }, [imdbID]);

  if (loading) {
    return <p>Loading…</p>;
  }

  if (error) {
    return <p style={{ color: "red" }}>{error}</p>;
  }

  if (!movie) {
    return null;
  }

  const isFav = !!favorites[movie.imdbID];

  const toggleFav = () => {
    if (isFav) {
      dispatch({ type: ACTIONS.REMOVE_FAVORITE, payload: movie.imdbID });
    } else {
      dispatch({ type: ACTIONS.ADD_FAVORITE, payload: movie });
    }
  };

  return (
    <div>
      <button onClick={() => navigate(-1)}>← Back</button>
      <h1>
        {movie.Title} ({movie.Year})
      </h1>
      <img
        src={
          movie.Poster !== "N/A"
            ? movie.Poster
            : `https://via.placeholder.com/300x450?text=No+Image`
        }
        alt={movie.Title}
        style={{ maxWidth: "300px" }}
      /><br></br>
      <button onClick={toggleFav}>
        {isFav ? "Remove from Favorites" : "Add to Favorites"}
      </button>
      <p>
        <strong>Rating:</strong> {movie.imdbRating}
      </p>
      <p>
        <strong>Plot:</strong> {movie.Plot}
      </p>
      <p>
        <strong>Genre:</strong> {movie.Genre}
      </p>
      <p>
        <strong>Director:</strong> {movie.Director}
      </p>
      <p>
        <strong>Actors:</strong> {movie.Actors}
      </p>
      {/* You can add more fields if wanted */}
    </div>
  );
};

export default MovieDetail;
