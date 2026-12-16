"use client";

import { useState } from "react";
import { buildWhatsAppUrl } from "@/data/listings";

export function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        <a href="#" className="flex items-center gap-2.5">
          <span className="h-9 w-9 rounded-xl bg-slate-900 text-white flex items-center justify-center font-extrabold text-sm">
            TM
          </span>
          <span className="text-lg font-extrabold tracking-tight text-slate-900">
            Terra<span className="text-sky-600">Motor</span>
          </span>
        </a>

        <nav className="hidden md:flex items-center gap-7 text-sm font-semibold text-slate-600">
          <a href="#catalogo" className="hover:text-slate-900 transition">
            Catálogo
          </a>
          <a href="#como-funciona" className="hover:text-slate-900 transition">
            Cómo funciona
          </a>
          <a href="#contacto" className="hover:text-slate-900 transition">
            Contacto
          </a>
        </nav>

        <div className="hidden md:flex items-center gap-3">
          <a
            href={buildWhatsAppUrl()}
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-sm font-semibold px-4 py-2.5 transition shadow-sm"
          >
            WhatsApp Directo
          </a>
        </div>

        <button
          type="button"
          onClick={() => setMenuOpen((prev) => !prev)}
          aria-label="Abrir menú"
          aria-expanded={menuOpen}
          className="md:hidden p-2 rounded-lg border border-slate-200 text-slate-700 hover:bg-slate-100 cursor-pointer"
        >
          {menuOpen ? "✕" : "☰"}
        </button>
      </div>

      {menuOpen && (
        <div className="md:hidden border-t border-slate-200 bg-white px-4 py-4 space-y-3">
          <a
            href="#catalogo"
            onClick={() => setMenuOpen(false)}
            className="block text-sm font-semibold text-slate-700 py-1.5"
          >
            Catálogo
          </a>
          <a
            href="#como-funciona"
            onClick={() => setMenuOpen(false)}
            className="block text-sm font-semibold text-slate-700 py-1.5"
          >
            Cómo funciona
          </a>
          <a
            href="#contacto"
            onClick={() => setMenuOpen(false)}
            className="block text-sm font-semibold text-slate-700 py-1.5"
          >
            Contacto
          </a>
          <a
            href={buildWhatsAppUrl()}
            target="_blank"
            rel="noopener noreferrer"
            className="block w-full text-center rounded-xl bg-emerald-600 text-white text-sm font-semibold py-2.5"
          >
            WhatsApp Directo
          </a>
        </div>
      )}
    </header>
  );
}
