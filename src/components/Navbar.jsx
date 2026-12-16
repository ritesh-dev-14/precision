import { useEffect, useRef, useState } from "react";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { NavLink, Link, useLocation } from "react-router-dom";
import logo from "../assets/logo.webp";
import "./navbar.css";

const links = [
  { path: "/", label: "Home" },
  { path: "/products", label: "Products" },
  { path: "/about", label: "About" },
  { path: "/contact", label: "Contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpenOn, setMobileOpenOn] = useState(null);
  const mobileMenuButton = useRef(null);
  const location = useLocation();
  const mobileOpen = mobileOpenOn === location.pathname;
  const isHome = location.pathname === "/";

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!location.hash) return undefined;

    const frame = window.requestAnimationFrame(() => {
      document
        .getElementById(location.hash.slice(1))
        ?.scrollIntoView({ behavior: "smooth", block: "start" });
    });
    return () => window.cancelAnimationFrame(frame);
  }, [location.hash, location.pathname]);

  useEffect(() => {
    if (!mobileOpen) return undefined;

    const closeOnEscape = (event) => {
      if (event.key === "Escape") {
        setMobileOpenOn(null);
        mobileMenuButton.current?.focus();
      }
    };

    document.addEventListener("keydown", closeOnEscape);
    return () => document.removeEventListener("keydown", closeOnEscape);
  }, [mobileOpen]);

  return (
    <header
      className={`site-header fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "py-3 shadow-sm"
          : `py-4${isHome ? " site-header--home-top" : ""}`
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
        
        {/* Brand Logo */}
        <Link
          className="flex items-center gap-3 group cursor-pointer"
          to="/"
          onClick={() => setMobileOpenOn(null)}
        >
          <img
            src={logo}
            alt="Precision Metallurgy Logo"
            className="h-8 sm:h-9 w-auto object-contain"
          />
        </Link>

        {/* Desktop Navigation */}
        <nav
          className="hidden lg:flex items-center gap-4 lg:gap-8"
          aria-label="Main navigation"
        >
          {links.map(({ path, label }) => {
            const isActive = location.pathname === path && !location.hash;
            return (
              <NavLink
                key={path}
                to={path}
                end={path === "/"}
                onClick={() => setMobileOpenOn(null)}
                className={`site-header__link text-xs uppercase font-bold tracking-widest py-1 relative ${
                  isActive ? "site-header__link--active" : ""
                }`}
              >
                {label}
              </NavLink>
            );
          })}

        </nav>

        {/* Right CTA */}
        <div className="hidden lg:flex items-center gap-4">
          <Link
            className="site-header__cta inline-flex items-center gap-2 font-bold px-5 py-2.5 text-xs tracking-wider uppercase rounded-xl text-white"
            to="/contact#enquiry-form"
          >
            <span>Technical Enquiry</span>
            <ArrowUpRight size={15} className="text-white" />
          </Link>
        </div>

        {/* Mobile Toggle Button */}
        <button
          ref={mobileMenuButton}
          className="site-header__menu-toggle lg:hidden flex min-h-11 min-w-11 items-center justify-center rounded-xl transition-colors"
          onClick={() =>
            setMobileOpenOn(mobileOpen ? null : location.pathname)
          }
          aria-label={mobileOpen ? "Close menu" : "Open menu"}
          aria-expanded={mobileOpen}
          aria-controls="mobile-navigation"
          type="button"
        >
          {mobileOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="site-header__drawer navigation-drawer lg:hidden absolute top-full left-0 w-full px-6 py-6 shadow-xl">
          <nav id="mobile-navigation" className="flex flex-col space-y-1" aria-label="Main navigation">
            {links.map(({ path, label }) => (
              <NavLink
                key={path}
                to={path}
                end={path === "/"}
                onClick={() => setMobileOpenOn(null)}
                className={({ isActive }) =>
                  `site-header__mobile-link text-xs uppercase font-bold tracking-widest min-h-12 flex items-center border-b transition-colors ${
                    isActive ? "site-header__mobile-link--active" : ""
                  }`
                }
              >
                {label}
              </NavLink>
            ))}

            <div className="pt-6">
              <Link
                className="site-header__mobile-cta w-full flex items-center justify-center gap-2 text-white py-3.5 text-xs font-bold tracking-wider uppercase rounded-xl"
                to="/contact#enquiry-form"
                onClick={() => setMobileOpenOn(null)}
              >
                <span>Technical Enquiry</span>
                <ArrowUpRight size={16} />
              </Link>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
