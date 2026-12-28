import { useEffect, useState } from "react";
import { RevealOnScroll } from "../RevealOnScroll";

import dressmeImg from "../../assets/projects/dressme.jpg";
import lmsDashboardImg from "../../assets/projects/lms-dashboard.jpg";
import portfolioImg from "../../assets/projects/portfolio.jpg";
import aiChatbotImg from "../../assets/projects/ai-chatbot.jpg";
import avuruduImg from "../../assets/projects/avurudu.jpg";
import esayImg from "../../assets/projects/esay.jpg";

const projects = [
  {
    id: 1,
    category: "Full-Stack",
    title: "DressMe | Fashion Storefront",
    date: "Mar 2026",
    image: dressmeImg,
    description:
      "Developed a fashion storefront with a React 19 frontend and Node.js/Express.js backend using Vite and Tailwind CSS 4. Implemented JWT authentication, bcrypt password hashing, and MongoDB/Mongoose data management.",
    highlights: [
      "Built full-stack architecture with React 19, Vite, Node.js, and Express.js",
      "Implemented secure user authentication using JWT and bcrypt password hashing",
      "Designed product browsing flows and responsive Tailwind CSS 4 layouts",
      "Managed persistent application data with MongoDB and Mongoose",
    ],
    tech: ["React 19", "Node.js", "Express.js", "MongoDB", "Mongoose", "JWT", "Tailwind CSS 4"],
    link: "https://pmtech-dressme.netlify.app/",
    github: "https://github.com/munasinghepesandi/DressMe",
    status: "Live",
  },
  {
    id: 2,
    category: "Dashboard",
    title: "LMS Dashboard",
    date: "Oct 2025",
    image: lmsDashboardImg,
    description:
      "Developed a responsive administration dashboard for educational management using React.js and JavaScript. Built modular, reusable components with Ant Design and adapted layouts across screen sizes using Tailwind CSS.",
    highlights: [
      "Engineered modular, reusable UI components with Ant Design",
      "Designed clean responsive layouts adapting cleanly across mobile and desktop",
      "Structured academic management views for clarity and daily student utility",
    ],
    tech: ["React.js", "JavaScript", "Tailwind CSS", "Ant Design"],
    link: "https://pmtech-dashboard.netlify.app/",
    github: "https://github.com/munasinghepesandi/dashboard",
    status: "Live",
  },
  {
    id: 3,
    category: "Portfolio",
    title: "P&M Technologies Portfolio",
    date: "Oct 2025",
    image: portfolioImg,
    description:
      "Designed and developed a personal portfolio to present development work and technical capabilities. Created responsive layouts focusing on usability and visual consistency across mobile and desktop devices.",
    highlights: [
      "Crafted responsive glassmorphism UI with smooth micro-interactions",
      "Built interactive project showcases, skill filters, and contact form integration",
      "Focused on accessibility, performance, and visual consistency across viewports",
    ],
    tech: ["React.js", "JavaScript", "Tailwind CSS"],
    link: "https://pm-techprofile.netlify.app/",
    github: "https://github.com/munasinghepesandi/P-M-technologies",
    status: "Live",
  },
  {
    id: 4,
    category: "AI Platform",
    title: "AI Chatbot",
    date: "Apr 2026",
    image: aiChatbotImg,
    description:
      "Developed a responsive browser-based chat interface integrated with OpenRouter language models. Implemented local chat history using browser local storage, combining frontend UI with external API integration.",
    highlights: [
      "Integrated OpenRouter LLM APIs for real-time browser-based conversations",
      "Persisted chat history locally via browser localStorage",
      "Designed a clean, responsive conversational interface with Tailwind CSS",
    ],
    tech: ["HTML", "JavaScript", "Tailwind CSS", "OpenRouter"],
    link: "https://simple-aichatbot.netlify.app/",
    github: "https://github.com/munasinghepesandi/AI-Chatbot",
    status: "Live",
  },
  {
    id: 5,
    category: "Mobile App",
    title: "Avurudu 2026",
    date: "Mar 2026",
    image: avuruduImg,
    description:
      "Developed a cross-platform mobile application using React Native, TypeScript, and Expo with bilingual Sinhala and English support. Implemented real-time countdowns for auspicious times, Expo Router navigation, and a Netlify web demo.",
    highlights: [
      "Built bilingual Sinhala & English experience for Sri Lankan New Year",
      "Implemented real-time countdown timers for traditional auspicious rituals",
      "Used TypeScript and Expo Router navigation with a live Netlify web demo",
    ],
    tech: ["React Native", "TypeScript", "Expo", "Expo Router"],
    link: "https://avurudu2026.netlify.app/",
    github: "https://github.com/munasinghepesandi/AvuruduApp",
    status: "Live",
  },
  {
    id: 6,
    category: "Web App",
    title: "E-SAY Education",
    date: "Oct – Dec 2024",
    image: esayImg,
    description:
      "Frontend Developer on a collaborative educational website. Developed user registration and login interfaces with client-side form validation and contributed frontend functionality using PHP, JavaScript, AJAX, and MySQL.",
    highlights: [
      "Collaborated as Frontend Developer in a group educational platform project",
      "Built user registration and login interfaces with client-side form validation",
      "Integrated frontend interactions with PHP, AJAX, and MySQL backend flows",
    ],
    tech: ["PHP", "JavaScript", "AJAX", "MySQL"],
    link: null,
    github: "https://github.com/BOREiX/e-say",
    status: "Completed",
  },
];

