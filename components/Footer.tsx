"use client";

import Link from "next/link";
import {
  Phone,
  Mail,
  MapPin,
} from "lucide-react";

import {
  FaFacebookF,
  FaInstagram,
  FaLinkedinIn,
} from "react-icons/fa";

export default function Footer() {
  return (
    <footer className="bg-slate-950 text-white">
      {/* Main Footer */}
      <div className="max-w-7xl mx-auto px-8 py-20">
        <div className="grid lg:grid-cols-4 md:grid-cols-2 gap-12">
          {/* Company */}
          <div>
            <h2 className="text-3xl font-extrabold">
              KPK
            </h2>

            <p className="text-yellow-400 tracking-[4px] font-semibold">
              CONSTRUCTIONS
            </p>

            <p className="mt-6 text-slate-300 leading-8">
              Delivering premium residential, commercial, industrial, and
              renovation projects with quality, innovation, integrity, and
              trust. At KPK Constructions, we build structures that stand the
              test of time while exceeding client expectations.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-xl font-bold mb-6">
              Quick Links
            </h3>

            <ul className="space-y-4">
              <li>
                <Link href="#home" className="hover:text-yellow-400 transition">
                  Home
                </Link>
              </li>

              <li>
                <Link href="#about" className="hover:text-yellow-400 transition">
                  About
                </Link>
              </li>

              <li>
                <Link href="#services" className="hover:text-yellow-400 transition">
                  Services
                </Link>
              </li>

              <li>
                <Link href="#projects" className="hover:text-yellow-400 transition">
                  Projects
                </Link>
              </li>

              <li>
                <Link href="#contact" className="hover:text-yellow-400 transition">
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-xl font-bold mb-6">
              Contact
            </h3>

            <div className="space-y-5">
              <div className="flex gap-3">
                <Phone size={18} className="text-yellow-400 mt-1" />
                <div>
                  <p>+91 81062 21028</p>
                  <p>+91 83339 77873</p>
                </div>
              </div>

              <div className="flex gap-3">
                <Mail size={18} className="text-yellow-400 mt-1" />
                <p className="break-all">
                  kirankumar.ch1526@gmail.com
                </p>
              </div>

              <div className="flex gap-3">
                <MapPin size={18} className="text-yellow-400 mt-1" />

                <p>
                  69-3-1/3B,
                  Nalluri Satyanarayana Nagar,
                  Patamata,
                  Vijayawada,
                  Andhra Pradesh - 520010
                </p>
              </div>
            </div>
          </div>

          {/* Social */}
          <div>
            <h3 className="text-xl font-bold mb-6">
              Follow Us
            </h3>

            <div className="flex gap-4">
              <a
                href="#"
                className="w-12 h-12 rounded-full bg-slate-800 flex items-center justify-center hover:bg-yellow-400 hover:text-black transition"
              >
                <FaFacebookF size={20} />
              </a>

              <a
                href="#"
                className="w-12 h-12 rounded-full bg-slate-800 flex items-center justify-center hover:bg-yellow-400 hover:text-black transition"
              >
                <FaInstagram size={20} />
              </a>

              <a
                href="#"
                className="w-12 h-12 rounded-full bg-slate-800 flex items-center justify-center hover:bg-yellow-400 hover:text-black transition"
              >
                <FaLinkedinIn size={20} />
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom */}
      <div className="border-t border-slate-800">
        <div className="max-w-7xl mx-auto px-8 py-6 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-slate-400 text-center">
            © 2026 KPK Constructions. All Rights Reserved.
          </p>

          <p className="text-slate-400 text-center">
            Designed & Developed by KPK Constructions
          </p>
        </div>
      </div>
    </footer>
  );
}