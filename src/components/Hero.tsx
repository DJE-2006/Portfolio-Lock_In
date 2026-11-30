import { profile, typewriterPhrases } from "@/lib/data";
import ParticlesCanvas from "./ParticlesCanvas";
import ScrollButton from "./ScrollButton";
import SocialIcons from "./SocialIcons";
import Typewriter from "./Typewriter";

export default function Hero() {
  return (
    <div id="hero">
      <ParticlesCanvas />
      <div className="hero-content">
        <div className="hero-badge">
          <span></span>Available for opportunities
        </div>
        <h1 className="hero-name">
          <span className="grad" id="hero-name-text">
            {profile.name}
          </span>
        </h1>
        <Typewriter phrases={typewriterPhrases} />
        <p className="hero-desc">{profile.heroDesc}</p>
        <div className="hero-btns">
          <ScrollButton targetId="projects" className="btn-primary">
            View Projects →
          </ScrollButton>
          <ScrollButton targetId="contact" className="btn-secondary">
            Contact Me
          </ScrollButton>
        </div>
        <SocialIcons />
      </div>
      <div className="hero-scroll">
        <div className="scroll-line"></div>
        <span>scroll</span>
      </div>
    </div>
  );
}
