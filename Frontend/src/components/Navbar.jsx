import { useState, useEffect } from "react";
import { Menu, X, ChevronDown } from "lucide-react";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileDropdown, setMobileDropdown] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // ⭐ Nav Links With Dropdown
  const navLinks = [
    { name: "Home", href: "#" },
    { name: "About", href: "#about" },
    {
      name: "Products",
      dropdown: [
        { name: "Agitated Nutsche Filter Dryer", href: "#" },
        { name: "Rotary Vacuum Dryer", href: "#" },
        { name: "Reactors", href: "#" },
        { name: "Pressure Vessel", href: "#" },
      ],
    },
    { name: "Services", href: "#services" },
    { name: "Contact", href: "#contact" },
  ];

  return (
    <header
      className={`fixed w-full z-50 transition-all duration-300 ${
        isScrolled
          ? "bg-[#0f172a]/95 backdrop-blur-md shadow-lg"
          : "bg-black"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex justify-between items-center h-20">

          {/* Logo */}
          <div className="text-2xl font-bold text-white tracking-wide">
            ORCINUS
          </div>

          {/* Desktop Menu */}
          <nav className="hidden md:flex items-center gap-10">
            {navLinks.map((link, index) => (
              <div key={index} className="relative group">

                {/* Main Link */}
                {!link.dropdown ? (
                  <a
                    href={link.href}
                    className="text-white/90 hover:text-cyan-400 transition font-medium relative group"
                  >
                    {link.name}
                    <span className="absolute left-0 bottom-[-4px] w-0 h-[2px] bg-cyan-400 transition-all group-hover:w-full"></span>
                  </a>
                ) : (
                  <div className="flex items-center gap-1 cursor-pointer text-white/90 hover:text-cyan-400 transition font-medium">
                    {link.name}
                    <ChevronDown size={16} />

                    {/* ⭐ Dropdown */}
                    <div className="absolute top-10 left-0 w-64 bg-[#0f172a] rounded-xl shadow-xl opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300 border border-white/10">
                      {link.dropdown.map((item, i) => (
                        <a
                          key={i}
                          href={item.href}
                          className="block px-5 py-3 hover:bg-cyan-500/20 transition text-sm"
                        >
                          {item.name}
                        </a>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            ))}
          </nav>

          {/* CTA */}
          <div className="hidden md:block">
            <button className="bg-cyan-500 hover:bg-cyan-600 text-white px-5 py-2 rounded-lg font-medium transition shadow-lg">
              Get Quote
            </button>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden">
            <button onClick={() => setIsOpen(!isOpen)}>
              {isOpen ? (
                <X size={28} className="text-white" />
              ) : (
                <Menu size={28} className="text-white" />
              )}
            </button>
          </div>
        </div>
      </div>

      {/* ⭐ Mobile Menu */}
      <div
        className={`md:hidden bg-[#0f172a] transition-all duration-300 overflow-hidden ${
          isOpen ? "max-h-[600px]" : "max-h-0"
        }`}
      >
        <nav className="flex flex-col px-6 py-5 space-y-4">

          {navLinks.map((link, index) => (
            <div key={index}>

              {!link.dropdown ? (
                <a
                  href={link.href}
                  onClick={() => setIsOpen(false)}
                  className="block text-white/90 hover:text-cyan-400 text-lg transition"
                >
                  {link.name}
                </a>
              ) : (
                <>
                  {/* Mobile Dropdown Toggle */}
                  <button
                    onClick={() => setMobileDropdown(!mobileDropdown)}
                    className="flex justify-between items-center w-full text-white text-lg"
                  >
                    {link.name}
                    <ChevronDown
                      size={18}
                      className={`transition ${
                        mobileDropdown ? "rotate-180" : ""
                      }`}
                    />
                  </button>

                  {/* Dropdown Items */}
                  <div
                    className={`pl-4 mt-2 space-y-2 overflow-hidden transition-all ${
                      mobileDropdown ? "max-h-40" : "max-h-0"
                    }`}
                  >
                    {link.dropdown.map((item, i) => (
                      <a
                        key={i}
                        href={item.href}
                        className="block text-gray-300 hover:text-cyan-400"
                      >
                        {item.name}
                      </a>
                    ))}
                  </div>
                </>
              )}
            </div>
          ))}

          <button className="mt-3 bg-cyan-500 hover:bg-cyan-600 text-white px-5 py-2 rounded-lg font-medium transition">
            Get Quote
          </button>
        </nav>
      </div>
    </header>
  );
}
