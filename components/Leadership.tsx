"use client";

import { motion } from "framer-motion";

export default function Leadership() {
  return (
    <section className="relative py-40 bg-[#0b1220] overflow-hidden">

      {/* Giant Background Text */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none -z-10">
        <h1 className="text-[120px] lg:text-[200px] font-extrabold text-white/5 tracking-widest">
          IMPACT
        </h1>
      </div>

      <div className="max-w-7xl mx-auto px-6 lg:px-12 text-center">

        {/* Rotating Energy Ring */}
        <div className="relative flex items-center justify-center mb-16">

          <motion.div
            animate={{ rotate: 360 }}
            transition={{ repeat: Infinity, duration: 25, ease: "linear" }}
            className="absolute w-[420px] h-[420px] rounded-full border border-teal-400/20"
          />

          <motion.div
            animate={{ rotate: -360 }}
            transition={{ repeat: Infinity, duration: 35, ease: "linear" }}
            className="absolute w-[500px] h-[500px] rounded-full border border-cyan-400/10"
          />

          {/* Founder Core */}
          <div className="relative z-10 w-32 h-32 rounded-full bg-gradient-to-r from-cyan-500 to-teal-500 flex items-center justify-center text-3xl font-bold shadow-2xl">
            SB
          </div>

        </div>

        {/* Founder Name */}
        <h2 className="text-4xl sm:text-5xl font-bold">
          Sunil Kumar Bais
        </h2>

        <p className="text-teal-400 mt-3 text-lg">
          Founder & Chief Architect
        </p>

        {/* Energetic Statement */}
        <p className="text-gray-400 max-w-2xl mx-auto mt-8 text-lg leading-relaxed">
          Leadership is not about visibility.  
          It’s about building systems that continue to operate,
          scale, and evolve — even when you step away.
        </p>

        {/* Floating Energy Words */}
        <div className="relative mt-20 h-40">

          <motion.span
            animate={{ y: [0, -15, 0] }}
            transition={{ repeat: Infinity, duration: 4 }}
            className="absolute left-10 top-5 text-teal-400 font-medium"
          >
            Discipline
          </motion.span>

          <motion.span
            animate={{ y: [0, 20, 0] }}
            transition={{ repeat: Infinity, duration: 5 }}
            className="absolute right-10 top-10 text-cyan-400 font-medium"
          >
            Execution
          </motion.span>

          <motion.span
            animate={{ y: [0, -20, 0] }}
            transition={{ repeat: Infinity, duration: 6 }}
            className="absolute left-1/4 bottom-0 text-white/80 font-medium"
          >
            Structure
          </motion.span>

          <motion.span
            animate={{ y: [0, 15, 0] }}
            transition={{ repeat: Infinity, duration: 4.5 }}
            className="absolute right-1/4 bottom-5 text-white/70 font-medium"
          >
            Long-Term Vision
          </motion.span>

        </div>

      </div>

    </section>
  );
}