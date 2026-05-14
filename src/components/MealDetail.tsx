"use client";

import Image from "next/image";
import useFetch from "../hooks/useFetch";
import { useMealContext } from "../context/MealContext";

const API_URL = "https://www.themealdb.com/api/json/v1/1/search.php?s=";

function MealDetail() {
  const { loading, error } = useFetch(API_URL);
  const { selectedMeal } = useMealContext();

  if (loading) {
    return (
      <div className="detail-empty">
        <p>Loading meals...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="detail-empty">
        <p className="error">{error}</p>
      </div>
    );
  }

  if (!selectedMeal) {
    return (
      <div className="detail-empty">
        <p>Select a meal from the list to see its details.</p>
      </div>
    );
  }

  const meal = selectedMeal;
  const tags: string[] = meal.strTags ? meal.strTags.split(",") : [];

  return (
    <div className="detail-panel">
      <div className="detail-header">
        {meal.strMealThumb && (
          <Image
            src={meal.strMealThumb}
            alt={meal.strMeal}
            width={160}
            height={120}
            className="detail-img"
          />
        )}
        <div className="detail-header-info">
          <h2 className="detail-name">{meal.strMeal}</h2>
          <div className="detail-tags-row">
            {tags.map((tag: string) => (
              <span key={tag} className="tag">
                {tag.trim()}
              </span>
            ))}
          </div>
        </div>
      </div>

      <div className="detail-fields">
        <div className="detail-row">
          <span className="detail-label">Category</span>
          <span className="detail-value">{meal.strCategory || "—"}</span>
        </div>
        <div className="detail-row">
          <span className="detail-label">Origin</span>
          <span className="detail-value">{meal.strArea || "—"}</span>
        </div>
        <div className="detail-row">
          <span className="detail-label">Source</span>
          <span className="detail-value">
            {meal.strSource ? (
              <a href={meal.strSource} target="_blank" rel="noreferrer">
                View original recipe
              </a>
            ) : (
              "—"
            )}
          </span>
        </div>
        <div className="detail-row">
          <span className="detail-label">YouTube</span>
          <span className="detail-value">
            {meal.strYoutube ? (
              <a href={meal.strYoutube} target="_blank" rel="noreferrer">
                Watch on YouTube
              </a>
            ) : (
              "—"
            )}
          </span>
        </div>
      </div>

      <div className="detail-section">
        <h3 className="detail-section-title">Instructions</h3>
        <p className="detail-instructions">{meal.strInstructions}</p>
      </div>
    </div>
  );
}

export default MealDetail;
