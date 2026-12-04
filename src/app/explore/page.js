
"use client";

import { useState, useEffect } from "react";
import "./page.css";
import Navbar from "../Navbar";

export default function Explore() {
  const [games, setGames] = useState([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Library states
  const [addingGameId, setAddingGameId] = useState(null);
  const [addedGames, setAddedGames] = useState([]);
  const [gameMessages, setGameMessages] = useState({});

  // Wishlist states
  const [addingWishlistGameId, setAddingWishlistGameId] = useState(null);
  const [wishlistedGames, setWishlistedGames] = useState([]);
  const [wishlistMessages, setWishlistMessages] = useState({});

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

  // Add game to Library
  async function handleAddToLibrary(game) {
    try {
      setAddingGameId(game.id);

      const response = await fetch("/api/library", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          rawg_id: game.id,
          name: game.name,
          background_image: game.background_image,
          released: game.released,
          rating: game.rating,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "Unable to add game.");
      }

      setAddedGames((previousGames) => [
        ...previousGames,
        game.id,
      ]);

      setGameMessages((previousMessages) => ({
        ...previousMessages,
        [game.id]: "Added to your library!",
      }));
    } catch (err) {
      setGameMessages((previousMessages) => ({
        ...previousMessages,
        [game.id]: err.message,
      }));
    } finally {
      setAddingGameId(null);
    }
  }

  // Add game to Wishlist
  async function handleAddToWishlist(game) {
    try {
      setAddingWishlistGameId(game.id);

      const response = await fetch("/api/wishlist", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          rawg_id: game.id,
          name: game.name,
          background_image: game.background_image,
          released: game.released,
          rating: game.rating,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "Unable to add game to wishlist.");
      }

      setWishlistedGames((previousGames) => [
        ...previousGames,
        game.id,
      ]);

      setWishlistMessages((previousMessages) => ({
        ...previousMessages,
        [game.id]: "Added to your wishlist!",
      }));
    } catch (err) {
      setWishlistMessages((previousMessages) => ({
        ...previousMessages,
        [game.id]: err.message,
      }));
    } finally {
      setAddingWishlistGameId(null);
    }
  }

  return (
    <main className="explore-page">
      <Navbar />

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
          <p className="game-message">
            No games found. Try another search.
          </p>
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
                <div className="game-no-image">
                  No image available
                </div>
              )}

              <div className="game-info">
                <h3>{game.name}</h3>
                <p>Released: {game.released || "Unknown"}</p>
                <p>Rating: {game.rating || "Not rated"}</p>

                <button
                  type="button"
                  className="add-library-button"
                  onClick={() => handleAddToLibrary(game)}
                  disabled={
                    addingGameId === game.id ||
                    addedGames.includes(game.id)
                  }
                >
                  {addingGameId === game.id
                    ? "Adding..."
                    : addedGames.includes(game.id)
                      ? "Added to Library"
                      : "Add to Library"}
                </button>

                {gameMessages[game.id] && (
                  <p className="library-message">
                    {gameMessages[game.id]}
                  </p>
                )}

                <button
                  type="button"
                  className="wishlist-button"
                  onClick={() => handleAddToWishlist(game)}
                  disabled={
                    addingWishlistGameId === game.id ||
                    wishlistedGames.includes(game.id)
                  }
                >
                  {addingWishlistGameId === game.id
                    ? "Adding..."
                    : wishlistedGames.includes(game.id)
                      ? "Added to Wishlist"
                      : "Add to Wishlist"}
                </button>

                {wishlistMessages[game.id] && (
                  <p className="library-message">
                    {wishlistMessages[game.id]}
                  </p>
                )}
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
