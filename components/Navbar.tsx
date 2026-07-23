"use client";

import Link from "next/link";
import { Menu, X } from "lucide-react";
import { useEffect, useState } from "react";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40);
    };

    window.addEventListener("scroll", handleScroll);

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: "Home", href: "#home" },
    { name: "About", href: "#about" },
    { name: "Services", href: "#services" },
    { name: "Projects", href: "#projects" },
    { name: "Contact", href: "#contact" },
  ];

  return (
    <header
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
        scrolled
          ? "bg-white/90 backdrop-blur-lg shadow-lg"
          : "bg-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto h-20 flex items-center justify-between px-6 lg:px-8">

        {/* Logo */}
        <Link href="#home" className="flex flex-col flex-shrink-0">
          <span
            className={`text-3xl font-extrabold ${
              scrolled ? "text-blue-900" : "text-white"
            }`}
          >
            KPK
          </span>

          <span className="text-yellow-400 text-sm tracking-[4px] font-semibold">
            CONSTRUCTIONS
          </span>
        </Link>

        {/* Desktop Menu */}
        <nav className="hidden lg:flex flex-1 justify-center">
          <ul className="flex items-center gap-10">
            {navLinks.map((item) => (
              <li key={item.name}>
                <Link
                  href={item.href}
                  className={`font-semibold transition duration-300 hover:text-yellow-400 ${
                    scrolled ? "text-slate-800" : "text-white"
                  }`}
                >
                  {item.name}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        {/* Desktop Button */}
        <div className="hidden lg:block flex-shrink-0">
          <Link
            href="#contact"
            className="bg-yellow-400 text-black px-7 py-3 rounded-xl font-bold hover:bg-yellow-300 transition-all duration-300 hover:-translate-y-1"
          >
            Get a Quote
          </Link>
        </div>

        {/* Mobile Menu Button */}
        <button
          className={`lg:hidden ${
            scrolled ? "text-slate-900" : "text-white"
          }`}
          onClick={() => setMobileOpen(!mobileOpen)}
        >
          {mobileOpen ? <X size={30} /> : <Menu size={30} />}
        </button>
      </div>

      {/* Mobile Menu */}
      {mobileOpen && (
        <div className="lg:hidden bg-white shadow-lg">
          <div className="flex flex-col py-4">
            {navLinks.map((item) => (
              <Link
                key={item.name}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="px-8 py-4 text-slate-700 hover:bg-slate-100"
              >
                {item.name}
              </Link>
            ))}

            <div className="px-8 pt-4">
              <Link
                href="#contact"
                onClick={() => setMobileOpen(false)}
                className="block text-center bg-blue-900 text-white py-3 rounded-xl hover:bg-blue-800 transition"
              >
                Get a Quote
              </Link>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}