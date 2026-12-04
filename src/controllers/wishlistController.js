
import { NextResponse } from "next/server";
import { cookies } from "next/headers";

import {
  getAllWishlistGames,
  addWishlistGame,
  removeWishlistGame,
} from "@/models/wishlistModel";

async function checkLogin() {
  const cookieStore = await cookies();
  return cookieStore.get("gv_logged_in")?.value === "true";
}

// GET: Retrieve all wishlist games
export async function getWishlist() {
  if (!(await checkLogin())) {
    return NextResponse.json(
      { error: "You must be logged in to access your wishlist." },
      { status: 401 }
    );
  }

  try {
    const games = await getAllWishlistGames();
    return NextResponse.json(games);
  } catch (error) {
    console.error("Wishlist GET error:", error);
    return NextResponse.json(
      { error: "Unable to retrieve wishlist games." },
      { status: 500 }
    );
  }
}

// POST: Add a game to the wishlist
export async function createWishlistGame(request) {
  if (!(await checkLogin())) {
    return NextResponse.json(
      { error: "You must be logged in to access your wishlist." },
      { status: 401 }
    );
  }

  try {
    const game = await request.json();

    if (!game.rawg_id || !game.name) {
      return NextResponse.json(
        { error: "Game ID and name are required." },
        { status: 400 }
      );
    }

    const newGame = await addWishlistGame(game);

    return NextResponse.json(
      {
        message: "Game added to wishlist successfully!",
        game: newGame,
      },
      { status: 201 }
    );
  } catch (error) {
    if (error.code === "23505") {
      return NextResponse.json(
        { error: "This game is already in your wishlist." },
        { status: 409 }
      );
    }

    console.error("Wishlist POST error:", error);
    return NextResponse.json(
      { error: "Unable to add game to wishlist." },
      { status: 500 }
    );
  }
}

// DELETE: Remove a game from the wishlist
export async function deleteWishlistGame(request) {
  if (!(await checkLogin())) {
    return NextResponse.json(
      { error: "You must be logged in to access your wishlist." },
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

    const deletedGame = await removeWishlistGame(id);

    if (!deletedGame) {
      return NextResponse.json(
        { error: "Game not found in wishlist." },
        { status: 404 }
      );
    }

    return NextResponse.json({
      message: "Game removed from wishlist successfully!",
    });
  } catch (error) {
    console.error("Wishlist DELETE error:", error);
    return NextResponse.json(
      { error: "Unable to remove game from wishlist." },
      { status: 500 }
    );
  }
}
