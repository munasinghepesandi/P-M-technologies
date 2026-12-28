import { RevealOnScroll } from "../RevealOnScroll";

const projects = [
  {
    id: 1,
    category: "Full-Stack",
    title: "DressMe | Fashion Storefront",
    date: "Mar 2026",
    description:
      "Developed a fashion storefront with a React 19 frontend and Node.js/Express.js backend using Vite and Tailwind CSS 4. Implemented JWT authentication, bcrypt password hashing, and MongoDB/Mongoose data management.",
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
    description:
      "Developed a responsive administration dashboard for educational management using React.js and JavaScript. Built modular, reusable components with Ant Design and adapted layouts across screen sizes using Tailwind CSS.",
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
    description:
      "Designed and developed a personal portfolio to present development work and technical capabilities. Created responsive layouts focusing on usability and visual consistency across mobile and desktop devices.",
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
    description:
      "Developed a responsive browser-based chat interface integrated with OpenRouter language models. Implemented local chat history using browser local storage, combining frontend UI with external API integration.",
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
    description:
      "Developed a cross-platform mobile application using React Native, TypeScript, and Expo with bilingual Sinhala and English support. Implemented real-time countdowns for auspicious times, Expo Router navigation, and a Netlify web demo.",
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
    description:
      "Frontend Developer on a collaborative educational website. Developed user registration and login interfaces with client-side form validation and contributed frontend functionality using PHP, JavaScript, AJAX, and MySQL.",
    tech: ["PHP", "JavaScript", "AJAX", "MySQL"],
    link: null,
    github: "https://github.com/BOREiX/e-say",
    status: "Completed",
  },
];

const statusColor = {
  Live:      { dot: "bg-green-400", text: "text-green-400" },
  Completed: { dot: "bg-blue-400",  text: "text-blue-400" },
  Ongoing:   { dot: "bg-yellow-400", text: "text-yellow-400" },
};

export const Projects = () => {
  return (
    <section
      id="projects"
      className="min-h-screen flex items-center justify-center px-4 sm:px-6 lg:px-8 py-20 md:py-28"
    >
      <RevealOnScroll>
        <div className="mx-auto max-w-7xl">

          {/* Header */}
          <div className="mb-12 text-center">
            <div className="section-eyebrow text-blue-400/80">Portfolio</div>
            <h2 className="section-title mt-3 text-3xl sm:text-4xl md:text-5xl font-bold text-white">
              Things I've{" "}
              <span className="gradient-text">built &amp; shipped.</span>
            </h2>
            <p className="mx-auto mt-4 max-w-2xl text-slate-400">
              A selection of projects showcasing responsive UI design, React.js &amp; Node.js development, API integration, and mobile app building.
            </p>
          </div>

          {/* Grid */}
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {projects.map(project => {
              const sc = statusColor[project.status] ?? { dot: "bg-slate-400", text: "text-slate-400" };
              return (
                <article
                  key={project.id}
                  className="glass-card group relative flex flex-col rounded-2xl p-6 overflow-hidden"
                >
                  {/* Top row */}
                  <div className="flex items-center justify-between gap-2 mb-4">
                    <span className="rounded-full border border-blue-500/20 bg-blue-500/8 px-3 py-1 text-[0.68rem] font-semibold uppercase tracking-wider text-blue-300">
                      {project.category}
                    </span>
                    <span className={`flex items-center gap-1.5 text-xs font-medium ${sc.text}`}>
                      <span className={`h-1.5 w-1.5 rounded-full ${sc.dot}`} />
                      {project.status}
                    </span>
                  </div>

                  {/* Title & Date */}
                  <h3 className="section-title text-lg font-semibold text-white leading-snug">
                    {project.title}
                  </h3>
                  <p className="mt-1 mb-3 text-xs text-slate-500">{project.date}</p>

                  {/* Description */}
                  <p className="text-sm leading-6 text-slate-400 flex-1">
                    {project.description}
                  </p>

                  {/* Tech tags */}
                  <div className="mt-5 flex flex-wrap gap-1.5">
                    {project.tech.map(t => (
                      <span key={t} className="rounded-full border border-white/[0.08] bg-white/[0.04] px-2.5 py-0.5 text-[0.72rem] text-slate-400">
                        {t}
                      </span>
                    ))}
                  </div>

                  {/* Links */}
                  <div className="mt-5 flex flex-wrap items-center gap-4">
                    {project.link && (
                      <a
                        href={project.link}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1.5 text-sm text-blue-400 font-medium hover:text-blue-300 transition-colors"
                      >
                        Live Demo
                        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-3.5 h-3.5">
                          <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 6H5.25A2.25 2.25 0 0 0 3 8.25v10.5A2.25 2.25 0 0 0 5.25 21h10.5A2.25 2.25 0 0 0 18 18.75V10.5m-10.5 6L21 3m0 0h-5.25M21 3v5.25" />
                        </svg>
                      </a>
                    )}
                    {project.github && (
                      <a
                        href={project.github}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1.5 text-sm text-slate-400 font-medium hover:text-white transition-colors"
                      >
                        GitHub
                        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-3.5 h-3.5">
                          <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 6H5.25A2.25 2.25 0 0 0 3 8.25v10.5A2.25 2.25 0 0 0 5.25 21h10.5A2.25 2.25 0 0 0 18 18.75V10.5m-10.5 6L21 3m0 0h-5.25M21 3v5.25" />
                        </svg>
                      </a>
                    )}
                  </div>

                  {/* Hover radial glow */}
                  <div className="pointer-events-none absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 bg-[radial-gradient(circle_at_50%_0%,rgba(59,130,246,0.07),transparent_70%)]" />
                </article>
              );
            })}
          </div>

        </div>
      </RevealOnScroll>
    </section>
  );
};
