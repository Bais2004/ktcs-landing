"use client";

import { motion } from "framer-motion";

export default function CTA() {
  return (
    <section className="relative py-40 bg-[#0b1220] overflow-hidden">

      {/* Light Beam Effect */}
      <div className="absolute top-[-200px] left-1/2 -translate-x-1/2 w-[1000px] h-[600px] bg-gradient-to-r from-cyan-500/20 via-teal-500/20 to-blue-500/20 blur-[180px] rounded-full"></div>

      <div className="relative max-w-5xl mx-auto px-6 text-center">

        <motion.h2
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-5xl sm:text-6xl font-bold leading-tight"
        >
          Let’s Build Something{" "}
          <span className="bg-gradient-to-r from-cyan-400 via-teal-400 to-blue-400 bg-clip-text text-transparent">
            That Outlasts Trends
          </span>
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.8 }}
          viewport={{ once: true }}
          className="mt-8 text-lg text-gray-400 max-w-2xl mx-auto leading-relaxed"
        >
          No hype. No temporary growth spikes.
          We design operational systems that continue to perform,
          scale, and deliver measurable value over time.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4, duration: 0.8 }}
          viewport={{ once: true }}
          className="mt-14 flex justify-center"
        >
          <button className="relative px-14 py-6 rounded-xl font-semibold text-lg bg-gradient-to-r from-cyan-500 to-teal-500 shadow-2xl hover:scale-105 transition-all duration-300">
            Start a Strategic Discussion
          </button>
        </motion.div>

      </div>
    </section>
  );
}