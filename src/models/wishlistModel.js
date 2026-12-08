
import pool from "@/lib/db";

// Get all wishlist games belonging to a specific user
export async function getAllWishlistGames(userId) {
    const result = await pool.query(
        `SELECT * FROM wishlist_games
         WHERE user_id = $1
         ORDER BY added_at DESC`,
        [userId]
    );

    return result.rows;
}

// Add a game to a specific user's wishlist
export async function addWishlistGame(game, userId) {
    const { rawg_id, name, background_image, released, rating } = game;

    const result = await pool.query(
        `INSERT INTO wishlist_games
         (rawg_id, name, background_image, released, rating, user_id)
         VALUES ($1, $2, $3, $4, $5, $6)
         RETURNING *`,
        [rawg_id, name, background_image, released, rating, userId]
    );

    return result.rows[0];
}

// Remove a game only if it belongs to the user
export async function removeWishlistGame(id, userId) {
    const result = await pool.query(
        `DELETE FROM wishlist_games
         WHERE id = $1 AND user_id = $2
         RETURNING *`,
        [id, userId]
    );

    return result.rows[0];
}
