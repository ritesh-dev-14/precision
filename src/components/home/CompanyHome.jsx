import { useEffect, useRef, useState } from "react";
import { ArrowDown, ArrowRight, ArrowUpRight } from "lucide-react";
import { Link } from "react-router-dom";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import industrialWide from "../../assets/cinema/industrial-wide.webp";
import machiningDetail from "../../assets/cinema/process-machining.webp";
import materialMacro from "../../assets/cinema/material-macro.webp";
import {
  approach,
  commitments,
  company,
  mission,
  vision,
} from "../../data/company";
import "../../styles/company-home.css";

gsap.registerPlugin(ScrollTrigger);

const heroBackgrounds = [
  { src: industrialWide, label: "Rolling mill" },
  { src: machiningDetail, label: "Precision machining" },
  { src: materialMacro, label: "Material surface" },
];

function SectionLabel({ number, children, light = false }) {
  return (
    <p className={`company-home__label${light ? " company-home__label--light" : ""}`}>
      <span>{number}</span>
      <span aria-hidden="true" />
      {children}
    </p>
  );
}

function CompanyHome() {
  const pageRef = useRef(null);
  const [activeHeroBackground, setActiveHeroBackground] = useState(0);

  useEffect(() => {
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (reducedMotion.matches) return undefined;

    const interval = window.setInterval(() => {
      if (document.visibilityState !== "visible") return;
      setActiveHeroBackground((current) => (current + 1) % heroBackgrounds.length);
    }, 6500);

    return () => window.clearInterval(interval);
  }, []);

  useEffect(() => {
    const root = pageRef.current;
    if (!root) return undefined;

    const context = gsap.context(() => {
      const motion = gsap.matchMedia();
      motion.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.from(".company-home__hero-copy > *", {
          y: 28,
          autoAlpha: 0,
          duration: 0.9,
          stagger: 0.12,
          ease: "power3.out",
          delay: 0.15,
        });

        gsap.utils.toArray("[data-reveal]", root).forEach((element) => {
          gsap.from(element, {
            y: 30,
            autoAlpha: 0,
            duration: 0.8,
            ease: "power3.out",
            scrollTrigger: {
              trigger: element,
              start: "top 88%",
              once: true,
            },
          });
        });

        gsap.to(".company-home__hero-visual", {
          yPercent: 9,
          ease: "none",
          scrollTrigger: {
            trigger: ".company-home__hero",
            start: "top top",
            end: "bottom top",
            scrub: true,
          },
        });
      });

      return () => motion.revert();
    }, root);

    return () => context.revert();
  }, []);

  return (
    <div className="company-home" ref={pageRef}>
      <section className="company-home__hero" aria-labelledby="company-home-title">
        <div className="company-home__hero-visual" aria-hidden="true">
          {heroBackgrounds.map((image, index) => (
            <img
              key={image.label}
              className={`company-home__hero-image${activeHeroBackground === index ? " is-active" : ""}`}
              src={image.src}
              alt=""
              fetchPriority={index === 0 ? "high" : "auto"}
            />
          ))}
        </div>
        <div className="company-home__hero-shade" aria-hidden="true" />

        <div className="company-home__hero-inner">
          <div className="company-home__hero-copy">
            <p className="company-home__eyebrow">
              Precision Metallurgy India Private Limited
            </p>
            <h1 id="company-home-title">
              Precision in every pass.
              <span>Value in every tonne.</span>
            </h1>
            <p className="company-home__hero-intro">
              We work alongside TMT bar and wire rod rolling mills to improve
              performance, extend operating life, and help lower the cost per
              tonne.
            </p>
            <div className="company-home__hero-actions">
              <a className="company-home__button" href="#company-story">
                Discover our approach <ArrowDown size={16} aria-hidden="true" />
              </a>
              <Link className="company-home__text-link" to="/contact">
                Start a conversation <ArrowUpRight size={16} aria-hidden="true" />
              </Link>
            </div>
          </div>

          <p className="company-home__hero-note">
            A technical partner for the demands of hot rolling
          </p>
        </div>

        <div className="company-home__hero-footer">
          <span>India / Growing global presence</span>
          <a href="#company-story" aria-label="Scroll to company introduction">
            Scroll to explore <ArrowDown size={15} aria-hidden="true" />
          </a>
        </div>
      </section>

      <section
        className="company-home__story company-home__section"
        id="company-story"
        aria-labelledby="company-story-title"
      >
        <div className="company-home__container">
          <SectionLabel number="01">Who we are</SectionLabel>
          <div className="company-home__story-grid">
            <div data-reveal>
              <h2 id="company-story-title">
                More than a supplier.
                <span>A partner in mill performance.</span>
              </h2>
            </div>
            <div className="company-home__story-copy" data-reveal>
              <p className="company-home__lead">{company.intro}</p>
              <p>{company.understanding}</p>
              <p>{company.reach}</p>
              <Link className="company-home__inline-link" to="/about">
                More about our company <ArrowRight size={16} aria-hidden="true" />
              </Link>
            </div>
          </div>
          <figure className="company-home__story-image" data-reveal>
            <img
              src={machiningDetail}
              alt="A precision-machined industrial roll in a workshop"
              loading="lazy"
            />
            <figcaption>
              <span>Application-led thinking</span>
              <span>From mill conditions to measurable value</span>
            </figcaption>
          </figure>
        </div>
      </section>

      <section
        className="company-home__outcomes company-home__section"
        aria-labelledby="company-outcomes-title"
      >
        <div className="company-home__container">
          <SectionLabel number="02" light>What better performance means</SectionLabel>
          <div className="company-home__outcomes-heading" data-reveal>
            <h2 id="company-outcomes-title">
              The real measure is
              <span>cost per tonne.</span>
            </h2>
            <p>{company.quality}</p>
          </div>
          <ol className="company-home__value-path">
            {[
              "Longer pass life",
              "Fewer roll changes",
              "Less interruption",
              "Lower maintenance",
              "Reduced downtime",
              "Long-term value",
            ].map((step, index) => (
              <li key={step} data-reveal>
                <span>{String(index + 1).padStart(2, "0")}</span>
                <strong>{step}</strong>
              </li>
            ))}
          </ol>
          <p className="company-home__outcomes-foot" data-reveal>
            {company.innovation}
          </p>
        </div>
      </section>

      <section
        className="company-home__purpose company-home__section"
        aria-labelledby="company-purpose-title"
      >
        <div className="company-home__container">
          <SectionLabel number="03">Our purpose</SectionLabel>
          <div className="company-home__purpose-grid">
            <div className="company-home__mission" data-reveal>
              <h2 id="company-purpose-title">Our mission</h2>
              <p>{mission}</p>
            </div>
            <div className="company-home__vision" data-reveal>
              <span className="company-home__micro-label">Our vision</span>
              <p>{vision}</p>
              <img src={materialMacro} alt="" loading="lazy" aria-hidden="true" />
            </div>
          </div>
        </div>
      </section>

      <section
        className="company-home__approach company-home__section"
        aria-labelledby="company-approach-title"
      >
        <div className="company-home__container">
          <SectionLabel number="04">How we work</SectionLabel>
          <div className="company-home__approach-heading" data-reveal>
            <h2 id="company-approach-title">
              Progress is built
              <span>step by step.</span>
            </h2>
            <p>
              Better outcomes begin with understanding the mill—not a
              one-size-fits-all answer.
            </p>
          </div>
          <ol className="company-home__approach-list">
            {approach.map((step, index) => (
              <li key={step.name} data-reveal>
                <span>{String(index + 1).padStart(2, "0")}</span>
                <h3>{step.name}</h3>
                <p>{step.detail}</p>
                <ArrowUpRight size={18} aria-hidden="true" />
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section
        className="company-home__commitments company-home__section"
        aria-labelledby="company-commitments-title"
      >
        <div className="company-home__container">
          <SectionLabel number="05">What we stand for</SectionLabel>
          <div className="company-home__commitments-heading" data-reveal>
            <h2 id="company-commitments-title">
              Built on principles.
              <span>Measured in practice.</span>
            </h2>
            <p>
              We believe lasting mill performance comes from continuous
              improvement, dependable support, and strong partnerships.
            </p>
          </div>
          <ul className="company-home__commitment-list">
            {commitments.map(([title, detail], index) => (
              <li key={title} data-reveal>
                <span>{String(index + 1).padStart(2, "0")}</span>
                <div>
                  <h3>{title}</h3>
                  <p>{detail}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="company-home__closing" aria-labelledby="company-closing-title">
        <img src={industrialWide} alt="" loading="lazy" aria-hidden="true" />
        <div className="company-home__closing-shade" aria-hidden="true" />
        <div className="company-home__closing-content" data-reveal>
          <SectionLabel number="06" light>Looking ahead</SectionLabel>
          <h2 id="company-closing-title">
            From India,
            <span>for mills everywhere.</span>
          </h2>
          <p>
            We are building a globally trusted rolling mill partner—focused on
            quality, technical development, and long-term value.
          </p>
          <Link className="company-home__button" to="/contact">
            Let’s talk about your mill <ArrowUpRight size={16} aria-hidden="true" />
          </Link>
        </div>
        <p className="company-home__closing-caption">
          Precision Metallurgy India Private Limited
        </p>
      </section>
    </div>
  );
}

export default CompanyHome;
