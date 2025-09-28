import { useContext } from "react";
import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
import Landing from "./pages/Landing";
import Home from "./pages/Home";
import MovieDetail from "./pages/MovieDetail";
import Favorites from "./pages/Favorites";
import ThemeToggle from "./components/ThemeToggle";

function App() {
  // on garde thème appliqué via body (comme avant)
  return (
    <Router>
      <nav className="navbar">
        <div className="navbar-inner">
          <Link to="/" className="logo">MyMovieApp</Link>
          <div className="nav-links">
            <Link to="/search">Search</Link>
            <Link to="/favorites">Favorites</Link>
          </div>
          <ThemeToggle />
        </div>
      </nav>

      <Routes>
        <Route path="/" element={<Landing />} />
        <Route path="/search" element={<Home />} />
        <Route path="/movie/:imdbID" element={<MovieDetail />} />
        <Route path="/favorites" element={<Favorites />} />
      </Routes>
    </Router>
  );
}

export default App;
