import { Link } from "react-router-dom";
import { useContext } from "react";
import { AppContext } from "../context/AppContext";

const Landing = () => {
  const { state } = useContext(AppContext);
  // Tu peux choisir un film mis en avant, ou un fond dynamique
  const heroPoster =
    "https://image.tmdb.org/t/p/original/your-hero-image-path.jpg"; // ou une URL de film que tu aimes
  const heroTitle = "Bienvenue sur MyMovieApp";
  const heroSubtitle = "Trouvez vos films préférés, ajoutez-les aux favoris, explorez…";

  return (
    <div className="landing-container">
      <div
        className="landing-hero"
        style={{
          backgroundImage: `url(${heroPoster})`,
        }}
      >
        <div className="landing-overlay">
          <h1 className="landing-title">{heroTitle}</h1>
          <p className="landing-subtitle">{heroSubtitle}</p>
          <Link to="/search" className="landing-button">
            Explorer les films
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Landing;
