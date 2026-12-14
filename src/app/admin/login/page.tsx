"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import LogoMark from "@/components/Logo";

export default function AdminLoginPage() {
  const router = useRouter();
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      const res = await fetch("/api/admin/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ password }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(data.error || "Login হয়নি, আবার চেষ্টা করুন");
      router.push("/admin");
      router.refresh();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Login হয়নি, আবার চেষ্টা করুন");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="animate-pop pt-10">
      <form onSubmit={onSubmit} className="mx-auto max-w-md rounded-3xl border border-line bg-white p-7 md:p-9">
        <div className="text-center">
          <span className="flex justify-center">
            <LogoMark className="h-20 w-20" />
          </span>
          <h1 className="mt-4 text-[26px] font-bold tracking-tight text-ink">Print Admin</h1>
          <p className="mt-1 text-muted">আসসালামু আলাইকুম! Password দিয়ে ঢুকুন।</p>
        </div>
        <div className="mt-7">
          <label className="label" htmlFor="password">Admin password</label>
          <input
            id="password"
            type="password"
            required
            autoComplete="current-password"
            className="input text-center text-lg"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="••••••••"
          />
        </div>
        {error && (
          <p className="mt-4 rounded-2xl bg-red-50 px-4 py-3.5 font-semibold text-red-600">{error}</p>
        )}
        <button type="submit" disabled={loading} className="btn-primary mt-5 w-full py-4 text-[16px]">
          {loading ? "Login হচ্ছে…" : "Login করুন"}
        </button>
      </form>
    </div>
  );
}
