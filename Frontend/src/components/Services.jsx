import { motion } from "framer-motion";

const services = [
  "Process Equipment Installation",
  "Commissioning",
  "Plant Revamping",
  "Third Party Inspection"
];

export default function Services() {
  return (
    <section className="py-20 bg-gray-100">
      <div className="max-w-7xl mx-auto px-6">

        <h2 className="text-4xl font-bold text-center mb-12">
          Our Services
        </h2>

        <div className="grid md:grid-cols-4 gap-8">
          {services.map((item, index) => (
            <motion.div
              whileHover={{ scale: 1.05 }}
              key={index}
              className="bg-white shadow-xl p-6 rounded-xl"
            >
              <h3 className="font-semibold text-xl">{item}</h3>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
