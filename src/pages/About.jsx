import { ArrowDownRight, ArrowRight, ArrowUpRight } from "lucide-react";
import { Link } from "react-router-dom";
import industrialImage from "../assets/slide-1.webp";
import processImage from "../assets/slide-2.webp";
import {
  approach,
  commitments,
  company,
  companyValues,
  costPerTonneSequence,
  contact,
  focusAreas,
  offices,
  portfolio,
  vision,
  mission,
} from "../data/company";
import { clients } from "../data/clients";
import "../styles/about.css";

const BRAND = {
  blue: "#176B96",
  deepBlue: "#0B3554",
  accent: "#00A6D6",
  steel: "#929BA5",
  background: "#F5F8FA",
  white: "#FFFFFF",
  text: "#142B40",
  secondaryText: "#64748B",
  border: "#DCE3E8",
};

function SectionIndex({ number, label }) {
  return (
    <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full text-xs font-bold tracking-widest uppercase bg-cyan-50 text-[#176B96] border border-cyan-200 shadow-sm">
      <span className="font-mono text-[#00A6D6] font-extrabold">{number}</span>
      <span className="w-1.5 h-1.5 rounded-full bg-[#176B96]/60" />
      <span className="text-[#142B40] tracking-wider">{label}</span>
    </div>
  );
}

export default function About() {
  const officeAddresses = [
    { name: "Corporate office", lines: offices.corporate },
    { name: "Registered office", lines: offices.registered },
  ];

  return (
    <div
      className="min-h-screen bg-white text-[#142B40] font-sans antialiased"
      style={{
        backgroundColor: BRAND.white,
        color: BRAND.text,
        "--brand-blue": BRAND.blue,
        "--brand-deep": BRAND.deepBlue,
        "--brand-accent": BRAND.accent,
        "--brand-steel": BRAND.steel,
        "--brand-bg": BRAND.background,
      }}
    >
      {/* Hero Section */}
      <section className="relative bg-[#F5F8FA] pt-28 pb-16 lg:pt-36 lg:pb-20 border-b border-[#DCE3E8] overflow-hidden" style={{ backgroundColor: BRAND.background }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 space-y-8">
          <div className="about-hero__composition grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center">
            <div className="lg:col-span-7 space-y-8">
              <div className="space-y-4">
                <p className="text-xs font-mono font-bold tracking-widest text-[#176B96] uppercase bg-cyan-50 px-3.5 py-1.5 rounded-full border border-cyan-200/80 inline-block shadow-sm">
                  {company.name}
                </p>
                <h1 className="text-5xl sm:text-6xl lg:text-[72px] font-black tracking-tight leading-[1.02] text-[#142B40]">
                  Engineering performance <br />
                  <span className="block text-[#176B96] font-normal">into every pass.</span>
                </h1>
              </div>

              <p className="text-[#176B96] text-base sm:text-lg max-w-xl font-normal leading-relaxed">
                {company.expertise}
              </p>

              <div className="pt-2">
                <a
                  className="inline-flex items-center gap-2 text-[#142B40] hover:text-[#176B96] px-6 py-3.5 text-xs font-bold tracking-wider uppercase transition-colors bg-white border border-[#DCE3E8] rounded-xl shadow-sm hover:border-[#176B96]"
                  href="#company-introduction"
                >
                  Explore our company <ArrowDownRight size={16} aria-hidden="true" />
                </a>
              </div>
            </div>

            <div className="lg:col-span-5 relative mt-6 lg:mt-0">
              <figure className="relative bg-white border border-[#DCE3E8] p-3 rounded-3xl shadow-xl shadow-slate-200/60">
                <div className="relative h-[340px] sm:h-[400px] overflow-hidden rounded-2xl bg-[#F5F8FA]">
                  <img
                    src={industrialImage}
                    alt="Industrial metalworking in progress"
                    fetchPriority="high"
                    className="w-full h-full object-cover"
                  />
                  <figcaption className="absolute bottom-3 left-3 right-3 text-xs font-bold text-[#142B40] bg-white/95 backdrop-blur-md px-4 py-2.5 rounded-xl border border-[#DCE3E8] shadow-sm flex justify-between items-center uppercase">
                    <span className="font-bold">Precision Metallurgy India</span>
                    <span className="text-[#176B96] font-mono text-[11px]">Est. {company.established}</span>
                  </figcaption>
                </div>
              </figure>
            </div>
          </div>

          <div className="flex justify-between items-center pt-8 border-t border-[#DCE3E8] text-xs font-mono font-bold tracking-widest text-[#176B96] uppercase">
            <span>Rolling mill rolls &amp; components</span>
            <span>India &bull; International markets</span>
          </div>
        </div>
      </section>

      {/* 01. Company Introduction */}
      <section
        className="py-20 bg-white border-b border-[#DCE3E8]"
        id="company-introduction"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <SectionIndex number="01" label="Company introduction" />
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <h2 className="lg:col-span-5 text-3xl sm:text-4xl font-bold text-[#142B40] tracking-tight leading-tight">
              A specialized partner <br />
              <span className="text-[#176B96] font-normal">for rolling mills.</span>
            </h2>
            <div className="lg:col-span-7 space-y-4">
              <p className="text-lg font-normal text-[#142B40] leading-relaxed">
                {company.intro}
              </p>
              <p className="text-[#176B96] leading-relaxed font-normal">
                {company.supplier}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 02. Beyond Supply */}
      <section className="py-20 bg-[#F5F8FA] text-[#142B40] border-b border-[#DCE3E8]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-5 space-y-4">
              <SectionIndex number="02" label="Our focus" />
              <h2 className="text-3xl sm:text-4xl font-bold tracking-tight leading-tight text-[#142B40]">
                Beyond supply. <br />
                <span className="text-[#176B96] font-normal">Focused on mill performance.</span>
              </h2>
            </div>
            <div className="lg:col-span-7 space-y-4 text-[#176B96] font-normal">
              <p className="text-lg font-medium text-[#142B40] leading-relaxed">
                {company.understanding}
              </p>
              <p className="leading-relaxed">{company.quality}</p>
              <p className="leading-relaxed">{company.innovation}</p>
            </div>
          </div>

          <div className="pt-8 border-t border-[#DCE3E8] space-y-4">
            <div className="text-xs font-mono font-bold tracking-widest text-[#176B96] uppercase bg-white px-3.5 py-1.5 rounded-full border border-[#DCE3E8] inline-block shadow-sm">
              Areas of continuous focus
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {focusAreas.map((item, index) => (
                <div
                  key={item}
                  className="bg-white border border-[#DCE3E8] p-5 rounded-2xl shadow-sm flex items-center gap-3 text-sm text-[#142B40] font-bold"
                >
                  <span className="text-xs font-mono text-[#176B96] font-extrabold bg-[#F5F8FA] px-2.5 py-1 rounded-md border border-[#DCE3E8]">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <span>{item}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 03. Cost Per Tonne */}
      <section className="py-20 bg-white border-b border-[#DCE3E8]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-5 space-y-4">
              <SectionIndex number="03" label="Operating value" />
              <h2 className="text-3xl sm:text-4xl font-bold text-[#142B40] tracking-tight">
                The real measure <br />
                <span className="text-[#176B96] font-normal">is cost per tonne.</span>
              </h2>
            </div>
            <p className="lg:col-span-7 text-[#176B96] leading-relaxed text-base font-normal">
              {company.quality}
            </p>
          </div>

          <ol className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-6">
            {costPerTonneSequence.map((step, index) => (
              <li
                key={step}
                className="bg-[#F5F8FA] border border-[#DCE3E8] p-6 rounded-2xl relative flex flex-col justify-between shadow-sm"
              >
                <span className="text-xs font-mono text-[#176B96] font-bold mb-3 block">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <strong className="text-sm text-[#142B40] font-bold leading-snug">
                  {step}
                </strong>
                {index < costPerTonneSequence.length - 1 && (
                  <ArrowRight
                    className="mt-4 text-[#176B96] hidden lg:block"
                    size={16}
                    aria-hidden="true"
                  />
                )}
              </li>
            ))}
          </ol>

          <p className="text-xs text-[#176B96] border-l-4 border-[#176B96] pl-4 py-1 italic font-medium">
            {company.innovation}
          </p>
        </div>
      </section>

      {/* 04. Product Portfolio */}
      <section className="py-20 bg-[#F5F8FA] border-b border-[#DCE3E8]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="flex flex-col lg:flex-row justify-between items-start lg:items-end gap-6">
            <div className="space-y-4 max-w-xl">
              <SectionIndex number="04" label="Product portfolio" />
              <h2 className="text-3xl sm:text-4xl font-bold text-[#142B40] tracking-tight">
                Rolls for demanding <br />
                <span className="text-[#176B96] font-normal">
                  hot rolling applications.
                </span>
              </h2>
            </div>
            <p className="max-w-md text-[#176B96] text-sm leading-relaxed font-normal">
              A broad product portfolio for TMT bar, wire rod, and hot rolling mills.
            </p>
          </div>

          <ol className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {portfolio.map((item, index) => (
              <li
                key={item.name}
                className="bg-white border border-[#DCE3E8] p-5 rounded-2xl flex flex-col justify-between hover:border-[#176B96] transition-all shadow-sm hover:shadow-md group"
              >
                <div className="flex justify-between items-center mb-4">
                  <span className="text-xs font-mono font-bold text-[#176B96] bg-[#F5F8FA] px-2.5 py-1 rounded-md border border-[#DCE3E8]">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <ArrowUpRight
                    className="text-[#176B96] group-hover:text-[#0B3554] transition-colors"
                    size={18}
                    aria-hidden="true"
                  />
                </div>

                {item.image ? (
                  <div className="w-full h-40 bg-[#F5F8FA] overflow-hidden mb-4 border border-[#DCE3E8] rounded-xl p-2">
                    <img
                      className="w-full h-full object-contain group-hover:scale-105 transition-transform duration-300"
                      src={item.image}
                      alt=""
                      loading="lazy"
                    />
                  </div>
                ) : (
                  <div className="w-full h-40 bg-[#F5F8FA] border border-[#DCE3E8] rounded-xl mb-4" />
                )}

                <strong className="block text-base font-bold text-[#142B40] group-hover:text-[#176B96] transition-colors">
                  {item.name}
                </strong>
              </li>
            ))}
          </ol>

          <div className="pt-2">
            <Link
              className="blue-button inline-flex items-center gap-2.5 bg-[#176B96] hover:bg-[#0B3554] text-white font-bold px-7 py-3.5 text-xs tracking-wider uppercase transition-all rounded-xl shadow-md"
              to="/products"
            >
              View product catalogue <ArrowUpRight size={16} aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      {/* 05. Engineering Approach */}
      <section className="py-20 bg-white border-b border-[#DCE3E8]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="space-y-4">
            <SectionIndex number="05" label="Engineering approach" />
            <h2 className="text-3xl sm:text-4xl font-bold text-[#142B40] tracking-tight">
              A cycle of <br />
              <span className="text-[#176B96] font-normal">continuous improvement.</span>
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <figure className="lg:col-span-5 bg-[#F5F8FA] border border-[#DCE3E8] p-3 rounded-3xl shadow-sm">
              <div className="relative h-[360px] overflow-hidden rounded-2xl bg-white border border-[#DCE3E8]">
                <img
                  src={processImage}
                  alt="Industrial metalworking with sparks"
                  loading="lazy"
                  className="w-full h-full object-cover"
                />
                <figcaption className="absolute bottom-3 left-3 right-3 text-[11px] font-mono font-bold text-[#142B40] bg-white/95 backdrop-blur-md p-3 rounded-xl border border-[#DCE3E8] shadow-sm">
                  Product and application development informed by mill conditions
                </figcaption>
              </div>
            </figure>

            <ol className="lg:col-span-7 space-y-4">
              {approach.map((step, index) => (
                <li
                  key={step.name}
                  className="bg-[#F5F8FA] border border-[#DCE3E8] p-6 rounded-2xl flex items-start gap-4 shadow-sm"
                >
                  <span className="text-xs font-mono font-bold text-[#176B96] bg-white px-2.5 py-1 rounded-md border border-[#DCE3E8]">
                    0{index + 1}
                  </span>
                  <div className="space-y-1">
                    <h3 className="text-base font-bold text-[#142B40] flex items-center gap-2">
                      {step.name}
                      {index < approach.length - 1 && (
                        <ArrowRight size={16} className="text-[#176B96]" aria-hidden="true" />
                      )}
                    </h3>
                    <p className="text-xs text-[#176B96] leading-relaxed font-normal">
                      {step.detail}
                    </p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      {/* 06. Vision */}
      <section className="py-20 bg-[#F5F8FA] text-[#142B40] border-b border-[#DCE3E8]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
          <SectionIndex number="06" label="Our vision" />
          <p className="text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-[#142B40] leading-tight max-w-4xl">
            {vision}
          </p>
          <p className="text-xs font-mono text-[#176B96] tracking-widest uppercase font-bold pt-2">
            Precision Metallurgy India Private Limited
          </p>
        </div>
      </section>

      {/* 07. Mission */}
      <section className="py-20 bg-white border-b border-[#DCE3E8]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-5 space-y-4">
              <SectionIndex number="07" label="Our mission" />
              <h2 className="text-3xl sm:text-4xl font-bold text-[#142B40] tracking-tight">
                Better productivity. <br />
                <span className="text-[#176B96] font-normal">Lower cost per tonne.</span>
              </h2>
            </div>
            <p className="lg:col-span-7 text-[#142B40] text-lg font-normal leading-relaxed">
              {mission}
            </p>
          </div>

          <ol className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {commitments.map(([title, text], index) => (
              <li
                key={title}
                className="bg-[#F5F8FA] border border-[#DCE3E8] p-6 rounded-2xl space-y-3 shadow-sm"
              >
                <span className="text-xs font-mono font-bold text-[#176B96] bg-white px-2.5 py-1 rounded-md border border-[#DCE3E8] inline-block">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <h3 className="text-base font-bold text-[#142B40]">{title}</h3>
                <p className="text-xs text-[#176B96] leading-relaxed font-normal">{text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* 08. Values */}
      <section className="py-20 bg-[#F5F8FA] border-b border-[#DCE3E8]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="space-y-4">
            <SectionIndex number="08" label="What we stand for" />
            <h2 className="text-3xl sm:text-4xl font-bold text-[#142B40] tracking-tight">
              Principles that <br />
              <span className="text-[#176B96] font-normal">guide the work.</span>
            </h2>
          </div>

          <ol className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {companyValues.map((value, index) => (
              <li
                key={value}
                className="bg-white border border-[#DCE3E8] p-6 rounded-2xl flex items-start gap-4 shadow-sm"
              >
                <span className="text-xs font-mono font-bold text-[#176B96] bg-[#F5F8FA] px-2.5 py-1 rounded-md border border-[#DCE3E8]">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <span className="text-sm font-bold text-[#142B40] leading-snug">
                  {value}
                </span>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* 09. Reach */}
      <section className="py-20 bg-white border-b border-[#DCE3E8]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <SectionIndex number="09" label="India to global" />
          <div className="space-y-4 max-w-3xl">
            <h2 className="text-3xl sm:text-4xl font-bold text-[#142B40] tracking-tight flex items-center gap-3">
              India <span className="text-[#176B96] font-normal">&rarr;</span> International markets
            </h2>
            <p className="text-[#176B96] leading-relaxed text-base font-normal">
              {company.reach}
            </p>
          </div>
        </div>
      </section>

      {/* 10. Clients */}
      <section
        className="py-20 bg-white border-b border-[#DCE3E8]"
        id="clients"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="space-y-4">
            <SectionIndex number="10" label="Our clients" />
            <h2 className="text-3xl sm:text-4xl font-bold text-[#142B40] tracking-tight">
              Selected steel industry relationships.
            </h2>
            <p className="max-w-2xl text-[#176B96] leading-relaxed">
              A selection of steel and industrial companies listed in our
              company records.
            </p>
          </div>

          <ol className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-8">
            {clients.map((client, index) => (
              <li
                className="flex min-h-16 items-baseline gap-3 border-t border-[#DCE3E8] py-5 text-sm font-bold text-[#142B40]"
                key={client}
              >
                <span className="font-mono text-xs font-bold text-[#176B96]">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <span>{client}</span>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* 11. Details */}
      <section className="py-20 bg-[#F5F8FA] border-b border-[#DCE3E8]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="space-y-4">
            <SectionIndex number="11" label="Company details" />
            <h2 className="text-3xl sm:text-4xl font-bold text-[#142B40] tracking-tight">
              {company.name}
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="bg-white border border-[#DCE3E8] p-6 rounded-2xl space-y-2 shadow-sm">
              <span className="text-[10px] font-mono tracking-widest font-bold text-[#176B96] uppercase block">
                Established
              </span>
              <strong className="text-2xl font-black text-[#142B40]">
                {company.established}
              </strong>
            </div>

            <div className="bg-white border border-[#DCE3E8] p-6 rounded-2xl space-y-2 shadow-sm">
              <span className="text-[10px] font-mono tracking-widest font-bold text-[#176B96] uppercase block">
                Direct contact
              </span>
              <div className="flex flex-col space-y-1 text-xs font-bold">
                <a
                  href={contact.emailLink}
                  className="text-[#176B96] hover:underline flex items-center gap-1"
                >
                  {contact.email} <ArrowUpRight size={14} aria-hidden="true" />
                </a>
                <a
                  href={contact.phoneLink}
                  className="text-[#142B40] hover:text-[#176B96] flex items-center gap-1"
                >
                  {contact.phone} <ArrowUpRight size={14} aria-hidden="true" />
                </a>
              </div>
            </div>

            {officeAddresses.map((office) => (
              <div
                className="bg-white border border-[#DCE3E8] p-6 rounded-2xl space-y-2 shadow-sm"
                key={office.name}
              >
                <span className="text-[10px] font-mono tracking-widest font-bold text-[#176B96] uppercase block">
                  {office.name}
                </span>
                <address className="not-italic text-xs text-[#142B40] font-medium leading-relaxed flex flex-col">
                  {office.lines.map((line) => (
                    <span key={line}>{line}</span>
                  ))}
                </address>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 12. CTA Section */}
      <section className="py-20 bg-white text-[#142B40]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-[#F5F8FA] rounded-3xl border border-[#DCE3E8] p-8 sm:p-12 lg:p-16 shadow-sm space-y-8">
            <SectionIndex number="12" label="Start a conversation" />
            <h2 className="text-3xl sm:text-5xl font-bold tracking-tight text-[#142B40] uppercase leading-tight">
              Let’s discuss your <br />
              <span className="text-[#176B96] font-normal">rolling application.</span>
            </h2>

            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-end gap-8 pt-4">
              <p className="text-[#176B96] max-w-md text-base leading-relaxed font-normal">
                Contact our team to discuss your rolling mill requirements and technical enquiry.
              </p>

              <div className="flex flex-wrap gap-4">
                <Link
                  className="blue-button inline-flex items-center gap-2 bg-[#176B96] hover:bg-[#0B3554] text-white px-7 py-3.5 text-xs font-bold tracking-wider uppercase transition-all rounded-xl shadow-md"
                  to="/products"
                >
                  Explore products <ArrowUpRight size={16} aria-hidden="true" />
                </Link>
                <Link
                  className="inline-flex items-center gap-2 bg-white border border-[#DCE3E8] hover:border-[#176B96] text-[#142B40] px-7 py-3.5 text-xs font-bold tracking-wider uppercase transition-all rounded-xl shadow-sm"
                  to="/contact"
                >
                  Contact engineering <ArrowUpRight size={16} aria-hidden="true" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
