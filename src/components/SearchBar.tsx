"use client";

import useFetch from "../hooks/useFetch";
import { useMealContext } from "../context/MealContext";

const API_URL = "https://www.themealdb.com/api/json/v1/1/search.php?s=";

function SearchBar() {
  const { loading } = useFetch(API_URL);
  const { query, setQuery } = useMealContext();

  return (
    <div className="search-wrapper">
      <input
        type="text"
        className="search-input"
        placeholder={loading ? "Loading..." : "Search meals..."}
        value={query}
        onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
          setQuery(e.target.value)
        }
        disabled={loading}
      />
    </div>
  );
}

export default SearchBar;
