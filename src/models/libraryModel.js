
import pool from "@/lib/db";

// Get all games in the library
export async function getAllLibraryGames() {
    const result = await pool.query(
        "SELECT * FROM library_games ORDER BY added_at DESC"
    );

    return result.rows;
}

// Add a game to the library
export async function addLibraryGame(game) {
    const { rawg_id, name, background_image, released, rating } = game;

    const result = await pool.query(
        `INSERT INTO library_games
      (rawg_id, name, background_image, released, rating)
     VALUES ($1, $2, $3, $4, $5)
     RETURNING *`,
        [rawg_id, name, background_image, released, rating]
    );

    return result.rows[0];
}

// Update a game's play status
export async function updateLibraryGameStatus(id, status) {
    const result = await pool.query(
        `UPDATE library_games
     SET status = $1
     WHERE id = $2
     RETURNING *`,
        [status, id]
    );

    return result.rows[0];
}

// Remove a game from the library
export async function removeLibraryGame(id) {
    const result = await pool.query(
        "DELETE FROM library_games WHERE id = $1 RETURNING *",
        [id]
    );

    return result.rows[0];
}
