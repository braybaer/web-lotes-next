"use client";

import { useState } from "react";
import { buildWhatsAppUrl } from "@/data/listings";

export function ContactSection() {
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setSubmitted(true);
  }

  return (
    <section id="contacto" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-20">
      <div className="bg-slate-900 rounded-3xl p-6 sm:p-10 lg:p-12 text-white grid grid-cols-1 lg:grid-cols-12 gap-8 items-center shadow-xl">
        <div className="lg:col-span-5 space-y-4">
          <span className="inline-block text-xs font-bold uppercase tracking-wider text-sky-400">
            Asesoría Personalizada
          </span>
          <h2 className="text-2xl sm:text-3xl font-extrabold leading-tight">
            ¿Te interesa algún vehículo o lote?
          </h2>
          <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
            No realizamos cobros por internet. Agenda una cita presencial, pide un video
            recorrido o solicita la documentación completa directamente con nuestro equipo.
          </p>

          <div className="pt-2 space-y-3 text-sm text-slate-300">
            <div className="flex items-center gap-2.5">
              <span>🕒</span>
              <span>Lunes a Sábado: 8:30 a.m. – 6:00 p.m.</span>
            </div>
            <div className="flex items-center gap-2.5">
              <span>📍</span>
              <span>Atención en Medellín, Rionegro, Bogotá, Cali y Pereira</span>
            </div>
          </div>

          <div className="pt-3">
            <a
              href={buildWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-emerald-500 hover:bg-emerald-600 text-slate-950 font-bold px-6 py-3.5 text-sm transition"
            >
              Escribir ahora por WhatsApp
            </a>
          </div>
        </div>

        <div className="lg:col-span-7 bg-white text-slate-900 rounded-2xl p-6 sm:p-8">
          {submitted ? (
            <div className="py-10 text-center space-y-3">
              <div className="text-4xl">✅</div>
              <h3 className="text-xl font-bold">¡Solicitud recibida!</h3>
              <p className="text-sm text-slate-600 max-w-md mx-auto">
                Un asesor se pondrá en contacto contigo muy pronto vía WhatsApp o teléfono.
              </p>
              <button
                type="button"
                onClick={() => setSubmitted(false)}
                className="mt-2 rounded-xl bg-slate-900 text-white text-sm font-semibold px-5 py-2.5 cursor-pointer"
              >
                Enviar otra consulta
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <h3 className="text-lg font-bold text-slate-900">
                Déjanos tus datos y te contactamos
              </h3>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-600 mb-1">
                    Nombre completo
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="Ej. Carlos Pérez"
                    className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-sky-500"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-600 mb-1">
                    Teléfono / WhatsApp
                  </label>
                  <input
                    type="tel"
                    required
                    placeholder="Ej. +57 300 000 0000"
                    className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-sky-500"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-600 mb-1">
                  Estoy interesado en
                </label>
                <select className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-sky-500">
                  <option>Vehículo</option>
                  <option>Lote / Terreno</option>
                  <option>Ambos / Asesoría general</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-600 mb-1">
                  Mensaje
                </label>
                <textarea
                  rows={3}
                  required
                  placeholder="Cuéntanos qué vehículo o lote te interesa, o qué día te gustaría visitarlo..."
                  className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-sky-500"
                />
              </div>

              <button
                type="submit"
                className="w-full rounded-xl bg-sky-600 hover:bg-sky-700 text-white font-semibold py-3 text-sm transition shadow-sm cursor-pointer"
              >
                Enviar consulta
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
