"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6 } },
};

export default function About() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="about" className="py-28 relative">
      <div className="max-w-6xl mx-auto px-6" ref={ref}>
        <motion.div
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
          variants={{ visible: { transition: { staggerChildren: 0.15 } } }}
        >
          <motion.div variants={fadeUp} className="text-center mb-16">
            <span className="text-indigo-400 text-sm font-medium tracking-widest uppercase">About Me</span>
            <h2 className="text-3xl sm:text-4xl font-bold mt-2 tracking-tight">
              Who I <span className="gradient-text">Am</span>
            </h2>
          </motion.div>

          <div className="grid lg:grid-cols-2 gap-16 items-center">
            {/* Visual side */}
            <motion.div variants={fadeUp} className="flex justify-center">
              <div className="relative">
                <div className="w-60 h-60 sm:w-72 sm:h-72 rounded-3xl bg-gradient-to-br from-indigo-500/10 to-cyan-500/10 border border-white/10 flex items-center justify-center">
                  <span className="text-7xl sm:text-8xl font-black gradient-text select-none">LF</span>
                </div>

                {/* Flag badge */}
                <div className="absolute -top-4 -right-4 w-16 h-16 glass rounded-2xl border border-white/10 flex flex-col items-center justify-center gap-0.5 shadow-xl">
                  <span className="text-xl">🇵🇹</span>
                  <span className="text-[9px] text-zinc-500">Lisbon</span>
                </div>

                {/* Available badge */}
                <div className="absolute -bottom-4 -left-4 glass rounded-2xl border border-green-500/20 px-4 py-2.5 shadow-xl">
                  <div className="flex items-center gap-2">
                    <span className="w-2 h-2 bg-green-400 rounded-full animate-pulse" />
                    <span className="text-xs text-green-400 font-medium">Open to work</span>
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Text side */}
            <motion.div variants={fadeUp}>
              <p className="text-zinc-400 text-base leading-relaxed mb-5">
                I&apos;m a passionate software developer with over{" "}
                <span className="text-white font-medium">3 years of experience</span> building modern web and
                mobile applications. Born in Rio de Janeiro and living in Lisbon, I bring energy, creativity, and a
                global mindset to every project.
              </p>
              <p className="text-zinc-400 text-base leading-relaxed mb-8">
                I specialize in <span className="text-white font-medium">React, Next.js, TypeScript, and Node.js</span>{" "}
                for web, and <span className="text-white font-medium">React Native</span> for mobile. I&apos;m dedicated,
                proactive, and always looking for elegant solutions to complex problems.
              </p>

              <div className="grid grid-cols-2 gap-3 mb-8">
                {[
                  { icon: "📍", label: "Location", value: "Lisbon, Portugal" },
                  { icon: "✅", label: "Availability", value: "Open to work" },
                  { icon: "🌍", label: "Nationality", value: "Brazilian & Portuguese" },
                  { icon: "💬", label: "Languages", value: "PT · EN · ES" },
                ].map((item) => (
                  <div
                    key={item.label}
                    className="glass rounded-xl p-3.5 border border-white/8 hover:border-white/15 transition-colors"
                  >
                    <div className="flex items-center gap-2 mb-1">
                      <span className="text-base">{item.icon}</span>
                      <span className="text-xs text-zinc-600">{item.label}</span>
                    </div>
                    <div className="text-sm text-white font-medium">{item.value}</div>
                  </div>
                ))}
              </div>

              <div className="flex flex-wrap gap-3">
                <a
                  href="mailto:lcfarias1501@gmail.com"
                  className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-indigo-500 to-cyan-500 text-white text-sm font-medium hover:opacity-90 hover:scale-105 transition-all shadow-lg shadow-indigo-500/20"
                >
                  Send Email
                </a>
                <a
                  href="https://wa.me/351915607914?text=Hi%20Lucas!%20I%20found%20your%20portfolio%20and%20would%20like%20to%20discuss%20a%20project."
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-5 py-2.5 rounded-xl glass border border-green-500/25 text-green-400 text-sm font-medium hover:bg-green-500/10 transition-all"
                >
                  💬 WhatsApp
                </a>
              </div>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
