import { useEffect, useState } from "react";
import { ArrowUp, Mail } from "lucide-react";
import { navLinks, profile } from "../data/portfolioData";
import { scrollToSection } from "./Navbar";
import { GitHubIcon, LinkedInIcon } from "./SocialIcons";

export default function Footer() {
  const [showTop, setShowTop] = useState(false);

  useEffect(() => {
    const onScroll = () => setShowTop(window.scrollY > 420);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <footer className="footer">
        <div className="container footer-inner">
          <div className="footer-brand">
            <span className="footer-name">{profile.name}</span>
            <span className="footer-copy">
              &copy; {new Date().getFullYear()} · {profile.role} · {profile.location}
            </span>
          </div>

          <nav className="footer-links" aria-label="Footer">
            {navLinks.map((link) => (
              <button key={link.id} type="button" onClick={() => scrollToSection(link.id)}>
                {link.label}
              </button>
            ))}
          </nav>

          <div className="hero-socials">
            <a
              className="minimal-icon-link"
              href={profile.github}
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub profile"
            >
              <GitHubIcon size={16} />
            </a>
            <a
              className="minimal-icon-link"
              href={profile.linkedin}
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn profile"
            >
              <LinkedInIcon size={16} />
            </a>
            <a className="minimal-icon-link" href={`mailto:${profile.email}`} aria-label="Send email">
              <Mail size={16} />
            </a>
          </div>
        </div>
      </footer>

      {showTop ? (
        <button
          className="to-top"
          type="button"
          onClick={() => scrollToSection("home")}
          aria-label="Back to top"
        >
          <ArrowUp size={17} />
        </button>
      ) : null}
    </>
  );
}
