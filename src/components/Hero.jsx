import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { ArrowRight, Download } from "lucide-react";
import CountUp from "./CountUp";

const roles = ["Laravel", "React", "DevOps", "Full Stack"];

function useTypewriter(words, speed = 70, pause = 1300) {
  const [text, setText] = useState("");
  const [wordIndex, setWordIndex] = useState(0);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const current = words[wordIndex % words.length];
    let timeout;

    if (!deleting && text === current) {
      timeout = setTimeout(() => setDeleting(true), pause);
    } else if (deleting && text === "") {
      setDeleting(false);
      setWordIndex((i) => i + 1);
    } else {
      timeout = setTimeout(
        () => {
          setText((t) =>
            deleting ? current.slice(0, t.length - 1) : current.slice(0, t.length + 1)
          );
        },
        deleting ? speed / 2 : speed
      );
    }
    return () => clearTimeout(timeout);
  }, [text, deleting, wordIndex, words, speed, pause]);

  return text;
}

const panelStats = [
  { value: "700+", label: "Employees served" },
  { value: "99.9%", label: "Uptime maintained" },
  { value: "20+", label: "Projects shipped" },
];

export default function Hero() {
  const typed = useTypewriter(roles);

  return (
    <section id="top" className="pt-36 pb-24 md:pt-48 md:pb-36">
      <div className="max-w-[1320px] mx-auto px-6 grid md:grid-cols-2 gap-16 lg:gap-20 items-center">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
        >
          <p className="font-mono text-sm text-highlight mb-6">
            Sidi Mustaqbal — VIDITECH
          </p>
          <h1 className="font-display text-6xl sm:text-7xl lg:text-[76px] font-semibold tracking-tight leading-[1.02]">
            I build reliable software for people who can't afford downtime.
          </h1>

          <p className="mt-5 h-7 font-mono text-base text-highlight">
            {typed}
            <span className="inline-block w-[2px] h-4 bg-highlight ml-1 align-middle animate-pulse" />
          </p>

          <p className="mt-8 text-xl text-ink/70 max-w-lg leading-relaxed">
            I help businesses and public organizations build reliable digital
            systems that scale — from modern web applications to production
            infrastructure.
          </p>

          <div className="mt-10 flex flex-wrap gap-4">
            <a
              href="#contact"
              className="group inline-flex items-center gap-2 rounded-full bg-button px-7 py-3.5 font-semibold text-ink shadow-sm transition-transform hover:scale-[1.03] active:scale-[0.98]"
            >
              Let's Work Together
              <ArrowRight
                size={18}
                className="transition-transform group-hover:translate-x-1"
              />
            </a>
            <a
              href="/resume.pdf"
              className="inline-flex items-center gap-2 rounded-full border border-ink/15 bg-card px-7 py-3.5 font-semibold text-ink transition-transform hover:scale-[1.03] active:scale-[0.98]"
            >
              <Download size={18} />
              Download Resume
            </a>
          </div>

          <div className="mt-10 flex items-center gap-3">
            <span className="flex items-center justify-center w-11 h-11 rounded-full bg-ink text-[#FFF7CD] font-display font-semibold text-sm">
              SM
            </span>
            <p className="text-sm text-ink/60 max-w-xs leading-snug">
              Based in Lampung, Indonesia. I like turning messy internal
              processes into simple, reliable software.
            </p>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7, ease: "easeOut", delay: 0.15 }}
          className="rounded-3xl bg-ink text-[#FFF7CD] shadow-xl p-9"
        >
          <p className="font-mono text-xs uppercase tracking-wide text-[#FDC3A1] mb-8">
            Production Systems
          </p>
          <div className="space-y-7">
            {panelStats.map((s, i) => (
              <motion.div
                key={s.label}
                initial={{ opacity: 0, x: -8 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.5, delay: 0.3 + i * 0.12 }}
                className="flex items-baseline justify-between border-b border-[#FFF7CD]/10 pb-5 last:border-b-0 last:pb-0"
              >
                <span className="text-sm text-[#FFF7CD]/60">{s.label}</span>
                <CountUp
                  value={s.value}
                  className="font-display text-3xl sm:text-4xl font-semibold"
                />
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
