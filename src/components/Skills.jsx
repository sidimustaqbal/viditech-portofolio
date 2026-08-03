import { motion } from "framer-motion";
import { Check } from "lucide-react";
import { capabilities, techStack } from "../data/skills";

export default function Skills() {
  return (
    <section id="tech" className="py-24 md:py-32">
      <div className="max-w-[1320px] mx-auto px-6">
        <motion.h2
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.5 }}
          className="font-display text-4xl sm:text-5xl font-semibold tracking-tight mb-3"
        >
          Things I Can Build
        </motion.h2>
        <p className="text-lg text-ink/60 mb-14 max-w-lg">
          The systems I'm most often asked to build, and the stack behind them.
        </p>

        <div className="grid sm:grid-cols-2 gap-x-10 gap-y-4 mb-12">
          {capabilities.map((item, i) => (
            <motion.div
              key={item}
              initial={{ opacity: 0, x: -8 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ duration: 0.35, delay: i * 0.04 }}
              className="flex items-center gap-3 text-ink/80 text-lg"
            >
              <Check size={18} className="text-highlight shrink-0" />
              <span>{item}</span>
            </motion.div>
          ))}
        </div>

        <div className="flex flex-wrap gap-2 pt-10 border-t border-ink/10">
          {techStack.map((t) => (
            <span
              key={t}
              className="font-mono text-xs px-3 py-1.5 rounded-full bg-card shadow-sm text-ink/60"
            >
              {t}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
