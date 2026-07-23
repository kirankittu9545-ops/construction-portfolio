"use client";

import {
  ShieldCheck,
  Clock3,
  BadgeCheck,
  Users,
  Handshake,
  Wallet,
} from "lucide-react";

import FadeIn from "./animations/FadeIn";

const features = [
  {
    icon: <BadgeCheck size={34} />,
    title: "Premium Quality",
    description:
      "Every project is completed using quality materials and proven construction practices.",
  },
  {
    icon: <Clock3 size={34} />,
    title: "On-Time Delivery",
    description:
      "We carefully plan every project to deliver within the committed timeline.",
  },
  {
    icon: <Users size={34} />,
    title: "Experienced Team",
    description:
      "Our skilled engineers and workforce deliver reliable construction solutions.",
  },
  {
    icon: <ShieldCheck size={34} />,
    title: "Safety First",
    description:
      "Strict safety standards are followed throughout every phase of construction.",
  },
  {
    icon: <Wallet size={34} />,
    title: "Transparent Pricing",
    description:
      "Clear quotations with no hidden costs and complete project transparency.",
  },
  {
    icon: <Handshake size={34} />,
    title: "Customer Satisfaction",
    description:
      "Building long-term relationships through trust, quality, and excellent service.",
  },
];

const stats = [
  {
    number: "100+",
    label: "Projects Completed",
  },
  {
    number: "50+",
    label: "Happy Clients",
  },
  {
    number: "10+",
    label: "Years Experience",
  },
  {
    number: "25+",
    label: "Expert Engineers",
  },
];

export default function WhyChooseUs() {
  return (
    <section id="why-us" className="py-28 bg-slate-900">

      <div className="max-w-7xl mx-auto px-8">

        <FadeIn>
          <div className="text-center mb-20">

            <p className="uppercase tracking-[5px] text-yellow-400 font-semibold">
              Why Choose Us
            </p>

            <h2 className="mt-5 text-5xl lg:text-6xl font-extrabold">
              <span className="text-white">
                Why Choose
              </span>

              <br />

              <span className="text-yellow-400">
                KPK Constructions
              </span>
            </h2>

            <p className="mt-8 text-lg text-slate-300 max-w-3xl mx-auto leading-8">
              We build more than structures. We build trust through quality,
              innovation, timely delivery, and lasting client relationships.
            </p>

          </div>
        </FadeIn>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">

          {features.map((feature, index) => (

            <FadeIn key={index} delay={index * 0.15}>

              <div className="rounded-3xl bg-slate-800 border border-slate-700 p-8 hover:-translate-y-3 hover:border-yellow-400 transition-all duration-300 h-full">

                <div className="w-16 h-16 rounded-full bg-yellow-400 flex items-center justify-center text-slate-900 mb-6">
                  {feature.icon}
                </div>

                <h3 className="text-2xl font-bold text-white mb-4">
                  {feature.title}
                </h3>

                <p className="text-slate-300 leading-8">
                  {feature.description}
                </p>

              </div>

            </FadeIn>

          ))}

        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 mt-20">

          {stats.map((stat, index) => (

            <FadeIn key={index} delay={0.8 + index * 0.15}>

              <div className="rounded-2xl border border-slate-700 bg-slate-800 py-8 text-center">

                <h3 className="text-5xl font-extrabold text-yellow-400">
                  {stat.number}
                </h3>

                <p className="mt-3 text-slate-300">
                  {stat.label}
                </p>

              </div>

            </FadeIn>

          ))}

        </div>

      </div>

    </section>
  );
}