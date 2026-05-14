"use client";

import useFetch from "../hooks/useFetch";
import { useMealContext } from "../context/MealContext";
import { Meal } from "../hooks/useFetch";

const API_URL = "https://www.themealdb.com/api/json/v1/1/search.php?s=";

function StatsBar() {
  const { data, loading } = useFetch(API_URL);
  const { query, selectedMeal } = useMealContext();

  if (loading || !data || !data.meals) return null;

  const allMeals: Meal[] = data.meals;

  const filtered: Meal[] = allMeals.filter((meal: Meal) => {
    const q = query.toLowerCase();
    return (
      (meal.strMeal || "").toLowerCase().includes(q) ||
      (meal.strCategory || "").toLowerCase().includes(q) ||
      (meal.strArea || "").toLowerCase().includes(q)
    );
  });

  return (
    <div className="stats-bar">
      <div className="stats-bar-left">
        <span className="stats-count">
          {filtered.length} of {allMeals.length} meals
        </span>
        {query && <span className="stats-query">for "{query}"</span>}
      </div>

      <div className="stats-bar-right">
        {selectedMeal ? (
          <span className="stats-selected">
            Viewing: {selectedMeal.strMeal}
          </span>
        ) : (
          <span className="stats-hint">No meal selected</span>
        )}
      </div>
    </div>
  );
}

export default StatsBar;
