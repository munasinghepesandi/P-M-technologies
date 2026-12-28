import { useState } from "react";
import { RevealOnScroll } from "../RevealOnScroll";

const SKILL_GROUPS = [
  {
    key: "frontend",
    label: "Frontend",
    items: [
      "React.js", "JavaScript", "TypeScript", "HTML",
      "Responsive Design", "Reusable Components",
      "Tailwind CSS", "Ant Design", "shadcn/ui", "Bootstrap",
    ],
  },
  {
    key: "backend",
    label: "Backend & Databases",
    items: [
      "Node.js", "Express.js", "RESTful APIs",
      "MongoDB", "Mongoose", "MySQL", "PHP", "Java", "AJAX",
    ],
  },
  {
    key: "auth-ai",
    label: "Authentication",
    items: ["JWT", "bcrypt", "Client-side Validation"],
  },
  {
    key: "auth-ai",
    label: "AI & API Integration",
    items: [
      "OpenAI API", "OpenRouter", "LLM Integration",
      "JSON Parsing", "Prompt Engineering", "RAG (Foundational)",
    ],
  },
  {
    key: "mobile",
    label: "Mobile",
    items: ["React Native", "Expo", "Expo Router"],
  },
  {
    key: "tools",
    label: "Tools & Platforms",
    items: [
      "Git", "GitHub", "Vite", "Netlify",
      "VS Code", "IntelliJ IDEA", "NetBeans", "MySQL Workbench", "Python Fundamentals",
    ],
  },
];

const SKILL_TABS = [
  { key: "all",      label: "All Skills" },
  { key: "frontend", label: "Frontend" },
  { key: "backend",  label: "Backend & DB" },
  { key: "auth-ai",  label: "Auth & AI" },
  { key: "mobile",   label: "Mobile" },
  { key: "tools",    label: "Tools" },
];

