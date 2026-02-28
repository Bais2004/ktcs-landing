"use client";

import { motion } from "framer-motion";

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center bg-[#0b1220] overflow-hidden px-4">

      {/* Glow */}
      <div className="absolute w-[400px] sm:w-[700px] h-[400px] sm:h-[700px] bg-gradient-to-r from-cyan-500/20 to-teal-500/20 blur-[140px] sm:blur-[180px] rounded-full"></div>

      {/* Floating Bubbles */}
      <div className="absolute inset-0 pointer-events-none">

        <motion.div
          animate={{ y: [0, -20, 0] }}
          transition={{ duration: 8, repeat: Infinity }}
          className="absolute top-10 sm:top-20 left-4 sm:left-10 w-16 sm:w-24 h-16 sm:h-24 bg-cyan-500/30 rounded-full blur-xl sm:blur-2xl"
        />

        <motion.div
          animate={{ y: [0, 20, 0] }}
          transition={{ duration: 6, repeat: Infinity }}
          className="absolute bottom-20 sm:bottom-32 right-6 sm:right-20 w-20 sm:w-32 h-20 sm:h-32 bg-teal-500/30 rounded-full blur-xl sm:blur-2xl"
        />

      </div>

      <div className="relative max-w-5xl mx-auto text-center">

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-xs sm:text-sm tracking-[0.3em] text-teal-400 uppercase mb-4 sm:mb-6"
        >
          Krishna Techno Core Solutions
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-3xl sm:text-5xl lg:text-7xl font-extrabold leading-tight"
        >
          Built on{" "}
          <span className="bg-gradient-to-r from-cyan-400 via-teal-400 to-blue-400 bg-clip-text text-transparent">
            Discipline
          </span>
          <br />
          Designed for Scale.
        </motion.h1>

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.8 }}
          className="mt-6 sm:mt-10 space-y-2 sm:space-y-3 text-gray-400 text-base sm:text-lg"
        >
          <p>Infrastructure Execution.</p>
          <p>Enterprise Systems.</p>
          <p>Mobility Platforms.</p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4, duration: 0.8 }}
          className="mt-8 sm:mt-12"
        >
          <button className="px-8 sm:px-12 py-4 sm:py-5 text-sm sm:text-base rounded-xl font-semibold bg-gradient-to-r from-cyan-500 to-teal-500 shadow-2xl hover:scale-105 transition-all duration-300">
            Start Building
          </button>
        </motion.div>

      </div>

    </section>
  );
}