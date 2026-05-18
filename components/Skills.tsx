"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";

const categories = [
  {
    title: "Frontend",
    emoji: "🎨",
    skills: [
      { name: "HTML & CSS", level: 95 },
      { name: "JavaScript", level: 90 },
      { name: "TypeScript", level: 88 },
      { name: "Next.js", level: 85 },
      { name: "React.js", level: 80 },
      { name: "Angular", level: 40 },
    ],
  },
  {
    title: "Backend",
    emoji: "⚙️",
    skills: [
      { name: "Node.js", level: 82 },
      { name: "SQL / SQL Server", level: 68 },
      { name: "Prisma ORM", level: 65 },
      { name: "C#", level: 38 },
      { name: "Python", level: 35 },
    ],
  },
  {
    title: "Mobile",
    emoji: "📱",
    skills: [
      { name: "React Native", level: 78 },
      { name: "TypeScript", level: 88 },
      { name: "Firebase", level: 55 },
      { name: "Recoil", level: 60 },
    ],
  },
  {
    title: "Tools & Cloud",
    emoji: "☁️",
    skills: [
      { name: "GitHub / Git", level: 88 },
      { name: "Azure", level: 55 },
      { name: "AWS", level: 50 },
      { name: "WordPress / DNN", level: 68 },
      { name: "Figma", level: 55 },
    ],
  },
];

const allTags = [
  "React", "Next.js", "TypeScript", "JavaScript", "Node.js", "React Native",
  "HTML5", "CSS3", "SQL Server", "Prisma", "Express.js", "AWS", "Firebase",
  "Azure", "GitHub", "Figma", "Canva", "WordPress", "DotNetNuke", "Angular",
  "Shopify", "Bootstrap", "jQuery",
];

export default function Skills() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });

  return (
    <section id="skills" className="py-28 relative">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-indigo-950/8 to-transparent pointer-events-none" />

      <div className="max-w-6xl mx-auto px-6" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <span className="text-indigo-400 text-sm font-medium tracking-widest uppercase">Skills</span>
          <h2 className="text-3xl sm:text-4xl font-bold mt-2 tracking-tight">
            Tech <span className="gradient-text">Stack</span>
          </h2>
          <p className="text-zinc-600 mt-3 max-w-md mx-auto text-sm">
            Technologies and tools I use to bring ideas to life
          </p>
        </motion.div>

        {/* Skill bars grid */}
        <div className="grid sm:grid-cols-2 gap-5 mb-14">
          {categories.map((cat, ci) => (
            <motion.div
              key={cat.title}
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: ci * 0.1 }}
              className="glass rounded-2xl p-6 border border-white/8 hover:border-white/15 transition-colors"
            >
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 rounded-xl bg-indigo-500/10 border border-indigo-500/20 flex items-center justify-center text-lg">
                  {cat.emoji}
                </div>
                <h3 className="text-base font-semibold">{cat.title}</h3>
              </div>

              <div className="space-y-3.5">
                {cat.skills.map((skill, si) => (
                  <div key={skill.name}>
                    <div className="flex justify-between text-xs mb-1.5">
                      <span className="text-zinc-400">{skill.name}</span>
                      <span className="text-zinc-600">{skill.level}%</span>
                    </div>
                    <div className="h-1.5 bg-white/5 rounded-full overflow-hidden">
                      <motion.div
                        initial={{ width: 0 }}
                        animate={inView ? { width: `${skill.level}%` } : {}}
                        transition={{ duration: 1.1, delay: ci * 0.1 + si * 0.06 + 0.3, ease: "easeOut" }}
                        className="h-full rounded-full bg-gradient-to-r from-indigo-500 to-cyan-400"
                      />
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Tag cloud */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="flex flex-wrap gap-2.5 justify-center"
        >
          {allTags.map((tag, i) => (
            <motion.span
              key={tag}
              initial={{ opacity: 0, scale: 0.85 }}
              animate={inView ? { opacity: 1, scale: 1 } : {}}
              transition={{ duration: 0.3, delay: 0.5 + i * 0.025 }}
              className="px-4 py-2 glass rounded-full text-xs text-zinc-500 border border-white/8 hover:border-indigo-500/40 hover:text-indigo-300 transition-all cursor-default"
            >
              {tag}
            </motion.span>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
