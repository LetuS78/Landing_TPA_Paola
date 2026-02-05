export default function Fleet() {
  return (
    <section className="py-24 px-6 md:px-24 bg-slate-50">
      <h2 className="text-3xl md:text-4xl font-bold mb-12">
        Nuestra flota
      </h2>

      <div className="grid gap-6 md:grid-cols-3">
        {["Camión", "Van / Flete", "Camión refrigerado"].map((v) => (
          <div
            key={v}
            className="bg-white p-8 rounded-2xl border border-slate-200"
          >
            <div className="h-32 bg-slate-100 rounded-lg mb-4 flex items-center justify-center text-slate-400">
              Imagen
            </div>
            <h3 className="font-semibold text-lg">{v}</h3>
          </div>
        ))}
      </div>
    </section>
  );
}
