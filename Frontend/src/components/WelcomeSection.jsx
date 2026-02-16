import { useEffect, useState } from "react";

export default function WelcomeSection() {
  const [scrollY, setScrollY] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      setScrollY(window.scrollY);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <section className="relative py-28 bg-[#0f172a] text-white overflow-hidden">

      <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-16 items-center">

        {/* LEFT CONTENT */}
        <div className="relative z-10">
          <h2 className="text-4xl md:text-5xl font-bold leading-tight">
            Welcome to <br />
            <span className="text-cyan-400">
              Orcinus Process Technologies
            </span>
            <br />
            Private Limited
          </h2>

          <p className="text-gray-400 mt-6 leading-relaxed">
            Orcinus delivers advanced industrial process equipment
            engineered for performance and reliability.
          </p>

          <button className="mt-8 bg-gradient-to-r from-cyan-500 to-blue-500 px-6 py-3 rounded-lg font-semibold hover:scale-105 transition">
            Learn More
          </button>
        </div>

        {/* RIGHT IMAGE PARALLAX */}
        <div className="relative h-[500px]">

          {/* Image 1 */}
          <img
            src="/welcome/img1.jpg"
            alt="plant"
            style={{
              transform: `
                translateX(${120 - scrollY * 0.15}px)
                scale(${1.1 - scrollY * 0.0005})
              `,
            }}
            className="absolute top-0 left-0 w-[520px] h-[320px] object-cover rounded-3xl shadow-2xl transition-transform duration-200"
          />

          {/* Image 2 */}
          <img
            src="/welcome/img2.jpg"
            alt="equipment"
            style={{
              transform: `
                translateX(${-120 + scrollY * 0.12}px)
                scale(${1.1 - scrollY * 0.0005})
              `,
            }}
            className="absolute top-32 left-24 w-[520px] h-[320px] object-cover rounded-3xl shadow-2xl transition-transform duration-200"
          />

          {/* Image 3 */}
          <img
            src="/welcome/img3.jpg"
            alt="industry"
            style={{
              transform: `
                translateX(${100 - scrollY * 0.1}px)
                scale(${1.1 - scrollY * 0.0005})
              `,
            }}
            className="absolute top-60 left-0 w-[520px] h-[320px] object-cover rounded-3xl shadow-2xl transition-transform duration-200"
          />

        </div>

      </div>
    </section>
  );
}
