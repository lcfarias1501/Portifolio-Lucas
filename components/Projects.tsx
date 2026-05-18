"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";

const projects = [
  {
    title: "Nauti Sousa",
    subtitle: "E-commerce Platform",
    description:
      "A fully functional e-commerce platform for nautical equipment with optimized navigation, product management, and seamless checkout experience built for a real client.",
    tech: ["React.js", "Next.js", "Node.js", "AWS"],
    link: "https://nautisousa.com",
    emoji: "⚓",
    gradient: "from-blue-500/15 to-cyan-500/15",
    border: "border-blue-500/20",
    accent: "text-blue-400",
    hoverBorder: "hover:border-blue-500/40",
  },
  {
    title: "Funding Up",
    subtitle: "Crowdfunding Platform",
    description:
      "A modern, interactive crowdfunding platform designed to simplify fundraising processes with real-time updates, user dashboards, and campaign management.",
    tech: ["React.js", "TypeScript", "Node.js", "Prisma", "Express.js"],
    link: "https://fundingup.netlify.app",
    emoji: "🚀",
    gradient: "from-violet-500/15 to-indigo-500/15",
    border: "border-violet-500/20",
    accent: "text-violet-400",
    hoverBorder: "hover:border-violet-500/40",
  },
  {
    title: "Social App",
    subtitle: "Cross-platform Mobile (Xalantis)",
    description:
      "Cross-platform social app for iOS & Android with photo/video posting, real-time chat, event organization, and personalized navigation. Reached 4,000+ users in 5 months.",
    tech: ["React Native", "TypeScript", "Firebase", "SQL Server", "Recoil"],
    link: null,
    emoji: "📱",
    gradient: "from-emerald-500/15 to-teal-500/15",
    border: "border-emerald-500/20",
    accent: "text-emerald-400",
    hoverBorder: "hover:border-emerald-500/40",
  },
  {
    title: "DNN Enterprise Modules",
    subtitle: "DotNetNuke Solutions (Wrightia)",
    description:
      "Custom DotNetNuke MVC modules and full site solutions for enterprise clients, ensuring consistent integration between front-end, modules, and DNN components.",
    tech: ["C#", "DotNetNuke", "Angular", "SQL Server", "Bootstrap"],
    link: null,
    emoji: "🏗️",
    gradient: "from-orange-500/15 to-amber-500/15",
    border: "border-orange-500/20",
    accent: "text-orange-400",
    hoverBorder: "hover:border-orange-500/40",
  },
];

export default function Projects() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });

  return (
    <section id="projects" className="py-28 relative">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-violet-950/8 to-transparent pointer-events-none" />

      <div className="max-w-6xl mx-auto px-6" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <span className="text-indigo-400 text-sm font-medium tracking-widest uppercase">Work</span>
          <h2 className="text-3xl sm:text-4xl font-bold mt-2 tracking-tight">
            Featured <span className="gradient-text">Projects</span>
          </h2>
          <p className="text-zinc-600 mt-3 max-w-md mx-auto text-sm">
            A selection of projects I&apos;ve built and contributed to
          </p>
        </motion.div>

        <div className="grid sm:grid-cols-2 gap-5">
          {projects.map((project, i) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="group"
            >
              <div
                className={`h-full glass rounded-2xl p-6 border ${project.border} ${project.hoverBorder} hover:scale-[1.02] transition-all duration-300 cursor-default`}
              >
                {/* Icon */}
                <div
                  className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${project.gradient} border ${project.border} flex items-center justify-center text-2xl mb-5 group-hover:scale-110 transition-transform`}
                >
                  {project.emoji}
                </div>

                <div className="mb-1">
                  <h3 className="text-lg font-semibold">{project.title}</h3>
                  <p className={`text-xs font-medium ${project.accent} mt-0.5`}>{project.subtitle}</p>
                </div>

                <p className="text-zinc-500 text-sm leading-relaxed my-4">{project.description}</p>

                <div className="flex flex-wrap gap-1.5 mb-5">
                  {project.tech.map((t) => (
                    <span
                      key={t}
                      className="px-2.5 py-1 rounded-lg glass border border-white/8 text-zinc-500 text-xs"
                    >
                      {t}
                    </span>
                  ))}
                </div>

                {project.link ? (
                  <a
                    href={project.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`inline-flex items-center gap-1.5 text-sm font-medium ${project.accent} hover:opacity-80 transition-opacity`}
                  >
                    View Live Project
                    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                    </svg>
                  </a>
                ) : (
                  <span className="text-sm text-zinc-700 flex items-center gap-1.5">
                    <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                    </svg>
                    Private project
                  </span>
                )}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
