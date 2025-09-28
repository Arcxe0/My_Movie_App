import React, { useEffect, useContext } from "react";
import ReactDOM from "react-dom/client";
import App from "./App";
import { AppProvider, AppContext } from "./context/AppContext";
import "./index.css";

const ThemedApp = () => {
  const { state } = useContext(AppContext);

  useEffect(() => {
    document.body.classList.remove("theme-light", "theme-dark");
    document.body.classList.add(state.theme === "dark" ? "theme-dark" : "theme-light");
  }, [state.theme]);

  return <App />;
};

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <AppProvider>
      <ThemedApp />
    </AppProvider>
  </React.StrictMode>
);
