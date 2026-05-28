"use client";
import { useState } from "react";
import { createClient } from "@/utils/supabase/clients";
import { useRouter } from "next/navigation";
import Image from "next/image";

export default function AdminLogin() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [errorMsg, setErrorMsg] = useState("");
  const [loading, setLoading] = useState(false);
  const router = useRouter();
  const supabase = createClient();

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setErrorMsg("");

    const { error } = await supabase.auth.signInWithPassword({
      email,
      password,
    });

    if (error) {
      setErrorMsg("Akses Ditolak! Kredensial tidak valid.");
      setLoading(false);
    } else {
      router.push("/admin/dashboard");
    }
  };

  return (
    <div className="min-h-screen bg-[#050505] flex items-center justify-center p-6 relative overflow-hidden">
      {/* Background merah blur */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-[#ff2b2b] rounded-full blur-[150px] opacity-20"></div>

      <form
        onSubmit={handleLogin}
        className="bg-black/80 backdrop-blur-xl border border-[#ff2b2b]/30 p-10 rounded-3xl w-full max-w-md shadow-2xl relative z-10"
      >
        <div className="flex justify-center mb-8">
          <Image
            src="/assets/absurd-removebg-preview.png" // Pastikan nama file logomu sesuai
            alt="The Absurd Logo"
            width={100}
            height={100}
            className="drop-shadow-[0_0_15px_rgba(255,43,43,0.5)]"
          />
        </div>

        <h1 className="font-metal text-white text-3xl text-center mb-8 tracking-widest">
          ADMIN THE ABSURD
        </h1>

        {errorMsg && (
          <div className="bg-red-900/50 border border-red-500 text-red-200 p-3 rounded-lg text-center mb-6 text-sm">
            {errorMsg}
          </div>
        )}

        <div className="space-y-4 mb-8">
          <input
            type="email"
            placeholder="Email Admin"
            required
            className="w-full bg-white/5 border border-white/10 p-4 rounded-xl text-white focus:border-[#ff2b2b] outline-none transition-colors"
            onChange={(e) => setEmail(e.target.value)}
          />
          <input
            type="password"
            placeholder="Password"
            required
            className="w-full bg-white/5 border border-white/10 p-4 rounded-xl text-white focus:border-[#ff2b2b] outline-none transition-colors"
            onChange={(e) => setPassword(e.target.value)}
          />
        </div>

        <button
          type="submit"
          disabled={loading}
          className="w-full bg-gradient-to-r from-[#7b1113] to-[#ff2b2b] text-white font-bebas py-4 text-2xl tracking-widest rounded-xl hover:scale-105 transition-all disabled:opacity-50 disabled:hover:scale-100 shadow-[0_0_20px_rgba(255,43,43,0.4)]"
        >
          {loading ? "MEMASUKI SISTEM..." : "MASUK DISTORSI"}
        </button>
      </form>
    </div>
  );
}
