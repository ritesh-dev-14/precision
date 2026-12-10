import { ArrowUpRight } from "lucide-react";
import { Link } from "react-router-dom";
import logo from "../assets/logo.webp";
import { company, contact, offices } from "../data/company";
import "../styles/footer.css";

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

const footerLinks = [
  { to: "/", label: "Home" },
  { to: "/products", label: "Products" },
  { to: "/about", label: "About" },
  { to: "/clients", label: "Clients" },
  { to: "/contact", label: "Contact" },
];

export default function Footer() {
  return (
    <footer
      className="bg-white text-[#142B40] border-t border-[#DCE3E8] font-sans antialiased"
      style={{
        backgroundColor: BRAND.white,
        color: BRAND.text,
        borderColor: BRAND.border,
      }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-20 space-y-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8">
          {/* Brand Info */}
          <div className="lg:col-span-4 space-y-4">
            <Link to="/" className="block space-y-0.5 group">
              <img
                src={logo}
                alt="Precision Metallurgy India"
                className="h-10 w-auto object-contain"
              />
            </Link>
            <p className="text-xs text-[#64748B] leading-relaxed max-w-sm font-normal">
              {company.intro}
            </p>
          </div>

          {/* Navigation Links */}
          <nav className="lg:col-span-2 space-y-3" aria-label="Footer navigation">
            <span className="text-[10px] font-mono tracking-widest font-bold text-[#176B96] uppercase block">
              Navigate
            </span>
            <ul className="space-y-2 text-xs font-semibold">
              {footerLinks.map(({ to, label }) => (
                <li key={label}>
                  <Link
                    to={to}
                    className="text-[#64748B] hover:text-[#176B96] transition-colors"
                  >
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* Offices */}
          <div className="lg:col-span-3 space-y-4">
            <span className="text-[10px] font-mono tracking-widest font-bold text-[#176B96] uppercase block">
              Offices
            </span>
            <div className="space-y-4 text-xs font-medium">
              <div className="space-y-1">
                <strong className="block text-[#142B40] font-bold">
                  Corporate office
                </strong>
                <address className="not-italic text-[#64748B] leading-relaxed flex flex-col font-normal">
                  {offices.corporate.map((line) => (
                    <span key={line}>{line}</span>
                  ))}
                </address>
              </div>
              <div className="space-y-1">
                <strong className="block text-[#142B40] font-bold">
                  Registered office
                </strong>
                <address className="not-italic text-[#64748B] leading-relaxed flex flex-col font-normal">
                  {offices.registered.map((line) => (
                    <span key={line}>{line}</span>
                  ))}
                </address>
              </div>
            </div>
          </div>

          {/* Technical Enquiry / Direct Contact */}
          <div className="lg:col-span-3 space-y-3">
            <span className="text-[10px] font-mono tracking-widest font-bold text-[#176B96] uppercase block">
              Technical enquiry
            </span>
            <div className="flex flex-col space-y-2 text-xs font-bold">
              <a
                href={contact.emailLink}
                className="text-[#176B96] hover:text-[#0B3554] transition-colors flex items-center gap-1.5"
              >
                <span>{contact.email}</span>
                <ArrowUpRight size={14} aria-hidden="true" />
              </a>
              <a
                href={contact.phoneLink}
                className="text-[#142B40] hover:text-[#176B96] transition-colors flex items-center gap-1.5"
              >
                <span>{contact.phone}</span>
                <ArrowUpRight size={14} aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>

        {/* Footer Base */}
        <div className="pt-8 border-t border-[#DCE3E8] flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 text-xs font-mono font-medium text-[#929BA5]">
          <span>
            © {new Date().getFullYear()} {company.name}
          </span>
          <span>Established {company.established}</span>
        </div>
      </div>
    </footer>
  );
}
