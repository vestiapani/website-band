import Image from "next/image";
import { Star } from "lucide-react";

export default function Hero() {
  return (
    <header className="min-h-screen flex flex-col items-center justify-center text-center relative overflow-hidden bg-[#050505]">
      {/* Background Glow Effect */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-[#7b1113]/40 via-black to-black opacity-80 z-0"></div>

      <div className="relative z-10 container flex flex-col items-center px-4 mt-16 animate-fade-in-up">
        <Image
          src="/assets/The Absurd PNG Putih.png"
          alt="Logo Band"
          width={300}
          height={300}
          className="mb-6 drop-shadow-[0_0_25px_rgba(255,43,43,0.4)] hover:scale-105 transition-transform duration-700"
          priority
        />
        <h1 className="font-metal tracking-[0.1em] md:tracking-[0.2em] text-4xl sm:text-5xl md:text-7xl mb-4 text-white drop-shadow-lg max-w-full overflow-hidden whitespace-nowrap">
          THE ABSURD
        </h1>

        <div className="flex items-center justify-center w-full max-w-md my-6 opacity-80">
          <div className="divider-line"></div>
          <Star
            className="text-[#ff2b2b] mx-6 w-8 h-8 drop-shadow-[0_0_10px_rgba(255,43,43,0.8)]"
            fill="currentColor"
          />
          <div className="divider-line"></div>
        </div>

        <p className="font-bebas tracking-[0.3em] text-2xl text-gray-400 uppercase">
          Band Paling Absurd
        </p>
        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row mt-4 gap-4 items-center">
          <a
            href="#portfolio"
            className="px-10 py-4 bg-[#ff2b2b] text-white font-bebas tracking-widest text-xl rounded-full hover:bg-white hover:text-black transition-colors shadow-[0_0_15px_rgba(255,43,43,0.5)]"
          >
            LIHAT PANGGUNG
          </a>
          {/* Tombol EPK */}
          <a
            href="/assets/EPK_TheAbsurd.pdf"
            download
            className="px-10 py-4 border border-white/20 text-gray-300 font-bebas tracking-widest text-xl rounded-full hover:border-[#ff2b2b] hover:text-[#ff2b2b] bg-white/5 backdrop-blur-sm transition-all"
          >
            UNDUH EPK
          </a>
        </div>
      </div>
    </header>
  );
}
