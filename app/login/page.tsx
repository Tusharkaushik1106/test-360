"use client";
import { useRouter } from "next/navigation";
import { useState } from "react";

export default function LoginPage() {
  const router = useRouter();
  const [username, setUsername] = useState("");

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const user = { username };
    localStorage.setItem("m360_user", JSON.stringify(user));
    router.push("/profile");
  };

  return (
    <div className="max-w-sm">
      <h1 className="text-2xl font-semibold mb-4">Login</h1>
      <form onSubmit={onSubmit} className="space-y-3">
        <input
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          placeholder="Username"
          className="w-full border rounded px-3 py-2"
          required
        />
        <button type="submit" className="w-full px-4 py-2 rounded bg-black text-white dark:bg-white dark:text-black">
          Sign In (Dummy)
        </button>
      </form>
      <p className="mt-3 text-xs text-black/60 dark:text-white/60">No real authentication is performed.</p>
    </div>
  );
}


