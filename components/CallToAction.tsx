"use client";

import Link from "next/link";
import FadeIn from "./animations/FadeIn";

export default function CallToAction() {
  return (
    <section className="relative py-28 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-r from-blue-900 via-blue-800 to-slate-900"></div>

      {/* Overlay */}
      <div className="absolute inset-0 bg-black/20"></div>

      {/* Decorative Circles */}
      <div className="absolute -top-24 -left-24 w-72 h-72 bg-yellow-400/10 rounded-full blur-3xl"></div>
      <div className="absolute -bottom-24 -right-24 w-72 h-72 bg-white/10 rounded-full blur-3xl"></div>

      <div className="relative max-w-5xl mx-auto px-8 text-center text-white">
        <FadeIn>
          <p className="uppercase tracking-[5px] text-yellow-400 font-semibold">
            Let's Build Together
          </p>
        </FadeIn>

        <FadeIn delay={0.2}>
          <h2 className="mt-5 text-5xl lg:text-6xl font-extrabold leading-tight">
            Ready to Build Your
            <br />
            <span className="text-yellow-400">Dream Project?</span>
          </h2>
        </FadeIn>

        <FadeIn delay={0.4}>
          <p className="mt-8 text-lg text-gray-200 leading-8 max-w-3xl mx-auto">
            Whether you're planning a residential, commercial, industrial, or
            renovation project, our experienced team is ready to bring your
            vision to life with quality, innovation, and timely delivery.
          </p>
        </FadeIn>

        <FadeIn delay={0.6}>
          <div className="mt-12 flex flex-col sm:flex-row justify-center gap-6">
            {/* Free Consultation */}
            <Link
              href="#contact"
              className="bg-yellow-400 text-black px-8 py-4 rounded-xl font-semibold hover:bg-yellow-300 transition-all duration-300 hover:-translate-y-1 shadow-xl"
            >
              Request Free Consultation
            </Link>

            {/* Call Button */}
            <a
              href="tel:+918106221028"
              className="border-2 border-white px-8 py-4 rounded-xl font-semibold hover:bg-white hover:text-blue-900 transition-all duration-300 hover:-translate-y-1"
            >
              Call Us Today
            </a>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}