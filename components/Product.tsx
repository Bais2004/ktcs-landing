"use client";

import { motion } from "framer-motion";

export default function Product() {
  return (
    <section className="relative py-40 bg-[#0f172a] overflow-hidden">

      {/* Background Accent */}
      <div className="absolute right-[-200px] top-[-200px] w-[700px] h-[700px] bg-cyan-500/10 blur-[200px] rounded-full"></div>

      <div className="relative max-w-7xl mx-auto px-6 lg:px-12 grid lg:grid-cols-2 gap-20 items-center">

        {/* LEFT SIDE */}
        <motion.div
          initial={{ opacity: 0, x: -60 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <p className="text-sm tracking-widest text-teal-400 uppercase mb-6">
            Flagship Mobility Platform
          </p>

          <h2 className="text-5xl sm:text-6xl font-bold leading-tight">
            GaoRide
          </h2>

          <p className="text-gray-400 mt-8 text-lg leading-relaxed max-w-lg">
            A structured rural mobility ecosystem designed to
            streamline ride operations, optimize driver networks,
            and create reliable regional transport infrastructure.
          </p>

          <button className="mt-10 px-10 py-5 rounded-xl font-semibold bg-gradient-to-r from-cyan-500 to-teal-500 hover:scale-105 transition-all duration-300 shadow-xl">
            Explore Platform
          </button>
        </motion.div>

        {/* RIGHT SIDE – FEATURE PANELS */}
        <motion.div
          initial={{ opacity: 0, x: 60 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="grid gap-6"
        >
          {[
            {
              title: "Driver Network Control",
              desc: "Structured onboarding, monitoring, and operational tracking."
            },
            {
              title: "Ride Coordination Engine",
              desc: "Real-time dispatch, route logic, and system reliability."
            },
            {
              title: "Regional Scalability",
              desc: "Built architecture for district-to-state expansion."
            }
          ].map((item, index) => (
            <div
              key={index}
              className="relative p-8 rounded-2xl bg-[#111827] border border-white/10 hover:border-teal-400/40 transition-all duration-300 group"
            >
              <h3 className="text-xl font-semibold mb-3 group-hover:text-teal-400 transition">
                {item.title}
              </h3>
              <p className="text-gray-400 text-sm leading-relaxed">
                {item.desc}
              </p>
            </div>
          ))}
        </motion.div>

      </div>
    </section>
  );
}