import { useEffect, useRef, useState } from "react";
import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  MoveUpRight,
} from "lucide-react";
import { Link } from "react-router-dom";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import tungstenRing from "../../assets/Product/TungstenRing.png";
import machiningDetail from "../../assets/cinema/process-machining.webp";
import industrialWide from "../../assets/cinema/industrial-wide.webp";
import materialMacro from "../../assets/cinema/material-macro.webp";
import {
  applications,
  approach,
  company,
  commitments,
  companyValues,
  contact,
  costPerTonneSequence,
  materialFocusAreas,
  materialSystems,
  mission,
  portfolio,
  vision,
} from "../../data/company";
import { products as productCatalog } from "../../data/products";

gsap.registerPlugin(ScrollTrigger);

const productHref = (productId) =>
  productId
    ? `/products?product=${encodeURIComponent(productId)}#technical-documentation`
    : "/contact";

const numberLabel = (index, length) =>
  `${String(index + 1).padStart(2, "0")} / ${String(length).padStart(2, "0")}`;

function HomeIndex({ number, label }) {
  return (
    <div className="inline-flex items-center gap-3 px-3.5 py-1.5 rounded-full text-xs font-semibold tracking-wider uppercase mb-8 bg-[#F5F8FA] text-[#176B96] border border-[#929BA5]/30">
      <span className="font-mono text-[#00A6D6]">{number}</span>
      <span className="w-1 h-1 rounded-full bg-[#929BA5]" />
      <span>{label}</span>
    </div>
  );
}

function OpeningScene() {
  const sceneRef = useRef(null);

  useEffect(() => {
    if (!sceneRef.current) return undefined;

    const context = gsap.context(() => {
      const motion = gsap.matchMedia();
      motion.add("(prefers-reduced-motion: no-preference)", () => {
        const intro = gsap.timeline({
          defaults: { ease: "power3.out" },
        });
        intro
          .from("h1", { autoAlpha: 0, y: 40, duration: 1 }, 0.1)
          .from("p", { autoAlpha: 0, y: 25, duration: 0.8 }, 0.3)
          .from(".hero-product-img", { scale: 0.95, autoAlpha: 0, duration: 1.2 }, 0.2);
      });

      return () => motion.revert();
    }, sceneRef);

    return () => context.revert();
  }, []);

  return (
    <section
      className="relative flex min-h-[84vh] flex-col justify-between overflow-hidden bg-[#081522] px-6 pb-8 pt-24 text-white md:px-16 lg:px-24"
      aria-labelledby="home-opening-title"
      ref={sceneRef}
    >
      <img
        src={industrialWide}
        alt=""
        aria-hidden="true"
        className="absolute inset-0 h-full w-full object-cover opacity-35"
      />
      <div className="absolute inset-0 bg-gradient-to-r from-[#081522]/95 via-[#081522]/75 to-[#081522]/35" />

      <div className="relative z-10 mx-auto w-full max-w-7xl pt-4">
        <span className="inline-block rounded-full border border-white/20 bg-white/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-widest text-[#D8E6EC] backdrop-blur-sm">
          Rolling Mill Technology &bull; India
        </span>
      </div>

      <div className="relative z-10 mx-auto my-auto grid w-full max-w-7xl grid-cols-1 items-center gap-8 py-8 lg:grid-cols-12 lg:gap-12">
        <div className="lg:col-span-7 space-y-8">
          <h1
            id="home-opening-title"
            className="text-5xl font-normal leading-[1.02] tracking-tight text-white sm:text-6xl md:text-7xl lg:text-8xl"
          >
            Precision. <br />
            <span className="font-light text-[#B9CFDA]">Without compromise.</span>
          </h1>
          <p className="max-w-xl text-lg font-normal leading-relaxed text-white/80 md:text-xl">
            High-performance metallurgical components and tungsten carbide rolls engineered for maximum mill uptime and absolute dimensional precision.
          </p>
        </div>

        <div className="relative flex flex-col items-center justify-center rounded-2xl border border-white/20 bg-white/10 p-8 shadow-2xl backdrop-blur-sm sm:p-10 lg:col-span-5">
          <img
            className="hero-product-img max-h-[330px] w-full object-contain"
            src={tungstenRing}
            alt="Tungsten carbide roll rings"
            fetchPriority="high"
          />
          <span className="mt-4 text-xs font-semibold uppercase tracking-widest text-[#D8E6EC]">
            Tungsten Carbide / TC Rings
          </span>
        </div>
      </div>

      <div className="relative z-10 mx-auto flex w-full max-w-7xl flex-col items-center justify-between gap-4 border-t border-white/25 pt-5 text-sm text-white/70 sm:flex-row">
        <span className="font-medium text-white">Specialized for TMT bar &amp; wire rod rolling mills</span>
        <a
          href="#home-products"
          className="inline-flex items-center gap-2 font-semibold text-[#D8E6EC] transition-colors hover:text-white"
        >
          Explore products <ArrowDown size={16} aria-hidden="true" />
        </a>
      </div>
    </section>
  );
}

