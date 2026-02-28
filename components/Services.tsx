"use client";

import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import AccentLine from "@/components/AccentLine";

export default function Services() {
  return (
    <section className="py-28 bg-[#0b1220] relative">

      <div className="max-w-7xl mx-auto px-6 lg:px-12">

        {/* Accent Line */}
        <div className="mb-12">
          <AccentLine />
        </div>

        {/* Section Heading */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true }}
          className="text-center mb-20"
        >
          <h2 className="text-4xl sm:text-5xl font-bold">
            Our Core <span className="gradient-text">Expertise</span>
          </h2>
          <p className="text-gray-400 mt-4 max-w-2xl mx-auto">
            Three focused verticals. Structured execution. Real-world deployment.
          </p>
        </motion.div>

        {/* Cards Grid */}
        <div className="grid md:grid-cols-3 gap-10">

          {/* Card 1 */}
          <motion.div
            whileHover={{ y: -10 }}
            transition={{ type: "spring", stiffness: 200 }}
            className="group relative bg-[#111827] border border-white/10 rounded-3xl p-8 transition-all duration-500 hover:border-teal-400/40 hover:shadow-2xl hover:shadow-teal-500/10"
          >
            <div className="mb-6 text-3xl">🏗</div>
            <h3 className="text-2xl font-semibold mb-4">
              Construction Systems
            </h3>
            <p className="text-gray-400 mb-6">
              Infrastructure planning, project coordination,
              execution oversight, and scalable operational workflows.
            </p>

            <div className="flex items-center text-teal-400 font-medium">
              Learn More
              <ArrowUpRight
                className="ml-2 transition-transform group-hover:translate-x-2 group-hover:-translate-y-2"
                size={18}
              />
            </div>
          </motion.div>

          {/* Card 2 */}
          <motion.div
            whileHover={{ y: -10 }}
            transition={{ type: "spring", stiffness: 200 }}
            className="group relative bg-[#111827] border border-white/10 rounded-3xl p-8 transition-all duration-500 hover:border-teal-400/40 hover:shadow-2xl hover:shadow-teal-500/10"
          >
            <div className="mb-6 text-3xl">💻</div>
            <h3 className="text-2xl font-semibold mb-4">
              Enterprise Software
            </h3>
            <p className="text-gray-400 mb-6">
              Web platforms, internal automation tools,
              scalable backend systems, and digital infrastructure.
            </p>

            <div className="flex items-center text-teal-400 font-medium">
              Learn More
              <ArrowUpRight
                className="ml-2 transition-transform group-hover:translate-x-2 group-hover:-translate-y-2"
                size={18}
              />
            </div>
          </motion.div>

          {/* Card 3 */}
          <motion.div
            whileHover={{ y: -10 }}
            transition={{ type: "spring", stiffness: 200 }}
            className="group relative bg-[#111827] border border-white/10 rounded-3xl p-8 transition-all duration-500 hover:border-teal-400/40 hover:shadow-2xl hover:shadow-teal-500/10"
          >
            <div className="mb-6 text-3xl">🚗</div>
            <h3 className="text-2xl font-semibold mb-4">
              GaoRide Platform
            </h3>
            <p className="text-gray-400 mb-6">
              A rural mobility ecosystem enabling reliable ride booking,
              driver coordination, and scalable transport access.
            </p>

            <div className="flex items-center text-teal-400 font-medium">
              Learn More
              <ArrowUpRight
                className="ml-2 transition-transform group-hover:translate-x-2 group-hover:-translate-y-2"
                size={18}
              />
            </div>
          </motion.div>

        </div>

      </div>

    </section>
  );
}