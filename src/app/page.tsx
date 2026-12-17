import About from "@/components/About";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import Hero from "@/components/Hero";
import IntroLoader from "@/components/IntroLoader";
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

export default function Home() {
  return (
    <>
      <IntroLoader />
      <SmoothScroll />
      <ScrollProgress />
      <Nav />
      <main>
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Timeline />
        <Trip />
        <Services />
        <Testimonials />
        <Contact />
      </main>
      <Footer />
      <RevealObserver />
    </>
  );
}
