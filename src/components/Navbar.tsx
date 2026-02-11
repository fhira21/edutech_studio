"use client";

import Link from "next/link";
import { useState } from "react";

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="fixed top-0 left-0 w-full z-50 backdrop-blur bg-white/80 border-b">
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">

        {/* Logo */}
        <Link
          href="#hero"
          className="font-bold text-lg text-slate-900"
        >
          EduTech Studio
        </Link>

        {/* Desktop Menu */}
        <nav className="hidden md:flex items-center gap-8 text-sm font-medium text-slate-700">
          <a href="#hero" className="hover:text-primary transition">
            Home
          </a>
          <a href="#services" className="hover:text-primary transition">
            Services
          </a>
          <a href="#projects" className="hover:text-primary transition">
            Projects
          </a>
          <a href="#testimonials" className="hover:text-primary transition">
            Reviews
          </a>
          <a href="#about" className="hover:text-primary transition">
            About
          </a>

          <Link
            href="/order"
            className="ml-4 px-5 py-2 bg-primary text-white rounded-xl font-semibold hover:opacity-90 transition"
          >
            Order
          </Link>
        </nav>

        {/* Mobile Button */}
        <button
          onClick={() => setOpen(!open)}
          className="md:hidden text-slate-800 text-xl"
        >
          ☰
        </button>
      </div>

      {/* Mobile Menu */}
      {open && (
        <div className="md:hidden bg-white border-t px-6 py-4 space-y-4 text-sm text-slate-700">
          <a
            href="#hero"
            onClick={() => setOpen(false)}
            className="block"
          >
            Home
          </a>
          <a
            href="#services"
            onClick={() => setOpen(false)}
            className="block"
          >
            Services
          </a>
          <a
            href="#projects"
            onClick={() => setOpen(false)}
            className="block"
          >
            Projects
          </a>
          <a
            href="#testimonials"
            onClick={() => setOpen(false)}
            className="block"
          >
            Reviews
          </a>
          <a
            href="#about"
            onClick={() => setOpen(false)}
            className="block"
          >
            About
          </a>
        
          <a
            href="/order"
            onClick={() => setOpen(false)}
            className="block text-center px-5 py-3 bg-primary text-white rounded-xl font-semibold"
          >
            Order
          </a>
        </div>
      )}
    </header>
  );
}
