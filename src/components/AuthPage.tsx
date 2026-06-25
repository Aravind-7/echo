import { useState } from "react";
import { useAuth } from "../context/AuthContext";

type Mode = "login" | "signup";

export default function AuthPage() {
  const { login, signup } = useAuth();
  const [mode, setMode] = useState<Mode>("login");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const switchMode = (m: Mode) => {
    setMode(m);
    setError("");
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    if (mode === "login") {
      if (!login(email, password)) setError("Invalid email or password.");
    } else {
      if (!name.trim()) return setError("Name is required.");
      if (password.length < 6) return setError("Password must be at least 6 characters.");
      if (!signup(name.trim(), email, password))
        setError("An account with this email already exists.");
    }
  };

  return (
    <div className="flex h-screen flex-col items-center justify-center bg-[#121212]">
      <div className="mb-8 text-center">
        <h1 className="text-5xl font-extrabold text-brand">Echo</h1>
        <p className="mt-2 text-sm text-white/40">Your music, your world.</p>
      </div>

      <div className="w-full max-w-sm rounded-2xl bg-[#1f1f1f] p-8 shadow-2xl">
        <h2 className="mb-6 text-xl font-bold text-white">
          {mode === "login" ? "Sign in to Echo" : "Create your account"}
        </h2>

        <form onSubmit={handleSubmit} className="space-y-4">
          {mode === "signup" && (
            <label className="block">
              <span className="mb-1 block text-xs font-medium text-white/50">Name</span>
              <input
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Your name"
                className="w-full rounded-lg bg-white/10 px-4 py-2.5 text-sm text-white outline-none placeholder:text-white/30 focus:bg-white/15 focus:ring-1 focus:ring-brand"
              />
            </label>
          )}

          <label className="block">
            <span className="mb-1 block text-xs font-medium text-white/50">Email</span>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@example.com"
              required
              className="w-full rounded-lg bg-white/10 px-4 py-2.5 text-sm text-white outline-none placeholder:text-white/30 focus:bg-white/15 focus:ring-1 focus:ring-brand"
            />
          </label>

          <label className="block">
            <span className="mb-1 block text-xs font-medium text-white/50">Password</span>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              required
              className="w-full rounded-lg bg-white/10 px-4 py-2.5 text-sm text-white outline-none placeholder:text-white/30 focus:bg-white/15 focus:ring-1 focus:ring-brand"
            />
          </label>

          {error && <p className="text-xs text-red-400">{error}</p>}

          <button
            type="submit"
            className="mt-2 w-full rounded-full bg-brand py-2.5 text-sm font-bold text-black transition hover:brightness-110 active:brightness-90"
          >
            {mode === "login" ? "Log In" : "Sign Up"}
          </button>
        </form>

        <p className="mt-6 text-center text-xs text-white/40">
          {mode === "login" ? "Don't have an account?" : "Already have an account?"}{" "}
          <button
            onClick={() => switchMode(mode === "login" ? "signup" : "login")}
            className="text-white underline hover:text-brand"
          >
            {mode === "login" ? "Sign up" : "Log in"}
          </button>
        </p>
      </div>
    </div>
  );
}
