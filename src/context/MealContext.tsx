"use client";

import { createContext, useContext, useState } from "react";
import { Meal } from "../hooks/useFetch";

interface MealContextType {
  selectedMeal: Meal | null;
  setSelectedMeal: (meal: Meal | null) => void;
  query: string;
  setQuery: (query: string) => void;
}

const MealContext = createContext<MealContextType | null>(null);

function MealProvider({ children }: { children: React.ReactNode }) {
  const [selectedMeal, setSelectedMeal] = useState<Meal | null>(null);
  const [query, setQuery] = useState<string>("");

  return (
    <MealContext.Provider
      value={{ selectedMeal, setSelectedMeal, query, setQuery }}
    >
      {children}
    </MealContext.Provider>
  );
}

function useMealContext(): MealContextType {
  const context = useContext(MealContext);
  if (!context) {
    throw new Error("useMealContext must be used inside MealProvider");
  }
  return context;
}

export { MealProvider, useMealContext };
