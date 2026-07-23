"use client";

import Image from "next/image";
import Link from "next/link";
import { CheckCircle } from "lucide-react";
import FadeIn from "./animations/FadeIn";

export default function About() {
  return (
    <section id="about" className="py-28 bg-white">
      <div className="max-w-7xl mx-auto px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left Image */}
          <FadeIn>
            <div>
              <Image
                src="/images/about.jpg"
                alt="KPK Constructions"
                width={600}
                height={700}
                className="rounded-3xl shadow-2xl object-cover w-full"
              />
            </div>
          </FadeIn>

          {/* Right Content */}
          <div>
            <FadeIn>
              <p className="uppercase tracking-[5px] text-yellow-500 font-semibold">
                ABOUT US
              </p>
            </FadeIn>

            <FadeIn delay={0.2}>
              <h2 className="mt-5 text-5xl lg:text-6xl font-extrabold leading-tight">
                <span className="text-slate-900">
                  Building Quality
                </span>

                <br />

                <span className="text-blue-900">
                  That Lasts for Generations
                </span>
              </h2>
            </FadeIn>

            <FadeIn delay={0.3}>
              <p className="mt-8 text-lg leading-8 text-slate-600">
                <strong>KPK Constructions</strong> is committed to delivering
                exceptional residential, commercial, industrial, and renovation
                projects with uncompromising quality, innovative engineering,
                and complete customer satisfaction. We combine modern
                construction techniques, skilled professionals, and
                premium-quality materials to create structures that stand the
                test of time.
              </p>
            </FadeIn>

            <FadeIn delay={0.4}>
              <div className="mt-10 space-y-6">
                <div className="flex items-center gap-4">
                  <CheckCircle
                    className="text-yellow-500 flex-shrink-0"
                    size={24}
                  />
                  <span className="text-slate-800 text-lg font-medium">
                    Trusted Construction Partner
                  </span>
                </div>

                <div className="flex items-center gap-4">
                  <CheckCircle
                    className="text-yellow-500 flex-shrink-0"
                    size={24}
                  />
                  <span className="text-slate-800 text-lg font-medium">
                    Residential & Commercial Projects
                  </span>
                </div>

                <div className="flex items-center gap-4">
                  <CheckCircle
                    className="text-yellow-500 flex-shrink-0"
                    size={24}
                  />
                  <span className="text-slate-800 text-lg font-medium">
                    Industrial Infrastructure
                  </span>
                </div>

                <div className="flex items-center gap-4">
                  <CheckCircle
                    className="text-yellow-500 flex-shrink-0"
                    size={24}
                  />
                  <span className="text-slate-800 text-lg font-medium">
                    Quality & On-Time Delivery
                  </span>
                </div>
              </div>
            </FadeIn>

            <FadeIn delay={0.5}>
              <Link
                href="#services"
                className="inline-block mt-10 rounded-xl bg-blue-900 px-8 py-4 font-semibold text-white shadow-lg transition-all duration-300 hover:-translate-y-1 hover:bg-blue-800 hover:shadow-xl"
              >
                Learn More
              </Link>
            </FadeIn>
          </div>
        </div>
      </div>
    </section>
  );
}