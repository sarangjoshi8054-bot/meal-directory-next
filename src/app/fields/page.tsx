import Link from "next/link";

interface Meal {
  idMeal: string;
  strMeal: string;
  strCategory: string;
}

async function getMeals() {
  const res = await fetch(`${process.env.NEXT_PUBLIC_BASE_URL}/api/fields`, {
    cache: "no-store",
  });
  const data = await res.json();
  return data.meals;
}

export default async function FieldsPage() {
  const meals = await getMeals();

  return (
    <div className="app-layout">
      <aside className="sidebar">
        <h1 className="sidebar-title">Meal Directory</h1>

        <ul className="meal-list">
          {meals.map((meal: Meal) => (
            <li key={meal.idMeal} className="meal-list-item">
              <Link
                href={`/fields/${meal.idMeal}`}
                style={{
                  textDecoration: "none",
                  color: "inherit",
                  display: "block",
                  width: "100%",
                }}
              >
                <span className="meal-list-name">{meal.strMeal}</span>

                <span className="meal-list-category">{meal.strCategory}</span>
              </Link>
            </li>
          ))}
        </ul>
      </aside>

      <main className="main-content">
        <h2>Select a meal</h2>
      </main>
    </div>
  );
}
