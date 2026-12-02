
"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import "./page.css";

export default function Explore() {
  const [games, setGames] = useState([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  async function loadGames(searchTerm = "") {
    try {
      setLoading(true);
      setError("");

      const response = await fetch(
        `/api/games?search=${encodeURIComponent(searchTerm)}`
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "Unable to load games.");
      }

      setGames(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadGames();
  }, []);

  function handleSearch(event) {
    event.preventDefault();
    loadGames(search);
  }

  return (
    <main className="explore-page">
      <nav className="navbar">
        <Link href="/" className="logo">
          GameVault
        </Link>

        <div className="nav-links">
          <Link href="/">Home</Link>
          <Link href="/explore">Explore Games</Link>
          <Link href="/library">My Library</Link>
          <Link href="/wishlist">Wishlist</Link>
          <Link href="/login">Login</Link>
        </div>
      </nav>

      <section className="explore-header">
        <p className="explore-label">DISCOVER YOUR NEXT GAME</p>
        <h1>Explore Games</h1>
        <p>
          Browse games, discover new adventures, and find something
          worth adding to your collection.
        </p>
      </section>

      <section className="game-section">
        <h2>Discover Games</h2>

        <form className="game-search" onSubmit={handleSearch}>
          <input
            type="text"
            placeholder="Search for a game..."
            value={search}
            onChange={(event) => setSearch(event.target.value)}
          />

          <button type="submit">Search</button>
        </form>

        {loading && <p className="game-message">Loading games...</p>}

        {error && <p className="game-error">{error}</p>}

        {!loading && !error && games.length === 0 && (
          <p className="game-message">No games found. Try another search.</p>
        )}

        <div className="game-grid">
          {games.map((game) => (
            <div className="game-card" key={game.id}>
              {game.background_image ? (
                <img
                  src={game.background_image}
                  alt={`${game.name} cover`}
                />
              ) : (
                <div className="game-no-image">No image available</div>
              )}

              <div className="game-info">
                <h3>{game.name}</h3>
                <p>Released: {game.released || "Unknown"}</p>
                <p>Rating: {game.rating || "Not rated"}</p>
              </div>
            </div>
          ))}
        </div>

        <p className="rawg-credit">
          Game information and images provided by{" "}
          <a href="https://rawg.io" target="_blank" rel="noreferrer">
            RAWG
          </a>
        </p>
      </section>
    </main>
  );
}
