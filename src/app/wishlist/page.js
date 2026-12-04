
"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import "./page.css";
import Navbar from "../Navbar";

export default function Wishlist() {
  const [games, setGames] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [removingGameId, setRemovingGameId] = useState(null);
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

    async function fetchWishlist() {
      try {
        const response = await fetch("/api/wishlist");
        const data = await response.json();

        if (!response.ok) {
          throw new Error(data.error || "Unable to load wishlist.");
        }

        setGames(data);
      } catch (error) {
        setError(error.message);
      } finally {
        setLoading(false);
      }
    }

    fetchWishlist();
  }, [checkingLogin]);

  async function handleRemoveGame(id) {
    try {
      setRemovingGameId(id);
      setError("");

      const response = await fetch("/api/wishlist", {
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
    <main className="wishlist-page">
      <Navbar />

      <section className="wishlist-content">
        <h1>My Wishlist</h1>
        <p>Games you want to play in the future.</p>

        {loading && <p>Loading your wishlist...</p>}

        {error && <p className="wishlist-error">{error}</p>}

        {!loading && !error && games.length === 0 && (
          <div className="empty-wishlist">
            <h2>Your wishlist is empty</h2>
            <p>Explore games and save some for later!</p>

            <Link href="/explore" className="explore-button">
              Explore Games
            </Link>
          </div>
        )}

        <div className="wishlist-grid">
          {games.map((game) => (
            <div className="wishlist-card" key={game.id}>
              {game.background_image ? (
                <img
                  src={game.background_image}
                  alt={`${game.name} cover`}
                />
              ) : (
                <div className="wishlist-no-image">
                  No image available
                </div>
              )}

              <div className="wishlist-card-info">
                <h2>{game.name}</h2>

                <p>
                  Release Date:{" "}
                  {game.released
                    ? new Date(game.released).toISOString().split("T")[0]
                    : "Unknown"}
                </p>

                <p>Rating: {game.rating ?? "Not rated"}</p>

                <button
                  className="remove-wishlist-button"
                  onClick={() => handleRemoveGame(game.id)}
                  disabled={removingGameId === game.id}
                >
                  {removingGameId === game.id
                    ? "Removing..."
                    : "Remove from Wishlist"}
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}
