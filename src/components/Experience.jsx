import { motion } from "framer-motion";

const timeline = [
  {
    period: "2022 — Present",
    role: "Software Developer",
    org: "Government Digital Services",
    achievements: [
      "Built internal systems used daily across multiple departments",
      "Designed and maintained REST APIs powering the employee portal",
      "Deployed and hardened production Linux infrastructure",
      "Developed GIS platforms for public asset tracking",
      "Led incident response for DDoS and intrusion attempts",
    ],
  },
];

const highlights = [
  { value: "3+", label: "internal systems in production" },
  { value: "2", label: "major security incidents resolved" },
  { value: "700+", label: "government staff served" },
];

export default function Experience() {
  return (
    <section id="experience" className="py-20 md:py-28">
      <div className="max-w-[1320px] mx-auto px-6">
        <motion.h2
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.5 }}
          className="font-display text-4xl sm:text-5xl font-semibold tracking-tight mb-14"
        >
          Experience
        </motion.h2>

        <div className="grid md:grid-cols-3 gap-12">
          <div className="md:col-span-2 relative border-l border-ink/15 pl-8 space-y-10">
            {timeline.map((t, i) => (
              <motion.div
                key={t.period}
                initial={{ opacity: 0, x: -12 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.4 }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="relative"
              >
                <span className="absolute -left-[38px] top-1.5 w-3 h-3 rounded-full bg-highlight ring-4 ring-bg" />
                <p className="font-mono text-sm text-highlight mb-1">{t.period}</p>
                <h3 className="font-display font-semibold text-xl">{t.role}</h3>
                <p className="text-ink/60 text-sm mb-4">{t.org}</p>
                <ul className="space-y-2">
                  {t.achievements.map((a) => (
                    <li key={a} className="flex gap-2.5 text-ink/70 text-sm leading-relaxed">
                      <span className="text-highlight mt-0.5">•</span>
                      {a}
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.5 }}
            className="rounded-2xl bg-card p-6 shadow-sm h-fit space-y-6"
          >
            <p className="font-mono text-xs uppercase tracking-wide text-ink/50">
              Highlights
            </p>
            {highlights.map((h) => (
              <div key={h.label}>
                <p className="font-display text-3xl font-semibold text-highlight leading-none">
                  {h.value}
                </p>
                <p className="mt-1 text-sm text-ink/60">{h.label}</p>
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
