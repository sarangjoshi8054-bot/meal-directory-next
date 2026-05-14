import { MealProvider } from "../context/MealContext";
import SearchBar from "../components/SearchBar";
import MealList from "../components/MealList";
import StatsBar from "../components/StatsBar";
import MealDetail from "../components/MealDetail";

export default function Home() {
  return (
    <MealProvider>
      <div className="app-layout">
        {/* Left sidebar */}
        <div className="sidebar">
          <h1 className="sidebar-title">Meal Directory</h1>
          <SearchBar />
          <MealList />
        </div>

        {/* Right panel */}
        <div className="main">
          <StatsBar />
          <MealDetail />
        </div>
      </div>
    </MealProvider>
  );
}