export const About = () => {
  const [activeTab, setActiveTab] = useState("all");

  const visibleGroups =
    activeTab === "all"
      ? SKILL_GROUPS
      : SKILL_GROUPS.filter(group => group.key === activeTab);

  const experienceHighlights = [
    "Designed and developed the complete responsive frontend for a hotel website across mobile and desktop devices.",
    "Established database connectivity and collaborated on backend functionality for a property listing website using Node.js and MongoDB.",
    "Worked with React.js, Node.js, and MongoDB across frontend development, backend integration, and application data management.",
    "Collaborated with team members to implement features, resolve technical bugs, and maintain functionality using Git and GitHub.",
  ];

  const training = [
    {
      icon: "🏆",
      title: "Full-Stack Development Course",
      org: "STEM Link, Colombo, Sri Lanka",
      time: "6 Months",
    },
    {
      icon: "💡",
      title: "Web Development Bootcamp",
      org: "CodeVerse, London, UK · Online",
      time: "React.js, Node.js & Generative AI",
    },
  ];

  const softSkills = [
    { icon: "🤝", label: "Teamwork & Collaboration" },
    { icon: "🔍", label: "Problem-Solving & Debugging" },
    { icon: "⏱️", label: "Time Management & Organisation" },
    { icon: "📚", label: "Adaptability & Continuous Learning" },
    { icon: "🎨", label: "Creativity & UI Design" },
  ];

  return (
    <section
      id="about"
      className="min-h-screen flex items-center justify-center px-4 sm:px-6 lg:px-8 py-20 md:py-28"
    >
      <RevealOnScroll>
        <div className="mx-auto max-w-7xl">

          {/* Section header */}
          <div className="mb-14 text-center">
            <div className="section-eyebrow text-cyan-400/90">
              <span className="h-px w-6 bg-cyan-400/50" />
              About Me
              <span className="h-px w-6 bg-cyan-400/50" />
            </div>
            <h2 className="section-title mt-3 text-3xl sm:text-4xl md:text-5xl font-bold text-white">
              Building the web with{" "}
              <span className="gradient-text">precision &amp; craft.</span>
            </h2>
            <p className="mx-auto mt-4 max-w-2xl text-slate-400 leading-7">
              A third-year Software Engineering undergraduate focused on responsive web applications, clean reusable components, and practical full-stack API integration.
            </p>
          </div>

          {/* Bento grid */}
          <div className="grid gap-5 lg:grid-cols-[1.2fr_0.8fr]">

            {/* Left column */}
            <div className="space-y-5">

              {/* Bio card */}
              <div className="glass-card rounded-3xl p-7 md:p-8">
                <div className="flex flex-wrap items-start justify-between gap-4">
                  <div>
                    <h3 className="section-title text-2xl font-bold text-white">Pesandi Munasinghe</h3>
                    <p className="mt-1 text-sm font-medium text-cyan-400">
                      Junior Web Developer · React.js &amp; Node.js
                    </p>
                  </div>
                  <div className="flex flex-wrap items-center gap-2">
                    {["Sinhala", "English"].map(lang => (
                      <span
                        key={lang}
                        className="rounded-full border border-white/[0.1] bg-white/[0.04] px-3 py-1 text-xs font-medium text-slate-300"
                      >
                        {lang}
                      </span>
                    ))}
                  </div>
                </div>
                <p className="mt-4 text-sm leading-7 text-slate-300/85">
                  Third-year BSc (Hons) Software Engineering undergraduate with internship experience building hotel and property listing websites using React.js, Node.js, and MongoDB. Experienced with JWT authentication, reusable UI components, API integration, and React Native apps.
                </p>
                <div className="mt-6 grid grid-cols-2 sm:grid-cols-3 gap-3 border-t border-white/[0.06] pt-5">
                  <div>
                    <div className="text-[0.68rem] uppercase tracking-wider text-slate-500">Degree</div>
                    <div className="mt-1 text-xs font-semibold text-slate-200">BSc (Hons) SE</div>
                  </div>
                  <div>
                    <div className="text-[0.68rem] uppercase tracking-wider text-slate-500">Graduating</div>
                    <div className="mt-1 text-xs font-semibold text-slate-200">Jan 2028 (Exp.)</div>
                  </div>
                  <div className="col-span-2 sm:col-span-1">
                    <div className="text-[0.68rem] uppercase tracking-wider text-slate-500">Focus</div>
                    <div className="mt-1 text-xs font-semibold text-cyan-300">Frontend &amp; Full-Stack</div>
                  </div>
                </div>
              </div>

              {/* Experience timeline card (without company name) */}
              <div className="glass-card rounded-3xl p-7 md:p-8">
                <div className="flex flex-wrap items-center justify-between gap-2 mb-5">
                  <div>
                    <h3 className="section-title text-lg font-semibold text-white">Work Experience</h3>
                    <p className="mt-0.5 text-sm font-medium text-cyan-400">Software Engineer Intern</p>
                  </div>
                  <span className="inline-flex items-center rounded-full border border-cyan-400/25 bg-cyan-400/10 px-3.5 py-1 text-xs font-medium text-cyan-200">
                    Feb 2026 – Aug 2026
                  </span>
                </div>

                <div className="relative pl-6 border-l border-blue-500/25 space-y-4">
                  {experienceHighlights.map((point, index) => (
                    <div key={index} className="relative text-sm leading-6 text-slate-300/85">
                      <span className="absolute -left-[29px] top-2 h-2.5 w-2.5 rounded-full bg-gradient-to-tr from-blue-500 to-cyan-400 ring-4 ring-[#0a1020]" />
                      {point}
                    </div>
                  ))}
                </div>
              </div>

              {/* Interactive Technical Skills card */}
              <div className="glass-card rounded-3xl p-7 md:p-8">
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 mb-6">
                  <h3 className="section-title text-lg font-semibold text-white">Technical Skills</h3>
                  <div className="flex flex-wrap gap-1.5">
                    {SKILL_TABS.map(tab => (
                      <button
                        key={tab.key}
                        type="button"
                        onClick={() => setActiveTab(tab.key)}
                        className={`filter-pill !py-1 !px-3 !text-xs ${
                          activeTab === tab.key ? "filter-pill-active" : ""
                        }`}
                      >
                        {tab.label}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="space-y-5">
                  {visibleGroups.map((group, idx) => (
                    <div key={group.label}>
                      {idx > 0 && <div className="border-t border-white/[0.06] mb-5" />}
                      <div className="mb-3 text-[0.68rem] uppercase tracking-[0.2em] text-slate-500 font-semibold">
                        {group.label}
                      </div>
                      <div className="flex flex-wrap gap-2">
                        {group.items.map(skill => (
                          <span key={`${group.label}-${skill}`} className="skill-tag">
                            {skill}
                          </span>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Right column */}
            <div className="space-y-5">

              {/* Education */}
              <div className="glass-card rounded-3xl p-7">
                <h3 className="section-title text-lg font-semibold text-white mb-5">Education</h3>
                <div className="flex gap-4 rounded-2xl border border-white/[0.08] bg-white/[0.03] p-5 transition hover:border-cyan-400/25">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-blue-600/25 to-indigo-600/25 border border-blue-400/20 text-2xl">
                    🎓
                  </div>
                  <div>
                    <div className="text-sm font-semibold text-white leading-5">
                      BSc (Hons) Software Engineering
                    </div>
                    <div className="mt-1 text-xs font-medium text-cyan-300">
                      Birmingham City University, United Kingdom
                    </div>
                    <div className="mt-1.5 text-xs leading-5 text-slate-400">
                      Teaching Institution: Java Institute for Advanced Technology, Colombo 05, Sri Lanka
                    </div>
                    <div className="mt-3 flex flex-wrap gap-1.5">
                      <span className="inline-flex items-center rounded-full border border-cyan-400/25 bg-cyan-400/10 px-2.5 py-0.5 text-[0.70rem] font-medium text-cyan-200">
                        Jan 2024 – Jan 2028 (Expected)
                      </span>
                      <span className="inline-flex items-center rounded-full border border-white/[0.08] bg-white/[0.04] px-2.5 py-0.5 text-[0.70rem] text-slate-300">
                        Third-year · Full-time
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Professional Training */}
              <div className="glass-card rounded-3xl p-7">
                <h3 className="section-title text-lg font-semibold text-white mb-5">Professional Training</h3>
                <div className="space-y-3">
                  {training.map((item, i) => (
                    <div key={i} className="flex gap-4 rounded-2xl border border-white/[0.08] bg-white/[0.03] p-4 transition hover:border-cyan-400/25">
                      <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-blue-500/12 border border-blue-400/20 text-xl">
                        {item.icon}
                      </div>
                      <div>
                        <div className="text-sm font-semibold text-white leading-5">{item.title}</div>
                        <div className="mt-1 text-xs text-slate-400">{item.org}</div>
                        <div className="mt-2 inline-flex items-center rounded-full border border-blue-400/20 bg-blue-500/10 px-2.5 py-0.5 text-[0.70rem] font-medium text-blue-300">
                          {item.time}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Soft skills */}
              <div className="glass-card rounded-3xl p-7">
                <h3 className="section-title text-lg font-semibold text-white mb-5">Professional Skills</h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2 gap-2.5">
                  {softSkills.map(item => (
                    <div key={item.label} className="flex items-center gap-3 rounded-xl border border-white/[0.08] bg-white/[0.03] p-3.5 transition hover:border-cyan-400/25 hover:bg-white/[0.05]">
                      <span className="text-lg shrink-0">{item.icon}</span>
                      <span className="text-xs font-medium text-slate-200 leading-4">{item.label}</span>
                    </div>
                  ))}
                </div>
              </div>

            </div>
          </div>
        </div>
      </RevealOnScroll>
    </section>
  );
};
