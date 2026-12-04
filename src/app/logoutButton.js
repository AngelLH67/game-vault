
"use client";

export default function LogoutButton({ onLogout }) {
  async function handleLogout() {
    try {
      const response = await fetch("/api/logout", {
        method: "POST",
      });

      if (response.ok) {
        onLogout();
      }
    } catch (error) {
      console.error("Logout error:", error);
    }
  }

  return (
    <button onClick={handleLogout} className="logout-button">
      Logout
    </button>
  );
}
