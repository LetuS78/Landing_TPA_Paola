const benefits = [
  "Puntualidad garantizada",
  "Carga segura",
  "Contacto directo",
  "Flota propia",
];

export default function Benefits() {
  return (
    <section className="py-24 px-6 md:px-24 bg-slate-50">
      <h2 className="text-3xl md:text-4xl font-bold mb-12">
        Por qué elegirnos
      </h2>

      <div className="grid gap-6 md:grid-cols-4">
        {benefits.map((b) => (
          <div
            key={b}
            className="bg-white p-6 rounded-2xl border border-slate-200"
          >
            {b}
          </div>
        ))}
      </div>
    </section>
  );
}
