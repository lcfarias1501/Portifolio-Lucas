"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";

const roles = ["Full Stack Developer", "Mobile Developer", "UI/UX Enthusiast", "Problem Solver"];

export default function Hero() {
  const [displayText, setDisplayText] = useState("");
  const [roleIndex, setRoleIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const role = roles[roleIndex];
    let timeout: ReturnType<typeof setTimeout>;

    if (!isDeleting && displayText === role) {
      timeout = setTimeout(() => setIsDeleting(true), 2200);
    } else if (isDeleting && displayText === "") {
      setIsDeleting(false);
      setRoleIndex((i) => (i + 1) % roles.length);
    } else {
      timeout = setTimeout(
        () =>
          setDisplayText(
            isDeleting ? role.slice(0, displayText.length - 1) : role.slice(0, displayText.length + 1)
          ),
        isDeleting ? 45 : 85
      );
    }

    return () => clearTimeout(timeout);
  }, [displayText, isDeleting, roleIndex]);

  return (
    <section id="hero" className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Animated background orbs */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="orb-1 absolute top-1/4 left-1/5 w-80 h-80 bg-indigo-600/15 rounded-full blur-[120px]" />
        <div className="orb-2 absolute bottom-1/4 right-1/5 w-72 h-72 bg-cyan-500/12 rounded-full blur-[100px]" />
        <div className="orb-3 absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-violet-600/8 rounded-full blur-[140px]" />
      </div>

      {/* Subtle grid */}
      <div
        className="absolute inset-0 opacity-20"
        style={{
          backgroundImage:
            "linear-gradient(rgba(255,255,255,0.04) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.04) 1px, transparent 1px)",
          backgroundSize: "50px 50px",
        }}
      />

      <div className="relative z-10 max-w-6xl mx-auto px-6 py-24 pt-32 w-full">
        <div className="flex flex-col lg:flex-row items-center gap-14">
          {/* Left */}
          <div className="flex-1 text-center lg:text-left">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-indigo-500/10 border border-indigo-500/25 text-indigo-400 text-sm mb-8"
            >
              <span className="w-2 h-2 bg-green-400 rounded-full animate-pulse" />
              Available for new projects
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 25 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="text-5xl sm:text-6xl lg:text-7xl font-bold mb-5 leading-tight tracking-tight"
            >
              Hi, I&apos;m{" "}
              <span className="gradient-text">Lucas</span>
              <br />
              <span className="gradient-text">Farias</span>
            </motion.h1>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="text-xl sm:text-2xl text-zinc-400 mb-6 h-8 flex items-center justify-center lg:justify-start gap-1"
            >
              <span>{displayText}</span>
              <span className="text-indigo-400 animate-pulse font-thin">|</span>
            </motion.div>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="text-zinc-500 text-base sm:text-lg mb-10 max-w-lg mx-auto lg:mx-0 leading-relaxed"
            >
              Software developer with{" "}
              <span className="text-zinc-300 font-medium">3+ years of experience</span> building modern web and
              mobile applications. Based in{" "}
              <span className="text-zinc-300 font-medium">Lisbon, Portugal</span>.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.4 }}
              className="flex flex-wrap gap-3 justify-center lg:justify-start mb-12"
            >
              <a
                href="#projects"
                className="px-6 py-3 rounded-xl bg-gradient-to-r from-indigo-500 to-cyan-500 text-white font-medium hover:opacity-90 hover:scale-105 transition-all shadow-xl shadow-indigo-500/20"
              >
                View My Work
              </a>
              <a
                href="#contact"
                className="px-6 py-3 rounded-xl glass border border-white/10 text-white font-medium hover:bg-white/8 hover:border-white/20 transition-all"
              >
                Get In Touch
              </a>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.5 }}
              className="flex gap-8 justify-center lg:justify-start"
            >
              {[
                { value: "3+", label: "Years Exp." },
                { value: "4K+", label: "App Users" },
                { value: "5+", label: "Companies" },
              ].map((s) => (
                <div key={s.label}>
                  <div className="text-2xl font-bold gradient-text">{s.value}</div>
                  <div className="text-xs text-zinc-600 mt-0.5">{s.label}</div>
                </div>
              ))}
            </motion.div>
          </div>

          {/* Right — code card */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.3, ease: "easeOut" }}
            className="flex-1 w-full max-w-md"
          >
            <div className="glass rounded-2xl border border-white/10 shadow-2xl shadow-black/40 overflow-hidden">
              {/* Terminal bar */}
              <div className="flex items-center gap-1.5 px-4 py-3 border-b border-white/5 bg-white/[0.02]">
                <div className="w-3 h-3 rounded-full bg-red-500/60" />
                <div className="w-3 h-3 rounded-full bg-yellow-500/60" />
                <div className="w-3 h-3 rounded-full bg-green-500/60" />
                <span className="ml-3 text-zinc-600 text-xs font-mono">lucas.tsx</span>
              </div>

              {/* Code */}
              <div className="p-5 font-mono text-sm space-y-1 leading-relaxed">
                <p>
                  <span className="text-violet-400">const</span>{" "}
                  <span className="text-cyan-300">developer</span>{" "}
                  <span className="text-zinc-500">=</span>{" "}
                  <span className="text-zinc-500">{"{"}</span>
                </p>
                <p className="pl-5">
                  <span className="text-indigo-300">name</span>
                  <span className="text-zinc-500">:</span>{" "}
                  <span className="text-green-300">&quot;Lucas Farias&quot;</span>
                  <span className="text-zinc-500">,</span>
                </p>
                <p className="pl-5">
                  <span className="text-indigo-300">location</span>
                  <span className="text-zinc-500">:</span>{" "}
                  <span className="text-green-300">&quot;Lisbon, Portugal&quot;</span>
                  <span className="text-zinc-500">,</span>
                </p>
                <p className="pl-5">
                  <span className="text-indigo-300">skills</span>
                  <span className="text-zinc-500">: [</span>
                </p>
                {["React", "Next.js", "TypeScript", "Node.js", "React Native"].map((s) => (
                  <p key={s} className="pl-10">
                    <span className="text-green-300">&quot;{s}&quot;</span>
                    <span className="text-zinc-500">,</span>
                  </p>
                ))}
                <p className="pl-5">
                  <span className="text-zinc-500">],</span>
                </p>
                <p className="pl-5">
                  <span className="text-indigo-300">experience</span>
                  <span className="text-zinc-500">:</span>{" "}
                  <span className="text-orange-300">3</span>
                  <span className="text-zinc-600">, // years</span>
                </p>
                <p className="pl-5">
                  <span className="text-indigo-300">available</span>
                  <span className="text-zinc-500">:</span>{" "}
                  <span className="text-orange-300">true</span>
                  <span className="text-zinc-500">,</span>
                </p>
                <p>
                  <span className="text-zinc-500">{"}"}</span>
                </p>
                <p className="mt-3 flex items-center gap-2 text-zinc-500">
                  <span>$</span>
                  <span className="text-zinc-400">npm run hire-me</span>
                  <motion.span
                    animate={{ opacity: [1, 0] }}
                    transition={{ duration: 0.8, repeat: Infinity, repeatType: "reverse" }}
                    className="text-indigo-400"
                  >
                    ▋
                  </motion.span>
                </p>
              </div>
            </div>

            {/* Tech badges */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1 }}
              className="flex flex-wrap gap-2 mt-4 justify-center"
            >
              {["React", "Next.js", "TypeScript", "Node.js", "React Native", "AWS"].map((t) => (
                <span
                  key={t}
                  className="px-3 py-1.5 text-xs rounded-full glass border border-white/8 text-zinc-500 hover:text-zinc-300 hover:border-indigo-500/30 transition-all cursor-default"
                >
                  {t}
                </span>
              ))}
            </motion.div>
          </motion.div>
        </div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
      >
        <span className="text-xs text-zinc-700">scroll</span>
        <div className="w-5 h-8 rounded-full border border-zinc-800 flex items-start justify-center pt-1.5">
          <motion.div
            animate={{ y: [0, 12, 0] }}
            transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
            className="w-1 h-2 rounded-full bg-indigo-500"
          />
        </div>
      </motion.div>
    </section>
  );
}
