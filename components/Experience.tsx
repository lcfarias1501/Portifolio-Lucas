"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";

const experiences = [
  {
    role: "Web Developer",
    company: "Wrightia",
    period: "Mar 2025 — Present",
    location: "Telheiras, Portugal",
    current: true,
    description: [
      "Develop DotNetNuke (DNN) 9.13.8 solutions including pages, sites, modules and containers.",
      "Build and maintain MVC modules for custom functionality.",
      "Collaborate with design team to align layouts, navigation and visual identity.",
      "Work with project managers to meet priorities, deadlines and specifications.",
    ],
    tech: ["C#", "DotNetNuke", "SQL Server", "Angular", "Bootstrap", "jQuery", "Figma"],
  },
  {
    role: "Web Developer & Marketing",
    company: "Direct-Tir",
    period: "Jan 2025 — Mar 2025",
    location: "Carnaxide, Portugal",
    current: false,
    description: [
      "Developed and maintained multiple websites and landing pages.",
      "Built and managed paid traffic marketing campaigns (Google Ads, Facebook Ads).",
      "Collaborated with design team for landing pages and visual assets.",
    ],
    tech: ["WordPress", "Shopify", "Figma", "Photoshop", "Google Ads", "Facebook Ads", "Google Analytics"],
  },
  {
    role: "Fullstack Developer",
    company: "Infodata",
    period: "May 2024 — Dec 2024",
    location: "Lisbon, Portugal",
    current: false,
    description: [
      "Designed and developed complex e-commerce websites with modern, responsive designs.",
      "Built and maintained back-end infrastructures including custom API development.",
      "Integrated AWS services for scalable hosting, storage and deployment.",
      "Delivered nautisousa.com (e-commerce) and fundingup.netlify.app (crowdfunding platform).",
    ],
    tech: ["React.js", "Next.js", "TypeScript", "Node.js", "Express.js", "AWS", "Prisma"],
  },
  {
    role: "Mobile App Developer",
    company: "Xalantis",
    period: "Aug 2023 — May 2024",
    location: "Oriente, Portugal",
    current: false,
    description: [
      "Developed cross-platform mobile app for iOS & Android using React Native and TypeScript.",
      "Implemented photo/video posting, real-time chat, and event organization features.",
      "Designed and optimized MySQL database structures for user data management.",
      "Achieved 4,000+ active users within the first 5 months of launch.",
    ],
    tech: ["React Native", "TypeScript", "Recoil", "Node.js", "Firebase", "SQL Server", "Prisma"],
  },
  {
    role: "Software Developer",
    company: "Celfocus (Internship)",
    period: "Jan 2023 — Mar 2023",
    location: "Lisbon, Portugal",
    current: false,
    description: [
      "Developed a dynamic web application with full CRUD functionality.",
      "Built REST APIs using Java and PostgreSQL backend.",
      "Applied MapStruct for data mapping and Postman for API testing.",
    ],
    tech: ["Java", "PostgreSQL", "Hibernate", "Maven", "Gradle", "HTML5", "CSS3", "JavaScript"],
  },
];

export default function Experience() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });

  return (
    <section id="experience" className="py-28 relative">
      <div className="max-w-6xl mx-auto px-6" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <span className="text-indigo-400 text-sm font-medium tracking-widest uppercase">Career</span>
          <h2 className="text-3xl sm:text-4xl font-bold mt-2 tracking-tight">
            Work <span className="gradient-text">Experience</span>
          </h2>
        </motion.div>

        <div className="relative">
          {/* Timeline vertical line */}
          <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-indigo-500/60 via-cyan-500/30 to-transparent -translate-x-1/2" />

          <div className="space-y-10">
            {experiences.map((exp, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 30 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: i * 0.1 + 0.2 }}
                className={`relative flex flex-col md:flex-row gap-8 ${i % 2 === 0 ? "md:flex-row-reverse" : ""}`}
              >
                {/* Timeline dot */}
                <div className="absolute left-4 md:left-1/2 -translate-x-1/2 top-7 z-10">
                  <div className="w-4 h-4 rounded-full border-2 border-indigo-400 bg-[#09090b] flex items-center justify-center">
                    {exp.current && (
                      <span className="w-1.5 h-1.5 rounded-full bg-indigo-400 animate-pulse block" />
                    )}
                  </div>
                </div>

                {/* Spacer for alternating layout */}
                <div className="hidden md:block flex-1" />

                {/* Card */}
                <div className="flex-1 pl-10 md:pl-0">
                  <div className="glass rounded-2xl p-6 border border-white/8 hover:border-indigo-500/25 transition-all duration-300 group">
                    <div className="flex flex-wrap items-start justify-between gap-3 mb-4">
                      <div>
                        <h3 className="text-base font-semibold group-hover:text-white transition-colors">
                          {exp.role}
                        </h3>
                        <p className="text-indigo-400 text-sm font-medium">{exp.company}</p>
                      </div>
                      <div className="text-right">
                        <span
                          className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs border ${
                            exp.current
                              ? "bg-green-500/10 text-green-400 border-green-500/25"
                              : "bg-white/5 text-zinc-600 border-white/8"
                          }`}
                        >
                          {exp.current && <span className="w-1.5 h-1.5 bg-green-400 rounded-full animate-pulse" />}
                          {exp.period}
                        </span>
                        <p className="text-xs text-zinc-700 mt-1">{exp.location}</p>
                      </div>
                    </div>

                    <ul className="space-y-1.5 mb-4">
                      {exp.description.map((d, j) => (
                        <li key={j} className="text-sm text-zinc-500 flex gap-2">
                          <span className="text-indigo-500 mt-0.5 shrink-0 text-xs">▸</span>
                          {d}
                        </li>
                      ))}
                    </ul>

                    <div className="flex flex-wrap gap-1.5">
                      {exp.tech.map((t) => (
                        <span
                          key={t}
                          className="px-2.5 py-1 rounded-lg bg-indigo-500/8 text-indigo-300 text-xs border border-indigo-500/15"
                        >
                          {t}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
