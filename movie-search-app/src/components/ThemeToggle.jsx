import { useContext } from "react";
import { AppContext, ACTIONS } from "../context/AppContext";

const ThemeToggle = () => {
  const { state, dispatch } = useContext(AppContext);
  const { theme } = state;

  const toggle = () => {
    const newTheme = theme === "light" ? "dark" : "light";
    dispatch({ type: ACTIONS.SET_THEME, payload: newTheme });
  };

  return (
    <button onClick={toggle}>
      {theme === "light" ? "Switch to Dark" : "Switch to Light"}
    </button>
  );
};

export default ThemeToggle;
