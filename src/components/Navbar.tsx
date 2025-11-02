"use client";
import Link from "next/link";
import { useEffect, useState } from "react";
import AuthService from "@/services/auth.service";
import { useRouter } from "next/navigation";

export default function Navbar() {
  const router = useRouter();
  const [user, setUser] = useState<any>(null);

  useEffect(() => {
    setUser(AuthService.getCurrentUser());
  }, []);

  function logOut() {
    AuthService.logout();
    setUser(null);
    router.push("/");
  }

  return (
    <header className="sticky top-0 z-50 bg-black/80 backdrop-blur-md border-b border-white/10">
      <nav className="max-w-6xl mx-auto px-6 py-3 flex items-center justify-between">
        <Link href="/" className="text-xl font-semibold tracking-tight text-white">
          Campus Connect
        </Link>

        <div className="hidden md:flex items-center gap-6 text-sm text-neutral-300">
          <Link href="/events">Events</Link>
          <Link href="/calendar">Calendar</Link>
          <Link href="/forum">Forum</Link>
          <Link href="/gallery">Gallery</Link>

          {user ? (
            <>
              <span className="text-white">{user.username}</span>
              <button onClick={logOut} className="text-red-400 hover:text-red-300">Logout</button>
            </>
          ) : (
            <Link href="/login">Login</Link>
          )}
        </div>

        <button className="md:hidden text-neutral-300">☰</button>
      </nav>
    </header>
  );
}