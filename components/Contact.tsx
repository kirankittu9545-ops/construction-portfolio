"use client";

import FadeIn from "./animations/FadeIn";
import emailjs from "@emailjs/browser";
import {useState} from "react";

import {
  Phone,
  Mail,
  MapPin,
  Send,
  Clock,
  Navigation,
} from "lucide-react";

import {
  FaWhatsapp,
  FaFacebookF,
  FaInstagram,
  FaLinkedinIn,
} from "react-icons/fa";

export default function Contact() {

    const [formData, setFormData] = useState({
        name: "",
        email: "",
        phone: "",
        project: "",
        message: "",
    });
    const [loading, setLoading] = useState(false);
    
    const handleChange = (
        e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
    ) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value,
        });
    };

const handleSubmit = async (
  e: React.FormEvent<HTMLFormElement>
) => {
  e.preventDefault();

  setLoading(true);

  try {
    await emailjs.send(
      "service_17p8qla",
      "template_iinocyl",
      {
        name: formData.name,
        email: formData.email,
        phone: formData.phone,
        project: formData.project,
        message: formData.message,
      },
      "c0eQW6TvSr5rBoP0K"
    );

    alert("Thank you! Your message has been sent successfully. We'll contact you soon.");

    setFormData({
      name: "",
      email: "",
      phone: "",
      project: "",
      message: "",
    });

  } catch (error) {
    console.error(error);
    alert("Something went wrong. Please try again later.");
  }

  setLoading(false);
};
  return (
    <section id="contact" className="py-28 bg-slate-50">
      <div className="max-w-7xl mx-auto px-8">

        {/* Heading */}
        <FadeIn>
          <div className="text-center mb-20">
            <p className="uppercase tracking-[5px] text-yellow-500 font-semibold">
              Contact Us
            </p>

            <h2 className="mt-5 text-5xl lg:text-6xl font-extrabold">
              <span className="text-slate-900">Let's Start Your</span>
              <br />
              <span className="text-blue-900">Next Project</span>
            </h2>

            <p className="mt-8 text-lg text-slate-600 max-w-3xl mx-auto">
              We'd love to discuss your project. Contact us today.
            </p>
          </div>
        </FadeIn>

        <div className="grid lg:grid-cols-2 gap-14">

          {/* Left Side */}
          <FadeIn>

            <div className="space-y-10">

              {/* Phone */}
              <div className="flex gap-5">
                <div className="w-16 h-16 rounded-full bg-yellow-100 flex items-center justify-center text-yellow-600">
                  <Phone size={28}/>
                </div>

                <div>
                  <h3 className="font-bold text-2xl text-slate-900">
                    Phone
                  </h3>

                  <a
                    href="tel:+918106221028"
                    className="block mt-2 text-slate-600 hover:text-blue-900"
                  >
                    +91 81062 21028
                  </a>

                  <a
                    href="tel:+918333977873"
                    className="block text-slate-600 hover:text-blue-900"
                  >
                    +91 83339 77873
                  </a>

                </div>
              </div>

              {/* Email */}

              <div className="flex gap-5">

                <div className="w-16 h-16 rounded-full bg-yellow-100 flex items-center justify-center text-yellow-600">
                  <Mail size={28}/>
                </div>

                <div>

                  <h3 className="font-bold text-2xl text-slate-900">
                    Email
                  </h3>

                  <a
                    href="mailto:kirankumar.ch1526@gmail.com"
                    className="block mt-2 text-slate-600 hover:text-blue-900 break-all"
                  >
                    
                    kirankumar.ch1526@gmail.com
                  </a>

                </div>

              </div>

              {/* Address */}

              <div className="flex gap-5">

                <div className="w-16 h-16 rounded-full bg-yellow-100 flex items-center justify-center text-yellow-600">
                  <MapPin size={28}/>
                </div>

                <div>

                  <h3 className="font-bold text-2xl text-slate-900">
                    Office
                  </h3>

                  <p className="mt-2 text-slate-600 leading-7">
                    69-3-1/3B<br/>
                    Nalluri Satyanarayana Nagar<br/>
                    Patamata<br/>
                    Vijayawada<br/>
                    Andhra Pradesh - 520010
                  </p>

                </div>

              </div>

              {/* Business Hours */}

              <div className="flex gap-5">

                <div className="w-16 h-16 rounded-full bg-yellow-100 flex items-center justify-center text-yellow-600">
                  <Clock size={28}/>
                </div>

                <div>

                  <h3 className="font-bold text-2xl text-slate-900">
                    Business Hours
                  </h3>

                  <p className="mt-2 text-slate-600">
                    Monday - Saturday
                  </p>

                  <p className="text-slate-600">
                    9:00 AM - 6:00 PM
                  </p>

                </div>

              </div>

              {/* Buttons */}

              <div className="flex flex-wrap gap-4 pt-4">

                <a
                  href="https://maps.google.com/?q=69-3-1/3B+Nalluri+Satyanarayana+Nagar+Patamata+Vijayawada+520010"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 bg-blue-900 text-white px-6 py-3 rounded-xl hover:bg-blue-800 transition"
                >
                  <Navigation size={18}/>
                  Get Directions
                </a>

                <a
                  href="https://wa.me/918106221028"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 bg-green-600 text-white px-6 py-3 rounded-xl hover:bg-green-700 transition"
                >
                  <FaWhatsapp/>
                  WhatsApp
                </a>

              </div>

              {/* Social Icons */}

              <div className="flex gap-5 pt-5">

                <a
                  href="#"
                  className="w-12 h-12 rounded-full bg-blue-900 text-white flex items-center justify-center hover:scale-110 transition"
                >
                  <FaFacebookF/>
                </a>

                <a
                  href="#"
                  className="w-12 h-12 rounded-full bg-pink-600 text-white flex items-center justify-center hover:scale-110 transition"
                >
                  <FaInstagram/>
                </a>

                <a
                  href="#"
                  className="w-12 h-12 rounded-full bg-blue-700 text-white flex items-center justify-center hover:scale-110 transition"
                >
                  <FaLinkedinIn/>
                </a>

              </div>

            </div>

          </FadeIn>

          {/* Contact Form */}

          <FadeIn delay={0.3}>

            <form
            onSubmit={handleSubmit}
            className="bg-white rounded-3xl shadow-xl p-10 space-y-6"
            >
            <div> 
                <label className="mb-2 block text-sm font-semibold text-slate-700">
                    Full Name
                    </label>
            
              <input
               type="text"
               name="name"
               value={formData.name}
               onChange={handleChange}
               placeholder="Full Name"
               required
               className="w-full rounded-xl border border-slate-300 bg-white px-5 py-4 text-slate-900 placeholder:text-slate-500 focus:border-blue-900 focus:outline-none focus:ring-2 focus:ring-blue-900"
               />
              </div>

              <div>
                 <label className="mb-2 block text-sm font-semibold text-slate-700">
                    Email Address
                    </label>
              
             <input
             type="email"
             name="email"
             value={formData.email}
             onChange={handleChange}
             placeholder="Email Address"
             required
             className="w-full rounded-xl border border-slate-300 bg-white px-5 py-4 text-slate-900 placeholder:text-slate-500 focus:border-blue-900 focus:outline-none focus:ring-2 focus:ring-blue-900"
             />
              </div>

              <div>
                 <label className="mb-2 block text-sm font-semibold text-slate-700">
                    Phone Number
                    </label>
              
              <input
                type="tel"
                name="phone"
                value={formData.phone}
                onChange={handleChange}
                placeholder="Phone Number"
                required
                className="w-full rounded-xl border border-slate-300 bg-white px-5 py-4 text-slate-900 placeholder:text-slate-500 focus:border-blue-900 focus:outline-none focus:ring-2 focus:ring-blue-900"
                
              />
              </div>

              <div>
                 <label className="mb-2 block text-sm font-semibold text-slate-700">
                    Project Type
                    </label>
              
              <input
                type="text"
                name="project"
                value={formData.project}
                onChange={handleChange}
                placeholder="Project Type"
                required
                className="w-full rounded-xl border border-slate-300 bg-white px-5 py-4 text-slate-900 placeholder:text-slate-500 focus:border-blue-900 focus:outline-none focus:ring-2 focus:ring-blue-900"
                
              />
              </div>

              <textarea
                 rows={5}
                 name="message"
                 value={formData.message}
                 onChange={handleChange}
                 placeholder="Tell us about your project..."
                 required
                 className="w-full rounded-xl border border-slate-300 bg-white px-5 py-4 text-slate-900 placeholder:text-slate-500 focus:border-blue-900 focus:outline-none focus:ring-2 focus:ring-blue-900"
              />

              <button
              type="submit"
              disabled={loading}
              className="w-full flex justify-center items-center gap-3 bg-blue-900 text-white rounded-xl py-4 hover:bg-blue-800 transition disabled:opacity-60"
              >
                <Send size={20} />
                <span>
                  {loading ? "Sending..." : "Send Message"}
                </span>
              </button>

            </form>

          </FadeIn>

        </div>

        {/* Google Map */}

        <FadeIn delay={0.5}>

          <div className="mt-20 rounded-3xl overflow-hidden shadow-2xl">

            <iframe
              src="https://www.google.com/maps?q=69-3-1/3B,Nalluri+Satyanarayana+Nagar,Patamata,Vijayawada,520010&output=embed"
              width="100%"
              height="450"
              loading="lazy"
              className="border-0"
            ></iframe>

          </div>

        </FadeIn>

      </div>
    </section>
  );
}