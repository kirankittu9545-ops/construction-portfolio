"use client";

import Link from "next/link";
import FadeIn from "./animations/FadeIn";

export default function Hero() {
  return (
    <section
      id="home"
      className="relative min-h-screen pt-24 flex items-center justify-center bg-cover bg-center"
      style={{
        backgroundImage: "url('/images/hero.jpg')",
      }}
    >
      {/* Dark Overlay */}
      <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/60 to-black/30"></div>

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-8 text-center text-white">
        {/* Small Heading */}
        <FadeIn>
          <p className="uppercase tracking-[6px] text-yellow-400 font-semibold">
            Building Trust Since Day One
          </p>
        </FadeIn>

        {/* Main Heading */}
        <FadeIn delay={0.2}>
          <h1 className="mt-6 text-5xl md:text-7xl lg:text-8xl font-extrabold leading-tight">
            KPK
            <br />
            <span className="text-yellow-400">
              Constructions
            </span>
          </h1>
        </FadeIn>

        {/* Description */}
        <FadeIn delay={0.4}>
          <p className="mt-8 text-lg md:text-xl text-gray-200 max-w-3xl mx-auto leading-8">
            Delivering premium residential, commercial, industrial, and
            renovation projects with unmatched quality, innovation, and
            commitment to excellence.
          </p>
        </FadeIn>

        {/* Buttons */}
        <FadeIn delay={0.6}>
          <div className="mt-10 flex flex-col sm:flex-row justify-center gap-6">
            <Link
              href="#projects"
              className="bg-yellow-400 text-black px-8 py-4 rounded-xl font-semibold hover:bg-yellow-300 transition-all duration-300 hover:-translate-y-1 shadow-xl"
            >
              View Projects
            </Link>

            <Link
              href="#contact"
              className="border-2 border-white px-8 py-4 rounded-xl font-semibold hover:bg-white hover:text-black transition-all duration-300 hover:-translate-y-1"
            >
              Get a Free Quote
            </Link>
          </div>
        </FadeIn>

        {/* Statistics */}
        <FadeIn delay={0.8}>
          <div className="mt-16 flex flex-wrap justify-center gap-10 md:gap-16">
            <div>
              <h3 className="text-4xl font-bold text-yellow-400">
                100+
              </h3>
              <p className="mt-2 text-gray-300">
                Projects Completed
              </p>
            </div>

            <div>
              <h3 className="text-4xl font-bold text-yellow-400">
                50+
              </h3>
              <p className="mt-2 text-gray-300">
                Happy Clients
              </p>
            </div>

            <div>
              <h3 className="text-4xl font-bold text-yellow-400">
                10+
              </h3>
              <p className="mt-2 text-gray-300">
                Years Experience
              </p>
            </div>
          </div>
        </FadeIn>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce z-10">
        <div className="w-7 h-12 border-2 border-white rounded-full flex justify-center">
          <div className="w-1.5 h-3 bg-white rounded-full mt-2"></div>
        </div>
      </div>
    </section>
  );
}