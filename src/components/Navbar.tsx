"use client";
import { useState, useEffect } from "react";
import Image from "next/image";
import { usePathname } from "next/navigation";
import Link from "next/link";
import { Menu, X } from "lucide-react";

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileOpen, setIsMobileOpen] = useState(false);

  // 1. Panggil hook usePathname untuk mendeteksi URL saat ini
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // 2. Logika Utama: Jika URL mengandung "/admin", jangan tampilkan Navbar (return null)
  if (pathname.startsWith("/admin")) {
    return null;
  }

  const navLinks = [
    { name: "Portofolio", href: "#portfolio" },
    { name: "Tentang", href: "#about" },
    { name: "Galeri", href: "#gallery" },
    { name: "Kontak", href: "#contact" },
  ];

  return (
    <nav
      className={`fixed w-full z-50 transition-all duration-500 uppercase border-b ${
        isScrolled
          ? "bg-black/70 backdrop-blur-md py-3 border-white/10 shadow-[0_4px_30px_rgba(0,0,0,0.5)]"
          : "bg-gradient-to-b from-black/90 to-transparent py-5 border-transparent"
      }`}
    >
      <div className="container mx-auto px-6 flex justify-between items-center">
        <Link href="#page-top" className="group">
          <Image
            src="/assets/absurd-removebg-preview.png"
            alt="The Absurd Logo"
            width={70}
            height={70}
            className="w-auto h-[45px] md:h-[60px] transition-transform duration-300 group-hover:scale-110 drop-shadow-[0_0_8px_rgba(255,43,43,0.5)]"
          />
        </Link>

        {/* Desktop Menu */}
        <div className="hidden md:flex gap-8">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              href={link.href}
              className="font-metal tracking-wider text-gray-300 hover:text-[#ff2b2b] transition-all duration-300 text-lg relative after:content-[''] after:absolute after:-bottom-1 after:left-0 after:w-0 after:h-[2px] after:bg-[#ff2b2b] hover:after:w-full after:transition-all after:duration-300 hover:drop-shadow-[0_0_8px_rgba(255,43,43,0.8)]"
            >
              {link.name}
            </Link>
          ))}
        </div>

        {/* Mobile Toggle */}
        <button
          className="md:hidden text-gray-300 hover:text-[#ff2b2b] transition-colors"
          onClick={() => setIsMobileOpen(!isMobileOpen)}
        >
          {isMobileOpen ? <X size={30} /> : <Menu size={30} />}
        </button>
      </div>

      {/* Mobile Menu */}
      <div
        className={`md:hidden absolute w-full bg-black/95 backdrop-blur-xl border-b border-white/10 transition-all duration-300 overflow-hidden ${
          isMobileOpen ? "max-h-80 py-4 opacity-100" : "max-h-0 py-0 opacity-0"
        }`}
      >
        <div className="flex flex-col items-center gap-4">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              href={link.href}
              className="font-metal text-2xl tracking-widest text-gray-300 hover:text-[#ff2b2b] transition-colors"
              onClick={() => setIsMobileOpen(false)}
            >
              {link.name}
            </Link>
          ))}
        </div>
      </div>
    </nav>
  );
}
