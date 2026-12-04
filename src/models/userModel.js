
import pool from "@/lib/db";

// Find a user by email
export async function findUserByEmail(email) {
  const result = await pool.query(
    "SELECT id FROM users WHERE email = $1",
    [email]
  );

  return result.rows[0];
}

// Create a new user
export async function createUser(username, email, password) {
  const result = await pool.query(
    `INSERT INTO users (username, email, password)
     VALUES ($1, $2, $3)
     RETURNING id, username, email, created_at`,
    [username, email, password]
  );

  return result.rows[0];
}

// Find a user by email for login
export async function findUserForLogin(email) {
  const result = await pool.query(
    "SELECT id, username, email, password FROM users WHERE email = $1",
    [email]
  );

  return result.rows[0];
}
