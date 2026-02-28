"use client";

import { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";
import { motion } from "framer-motion";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={`fixed w-full z-50 transition-all duration-500 ${
        scrolled
          ? "backdrop-blur-xl bg-[#0b1220]/80 border-b border-white/10 py-3"
          : "bg-transparent py-6"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-12 flex items-center justify-between">

        {/* Logo */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="flex items-center gap-3 cursor-pointer group"
        >
          <div className="w-11 h-11 rounded-xl bg-gradient-to-r from-cyan-500 to-teal-500 flex items-center justify-center text-white font-bold text-lg shadow-lg group-hover:scale-110 transition">
            K
          </div>

          <div className="leading-tight">
            <h1 className="font-bold text-lg tracking-wide group-hover:text-teal-400 transition">
              KRISHNA
            </h1>
            <p className="text-xs text-gray-400 tracking-widest">
              TECHNO CORE SOLUTIONS
            </p>
          </div>
        </motion.div>

        {/* Desktop Menu */}
        <nav className="hidden md:flex items-center gap-10 text-sm font-medium text-gray-300">

          {["Services", "Products", "Leadership", "Contact"].map((item) => (
            <a
              key={item}
              href="#"
              className="relative hover:text-white transition group"
            >
              {item}
              <span className="absolute left-0 -bottom-1 w-0 h-[2px] bg-teal-400 transition-all duration-300 group-hover:w-full"></span>
            </a>
          ))}

        </nav>

        {/* CTA */}
        <div className="hidden md:block">
          <button className="btn-gradient px-6 py-3 rounded-xl font-semibold hover:scale-105 transition">
            Let’s Talk
          </button>
        </div>

        {/* Mobile Toggle */}
        <button
          onClick={() => setOpen(!open)}
          className="md:hidden text-white"
        >
          {open ? <X size={26} /> : <Menu size={26} />}
        </button>

      </div>

      {/* Mobile Menu */}
      {open && (
        <div className="md:hidden bg-[#0b1220] border-t border-white/10 px-6 py-8 space-y-6 text-gray-300">
          {["Services", "Products", "Leadership", "Contact"].map((item) => (
            <a
              key={item}
              href="#"
              className="block hover:text-teal-400 transition"
            >
              {item}
            </a>
          ))}

          <button className="btn-gradient px-6 py-3 rounded-xl font-semibold w-full mt-4">
            Let’s Talk
          </button>
        </div>
      )}
    </header>
  );
}