const CATEGORIES = ["All", "Full-Stack", "Dashboard", "AI Platform", "Mobile App", "Web App", "Portfolio"];

const statusColor = {
  Live:      { dot: "bg-emerald-400", text: "text-emerald-300", bg: "bg-emerald-500/15 border-emerald-400/25" },
  Completed: { dot: "bg-cyan-400",    text: "text-cyan-300",    bg: "bg-cyan-500/15 border-cyan-400/25" },
  Ongoing:   { dot: "bg-amber-400",   text: "text-amber-300",   bg: "bg-amber-500/15 border-amber-400/25" },
};

const ExternalIcon = ({ className = "w-3.5 h-3.5" }) => (
  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className={className}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 6H5.25A2.25 2.25 0 0 0 3 8.25v10.5A2.25 2.25 0 0 0 5.25 21h10.5A2.25 2.25 0 0 0 18 18.75V10.5m-10.5 6L21 3m0 0h-5.25M21 3v5.25" />
  </svg>
);

export const Projects = () => {
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [activeProject, setActiveProject]       = useState(null);

  const filteredProjects =
    selectedCategory === "All"
      ? projects
      : projects.filter(p => p.category === selectedCategory);

  useEffect(() => {
    if (!activeProject) return;

    const handleKeyDown = (event) => {
      if (event.key === "Escape") setActiveProject(null);
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [activeProject]);

  return (
    <section
      id="projects"
      className="min-h-screen flex items-center justify-center px-4 sm:px-6 lg:px-8 py-20 md:py-28"
    >
      <RevealOnScroll>
        <div className="mx-auto max-w-7xl">

          {/* Header */}
          <div className="mb-10 text-center">
            <div className="section-eyebrow text-cyan-400/90">
              <span className="h-px w-6 bg-cyan-400/50" />
              Selected Work
              <span className="h-px w-6 bg-cyan-400/50" />
            </div>
            <h2 className="section-title mt-3 text-3xl sm:text-4xl md:text-5xl font-bold text-white">
              Things I&apos;ve{" "}
              <span className="gradient-text">built &amp; shipped.</span>
            </h2>
            <p className="mx-auto mt-4 max-w-2xl text-slate-400">
              Filter by category or click any project to explore architecture highlights, tech stack, live demos, and source code.
            </p>
          </div>

          {/* Filter Bar */}
          <div className="mb-10 flex flex-wrap items-center justify-center gap-2">
            {CATEGORIES.map(category => (
              <button
                key={category}
                type="button"
                onClick={() => setSelectedCategory(category)}
                className={`filter-pill ${
                  selectedCategory === category ? "filter-pill-active" : ""
                }`}
              >
                {category}
                {category === "All" && (
                  <span className="ml-1.5 rounded-full bg-white/10 px-1.5 py-0.5 text-[0.65rem]">
                    {projects.length}
                  </span>
                )}
              </button>
            ))}
          </div>

          {/* Project Grid */}
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {filteredProjects.map(project => {
              const sc = statusColor[project.status] ?? {
                dot: "bg-slate-400",
                text: "text-slate-300",
                bg: "bg-slate-500/15 border-slate-400/25",
              };

              return (
                <article
                  key={project.id}
                  onClick={() => setActiveProject(project)}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") {
                      e.preventDefault();
                      setActiveProject(project);
                    }
                  }}
                  className="glass-card group flex flex-col rounded-3xl overflow-hidden cursor-pointer focus:outline-none focus:ring-2 focus:ring-cyan-400/50"
                >
                  {/* Image showcase */}
                  <div className="relative aspect-video w-full overflow-hidden bg-slate-950">
                    <img
                      src={project.image}
                      alt={`${project.title} preview`}
                      loading="lazy"
                      className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-108"
                    />
                    <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0b1224] via-transparent to-black/25" />

                    {/* Top badges */}
                    <div className="absolute top-3 left-3 right-3 flex items-center justify-between gap-2">
                      <span className="rounded-full border border-white/15 bg-slate-950/75 px-3 py-1 text-[0.66rem] font-semibold uppercase tracking-wider text-cyan-200 backdrop-blur-md">
                        {project.category}
                      </span>
                      <span className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-[0.68rem] font-medium backdrop-blur-md ${sc.bg} ${sc.text}`}>
                        <span className={`h-1.5 w-1.5 rounded-full ${sc.dot}`} />
                        {project.status}
                      </span>
                    </div>

                    {/* Hover overlay prompt */}
                    <div className="absolute inset-0 flex items-center justify-center bg-slate-950/45 opacity-0 transition-opacity duration-300 group-hover:opacity-100 backdrop-blur-[2px]">
                      <span className="inline-flex items-center gap-2 rounded-full border border-cyan-300/45 bg-slate-950/85 px-4 py-2 text-xs font-semibold text-white shadow-[0_8px_28px_rgba(0,0,0,0.6)]">
                        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-3.5 h-3.5 text-cyan-300">
                          <path strokeLinecap="round" strokeLinejoin="round" d="M2.036 12.322a1.012 1.012 0 0 1 0-.639C3.423 7.51 7.36 4.5 12 4.5c4.638 0 8.573 3.007 9.963 7.178.07.207.07.431 0 .639C20.577 16.49 16.64 19.5 12 19.5c-4.638 0-8.573-3.007-9.963-7.178Z" />
                          <path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z" />
                        </svg>
                        View Case Study
                      </span>
                    </div>
                  </div>

                  {/* Card body */}
                  <div className="flex flex-1 flex-col p-6">
                    <div className="flex items-start justify-between gap-2">
                      <h3 className="section-title text-lg font-semibold text-white leading-snug group-hover:text-cyan-200 transition-colors">
                        {project.title}
                      </h3>
                      <span className="shrink-0 text-[0.70rem] text-slate-500 pt-1">{project.date}</span>
                    </div>

                    <p className="mt-2.5 text-sm leading-6 text-slate-400 line-clamp-3 flex-1">
                      {project.description}
                    </p>

                    {/* Tech tags */}
                    <div className="mt-4 flex flex-wrap gap-1.5">
                      {project.tech.slice(0, 4).map(t => (
                        <span
                          key={t}
                          className="rounded-full border border-white/[0.08] bg-white/[0.04] px-2.5 py-0.5 text-[0.70rem] text-slate-300"
                        >
                          {t}
                        </span>
                      ))}
                      {project.tech.length > 4 && (
                        <span className="rounded-full border border-cyan-400/20 bg-cyan-400/10 px-2.5 py-0.5 text-[0.70rem] text-cyan-300">
                          +{project.tech.length - 4}
                        </span>
                      )}
                    </div>

                    {/* Links row */}
                    <div
                      className="mt-5 pt-4 border-t border-white/[0.06] flex flex-wrap items-center justify-between gap-3"
                      onClick={(e) => e.stopPropagation()}
                    >
                      <div className="flex items-center gap-4">
                        {project.link && (
                          <a
                            href={project.link}
                            target="_blank"
                            rel="noreferrer"
                            className="inline-flex items-center gap-1.5 text-xs font-semibold text-cyan-300 hover:text-white transition-colors"
                          >
                            Live Demo
                            <ExternalIcon />
                          </a>
                        )}
                        {project.github && (
                          <a
                            href={project.github}
                            target="_blank"
                            rel="noreferrer"
                            className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-400 hover:text-white transition-colors"
                          >
                            GitHub
                            <ExternalIcon />
                          </a>
                        )}
                      </div>
                      <button
                        type="button"
                        onClick={() => setActiveProject(project)}
                        className="text-xs font-medium text-slate-500 hover:text-cyan-300 transition-colors cursor-pointer"
                      >
                        Details →
                      </button>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </RevealOnScroll>

      {/* Case-study detail modal */}
      {activeProject && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activeProject.title}
          onClick={() => setActiveProject(null)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/80 p-4 backdrop-blur-md"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="animate-modal-in relative w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-3xl border border-white/[0.12] bg-[#0b1224] shadow-[0_32px_90px_rgba(0,0,0,0.75)]"
          >
            {/* Close button */}
            <button
              type="button"
              onClick={() => setActiveProject(null)}
              aria-label="Close project details"
              className="absolute top-4 right-4 z-10 flex h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-slate-950/80 text-slate-200 backdrop-blur-md transition hover:border-cyan-400/50 hover:text-white cursor-pointer"
            >
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-4 h-4">
                <path strokeLinecap="round" strokeLinejoin="round" d="M6 18 18 6M6 6l12 12" />
              </svg>
            </button>

            {/* Preview image */}
            <div className="relative aspect-video w-full overflow-hidden bg-slate-950">
              <img
                src={activeProject.image}
                alt={`${activeProject.title} showcase`}
                className="h-full w-full object-cover"
              />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0b1224] via-transparent to-transparent" />
            </div>

            {/* Modal content */}
            <div className="p-6 sm:p-8 -mt-4 relative">
              <div className="flex flex-wrap items-center gap-2 mb-3">
                <span className="rounded-full border border-cyan-400/25 bg-cyan-400/10 px-3 py-1 text-[0.68rem] font-semibold uppercase tracking-wider text-cyan-200">
                  {activeProject.category}
                </span>
                <span className="rounded-full border border-white/[0.1] bg-white/[0.04] px-3 py-1 text-[0.68rem] font-medium text-slate-300">
                  {activeProject.date}
                </span>
              </div>

              <h3 className="section-title text-2xl sm:text-3xl font-bold text-white">
                {activeProject.title}
              </h3>

              <p className="mt-3 text-sm leading-7 text-slate-300/90">
                {activeProject.description}
              </p>

              {/* Highlights */}
              <div className="mt-6">
                <h4 className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-500 mb-3">
                  Key Highlights
                </h4>
                <ul className="space-y-2.5 text-sm text-slate-300">
                  {activeProject.highlights.map((item, idx) => (
                    <li key={idx} className="flex gap-3">
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-cyan-400" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Tech Stack */}
              <div className="mt-6">
                <h4 className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-500 mb-3">
                  Tech Stack
                </h4>
                <div className="flex flex-wrap gap-2">
                  {activeProject.tech.map(t => (
                    <span key={t} className="skill-tag">
                      {t}
                    </span>
                  ))}
                </div>
              </div>

              {/* Modal Actions */}
              <div className="mt-8 pt-5 border-t border-white/[0.08] flex flex-wrap gap-3">
                {activeProject.link && (
                  <a
                    href={activeProject.link}
                    target="_blank"
                    rel="noreferrer"
                    className="btn-primary"
                  >
                    Visit Live Demo
                    <ExternalIcon className="w-4 h-4" />
                  </a>
                )}
                {activeProject.github && (
                  <a
                    href={activeProject.github}
                    target="_blank"
                    rel="noreferrer"
                    className="btn-secondary"
                  >
                    View Source Code
                    <ExternalIcon className="w-4 h-4" />
                  </a>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
