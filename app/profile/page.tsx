"use client";
import { useEffect, useState } from "react";

type User = { username: string } | null;

export default function ProfilePage() {
  const [user, setUser] = useState<User>(null);

  useEffect(() => {
    try {
      const raw = localStorage.getItem("m360_user");
      if (raw) setUser(JSON.parse(raw));
    } catch {}
  }, []);

  const logout = () => {
    localStorage.removeItem("m360_user");
    setUser(null);
  };

  if (!user) {
    return (
      <div className="space-y-3">
        <h1 className="text-2xl font-semibold">Profile</h1>
        <p className="text-sm">You are not logged in.</p>
        <a className="inline-block px-4 py-2 rounded border" href="/login">Go to Login</a>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <h1 className="text-2xl font-semibold">Profile</h1>
      <div className="border rounded p-4">
        <p className="text-sm"><span className="font-medium">Username:</span> {user.username}</p>
      </div>
      <button onClick={logout} className="px-4 py-2 rounded border">Logout</button>
    </div>
  );
}


