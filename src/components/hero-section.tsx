import Image from "next/image";
import { personal } from "@/config/personal";
import { Linkedin } from "./brand-icons";
import { StarField } from "./star-field";

export function HeroSection() {
  return (
    <section id="home" className="hero-section" aria-label="Introduction">
      <div className="hero-background">
        <Image src="/images/hero-background.webp" alt="" fill preload quality={88} sizes="100vw" />
      </div>
      <div className="hero-shade" />
      <div className="space-depth" aria-hidden="true">
        <div className="far-stars" />
        <div className="near-stars" />
        <div className="meteor" />
      </div>
      <StarField />
      <div className="hero-inner">
        <div className="hero-copy">
          <h1><span>GOWRI</span><span>SHANKAR M</span></h1>
          <div className="gold-divider" aria-hidden="true" />
          <p className="hero-identity">
            {personal.identity.map((role, index) => (
              <span key={role}>{index > 0 && <i aria-hidden="true">·</i>}{role}</span>
            ))}
          </p>
          <div className="hero-socials">
            <a href={personal.socials.linkedin} target="_blank" rel="noopener noreferrer" aria-label="Gowri Shankar M on LinkedIn">
              <Linkedin aria-hidden="true" />
            </a>
            {personal.socials.researchgate && (
              <a href={personal.socials.researchgate} target="_blank" rel="noopener noreferrer" aria-label="Gowri Shankar M on ResearchGate">
                <span aria-hidden="true">R<sup>G</sup></span>
              </a>
            )}
          </div>
        </div>
        <div className="portrait-frame">
          <Image
            src={personal.portrait}
            alt="Gowri Shankar M holding the runner-up prize at the Global Ocean Hackathon"
            fill
            loading="eager"
            sizes="(max-width: 600px) 245px, (max-width: 1400px) 32vw, 460px"
            className="portrait"
          />
        </div>
      </div>
    </section>
  );
}
