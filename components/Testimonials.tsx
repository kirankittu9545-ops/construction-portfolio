"use client";

import { Star, Quote } from "lucide-react";
import FadeIn from "./animations/FadeIn";

const testimonials = [
  {
    name: "Ramesh Kumar",
    role: "Home Owner",
    review:
      "Mallamma Constructions delivered our dream home on time with exceptional quality. The team was professional, transparent, and highly skilled throughout the project.",
  },
  {
    name: "Priya Reddy",
    role: "Business Owner",
    review:
      "Their attention to detail and commitment to deadlines impressed us. Our commercial building exceeded our expectations in every aspect.",
  },
  {
    name: "Suresh Naidu",
    role: "Industrial Client",
    review:
      "Outstanding service from planning to execution. We highly recommend Mallamma Constructions for industrial and infrastructure projects.",
  },
];

export default function Testimonials() {
  return (
    <section id="testimonials" className="py-28 bg-slate-50">
      <div className="max-w-7xl mx-auto px-8">

        {/* Heading */}
        <FadeIn>
          <div className="text-center mb-20">
            <p className="uppercase tracking-[5px] text-yellow-500 font-semibold">
              Testimonials
            </p>

            <h2 className="mt-5 text-5xl lg:text-6xl font-extrabold">
              <span className="text-slate-900">
                What Our
              </span>
              <br />
              <span className="text-blue-900">
                Clients Say
              </span>
            </h2>

            <p className="mt-8 text-lg text-slate-600 max-w-3xl mx-auto leading-8">
              Customer satisfaction is our greatest achievement. Here's what our
              valued clients have to say about working with Mallamma
              Constructions.
            </p>
          </div>
        </FadeIn>

        {/* Cards */}
        <div className="grid lg:grid-cols-3 gap-8">

          {testimonials.map((client, index) => (
            <FadeIn key={index} delay={index * 0.2}>

              <div className="bg-white rounded-3xl shadow-lg p-8 border border-slate-100 hover:-translate-y-2 hover:shadow-2xl transition-all duration-300 h-full">

                <Quote className="text-yellow-500 mb-6" size={40} />

                <div className="flex mb-5">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      size={20}
                      className="fill-yellow-400 text-yellow-400"
                    />
                  ))}
                </div>

                <p className="text-slate-600 leading-8 italic">
                  "{client.review}"
                </p>

                <div className="mt-8 border-t pt-6">
                  <h3 className="text-xl font-bold text-slate-900">
                    {client.name}
                  </h3>

                  <p className="text-blue-900 font-medium">
                    {client.role}
                  </p>
                </div>

              </div>

            </FadeIn>
          ))}

        </div>

      </div>
    </section>
  );
}