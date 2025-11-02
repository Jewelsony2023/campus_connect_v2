"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import AuthService from "../services/auth.service";

export default function Register() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [msg, setMsg] = useState("");

  async function handleSubmit(e) {
    e.preventDefault();
    try {
      await AuthService.register(username, email, password);
      router.push("/login");
    } catch (err) {
      setMsg(err.response?.data?.message || "Registration failed");
    }
  }

  return (
    <main className="min-h-screen bg-gradient-to-br from-neutral-50 via-neutral-100 to-neutral-200 text-neutral-900 px-6 py-20">
      <div className="max-w-md mx-auto">
        <h1 className="text-2xl font-semibold mb-4">Register</h1>
        {msg && <p className="text-red-600 mb-2">{msg}</p>}
        <form onSubmit={handleSubmit} className="space-y-4">
          <input required placeholder="Username" value={username} onChange={(e) => setUsername(e.target.value)} className="w-full rounded bg-white/80 px-4 py-2" />
          <input type="email" required placeholder="Email" value={email} onChange={(e) => setEmail(e.target.value)} className="w-full rounded bg-white/80 px-4 py-2" />
          <input type="password" required placeholder="Password" value={password} onChange={(e) => setPassword(e.target.value)} className="w-full rounded bg-white/80 px-4 py-2" />
          <button className="px-4 py-2 rounded bg-indigo-600 text-white">Register</button>
        </form>
      </div>
    </main>
  );
}