import { ShieldCheck, Cog, Award, Users } from "lucide-react";

export default function WhyOrcinus() {
  const features = [
    {
      icon: <Cog size={32} />,
      title: "Advanced Engineering",
      desc: "We design high-performance process equipment using modern engineering practices and precision manufacturing."
    },
    {
      icon: <ShieldCheck size={32} />,
      title: "Quality Assurance",
      desc: "Strict quality control and testing ensure reliable and durable industrial equipment solutions."
    },
    {
      icon: <Award size={32} />,
      title: "Industry Expertise",
      desc: "Our team has extensive experience delivering successful process technology solutions across industries."
    },
    {
      icon: <Users size={32} />,
      title: "Customer Focused",
      desc: "We provide customized engineering solutions based on client operational requirements."
    }
  ];

  return (
    <section className="relative py-24 bg-[#020617] text-white overflow-hidden">

      {/* Background Glow */}
      <div className="absolute w-96 h-96 bg-cyan-500/10 blur-[120px] top-[-120px] right-[-100px]"></div>

      <div className="max-w-7xl mx-auto px-6">

        {/* ===== Section Heading ===== */}
        <div className="text-center max-w-3xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-bold">
            Why <span className="text-cyan-400">Orcinus</span>
          </h2>

          <p className="text-gray-400 mt-6">
            Delivering innovative engineering solutions with quality,
            reliability, and advanced process technologies.
          </p>
        </div>

        {/* ===== Feature Cards ===== */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mt-16">

          {features.map((item, index) => (
            <div
              key={index}
              className="group bg-white/5 border border-white/10 p-8 rounded-2xl hover:border-cyan-400 transition-all duration-300 hover:-translate-y-2"
            >
              {/* Icon */}
              <div className="text-cyan-400 mb-5 group-hover:scale-110 transition-transform">
                {item.icon}
              </div>

              {/* Title */}
              <h3 className="text-xl font-semibold mb-3">
                {item.title}
              </h3>

              {/* Description */}
              <p className="text-gray-400 text-sm leading-relaxed">
                {item.desc}
              </p>
            </div>
          ))}

        </div>

      </div>
    </section>
  );
}
