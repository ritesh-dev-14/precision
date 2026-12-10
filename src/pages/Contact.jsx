import { ArrowUpRight, Building2, Clock, Mail, MapPin, Phone, ShieldCheck } from "lucide-react";
import { company, contact, offices } from "../data/company";
import "../styles/inner-pages.css";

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

const DEPARTMENTS = [
  {
    name: "Technical & Application Engineering",
    email: contact.email,
    phone: contact.phone,
    scope: "Roll pass design, material selection, wear analysis & technical guidance",
  },
  {
    name: "Sales & Commercial Procurement",
    email: contact.email,
    phone: contact.phone,
    scope: "Product quotations, purchase orders, delivery logistics & commercial terms",
  },
  {
    name: "Quality Assurance & Metallurgy",
    email: contact.email,
    phone: contact.phone,
    scope: "Material test certificates, chemical compositions & grade specifications",
  },
];

export default function Contact() {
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
      {/* 1. Hero Section */}
      <section
        className="relative bg-[#F5F8FA] pt-28 pb-20 lg:pt-36 lg:pb-24 border-b border-[#DCE3E8] overflow-hidden"
        style={{ backgroundColor: BRAND.background }}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 space-y-8">
          <div className="flex justify-between items-center pb-4 border-b border-[#DCE3E8] text-xs font-mono font-bold tracking-widest text-[#929BA5] uppercase">
            <span className="text-[#176B96]">{company.name}</span>
            <span>Direct Communication Channel</span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
            <div className="lg:col-span-8 space-y-6">
              <p className="text-xs font-mono font-bold tracking-widest text-[#176B96] uppercase bg-cyan-50 px-3.5 py-1.5 rounded-full border border-cyan-200/80 inline-block shadow-sm">
                Engineering &amp; Business Support
              </p>
              <h1 className="text-5xl sm:text-6xl lg:text-[76px] font-black tracking-tight leading-[1.02] text-[#142B40]">
                Discuss your <br />
                <span className="block text-[#176B96] font-normal">
                  rolling requirements.
                </span>
              </h1>
              <p className="text-[#64748B] text-base sm:text-lg max-w-2xl font-normal leading-relaxed">
                {company.intro} Connect directly with our team by telephone or email to discuss product enquiries, technical specifications, procurement, or your rolling mill application.
              </p>
            </div>

            <div className="lg:col-span-4 bg-white p-6 rounded-2xl border border-[#DCE3E8] shadow-sm space-y-4">
              <div className="flex items-center gap-2 text-xs font-mono font-bold text-[#176B96] uppercase">
                <Clock size={16} />
                <span>Operating Hours</span>
              </div>
              <div className="space-y-1">
                <p className="text-sm font-bold text-[#142B40]">
                  Monday – Saturday: 09:00 – 18:00 IST
                </p>
                <p className="text-xs text-[#64748B] leading-relaxed">
                  Engineering enquiries received via email are processed within 24 business hours.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Direct Contact Cards Section */}
      <section className="py-20 bg-white border-b border-[#DCE3E8]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="space-y-2">
            <span className="text-xs font-mono font-bold tracking-widest text-[#176B96] uppercase bg-cyan-50 px-3.5 py-1.5 rounded-full border border-cyan-200 inline-block">
              Direct Access
            </span>
            <h2 className="text-3xl font-bold text-[#142B40] tracking-tight">
              Reach our engineering team
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* Email Card */}
            <a
              className="bg-[#F5F8FA] border border-[#DCE3E8] hover:border-[#176B96] p-8 sm:p-12 flex flex-col justify-between transition-all duration-300 group rounded-3xl shadow-sm hover:shadow-md"
              href={contact.emailLink}
            >
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-mono font-bold tracking-widest text-[#176B96] uppercase bg-white px-3 py-1 rounded-md border border-[#DCE3E8] inline-block">
                    Official Email
                  </span>
                  <Mail size={22} className="text-[#176B96]" aria-hidden="true" />
                </div>
                <strong className="text-2xl sm:text-3xl font-black text-[#142B40] block group-hover:text-[#176B96] transition-colors break-all">
                  {contact.email}
                </strong>
                <p className="text-xs text-[#64748B] leading-relaxed font-normal">
                  Send technical drawings, mill specifications, RFQs, or purchase orders directly to our mailbox.
                </p>
              </div>
              <div className="flex items-center gap-2 text-xs font-bold tracking-wider text-[#176B96] uppercase pt-6 mt-8 border-t border-[#DCE3E8]">
                <span>Compose Email</span>
                <ArrowUpRight
                  size={16}
                  className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform"
                  aria-hidden="true"
                />
              </div>
            </a>

            {/* Phone Card */}
            <a
              className="bg-[#F5F8FA] border border-[#DCE3E8] hover:border-[#176B96] p-8 sm:p-12 flex flex-col justify-between transition-all duration-300 group rounded-3xl shadow-sm hover:shadow-md"
              href={contact.phoneLink}
            >
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-mono font-bold tracking-widest text-[#176B96] uppercase bg-white px-3 py-1 rounded-md border border-[#DCE3E8] inline-block">
                    Telephone Line
                  </span>
                  <Phone size={22} className="text-[#176B96]" aria-hidden="true" />
                </div>
                <strong className="text-2xl sm:text-3xl font-black text-[#142B40] block group-hover:text-[#176B96] transition-colors">
                  {contact.phone}
                </strong>
                <p className="text-xs text-[#64748B] leading-relaxed font-normal">
                  Speak directly with our technical representatives for urgent rolling mill guidance or stock availability.
                </p>
              </div>
              <div className="flex items-center gap-2 text-xs font-bold tracking-wider text-[#176B96] uppercase pt-6 mt-8 border-t border-[#DCE3E8]">
                <span>Initiate Call</span>
                <ArrowUpRight
                  size={16}
                  className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform"
                  aria-hidden="true"
                />
              </div>
            </a>
          </div>
        </div>
      </section>

      {/* 3. Departmental Directory Section */}
      <section className="py-20 bg-[#F5F8FA] border-b border-[#DCE3E8]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="space-y-2">
            <span className="text-xs font-mono font-bold tracking-widest text-[#176B96] uppercase bg-white px-3.5 py-1.5 rounded-full border border-[#DCE3E8] inline-block shadow-sm">
              Departmental Routing
            </span>
            <h2 className="text-3xl font-bold text-[#142B40] tracking-tight">
              Specialized Divisions
            </h2>
            <p className="text-sm text-[#64748B] max-w-xl font-normal">
              Direct your request to the appropriate department for focused technical and operational support.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {DEPARTMENTS.map((dept) => (
              <div
                key={dept.name}
                className="bg-white border border-[#DCE3E8] p-8 rounded-3xl space-y-6 shadow-sm flex flex-col justify-between"
              >
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-mono font-bold text-[#176B96] bg-[#F5F8FA] px-2.5 py-1 rounded-md border border-[#DCE3E8]">
                      Division
                    </span>
                    <Building2 size={18} className="text-[#176B96]" aria-hidden="true" />
                  </div>
                  <h3 className="text-lg font-bold text-[#142B40] leading-snug">{dept.name}</h3>
                  <p className="text-xs text-[#64748B] leading-relaxed font-normal">{dept.scope}</p>
                </div>

                <div className="pt-4 border-t border-[#DCE3E8] space-y-2 text-xs font-mono font-bold">
                  <a
                    href={`mailto:${dept.email}`}
                    className="text-[#176B96] hover:underline block truncate"
                  >
                    {dept.email}
                  </a>
                  <a
                    href={`tel:${dept.phone}`}
                    className="text-[#142B40] hover:text-[#176B96] block"
                  >
                    {dept.phone}
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Office Locations & Registered Addresses */}
      <section className="py-20 bg-white border-b border-[#DCE3E8]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="space-y-2">
            <span className="text-xs font-mono font-bold tracking-widest text-[#176B96] uppercase bg-cyan-50 px-3.5 py-1.5 rounded-full border border-cyan-200 inline-block">
              Physical Locations
            </span>
            <h2 className="text-3xl font-bold text-[#142B40] tracking-tight">
              Our Offices in India
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="bg-[#F5F8FA] border border-[#DCE3E8] p-8 sm:p-12 rounded-3xl space-y-6 shadow-sm">
              <div className="flex items-center gap-3">
                <MapPin size={20} className="text-[#176B96]" aria-hidden="true" />
                <span className="text-xs font-mono font-bold tracking-widest text-[#176B96] uppercase bg-white px-3 py-1 rounded-md border border-[#DCE3E8] inline-block">
                  Registered Office
                </span>
              </div>
              <strong className="text-lg font-bold text-[#142B40] block">
                {company.name}
              </strong>
              <address className="not-italic text-sm text-[#64748B] leading-relaxed space-y-1 font-medium border-t border-[#DCE3E8] pt-4">
                {offices.registered.map((line) => (
                  <p key={line}>{line}</p>
                ))}
              </address>
            </div>

            <div className="bg-[#F5F8FA] border border-[#DCE3E8] p-8 sm:p-12 rounded-3xl space-y-6 shadow-sm">
              <div className="flex items-center gap-3">
                <MapPin size={20} className="text-[#176B96]" aria-hidden="true" />
                <span className="text-xs font-mono font-bold tracking-widest text-[#176B96] uppercase bg-white px-3 py-1 rounded-md border border-[#DCE3E8] inline-block">
                  Corporate Office
                </span>
              </div>
              <strong className="text-lg font-bold text-[#142B40] block">
                {company.name}
              </strong>
              <address className="not-italic text-sm text-[#64748B] leading-relaxed space-y-1 font-medium border-t border-[#DCE3E8] pt-4">
                {offices.corporate.map((line) => (
                  <p key={line}>{line}</p>
                ))}
              </address>
            </div>
          </div>
        </div>
      </section>

      {/* 5. Company Assurance & Information Section */}
      <section className="py-20 bg-[#F5F8FA] border-b border-[#DCE3E8]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="bg-white border border-[#DCE3E8] p-8 sm:p-12 rounded-3xl shadow-sm grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-8 space-y-4">
              <div className="flex items-center gap-2 text-xs font-mono font-bold text-[#176B96] uppercase">
                <ShieldCheck size={18} />
                <span>Quality &amp; Technical Compliance</span>
              </div>
              <h3 className="text-2xl font-bold text-[#142B40] tracking-tight">
                {company.supplier}
              </h3>
              <p className="text-xs text-[#64748B] leading-relaxed max-w-2xl font-normal">
                All technical documentations, grade material sheets, and custom roll pass reviews are conducted under standard metallurgical protocols to optimize your mill's performance and cost per tonne.
              </p>
            </div>

            <div className="lg:col-span-4 flex flex-col space-y-3 pt-4 lg:pt-0 border-t lg:border-t-0 border-[#DCE3E8]">
              <a
                href={contact.emailLink}
                className="blue-button inline-flex items-center justify-center gap-2 bg-[#176B96] hover:bg-[#0B3554] text-white font-bold py-3.5 px-6 text-xs tracking-wider uppercase transition-all rounded-xl shadow-md text-center"
              >
                Send Technical Drawings <ArrowUpRight size={16} aria-hidden="true" />
              </a>
              <a
                href={contact.phoneLink}
                className="inline-flex items-center justify-center gap-2 bg-white border border-[#DCE3E8] hover:border-[#176B96] text-[#142B40] font-bold py-3.5 px-6 text-xs tracking-wider uppercase transition-all rounded-xl shadow-sm text-center"
              >
                Call Support Team <Phone size={14} aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* 6. Bottom Banner Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-[#F5F8FA] rounded-3xl border border-[#DCE3E8] p-8 sm:p-12 lg:p-16 shadow-sm flex flex-col sm:flex-row justify-between items-start sm:items-center gap-8">
            <div className="space-y-3">
              <span className="text-xs font-mono font-bold tracking-widest text-[#176B96] uppercase bg-white px-3.5 py-1.5 rounded-full border border-[#DCE3E8] inline-block">
                Precision Metallurgy
              </span>
              <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-[#142B40]">
                Ready to discuss your <span className="text-[#176B96]">mill requirements?</span>
              </h2>
            </div>
            <div className="flex flex-wrap gap-4">
              <a
                href={contact.emailLink}
                className="blue-button inline-flex items-center gap-2.5 bg-[#176B96] hover:bg-[#0B3554] text-white font-bold px-8 py-4 text-xs tracking-wider uppercase transition-all rounded-xl shadow-md whitespace-nowrap"
              >
                Email Us Directly <ArrowUpRight size={16} aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
