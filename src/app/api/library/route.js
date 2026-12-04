
import { NextResponse } from "next/server";
import pool from "@/lib/db";
import { cookies } from "next/headers";

async function checkLogin() {
  const cookieStore = await cookies();

  return cookieStore.get("gv_logged_in")?.value === "true";
}

// GET: Retrieve all saved games
export async function GET() {
  if (!(await checkLogin())) {
    return NextResponse.json(
      { error: "You must be logged in to access your library." },
      { status: 401 }
    );
  }
  try {
    const result = await pool.query(
      "SELECT * FROM library_games ORDER BY added_at DESC"
    );

    return NextResponse.json(result.rows);
  } catch (error) {
    console.error("Library retrieval error:", error);

    return NextResponse.json(
      { error: "Unable to retrieve your library." },
      { status: 500 }
    );
  }
}

// POST: Add a game to the library
export async function POST(request) {
  if (!(await checkLogin())) {
    return NextResponse.json(
      { error: "You must be logged in to access your library." },
      { status: 401 }
    );
  }
  try {
    const { rawg_id, name, background_image, released, rating } =
      await request.json();

    if (!rawg_id || !name) {
      return NextResponse.json(
        { error: "Game ID and name are required." },
        { status: 400 }
      );
    }

    const result = await pool.query(
      `INSERT INTO library_games
       (rawg_id, name, background_image, released, rating)
       VALUES ($1, $2, $3, $4, $5)
       RETURNING *`,
      [rawg_id, name, background_image, released || null, rating || null]
    );

    return NextResponse.json(
      {
        message: "Game added to your library!",
        game: result.rows[0],
      },
      { status: 201 }
    );
  } catch (error) {
    if (error.code === "23505") {
      return NextResponse.json(
        { error: "This game is already in your library." },
        { status: 409 }
      );
    }

    console.error("Library addition error:", error);

    return NextResponse.json(
      { error: "Unable to add this game." },
      { status: 500 }
    );
  }
}


export async function DELETE(request) {
  if (!(await checkLogin())) {
    return NextResponse.json(
      { error: "You must be logged in to access your library." },
      { status: 401 }
    );
  }
  try {
    const { id } = await request.json();

    if (!id) {
      return NextResponse.json(
        { error: "Game ID is required." },
        { status: 400 }
      );
    }

    const result = await pool.query(
      "DELETE FROM library_games WHERE id = $1 RETURNING *",
      [id]
    );

    if (result.rows.length === 0) {
      return NextResponse.json(
        { error: "Game not found in your library." },
        { status: 404 }
      );
    }

    return NextResponse.json({
      message: "Game removed from your library!",
    });
  } catch (error) {
    console.error("Library deletion error:", error);

    return NextResponse.json(
      { error: "Unable to remove game." },
      { status: 500 }
    );
  }
}
