import React, { createContext, useReducer, useEffect } from "react";

const initialState = {
  favorites: {},  // map of imdbID → movie object
  theme: "light",
  filters: {
    year: "",
    type: "",
  },
};

const AppContext = createContext({
  state: initialState,
  dispatch: () => {},
});

const ACTIONS = {
  ADD_FAVORITE: "ADD_FAVORITE",
  REMOVE_FAVORITE: "REMOVE_FAVORITE",
  SET_THEME: "SET_THEME",
  SET_FILTERS: "SET_FILTERS",
};

function appReducer(state, action) {
  switch (action.type) {
    case ACTIONS.ADD_FAVORITE: {
      const movie = action.payload;
      const newFav = { ...state.favorites, [movie.imdbID]: movie };
      return { ...state, favorites: newFav };
    }
    case ACTIONS.REMOVE_FAVORITE: {
      const imdbID = action.payload;
      const newFav = { ...state.favorites };
      delete newFav[imdbID];
      return { ...state, favorites: newFav };
    }
    case ACTIONS.SET_THEME: {
      return { ...state, theme: action.payload };
    }
    case ACTIONS.SET_FILTERS: {
      return { ...state, filters: { ...state.filters, ...action.payload } };
    }
    default:
      return state;
  }
}

const AppProvider = ({ children }) => {
  const [state, dispatch] = useReducer(appReducer, initialState, (init) => {
    // initializer from localStorage
    try {
      const stored = localStorage.getItem("appState");
      if (stored) {
        const parsed = JSON.parse(stored);
        return { ...init, ...parsed };
      }
    } catch (err) {
      console.error("Error reading stored state:", err);
    }
    return init;
  });

  useEffect(() => {
    const toStore = {
      favorites: state.favorites,
      theme: state.theme,
      filters: state.filters,
    };
    localStorage.setItem("appState", JSON.stringify(toStore));
  }, [state.favorites, state.theme, state.filters]);

  return (
    <AppContext.Provider value={{ state, dispatch, ACTIONS }}>
      {children}
    </AppContext.Provider>
  );
};

export { AppContext, AppProvider, ACTIONS };
