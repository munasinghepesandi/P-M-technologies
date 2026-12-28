import { useEffect, useState } from "react";
import { RevealOnScroll } from "../RevealOnScroll";
import { SOCIAL_LINKS } from "../../config/socialLinks";
import profileImage from "../../assets/prf.jpeg";

const ROLES = [
  "Junior Web Developer",
  "React.js Developer",
  "Node.js & MongoDB Builder",
  "Responsive UI Specialist",
];

export const Home = () => {
  const [roleIndex, setRoleIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setRoleIndex(prev => (prev + 1) % ROLES.length);
    }, 2800);
    return () => clearInterval(timer);
  }, []);

  return (
    <section
      id="home"
      className="relative min-h-screen flex flex-col justify-center overflow-hidden px-4 sm:px-6 lg:px-8 pt-24 pb-16"
    >
      {/* Animated ambient aurora blobs */}
      <div className="pointer-events-none absolute -top-24 -left-16 h-96 w-96 rounded-full bg-blue-600/20 blur-[110px] animate-float-slow" />
      <div
        className="pointer-events-none absolute top-28 right-0 h-80 w-80 rounded-full bg-indigo-500/18 blur-[110px] animate-float-slow"
        style={{ animationDelay: "2.5s" }}
      />
      <div
        className="pointer-events-none absolute bottom-10 left-1/3 h-72 w-72 rounded-full bg-cyan-500/12 blur-[100px] animate-float-slow"
        style={{ animationDelay: "5s" }}
      />

      <RevealOnScroll>
        <div className="relative z-10 mx-auto grid w-full max-w-7xl items-center gap-12 lg:grid-cols-[minmax(0,1.15fr)_minmax(340px,0.85fr)] lg:gap-14">

          {/* ── Left: Text content ── */}
          <div className="flex flex-col items-start justify-center order-2 lg:order-1">

            {/* Availability pill */}
            <div className="mb-5 inline-flex items-center gap-2.5 rounded-full border border-emerald-400/25 bg-emerald-500/10 px-4 py-1.5 backdrop-blur-md">
              <span className="relative flex h-2.5 w-2.5">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-emerald-400" />
              </span>
              <span className="text-xs font-medium text-emerald-300 tracking-wide">
                Available for Junior Web Developer Roles
              </span>
            </div>

            {/* Greeting */}
            <p className="mb-2 text-base font-medium text-slate-400 tracking-wide">
              Hi, I&apos;m
            </p>

            {/* Name */}
            <h1 className="section-title mb-4 text-[2.95rem] sm:text-[4.25rem] xl:text-[5.4rem] font-bold leading-[0.94] tracking-[-0.045em]">
              <span className="gradient-text-animated block">Pesandi</span>
              <span className="text-white block">Munasinghe</span>
            </h1>

            {/* Dynamic role line */}
            <div className="mb-6 flex flex-wrap items-center gap-2.5">
              <span
                key={ROLES[roleIndex]}
                className="inline-flex items-center gap-2 rounded-full border border-cyan-400/30 bg-cyan-400/10 px-4 py-1.5 text-sm font-medium text-cyan-200 transition-all duration-300"
              >
                <span className="h-1.5 w-1.5 rounded-full bg-cyan-400" />
                {ROLES[roleIndex]}
              </span>
              <span className="rounded-full border border-white/[0.1] bg-white/[0.04] px-3.5 py-1.5 text-xs font-medium text-slate-300">
                BSc (Hons) Software Engineering
              </span>
            </div>

            {/* Bio */}
            <p className="mb-8 max-w-xl text-base leading-8 text-slate-300/85">
              Software Engineering undergraduate with internship experience developing hotel and property listing websites using <span className="text-white font-medium">React.js</span>, <span className="text-white font-medium">Node.js</span>, and <span className="text-white font-medium">MongoDB</span>. Focused on responsive interfaces, JWT authentication, reusable components, and clean API integration.
            </p>

            {/* CTAs + quick social icons */}
            <div className="mb-10 flex flex-wrap items-center gap-3">
              <a href="#projects" className="btn-primary">
                Explore Projects
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-4 h-4">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5 21 12m0 0-7.5 7.5M21 12H3" />
                </svg>
              </a>
              <a href="#contact" className="btn-secondary">
                Let&apos;s Talk
              </a>

              <div className="flex items-center gap-2 sm:ml-2">
                <a
                  href={SOCIAL_LINKS.github}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="GitHub"
                  className="flex h-11 w-11 items-center justify-center rounded-full border border-white/[0.1] bg-white/[0.04] text-slate-300 transition hover:border-cyan-400/45 hover:bg-blue-500/15 hover:text-white hover:-translate-y-0.5"
                >
                  <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5">
                    <path d="M12 .5C5.65.5.5 5.65.5 12c0 5.08 3.29 9.39 7.86 10.91.58.11.79-.25.79-.56 0-.28-.01-1.02-.02-2-3.2.7-3.88-1.54-3.88-1.54-.52-1.33-1.28-1.69-1.28-1.69-1.05-.72.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.76 2.7 1.25 3.36.96.1-.75.4-1.25.73-1.54-2.56-.29-5.25-1.28-5.25-5.69 0-1.26.45-2.29 1.19-3.1-.12-.29-.52-1.46.11-3.04 0 0 .97-.31 3.18 1.18a11.1 11.1 0 0 1 5.79 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.58.23 2.75.11 3.04.74.81 1.19 1.84 1.19 3.1 0 4.42-2.7 5.39-5.27 5.68.41.36.78 1.06.78 2.13 0 1.54-.01 2.78-.01 3.16 0 .31.21.68.8.56A11.51 11.51 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5Z" />
                  </svg>
                </a>
                <a
                  href={SOCIAL_LINKS.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="LinkedIn"
                  className="flex h-11 w-11 items-center justify-center rounded-full border border-white/[0.1] bg-white/[0.04] text-slate-300 transition hover:border-cyan-400/45 hover:bg-blue-500/15 hover:text-white hover:-translate-y-0.5"
                >
                  <svg viewBox="0 0 24 24" fill="currentColor" className="w-4.5 h-4.5">
                    <path d="M20.45 20.45h-3.56v-5.57c0-1.33-.02-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.94v5.67H9.35V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.45v6.29ZM5.34 7.43a2.06 2.06 0 1 1 0-4.12 2.06 2.06 0 0 1 0 4.12ZM7.12 20.45H3.56V9h3.56v11.45ZM22.22 0H1.77C.79 0 0 .77 0 1.72v20.56C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.72V1.72C24 .77 23.2 0 22.22 0Z" />
                  </svg>
                </a>
                <a
                  href={`mailto:${SOCIAL_LINKS.email}`}
                  aria-label="Email"
                  className="flex h-11 w-11 items-center justify-center rounded-full border border-white/[0.1] bg-white/[0.04] text-slate-300 transition hover:border-cyan-400/45 hover:bg-blue-500/15 hover:text-white hover:-translate-y-0.5"
                >
                  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.7} stroke="currentColor" className="w-5 h-5">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M21.75 6.75v10.5a2.25 2.25 0 0 1-2.25 2.25h-15a2.25 2.25 0 0 1-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0 0 19.5 4.5h-15a2.25 2.25 0 0 0-2.25 2.25m19.5 0v.243a2.25 2.25 0 0 1-1.07 1.916l-7.5 4.615a2.25 2.25 0 0 1-2.36 0L3.32 8.91a2.25 2.25 0 0 1-1.07-1.916V6.75" />
                  </svg>
                </a>
              </div>
            </div>

            {/* Stats Bento */}
            <div className="grid w-full max-w-lg grid-cols-3 gap-3">
              {[
                { value: "3rd Yr", label: "BSc Undergrad" },
                { value: "6+",     label: "Featured Projects" },
                { value: "15+",    label: "Technologies" },
              ].map(stat => (
                <div key={stat.label} className="glass-card rounded-2xl p-4 text-center">
                  <div className="text-xl sm:text-2xl font-bold gradient-text section-title">{stat.value}</div>
                  <div className="mt-1 text-[0.70rem] text-slate-400 leading-4">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>

          {/* ── Right: Clean Portrait Showcase (visible on mobile & desktop) ── */}
          <div className="relative flex items-center justify-center order-1 lg:order-2">
            {/* Soft radial halo */}
            <div className="pointer-events-none absolute h-[85%] w-[85%] rounded-full bg-gradient-to-tr from-blue-600/25 via-indigo-500/18 to-cyan-400/18 blur-3xl" />

            <div className="group relative aspect-square w-64 sm:w-80 lg:w-[410px] max-w-full overflow-hidden rounded-full border border-blue-400/35 bg-slate-900/70 p-1.5 shadow-[0_0_55px_rgba(37,99,235,0.32)] transition-all duration-500 hover:border-cyan-300/60 hover:shadow-[0_0_70px_rgba(56,189,248,0.42)]">
              <img
                src={profileImage}
                alt="Pesandi Munasinghe"
                className="h-full w-full rounded-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-105"
              />
              <div className="pointer-events-none absolute inset-1.5 rounded-full bg-gradient-to-t from-[#020617]/35 via-transparent to-transparent" />
            </div>
          </div>

        </div>
      </RevealOnScroll>

      {/* Scroll-down indicator */}
      <a
        href="#about"
        aria-label="Scroll to About section"
        className="hidden lg:flex absolute bottom-6 left-1/2 -translate-x-1/2 flex-col items-center gap-1.5 text-slate-500 hover:text-cyan-300 transition-colors"
      >
        <span className="text-[0.65rem] uppercase tracking-[0.25em]">Scroll</span>
        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.8} stroke="currentColor" className="w-4 h-4 animate-scroll-bounce">
          <path strokeLinecap="round" strokeLinejoin="round" d="m19.5 8.25-7.5 7.5-7.5-7.5" />
        </svg>
      </a>
    </section>
  );
};
