import { NextResponse } from "next/server";

export async function GET() {
  const res = await fetch(
    "https://www.themealdb.com/api/json/v1/1/search.php?s=",
    { cache: "no-store" },
  );

  if (!res.ok) {
    return NextResponse.json(
      { error: "Failed to fetch meals" },
      { status: 500 },
    );
  }

  const data = await res.json();

  return NextResponse.json(data);
}
