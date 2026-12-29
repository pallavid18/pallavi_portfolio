import { useEffect, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { navLinks, profile } from "../data/portfolioData";

const sectionIds = navLinks.map((link) => link.id);

function scrollToSection(id) {
  const node = document.getElementById(id);
  if (!node) return;
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  node.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" });
}

export default function Navbar() {
  const reduce = useReducedMotion();
  const [open, setOpen] = useState(false);
  const [stuck, setStuck] = useState(false);
  const [active, setActive] = useState("home");

  useEffect(() => {
    const onScroll = () => setStuck(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const nodes = sectionIds.map((id) => document.getElementById(id)).filter(Boolean);
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (visible?.target?.id) setActive(visible.target.id);
      },
      { rootMargin: "-38% 0px -45% 0px", threshold: [0.1, 0.3, 0.55] }
    );
    nodes.forEach((node) => observer.observe(node));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!open) return undefined;
    const onKey = (event) => {
      if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const go = (id) => {
    setOpen(false);
    scrollToSection(id);
  };

  return (
    <header className={`nav ${stuck ? "is-stuck" : ""}`}>
      <div className="container nav-inner">
        <button className="brand" type="button" onClick={() => go("home")}>
          <span className="brand-mark">PD</span>
          <span className="brand-name">{profile.name}</span>
        </button>

        <nav className="nav-links" aria-label="Primary">
          {navLinks.map((link) => {
            const isActive = active === link.id;
            return (
              <button
                key={link.id}
                type="button"
                className={`nav-link ${isActive ? "is-active" : ""}`}
                onClick={() => go(link.id)}
              >
                {link.label}
                {isActive ? (
                  <motion.span
                    layoutId={reduce ? undefined : "nav-underline"}
                    className="nav-underline"
                    transition={{ type: "spring", stiffness: 360, damping: 32 }}
                  />
                ) : null}
              </button>
            );
          })}
        </nav>

        <div className="nav-actions">
          <a className="btn-outline btn-compact" href={profile.resume} download>
            Resume
            <ArrowUpRight size={14} aria-hidden="true" />
          </a>
          <button
            className="menu-toggle"
            type="button"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            onClick={() => setOpen((value) => !value)}
          >
            {open ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </div>

      {open ? (
        <div className="container">
          <nav className="nav-drawer" aria-label="Mobile">
            {navLinks.map((link) => (
              <button
                key={link.id}
                type="button"
                className={`nav-link ${active === link.id ? "is-active" : ""}`}
                onClick={() => go(link.id)}
              >
                {link.label}
              </button>
            ))}
            <a className="btn-champagne" href={profile.resume} download style={{ marginTop: "8px" }}>
              Download Resume
              <ArrowUpRight size={15} aria-hidden="true" />
            </a>
          </nav>
        </div>
      ) : null}
    </header>
  );
}

export { scrollToSection };
