import { Mail, Phone, User, MessageSquare } from "lucide-react";

export default function RequestQuote() {
  return (
    <section className="relative py-24 bg-gradient-to-br from-[#0f172a] via-[#020617] to-black text-white overflow-hidden">

      {/* Background Glow Effect */}
      <div className="absolute w-96 h-96 bg-cyan-500/20 blur-[120px] top-[-100px] left-[-100px]"></div>
      <div className="absolute w-96 h-96 bg-purple-500/20 blur-[120px] bottom-[-120px] right-[-120px]"></div>

      <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-14 items-center">

        {/* ===== LEFT CONTENT ===== */}
        <div>
          <h2 className="text-4xl md:text-5xl font-bold leading-tight">
            Request a <span className="text-cyan-400">Custom Quote</span>
          </h2>

          <p className="mt-6 text-gray-400 text-lg">
            Tell us your process requirements and our engineering team will
            provide optimized industrial equipment solutions tailored for
            your plant operations.
          </p>

          {/* Benefits */}
          <div className="mt-8 space-y-4">
            <div className="flex items-center gap-3">
              <span className="w-2 h-2 bg-cyan-400 rounded-full"></span>
              <p>Custom Process Design</p>
            </div>

            <div className="flex items-center gap-3">
              <span className="w-2 h-2 bg-cyan-400 rounded-full"></span>
              <p>Fast Technical Consultation</p>
            </div>

            <div className="flex items-center gap-3">
              <span className="w-2 h-2 bg-cyan-400 rounded-full"></span>
              <p>Reliable Engineering Support</p>
            </div>
          </div>
        </div>

        {/* ===== RIGHT FORM ===== */}
        <div className="bg-white/5 backdrop-blur-lg border border-white/10 rounded-2xl p-8 shadow-2xl">

          <form className="space-y-6">

            {/* Name */}
            <div>
              <label className="text-sm text-gray-300">Full Name</label>
              <div className="relative mt-2">
                <User className="absolute left-3 top-3 text-gray-400" size={18} />
                <input
                  type="text"
                  placeholder="Enter your name"
                  className="w-full pl-10 p-3 rounded-lg bg-white/10 border border-white/20 focus:border-cyan-400 outline-none transition"
                />
              </div>
            </div>

            {/* Email */}
            <div>
              <label className="text-sm text-gray-300">Email Address</label>
              <div className="relative mt-2">
                <Mail className="absolute left-3 top-3 text-gray-400" size={18} />
                <input
                  type="email"
                  placeholder="Enter your email"
                  className="w-full pl-10 p-3 rounded-lg bg-white/10 border border-white/20 focus:border-cyan-400 outline-none transition"
                />
              </div>
            </div>

            {/* Phone */}
            <div>
              <label className="text-sm text-gray-300">Phone Number</label>
              <div className="relative mt-2">
                <Phone className="absolute left-3 top-3 text-gray-400" size={18} />
                <input
                  type="text"
                  placeholder="Enter phone number"
                  className="w-full pl-10 p-3 rounded-lg bg-white/10 border border-white/20 focus:border-cyan-400 outline-none transition"
                />
              </div>
            </div>

            {/* Message */}
            <div>
              <label className="text-sm text-gray-300">Project Details</label>
              <div className="relative mt-2">
                <MessageSquare className="absolute left-3 top-3 text-gray-400" size={18} />
                <textarea
                  rows="4"
                  placeholder="Describe your requirement"
                  className="w-full pl-10 p-3 rounded-lg bg-white/10 border border-white/20 focus:border-cyan-400 outline-none transition"
                />
              </div>
            </div>

            {/* Submit */}
            <button
              type="submit"
              className="w-full bg-gradient-to-r from-cyan-500 to-blue-500 hover:scale-[1.02] transition-transform py-3 rounded-lg font-semibold shadow-lg"
            >
              Submit Request
            </button>

          </form>
        </div>

      </div>
    </section>
  );
}
