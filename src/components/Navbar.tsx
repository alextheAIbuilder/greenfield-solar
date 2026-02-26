"use client";
import { useState } from "react";

const links = ["Solutions", "About", "Projects", "Contact"];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  return (
    <nav className="bg-white shadow-sm sticky top-0 z-50">
      <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
        <a href="/" className="text-xl font-bold">
          <span className="text-green-600">Greenfield</span> <span className="text-yellow-500">Solar</span>
        </a>
        <div className="hidden md:flex gap-8 text-sm text-gray-600">
          {links.map((l) => (
            <a key={l} href="#" className="hover:text-green-600 transition">{l}</a>
          ))}
        </div>
        <a href="#" className="hidden md:inline-block bg-green-600 text-white text-sm font-semibold px-5 py-2 rounded-lg hover:bg-green-700 transition">Free Quote</a>
        <button className="md:hidden text-gray-700" onClick={() => setOpen(!open)}>
          {open ? "✕" : "☰"}
        </button>
      </div>
      {open && (
        <div className="md:hidden px-6 pb-4 space-y-3 text-gray-600">
          {links.map((l) => (
            <a key={l} href="#" className="block hover:text-green-600">{l}</a>
          ))}
          <a href="#" className="block bg-green-600 text-white text-center py-2 rounded-lg font-semibold">Free Quote</a>
        </div>
      )}
    </nav>
  );
}
