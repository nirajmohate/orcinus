import { Facebook, Linkedin, Mail, Phone, MapPin } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-[#0b1120] text-gray-300 pt-16">
      
      {/* Top Gradient Border */}
      <div className="h-1 w-full bg-gradient-to-r from-cyan-500 via-blue-500 to-purple-500"></div>

      <div className="max-w-7xl mx-auto px-6 py-14 grid md:grid-cols-4 gap-10">

        {/* ===== Company Info ===== */}
        <div>
          <h2 className="text-2xl font-bold text-white mb-4">
            ORCINUS
          </h2>

          <p className="text-sm leading-relaxed text-gray-400">
            Orcinus Process Technologies provides advanced engineering
            solutions and high-performance industrial equipment for
            modern process industries worldwide.
          </p>

          {/* Social Icons */}
          <div className="flex gap-4 mt-6">
            <a className="hover:text-cyan-400 transition cursor-pointer">
              <Facebook size={20} />
            </a>

            <a className="hover:text-cyan-400 transition cursor-pointer">
              <Linkedin size={20} />
            </a>
          </div>
        </div>

        {/* ===== Quick Links ===== */}
        <div>
          <h3 className="text-white font-semibold mb-5">
            Quick Links
          </h3>

          <ul className="space-y-3 text-sm">
            <li className="hover:text-cyan-400 transition cursor-pointer">
              Home
            </li>
            <li className="hover:text-cyan-400 transition cursor-pointer">
              About Us
            </li>
            <li className="hover:text-cyan-400 transition cursor-pointer">
              Services
            </li>
            <li className="hover:text-cyan-400 transition cursor-pointer">
              Products
            </li>
            <li className="hover:text-cyan-400 transition cursor-pointer">
              Contact
            </li>
          </ul>
        </div>

        {/* ===== Services ===== */}
        <div>
          <h3 className="text-white font-semibold mb-5">
            Our Services
          </h3>

          <ul className="space-y-3 text-sm">
            <li className="hover:text-cyan-400 transition cursor-pointer">
              Process Equipment Installation
            </li>
            <li className="hover:text-cyan-400 transition cursor-pointer">
              Plant Commissioning
            </li>
            <li className="hover:text-cyan-400 transition cursor-pointer">
              Revamping Services
            </li>
            <li className="hover:text-cyan-400 transition cursor-pointer">
              Inspection & Testing
            </li>
          </ul>
        </div>

        {/* ===== Contact Info ===== */}
        <div>
          <h3 className="text-white font-semibold mb-5">
            Contact Info
          </h3>

          <ul className="space-y-4 text-sm">

            <li className="flex gap-3">
              <MapPin size={18} className="text-cyan-400 mt-1" />
              <span>
                Pune, Maharashtra, India
              </span>
            </li>

            <li className="flex gap-3">
              <Phone size={18} className="text-cyan-400 mt-1" />
              <span>+91 9876543210</span>
            </li>

            <li className="flex gap-3">
              <Mail size={18} className="text-cyan-400 mt-1" />
              <span>info@orcinus.in</span>
            </li>

          </ul>
        </div>

      </div>

      {/* ===== Bottom Bar ===== */}
      <div className="border-t border-gray-700">
        <div className="max-w-7xl mx-auto px-6 py-5 flex flex-col md:flex-row justify-between items-center text-sm text-gray-400">

          <p>
            © {new Date().getFullYear()} Orcinus Process Technologies.
            All rights reserved.
          </p>

          <p className="mt-2 md:mt-0">
            Designed with modern engineering precision ⚙️
          </p>

        </div>
      </div>

    </footer>
  );
}
