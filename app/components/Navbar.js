"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();

  const navItems = [
    { name: "Beranda", href: "/" },
    { name: "Tentang", href: "/tentang" },
    { name: "Publikasi", href: "/berita" },
    { name: "Pengurus", href: "/pengurus" },
    { name: "Proker", href: "/proker" },
    { name: "Kontak", href: "/kontak" },
  ];

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
        scrolled ? "bg-[#0a3a67] shadow-lg py-2" : "bg-[#0a3a67] py-4"
      }`}
    >
      <nav className="max-w-7xl mx-auto flex justify-between items-center px-6">
        {/* === Logo & Nama === */}
        <Link href="/" className="flex items-center gap-3 no-underline">
          <img
            src="/hima-logo.png"
            alt="Logo HIMA UNSIA"
            className={`transition-all duration-300 ${
              scrolled ? "w-10 h-10" : "w-12 h-12"
            }`}
          />
          <div className="font-bold leading-tight">
            <h1 className="text-lg sm:text-xl text-white tracking-wide">
              HIMA INFORMATIKA
            </h1>
            <p className="text-xs sm:text-sm text-[#f6c000] font-semibold">
              UNIVERSITAS SIBER ASIA
            </p>
          </div>
        </Link>

        {/* === Tombol Menu Mobile === */}
        <button
          onClick={() => setOpen(!open)}
          className="md:hidden text-3xl text-[#f6c000] hover:text-white transition"
          aria-label="Toggle menu"
        >
          ☰
        </button>

        {/* === Menu Navigasi === */}
        <ul
          className={`absolute md:static left-0 w-full md:w-auto bg-[#0a3a67] md:bg-transparent 
            transition-all duration-300 ease-in-out flex flex-col md:flex-row md:items-center md:gap-6 
            list-none m-0 p-0 
            ${open ? "top-16 opacity-100" : "top-[-400px] md:top-auto opacity-100"}`}
        >
          {navItems.map((item) => {
            const isActive = pathname === item.href;
            return (
              <li
                key={item.href}
                className="text-center md:text-left md:py-0 py-3"
                style={{ listStyle: "none" }}
              >
                <Link
                  href={item.href}
                  onClick={() => setOpen(false)}
                  className="no-underline text-base font-semibold transition-colors duration-300"
                  style={{
                    color: isActive ? "#f6c000" : "#ffffff",
                  }}
                  onMouseEnter={(e) => (e.target.style.color = "#f6c000")}
                  onMouseLeave={(e) =>
                    (e.target.style.color = isActive ? "#f6c000" : "#ffffff")
                  }
                >
                  {item.name}
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>
    </header>
  );
}
