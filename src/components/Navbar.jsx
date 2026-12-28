import { useEffect, useState } from "react";
import { SOCIAL_LINKS } from "../config/socialLinks";

const NAV_ITEMS = [
  { label: "Home",     href: "#home",     id: "home" },
  { label: "About",    href: "#about",    id: "about" },
  { label: "Projects", href: "#projects", id: "projects" },
  { label: "Contact",  href: "#contact",  id: "contact" },
];

export const Navbar = ({ menuOpen, setMenuOpen }) => {
  const [scrollProgress, setScrollProgress] = useState(0);
  const [scrolled, setScrolled]             = useState(false);
  const [activeSection, setActiveSection]   = useState("home");

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
  }, [menuOpen]);

  useEffect(() => {
    const handleScroll = () => {
      const top = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      setScrollProgress(docHeight > 0 ? Math.min(100, (top / docHeight) * 100) : 0);
      setScrolled(top > 24);
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const sectionIds = NAV_ITEMS.map(item => item.id);
    const elements = sectionIds
      .map(id => document.getElementById(id))
      .filter(Boolean);

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter(entry => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target?.id) {
          setActiveSection(visible[0].target.id);
        }
      },
      { threshold: [0.2, 0.45, 0.7], rootMargin: "-20% 0px -35% 0px" },
    );

    elements.forEach(el => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <nav
      className={`fixed top-0 z-40 w-full transition-all duration-300 ${
        scrolled
          ? "border-b border-white/[0.09] bg-[#020617]/88 shadow-[0_10px_35px_rgba(0,0,0,0.45)] backdrop-blur-2xl"
          : "border-b border-white/[0.05] bg-[#020617]/65 backdrop-blur-xl"
      }`}
    >
      {/* Reading progress bar */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-0 left-0 h-[2px] bg-gradient-to-r from-blue-500 via-indigo-400 to-cyan-400 shadow-[0_0_12px_rgba(56,189,248,0.65)] transition-[width] duration-150"
        style={{ width: `${scrollProgress}%` }}
      />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between">

          {/* Brand */}
          <a href="#home" className="flex items-center gap-2.5 group">
            <span className="h-2.5 w-2.5 rounded-full bg-gradient-to-tr from-cyan-400 to-indigo-500 shadow-[0_0_12px_rgba(56,189,248,0.7)] transition-transform group-hover:scale-125" />
            <span className="gradient-text font-semibold tracking-wide text-base sm:text-lg section-title">
              Junior Web Developer
            </span>
          </a>

          {/* Mobile hamburger */}
          <button
            type="button"
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-white/10 bg-white/5 text-slate-300 transition hover:border-cyan-400/35 hover:bg-blue-500/10 hover:text-white md:hidden"
            onClick={() => setMenuOpen(prev => !prev)}
            aria-label="Toggle Menu"
          >
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5">
              {menuOpen ? (
                <path strokeLinecap="round" strokeLinejoin="round" d="M6 18 18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5" />
              )}
            </svg>
          </button>

          {/* Desktop nav */}
          <div className="hidden items-center gap-1 md:flex">
            {NAV_ITEMS.slice(0, 3).map(link => (
              <a
                key={link.label}
                href={link.href}
                className={`nav-link px-4 py-1.5 rounded-full ${
                  activeSection === link.id ? "nav-link-active" : "hover:bg-white/5"
                }`}
              >
                {link.label}
              </a>
            ))}

            <div className="mx-3 h-4 w-px bg-white/12" />

            <a href={SOCIAL_LINKS.linkedin} target="_blank" rel="noreferrer" className="nav-link px-3.5 py-1.5 rounded-full hover:bg-white/5">
              LinkedIn
            </a>
            <a href={SOCIAL_LINKS.github} target="_blank" rel="noreferrer" className="nav-link px-3.5 py-1.5 rounded-full hover:bg-white/5">
              GitHub
            </a>

            <a href="#contact" className="ml-3 btn-primary !py-2 !px-5 !text-sm">
              Hire Me
            </a>
          </div>

        </div>
      </div>
    </nav>
  );
};
