const TECH_LOGOS = [
  {
    name: "React.js",
    icon: (
      <svg viewBox="0 0 24 24" className="h-9 w-9" fill="none">
        <circle cx="12" cy="12" r="2.1" fill="#61DAFB" />
        <ellipse cx="12" cy="12" rx="10" ry="3.8" stroke="#61DAFB" strokeWidth="1.4" />
        <ellipse cx="12" cy="12" rx="10" ry="3.8" stroke="#61DAFB" strokeWidth="1.4" transform="rotate(60 12 12)" />
        <ellipse cx="12" cy="12" rx="10" ry="3.8" stroke="#61DAFB" strokeWidth="1.4" transform="rotate(120 12 12)" />
      </svg>
    ),
  },
  {
    name: "Node.js",
    icon: (
      <svg viewBox="0 0 24 24" className="h-9 w-9" fill="none">
        <path
          d="M12 1.8 3.2 6.9v10.2L12 22.2l8.8-5.1V6.9L12 1.8Z"
          stroke="#5FA04E"
          strokeWidth="1.8"
          strokeLinejoin="round"
        />
        <text x="12" y="15.3" textAnchor="middle" fill="#68B852" fontSize="8.5" fontWeight="700" fontFamily="Space Grotesk, sans-serif">
          JS
        </text>
      </svg>
    ),
  },
  {
    name: "Express.js",
    icon: (
      <svg viewBox="0 0 24 24" className="h-9 w-9" fill="none">
        <text x="12" y="16" textAnchor="middle" fill="#E2E8F0" fontSize="13.5" fontWeight="400" fontFamily="Space Grotesk, sans-serif" letterSpacing="-1">
          ex
        </text>
      </svg>
    ),
  },
  {
    name: "MongoDB",
    icon: (
      <svg viewBox="0 0 24 24" className="h-9 w-9" fill="none">
        <path
          d="M12.2 2c-.2 2.4-4.7 5.2-4.7 10.6 0 3.7 2.5 6.4 4.2 7.5v1.9h1v-1.9c1.7-1.1 4.1-3.8 4.1-7.5C16.8 7.2 12.4 4.4 12.2 2Z"
          fill="#47A248"
        />
        <path d="M12.2 6.2v13.7" stroke="#A3E635" strokeWidth="0.9" strokeLinecap="round" opacity="0.6" />
      </svg>
    ),
  },
  {
    name: "TypeScript",
    icon: (
      <svg viewBox="0 0 24 24" className="h-9 w-9" fill="none">
        <rect x="2.5" y="2.5" width="19" height="19" rx="3.2" fill="#3178C6" />
        <text x="14.2" y="18.2" textAnchor="middle" fill="#FFFFFF" fontSize="10.2" fontWeight="700" fontFamily="Inter, sans-serif">
          TS
        </text>
      </svg>
    ),
  },
  {
    name: "JavaScript",
    icon: (
      <svg viewBox="0 0 24 24" className="h-9 w-9" fill="none">
        <rect x="2.5" y="2.5" width="19" height="19" rx="3.2" fill="#F7DF1E" />
        <text x="14.4" y="18.2" textAnchor="middle" fill="#0F172A" fontSize="10.2" fontWeight="800" fontFamily="Inter, sans-serif">
          JS
        </text>
      </svg>
    ),
  },
  {
    name: "HTML5",
    icon: (
      <svg viewBox="0 0 24 24" className="h-9 w-9" fill="none">
        <path d="M3.8 2.5h16.4l-1.5 16.5L12 21.5 5.3 19 3.8 2.5Z" fill="#E34F26" />
        <path d="M12 4.1v15.6l5.4-1.5 1.2-14.1H12Z" fill="#EF652A" />
        <path
          d="M7.3 7.2h9.4l-.3 2.3H9.8l.2 2.2h6.1l-.5 5.1-3.6 1-3.6-1-.2-2.6h2.2l.1 1.2 1.5.4 1.5-.4.2-1.8H7.9l-.6-6.4Z"
          fill="#FFFFFF"
        />
      </svg>
    ),
  },
  {
    name: "Tailwind CSS",
    icon: (
      <svg viewBox="0 0 24 24" className="h-9 w-9" fill="none">
        <path
          d="M12 6c-2.67 0-4.33 1.33-5 4 1-1.33 2.17-1.83 3.5-1.5.76.19 1.31.74 1.91 1.35.98 1 2.09 2.15 4.59 2.15 2.67 0 4.33-1.33 5-4-1 1.33-2.17 1.83-3.5 1.5-.76-.19-1.3-.74-1.91-1.35C15.61 7.15 14.5 6 12 6ZM7 12c-2.67 0-4.33 1.33-5 4 1-1.33 2.17-1.83 3.5-1.5.76.19 1.31.74 1.91 1.35C8.39 16.85 9.5 18 12 18c2.67 0 4.33-1.33 5-4-1 1.33-2.17 1.83-3.5 1.5-.76-.19-1.3-.74-1.91-1.35C10.61 13.15 9.5 12 7 12Z"
          fill="#38BDF8"
        />
      </svg>
    ),
  },
  {
    name: "Bootstrap",
    icon: (
      <svg viewBox="0 0 24 24" className="h-9 w-9" fill="none">
        <rect x="2.5" y="2.5" width="19" height="19" rx="4.2" fill="#7952B3" />
        <text x="12" y="16.8" textAnchor="middle" fill="#FFFFFF" fontSize="13.5" fontWeight="700" fontFamily="Space Grotesk, sans-serif">
          B
        </text>
      </svg>
    ),
  },
  {
    name: "Ant Design",
    icon: (
      <svg viewBox="0 0 24 24" className="h-9 w-9" fill="none">
        <path
          d="M12 2.8 4.4 10.4a2.2 2.2 0 0 0 0 3.2L12 21.2l3.1-3.1-1.7-1.7-1.4 1.4-5.8-5.8 5.8-5.8 5.8 5.8-1.4 1.4 1.7 1.7 1.5-1.5a2.2 2.2 0 0 0 0-3.2L12 2.8Z"
          fill="#1677FF"
        />
        <circle cx="12" cy="12" r="2.2" fill="#FF4D4F" />
      </svg>
    ),
  },
  {
    name: "shadcn/ui",
    icon: (
      <svg viewBox="0 0 24 24" className="h-9 w-9" fill="none">
        <line x1="18.5" y1="11.5" x2="11.5" y2="18.5" stroke="#E2E8F0" strokeWidth="2.2" strokeLinecap="round" />
        <line x1="17" y1="4.5" x2="4.5" y2="17" stroke="#E2E8F0" strokeWidth="2.2" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    name: "Expo",
    icon: (
      <svg viewBox="0 0 24 24" className="h-9 w-9" fill="none">
        <path
          d="M12 4.2 3.2 19.2c-.3.5.3 1.1.8.8l7.3-8.6c.4-.5 1-.5 1.4 0l7.3 8.6c.5.3 1.1-.3.8-.8L12 4.2Z"
          fill="#E2E8F0"
        />
      </svg>
    ),
  },
  {
    name: "MySQL",
    icon: (
      <svg viewBox="0 0 24 24" className="h-9 w-9" fill="none">
        <path
          d="M4 16.5c2.2-1.8 3.6-5.2 6.8-7.4 2.4-1.6 5.5-2.1 8-1.1-1.3 1.1-1.8 2.4-1.6 3.7-2.2-.3-4 .8-5.5 2.4 1.6.1 3 .7 4.2 1.8-2.4.1-4.5-.2-6.6-1-1.5 1-3 1.8-5.3 1.6Z"
          fill="#00758F"
        />
        <circle cx="15.7" cy="9.6" r="0.8" fill="#F29111" />
        <path d="M5 18.8h14" stroke="#F29111" strokeWidth="1.3" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    name: "PHP",
    icon: (
      <svg viewBox="0 0 24 24" className="h-9 w-9" fill="none">
        <ellipse cx="12" cy="12" rx="10.2" ry="6.2" fill="#777BB4" />
        <text x="12" y="14.6" textAnchor="middle" fill="#FFFFFF" fontSize="7.8" fontWeight="700" fontStyle="italic" fontFamily="Inter, sans-serif">
          php
        </text>
      </svg>
    ),
  },
  {
    name: "Java",
    icon: (
      <svg viewBox="0 0 24 24" className="h-9 w-9" fill="none">
        <path d="M7 12.2h8.5v2.6a4.2 4.2 0 0 1-8.5 0v-2.6Z" fill="#5382A1" />
        <path d="M15.5 12.7h1.4a1.6 1.6 0 0 1 0 3.2h-1.6" stroke="#5382A1" strokeWidth="1.5" strokeLinecap="round" />
        <path d="M9.6 9.8c-.8-1.2.9-2 .1-3.3M12.8 9.8c-.8-1.2.9-2 .1-3.3" stroke="#F89820" strokeWidth="1.5" strokeLinecap="round" />
        <path d="M5.5 20h11.5" stroke="#5382A1" strokeWidth="1.6" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    name: "Git",
    icon: (
      <svg viewBox="0 0 24 24" className="h-9 w-9" fill="none">
        <rect x="4.6" y="4.6" width="14.8" height="14.8" rx="2.4" fill="#F05032" transform="rotate(45 12 12)" />
        <path d="M9.8 7.6 14 11.8M12 9.8v6" stroke="#FFFFFF" strokeWidth="1.5" strokeLinecap="round" />
        <circle cx="12" cy="9.8" r="1.4" fill="#FFFFFF" />
        <circle cx="14.4" cy="12.2" r="1.4" fill="#FFFFFF" />
        <circle cx="12" cy="15.8" r="1.4" fill="#FFFFFF" />
      </svg>
    ),
  },
  {
    name: "GitHub",
    icon: (
      <svg viewBox="0 0 24 24" className="h-9 w-9" fill="#E2E8F0">
        <path d="M12 1.8C6.36 1.8 1.8 6.36 1.8 12c0 4.52 2.93 8.34 6.99 9.7.51.1.7-.22.7-.49v-1.76c-2.84.62-3.44-1.37-3.44-1.37-.46-1.18-1.13-1.49-1.13-1.49-.93-.63.07-.62.07-.62 1.03.07 1.57 1.05 1.57 1.05.91 1.56 2.39 1.11 2.98.85.09-.66.36-1.11.65-1.37-2.27-.26-4.66-1.13-4.66-5.05 0-1.12.4-2.03 1.05-2.74-.1-.26-.46-1.3.1-2.71 0 0 .86-.27 2.8 1.05a9.7 9.7 0 0 1 5.1 0c1.94-1.32 2.8-1.05 2.8-1.05.56 1.41.2 2.45.1 2.71.65.71 1.05 1.62 1.05 2.74 0 3.93-2.39 4.79-4.67 5.04.37.32.69.94.69 1.9v2.82c0 .27.19.6.7.5A10.2 10.2 0 0 0 22.2 12c0-5.64-4.56-10.2-10.2-10.2Z" />
      </svg>
    ),
  },
  {
    name: "Vite",
    icon: (
      <svg viewBox="0 0 24 24" className="h-9 w-9" fill="none">
        <path d="M21 4.2 12.5 20.6c-.2.4-.8.4-1 0L3 4.2c-.2-.5.2-1 .7-.9l8.3 1.5 8.3-1.5c.5-.1.9.4.7.9Z" fill="#646CFF" />
        <path d="M15.8 2.8 9.9 4c-.2 0-.3.2-.3.4l-.4 6.5c0 .2.2.4.5.4l2.1-.5c.3-.1.6.2.5.5l-.6 3c-.1.3.2.6.5.5l1.3-.4c.3-.1.6.2.5.5l-1 4.7c-.1.3.3.5.5.2l.2-.2 5-10.1c.1-.3-.1-.6-.4-.5l-2.2.4c-.3.1-.6-.2-.5-.5l1.4-4.9c.1-.4-.2-.7-.6-.6Z" fill="#FFD62E" />
      </svg>
    ),
  },
  {
    name: "Netlify",
    icon: (
      <svg viewBox="0 0 24 24" className="h-9 w-9" fill="none">
        <path d="M12 2.4 2.4 12 12 21.6 21.6 12 12 2.4Z" stroke="#00C7B7" strokeWidth="1.8" strokeLinejoin="round" />
        <path d="M7.5 12h9M12 7.5v9M8.5 8.5l7 7" stroke="#38BDF8" strokeWidth="1.4" strokeLinecap="round" />
        <circle cx="12" cy="12" r="2.1" fill="#00C7B7" />
      </svg>
    ),
  },
  {
    name: "OpenAI",
    icon: (
      <svg viewBox="0 0 24 24" className="h-9 w-9" fill="none">
        <path
          d="M12 3.2c2.2 0 4.1 1.3 4.8 3.2a4.6 4.6 0 0 1 3.7 4.5c0 1.4-.6 2.6-1.6 3.5a4.6 4.6 0 0 1-4.1 6.4 4.8 4.8 0 0 1-3-.9 4.8 4.8 0 0 1-3 .9 4.6 4.6 0 0 1-4.1-6.4 4.6 4.6 0 0 1-1.6-3.5 4.6 4.6 0 0 1 3.7-4.5A5 5 0 0 1 12 3.2Z"
          stroke="#E2E8F0"
          strokeWidth="1.5"
        />
        <circle cx="12" cy="12" r="2.4" stroke="#E2E8F0" strokeWidth="1.5" />
      </svg>
    ),
  },
];

export const TechMarquee = () => {
  const repeated = [...TECH_LOGOS, ...TECH_LOGOS];

  return (
    <div
      aria-label="Core technologies"
      className="relative z-10 py-8 overflow-hidden"
    >
      <div className="marquee-mask w-full overflow-hidden">
        <div className="flex w-max items-center gap-10 sm:gap-12 animate-marquee">
          {repeated.map((tech, idx) => (
            <div
              key={`${tech.name}-${idx}`}
              className="group flex shrink-0 items-center gap-2.5 opacity-80 transition-all duration-300 hover:opacity-100 hover:scale-105 cursor-default whitespace-nowrap"
            >
              <span className="flex shrink-0 items-center justify-center [&>svg]:h-7 [&>svg]:w-7">
                {tech.icon}
              </span>
              <span className="text-sm font-medium tracking-wide text-slate-300 transition-colors group-hover:text-white">
                {tech.name}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
