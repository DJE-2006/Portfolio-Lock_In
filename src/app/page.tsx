import About from "@/components/About";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import Hero from "@/components/Hero";
import Intro from "@/components/Intro";
import Nav from "@/components/Nav";
import Projects from "@/components/Projects";
import RevealObserver from "@/components/RevealObserver";
import ScrollProgress from "@/components/ScrollProgress";
import SmoothScroll from "@/components/SmoothScroll";
import Services from "@/components/Services";
import Skills from "@/components/Skills";
import Testimonials from "@/components/Testimonials";
import Timeline from "@/components/Timeline";
import Trip from "@/components/Trip";
import { testimonials } from "@/lib/data";

const GlowLine = () => <div className="glow-line" />;

export default function Home() {
  return (
    <>
      <Intro />
      <SmoothScroll />
      <ScrollProgress />
      <Nav />
      <Hero />
      <GlowLine />
      <About />
      <GlowLine />
      <Skills />
      <GlowLine />
      <Projects />
      <GlowLine />
      <Timeline />
      <GlowLine />
      <Trip />
      <GlowLine />
      <Services />
      <GlowLine />
      {testimonials.length > 0 && (
        <>
          <Testimonials />
          <GlowLine />
        </>
      )}
      <Contact />
      <Footer />
      <RevealObserver />
    </>
  );
}
