"use client";

import { useMemo, useState } from "react";
import { buildWhatsAppUrl, LISTINGS, type Listing, type ListingCategory } from "@/data/listings";
import { ListingIllustration } from "./ListingIllustration";
import { ListingModal } from "./ListingModal";

type CategoryFilter = "todos" | ListingCategory;
type SortOrder = "destacados" | "precio-asc" | "precio-desc";

export function MarketplaceExperience() {
  const [category, setCategory] = useState<CategoryFilter>("todos");
  const [query, setQuery] = useState("");
  const [maxPrice, setMaxPrice] = useState<string>("all");
  const [sortOrder, setSortOrder] = useState<SortOrder>("destacados");
  const [selectedListing, setSelectedListing] = useState<Listing | null>(null);

  const filteredListings = useMemo(() => {
    const q = query.trim().toLowerCase();
    const limit = maxPrice === "all" ? Infinity : Number(maxPrice);

    const results = LISTINGS.filter((item) => {
      if (category !== "todos" && item.category !== category) return false;
      if (item.price > limit) return false;
      if (
        q &&
        !item.title.toLowerCase().includes(q) &&
        !item.location.toLowerCase().includes(q) &&
        !item.description.toLowerCase().includes(q)
      ) {
        return false;
      }
      return true;
    });

    if (sortOrder === "precio-asc") {
      return [...results].sort((a, b) => a.price - b.price);
    }
    if (sortOrder === "precio-desc") {
      return [...results].sort((a, b) => b.price - a.price);
    }
    return results;
  }, [category, query, maxPrice, sortOrder]);

  function handleHeroSubmit(e: React.FormEvent) {
    e.preventDefault();
    const el = document.getElementById("catalogo");
    el?.scrollIntoView({ behavior: "smooth" });
  }

  return (
    <>
      {/* HERO SECTION (Zillow + Kavak inspired) */}
      <section className="relative bg-gradient-to-br from-slate-900 via-slate-900 to-sky-950 text-white overflow-hidden">
        <div
          className="absolute inset-0 opacity-15 pointer-events-none"
          style={{
            backgroundImage:
              "radial-gradient(circle at 1px 1px, rgba(255,255,255,0.4) 1px, transparent 0)",
            backgroundSize: "24px 24px",
          }}
        />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-20">
          <div className="max-w-3xl">
            <span className="inline-flex items-center gap-2 rounded-full bg-sky-500/15 border border-sky-400/30 px-3.5 py-1 text-xs font-semibold text-sky-300 mb-5">
              Catálogo Verificado • Atención Directa Sin Intermediarios
            </span>
            <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight leading-tight">
              Encuentra tu próximo{" "}
              <span className="text-sky-400">vehículo</span> o{" "}
              <span className="text-emerald-400">lote ideal</span>
            </h1>
            <p className="mt-4 text-base sm:text-lg text-slate-300 max-w-2xl leading-relaxed">
              Explora propiedades y vehículos seleccionados con documentación al día.
              Resuelve tus dudas o agenda una visita presencial al instante.
            </p>
          </div>

          {/* Search Bar Card */}
          <form
            onSubmit={handleHeroSubmit}
            className="mt-8 bg-white rounded-2xl p-3 sm:p-4 shadow-2xl text-slate-900 max-w-5xl"
          >
            <div className="flex flex-wrap gap-2 pb-3 mb-3 border-b border-slate-100">
              {(
                [
                  { id: "todos", label: "Todos" },
                  { id: "vehiculo", label: "Vehículos" },
                  { id: "lote", label: "Lotes y Terrenos" },
                ] as const
              ).map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setCategory(tab.id)}
                  className={`px-4 py-1.5 rounded-full text-sm font-semibold transition cursor-pointer ${
                    category === tab.id
                      ? "bg-slate-900 text-white"
                      : "bg-slate-100 text-slate-600 hover:bg-slate-200"
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-3">
              <div className="lg:col-span-6">
                <label className="sr-only" htmlFor="hero-search">
                  Buscar por marca, modelo o ubicación
                </label>
                <input
                  id="hero-search"
                  type="text"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Buscar por marca, modelo, sector o ciudad..."
                  className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-sky-500"
                />
              </div>

              <div className="lg:col-span-3">
                <label className="sr-only" htmlFor="hero-price">
                  Presupuesto máximo
                </label>
                <select
                  id="hero-price"
                  value={maxPrice}
                  onChange={(e) => setMaxPrice(e.target.value)}
                  className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-sky-500"
                >
                  <option value="all">Cualquier precio</option>
                  <option value="35000">Hasta $35,000 USD</option>
                  <option value="60000">Hasta $60,000 USD</option>
                  <option value="100000">Hasta $100,000 USD</option>
                </select>
              </div>

              <div className="sm:col-span-2 lg:col-span-3">
                <button
                  type="submit"
                  className="w-full h-full rounded-xl bg-sky-600 hover:bg-sky-700 text-white font-semibold py-3 px-6 text-sm transition shadow-sm cursor-pointer"
                >
                  Ver resultados ({filteredListings.length})
                </button>
              </div>
            </div>
          </form>
        </div>
      </section>

      {/* TRUST STRIP */}
      <section className="bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5 grid grid-cols-2 lg:grid-cols-4 gap-4 text-sm">
          {[
            { icon: "🛡️", title: "Documentación al día", sub: "Escrituras y traspasos verificados" },
            { icon: "🔍", title: "Inspección transparente", sub: "Peritaje y visitas presenciales" },
            { icon: "💬", title: "Trato directo", sub: "Respuesta rápida por WhatsApp" },
            { icon: "📍", title: "Ubicaciones clave", sub: "Zonas de alta valorización" },
          ].map((item) => (
            <div key={item.title} className="flex items-start gap-3">
              <span className="text-xl leading-none mt-0.5">{item.icon}</span>
              <div>
                <div className="font-bold text-slate-900">{item.title}</div>
                <div className="text-xs text-slate-500">{item.sub}</div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* CATALOG SECTION */}
      <section id="catalogo" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
          <div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900">
              Catálogo Disponible
            </h2>
            <p className="text-slate-600 text-sm sm:text-base mt-1">
              Mostrando {filteredListings.length} opciones disponibles para consulta inmediata.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <select
              aria-label="Ordenar catálogo"
              value={sortOrder}
              onChange={(e) => setSortOrder(e.target.value as SortOrder)}
              className="rounded-xl border border-slate-300 bg-white px-3.5 py-2 text-sm font-medium text-slate-700 focus:outline-none focus:ring-2 focus:ring-sky-500"
            >
              <option value="destacados">Ordenar: Destacados</option>
              <option value="precio-asc">Precio: Menor a mayor</option>
              <option value="precio-desc">Precio: Mayor a menor</option>
            </select>

            {(category !== "todos" || query !== "" || maxPrice !== "all") && (
              <button
                type="button"
                onClick={() => {
                  setCategory("todos");
                  setQuery("");
                  setMaxPrice("all");
                }}
                className="text-sm font-semibold text-sky-700 hover:text-sky-800 px-2 py-1 cursor-pointer"
              >
                Limpiar filtros
              </button>
            )}
          </div>
        </div>

        {filteredListings.length === 0 ? (
          <div className="bg-white border border-slate-200 rounded-2xl p-10 text-center">
            <p className="text-lg font-semibold text-slate-900">
              No encontramos resultados con esos filtros
            </p>
            <p className="text-sm text-slate-500 mt-1">
              Prueba ampliando el presupuesto o limpiando tu búsqueda.
            </p>
            <button
              type="button"
              onClick={() => {
                setCategory("todos");
                setQuery("");
                setMaxPrice("all");
              }}
              className="mt-4 rounded-xl bg-slate-900 text-white text-sm font-semibold px-5 py-2.5 cursor-pointer"
            >
              Ver todo el catálogo
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredListings.map((item) => (
              <article
                key={item.id}
                className="group bg-white border border-slate-200 rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-200 flex flex-col"
              >
                <div
                  className="relative h-48 cursor-pointer overflow-hidden"
                  onClick={() => setSelectedListing(item)}
                >
                  <ListingIllustration
                    variant={item.variant}
                    className="group-hover:scale-105 transition-transform duration-300"
                  />
                  <div className="absolute top-3 left-3 flex gap-2">
                    <span className="px-2.5 py-1 rounded-full text-xs font-semibold bg-white/95 text-slate-900 shadow-sm">
                      {item.category === "vehiculo" ? "Vehículo" : "Lote"}
                    </span>
                    {item.badge && (
                      <span className="px-2.5 py-1 rounded-full text-xs font-semibold bg-emerald-600 text-white shadow-sm">
                        {item.badge}
                      </span>
                    )}
                  </div>
                </div>

                <div className="p-5 flex-1 flex flex-col">
                  <div className="text-xl font-extrabold text-slate-900">
                    ${item.price.toLocaleString("en-US")}{" "}
                    <span className="text-xs font-semibold text-slate-500">USD</span>
                  </div>

                  <h3
                    onClick={() => setSelectedListing(item)}
                    className="mt-1 text-lg font-bold text-slate-900 group-hover:text-sky-700 transition cursor-pointer"
                  >
                    {item.title}
                  </h3>

                  <p className="text-xs text-slate-500 mt-1 flex items-center gap-1">
                    <span>📍</span>
                    {item.location}
                  </p>

                  <div className="grid grid-cols-3 gap-2 mt-4 pt-4 border-t border-slate-100 text-xs">
                    {item.specs.map((spec) => (
                      <div key={spec.label}>
                        <div className="text-slate-400">{spec.label}</div>
                        <div className="font-semibold text-slate-800 truncate">
                          {spec.value}
                        </div>
                      </div>
                    ))}
                  </div>

                  <div className="mt-5 pt-4 border-t border-slate-100 flex gap-2.5">
                    <button
                      type="button"
                      onClick={() => setSelectedListing(item)}
                      className="flex-1 rounded-xl border border-slate-300 hover:bg-slate-50 text-slate-800 font-semibold py-2.5 px-3 text-sm transition cursor-pointer"
                    >
                      Ver detalles
                    </button>
                    <a
                      href={buildWhatsAppUrl(item.title)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex-1 inline-flex items-center justify-center rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-semibold py-2.5 px-3 text-sm transition"
                    >
                      WhatsApp
                    </a>
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}
      </section>

      <ListingModal
        listing={selectedListing}
        onClose={() => setSelectedListing(null)}
      />
    </>
  );
}
