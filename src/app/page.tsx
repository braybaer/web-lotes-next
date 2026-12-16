import { ContactSection } from "@/components/ContactSection";
import { MarketplaceExperience } from "@/components/MarketplaceExperience";
import { Navbar } from "@/components/Navbar";

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col bg-slate-50 text-slate-900">
      <Navbar />

      <main className="flex-1">
        <MarketplaceExperience />

        {/* HOW IT WORKS */}
        <section
          id="como-funciona"
          className="bg-white border-y border-slate-200 py-14 sm:py-18"
        >
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-2xl mb-10">
              <span className="text-xs font-bold uppercase tracking-wider text-sky-600">
                Proceso Transparente
              </span>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 mt-1">
                ¿Cómo funciona?
              </h2>
              <p className="text-slate-600 text-sm sm:text-base mt-2">
                Sin pagos en línea ni comisiones ocultas. Todo el proceso se realiza de
                forma directa y segura.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {[
                {
                  step: "01",
                  title: "Explora el catálogo",
                  desc: "Filtra por vehículo o lote, compara ubicaciones, precios y características.",
                },
                {
                  step: "02",
                  title: "Contáctanos directo",
                  desc: "Escríbenos por WhatsApp o formulario con un clic desde el anuncio de tu interés.",
                },
                {
                  step: "03",
                  title: "Agenda una visita",
                  desc: "Coordina una cita presencial o videollamada para revisar el estado y documentos.",
                },
                {
                  step: "04",
                  title: "Cierra trato seguro",
                  desc: "Realiza traspaso vehicular o escritura pública directamente con total respaldo.",
                },
              ].map((item) => (
                <div
                  key={item.step}
                  className="rounded-2xl border border-slate-200 bg-slate-50 p-6"
                >
                  <div className="text-xs font-extrabold text-sky-600 bg-sky-100 w-fit px-2.5 py-1 rounded-md">
                    PASO {item.step}
                  </div>
                  <h3 className="text-lg font-bold text-slate-900 mt-4">{item.title}</h3>
                  <p className="text-sm text-slate-600 mt-2 leading-relaxed">
                    {item.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <ContactSection />
      </main>

      <footer className="bg-white border-t border-slate-200 py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-sm text-slate-500">
          <div className="font-semibold text-slate-700">
            TerraMotor — Catálogo Informativo de Vehículos y Lotes
          </div>
          <div className="flex gap-6">
            <a href="#catalogo" className="hover:text-slate-900">
              Catálogo
            </a>
            <a href="#como-funciona" className="hover:text-slate-900">
              Cómo funciona
            </a>
            <a href="#contacto" className="hover:text-slate-900">
              Contacto
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
