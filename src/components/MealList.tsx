"use client";

import useFetch from "../hooks/useFetch";
import { useMealContext } from "../context/MealContext";
import { Meal } from "../hooks/useFetch";

const API_URL = "https://www.themealdb.com/api/json/v1/1/search.php?s=";

function MealList() {
  const { data, loading, error } = useFetch(API_URL);

  const { query, setSelectedMeal } = useMealContext();

  if (loading) {
    return <p className="sidebar-status">Loading meals...</p>;
  }

  if (error) {
    return <p className="sidebar-status error">{error}</p>;
  }

  if (!data || !data.meals) {
    return <p className="sidebar-status error">No data found.</p>;
  }

  const filtered: Meal[] = data.meals.filter((meal: Meal) => {
    const q = query.toLowerCase();

    return (
      (meal.strMeal || "").toLowerCase().includes(q) ||
      (meal.strCategory || "").toLowerCase().includes(q) ||
      (meal.strArea || "").toLowerCase().includes(q)
    );
  });

  if (filtered.length === 0) {
    return <p className="sidebar-status">No meals match your search.</p>;
  }

  return (
    <ul className="meal-list">
      {filtered.map((meal: Meal) => (
        <li
          key={meal.idMeal}
          className="meal-list-item"
          onClick={() => setSelectedMeal(meal)}
        >
          <span className="meal-list-name">{meal.strMeal}</span>

          <span className="meal-list-category">{meal.strCategory}</span>
        </li>
      ))}
    </ul>
  );
}

export default MealList;
