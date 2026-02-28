"use client";

import { motion } from "framer-motion";
import { useEffect, useState } from "react";

function Counter({ end, suffix = "" }: { end: number; suffix?: string }) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    let start = 0;
    const duration = 1500;
    const increment = end / (duration / 16);

    const counter = setInterval(() => {
      start += increment;
      if (start >= end) {
        setCount(end);
        clearInterval(counter);
      } else {
        setCount(Math.floor(start));
      }
    }, 16);

    return () => clearInterval(counter);
  }, [end]);

  return (
    <span>
      {count}
      {suffix}
    </span>
  );
}

export default function Stats() {
  return (
    <section className="py-24 bg-[#0e1627] relative overflow-hidden">

      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(20,184,166,0.1),transparent_60%)] -z-10"></div>

      <div className="max-w-7xl mx-auto px-6 lg:px-12">

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true }}
          className="grid grid-cols-2 md:grid-cols-4 gap-10 text-center"
        >

          <div className="group cursor-pointer">
            <p className="text-4xl font-bold text-white group-hover:text-teal-400 transition">
              <Counter end={4} suffix="+" />
            </p>
            <p className="text-gray-400 mt-2 text-sm tracking-wide uppercase">
              Years Experience
            </p>
          </div>

          <div className="group cursor-pointer">
            <p className="text-4xl font-bold text-white group-hover:text-teal-400 transition">
              <Counter end={3} />
            </p>
            <p className="text-gray-400 mt-2 text-sm tracking-wide uppercase">
              Core Industries
            </p>
          </div>

          <div className="group cursor-pointer">
            <p className="text-4xl font-bold text-white group-hover:text-teal-400 transition">
              <Counter end={50} suffix="+" />
            </p>
            <p className="text-gray-400 mt-2 text-sm tracking-wide uppercase">
              Projects Delivered
            </p>
          </div>

          <div className="group cursor-pointer">
            <p className="text-4xl font-bold text-white group-hover:text-teal-400 transition">
              <Counter end={100} suffix="%" />
            </p>
            <p className="text-gray-400 mt-2 text-sm tracking-wide uppercase">
              Client Satisfaction
            </p>
          </div>

        </motion.div>

      </div>

    </section>
  );
}