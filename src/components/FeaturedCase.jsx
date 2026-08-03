import { motion } from "framer-motion";
import { featuredProject } from "../data/projects";
import DashboardMock from "./DashboardMock";
import CountUp from "./CountUp";

export default function FeaturedCase() {
  const p = featuredProject;

  return (
    <section id="work" className="py-24 md:py-32">
      <div className="max-w-[1320px] mx-auto px-6">
        <motion.p
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.4 }}
          className="font-mono text-sm text-highlight mb-3 tracking-wide"
        >
          Case Study
        </motion.p>

        <div className="border-t border-ink/10 pt-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.6 }}
            className="rounded-2xl overflow-hidden shadow-2xl mb-12 h-64 sm:h-96 md:h-[440px]"
          >
            <DashboardMock />
          </motion.div>

          <div className="flex flex-wrap items-baseline justify-between gap-4 mb-14">
            <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-semibold tracking-tight">
              {p.title}
            </h2>
            <p className="text-ink/55 max-w-sm">{p.tagline}</p>
          </div>

          <div className="grid md:grid-cols-3 gap-10 md:gap-16 mb-16">
            <div>
              <p className="font-mono text-xs uppercase tracking-wide text-ink/40 mb-3">
                Problem
              </p>
              <p className="text-ink/75 leading-relaxed">{p.problem}</p>
            </div>
            <div>
              <p className="font-mono text-xs uppercase tracking-wide text-ink/40 mb-3">
                Solution
              </p>
              <p className="text-ink/75 leading-relaxed">{p.solution}</p>
            </div>
            <div>
              <p className="font-mono text-xs uppercase tracking-wide text-ink/40 mb-3">
                My Role
              </p>
              <p className="text-ink/75 leading-relaxed">{p.role}</p>
            </div>
          </div>

          <div className="border-t border-ink/10 pt-12 mb-12">
            <p className="font-mono text-xs uppercase tracking-wide text-ink/40 mb-6">
              Impact
            </p>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-8">
              {p.impact.map((stat, i) => (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.4 }}
                  transition={{ duration: 0.4, delay: i * 0.08 }}
                >
                  <CountUp
                    value={stat.stat}
                    className="font-display text-4xl sm:text-5xl font-semibold text-highlight leading-none"
                  />
                  <p className="mt-2 text-sm text-ink/55">{stat.label}</p>
                </motion.div>
              ))}
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3 pt-2">
            <span className="font-mono text-xs uppercase tracking-wide text-ink/40 mr-2">
              Tech
            </span>
            {p.tags.map((t) => (
              <span
                key={t}
                className="font-mono text-xs px-3 py-1.5 rounded-full bg-accent/40 text-ink/80"
              >
                {t}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
