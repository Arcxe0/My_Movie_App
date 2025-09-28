import { useContext } from "react";
import { AppContext } from "../context/AppContext";
import MovieList from "../components/MovieList";

const Favorites = () => {
  const { state } = useContext(AppContext);
  const favoritesArray = Object.values(state.favorites);

  return (
    <div>
      <h1>Your Favorites</h1>
      {favoritesArray.length === 0 ? (
        <p>You have no favorites yet.</p>
      ) : (
        <MovieList movies={favoritesArray} />
      )}
    </div>
  );
};

export default Favorites;
