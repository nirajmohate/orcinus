export default function ProductRange() {
  const products = [
    {
      title: "Static Mixer",
      image: "/products/city.jpg",
      desc: "Efficient mixing technology for process industries."
    },
    {
      title: "Heat Exchanger",
      image: "/products/city.jpg",
      desc: "High performance heat transfer equipment."
    },
    {
      title: "Distillation Column",
      image: "/products/city.jpg",
      desc: "Advanced separation technology for industries."
    },
    {
      title: "Chemical Reactor",
      image: "/products/city.jpg",
      desc: "Precision engineered reactors for chemical processes."
    },
    {
      title: "Storage Tanks",
      image: "/products/city.jpg",
      desc: "Durable storage solutions for industrial fluids."
    },
    {
      title: "Process Skids",
      image: "/products/city.jpg",
      desc: "Compact and efficient modular process systems."
    }
  ];

  return (
    <section className="relative py-24 bg-[#0f172a] text-white overflow-hidden">

      {/* Background Glow */}
      <div className="absolute w-96 h-96 bg-cyan-500/10 blur-[120px] top-[-100px] left-[-100px]"></div>

      <div className="max-w-7xl mx-auto px-6">

        {/* ===== Heading ===== */}
        <div className="text-center max-w-3xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-bold">
            Our <span className="text-cyan-400">Product Range</span>
          </h2>

          <p className="text-gray-400 mt-6">
            We manufacture advanced industrial equipment designed to
            enhance performance, efficiency, and reliability.
          </p>
        </div>

        {/* ===== Product Grid ===== */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-10 mt-16">

          {products.map((item, index) => (
            <div
              key={index}
              className="group relative rounded-2xl overflow-hidden shadow-lg"
            >
              {/* Image */}
              <img
                src={item.image}
                alt={item.title}
                className="w-full h-[260px] object-cover group-hover:scale-110 transition duration-500"
              />

              {/* Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-black via-black/60 to-transparent opacity-90"></div>

              {/* Content */}
              <div className="absolute bottom-0 p-6">
                <h3 className="text-xl font-semibold">
                  {item.title}
                </h3>

                <p className="text-sm text-gray-300 mt-2">
                  {item.desc}
                </p>

                <button className="mt-4 text-cyan-400 font-medium hover:underline">
                  View Details →
                </button>
              </div>
            </div>
          ))}

        </div>

      </div>
    </section>
  );
}
