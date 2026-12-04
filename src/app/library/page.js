
"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import "./page.css";
import Navbar from "../Navbar";
import { useRouter } from "next/navigation";

export default function Library() {
  const [games, setGames] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [removingGameId, setRemovingGameId] = useState(null);
  const [updatingGameId, setUpdatingGameId] = useState(null);
  const [checkingLogin, setCheckingLogin] = useState(true);
  const router = useRouter();

  useEffect(() => {
    async function checkLogin() {
      try {
        const response = await fetch("/api/auth-status");
        const data = await response.json();

        if (!data.isLoggedIn) {
          router.push("/login");
        } else {
          setCheckingLogin(false);
        }
      } catch (error) {
        router.push("/login");
      }
    }

    checkLogin();
  }, [router]);

  useEffect(() => {
    if (checkingLogin) return;

    async function fetchLibrary() {
      try {
        const response = await fetch("/api/library");
        const data = await response.json();

        if (!response.ok) {
          throw new Error(data.error || "Unable to load library.");
        }

        setGames(data);
      } catch (error) {
        setError(error.message);
      } finally {
        setLoading(false);
      }
    }

    fetchLibrary();
  }, [checkingLogin]);

  // Update a game's status
  async function handleUpdateStatus(id, status) {
    try {
      setUpdatingGameId(id);
      setError("");

      const response = await fetch("/api/library", {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ id, status }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "Unable to update game status.");
      }

      setGames((previousGames) =>
        previousGames.map((game) =>
          game.id === id ? { ...game, status: data.game.status } : game
        )
      );
    } catch (error) {
      setError(error.message);
    } finally {
      setUpdatingGameId(null);
    }
  }

  // Remove a game from the library
  async function handleRemoveGame(id) {
    try {
      setRemovingGameId(id);
      setError("");

      const response = await fetch("/api/library", {
        method: "DELETE",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ id }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "Unable to remove game.");
      }

      setGames((previousGames) =>
        previousGames.filter((game) => game.id !== id)
      );
    } catch (error) {
      setError(error.message);
    } finally {
      setRemovingGameId(null);
    }
  }

  if (checkingLogin) {
    return <p>Checking login...</p>;
  }

  return (
    <main className="library-page">
      <Navbar />

      <section className="library-content">
        <h1>My Library</h1>
        <p>Your personal collection of saved games.</p>

        {loading && <p>Loading your games...</p>}

        {error && <p className="library-error">{error}</p>}

        {!loading && !error && games.length === 0 && (
          <div className="empty-library">
            <h2>Your library is empty</h2>
            <p>Explore games and add some to your collection!</p>
            <Link href="/explore" className="explore-button">
              Explore Games
            </Link>
          </div>
        )}

        <div className="library-grid">
          {games.map((game) => (
            <div className="library-card" key={game.id}>
              {game.background_image && (
                <img
                  src={game.background_image}
                  alt={game.name}
                />
              )}

              <div className="library-card-info">
                <h2>{game.name}</h2>

                <p>
                  Release Date:{" "}
                  {game.released
                    ? new Date(game.released).toISOString().split("T")[0]
                    : "Unknown"}
                </p>

                <p>Rating: {game.rating ?? "Not rated"}</p>

                <label htmlFor={`status-${game.id}`}>
                  Play Status:
                </label>

                <select
                  id={`status-${game.id}`}
                  value={game.status || "Backlog"}
                  onChange={(event) =>
                    handleUpdateStatus(game.id, event.target.value)
                  }
                  disabled={updatingGameId === game.id}
                >
                  <option value="Backlog">Backlog</option>
                  <option value="Playing">Playing</option>
                  <option value="Completed">Completed</option>
                </select>

                {updatingGameId === game.id && (
                  <p>Updating status...</p>
                )}

                <button
                  className="remove-library-button"
                  onClick={() => handleRemoveGame(game.id)}
                  disabled={removingGameId === game.id}
                >
                  {removingGameId === game.id
                    ? "Removing..."
                    : "Remove from Library"}
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}
