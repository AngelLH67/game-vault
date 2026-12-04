
"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import LogoutButton from "./logoutButton";

export default function Navbar() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [loading, setLoading] = useState(true);
  const router = useRouter();

  useEffect(() => {
    async function checkLoginStatus() {
      try {
        const response = await fetch("/api/auth-status");
        const data = await response.json();

        setIsLoggedIn(data.isLoggedIn);
      } catch (error) {
        console.error("Login status error:", error);
        setIsLoggedIn(false);
      } finally {
        setLoading(false);
      }
    }

    checkLoginStatus();
  }, []);

  return (
    <nav className="navbar">
      <Link href="/" className="logo">
        GameVault
      </Link>

      <div className="nav-links">
        <Link href="/">Home</Link>
        <Link href="/explore">Explore Games</Link>
        <Link href="/library">My Library</Link>
        <Link href="/wishlist">Wishlist</Link>

        {!loading && (
          isLoggedIn ? (
            <LogoutButton
              onLogout={() => {
                setIsLoggedIn(false);
                router.push("/login");
              }}
            />
          ) : (
            <Link href="/login">Login</Link>
          )
        )}
      </div>
    </nav>
  );
}