function ProductStory() {
  const [activeProduct, setActiveProduct] = useState(0);
  const sectionRef = useRef(null);

  useEffect(() => {
    if (!sectionRef.current) return;
    const ctx = gsap.context(() => {
      gsap.from(".prod-anim", {
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 80%",
        },
        y: 48,
        scale: 0.94,
        autoAlpha: 0,
        duration: 0.7,
        stagger: 0.1,
        ease: "back.out(1.3)",
      });
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className="border-b border-[#929BA5]/25 bg-[#FFFFFF] py-16 text-[#142B40] md:py-20" id="home-products" aria-label="Product portfolio">
      <div className="max-w-7xl mx-auto px-6 md:px-16 lg:px-24">
        <div className="prod-anim flex flex-col gap-4 border-b border-[#929BA5]/20 pb-7 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#176B96]">
              Engineered for the mill
            </p>
            <h2 className="mt-3 text-4xl font-normal leading-[1.02] tracking-tight text-[#142B40] sm:text-5xl lg:text-6xl">
              Product portfolio
            </h2>
          </div>
          <span className="pb-1 font-mono text-xs font-semibold uppercase tracking-widest text-[#929BA5]">
            Precision components
          </span>
        </div>

        <div className="prod-anim grid grid-cols-1 items-center gap-8 py-10 lg:grid-cols-12 lg:gap-12">
          <div className="flex min-h-[320px] items-center justify-center rounded-2xl border border-[#929BA5]/20 bg-[#F5F8FA] p-8 shadow-sm sm:min-h-[360px] lg:col-span-6">
            <img
              className="max-h-[300px] w-full object-contain transition-all duration-500"
              src={productCatalog[activeProduct]?.image}
              alt={productCatalog[activeProduct]?.name}
              loading="lazy"
            />
          </div>

          <div className="space-y-5 lg:col-span-6">
            <span className="text-xs font-mono font-bold text-[#176B96] bg-[#F5F8FA] px-3.5 py-1.5 rounded-full border border-[#929BA5]/30 inline-block">
              {numberLabel(activeProduct, productCatalog.length)}
            </span>
            <h3 className="text-4xl font-normal leading-[1.05] tracking-tight text-[#142B40] md:text-6xl">
              {productCatalog[activeProduct]?.name}
            </h3>
            <p className="text-[#142B40]/80 text-lg leading-relaxed font-normal">
              {productCatalog[activeProduct]?.shortDescription}
            </p>
            <div className="pt-4">
              <Link
                to={productHref(productCatalog[activeProduct]?.id)}
                className="blue-button inline-flex items-center gap-2 bg-[#176B96] hover:bg-[#0B3554] text-white font-medium px-7 py-3.5 rounded-xl transition-colors shadow-sm"
              >
                Product details <ArrowUpRight size={18} aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-4 pt-8 border-t border-[#929BA5]/20">
          {productCatalog.map((product, index) => (
            <button
              type="button"
              key={product.id}
              onClick={() => setActiveProduct(index)}
              className={`scroll-reveal-card p-5 rounded-xl text-left transition-all flex flex-col gap-2 border shadow-sm ${
                activeProduct === index
                  ? "bg-[#176B96] text-white border-[#176B96]"
                  : "bg-[#F5F8FA] text-[#142B40] hover:bg-[#F5F8FA]/80 border-[#929BA5]/20"
              }`}
            >
              <span className={`font-mono text-xs ${activeProduct === index ? "text-[#00A6D6]" : "text-[#929BA5]"}`}>
                {String(index + 1).padStart(2, "0")}
              </span>
              <span className="font-medium text-sm truncate">{product.name}</span>
            </button>
          ))}
        </div>

        <div className="prod-anim mt-12 border-t border-[#929BA5]/20 pt-8">
          <span className="text-xs font-semibold text-[#929BA5] uppercase tracking-widest block mb-8">
            Additional Portfolio Items
          </span>
          <ul className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
            {portfolio
              .filter(({ name }) => !productCatalog.some((product) => product.name === name))
              .map((item) => (
                <li key={item.name} className="scroll-reveal-card">
                  <Link
                    to={productHref(item.productId)}
                    className="p-6 rounded-2xl border border-[#929BA5]/20 hover:border-[#176B96] hover:bg-[#F5F8FA] transition-all flex items-center justify-between group font-medium text-[#142B40] shadow-sm"
                  >
                    <span>{item.name}</span>
                    <MoveUpRight size={16} className="text-[#929BA5] group-hover:text-[#176B96] transition-colors" />
                  </Link>
                </li>
              ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

function EngineeringScene() {
  const ref = useRef(null);

  useEffect(() => {
    if (!ref.current) return;
    const ctx = gsap.context(() => {
      gsap.from(".eng-anim", {
        scrollTrigger: {
          trigger: ref.current,
          start: "top 80%",
        },
        y: 40,
        autoAlpha: 0,
        duration: 1,
        stagger: 0.2,
        ease: "power3.out",
      });
    }, ref);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={ref} className="overflow-hidden border-b border-[#929BA5]/20 bg-[#F5F8FA] py-16 text-[#142B40] md:py-20">
      <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-8 px-6 md:px-16 lg:grid-cols-12 lg:gap-12 lg:px-24">
        <div className="space-y-5 eng-anim lg:col-span-7">
          <div className="inline-flex items-center gap-3 px-3.5 py-1.5 rounded-full text-xs font-semibold tracking-wider uppercase mb-2 bg-[#FFFFFF] text-[#176B96] border border-[#929BA5]/30 shadow-sm">
            <span className="font-mono text-[#00A6D6]">02</span>
            <span className="w-1 h-1 rounded-full bg-[#929BA5]" />
            <span>Engineering Application</span>
          </div>
          <h2 className="text-4xl font-normal leading-[1.05] tracking-tight text-[#142B40] md:text-6xl">
            Understand the mill. <br />
            <span className="text-[#176B96] font-light">Improve the outcome.</span>
          </h2>
          <p className="max-w-2xl text-lg font-normal leading-relaxed text-[#142B40]/80 md:text-xl">
            {company?.understanding}
          </p>
        </div>
        <figure className="eng-anim relative min-h-[250px] overflow-hidden rounded-2xl border border-[#929BA5]/25 shadow-lg sm:min-h-[320px] lg:col-span-5">
          <img
            className="absolute inset-0 h-full w-full object-cover"
            src={machiningDetail}
            alt="Precision machining of an industrial roll"
            loading="lazy"
          />
          <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#081522]/90 to-transparent px-5 pb-5 pt-14 text-xs font-semibold uppercase tracking-widest text-white">
            Precision machining / Rolling mill components
          </figcaption>
        </figure>
      </div>
    </section>
  );
}

function Materials() {
  const ref = useRef(null);

  useEffect(() => {
    if (!ref.current) return;
    const ctx = gsap.context(() => {
      gsap.from(".mat-anim", {
        scrollTrigger: {
          trigger: ref.current,
          start: "top 80%",
        },
        y: 48,
        scale: 0.94,
        autoAlpha: 0,
        duration: 0.7,
        stagger: 0.1,
        ease: "back.out(1.3)",
      });
    }, ref);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={ref} className="border-b border-[#929BA5]/20 bg-[#FFFFFF] py-16 text-[#142B40] md:py-20" id="home-materials">
      <div className="max-w-7xl mx-auto px-6 md:px-16 lg:px-24">
        <div className="mb-10 grid grid-cols-1 items-end gap-8 lg:grid-cols-12">
          <div className="mat-anim lg:col-span-7">
            <HomeIndex number="03" label="Metallurgy & Materials" />
            <h2 className="mb-5 text-4xl font-normal leading-[1.05] tracking-tight text-[#142B40] md:text-6xl">
              Material matters. <br />
              <span className="font-light text-[#176B96]">So does where it works.</span>
            </h2>
            <p className="max-w-3xl leading-relaxed text-[#142B40]/80 md:text-lg">
              {company?.quality}
            </p>
          </div>
          <figure className="mat-anim relative min-h-[220px] overflow-hidden rounded-2xl border border-[#929BA5]/20 shadow-md sm:min-h-[260px] lg:col-span-5">
            <img
              className="absolute inset-0 h-full w-full object-cover"
              src={materialMacro}
              alt="Close-up of a machined roll surface"
              loading="lazy"
            />
            <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#081522]/85 to-transparent px-5 pb-4 pt-12 text-xs font-semibold uppercase tracking-widest text-white">
              Material engineering / Surface performance
            </figcaption>
          </figure>
        </div>

        <div className="mb-10 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
          {materialSystems.map((material, index) => (
            <div key={material.name} className="scroll-reveal-card bg-[#F5F8FA] p-8 rounded-2xl border border-[#929BA5]/20 flex flex-col justify-between shadow-sm">
              <div className="flex justify-between items-start mb-6">
                <span className="font-mono text-xs font-bold text-[#176B96] bg-[#FFFFFF] px-3 py-1 rounded-full border border-[#929BA5]/30">
                  {String(index + 1).padStart(2, "0")}
                </span>
                {material.category && (
                  <span className="text-xs font-semibold text-[#929BA5] uppercase tracking-wider">
                    {material.category}
                  </span>
                )}
              </div>
              <div>
                {material.productId ? (
                  <Link to={productHref(material.productId)} className="inline-flex items-center gap-2 text-xl font-medium text-[#142B40] hover:text-[#176B96] transition-colors">
                    {material.name}
                    <ArrowUpRight size={18} />
                  </Link>
                ) : (
                  <span className="text-xl font-medium text-[#142B40]">{material.name}</span>
                )}
              </div>
            </div>
          ))}
        </div>

        <div className="mat-anim flex flex-col justify-between gap-5 rounded-2xl border border-[#929BA5]/20 bg-[#176B96] p-6 text-white shadow-md md:flex-row md:items-center md:p-8">
          <span className="text-xs font-bold uppercase tracking-widest text-white bg-[#0B3554] px-4 py-2 rounded-full w-max">
            Development Focus
          </span>
          <p className="text-lg font-normal text-[#F5F8FA] leading-relaxed max-w-3xl">
            {materialFocusAreas.join("  •  ")}
          </p>
        </div>
      </div>
    </section>
  );
}

function PerformanceScene() {
  const ref = useRef(null);

  useEffect(() => {
    if (!ref.current) return;
    const ctx = gsap.context(() => {
      gsap.from(".perf-anim", {
        scrollTrigger: {
          trigger: ref.current,
          start: "top 80%",
        },
        y: 48,
        scale: 0.94,
        autoAlpha: 0,
        duration: 0.7,
        stagger: 0.1,
        ease: "back.out(1.3)",
      });
    }, ref);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={ref} className="border-b border-[#929BA5]/20 bg-[#F5F8FA] py-16 text-[#142B40] md:py-20">
      <div className="max-w-7xl mx-auto px-6 md:px-16 lg:px-24">
        <div className="perf-anim">
          <HomeIndex number="04" label="Operating Value" />
          <h2 className="mb-5 text-4xl font-normal leading-[1.05] tracking-tight text-[#142B40] md:text-6xl">
            Not only the roll. <br />
            <span className="text-[#176B96] font-light">The cost per tonne.</span>
          </h2>
          <p className="mb-10 max-w-3xl leading-relaxed text-[#142B40]/80 md:text-lg">
            {company?.expertise} Purchase price is only one part of value.
          </p>
        </div>

        <div className="mb-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {costPerTonneSequence.map((step, index) => (
            <div key={step} className="scroll-reveal-card space-y-3 rounded-2xl border border-[#929BA5]/20 bg-[#FFFFFF] p-6 shadow-sm">
              <span className="block font-mono text-xl font-bold text-[#176B96]">
                {String(index + 1).padStart(2, "0")}
              </span>
              <strong className="text-[#142B40] text-lg font-medium block leading-snug">
                {step}
              </strong>
            </div>
          ))}
        </div>

        <p className="perf-anim text-[#929BA5] text-sm max-w-2xl border-l-2 border-[#176B96] pl-4 py-1 italic font-normal">
          {company?.innovation}
        </p>
      </div>
    </section>
  );
}

function ApplicationsScene() {
  const ref = useRef(null);

  useEffect(() => {
    if (!ref.current) return;
    const ctx = gsap.context(() => {
      gsap.from(".app-anim", {
        scrollTrigger: {
          trigger: ref.current,
          start: "top 80%",
        },
        y: 48,
        scale: 0.94,
        autoAlpha: 0,
        duration: 0.7,
        stagger: 0.1,
        ease: "back.out(1.3)",
      });
    }, ref);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={ref} className="border-b border-[#929BA5]/20 bg-[#FFFFFF] py-16 text-[#142B40] md:py-20" id="home-applications">
      <div className="max-w-7xl mx-auto px-6 md:px-16 lg:px-24">
        <div className="app-anim">
          <HomeIndex number="05" label="Applications" />
          <div className="mb-10">
            <h2 className="text-4xl font-normal leading-[1.05] tracking-tight text-[#142B40] md:text-6xl">
              The rolling <span className="text-[#176B96] font-light">sets the brief.</span>
            </h2>
            <p className="text-[#142B40]/80 text-lg mt-4 max-w-2xl font-normal">
              TMT bar. Wire rod. Hot rolling. Each application brings its own distinct operating conditions.
            </p>
          </div>
        </div>

        <div className="space-y-3">
          {applications.map((application, index) => (
            <div key={application.name} className="scroll-reveal-card flex flex-col justify-between gap-4 rounded-2xl border border-[#929BA5]/20 bg-[#F5F8FA] p-5 shadow-sm md:flex-row md:items-center md:p-6">
              <div className="flex items-center gap-6">
                <span className="font-mono text-sm font-bold text-[#176B96] bg-[#FFFFFF] px-3.5 py-1.5 rounded-xl border border-[#929BA5]/30">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <h3 className="text-2xl font-medium text-[#142B40]">{application.name}</h3>
              </div>
              <div className="flex flex-wrap gap-2">
                {application.productIds.map((productId) => {
                  const product = productCatalog.find((item) => item.id === productId);
                  if (!product) return null;
                  return (
                    <Link
                      key={productId}
                      to={productHref(productId)}
                      className="inline-flex items-center gap-2 bg-[#FFFFFF] hover:bg-[#176B96] hover:text-white text-[#142B40] px-4 py-2 rounded-xl text-sm font-medium border border-[#929BA5]/20 transition-colors shadow-sm"
                    >
                      <span>{product.name}</span>
                      <ArrowUpRight size={14} />
                    </Link>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function EngineeringApproach() {
  const ref = useRef(null);

  useEffect(() => {
    if (!ref.current) return;
    const ctx = gsap.context(() => {
      gsap.from(".approach-anim", {
        scrollTrigger: {
          trigger: ref.current,
          start: "top 80%",
        },
        y: 48,
        scale: 0.94,
        autoAlpha: 0,
        duration: 0.7,
        stagger: 0.1,
        ease: "back.out(1.3)",
      });
    }, ref);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={ref} className="border-b border-[#929BA5]/20 bg-[#F5F8FA] py-16 text-[#142B40] md:py-20" id="home-engineering">
      <div className="max-w-7xl mx-auto px-6 md:px-16 lg:px-24">
        <div className="approach-anim">
          <HomeIndex number="06" label="Engineering Approach" />
          <h2 className="mb-5 text-4xl font-normal leading-[1.05] tracking-tight text-[#142B40] md:text-6xl">
            A continuous <span className="text-[#176B96] font-light">engineering conversation.</span>
          </h2>
          <p className="mb-10 max-w-3xl font-normal leading-relaxed text-[#142B40]/80 md:text-lg">{mission}</p>
        </div>

        <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
          {approach.map((step, index) => (
            <div key={step.name} className="scroll-reveal-card space-y-3 rounded-2xl border border-[#929BA5]/20 bg-[#FFFFFF] p-6 shadow-sm">
              <span className="font-mono text-xs font-bold text-[#176B96] bg-[#F5F8FA] px-3 py-1 rounded-full border border-[#929BA5]/30 inline-block">
                {String(index + 1).padStart(2, "0")}
              </span>
              <h3 className="text-xl font-medium text-[#142B40]">{step.name}</h3>
              <p className="text-[#142B40]/80 leading-relaxed text-sm font-normal">{step.detail}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function CompanyCommitments() {
  const ref = useRef(null);

  useEffect(() => {
    if (!ref.current) return;
    const ctx = gsap.context(() => {
      gsap.from(".comm-anim", {
        scrollTrigger: {
          trigger: ref.current,
          start: "top 80%",
        },
        y: 48,
        scale: 0.94,
        autoAlpha: 0,
        duration: 0.7,
        stagger: 0.1,
        ease: "back.out(1.3)",
      });
    }, ref);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={ref} className="border-b border-[#929BA5]/20 bg-[#FFFFFF] py-16 text-[#142B40] md:py-20" id="home-commitments">
      <div className="max-w-7xl mx-auto px-6 md:px-16 lg:px-24">
        <div className="comm-anim">
          <HomeIndex number="07" label="Our Commitments" />
          <div className="mb-10 grid grid-cols-1 gap-8 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <h2 className="text-4xl font-normal leading-[1.05] tracking-tight text-[#142B40] md:text-6xl">
                Long-term <span className="text-[#176B96] font-light">mill performance.</span>
              </h2>
            </div>
            <div className="lg:col-span-6 space-y-6">
              <p className="text-[#142B40]/80 text-lg leading-relaxed font-normal">{vision}</p>
              <p className="text-xs font-semibold uppercase tracking-wider text-[#176B96]">
                {companyValues.join("  •  ")}
              </p>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
          {commitments.map(([title, detail], index) => (
            <div key={title} className="scroll-reveal-card space-y-3 rounded-2xl border border-[#929BA5]/20 bg-[#F5F8FA] p-6 shadow-sm">
              <span className="font-mono text-xs font-bold text-[#176B96] bg-[#FFFFFF] px-3 py-1 rounded border border-[#929BA5]/30">
                {String(index + 1).padStart(2, "0")}
              </span>
              <h3 className="text-lg font-medium text-[#142B40]">{title}</h3>
              <p className="text-[#142B40]/80 text-sm leading-relaxed font-normal">{detail}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function EnquiryScene() {
  const ref = useRef(null);

  useEffect(() => {
    if (!ref.current) return;
    const ctx = gsap.context(() => {
      gsap.from(".enq-anim", {
        scrollTrigger: {
          trigger: ref.current,
          start: "top 80%",
        },
        y: 40,
        autoAlpha: 0,
        duration: 0.9,
        stagger: 0.15,
        ease: "power3.out",
      });
    }, ref);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={ref} className="bg-[#F5F8FA] py-16 text-[#142B40] md:py-20">
      <div className="max-w-7xl mx-auto px-6 md:px-16 lg:px-24 space-y-10">
        <div className="enq-anim">
          <HomeIndex number="08" label="India to Global" />
          <p className="text-[#176B96] text-sm font-semibold tracking-widest uppercase">
            {company?.reach}
          </p>
        </div>

        <div className="enq-anim max-w-3xl space-y-6">
          <h2 className="text-4xl font-normal leading-[1.05] tracking-tight text-[#142B40] md:text-6xl">
            Start with <span className="text-[#176B96] font-light">your application.</span>
          </h2>
          <p className="text-[#142B40]/80 text-lg leading-relaxed font-normal">
            Contact our engineering team to discuss your product requirements and mill rolling parameters.
          </p>
          <div className="pt-2">
            <Link
              to="/contact"
              className="blue-button inline-flex items-center gap-2 bg-[#176B96] hover:bg-[#0B3554] text-white font-semibold px-8 py-4 rounded-xl transition-colors shadow-sm"
            >
              Technical enquiry <ArrowUpRight size={20} aria-hidden="true" />
            </Link>
          </div>
        </div>

        <div className="enq-anim pt-12 border-t border-[#929BA5]/20 flex flex-wrap items-center gap-8 text-sm font-medium text-[#929BA5]">
          <a href={contact?.emailLink} className="hover:text-[#176B96] transition-colors text-[#142B40]">
            {contact?.email}
          </a>
          <span className="text-[#929BA5]">&bull;</span>
          <a href={contact?.phoneLink} className="hover:text-[#176B96] transition-colors text-[#142B40]">
            {contact?.phone}
          </a>
          <span className="text-[#929BA5]">&bull;</span>
          <Link to="/products" className="inline-flex items-center gap-2 text-[#176B96] hover:text-[#00A6D6]">
            Product catalogue <ArrowRight size={16} aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  );
}

export default function HomePage() {
  const pageRef = useRef(null);

  useEffect(() => {
    const cards = pageRef.current?.querySelectorAll(".scroll-reveal-card");
    if (!cards?.length) return undefined;

    if (!("IntersectionObserver" in window)) {
      cards.forEach((card) =>
        card.classList.add("scroll-reveal-card--visible")
      );
      return undefined;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add("scroll-reveal-card--visible");
          observer.unobserve(entry.target);
        });
      },
      { threshold: 0.1, rootMargin: "0px 0px -48px 0px" }
    );

    cards.forEach((card) => {
      const siblingCards = Array.from(card.parentElement.children).filter(
        (sibling) => sibling.classList.contains("scroll-reveal-card")
      );
      card.style.setProperty(
        "--scroll-reveal-delay",
        `${siblingCards.indexOf(card) * 90}ms`
      );
      observer.observe(card);
    });

    return () => observer.disconnect();
  }, []);

  return (
    <div className="bg-[#FFFFFF] min-h-screen text-[#142B40] font-sans antialiased" ref={pageRef}>
      <OpeningScene />
      <ProductStory />
      <EngineeringScene />
      <Materials />
      <PerformanceScene />
      <ApplicationsScene />
      <EngineeringApproach />
      <CompanyCommitments />
      <EnquiryScene />
    </div>
  );
}
