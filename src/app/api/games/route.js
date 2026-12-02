
import { NextResponse } from "next/server";

export async function GET(request) {
  try {
    const { searchParams } = new URL(request.url);
    const search = searchParams.get("search");

    const apiKey = process.env.RAWG_API_KEY;

    if (!apiKey) {
      return NextResponse.json(
        { error: "RAWG API key is missing." },
        { status: 500 }
      );
    }

    const rawgUrl = new URL("https://api.rawg.io/api/games");
    rawgUrl.searchParams.set("key", apiKey);
    rawgUrl.searchParams.set("page_size", "20");

    if (search) {
      rawgUrl.searchParams.set("search", search);
    }

    const response = await fetch(rawgUrl);

    if (!response.ok) {
      return NextResponse.json(
        { error: "Unable to retrieve games from RAWG." },
        { status: response.status }
      );
    }

    const data = await response.json();

    return NextResponse.json(data.results);
  } catch (error) {
    console.error("Game API error:", error);

    return NextResponse.json(
      { error: "Something went wrong while retrieving games." },
      { status: 500 }
    );
  }
}
