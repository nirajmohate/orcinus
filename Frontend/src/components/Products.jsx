const products = [
  "Static Mixer",
  "Heat Exchanger",
  "Reactors",
  "Distillation Column"
];

export default function Products() {
  return (
    <section className="py-20 bg-primary text-white">
      <div className="max-w-7xl mx-auto px-6">

        <h2 className="text-4xl font-bold text-center mb-12">
          Products
        </h2>

        <div className="grid md:grid-cols-4 gap-8">
          {products.map((item, index) => (
            <div key={index} className="bg-white/10 p-6 rounded-xl">
              {item}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
