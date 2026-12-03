
"use client";

import { useState } from "react";
import Link from "next/link";
import "./page.css";
import { useRouter } from "next/navigation";

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  async function handleLogin(event) {
    event.preventDefault();

    setMessage("");
    setError("");
    setLoading(true);

    try {
      const response = await fetch("/api/login", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          email,
          password,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        setError(data.error || "Unable to log in.");
        return;
      }

      router.push("/library");

    } catch (error) {
      setError("Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="login-page">
      <nav className="navbar">
        <Link href="/" className="logo">
          GameVault
        </Link>

        <div className="nav-links">
          <Link href="/">Home</Link>
          <Link href="/explore">Explore Games</Link>
          <Link href="/signup">Sign Up</Link>
        </div>
      </nav>

      <section className="login-container">
        <div className="login-card">
          <h1>Welcome Back</h1>

          <p className="login-subtitle">
            Log in to access your GameVault account.
          </p>

          <form onSubmit={handleLogin}>
            <label htmlFor="email">Email</label>

            <input
              id="email"
              type="email"
              placeholder="Enter your email"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              required
            />

            <label htmlFor="password">Password</label>

            <input
              id="password"
              type="password"
              placeholder="Enter your password"
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              required
            />

            {error && <p className="login-error">{error}</p>}
            {message && <p className="login-success">{message}</p>}

            <button type="submit" disabled={loading}>
              {loading ? "Logging In..." : "Log In"}
            </button>
          </form>

          <p className="signup-link">
            Don't have an account? <Link href="/signup">Sign up</Link>
          </p>
        </div>
      </section>
    </main>
  );
}
