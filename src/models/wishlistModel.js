
import pool from "@/lib/db";

// Get all wishlist games
export async function getAllWishlistGames() {
  const result = await pool.query(
    "SELECT * FROM wishlist_games ORDER BY added_at DESC"
  );

  return result.rows;
}

// Add a game to the wishlist
export async function addWishlistGame(game) {
  const { rawg_id, name, background_image, released, rating } = game;

  const result = await pool.query(
    `INSERT INTO wishlist_games
      (rawg_id, name, background_image, released, rating)
     VALUES ($1, $2, $3, $4, $5)
     RETURNING *`,
    [rawg_id, name, background_image, released, rating]
  );

  return result.rows[0];
}

// Remove a game from the wishlist
export async function removeWishlistGame(id) {
  const result = await pool.query(
    "DELETE FROM wishlist_games WHERE id = $1 RETURNING *",
    [id]
  );

  return result.rows[0];
}
