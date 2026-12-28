import { SOCIAL_LINKS } from "../config/socialLinks";

export const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="relative z-10 border-t border-white/[0.07] bg-[#020617]/90 backdrop-blur-xl px-4 sm:px-6 lg:px-8 py-12">
      <div className="mx-auto max-w-7xl">

        {/* Top row */}
        <div className="flex flex-col gap-10 md:flex-row md:items-start md:justify-between">

          {/* Brand block */}
          <div className="max-w-sm">
            <a href="#home" className="inline-flex items-center gap-3 mb-4 group">
              <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-blue-600/30 to-cyan-500/20 border border-cyan-400/30 text-cyan-300 font-bold text-xs shadow-[0_0_20px_rgba(56,189,248,0.18)] transition group-hover:scale-105">
                PM
              </div>
              <span className="font-semibold text-white text-sm section-title tracking-wide">
                Pesandi <span className="text-cyan-400 mx-0.5">|</span> Munasinghe
              </span>
            </a>
            <p className="text-sm leading-7 text-slate-400">
              Junior Web Developer specializing in React.js, Node.js, and responsive web applications. Based in Waskaduwa, Sri Lanka&nbsp;🇱🇰
            </p>
          </div>

          {/* Link columns */}
          <div className="flex flex-wrap gap-10 sm:gap-16">
            <div>
              <div className="text-xs uppercase tracking-widest text-slate-500 mb-4 font-semibold">Navigation</div>
              <div className="flex flex-col gap-2.5">
                {["Home", "About", "Projects", "Contact"].map(item => (
                  <a key={item} href={`#${item.toLowerCase()}`} className="text-sm text-slate-400 hover:text-cyan-300 transition-colors">
                    {item}
                  </a>
                ))}
              </div>
            </div>
            <div>
              <div className="text-xs uppercase tracking-widest text-slate-500 mb-4 font-semibold">Connect</div>
              <div className="flex flex-col gap-2.5">
                <a href={SOCIAL_LINKS.linkedin} target="_blank" rel="noreferrer" className="text-sm text-slate-400 hover:text-cyan-300 transition-colors flex items-center gap-1">
                  LinkedIn
                  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-3 h-3"><path strokeLinecap="round" strokeLinejoin="round" d="M13.5 6H5.25A2.25 2.25 0 0 0 3 8.25v10.5A2.25 2.25 0 0 0 5.25 21h10.5A2.25 2.25 0 0 0 18 18.75V10.5m-10.5 6L21 3m0 0h-5.25M21 3v5.25" /></svg>
                </a>
                <a href={SOCIAL_LINKS.github} target="_blank" rel="noreferrer" className="text-sm text-slate-400 hover:text-cyan-300 transition-colors flex items-center gap-1">
                  GitHub
                  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-3 h-3"><path strokeLinecap="round" strokeLinejoin="round" d="M13.5 6H5.25A2.25 2.25 0 0 0 3 8.25v10.5A2.25 2.25 0 0 0 5.25 21h10.5A2.25 2.25 0 0 0 18 18.75V10.5m-10.5 6L21 3m0 0h-5.25M21 3v5.25" /></svg>
                </a>
                <a href={`mailto:${SOCIAL_LINKS.email}`} className="text-sm text-slate-400 hover:text-cyan-300 transition-colors">
                  {SOCIAL_LINKS.email}
                </a>
              </div>
            </div>
            <div>
              <div className="text-xs uppercase tracking-widest text-slate-500 mb-4 font-semibold">Quick Action</div>
              <a
                href="#home"
                className="inline-flex items-center gap-2 rounded-full border border-white/[0.1] bg-white/[0.04] px-4 py-2 text-xs font-medium text-slate-300 transition hover:border-cyan-400/40 hover:text-white hover:-translate-y-0.5"
              >
                Back to top
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-3.5 h-3.5">
                  <path strokeLinecap="round" strokeLinejoin="round" d="m4.5 15.75 7.5-7.5 7.5 7.5" />
                </svg>
              </a>
            </div>
          </div>
        </div>

        {/* Bottom row */}
        <div className="mt-10 pt-6 border-t border-white/[0.06] flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-xs text-slate-500">
            &copy; {currentYear} Pesandi Munasinghe. All rights reserved.
          </p>
          <p className="text-xs text-slate-500">
            Crafted with React &amp; Tailwind CSS
          </p>
        </div>

      </div>
    </footer>
  );
};
