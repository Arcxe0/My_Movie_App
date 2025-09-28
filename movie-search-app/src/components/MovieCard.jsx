import { useContext } from "react";
import { AppContext, ACTIONS } from "../context/AppContext";
import { useNavigate } from "react-router-dom";

const MovieCard = ({ movie }) => {
  const { state, dispatch } = useContext(AppContext);
  const { favorites } = state;
  const isFav = !!favorites[movie.imdbID];
  const navigate = useNavigate();

  const handleClick = () => {
    navigate(`/movie/${movie.imdbID}`);
  };

  const toggleFav = (e) => {
    e.stopPropagation(); // prevent navigating when clicking the star button
    if (isFav) {
      dispatch({ type: ACTIONS.REMOVE_FAVORITE, payload: movie.imdbID });
    } else {
      dispatch({ type: ACTIONS.ADD_FAVORITE, payload: movie });
    }
  };

  return (
    <div
      onClick={handleClick}
      className="card"
      style={{
        cursor: "pointer",
        position: "relative",
        padding: "0.5rem",
      }}
    >
      <button
        onClick={toggleFav}
        style={{
          position: "absolute",
          top: "0.5rem",
          right: "0.5rem",
          background: "transparent",
          border: "none",
          fontSize: "1.2rem",
          color: isFav ? "gold" : "gray",
        }}
        title={isFav ? "Remove from favorites" : "Add to favorites"}
      >
        ★
      </button>
      <img
        src={
          movie.Poster !== "N/A"
            ? movie.Poster
            : `https://via.placeholder.com/180x275?text=No+Image`
        }
        alt={movie.Title}
        style={{ width: "100%", height: "auto" }}
      />
      <h3 style={{ margin: "0.5rem 0 0.25rem 0" }}>{movie.Title}</h3>
      <p style={{ margin: 0 }}>{movie.Year}</p>
    </div>
  );
};

export default MovieCard;
