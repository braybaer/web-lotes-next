"use client";

import { useEffect } from "react";
import { buildWhatsAppUrl, type Listing } from "@/data/listings";
import { ListingIllustration } from "./ListingIllustration";

interface Props {
  listing: Listing | null;
  onClose: () => void;
}

export function ListingModal({ listing, onClose }: Props) {
  useEffect(() => {
    if (!listing) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [listing, onClose]);

  if (!listing) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-slate-950/70 backdrop-blur-sm p-0 sm:p-4"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-title"
    >
      <div
        className="w-full max-w-2xl bg-white rounded-t-2xl sm:rounded-2xl shadow-2xl overflow-hidden max-h-[92vh] flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="relative h-52 sm:h-64 shrink-0">
          <ListingIllustration variant={listing.variant} />
          <button
            onClick={onClose}
            aria-label="Cerrar detalle"
            className="absolute top-3 right-3 h-9 w-9 rounded-full bg-slate-900/75 text-white flex items-center justify-center hover:bg-slate-900 transition cursor-pointer"
          >
            ✕
          </button>
          <div className="absolute bottom-3 left-4 flex items-center gap-2">
            <span className="px-3 py-1 rounded-full text-xs font-semibold bg-white/95 text-slate-900 shadow">
              {listing.category === "vehiculo" ? "Vehículo" : "Lote / Terreno"}
            </span>
            {listing.badge && (
              <span className="px-3 py-1 rounded-full text-xs font-semibold bg-emerald-500 text-white shadow">
                {listing.badge}
              </span>
            )}
          </div>
        </div>

        <div className="p-5 sm:p-6 overflow-y-auto space-y-5">
          <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-2">
            <div>
              <h3 id="modal-title" className="text-xl sm:text-2xl font-bold text-slate-900">
                {listing.title}
              </h3>
              <p className="text-sm text-slate-500 mt-1 flex items-center gap-1.5">
                <span>📍</span>
                {listing.location}
              </p>
            </div>
            <div className="text-2xl font-extrabold text-sky-700">
              ${listing.price.toLocaleString("en-US")}{" "}
              <span className="text-sm font-semibold text-slate-500">USD</span>
            </div>
          </div>

          <div className="grid grid-cols-3 gap-3 bg-slate-50 border border-slate-200 rounded-xl p-3.5">
            {listing.specs.map((spec) => (
              <div key={spec.label}>
                <div className="text-[11px] uppercase tracking-wider text-slate-500 font-semibold">
                  {spec.label}
                </div>
                <div className="text-sm font-bold text-slate-900 mt-0.5">{spec.value}</div>
              </div>
            ))}
          </div>

          <div>
            <h4 className="text-sm font-bold text-slate-900 uppercase tracking-wide mb-1.5">
              Descripción
            </h4>
            <p className="text-sm text-slate-600 leading-relaxed">{listing.description}</p>
          </div>

          <div>
            <h4 className="text-sm font-bold text-slate-900 uppercase tracking-wide mb-2">
              Puntos clave
            </h4>
            <ul className="space-y-1.5">
              {listing.highlights.map((item) => (
                <li key={item} className="text-sm text-slate-700 flex items-start gap-2">
                  <span className="text-emerald-600 font-bold">✓</span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="pt-2 flex flex-col sm:flex-row gap-3">
            <a
              href={buildWhatsAppUrl(listing.title)}
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 inline-flex items-center justify-center gap-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-semibold py-3 px-4 transition shadow-sm"
            >
              Consultar por WhatsApp
            </a>
            <a
              href="#contacto"
              onClick={onClose}
              className="inline-flex items-center justify-center rounded-xl border border-slate-300 hover:bg-slate-100 text-slate-800 font-semibold py-3 px-5 transition"
            >
              Solicitar visita
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
