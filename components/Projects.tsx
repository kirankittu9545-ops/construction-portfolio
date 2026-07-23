"use client";

import Image from "next/image";
import Link from "next/link";
import FadeIn from "./animations/FadeIn";

const projects = [
  {
    title: "Luxury Villa",
    category: "Residential",
    location: "Vijayawada",
    image: "/images/projects/villa.jpg",
  },
  {
    title: "Corporate Office",
    category: "Commercial",
    location: "Hyderabad",
    image: "/images/projects/commercial.jpg",
  },
  {
    title: "Industrial Warehouse",
    category: "Industrial",
    location: "Visakhapatnam",
    image: "/images/projects/industrial.jpg",
  },
  {
    title: "Premium Interior",
    category: "Renovation",
    location: "Guntur",
    image: "/images/projects/interior.jpg",
  },
];

export default function Projects() {
  return (
    <section id="projects" className="py-28 bg-white">
      <div className="max-w-7xl mx-auto px-8">
        {/* Heading */}
        <FadeIn>
          <div className="text-center mb-20">
            <p className="uppercase tracking-[5px] text-yellow-500 font-semibold">
              Our Projects
            </p>

            <h2 className="mt-5 text-5xl lg:text-6xl font-extrabold">
              <span className="text-slate-900">Our Latest</span>
              <br />
              <span className="text-blue-900">Construction Projects</span>
            </h2>

            <p className="mt-8 text-lg text-slate-600 max-w-3xl mx-auto leading-8">
              Every project reflects our commitment to quality,
              craftsmanship, and customer satisfaction.
            </p>
          </div>
        </FadeIn>

        {/* Project Cards */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {projects.map((project, index) => (
            <FadeIn key={index} delay={index * 0.2}>
              <div className="bg-white rounded-3xl overflow-hidden shadow-lg hover:shadow-2xl hover:-translate-y-2 transition-all duration-500 border border-slate-100">
                {/* Image */}
                <div className="relative h-64">
                  <Image
                    src={project.image}
                    alt={project.title}
                    fill
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                    className="object-cover"
                  />

                  <div className="absolute top-4 left-4 bg-yellow-400 text-black px-4 py-1 rounded-full text-sm font-semibold">
                    {project.category}
                  </div>
                </div>

                {/* Content */}
                <div className="p-6">
                  <h3 className="text-2xl font-bold text-slate-900">
                    {project.title}
                  </h3>

                  <p className="mt-2 text-slate-500">
                    📍 {project.location}
                  </p>

                  <Link
                    href="#contact"
                    className="inline-block mt-6 text-blue-900 font-semibold hover:text-yellow-500 transition-colors duration-300"
                  >
                    View Project →
                  </Link>
                </div>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}