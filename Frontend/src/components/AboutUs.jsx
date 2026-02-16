export default function AboutUs() {
  return (
    <section className="relative py-24 bg-[#020617] text-white overflow-hidden">

      {/* Background Glow */}
      <div className="absolute w-96 h-96 bg-cyan-500/10 blur-[120px] bottom-[-120px] left-[-100px]"></div>

      <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-14 items-center">

        {/* ===== Left Image ===== */}
        <div className="relative">
          <img
            src="/about/about left.jpg"
            alt="About Orcinus"
            className="rounded-2xl shadow-2xl"
          />

          {/* Floating Experience Card */}
          <div className="absolute -bottom-8 -right-8 bg-white/10 backdrop-blur-lg border border-white/20 p-6 rounded-xl shadow-xl">
            <h3 className="text-3xl font-bold text-cyan-400">15+</h3>
            <p className="text-sm text-gray-300">Years Experience</p>
          </div>
        </div>

        {/* ===== Right Content ===== */}
        <div>
          <h2 className="text-4xl md:text-5xl font-bold">
            About <span className="text-cyan-400">Orcinus</span>
          </h2>

          <p className="text-gray-400 mt-6 leading-relaxed">
            Orcinus Process Technologies specializes in designing and
            manufacturing advanced process equipment for industrial
            applications. We focus on delivering reliable engineering
            solutions that improve plant efficiency, safety, and performance.
          </p>

          <p className="text-gray-400 mt-4 leading-relaxed">
            Our experienced engineering team works closely with clients to
            develop customized solutions tailored to their operational
            requirements across chemical, pharmaceutical, and manufacturing
            industries.
          </p>

          {/* ===== Highlights ===== */}
          <div className="grid grid-cols-2 gap-6 mt-10">

            <div className="bg-white/5 border border-white/10 p-6 rounded-xl hover:border-cyan-400 transition">
              <h3 className="text-2xl font-semibold text-cyan-400">
                120+
              </h3>
              <p className="text-sm text-gray-400 mt-2">
                Successful Projects
              </p>
            </div>

            <div className="bg-white/5 border border-white/10 p-6 rounded-xl hover:border-cyan-400 transition">
              <h3 className="text-2xl font-semibold text-cyan-400">
                50+
              </h3>
              <p className="text-sm text-gray-400 mt-2">
                Industrial Clients
              </p>
            </div>

            <div className="bg-white/5 border border-white/10 p-6 rounded-xl hover:border-cyan-400 transition">
              <h3 className="text-2xl font-semibold text-cyan-400">
                25+
              </h3>
              <p className="text-sm text-gray-400 mt-2">
                Engineering Experts
              </p>
            </div>

            <div className="bg-white/5 border border-white/10 p-6 rounded-xl hover:border-cyan-400 transition">
              <h3 className="text-2xl font-semibold text-cyan-400">
                10+
              </h3>
              <p className="text-sm text-gray-400 mt-2">
                Industry Segments
              </p>
            </div>

          </div>
        </div>

      </div>
    </section>
  );
}
