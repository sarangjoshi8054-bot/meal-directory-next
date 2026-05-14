import Image from "next/image";
import Link from "next/link";

interface Meal {
  idMeal: string;
  strMeal: string;
  strCategory: string;
  strArea: string;
  strInstructions: string;
  strMealThumb: string;
  strTags: string | null;
  strYoutube: string | null;
  strSource: string | null;
}

async function getMeal(id: string) {
  const res = await fetch(
    `https://www.themealdb.com/api/json/v1/1/lookup.php?i=${id}`,
    { cache: "no-store" },
  );
  const data = await res.json();
  return data.meals[0];
}

export default async function FieldDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const meal: Meal = await getMeal(id);
  const tags: string[] = meal.strTags ? meal.strTags.split(",") : [];

  return (
    <div className="detail-panel">
      <Link href="/fields" className="back-link">
        Back to all meals
      </Link>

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
