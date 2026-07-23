"use client";

import Link from "next/link";
import { Home, Building2, Factory, Paintbrush } from "lucide-react";
import FadeIn from "./animations/FadeIn";

const services = [
  {
    icon: <Home size={36} />,
    title: "Residential Construction",
    description:
      "Custom homes, villas, apartments, and residential developments built with exceptional quality.",
  },
  {
    icon: <Building2 size={36} />,
    title: "Commercial Construction",
    description:
      "Office buildings, shopping complexes, hospitals, educational institutions, and commercial spaces.",
  },
  {
    icon: <Factory size={36} />,
    title: "Industrial Projects",
    description:
      "Factories, warehouses, manufacturing facilities, and industrial infrastructure solutions.",
  },
  {
    icon: <Paintbrush size={36} />,
    title: "Interior & Renovation",
    description:
      "Interior design, remodeling, renovation, and complete turnkey finishing services.",
  },
];

export default function Services() {
  return (
    <section id="services" className="py-28 bg-slate-50">
      <div className="max-w-7xl mx-auto px-8">
        {/* Heading */}
        <FadeIn>
          <div className="text-center mb-20">
            <p className="uppercase tracking-[5px] text-yellow-500 font-semibold">
              Our Services
            </p>

            <h2 className="mt-5 text-5xl lg:text-6xl font-extrabold">
              <span className="text-slate-900">
                Building Excellence
              </span>

              <br />

              <span className="text-blue-900">
                Across Every Project
              </span>
            </h2>

            <p className="mt-8 text-lg text-slate-600 max-w-3xl mx-auto leading-8">
              We provide complete construction solutions with quality,
              innovation, and customer satisfaction at every stage of every
              project.
            </p>
          </div>
        </FadeIn>

        {/* Service Cards */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {services.map((service, index) => (
            <FadeIn key={index} delay={index * 0.2}>
              <div className="bg-white rounded-3xl p-8 shadow-lg border border-slate-100 hover:-translate-y-3 hover:shadow-2xl transition-all duration-500 h-full flex flex-col">
                {/* Icon */}
                <div className="w-20 h-20 rounded-full bg-yellow-100 text-yellow-600 flex items-center justify-center mb-8 transition-transform duration-300 hover:scale-110">
                  {service.icon}
                </div>

                {/* Title */}
                <h3 className="text-2xl font-bold text-slate-900 mb-5">
                  {service.title}
                </h3>

                {/* Description */}
                <p className="text-slate-600 leading-8 flex-grow">
                  {service.description}
                </p>

                {/* Button */}
                <Link
                  href="#contact"
                  className="mt-8 inline-block text-blue-900 font-semibold hover:text-yellow-500 transition duration-300"
                >
                  Read More →
                </Link>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}