"use client";

import { MapPin, Mail, Phone } from "lucide-react";

export default function Footer() {
  return (
    <footer className="relative bg-[#0b1220] pt-32 pb-16 overflow-hidden">

      {/* Soft Glow Background */}
      <div className="absolute -top-40 left-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-teal-500/10 blur-[160px] rounded-full -z-10" />

      <div className="max-w-7xl mx-auto px-6 lg:px-12">

        {/* TOP BIG ROW */}
        <div className="grid lg:grid-cols-2 gap-20 items-start">

          {/* LEFT SIDE — BIG BRAND */}
          <div>
            <h2 className="text-5xl sm:text-6xl font-bold leading-tight">
              KTCS
            </h2>

            <p className="text-gray-400 mt-8 text-lg leading-relaxed max-w-md">
              Krishna Techno Core Solutions.
              Building structured systems across software,
              infrastructure, and mobility ecosystems.
            </p>

            <div className="mt-10 text-gray-500 text-sm">
              © 2024 Krishna Techno Core Solutions.
              <br />
              All rights reserved.
            </div>
          </div>

          {/* RIGHT SIDE — CLEAN LINKS */}
          <div className="grid sm:grid-cols-2 gap-16">

            {/* Services */}
            <div>
              <h4 className="text-white font-semibold mb-6">
                Services
              </h4>

              <ul className="space-y-4 text-gray-400">
                <li className="hover:text-teal-400 transition cursor-pointer">
                  Software Development
                </li>
                <li className="hover:text-teal-400 transition cursor-pointer">
                  Mobile Applications
                </li>
                <li className="hover:text-teal-400 transition cursor-pointer">
                  Construction
                </li>
                <li className="hover:text-teal-400 transition cursor-pointer">
                  Restaurant Chain
                </li>
              </ul>
            </div>

            {/* Contact */}
            <div>
              <h4 className="text-white font-semibold mb-6">
                Contact
              </h4>

              <div className="space-y-6 text-gray-400">

                <div className="flex items-start gap-3">
                  <MapPin size={18} className="text-teal-400 mt-1" />
                  <p>
                    123 Tech Park, Innovation Street,
                    <br />
                    Indore, MP, India
                  </p>
                </div>

                <div className="flex items-center gap-3">
                  <Mail size={18} className="text-teal-400" />
                  <p>contact@ktcs.com</p>
                </div>

                <div className="flex items-center gap-3">
                  <Phone size={18} className="text-teal-400" />
                  <p>+91 98765 43210</p>
                </div>

              </div>

            </div>

          </div>

        </div>

        {/* Bottom Minimal Bar */}
        <div className="mt-20 pt-8 border-t border-white/10 flex justify-between flex-wrap gap-6 text-gray-500 text-sm">

          <div className="flex gap-8">
            <span className="hover:text-teal-400 transition cursor-pointer">
              Privacy Policy
            </span>
            <span className="hover:text-teal-400 transition cursor-pointer">
              Terms of Service
            </span>
          </div>

          <div>
            Designed with structure & precision.
          </div>

        </div>

      </div>
    </footer>
  );
}