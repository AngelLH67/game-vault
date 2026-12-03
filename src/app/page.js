
import Link from "next/link";
import "./page.css";
import LogoutButton from "./logoutButton";

export default function Home() {
  return (
    <main className="home-page">
      <nav className="navbar">
        <Link href="/" className="logo">
          GameVault
        </Link>

        <div className="nav-links">
          <Link href="/">Home</Link>
          <Link href="/explore">Explore Games</Link>
          <Link href="/library">My Library</Link>
          <Link href="/wishlist">Wishlist</Link>
          <LogoutButton />
        </div>
      </nav>

      <section className="hero">

        <p className="hero-description">
          Discover new games, keep track of your favorites, and
          build your own personal gaming collection.
        </p>

        <Link href="/explore" className="explore-button">
          Explore Games
        </Link>
      </section>

      <section className="features">
        <div className="feature-card">
          <h2>Discover</h2>
          <p>Explore games and find your next favorite adventure.</p>
        </div>

        <div className="feature-card">
          <h2>Organize</h2>
          <p>Keep all your games organized in one personal library.</p>
        </div>

        <div className="feature-card">
          <h2>Save</h2>
          <p>Add games to your wishlist so you never forget them.</p>
        </div>
      </section>
    </main>
  );
}
