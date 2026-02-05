export default function Hero() {
  return (
    <section className="relative min-h-[90vh] flex flex-col justify-center px-6 md:px-24 bg-gradient-to-br from-slate-900 to-slate-800 text-white">

      <h1 className="text-4xl md:text-6xl font-extrabold max-w-3xl leading-tight">
        Transporte y logística
        <span className="block text-green-400">confiable y profesional</span>
      </h1>

      <p className="mt-6 max-w-xl text-lg text-slate-300">
        Camiones, vans y transporte refrigerado para cargas seguras,
        puntuales y sin vueltas.
      </p>

      <div className="mt-10 flex flex-col sm:flex-row gap-4">
        <a
          href="https://wa.me/5490000000000"
          className="bg-green-500 hover:bg-green-600 text-white px-8 py-4 rounded-xl font-semibold text-center"
        >
          Cotizá por WhatsApp
        </a>

        <a
          href="tel:+5490000000000"
          className="border border-white/30 hover:bg-white/10 px-8 py-4 rounded-xl text-center"
        >
          Llamanos ahora
        </a>
      </div>
    </section>
  );
}
