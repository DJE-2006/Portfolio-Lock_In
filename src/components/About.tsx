import Image from "next/image";
import { profile, stack, stats } from "@/lib/data";

export default function About() {
  return (
    <section id="about">
      <div className="about-grid">
        <div className="about-visual reveal-left">
          <div className="about-card">
            <div className="avatar-ring">
              <div className="avatar-inner">
                {profile.avatar ? (
                  <Image
                    src={profile.avatar}
                    alt={`Portrait of ${profile.name}`}
                    width={240}
                    height={240}
                    priority
                    unoptimized={profile.avatar.endsWith(".svg")}
                  />
                ) : (
                  profile.initials
                )}
              </div>
            </div>
            <div className="about-identity">
              <div className="about-name">{profile.name}</div>
              <div className="about-role">{profile.role}</div>
              <div className="open-badge">
                <span className="open-badge-dot"></span>Open to Work
              </div>
            </div>
            <div className="about-stats">
              {stats.map((stat) => (
                <div key={stat.label} className="stat-box">
                  <div className="stat-num">{stat.value}</div>
                  <div className="stat-label">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
        <div className="about-text reveal-right">
          <div className="section-label">About Me</div>
          <h2 className="section-title">
            Turning ideas into <span className="grad-text">digital reality</span>
          </h2>
          <p>
            I&apos;m Dhruv, a 3rd-year BSIT student at Holy Cross of Davao College with a deep
            passion for web development, AI automation, and creating seamless digital experiences. My journey started with curiosity — tinkering
            with code late at night — and evolved into a mission to build things that actually
            matter.
          </p>
          <p>
            I blend technical skill with design intuition to craft products that are not only
            functional but genuinely delightful to use. Whether it&apos;s a full-stack app, an AI
            workflow, or a sleek landing page — I bring 100% to every project.
          </p>
          <div className="stack-row">
            {stack.map((item) => (
              <span key={item} className="stack-chip">
                {item}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
