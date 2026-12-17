import Image from "next/image";
import { profile, projects } from "@/lib/data";
import FeaturedWork from "./FeaturedWork";
import HeroZoom from "./HeroZoom";
import ScrollButton from "./ScrollButton";

export default function Hero() {
  return (
    <HeroZoom>
      <header id="hero">
        <div className="hero-meta" aria-label="At a glance">
          <span>{profile.location}</span>
          <span>BSIT · Year 3</span>
          <span className="hero-status">
            <i aria-hidden="true" />
            {profile.status}
          </span>
        </div>

        <h1 className="hero-name">
          <span className="hero-name-line">{profile.firstName}</span>
          <span className="hero-name-line indent">
            {profile.lastName}
            <span className="hero-stop">
              .<span className="hero-baseline" aria-hidden="true" />
            </span>
          </span>
        </h1>

        <div className="hero-foot">
          <figure className="hero-figure">
            <Image
              src={profile.avatar}
              alt={`Portrait of ${profile.name}`}
              width={280}
              height={340}
              priority
            />
            <figcaption>Fig. 1 — The author, Davao, 2026</figcaption>
          </figure>

          <div className="hero-lede">
            <p>{profile.heroDesc}</p>
            <div className="hero-actions">
              <ScrollButton targetId="projects" className="link-arrow">
                See the work <span aria-hidden="true">↓</span>
              </ScrollButton>
              <ScrollButton targetId="contact" className="link-plain">
                Get in touch
              </ScrollButton>
            </div>
          </div>

          <FeaturedWork title={projects[0].name} />
        </div>
      </header>
    </HeroZoom>
  );
}
