import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Services from "@/components/Services";
import Projects from "@/components/Projects";
import WhyChooseUs from "@/components/WhyChooseUs";
import Testimonials from "@/components/Testimonials";
import CallToAction from "@/components/CallToAction";
import Footer from "@/components/Footer";
import Contact from "@/components/Contact";
import FloatingButtons from "@/components/FloatingButtons";
export default function Home() {
    return (
      <>
        <Navbar />
        <Hero />
        <About />
        <Services />
        <Projects />
        <WhyChooseUs />
        <Testimonials />
        <CallToAction />
        <Contact />
        <Footer />
        <FloatingButtons />
      </> 
    );
}