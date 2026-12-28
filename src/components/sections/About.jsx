import { RevealOnScroll } from "../RevealOnScroll";

export const About = () => {
  const skillGroups = [
    {
      label: "Frontend",
      items: [
        "React.js", "JavaScript", "TypeScript", "HTML",
        "Responsive Design", "Reusable Components",
        "Tailwind CSS", "Ant Design", "shadcn/ui", "Bootstrap",
      ],
    },
    {
      label: "Backend & Databases",
      items: [
        "Node.js", "Express.js", "RESTful APIs",
        "MongoDB", "Mongoose", "MySQL", "PHP", "Java", "AJAX",
      ],
    },
    {
      label: "Authentication",
      items: ["JWT", "bcrypt", "Client-side Validation"],
    },
    {
      label: "AI & API Integration",
      items: [
        "OpenAI API", "OpenRouter", "LLM Integration",
        "JSON Parsing", "Prompt Engineering", "RAG (Foundational)",
      ],
    },
    {
      label: "Mobile",
      items: ["React Native", "Expo", "Expo Router"],
    },
    {
      label: "Tools & Platforms",
      items: [
        "Git", "GitHub", "Vite", "Netlify",
        "VS Code", "IntelliJ IDEA", "NetBeans", "MySQL Workbench", "Python Fundamentals",
      ],
    },
  ];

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
          <div className="mb-12 text-center">
            <div className="section-eyebrow text-blue-400/80">About Me</div>
            <h2 className="section-title mt-3 text-3xl sm:text-4xl md:text-5xl font-bold text-white">
              Building the web with{" "}
              <span className="gradient-text">precision &amp; passion.</span>
            </h2>
            <p className="mx-auto mt-4 max-w-2xl text-slate-400 leading-7">
              A third-year Software Engineering undergraduate focused on responsive web applications, clean reusable components, and practical full-stack API integration.
            </p>
          </div>

          {/* Main grid */}
          <div className="grid gap-5 lg:grid-cols-[1.2fr_0.8fr]">

            {/* Left column */}
            <div className="space-y-5">

              {/* Bio card */}
              <div className="glass-panel rounded-3xl p-7 md:p-8">
                <h3 className="section-title text-xl font-bold text-white">Pesandi Munasinghe</h3>
                <p className="mt-1 text-sm font-medium text-blue-400">Junior Web Developer | React.js and Node.js</p>
                <p className="mt-3 text-sm leading-7 text-slate-400">
                  Third-year BSc (Hons) Software Engineering undergraduate with internship experience building hotel and property listing websites using React.js, Node.js, and MongoDB. Experienced with JWT authentication, reusable UI components, API integration, and React Native apps.
                </p>
                <div className="mt-4 flex flex-wrap items-center gap-2">
                  <span className="text-xs uppercase tracking-widest text-slate-500 mr-1">Languages:</span>
                  {["Sinhala", "English"].map(lang => (
                    <span key={lang} className="rounded-full border border-white/[0.08] bg-white/[0.04] px-3 py-0.5 text-xs font-medium text-slate-300">
                      {lang}
                    </span>
                  ))}
                </div>
              </div>

              {/* Experience card (without company name) */}
              <div className="glass-panel rounded-3xl p-7">
                <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
                  <div>
                    <h3 className="section-title text-base font-semibold text-white">Work Experience</h3>
                    <p className="mt-1 text-sm font-medium text-blue-400">Software Engineer Intern</p>
                  </div>
                  <span className="inline-flex items-center rounded-full border border-blue-500/20 bg-blue-500/8 px-3 py-1 text-xs font-medium text-blue-300">
                    Feb 2026 – Aug 2026
                  </span>
                </div>
                <ul className="space-y-2.5 text-sm leading-6 text-slate-400">
                  {experienceHighlights.map((point, index) => (
                    <li key={index} className="flex gap-3">
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-blue-400" />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Skills card */}
              <div className="glass-panel rounded-3xl p-7">
                <h3 className="section-title text-base font-semibold text-white mb-5">Technical Skills</h3>
                <div className="space-y-5">
                  {skillGroups.map((group, idx) => (
                    <div key={group.label}>
                      {idx > 0 && <div className="border-t border-white/[0.06] mb-5" />}
                      <div className="mb-3 text-xs uppercase tracking-widest text-slate-500">{group.label}</div>
                      <div className="flex flex-wrap gap-2">
                        {group.items.map(skill => (
                          <span key={`${group.label}-${skill}`} className="skill-tag">{skill}</span>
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
              <div className="glass-panel rounded-3xl p-7">
                <h3 className="section-title text-base font-semibold text-white mb-5">Education</h3>
                <div className="flex gap-4 rounded-2xl border border-white/[0.07] bg-white/[0.03] p-4 transition hover:border-blue-500/20">
                  <div className="text-2xl leading-none mt-0.5 shrink-0">🎓</div>
                  <div>
                    <div className="text-sm font-semibold text-white leading-5">
                      BSc (Hons) Software Engineering
                    </div>
                    <div className="mt-1 text-xs text-slate-300">
                      Birmingham City University, United Kingdom
                    </div>
                    <div className="mt-1 text-xs leading-5 text-slate-400">
                      Teaching Institution: Java Institute for Advanced Technology, Colombo 05, Sri Lanka
                    </div>
                    <div className="mt-2 flex flex-wrap gap-1.5">
                      <span className="inline-flex items-center rounded-full border border-blue-500/20 bg-blue-500/8 px-2.5 py-0.5 text-xs font-medium text-blue-300">
                        Jan 2024 – Jan 2028 (Expected)
                      </span>
                      <span className="inline-flex items-center rounded-full border border-white/[0.08] bg-white/[0.04] px-2.5 py-0.5 text-xs text-slate-300">
                        Third-year · Full-time
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Professional Training */}
              <div className="glass-panel rounded-3xl p-7">
                <h3 className="section-title text-base font-semibold text-white mb-5">Professional Training</h3>
                <div className="space-y-3">
                  {training.map((item, i) => (
                    <div key={i} className="flex gap-4 rounded-2xl border border-white/[0.07] bg-white/[0.03] p-4 transition hover:border-blue-500/20">
                      <div className="text-2xl leading-none mt-0.5 shrink-0">{item.icon}</div>
                      <div>
                        <div className="text-sm font-semibold text-white leading-5">{item.title}</div>
                        <div className="mt-1 text-xs text-slate-400">{item.org}</div>
                        <div className="mt-1.5 inline-flex items-center rounded-full border border-blue-500/20 bg-blue-500/8 px-2.5 py-0.5 text-xs font-medium text-blue-300">
                          {item.time}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Soft skills */}
              <div className="glass-panel rounded-3xl p-7">
                <h3 className="section-title text-base font-semibold text-white mb-5">Professional Skills</h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {softSkills.map(item => (
                    <div key={item.label} className="flex items-center gap-2.5 rounded-xl border border-white/[0.07] bg-white/[0.03] p-3 transition hover:border-blue-500/20">
                      <span className="text-base shrink-0">{item.icon}</span>
                      <span className="text-xs font-medium text-slate-300 leading-4">{item.label}</span>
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
