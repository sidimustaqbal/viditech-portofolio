import { motion } from "framer-motion";

const steps = [
  {
    step: "01",
    title: "Discover",
    description: "Understand the real problem, the constraints, and who has to live with the system daily.",
  },
  {
    step: "02",
    title: "Build",
    description: "Ship in small, working increments — Laravel/React on the front, tested APIs underneath.",
  },
  {
    step: "03",
    title: "Deploy",
    description: "Docker, Nginx, and hardened Linux servers, set up so releases don't mean downtime.",
  },
  {
    step: "04",
    title: "Support",
    description: "Monitor, patch, and respond to incidents — the job doesn't end at launch.",
  },
];

export default function HowIWork() {
  return (
    <section id="how-i-work" className="py-20 md:py-28">
      <div className="max-w-6xl mx-auto px-6">
        <motion.h2
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.5 }}
          className="font-display text-3xl sm:text-4xl font-semibold tracking-tight mb-12"
        >
          How I Work
        </motion.h2>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 relative">
          {steps.map((s, i) => (
            <motion.div
              key={s.step}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="relative"
            >
              <p className="font-mono text-sm text-highlight/70 mb-3">{s.step}</p>
              <h3 className="font-display font-semibold text-xl mb-2">{s.title}</h3>
              <p className="text-sm text-ink/65 leading-relaxed">{s.description}</p>
              {i < steps.length - 1 && (
                <span className="hidden lg:block absolute top-2 -right-3 w-6 h-px bg-ink/15" />
              )}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
