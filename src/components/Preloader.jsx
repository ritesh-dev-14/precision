import { useEffect, useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { useLocation } from "react-router-dom";
import industrialWide from "../assets/cinema/industrial-wide.webp";
import machiningDetail from "../assets/cinema/process-machining.webp";
import materialMacro from "../assets/cinema/material-macro.webp";
import "./preloader.css";

let hasPlayedIntro = false;

export default function Preloader() {
  const location = useLocation();
  const [leaving, setLeaving] = useState(false);
  const [visible, setVisible] = useState(
    () => location.pathname === "/" && !hasPlayedIntro,
  );

  useEffect(() => {
    if (!visible) return undefined;

    hasPlayedIntro = true;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const exitTimer = window.setTimeout(() => setLeaving(true), 2500);
    const removeTimer = window.setTimeout(() => setVisible(false), 3000);

    return () => {
      window.clearTimeout(exitTimer);
      window.clearTimeout(removeTimer);
      document.body.style.overflow = previousOverflow;
    };
  }, [visible]);

  if (!visible) return null;

  return (
    <div
      className={`preloader${leaving ? " preloader--leaving" : ""}`}
      role="dialog"
      aria-label="Precision Metallurgy introduction"
      aria-modal="true"
    >
      <div className="preloader__scenes" aria-hidden="true">
        <img
          className="preloader__scene preloader__scene--one"
          src={industrialWide}
          alt=""
          fetchPriority="high"
        />
        <img
          className="preloader__scene preloader__scene--two"
          src={machiningDetail}
          alt=""
        />
        <img
          className="preloader__scene preloader__scene--three"
          src={materialMacro}
          alt=""
        />
      </div>
      <div className="preloader__shade" aria-hidden="true" />

      <div className="preloader__topline" aria-hidden="true">
        <span>Precision Metallurgy</span>
        <span>Est. 2021</span>
      </div>

      <div className="preloader__center">
        <svg
          className="preloader__mark"
          viewBox="0 0 100 100"
          fill="none"
          aria-hidden="true"
        >
          <circle className="preloader__outer-ring" cx="50" cy="50" r="44" />
          <circle className="preloader__inner-ring" cx="50" cy="50" r="34" />
          <circle className="preloader__core-ring" cx="50" cy="50" r="13" />
          <path className="preloader__crosshair" d="M50 10v27m0 26v27M10 50h27m26 0h27" />
          <circle className="preloader__core" cx="50" cy="50" r="3" />
        </svg>

        <p className="preloader__wordmark">PRECISION</p>
        <p className="preloader__descriptor">Metallurgy India</p>
        <p className="preloader__message">
          Engineered for demanding rolling mills
        </p>
      </div>

      <div className="preloader__footer" aria-hidden="true">
        <span>Industrial roll technology</span>
        <span>India / Established 2021</span>
      </div>

      <span className="preloader__progress" aria-hidden="true" />
      <button
        className="preloader__skip"
        type="button"
        onClick={() => setVisible(false)}
      >
        Skip intro <ArrowUpRight size={14} aria-hidden="true" />
      </button>
    </div>
  );
}
