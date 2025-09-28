import { useContext, useState, useEffect } from "react";
import { AppContext, ACTIONS } from "../context/AppContext";

const FilterBar = () => {
  const { state, dispatch } = useContext(AppContext);
  const { filters } = state;

  const [yearInput, setYearInput] = useState(filters.year);
  const [typeInput, setTypeInput] = useState(filters.type);

  // If filters in global change (e.g. persisted), reflect them locally
  useEffect(() => {
    setYearInput(filters.year);
    setTypeInput(filters.type);
  }, [filters]);

  const applyFilters = () => {
    dispatch({
      type: ACTIONS.SET_FILTERS,
      payload: { year: yearInput, type: typeInput },
    });
  };

  const resetFilters = () => {
    setYearInput("");
    setTypeInput("");
    dispatch({ type: ACTIONS.SET_FILTERS, payload: { year: "", type: "" } });
  };

  return (
    <div style={{ margin: "1rem 0" }}>
      <input
        type="text"
        placeholder="Year (e.g. 2022)"
        value={yearInput}
        onChange={(e) => setYearInput(e.target.value)}
        style={{ marginRight: "0.5rem" }}
      />

      <select
        value={typeInput}
        onChange={(e) => setTypeInput(e.target.value)}
        style={{ marginRight: "0.5rem" }}
      >
        <option value="">All</option>
        <option value="movie">Movie</option>
        <option value="series">Series</option>
      </select>

      <button onClick={applyFilters} style={{ marginRight: "0.5rem" }}>
        Apply Filters
      </button>
      <button onClick={resetFilters}>Reset</button>
    </div>
  );
};

export default FilterBar;
